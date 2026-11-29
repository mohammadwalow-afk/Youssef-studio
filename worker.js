// youssef.studio — portfolio + 3D studio (single Worker, no build step)

const CSS = [
":root{--bg:#0b0a09;--panel:#121110;--line:#2b2721;--gold:#c9a24a;--gold2:#e6cf9a;--text:#f0ede6;--muted:#9b958a}",
"*{box-sizing:border-box}html,body{margin:0;padding:0}",
"body{background:var(--bg);color:var(--text);font-family:'Inter',system-ui,-apple-system,'Segoe UI',sans-serif;font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased}",
"a{color:inherit;text-decoration:none}",
".wrap{max-width:1180px;margin:0 auto;padding:0 28px}",
".serif{font-family:'Instrument Serif',Georgia,'Times New Roman',serif;font-weight:400}",
"header.site{position:sticky;top:0;z-index:50;background:rgba(11,10,9,.94);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}",
".nav{display:flex;align-items:center;justify-content:space-between;gap:20px;height:64px}",
".brand{font-size:12px;letter-spacing:.22em;text-transform:uppercase}",
".nav-links{display:flex;gap:22px;align-items:center}",
".nav-links a{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}",
".nav-links a:hover,.nav-links a.active{color:var(--gold2)}",
".btn{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border:1px solid var(--line);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--text);background:transparent;cursor:pointer;font-family:inherit}",
".btn:hover{border-color:var(--gold);color:var(--gold2)}",
".btn.gold{background:var(--gold);border-color:var(--gold);color:#171310;font-weight:600}",
".btn.gold:hover{background:var(--gold2);border-color:var(--gold2)}",
".hero{position:relative;min-height:480px;display:flex;align-items:flex-end;border-bottom:1px solid var(--line);overflow:hidden;background:radial-gradient(120% 90% at 50% 40%,#1b1a26 0%,#0d0c10 45%,#08080a 100%)}",
".hero:before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,rgba(120,110,200,.2),transparent 55%),radial-gradient(circle at 50% 50%,rgba(0,0,0,.85) 22%,transparent 46%)}",
".hero:after{content:'';position:absolute;left:50%;top:50%;width:280px;height:280px;transform:translate(-50%,-50%);border-radius:50%;border:24px solid rgba(255,255,255,.03);box-shadow:0 0 0 56px rgba(255,255,255,.015),inset 0 0 90px rgba(150,140,255,.12)}",
".hero-inner{position:relative;z-index:2;padding:64px 0 0;width:100%}",
".eyebrow{font-size:10px;letter-spacing:.24em;text-transform:uppercase;color:var(--muted);margin:0 0 16px}",
"h1.display{font-size:clamp(36px,6.5vw,68px);line-height:1.03;margin:0 0 18px}",
"h1.display em{display:block;font-style:italic;color:var(--gold)}",
".lede{max-width:580px;color:var(--muted);margin:0 0 24px}",
".btn-row{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:40px}",
".section{padding:64px 0;border-bottom:1px solid var(--line)}",
".split{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:start}",
"h2.serif{font-size:clamp(26px,4vw,44px);line-height:1.08;margin:0}",
".list-item{border-top:1px solid var(--line);padding:16px 0}",
".list-item h3{margin:0 0 4px;font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:21px}",
".list-item p{margin:0;color:var(--muted);font-size:13.5px}",
".tag{display:inline-block;font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;padding:4px 9px;border:1px solid var(--line);color:var(--muted)}",
".card{border:1px solid var(--line);background:var(--panel);padding:24px}",
".grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}",
".grid2{display:grid;grid-template-columns:1fr 1fr;gap:20px}",
".thumb{aspect-ratio:16/10;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;color:#4a4a55;font-size:10px;letter-spacing:.2em;text-transform:uppercase}",
".t1{background:linear-gradient(135deg,#2a2a30,#0e0e11)}.t2{background:linear-gradient(135deg,#3a2a22,#12100e)}",
".t3{background:linear-gradient(135deg,#1d2a3a,#0c1014)}.t4{background:linear-gradient(135deg,#2a2438,#0e0c14)}",
".project{border:1px solid var(--line);background:var(--panel)}",
".project .body{padding:16px 18px 20px}",
".project h3{margin:8px 0 6px;font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:20px}",
".project p{margin:0;color:var(--muted);font-size:13px}",
".cta{text-align:center;padding:80px 0}.cta h2{font-size:clamp(28px,5vw,48px);margin:0 0 12px}",
".cta .btn-row{justify-content:center;margin:24px 0 0}",
"footer.site{border-top:1px solid var(--line);padding:48px 0 36px;background:#080807}",
".foot-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:36px}",
".foot-grid h4{font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:var(--muted);margin:0 0 14px}",
".foot-grid a{display:block;font-size:13.5px;margin-bottom:9px}",
".foot-grid a:hover{color:var(--gold2)}",
".copy{margin-top:36px;padding-top:20px;border-top:1px solid var(--line);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#6d675e}",
".kv{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;font-size:13px;color:var(--muted)}.kv b{color:var(--text);font-weight:500}",
".studio{display:grid;grid-template-columns:320px 1fr;gap:22px;align-items:start}",
".panel{border:1px solid var(--line);background:var(--panel);padding:18px}",
".panel h4{margin:0 0 12px;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}",
"textarea,input[type=text]{width:100%;background:#0e0d10;border:1px solid var(--line);color:var(--text);padding:10px 12px;font-family:inherit;font-size:13px;resize:vertical}",
"textarea:focus,input:focus{outline:none;border-color:var(--gold)}",
".field{margin-bottom:14px}",
".field label{display:block;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-bottom:6px}",
"input[type=range]{width:100%;accent-color:var(--gold)}",
"#stage{position:relative;border:1px solid var(--line);background:#0a0a0c;aspect-ratio:16/10;overflow:hidden}",
"#stage canvas{display:block;width:100%;height:100%}",
".hud{position:absolute;left:12px;bottom:10px;font-family:ui-monospace,Menlo,monospace;font-size:10.5px;color:var(--muted);letter-spacing:.06em;pointer-events:none}",
".hud b{color:var(--gold2);font-weight:600}",
".badge{position:absolute;right:12px;top:12px;font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;padding:5px 9px;border:1px solid var(--line);background:rgba(11,10,9,.8);color:var(--muted)}",
".hint{font-size:11.5px;color:#6d675e;margin:10px 0 0}",
"@media(max-width:900px){.split,.grid3,.grid2,.foot-grid,.studio{grid-template-columns:1fr}.nav-links{display:none}}"
].join("\n");

