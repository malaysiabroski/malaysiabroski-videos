"""Build ep.html from base.html + an episode folder.
usage: python3 assemble.py episodes/epNN
Episode folder needs: scenes.js (defines S, addScene, buildAll — see examples/), timing.json (from vo.py), config.json
config.json: {"title_html": "WHAT IF ...<br>...?", "end_b": "EP.3 · ...", "end_c": "FOLLOW FOR EP.4",
              "ctr": ["label per scene", ...] or null, "nav": {"0": "Arrive in 20 min"} or {}, "end_after_line": [sceneIdx, lineIdx]}
"""
import json, sys, os
ep=sys.argv[1]; here=os.path.dirname(os.path.abspath(__file__))
base=open(os.path.join(here,'base.html')).read()
cfg=json.load(open(os.path.join(ep,'config.json'))); tm=json.load(open(os.path.join(ep,'timing.json')))
scenes=open(os.path.join(ep,'scenes.js')).read()
si,li=cfg.get('end_after_line',[len(tm['LT'])-1,len(tm['LT'][-1])-1])
endt=round(tm['LT'][si][li][1]+1.0,2)
data='window.LT=%s;const DUR=%s;window.CAPS=%s;window.ENDT=%s;const TOTAL=%s;const CFG=%s;'%(
  json.dumps(tm['LT']),json.dumps(tm['dur']),json.dumps(tm['lines']),endt,tm['T'],json.dumps({'ctr':cfg.get('ctr'),'nav':{int(k):v for k,v in cfg.get('nav',{}).items()}}))
h=base.replace('__TITLE__',cfg['title_html']).replace('__END_B__',cfg['end_b']).replace('__END_C__',cfg['end_c']).replace('/*__SCENES__*/',scenes).replace('/*__DATA__*/',data)
open(os.path.join(here,'ep.html'),'w').write(h); print('wrote ep.html, ENDT(local in last scene)=',endt,'TOTAL=',tm['T'])
