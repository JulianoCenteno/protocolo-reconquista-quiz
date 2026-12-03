const fs=require('fs'),vm=require('vm');const ctx={window:{}};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['content-core.js','content-bonus.js','content-extras.js'])vm.runInContext(fs.readFileSync(require('path').join(__dirname,'..','app',f),'utf8'),ctx);
module.exports=ctx.CONTENT;
module.exports.esc = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
module.exports.msgs = (prod) => { const C = module.exports; const out = {}; C.messages.filter(m => m.product === prod).forEach(m => (out[m.cat] = out[m.cat] || []).push(m.text)); return out; };
module.exports.lines = n => `<div class="lines">${'<i></i>'.repeat(n)}</div>`;