function nav(active) {
  function l(href, label, key) {
    return '<a href="' + href + '"' + (active === key ? ' class="active"' : '') + '>' + label + '</a>';
  }
  return '<header class="site"><div class="wrap nav">' +
    '<a class="brand" href="/">YOUSSEF.STUDIO</a><nav class="nav-links">' +
    l('/studio', '3D Studio', 'studio') + l('/sculpt', 'Sculpt', 'sculpt') +
    l('/vfx', 'VFX', 'vfx') + l('/about', 'About', 'about') +
    '</nav><a class="btn" href="/hire">Hire me</a></div></header>';
}

const FOOTER = '<footer class="site"><div class="wrap"><div class="foot-grid">' +
  '<div><div class="brand" style="margin-bottom:12px">YOUSSEF.STUDIO</div>' +
  '<p style="color:var(--muted);font-size:13.5px;margin:0;max-width:250px">CGI, 3D rendering, VFX and engineering.</p></div>' +
  '<div><h4>Tools</h4><a href="/studio">3D Studio</a><a href="/sculpt">Image to Sculpt</a><a href="/vfx">VFX Portfolio</a></div>' +
  '<div><h4>More</h4><a href="/about">About</a><a href="/hire">Hire me</a><a href="#" id="installLink">Install app</a></div>' +
  '</div><div class="copy">&copy; 2026 Youssef Studio</div></div></footer>';

const HEAD_EXTRA = '<link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="#0b0a09">' +
  '<link rel="apple-touch-icon" href="/icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes">' +
  '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">';

const SW_REG = '<script>if("serviceWorker" in navigator){navigator.serviceWorker.register("/sw.js")}' +
  'var dp=null;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();dp=e});' +
  'document.addEventListener("click",function(ev){var t=ev.target;if(t&&t.id==="installLink"){ev.preventDefault();' +
  'if(dp){dp.prompt()}else{alert("To install: open the browser menu and choose Add to Home screen / Install app.")}}});</script>';

function layout(title, active, body) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + title + '</title>' + HEAD_EXTRA +
    '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
    '<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">' +
    '<style>' + CSS + '</style></head><body>' + nav(active) + body + FOOTER + SW_REG + '</body></html>';
}

const HOME = '<section class="hero"><div class="wrap hero-inner">' +
  '<a class="btn gold" href="/studio" style="margin-bottom:30px">Open the 3D Studio &rarr;</a>' +
  '<p class="eyebrow">CGI &middot; 3D Rendering &middot; VFX &middot; Engineering</p>' +
  '<h1 class="display serif">Engineering precision.<em>Cinematic imagination.</em></h1>' +
  '<p class="lede">A portfolio of CGI, 3D rendering and VFX work, grounded in mechatronics engineering and CAD. Plus two tools that run right here in the browser.</p>' +
  '<div class="btn-row"><a class="btn gold" href="/studio">3D Studio</a><a class="btn" href="/sculpt">Image to Sculpt</a>' +
  '<a class="btn" href="/vfx">VFX Portfolio</a></div></div></section>' +

