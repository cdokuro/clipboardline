'use strict';
const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');

// Keep decoding off the Electron main thread. Only read the local library image
// and the bundled reader. Never fetch WASM or send the image to a service.
async function decode(file) {
  const fs = require('node:fs/promises');
  const reader = require('zxing-wasm/reader');
  const wasm = await fs.readFile(require.resolve('zxing-wasm/reader/zxing_reader.wasm'));
  reader.prepareZXingModule({ overrides: { wasmBinary: wasm } });
  const results = await reader.readBarcodes(await fs.readFile(file), {
    textMode: 'Plain', maxNumberOfSymbols: 32, tryHarder: true
  });
  return results.filter(code => code.isValid).map(({ format, contentType, text }) => {
    const binary = ['Binary','Mixed','UnknownECI'].includes(contentType) ||
      !text || /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(text);
    return { type: format, text: binary ? null : text, binary };
  });
}

function scan(file) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(__filename, { workerData: { file } });
    const timeout = setTimeout(() => {
      reject(Object.assign(new Error('Scan timed out'), { killed: true }));
      void worker.terminate();
    }, 10000);
    worker.once('message', codes => resolve({ available: true, codes }));
    worker.once('error', reject);
    worker.once('exit', () => {
      clearTimeout(timeout);
      reject(new Error('Reader exited without a result'));
    });
  });
}

if (!isMainThread && require.main === module) {
  decode(workerData.file).then(codes => parentPort.postMessage(codes));
}
module.exports = { scan };
