export const styles = `
  /* ========== BurnMD PDF Styles ========== */

  @page {
    size: A4;
    margin: 25mm 20mm 25mm 20mm;
  }

  * {
    box-sizing: border-box;
  }

  body {
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif;
    font-size: 11pt;
    line-height: 1.7;
    color: #1a1a2e;
    max-width: 100%;
    padding: 0;
    margin: 0;
  }

  /* ---- Headings ---- */
  h1 {
    font-size: 24pt;
    font-weight: 700;
    color: #0f0f23;
    border-bottom: 3px solid #6c5ce7;
    padding-bottom: 8px;
    margin-top: 32px;
    margin-bottom: 16px;
    letter-spacing: -0.5px;
  }

  h2 {
    font-size: 18pt;
    font-weight: 600;
    color: #2d3436;
    border-bottom: 2px solid #dfe6e9;
    padding-bottom: 6px;
    margin-top: 28px;
    margin-bottom: 14px;
  }

  h3 {
    font-size: 14pt;
    font-weight: 600;
    color: #2d3436;
    margin-top: 24px;
    margin-bottom: 10px;
  }

  h4 {
    font-size: 12pt;
    font-weight: 600;
    color: #636e72;
    margin-top: 20px;
    margin-bottom: 8px;
  }

  /* ---- Paragraphs & Text ---- */
  p {
    margin: 0 0 12px 0;
    text-align: justify;
    hyphens: auto;
  }

  strong {
    color: #0f0f23;
  }

  em {
    color: #636e72;
  }

  /* ---- Links ---- */
  a {
    color: #6c5ce7;
    text-decoration: none;
    border-bottom: 1px solid #a29bfe;
  }

  /* ---- Horizontal Rules ---- */
  hr {
    border: none;
    height: 2px;
    background: linear-gradient(to right, #6c5ce7, #a29bfe, #dfe6e9);
    margin: 28px 0;
    border-radius: 2px;
  }

  /* ---- Tables ---- */
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 16px 0;
    font-size: 10pt;
    page-break-inside: auto;
  }

  thead {
    background: linear-gradient(135deg, #6c5ce7, #a29bfe);
  }

  th {
    color: #ffffff;
    font-weight: 600;
    text-align: left;
    padding: 10px 14px;
    font-size: 9.5pt;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  td {
    padding: 9px 14px;
    border-bottom: 1px solid #eee;
    vertical-align: top;
  }

  tr:nth-child(even) {
    background-color: #f8f9ff;
  }

  tr:hover {
    background-color: #f0f0ff;
  }

  /* ---- Code Blocks ---- */
  pre {
    background: #1e1e2e;
    color: #cdd6f4;
    padding: 16px 20px;
    border-radius: 8px;
    overflow-x: auto;
    font-size: 9pt;
    line-height: 1.5;
    margin: 16px 0;
    page-break-inside: avoid;
    border-left: 4px solid #6c5ce7;
  }

  code {
    font-family: 'Cascadia Code', 'Fira Code', 'JetBrains Mono', 'Consolas', monospace;
    font-size: 9pt;
  }

  p code, li code, td code {
    background: #f0f0ff;
    color: #6c5ce7;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 9pt;
  }

  /* ---- Blockquotes ---- */
  blockquote {
    margin: 16px 0;
    padding: 12px 20px;
    border-left: 4px solid #6c5ce7;
    background: linear-gradient(to right, #f8f7ff, #ffffff);
    border-radius: 0 8px 8px 0;
    font-style: italic;
    color: #2d3436;
  }

  blockquote p {
    margin: 0;
  }

  /* ---- Lists ---- */
  ul, ol {
    margin: 8px 0;
    padding-left: 24px;
  }

  li {
    margin-bottom: 4px;
  }

  li::marker {
    color: #6c5ce7;
  }

  /* ---- Task Lists ---- */
  ul.task-list {
    list-style: none;
    padding-left: 0;
  }

  li.task-list-item {
    position: relative;
    padding-left: 28px;
  }

  li.task-list-item input[type="checkbox"] {
    position: absolute;
    left: 0;
    top: 4px;
    accent-color: #6c5ce7;
  }

  /* ---- Images ---- */
  img {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
    margin: 12px 0;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  /* ---- Page Break Helpers ---- */
  h1, h2, h3 {
    page-break-after: avoid;
  }

  table, pre, blockquote {
    page-break-inside: avoid;
  }

  /* ---- Cover / Title Area ---- */
  .burnmd-header {
    text-align: center;
    padding: 40px 0 30px 0;
    border-bottom: 3px solid #6c5ce7;
    margin-bottom: 30px;
  }

  .burnmd-header h1 {
    font-size: 30pt;
    border: none;
    margin: 0;
    padding: 0;
    color: #6c5ce7;
  }

  .burnmd-header .subtitle {
    font-size: 11pt;
    color: #888;
    margin-top: 8px;
  }

  /* ---- Footer ---- */
  .page-footer {
    font-size: 8pt;
    color: #aaa;
    text-align: center;
  }
`;