'<section class="section"><div class="wrap">' +
  '<h2 class="serif" style="margin-bottom:24px">Tools</h2>' +
  '<div class="grid3">' +
    '<div class="card"><span class="tag">Studio</span><h3 class="serif" style="font-size:24px;margin:12px 0 8px">3D Studio</h3>' +
    '<p style="color:var(--muted);font-size:13.5px;margin:0 0 16px">Describe an object and get a real, orbitable 3D mesh. Export it as GLB or record a turntable video.</p>' +
    '<a class="btn" href="/studio">Open</a></div>' +
    '<div class="card"><span class="tag">Sculpt</span><h3 class="serif" style="font-size:24px;margin:12px 0 8px">Image to Sculpt</h3>' +
    '<p style="color:var(--muted);font-size:13.5px;margin:0 0 16px">Upload a photo and turn it into a displaced relief sculpture you can rotate, light and export.</p>' +
    '<a class="btn" href="/sculpt">Open</a></div>' +
    '<div class="card"><span class="tag">Video</span><h3 class="serif" style="font-size:24px;margin:12px 0 8px">Turntable video</h3>' +
    '<p style="color:var(--muted);font-size:13.5px;margin:0 0 16px">Render a 360&deg; turntable of any model in the studio and download it as a video file.</p>' +
    '<a class="btn" href="/studio">Open</a></div>' +
  '</div></div></section>' +

'<section class="section"><div class="wrap split">' +
  '<h2 class="serif">Cinematic images, built with engineering discipline.</h2><div>' +
  '<div class="list-item"><h3>Blender software &amp; tooling</h3><p>FrameSentry: offline-first render sequence quality control</p></div>' +
  '<div class="list-item"><h3>CGI, 3D rendering &amp; VFX</h3><p>Product visualization, cinematic imagery and shot breakdowns</p></div>' +
  '<div class="list-item"><h3>Engineering and autonomy</h3><p>Mechatronics, CAD foundations and an autonomous-racing controller</p></div>' +
  '</div></div></section>' +

'<section class="section"><div class="wrap">' +
  '<div class="split" style="align-items:center"><div class="thumb t1" style="aspect-ratio:4/3">Aurelia &middot; CGI smartphone</div><div>' +
  '<p class="eyebrow">Featured project</p><h2 class="serif" style="font-size:42px;margin:0 0 12px">Aurelia</h2>' +
  '<p style="color:var(--muted);font-size:14.5px;margin:0 0 20px">A CGI smartphone commercial and the flagship of this portfolio, with selected renders, a render-pass breakdown and the technical notes behind it.</p>' +
  '<div class="kv" style="margin-bottom:20px"><b>Type</b><span>CGI smartphone commercial</span><b>Format</b><span>3840 x 2160, 24 fps</span><b>Built with</b><span>Blender (Cycles), Nuke</span></div>' +
  '<div class="btn-row" style="margin:0"><a class="btn gold" href="/vfx">View case study</a></div></div></div></div></section>' +

'<section class="section"><div class="wrap"><h2 class="serif" style="margin-bottom:24px">Earlier work</h2><div class="grid3">' +
  '<div class="project"><div class="thumb t2">Render</div><div class="body"><span class="tag">2023</span> <span class="tag">Learning project</span><h3>Golden Hour Departure</h3><p>A propeller airliner on an empty apron under low sun, with a mountain range behind it.</p></div></div>' +
  '<div class="project"><div class="thumb t3">Render</div><div class="body"><span class="tag">2022</span> <span class="tag">Learning project</span><h3>Cedar &amp; Concrete</h3><p>A modern garage with cedar doors and a brick wall, two cars parked outside and trees behind.</p></div></div>' +
  '<div class="project"><div class="thumb t4">Render</div><div class="body"><span class="tag">2021</span> <span class="tag">Learning project</span><h3>Cobalt Charge</h3><p>A blue sports car facing the camera from a low angle in front of a glass building.</p></div></div>' +
  '</div></div></section>' +

'<section class="cta"><div class="wrap"><h2 class="serif">See the work in full.</h2>' +
  '<p style="color:var(--muted);margin:0">Software, cinematic CGI and documented engineering.</p>' +
  '<div class="btn-row"><a class="btn gold" href="/studio">3D Studio</a><a class="btn" href="/sculpt">Sculpt</a><a class="btn" href="/vfx">VFX</a><a class="btn" href="/hire">Hire me</a></div></div></section>';

const VFX = '<section class="section" style="padding-top:52px"><div class="wrap">' +
  '<p class="eyebrow">VFX Portfolio</p><h1 class="display serif" style="font-size:clamp(32px,5.5vw,56px)">Cinematic images,<em>built frame by frame.</em></h1>' +
  '<p class="lede">Product visualization, cinematic imagery and shot breakdowns, rendered in Blender and composited in Nuke.</p></div></section>' +
