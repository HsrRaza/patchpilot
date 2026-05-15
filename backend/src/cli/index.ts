import { Scanner } from './scanner';
import { printReport } from './terminalReport';
import path from 'path';

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  const targetPath = args[1];

  if (command !== 'scan' || !targetPath) {
    console.log('\n\x1b[31mUsage: npm run scan -- <path>\x1b[0m');
    console.log('\x1b[90mExample: npm run scan -- ./src\x1b[0m\n');
    process.exit(1);
  }

  const scanner = new Scanner();
  const absolutePath = path.resolve(process.cwd(), targetPath);

  try {
    const result = await scanner.scan(absolutePath);
    printReport(result);
  } catch (err: any) {
    console.error(`\n\x1b[31mError: ${err.message}\x1b[0m\n`);
    process.exit(1);
  }
}

main();
