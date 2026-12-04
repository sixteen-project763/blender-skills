import {createRequire} from 'module';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
import {spawn} from 'child_process';
import path from 'path';import {fileURLToPath} from 'url';
const dir=path.dirname(fileURLToPath(import.meta.url));
const FPS=30,DUR=15,out=process.argv[2]||path.join(dir,'blender-skills-edit.mp4');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+dir+'/index.html');
const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate',String(FPS),'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-preset','fast',out],{stdio:['pipe','inherit','inherit']});
for(let f=0;f<FPS*DUR;f++){await p.evaluate(t=>seek(t),f/FPS);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
 if([15,100,375,430].includes(f))await p.screenshot({path:`/tmp/claude-0/s/360251017938/scratchpad/f${f}.png`});}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();