'<section class="section"><div class="wrap"><h2 class="serif" style="margin-bottom:24px">Aurelia &mdash; case study</h2>' +
  '<div class="thumb t1" style="aspect-ratio:21/9;margin-bottom:24px">Aurelia &middot; hero render</div>' +
  '<div class="split"><div><p style="color:var(--muted);font-size:14.5px">A CGI smartphone commercial built as the flagship of this portfolio. The work covers modelling, look development, lighting, render passes and the final composite.</p>' +
  '<div class="kv" style="margin-top:18px"><b>Type</b><span>CGI smartphone commercial</span><b>Format</b><span>3840 x 2160, 24 fps</span><b>Built with</b><span>Blender (Cycles), Nuke</span></div></div>' +
  '<div><div class="list-item"><h3>Render passes</h3><p>Beauty, diffuse, specular, transmission, depth and cryptomatte</p></div>' +
  '<div class="list-item"><h3>Look development</h3><p>Anodized aluminium, glass and micro-textured polymer</p></div>' +
  '<div class="list-item"><h3>Composite</h3><p>Nuke grade, bloom, grain and delivery</p></div></div></div></div></section>' +
'<section class="section"><div class="wrap"><h2 class="serif" style="margin-bottom:24px">Earlier work</h2><div class="grid3">' +
  '<div class="project"><div class="thumb t2">Render</div><div class="body"><span class="tag">2023</span><h3>Golden Hour Departure</h3><p>A propeller airliner on an empty apron under low sun.</p></div></div>' +
  '<div class="project"><div class="thumb t3">Render</div><div class="body"><span class="tag">2022</span><h3>Cedar &amp; Concrete</h3><p>A modern garage with cedar doors and a brick wall.</p></div></div>' +
  '<div class="project"><div class="thumb t4">Render</div><div class="body"><span class="tag">2021</span><h3>Cobalt Charge</h3><p>A blue sports car from a low angle in front of a glass building.</p></div></div>' +
  '<div class="project"><div class="thumb t1">Render</div><div class="body"><span class="tag">Study</span><h3>Rotor Study</h3><p>A helicopter study on rotor motion blur and dust.</p></div></div>' +
  '<div class="project"><div class="thumb t3">Render</div><div class="body"><span class="tag">Study</span><h3>Hull &amp; Wake</h3><p>A boat on open water with wake simulation.</p></div></div>' +
  '<div class="project"><div class="thumb t4">Render</div><div class="body"><span class="tag">Study</span><h3>Rolling Steel</h3><p>A rolling steel ball exercising metal shading.</p></div></div>' +
  '</div></div></section>';

const ABOUT = '<section class="section" style="padding-top:52px"><div class="wrap"><p class="eyebrow">About</p>' +
  '<h1 class="display serif" style="font-size:clamp(32px,5.5vw,56px)">Engineering precision.<em>Cinematic imagination.</em></h1></div></section>' +
'<section class="section"><div class="wrap split"><h2 class="serif" style="font-size:30px">A portfolio of CGI, 3D rendering and VFX work, grounded in mechatronics engineering and CAD.</h2><div>' +
  '<p style="color:var(--muted);font-size:14.5px">The work sits between two disciplines: the technical rigour of engineering and the visual language of cinema.</p>' +
  '<div class="list-item"><h3>CGI, 3D rendering &amp; VFX</h3><p>Product visualization, cinematic imagery and shot breakdowns</p></div>' +
  '<div class="list-item"><h3>Blender software &amp; tooling</h3><p>FrameSentry: offline-first render sequence quality control</p></div>' +
  '<div class="list-item"><h3>Engineering and autonomy</h3><p>Mechatronics, CAD foundations and an autonomous-racing controller</p></div>' +
  '</div></div></section>';

const HIRE = '<section class="section" style="padding-top:52px"><div class="wrap"><p class="eyebrow" style="color:var(--gold)">Hire me</p>' +
  '<h1 class="display serif" style="font-size:clamp(32px,5.5vw,56px)">Let&rsquo;s build<em>something precise.</em></h1>' +
  '<p class="lede">CGI, 3D rendering, VFX and technical work. Tell me what you are making and what it needs to look like.</p></div></section>' +
'<section class="section"><div class="wrap grid2">' +
  '<div class="card"><h3 class="serif" style="font-size:23px;margin:0 0 8px">Product visualization</h3><p style="color:var(--muted);font-size:14px;margin:0">CGI product imagery and commercials, from look development to final composite.</p></div>' +
  '<div class="card"><h3 class="serif" style="font-size:23px;margin:0 0 8px">VFX &amp; shot work</h3><p style="color:var(--muted);font-size:14px;margin:0">Shot breakdowns, render passes and compositing for cinematic sequences.</p></div>' +
  '<div class="card"><h3 class="serif" style="font-size:23px;margin:0 0 8px">Technical &amp; tooling</h3><p style="color:var(--muted);font-size:14px;margin:0">Blender tooling, pipeline quality control and engineering-led problem solving.</p></div>' +
  '<div class="card"><h3 class="serif" style="font-size:23px;margin:0 0 8px">Get in touch</h3><p style="color:var(--muted);font-size:14px;margin:0 0 14px">Send a short brief with references and a deadline.</p><a class="btn gold" href="mailto:hello@youssef.studio">Email hello@youssef.studio</a></div>' +
  '</div></section>';

