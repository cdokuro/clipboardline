'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {captureDisplay} = require('../lib/capture-display.cjs');
const {OutputActions} = require('../lib/output-actions.cjs');
const writer = require('zxing-wasm/writer');
writer.prepareZXingModule({overrides:{
  wasmBinary: fs.readFileSync(require.resolve('zxing-wasm/writer/zxing_writer.wasm'))
}});

const left={id:11,scaleFactor:1.5}, main={id:12,scaleFactor:1};
function screenAt(x,y) {
  return {getAllDisplays:()=>[main,left], getCursorScreenPoint:()=>({x,y}),
    getDisplayNearestPoint:pt=>pt.x<0 ? left : main};
}
test('Windows shortcut tracks pointer, not last click, even at 0,0 and negative DIP',()=>{
  assert.equal(captureDisplay(screenAt(-450,300),12,()=>main,'win32'),left);
  assert.equal(captureDisplay(screenAt(0,0),11,()=>left,'win32'),main);
});
test('Unavailable pointer falls back to a connected display only',()=>{
  const screen=screenAt(NaN,0);
  assert.equal(captureDisplay(screen,11,()=>main,'win32'),left);
  assert.equal(captureDisplay(screen,99,()=>main,'win32'),main);
  assert.equal(captureDisplay(screenAt(-1,42),12,()=>left,'linux'),main);
});
for (const [format,text] of [['QRCode','https://example.org/test'],['Code128','CBL-2026'],['EAN13','4006381333931']]) {
  test('Bundled reader copies '+format+' text offline',async t=>{
    const folder = fs.mkdtempSync(path.join(os.tmpdir(),'cbl-scan-'));
    t.after(()=>fs.rmSync(folder,{recursive:true,force:true}));
    const file=path.join(folder,'test.png');
    const result=await writer.writeBarcode(text,{format,scale:4});
    assert.ok(result.image,result.error);
    fs.writeFileSync(file,Buffer.from(await result.image.arrayBuffer()));
    const copied=[];
    const actions=new OutputActions({store:{item:()=>({kind:'image'}),mediaPath:()=>file},
      env:{PATH:''},writeText:value=>copied.push(value)});
    assert.equal(await actions.codeAvailable(),true);
    const {codes}=await actions.scanCode('sample');
    assert.equal(codes[0]?.text,text);
    assert.deepEqual(copied,[text]);
  });
}
