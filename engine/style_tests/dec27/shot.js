const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const n of process.argv.slice(3)){await p.goto('file://'+path.resolve(__dirname,n+'.html'));await p.waitForTimeout(700);
await p.screenshot({path:path.join(process.argv[2],n+'.png')});}await b.close();})();