const BOOT_JS = [
"import * as THREE from 'three';",
"import { OrbitControls } from 'three/addons/controls/OrbitControls.js';",
"import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';",
"import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';",
"export function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}",
"export function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}",
"export function boot(el){",
"  const scene=new THREE.Scene();",
"  scene.background=new THREE.Color(0x0a0a0c);",
"  const cam=new THREE.PerspectiveCamera(38,el.clientWidth/el.clientHeight,0.1,100);",
"  cam.position.set(2.6,1.9,3.4);",
"  const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});",
"  renderer.setPixelRatio(Math.min(devicePixelRatio,2));",
"  renderer.setSize(el.clientWidth,el.clientHeight);",
"  renderer.toneMapping=THREE.ACESFilmicToneMapping;",
"  renderer.toneMappingExposure=1.05;",
"  el.appendChild(renderer.domElement);",
"  const pmrem=new THREE.PMREMGenerator(renderer);",
"  scene.environment=pmrem.fromScene(new RoomEnvironment(),0.04).texture;",
"  const key=new THREE.DirectionalLight(0xfff2dd,2.2);key.position.set(4,6,3);scene.add(key);",
"  const rim=new THREE.DirectionalLight(0x8f7de0,1.4);rim.position.set(-4,2,-4);scene.add(rim);",
"  scene.add(new THREE.AmbientLight(0xffffff,0.25));",
"  const controls=new OrbitControls(cam,renderer.domElement);",
"  controls.enableDamping=true;controls.dampingFactor=0.08;controls.minDistance=1.6;controls.maxDistance=12;",
"  controls.autoRotate=true;controls.autoRotateSpeed=0.9;",
"  const group=new THREE.Group();scene.add(group);",
"  addEventListener('resize',function(){cam.aspect=el.clientWidth/el.clientHeight;cam.updateProjectionMatrix();renderer.setSize(el.clientWidth,el.clientHeight);});",
"  (function loop(){requestAnimationFrame(loop);controls.update();renderer.render(scene,cam);})();",
"  return {scene:scene,cam:cam,renderer:renderer,controls:controls,group:group};",
"}",
"export function clearGroup(g){while(g.children.length){const c=g.children.pop();if(c.geometry)c.geometry.dispose();if(c.material){if(c.material.map)c.material.map.dispose();c.material.dispose();}}}",
"export function exportGLB(obj,name){const ex=new GLTFExporter();ex.parse(obj,function(buf){const blob=new Blob([buf],{type:'model/gltf-binary'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name+'.glb';a.click();},function(e){alert('Export failed: '+e);},{binary:true});}",
"export function recordTurntable(renderer,controls,seconds){",
"  const stream=renderer.domElement.captureStream(30);",
"  const rec=new MediaRecorder(stream,{mimeType:'video/webm',videoBitsPerSecond:6000000});",
"  const chunks=[];rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data);};",
"  rec.onstop=function(){const blob=new Blob(chunks,{type:'video/webm'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='turntable.webm';a.click();};",
"  const wasAuto=controls.autoRotate;controls.autoRotate=false;",
"  const start=performance.now();const total=seconds*1000;const from=controls.getAzimuthalAngle();",
"  rec.start();",
"  (function spin(){const t=Math.min(1,(performance.now()-start)/total);controls.setAzimuthalAngle(from+t*Math.PI*2);controls.update();",
"   if(t<1){requestAnimationFrame(spin);}else{rec.stop();controls.autoRotate=wasAuto;}})();",
"}"
].join("\n");

