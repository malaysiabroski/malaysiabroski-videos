# Malaysia Broski: episode production runbook

Each scheduled run (Mon, Wed, Fri afternoon, Malaysia time) makes ONE episode of **What If Malaysia**,
saves it as Buffer drafts, and asks Calvin to approve. Nothing is ever published without his approval.

## 0. Fixed IDs
- Episode queue (Claude Sheet): https://claude.ai/artifact/AuaSSmq4MZdHbgq7JJBdZv
  (artifact id 50398803-d40b-4cb3-a329-426fa7446c45, workbook node 6da6c029-5622, sheet "Episodes").
  Columns: A Ep · B Status (Idea/Approved/Made/Queued/Posted/Skip) · C Premise · D Punchline ideas / notes · E Post date · F Posted to.
  Use the Claude Docs connector (`guide` with topic.sheets first). Read before every write.
- Buffer organization "My organization": 6b162bff05e02246e9f644db (timezone Asia/Kuala_Lumpur)
  - YouTube "Malaysia Broski": 6b162d5d5ead0a865d3e0d64
  - TikTok "malaysiabroski": 6b162d725ead0a865d3e0e05
  - Instagram "malaysiabroski" (business): 6b162d0d5ead0a865d3e0b86
- Video hosting: this repo (public). Final file -> `videos/epNN-slug.mp4`, then
  public URL `https://raw.githubusercontent.com/malaysiabroski/malaysiabroski-videos/main/videos/epNN-slug.mp4`.
- Posting slots: Tue, Thu, Sat at 20:30 (+08:00). A Mon run targets Tue, Wed -> Thu, Fri -> Sat.

## 1. Setup (fresh session)
```
cd <repo>/engine && npm install
pip install --break-system-packages -q kokoro-onnx soundfile playwright
mkdir -p /home/claude/tts && cd /home/claude/tts
curl -sSLO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx && mv kokoro-v1.0.onnx kokoro.onnx
curl -sSLO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin && mv voices-v1.0.bin voices.bin
```
Rendering needs Chrome with WebGL (swiftshader). Default path /usr/bin/google-chrome; set CHROME=... if elsewhere.

## 2. Pick the episode
Read the sheet. Take the Approved row with the lowest Ep number. None approved -> tell Calvin
("No approved premise in the queue; mark one Approved") and stop. Before writing, web-search current news for
the premise's place/topic: if there is an active disaster (floods, evacuations) right now, tell Calvin and
suggest waiting instead of producing it.

## 3. Write the script (episodes/epNN/script.json)
Format that works (see episodes/ep02 and examples/):
- 11-13 scenes, 60-80 s total. A running counter or gag in `config.json` `ctr` helps (e.g. HOUR · KM).
- Escalation: scenes 1-3 believable, 4-7 silly but Malaysian-specific, 8-11 cosmic/absurd, last scene snaps
  back to reality (twist) and loops to the start. One running gag that pays off at the end.
- Narrator "N": dry, deadpan British documentary voice; short lines, a beat (pre-gap 0.6-1.0 s) before punchlines.
  Bro "B": short Manglish lines (add respellings in `say` so the voice pronounces them).
- Specific everyday Malaysia: mamak, kopitiam, Grab, jam, toll, pasar malam, kenduri, almari, longkang...
- SAFETY: no race, religion or royalty (3R); no politicians, parties or named real people; jokes at situations,
  never at victims; no brand logos (a brand name in passing is fine); no gore or scares; no advice personas.
- Keep the premise's punchline notes from column D where they are funny; improve the rest.

## 4. Build the episode
1. `python3 engine/vo.py engine/episodes/epNN` -> timing.json + vo.wav (scene lengths follow the voice).
2. Write `episodes/epNN/scenes.js`: define `const S=[]`, `addScene(...)`, `buildAll()` exactly like
   `examples/ep02_scenes.js`. Each scene: `addScene(0,bgColor,build(g){...return state},update(t,state){...camera...},[hemi,sun])`.
   `window.LT[scene][line]=[start,end]` gives local line times for syncing actions to the voice.
   Helpers available in base.html: makeBro(colors) (tee/shorts/hair/skin), setFace(b,'deadpan|confused|shocked|sweat|sigh|sleep'),
   arms(b,left,right) with DOWN, bob, sit(b,y), floaties, gear, labcoat, cap, racket, shuttle, rally, swing, catfish, camel, alien, ufo,
   car, jam, highway, road, shophouses, rain, sampan, stall, kHouse, moto, stars, water, sign(lines,...), liveTex, RB/SPH/CAP/CYL,
   ease, clamp01, rnd. Overlays: crashEl/errEl (glitch), nav pop-up via config `nav`.
   FRAMING (9:16 is narrow): stage people front-to-back, not side by side; keep subjects in the middle band
   (title covers the top ~25%, captions the bottom ~30%). Check frames before the full render.
