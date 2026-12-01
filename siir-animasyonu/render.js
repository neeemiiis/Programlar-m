const {chromium}=require('playwright');
const [a,b]=process.argv.slice(2).map(Number);
(async()=>{const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8766/scene.html?cap&w=1080');await p.waitForFunction(()=>window.__ready,null,{timeout:300000});
await p.evaluate(n=>__simTo(n),a);
for(let n=a;n<b;n++){await p.evaluate(n=>__frame(n),n);await p.screenshot({path:`fr/f${String(n).padStart(5,'0')}.jpg`,type:'jpeg',quality:94});}
console.log('done',a,b);await br.close()})();