const STUDIO_JS = [
"import * as THREE from 'three';",
"import { boot, clearGroup, hash, rng, exportGLB, recordTurntable } from '/lib/three-boot.js';",
"const stage=document.getElementById('stage');",
"const S=boot(stage);",
"const hud=document.getElementById('hud');",
"const promptEl=document.getElementById('prompt');",
"const styleEl=document.getElementById('style');",
"const detailEl=document.getElementById('detail');",
"const keyEl=document.getElementById('geminiKey');",
"const saveKeyBtn=document.getElementById('saveKey');",
"if(keyEl&&localStorage.getItem('gemini_api_key')){keyEl.value=localStorage.getItem('gemini_api_key');}",
"if(saveKeyBtn&&keyEl){saveKeyBtn.onclick=function(){localStorage.setItem('gemini_api_key',keyEl.value.trim());saveKeyBtn.textContent='Saved';setTimeout(function(){saveKeyBtn.textContent='Save key';},1500);};}",
"const PAL={gold:0xc9a24a,blue:0x2f6bff,red:0xd23b2e,green:0x2fae6a,black:0x141414,white:0xf0ede6,purple:0x7b5cff,orange:0xe08a3c,silver:0xd8d8dc};",
"function pickColor(p){for(const k in PAL){if(p.toLowerCase().indexOf(k)>=0)return PAL[k];}return 0xb9b2a4;}",
"function build(){",
"  const p=promptEl.value||'abstract form';",
"  const seed=hash(p+'|'+styleEl.value+'|'+detailEl.value);",
"  const r=rng(seed);",
"  clearGroup(S.group);",
"  const det=parseInt(detailEl.value,10);",
"  const shapes=[",
"    new THREE.IcosahedronGeometry(1,det),",
"    new THREE.TorusKnotGeometry(0.72,0.24,40*det,8*det),",
"    new THREE.SphereGeometry(1,20*det,14*det),",
"    new THREE.BoxGeometry(1.5,1.5,1.5,8*det,8*det,8*det),",
"    new THREE.TorusGeometry(0.82,0.3,10*det,24*det),",
"    new THREE.ConeGeometry(0.9,1.8,8*det,4*det),",
"    new THREE.CylinderGeometry(0.7,0.7,1.6,10*det,4*det)];",
"  const g=shapes[Math.floor(r()*shapes.length)];",
"  const pos=g.attributes.position;const v=new THREE.Vector3();",
"  const amp=0.06+r()*0.22;const f1=1.4+r()*2.2,f2=1.4+r()*2.2,f3=1.4+r()*2.2;",
"  const ph1=r()*6.28,ph2=r()*6.28,ph3=r()*6.28;",
"  for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i);",
"    const n=Math.sin(v.x*f1+ph1)*Math.cos(v.y*f2+ph2)*Math.sin(v.z*f3+ph3);",
"    v.multiplyScalar(1+amp*n);pos.setXYZ(i,v.x,v.y,v.z);}",
"  pos.needsUpdate=true;g.computeVertexNormals();",
"  const col=pickColor(p);const st=styleEl.value;let mat;",
"  if(st==='glass'){mat=new THREE.MeshPhysicalMaterial({color:col,metalness:0,roughness:0.05,transmission:1,thickness:1.2,ior:1.5,envMapIntensity:1.6});}",
"  else if(st==='chrome'){mat=new THREE.MeshPhysicalMaterial({color:col,metalness:1,roughness:0.08,envMapIntensity:1.8});}",
"  else if(st==='ceramic'){mat=new THREE.MeshPhysicalMaterial({color:col,metalness:0,roughness:0.3,clearcoat:1,clearcoatRoughness:0.1});}",
"  else if(st==='clay'){mat=new THREE.MeshStandardMaterial({color:0x9c8f7d,metalness:0,roughness:0.85,flatShading:true});}",
"  else{mat=new THREE.MeshPhysicalMaterial({color:col,metalness:0.85,roughness:0.22,envMapIntensity:1.4});}",
"  const mesh=new THREE.Mesh(g,mat);S.group.add(mesh);",
"  const ring=new THREE.Mesh(new THREE.RingGeometry(1.9,1.92,96),new THREE.MeshBasicMaterial({color:0x2b2721,side:THREE.DoubleSide}));",
"  ring.rotation.x=-Math.PI/2;ring.position.y=-1.55;S.group.add(ring);",
"  const pts=[];for(let i=0;i<220;i++){pts.push((r()-0.5)*9,(r()-0.5)*6,(r()-0.5)*9);}",
"  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));",
"  S.group.add(new THREE.Points(pg,new THREE.PointsMaterial({color:0xc9a24a,size:0.02,transparent:true,opacity:0.55})));",
"  const tris=g.index?g.index.count/3:g.attributes.position.count/3;",
"  hud.innerHTML='<b>'+Math.round(pos.count)+'</b> verts &middot; <b>'+Math.round(tris)+'</b> tris &middot; <b>'+st+'</b> &middot; seed <b>'+seed.toString(16)+'</b>';",
"}",
"document.getElementById('gen').onclick=build;",
"document.getElementById('rand').onclick=function(){promptEl.value=['polished chrome sculpture','gold torus knot','glass abstract form','ceramic vessel','matte clay study','purple metallic shell'][Math.floor(Math.random()*6)];build();};",
"document.getElementById('glb').onclick=function(){exportGLB(S.group,'youssef-studio-model');};",
"document.getElementById('vid').onclick=function(e){e.target.textContent='Recording...';recordTurntable(S.renderer,S.controls,4);setTimeout(function(){e.target.textContent='Record turntable video';},4300);};",
"build();"
].join("\n");

