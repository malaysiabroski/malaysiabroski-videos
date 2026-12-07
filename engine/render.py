"""Render ep.html (built by assemble.py) to the final mp4.
usage: python3 render.py episodes/epNN "output name.mp4"
Renders 1080x1920 30fps per scene (~10-15 min for 70s on 2 CPUs), joins, muxes episodes/epNN/mix.wav.
Re-render only some scenes: ONLY=9,10 python3 render.py episodes/epNN out.mp4
Check frames first with: python3 render.py episodes/epNN --frames 3,12.5,40  (writes episodes/epNN/f_*.png)"""
import asyncio, subprocess, os, sys
FPS=30;here=os.path.dirname(os.path.abspath(__file__));ep=os.path.abspath(sys.argv[1]);arg=sys.argv[2]
CHROME=os.environ.get('CHROME','/usr/bin/google-chrome')
async def main():
    from playwright.async_api import async_playwright
    srv=subprocess.Popen(['python3','-m','http.server','8765'],cwd=here,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);await asyncio.sleep(0.8)
    try:
        async with async_playwright() as p:
            b=await p.chromium.launch(executable_path=CHROME,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
            pg=await b.new_page(viewport={'width':540,'height':960},device_scale_factor=2)
            errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.goto('http://localhost:8765/ep.html');await pg.wait_for_function('window.READY',timeout=60000)
            if arg=='--frames':
                for t in sys.argv[3].split(','):
                    await pg.evaluate(f'window.setTime({float(t)})');await pg.screenshot(path=os.path.join(ep,f'f_{float(t):05.1f}.png'))
                print('frames done',errs[:3]);await b.close();return
            starts=await pg.evaluate('window.STARTS');total=await pg.evaluate('window.TOTAL');bounds=starts+[total];files=[]
            only=[int(x) for x in os.environ.get('ONLY','').split(',') if x]
            for si in range(len(starts)):
                if only and si not in only and os.path.exists(os.path.join(ep,f'scene{si}.mp4')):files.append(os.path.join(ep,f'scene{si}.mp4'));continue
                n=round((bounds[si+1]-bounds[si])*FPS);tmp=os.path.join(ep,f'scene{si}.tmp.mp4');fin=os.path.join(ep,f'scene{si}.mp4')
                ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate',str(FPS),'-i','-','-vf','format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
                for k in range(n):
                    await pg.evaluate(f'window.setTime({bounds[si]+k/FPS})');ff.stdin.write(await pg.screenshot(type='jpeg',quality=92))
                ff.stdin.close();assert ff.wait()==0;os.replace(tmp,fin);files.append(fin);print('scene',si,n,'frames',flush=True)
            await b.close()
    finally: srv.terminate()
    lst=os.path.join(ep,'list.txt');open(lst,'w').write(''.join(f"file '{f}'\n" for f in files))
    vid=os.path.join(ep,'video.mp4');subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',lst,'-c','copy',vid],check=True)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',vid,'-i',os.path.join(ep,'mix.wav'),'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest',os.path.join(ep,arg)],check=True)
    print('done',os.path.join(ep,arg),'page errors:',errs[:3])
asyncio.run(main())
