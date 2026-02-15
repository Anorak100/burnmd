#!/usr/bin/env node

import { Command } from 'commander';
import * as path from 'path';
import { convertMarkdownToPdf } from './converter';

const program = new Command();

program
  .name('burnmd')
  .description('🔥 BurnMD — Convert Markdown to beautiful PDFs')
  .version('1.0.0')
  .argument('<input>', 'Path to the Markdown file (.md)')
  .option('-o, --output <path>', 'Output PDF file path')
  .option('-t, --title <title>', 'Custom document title')
  .action(async (input: string, opts: { output?: string; title?: string }) => {
    // Default output: same name as input but .pdf
    const output = opts.output || input.replace(/\.md$/i, '') + '.pdf';

    console.log('');
    console.log('  🔥 BurnMD — Markdown to PDF');
    console.log('  ─────────────────────────────');
    console.log(`  📄 Input:  ${path.resolve(input)}`);
    console.log(`  📦 Output: ${path.resolve(output)}`);
    if (opts.title) {
      console.log(`  📝 Title:  ${opts.title}`);
    }
    console.log('');

    try {
      await convertMarkdownToPdf({
        input,
        output,
        title: opts.title,
      });
      console.log('');
      console.log('  🎉 Done! Your PDF is ready.');
      console.log('');
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(`  ❌ Error: ${message}`);
      process.exit(1);
    }
  });

if (process.argv.length <= 2) {
  program.help();
}

program.parse();