const STUDIO = '<section class="section" style="padding-top:44px"><div class="wrap">' +
  '<p class="eyebrow" style="color:var(--gold)">3D Studio</p>' +
  '<h1 class="display serif" style="font-size:clamp(30px,5vw,50px);margin-bottom:10px">Describe it.<em>Then orbit it.</em></h1>' +
  '<p class="lede">Type an object and the studio builds a real 3D mesh in your browser: deform it, light it, export a GLB, or record a 360&deg; turntable video.</p>' +
  '<div class="studio">' +
    '<div class="panel"><h4>Prompt</h4>' +
      '<div class="field"><textarea id="prompt" rows="3">polished gold sculpture</textarea></div>' +
      '<div class="field"><label>Material</label><select id="style" style="width:100%;background:#0e0d10;border:1px solid var(--line);color:var(--text);padding:9px 10px;font-family:inherit;font-size:13px">' +
        '<option value="metal">Metal</option><option value="chrome">Chrome</option><option value="glass">Glass</option><option value="ceramic">Ceramic</option><option value="clay">Clay</option></select></div>' +
      '<div class="field"><label>Detail</label><input id="detail" type="range" min="2" max="6" value="4"></div>' +
      '<div class="field"><label>Gemini API key</label>' +
        '<input id="geminiKey" type="text" placeholder="Paste Gemini API key">' +
        '<button class="btn" id="saveKey" type="button" style="width:100%;justify-content:center;margin-top:8px">Save key</button></div>' +
      '<button class="btn gold" id="gen" style="width:100%;justify-content:center;margin-bottom:8px">Generate</button>' +
      '<button class="btn" id="rand" style="width:100%;justify-content:center;margin-bottom:8px">Surprise me</button>' +
      '<button class="btn" id="glb" style="width:100%;justify-content:center;margin-bottom:8px">Download .glb</button>' +
      '<button class="btn" id="vid" style="width:100%;justify-content:center">Record turntable video</button>' +
      '<p class="hint">Drag to orbit, scroll to zoom. Video exports as .webm.</p>' +
    '</div>' +
    '<div><div id="stage"><span class="badge">Live 3D</span><div class="hud" id="hud"></div></div>' +
    '<p class="hint">This is a procedural generator running on your device, not an AI mesh model. Cloudflare Workers AI does not currently offer text-to-3D or video generation.</p></div>' +
  '</div></div></section>' +
  '<script type="importmap">{"imports":{"three":"https://unpkg.com/three@0.160.0/build/three.module.js","three/addons/":"https://unpkg.com/three@0.160.0/examples/jsm/"}}</script>' +
  '<script type="module" src="/studio.js"></script>';

const SCULPT_JS = [
"import * as THREE from 'three';",
"import { boot, clearGroup, exportGLB, recordTurntable } from '/lib/three-boot.js';",
"const stage=document.getElementById('stage');",
"const S=boot(stage);",
"const hud=document.getElementById('hud');",
"const depthEl=document.getElementById('depth');",
"let texture=null;let current=null;",
"function sculpt(img){",
"  current=img;",
"  const N=220;",
"  const c=document.createElement('canvas');c.width=N;c.height=N;",
"  const ctx=c.getContext('2d');ctx.drawImage(img,0,0,N,N);",
"  const data=ctx.getImageData(0,0,N,N).data;",
"  const g=new THREE.PlaneGeometry(2,2,N-1,N-1);",
"  const pos=g.attributes.position;const d=parseFloat(depthEl.value);",
"  for(let i=0;i<pos.count;i++){",
"    const px=i%N,py=Math.floor(i/N);",
"    const o=(py*N+px)*4;",
"    const lum=(0.2126*data[o]+0.7152*data[o+1]+0.0722*data[o+2])/255;",
"    pos.setZ(i,(lum-0.5)*d);",
"  }",
"  pos.needsUpdate=true;g.computeVertexNormals();",
"  if(texture)texture.dispose();",
"  texture=new THREE.CanvasTexture(c);",
"  const mat=new THREE.MeshStandardMaterial({map:texture,metalness:0.45,roughness:0.45,side:THREE.DoubleSide});",
"  clearGroup(S.group);",
"  S.group.add(new THREE.Mesh(g,mat));",
"  const back=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshStandardMaterial({color:0x141210,metalness:0.2,roughness:0.9}));",
"  back.position.z=-0.06;S.group.add(back);",
"  const tris=g.index?g.index.count/3:pos.count/3;",
"  hud.innerHTML='<b>'+Math.round(pos.count)+'</b> verts &middot; <b>'+Math.round(tris)+'</b> tris &middot; relief <b>'+d.toFixed(2)+'</b>';",
"}",
"document.getElementById('file').addEventListener('change',function(e){",
"  const f=e.target.files&&e.target.files[0];if(!f)return;",
"  const img=new Image();img.onload=function(){sculpt(img);};img.src=URL.createObjectURL(f);",
"});",
"depthEl.addEventListener('input',function(){if(current)sculpt(current);});",
"document.getElementById('glb').onclick=function(){exportGLB(S.group,'youssef-sculpt');};",
"document.getElementById('vid').onclick=function(e){e.target.textContent='Recording...';recordTurntable(S.renderer,S.controls,4);setTimeout(function(){e.target.textContent='Record turntable video';},4300);};",
"const demo=document.createElement('canvas');demo.width=220;demo.height=220;",
"const dc=demo.getContext('2d');const gr=dc.createRadialGradient(110,110,10,110,110,110);",
"gr.addColorStop(0,'#f0e2c0');gr.addColorStop(0.55,'#8a6f3f');gr.addColorStop(1,'#0b0a09');dc.fillStyle=gr;dc.fillRect(0,0,220,220);",
"const img0=new Image();img0.onload=function(){sculpt(img0);};img0.src=demo.toDataURL();"
].join("\n");

