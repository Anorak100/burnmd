# 🔥 BurnMD

A high-performance, beautifully styled Markdown to PDF converter for Node.js.

## Features

- **Beautiful Styles**: Purple-accented professional theme out of the box.
- **GFM Support**: Full support for GitHub Flavored Markdown, including tables, task lists, and emojis.
- **Smart Image Resolution**: Automatically resolves relative image paths.
- **High Quality**: Uses Puppeteer (headless Chrome) for pixel-perfect PDF rendering.
- **CLI First**: Simple, powerful command-line interface.

## Quick Start

### Installation

```bash
# Install dependencies
npm install

# Build the tool
npm run build

# Link for global usage (optional)
npm link
```

### Usage

Convert a markdown file to PDF:

```bash
burnmd my-proposal.md
```

Specify an output path and title:

```bash
burnmd proposal.md -o final_report.pdf --title "Q1 Project Report"
```

## Development

- `npm run dev -- <input>`: Run without building (using ts-node).
- `npm run build`: Compile TypeScript to JavaScript.
- `npm start -- <input>`: Run the compiled version.

## License

MIT
