import fs from 'fs';
function isUseClientFile(filePath: string) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return /^\s*["']use client["']/.test(content);
  } catch {
    return false;
  }
}

module.exports =  {
    compact: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.75,
  deadCodeInjection: false,
  disableConsoleOutput: true,
  identifierNamesGenerator: 'hexadecimal',
  numbersToExpressions: true,
  renameGlobals: false,
  selfDefending: false,
  simplify: true,
  splitStrings: true,
  splitStringsChunkLength: 5,
  stringArray: true,
  stringArrayEncoding: ['rc4'],
  stringArrayThreshold: 0.75,
  transformObjectKeys: true,
  unicodeEscapeSequence: false,
  target: 'browser'
  };