const SCULPT = '<section class="section" style="padding-top:44px"><div class="wrap">' +
  '<p class="eyebrow" style="color:var(--gold)">Image to Sculpt</p>' +
  '<h1 class="display serif" style="font-size:clamp(30px,5vw,50px);margin-bottom:10px">Flat image.<em>Raised relief.</em></h1>' +
  '<p class="lede">Upload a photo or illustration and displace a 3D mesh from its luminance: orbit it, tune relief depth, export a GLB, or record a 360&deg; turntable video.</p>' +
  '<div class="studio">' +
    '<div class="panel"><h4>Source</h4>' +
      '<div class="field"><label>Image file</label><input id="file" type="file" accept="image/*" style="width:100%;color:var(--muted);font-size:12.5px"></div>' +
      '<div class="field"><label>Relief depth</label><input id="depth" type="range" min="0" max="0.8" step="0.02" value="0.28"></div>' +
      '<button class="btn gold" id="glb" style="width:100%;justify-content:center;margin-bottom:8px">Download .glb</button>' +
      '<button class="btn" id="vid" style="width:100%;justify-content:center">Record turntable video</button>' +
      '<p class="hint">Drag to orbit, scroll to zoom. Video exports as .webm.</p>' +
    '</div>' +
    '<div><div id="stage"><span class="badge">Relief 3D</span><div class="hud" id="hud"></div></div>' +
    '<p class="hint">Luminance maps brightness to Z displacement in your browser.</p></div>' +
  '</div></div></section>' +
  '<script type="importmap">{"imports":{"three":"https://unpkg.com/three@0.160.0/build/three.module.js","three/addons/":"https://unpkg.com/three@0.160.0/examples/jsm/"}}</script>' +
  '<script type="module" src="/sculpt.js"></script>';

const MANIFEST = JSON.stringify({
  name: "YOUSSEF.STUDIO",
  short_name: "YoussefStudio",
  start_url: "/",
  display: "standalone",
  background_color: "#0b0a09",
  theme_color: "#0b0a09"
});

const SW_JS = [
  "const CACHE='youssef-studio-v1';",
  "self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['/','/studio','/sculpt','/vfx','/about','/hire','/lib/three-boot.js','/studio.js','/sculpt.js'])));self.skipWaiting();});",
  "self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});"
].join("\n");

function resp(body, type = "text/html; charset=utf-8", status = 200) {
  return new Response(body, { status, headers: { "Content-Type": type } });
}

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === "/lib/three-boot.js") return resp(BOOT_JS, "application/javascript; charset=utf-8");
    if (pathname === "/studio.js") return resp(STUDIO_JS, "application/javascript; charset=utf-8");
    if (pathname === "/sculpt.js") return resp(SCULPT_JS, "application/javascript; charset=utf-8");
    if (pathname === "/manifest.webmanifest") return resp(MANIFEST, "application/manifest+json; charset=utf-8");
    if (pathname === "/sw.js") return resp(SW_JS, "application/javascript; charset=utf-8");
    if (pathname === "/studio") return resp(layout("3D Studio — YOUSSEF.STUDIO", "studio", STUDIO));
    if (pathname === "/sculpt") return resp(layout("Image to Sculpt — YOUSSEF.STUDIO", "sculpt", SCULPT));
    if (pathname === "/vfx") return resp(layout("VFX — YOUSSEF.STUDIO", "vfx", VFX));
    if (pathname === "/about") return resp(layout("About — YOUSSEF.STUDIO", "about", ABOUT));
    if (pathname === "/hire") return resp(layout("Hire Me — YOUSSEF.STUDIO", "hire", HIRE));
    if (pathname === "/") return resp(layout("YOUSSEF.STUDIO", "home", HOME));
    return resp(layout("Not Found — YOUSSEF.STUDIO", "", '<section class="section"><div class="wrap"><h1 class="display serif">404</h1><p class="lede">Page not found.</p><a class="btn" href="/">Back home</a></div></section>'), "text/html; charset=utf-8", 404);
  }
};