3. `config.json` (title_html, end_b, end_c, ctr, nav, end_after_line) and `sfx.json` (music sections + events).
4. `python3 engine/assemble.py engine/episodes/epNN && python3 engine/audio.py engine/episodes/epNN`
5. `python3 engine/render.py engine/episodes/epNN --frames t1,t2,...` (one per scene), look at them, fix framing.
6. `python3 engine/render.py engine/episodes/epNN epNN.final.mp4` (10-15 min; run in background and poll).
7. Look at 4-6 frames of the final video (ffmpeg -ss). Fix anything clipped, then re-render only if needed.

## 5. Upload + drafts
- Copy to `videos/epNN-slug.mp4`, commit ("Add EpNN video: <premise>") and push to main. Also commit the
  episode folder (script/config/sfx/scenes/timing) so it can be re-made.
- Buffer: create one DRAFT per channel (`saveToDraft: true`, `schedulingType: automatic`) with the video URL:
  - YouTube: metadata.youtube {type:"short", title <=100 chars "What If ...? | What If Malaysia Ep.N", categoryId:"23", isAiGenerated:true, madeForKids:false}; text = 1-2 line description + #Shorts hashtags.
  - TikTok: short POV-style caption + 4-5 hashtags; metadata.tiktok.isAiGenerated true.
  - Instagram: metadata.instagram {type:"reel", shouldShareToFeed:true, isAiGenerated:true}; caption with a "tag your friend" line + hashtags.
- Sheet: set Status "Made", Post date = target slot, notes = Buffer draft ids.

## 6. Ask Calvin
Send the video file (SendUserFile), the three captions, the planned post time, and ask: approve / edit / skip.
Send a push notification if that tool is available.

When he replies in this session:
- approve -> edit each draft: `saveToDraft:false, mode:"customScheduled", dueAt:"YYYY-MM-DDT20:30:00+08:00"`;
  Sheet: Status "Queued", Posted to "YouTube, TikTok, Instagram". If the slot has passed, use the next slot and say so.
- edit -> change script/captions/scenes as asked, re-render if needed, update drafts, ask again.
- skip -> Status "Skip"; delete the three drafts only after he confirms.
Never use shareNow. Never publish anything he has not approved. Buffer free plan: max 10 scheduled posts per channel.

## Episode formula (from Ep2 and Ep3, Calvin's favourites)
- Hook: a real Malaysian meme, viral moment or universal pain point, shown in the first 5 seconds.
- Mechanic: one action repeats and each time doubles ("2x louder", "doubled every hour"). Show it in an on-screen counter (x1, x2, x4 ...).
- Ladder: personal -> taman -> KL -> Malaysia/sea -> orbit -> moon -> Mars -> galaxy. Each step is a new location shot.
- Bro causes the chaos and stays deadpan; a short close-up of the trigger before each cut.
- Ending: the original mundane problem is still there (gate still closed, still stuck in jam), plus one short Bro line.
- Calvin keeps Manglish catchphrases unbleeped; keep them out of titles and captions.
- Original characters only: no Ultraman, Marvel, or real/private people; no 3R or politicians.

## YouTube skill (vendored, MIT)
engine/skills/youtube/ is agricidaniel/claude-youtube (checked 2026-12-10: markdown guides plus optional
YouTube Data API / yt-dlp helper scripts, nothing else). Read engine/skills/youtube/SKILL.md and use its
hook, script, seo, thumbnail and metadata sub-skills (sub-skills/*.md) when writing each episode.

## Remotion skills (vendored, official remotion-dev/skills)
engine/skills/remotion/ — checked 2026-12-10: markdown guides plus one map-path helper script.
Use remotion-best-practices (umbrella), remotion-elements, remotion-captions, remotion-render for the 2D
explainer layer (labels, arrows, diagrams, counters, chapter cards) composited over the 3D renders.
License: free for individuals and companies of up to 3 people, incl. commercial use.

## Marketing skills (vendored, MIT, coreyhaines31/marketingskills)
engine/skills/marketing/copywriting and marketing-psychology — checked 2026-12-10: markdown only.
Use for video titles, thumbnail text, descriptions, and later brand-deal pitches. The copywriting
references/ai-tells.md list doubles as a check that scripts don't read as generic AI writing.
