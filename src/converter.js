"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertMarkdownToPdf = void 0;
var fs = require("fs");
var path = require("path");
var markdown_it_1 = require("markdown-it");
var plugin_tasklist_1 = require("@mdit/plugin-tasklist");
var puppeteer_1 = require("puppeteer");
var styles_1 = require("./styles");
/**
 * Convert a Markdown file to PDF.
 */
function convertMarkdownToPdf(options) {
    return __awaiter(this, void 0, Promise, function () {
        var input, output, title, inputPath, markdown, inputDir, md, htmlBody, docTitle, fullHtml, browser, page, outputPath, outputDir;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    input = options.input, output = options.output, title = options.title;
                    inputPath = path.resolve(input);
                    if (!fs.existsSync(inputPath)) {
                        throw new Error("Input file not found: ".concat(inputPath));
                    }
                    markdown = fs.readFileSync(inputPath, "utf-8");
                    inputDir = path.dirname(inputPath);
                    md = new markdown_it_1.default({
                        html: true,
                        breaks: false,
                        linkify: true,
                        typographer: true
                    });
                    md.use(plugin_tasklist_1.tasklist, { disabled: false, label: true });
                    htmlBody = md.render(markdown);
                    // Resolve relative image paths to file:// URLs
                    htmlBody = resolveImagePaths(htmlBody, inputDir);
                    docTitle = title ||
                        extractTitle(markdown) ||
                        path.basename(input, path.extname(input));
                    fullHtml = buildHtmlDocument(htmlBody, docTitle);
                    return [4 /*yield*/, puppeteer_1.default.launch({
                            headless: true,
                            args: [
                                "--no-sandbox",
                                "--disable-setuid-sandbox",
                                "--allow-file-access-from-files"
                            ]
                        })];
                case 1:
                    browser = _a.sent();
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, , 6, 8]);
                    return [4 /*yield*/, browser.newPage()];
                case 3:
                    page = _a.sent();
                    return [4 /*yield*/, page.setContent(fullHtml, {
                            waitUntil: "networkidle0"
                        })];
                case 4:
                    _a.sent();
                    outputPath = path.resolve(output);
                    outputDir = path.dirname(outputPath);
                    // Ensure output directory exists
                    if (!fs.existsSync(outputDir)) {
                        fs.mkdirSync(outputDir, { recursive: true });
                    }
                    return [4 /*yield*/, page.pdf({
                            path: outputPath,
                            format: "A4",
                            printBackground: true,
                            margin: {
                                top: "25mm",
                                right: "20mm",
                                bottom: "25mm",
                                left: "20mm"
                            },
                            displayHeaderFooter: true,
                            headerTemplate: "\n        <div style=\"width: 100%; font-size: 8px; color: #aaa; padding: 0 20mm; text-align: right; font-family: sans-serif;\">\n          ".concat(docTitle, "\n        </div>\n      "),
                            footerTemplate: "\n        <div style=\"width: 100%; font-size: 8px; color: #aaa; padding: 0 20mm; display: flex; justify-content: space-between; font-family: sans-serif;\">\n          <span>Generated by BurnMD</span>\n          <span>Page <span class=\"pageNumber\"></span> of <span class=\"totalPages\"></span></span>\n        </div>\n      "
                        })];
                case 5:
                    _a.sent();
                    console.log("\u2705 PDF generated: ".concat(outputPath));
                    console.log("   Size: ".concat((fs.statSync(outputPath).size / 1024).toFixed(1), " KB"));
                    return [3 /*break*/, 8];
                case 6: return [4 /*yield*/, browser.close()];
                case 7:
                    _a.sent();
                    return [7 /*endfinally*/];
                case 8: return [2 /*return*/];
            }
        });
    });
}
exports.convertMarkdownToPdf = convertMarkdownToPdf;
/**
 * Resolve relative image src paths to file:// URLs.
 */
function resolveImagePaths(html, baseDir) {
    return html.replace(/(<img\s+[^>]*src\s*=\s*")([^"]+)(")/gi, function (match, prefix, src, suffix) {
        // Skip absolute URLs and data URIs
        if (/^(https?:\/\/|data:|file:\/\/)/.test(src)) {
            return match;
        }
        var absolutePath = path.resolve(baseDir, src);
        var fileUrl = "file:///".concat(absolutePath.replace(/\\/g, "/"));
        return "".concat(prefix).concat(fileUrl).concat(suffix);
    });
}
/**
 * Extract the first H1 heading from markdown as a title.
 */
function extractTitle(markdown) {
    var match = markdown.match(/^#\s+(.+)$/m);
    return match ? match[1].replace(/\*+/g, "").trim() : null;
}
/**
 * Build a complete HTML document with embedded styles.
 */
function buildHtmlDocument(body, title) {
    return "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>".concat(escapeHtml(title), "</title>\n  <style>").concat(styles_1.styles, "</style>\n</head>\n<body>\n  ").concat(body, "\n</body>\n</html>");
}
/**
 * Escape HTML special characters in a string.
 */
function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}
