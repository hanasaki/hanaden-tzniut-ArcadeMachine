// SPDX-License-Identifier: AGPL-3.0-only
// Copyright (c) 2026 Frederick Bloom
"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const canvas = $("game-canvas"), ctx = canvas.getContext("2d");
  const sound = window.HAMSound?.create();
  const KEY_VIEW = "ham.preview.view.v1", KEY_SCORES = "ham.preview.scores.v1", KEY_TOUCH = "ham.preview.touch.v1";
  const SEED = 0x48414d, CLASS = ["Standard", "Changed", "Assisted", "Sandbox"];
  const FIELDS = ["x","y","z","score","lives","energy","sector","collected","target","gameOver","paused","difficulty","profile","scoreClass","tick","pulseCooldown","grace"];
  const ABI = ["ham_reset","ham_tick","ham_command","ham_value","ham_entity_count","ham_entity"];
  const clamp = (n,l,h) => Math.max(l, Math.min(h,n));
  const readLocal = key => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const saveLocal = (key,value) => { try { localStorage.setItem(key,value); return true; } catch (_) { return false; } };
  let game = null, ready = false, running = false, committed = false;
  let view = readLocal(KEY_VIEW) === "3D" ? "3D" : "2D";
  let touchMode = ["auto","on","off"].includes(readLocal(KEY_TOUCH)) ? readLocal(KEY_TOUCH) : "auto";
  let controlProfile = -1;
  const coarsePointer = window.matchMedia("(any-pointer: coarse)");
  let width = 1, height = 1, dpr = 1, angle = -Math.PI/2, pulseFlash = 0, lastFrame = 0, accumulator = 0, toastTimer = 0;
  let joy = {x:0,y:0,id:null}, held = new Set(), pointerHeld = new Set(), pulseQueued = false;
  let current = {x:500,y:360,z:0,score:0,lives:0,energy:0,sector:1,collected:0,target:0,gameOver:false,paused:false,difficulty:1,profile:0,scoreClass:0,tick:0,pulseCooldown:0,grace:0,entities:[]};
  function snapshot() {
    return Object.freeze({ready,running,view,player:Object.freeze({x:current.x,y:current.y,z:current.z}),score:current.score,lives:current.lives,energy:current.energy,sector:current.sector,collected:current.collected,target:current.target,gameOver:current.gameOver,paused:current.paused,difficulty:current.difficulty,profile:current.profile,scoreClass:current.scoreClass,tick:current.tick,pulseCooldown:current.pulseCooldown,grace:current.grace,entities:Object.freeze(current.entities.map(e => Object.freeze({...e})))});
  }
  Object.defineProperty(window,"hamSnapshot",{value:snapshot,writable:false,configurable:false});
  function modalOpen(){return !$("settings-drawer").hidden || !$("library-drawer").hidden;}
  function focusGame(){if(running&&!modalOpen())canvas.focus({preventScroll:true});}
  function setModalInert(active){
    $("play-stage").inert=active; $("cabinet-toolbar").inert=active;
  }
  function updateTouch(){
    const visible=touchMode==="on"||(touchMode==="auto"&&(coarsePointer.matches||navigator.maxTouchPoints>0));
    $("touch-layer").hidden=!visible;
    document.querySelector(".command-block").hidden=current.profile!==2;
    $("touch-controls").value=touchMode;
    if(!visible)resetInput();
    layoutControls();
  }
  function sample() {
    const state = {};
    FIELDS.forEach((name,i) => { const n=game.ham_value(i); if(!Number.isFinite(n)) throw Error("Invalid engine response"); state[name]=n; });
    state.gameOver = !!state.gameOver; state.paused = !!state.paused;
    const count = game.ham_entity_count();
    if (!Number.isInteger(count) || count<0 || count>32) throw Error("Invalid engine entity count");
    state.entities = Array.from({length:count},(_,i) => {
      const [x,y,z,radius,kind] = Array.from({length:5},(_,j)=>game.ham_entity(i,j));
      if (![x,y,z,radius,kind].every(Number.isFinite)) throw Error("Invalid entity");
      return {x,y,z,radius,kind};
    });
    if (state.pulseCooldown > current.pulseCooldown && state.tick > current.tick) pulseFlash = 20;
    if (running) sound?.observe(current, state);
    current = state;
  }
  function status(text,type) { $("status-text").textContent=text; $("status").className="status "+type; }
  function toast(text) {
    clearTimeout(toastTimer); $("toast").textContent=text; $("toast").hidden=false;
    toastTimer=setTimeout(()=>{$("toast").hidden=true;},2300);
  }
  function fail(error) {
    ready=false; running=false; resetInput(); status("Engine error","error");
    $("game-overlay").hidden=false; $("overlay-kicker").textContent="ENGINE ERROR";
    $("overlay-title").textContent="Unable to launch"; $("overlay-description").textContent="Local engine unavailable or incompatible. Reload from the complete distribution.";
    $("start-button").disabled=true;
    for(const id of ["view-toggle","difficulty","profile","add-life","pulse-button","depth-up","depth-down","pause-button","restart-button"]) $(id).disabled=true;
    console.warn("Arcade engine unavailable:",error);
  }
  function display() {
    const s=current;
    $("score").textContent=String(s.score).padStart(6,"0"); $("lives").textContent=s.lives;
    $("energy").textContent=s.energy+"%"; $("energy-bar").style.width=clamp(s.energy,0,100)+"%";
    $("energy-bar").parentElement.setAttribute("aria-valuenow",s.energy);
    $("sector").textContent=String(s.sector).padStart(2,"0");
    $("collection").textContent=s.collected+" / "+s.target+" cores";
    $("difficulty").value=String(s.difficulty); $("profile").value=String(s.profile);
    $("score-class").textContent=CLASS[s.scoreClass] || "Unknown"; $("score-class").dataset.class=String(s.scoreClass);
    $("pause-button").textContent=s.paused?"Resume":"Pause"; $("pause-button").setAttribute("aria-pressed",String(s.paused));
    $("pause-indicator").hidden=!s.paused || s.gameOver;
    $("pulse-state").textContent=s.pulseCooldown>0?"Recharging":s.energy<25?"Low energy":"Defense";
    $("pause-button").disabled=!ready||!running||s.gameOver;
    $("add-life").disabled=!ready||s.gameOver||s.lives>=99;
    $("pulse-button").disabled=!ready||!running||s.paused||s.gameOver;
    $("depth-up").disabled=$("depth-down").disabled=!ready||!running||s.paused||s.gameOver||s.profile!==2;
    $("difficulty").disabled=$("profile").disabled=!ready||s.gameOver;
    if(controlProfile!==s.profile){controlProfile=s.profile;updateTouch();}
    $("restart-button").disabled=!ready;
    $("start-button").disabled=!ready;
  }
  function setView(next, persist=true) {
    if (next!=="2D" && next!=="3D") return;
    const previous=view;
    view=next;
    try { render(); } catch(error) { view=previous; toast("View change unavailable"); console.warn(error); return; }
    $("view-toggle").textContent="View: "+view;
    $("view-toggle").setAttribute("aria-pressed",String(view==="3D"));
    $("field-label").textContent=view==="3D"?"3D PERSPECTIVE FIELD":"2D FLIGHT FIELD";
    if(persist&&!saveLocal(KEY_VIEW,view)) toast("View set; local storage unavailable");
  }
  function storedScores() {
    try {
      const data=JSON.parse(readLocal(KEY_SCORES)||"[]");
      if(!Array.isArray(data)) return [];
      return data.filter(s=>s && Number.isSafeInteger(s.score)&&s.score>0&&s.score<=0xffffffff&&Number.isInteger(s.scoreClass)&&s.scoreClass>=0&&s.scoreClass<4&&Number.isInteger(s.difficulty)&&s.difficulty>=0&&s.difficulty<4&&Number.isInteger(s.profile)&&s.profile>=0&&s.profile<3&&Number.isInteger(s.sector)&&s.sector>=1&&s.sector<=9999&&Number.isInteger(s.seed)&&typeof s.recordedAt==="string").slice(0,80);
    } catch(_) { return []; }
  }
  function scoreboard(scores=storedScores()) {
    const list=$("high-scores"); list.replaceChildren();
    CLASS.forEach((label,scoreClass)=>{
      const best=scores.filter(s=>s.scoreClass===scoreClass).sort((a,b)=>b.score-a.score)[0];
      const item=document.createElement("li"), caption=document.createElement("div"), record=document.createElement("strong"), name=document.createElement("span"), info=document.createElement("small");
      caption.className="score-caption"; name.textContent=label; info.textContent=best?"Sector "+best.sector:"No record";
      record.textContent=best?String(best.score).padStart(6,"0"):"—"; if(!best) record.className="empty-score";
      caption.append(name,info); item.append(caption,record); list.append(item);
    });
  }
  function commitScore() {
    if(committed || current.score<=0) return;
    committed=true;
    const scores=storedScores();
    scores.push({score:current.score,scoreClass:current.scoreClass,difficulty:current.difficulty,profile:current.profile,sector:current.sector,seed:SEED,recordedAt:new Date().toISOString()});
    const bounded=CLASS.flatMap((_,i)=>scores.filter(s=>s.scoreClass===i).sort((a,b)=>b.score-a.score).slice(0,20));
    if(!saveLocal(KEY_SCORES,JSON.stringify(bounded))) toast("Score recorded for this session only");
    scoreboard(bounded);
  }
  function resetInput() {
    held.clear(); pointerHeld.clear(); pulseQueued=false; joy={x:0,y:0,id:null};
    $("joystick-knob").style.transform="translate(-50%, -50%)";
  }
  function start(event) {
    if(!ready) return;
    if(current.gameOver) { restart(event); return; }
    void sound?.launch(event);
    running=true; accumulator=0; resetInput(); $("game-overlay").hidden=true; status("Flight active","ready");
    display(); canvas.focus({preventScroll:true});
  }
  function restart(event) {
    if(!ready) return;
    commitScore(); game.ham_reset(SEED); committed=false; pulseFlash=0; angle=-Math.PI/2; sample(); start(event);
  }
  function command(op,value) {
    if(!ready) return false;
    const ok=game.ham_command(op,value)===1;
    sample(); display();
    if(!ok) toast("Command unavailable in this flight");
    return ok;
  }
  function pause() {
    if(!ready||!running||current.gameOver) return;
    if(command(4,current.paused?0:1)){
      resetInput(); accumulator=0; status(current.paused?"Paused":"Flight active","ready");
    }
  }
  function endFlight() {
    commitScore(); running=false; resetInput(); status("Flight ended","ready");
    $("overlay-kicker").textContent="MISSION COMPLETE";
    $("overlay-title").textContent="Flight ended";
    $("overlay-description").textContent="Score "+current.score+" · "+CLASS[current.scoreClass]+" class · Sector "+current.sector;
    $("start-button").textContent="Fly again"; $("game-overlay").hidden=false; display();
  }
  const MOVEMENT=new Set(["w","a","s","d","arrowup","arrowleft","arrowdown","arrowright","i","j","k","m","q","e"," "]);
  const focusInput = t => !!t&&(["INPUT","SELECT","TEXTAREA","BUTTON"].includes(t.tagName)||t.isContentEditable);
  window.addEventListener("keydown",e=>{
    const k=e.key.toLowerCase();
    if(k==="escape"&&!$("settings-drawer").hidden){closeSettings();e.preventDefault();return;}
    if(k==="escape"&&!$("library-drawer").hidden){closeLibrary();e.preventDefault();return;}
    if(modalOpen())return;
    if(focusInput(e.target)) return;
    if(k==="p"&&!e.repeat) {pause();e.preventDefault();return;}
    if(MOVEMENT.has(k)){e.preventDefault();if(k===" "&&!held.has(k)&&running) pulseQueued=true;held.add(k);}
  });
  window.addEventListener("keyup",e=>held.delete(e.key.toLowerCase()));
  window.addEventListener("blur",resetInput);
  document.addEventListener("visibilitychange",()=>{if(document.hidden){resetInput();accumulator=0;}});
  function joystickPosition(event) {
    const r=$("joystick").getBoundingClientRect(), rad=Math.min(r.width,r.height)/2;
    let x=(event.clientX-r.left-r.width/2)/rad, y=(event.clientY-r.top-r.height/2)/rad;
    const magnitude=Math.max(1,Math.hypot(x,y)); x/=magnitude;y/=magnitude;
    joy.x=Math.abs(x)<.06?0:x; joy.y=Math.abs(y)<.06?0:y;
    $("joystick-knob").style.transform="translate(calc(-50% + "+(x*rad*.56)+"px), calc(-50% + "+(y*rad*.56)+"px))";
  }
  $("joystick").addEventListener("pointerdown",e=>{if(joy.id!==null||!running||current.paused)return;e.preventDefault();joy.id=e.pointerId;$("joystick").setPointerCapture(e.pointerId);joystickPosition(e);});
  $("joystick").addEventListener("pointermove",e=>{if(joy.id===e.pointerId)joystickPosition(e);});
  function joystickEnd(e){if(joy.id!==e.pointerId)return;joy={x:0,y:0,id:null};$("joystick-knob").style.transform="translate(-50%, -50%)";}
  ["pointerup","pointercancel","lostpointercapture"].forEach(name=>$("joystick").addEventListener(name,joystickEnd));
  function bindHold(id,action) {
    const el=$(id);
    el.addEventListener("pointerdown",e=>{if(el.disabled)return;e.preventDefault();el.setPointerCapture(e.pointerId);pointerHeld.add(action);if(action==="pulse")pulseQueued=true;});
    ["pointerup","pointercancel","lostpointercapture"].forEach(n=>el.addEventListener(n,()=>pointerHeld.delete(action)));
    el.addEventListener("click",e=>{if(action==="pulse"&&e.detail===0&&!el.disabled)pulseQueued=true;});
    el.addEventListener("keydown",e=>{if((e.key===" "||e.key==="Enter")&&!el.disabled){e.preventDefault();pointerHeld.add(action);if(action==="pulse")pulseQueued=true;}});
    el.addEventListener("keyup",e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();pointerHeld.delete(action);}});
    el.addEventListener("blur",()=>pointerHeld.delete(action));
  }
  bindHold("depth-up","up"); bindHold("depth-down","down"); bindHold("pulse-button","pulse");
  function input() {
    if(modalOpen()){pulseQueued=false;return [0,0,0,0];}
    const has=(...keys)=>keys.some(k=>held.has(k))?1:0;
    let x=has("d","arrowright","k")-has("a","arrowleft","j")+joy.x;
    let y=has("s","arrowdown","m")-has("w","arrowup","i")+joy.y;
    let z=has("q")-has("e")+(pointerHeld.has("up")?1:0)-(pointerHeld.has("down")?1:0);
    let pulse=held.has(" ")||pointerHeld.has("pulse")||pulseQueued; pulseQueued=false;
    try {
      const gp=Array.from(navigator.getGamepads?.()||[]).find(p=>p?.connected);
      if(gp) {
        const axis=i=>Math.abs(gp.axes[i]||0)>.16?gp.axes[i]:0;
        const button=i=>gp.buttons[i]?.pressed?1:0;
        x+=axis(0)+button(15)-button(14);y+=axis(1)+button(13)-button(12);
        z+=button(5)-button(4); pulse=pulse||!!button(0);
      }
    }catch(_){}
    const mag=Math.max(1,Math.hypot(x,y));x/=mag;y/=mag;
    if(Math.hypot(x,y)>.04) angle=Math.atan2(y,x);
    return [Math.round(clamp(x,-1,1)*32767),Math.round(clamp(y,-1,1)*32767),Math.round(clamp(z,-1,1)*32767),pulse?1:0];
  }
  $("start-button").addEventListener("click",start);
  $("restart-button").addEventListener("click",restart);
  const soundButton=$("sound-toggle");
  function showSound(){
    const available=!!sound?.supported;
    soundButton.disabled=!available;
    soundButton.textContent=available?(sound.muted?"♪×":"♪"):"♪×";
    soundButton.setAttribute("aria-pressed",String(available&&sound.muted));
    soundButton.setAttribute("aria-label",available?(sound.muted?"Unmute game sound":"Mute game sound"):"Game sound unavailable");
    soundButton.title=available?(sound.muted?"Unmute game sound":"Mute game sound"):"Game sound unavailable";
  }
  showSound();
  soundButton.addEventListener("click",event=>{sound?.toggle(event);showSound();if(running&&$("settings-drawer").hidden)canvas.focus({preventScroll:true});});
  for(const type of ["pointerup","keydown","click"]) window.addEventListener(type,event=>{
    if(running) void sound?.unlock(event);
  },{capture:true});
  $("pause-button").addEventListener("click",()=>{pause();canvas.focus({preventScroll:true});});
  $("view-toggle").addEventListener("click",()=>{setView(view==="2D"?"3D":"2D");focusGame();});
  $("difficulty").addEventListener("change",e=>{command(1,Number(e.target.value));focusGame();});
  $("profile").addEventListener("change",e=>{command(2,Number(e.target.value));focusGame();});
  $("add-life").addEventListener("click",()=>{if(command(3,1))toast("Life added · Assisted score class");focusGame();});
  function openLibrary(){
    if(modalOpen())return;resetInput();$("library-drawer").hidden=false;$("library-button").setAttribute("aria-expanded","true");setModalInert(true);$("library-search").focus();
  }
  function closeLibrary(){
    $("library-drawer").hidden=true;$("library-button").setAttribute("aria-expanded","false");setModalInert(false);$("library-button").focus();
  }
  function openSettings(){
    if(modalOpen())return;resetInput();$("settings-drawer").hidden=false;$("settings-button").setAttribute("aria-expanded","true");
    setModalInert(true);$("settings-close").focus();
  }
  function closeSettings(){
    resetInput();$("settings-drawer").hidden=true;$("settings-button").setAttribute("aria-expanded","false");
    setModalInert(false);$("settings-button").focus({preventScroll:true});
  }
  $("settings-button").addEventListener("click",openSettings);
  $("settings-close").addEventListener("click",closeSettings);
  $("settings-drawer").addEventListener("click",e=>{if(e.target===$("settings-drawer"))closeSettings();});
  $("settings-drawer").addEventListener("keydown",e=>{
    if(e.key!=="Tab")return;
    const items=Array.from($("settings-drawer").querySelectorAll("button:not([disabled]),select:not([disabled]),a[href]")).filter(n=>n.getClientRects().length);
    const first=items[0],last=items.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}
  });
  $("touch-controls").addEventListener("change",e=>{
    if(!["auto","on","off"].includes(e.target.value))return;
    touchMode=e.target.value;saveLocal(KEY_TOUCH,touchMode);resetInput();updateTouch();
  });
  coarsePointer.addEventListener?.("change",()=>{resetInput();updateTouch();});
  $("library-button").addEventListener("click",openLibrary);$("library-close").addEventListener("click",closeLibrary);
  $("library-select").addEventListener("click",()=>{closeLibrary();focusGame();});
  $("library-drawer").addEventListener("click",e=>{if(e.target===$("library-drawer"))closeLibrary();});
  $("library-drawer").addEventListener("keydown",e=>{
    if(e.key!=="Tab")return;
    const controls=[$("library-close"),$("library-search"),...($("library-game").hidden?[]:[$("library-select")])];
    const first=controls[0],last=controls.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  });
  $("library-search").addEventListener("input",e=>{
    const haystack="asteroid belt space adventure energy collection 2d 3d flight arcade local original";
    const matches=e.target.value.toLowerCase().trim().split(/\s+/).every(term=>haystack.includes(term));
    $("library-game").hidden=!matches;$("library-no-results").hidden=matches;
  });

  // View-only rendering. All positions, collisions, progress and score come from WASM.
  const stars=Array.from({length:240},(_,i)=>{
    const random=n=>{const t=Math.sin(n*127.1+311.7)*43758.5453123;return t-Math.floor(t);};
    return [random(i*3),random(i*3+1),random(i*3+2)];
  });
  const colors={rock:["#8094ab","#445d77","#536d85"],core:["#9af8ec","#247e80","#4adcc9"],ship:["#c9fcf7","#258d9d","#6ae6e1"]};
  function polygon(points,fill,stroke,lineWidth=1){
    if(points.length===0)return;ctx.beginPath();ctx.moveTo(points[0].x,points[0].y);
    for(const p of points.slice(1))ctx.lineTo(p.x,p.y);ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lineWidth;ctx.stroke();}
  }
  function line(a,b,color,w=1){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();}
  function circle(x,y,r,fill,stroke,w=1){ctx.beginPath();ctx.arc(x,y,Math.max(.5,r),0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.lineWidth=w;ctx.strokeStyle=stroke;ctx.stroke();}}
  function background(){
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const g=ctx.createRadialGradient(width*.68,height*.42,0,width*.54,height*.48,width*.73);
    g.addColorStop(0,"#13283c");g.addColorStop(.47,"#0a182c");g.addColorStop(1,"#030b15");
    ctx.fillStyle=g;ctx.fillRect(0,0,width,height);
    for(const [x,y,b] of stars){ctx.fillStyle=b>.93?"#b2dce6":b>.62?"#54758c":"#243c51";const s=b>.94?1.6:Math.max(.65,b*1.2);ctx.fillRect(x*width,y*height,s,s);}
  }
  function area() {
    const canvasRect=canvas.getBoundingClientRect(),hud=document.querySelector(".hud").getBoundingClientRect();
    const top=document.querySelector(".hud").classList.contains("rail-hud")?5:clamp(hud.bottom-canvasRect.top+5,5,Math.max(5,height-20)),bottom=Math.max(top+1,height-5);
    return {cx:width/2,cy:(top+bottom)/2,spaceW:Math.max(1,width-10),spaceH:Math.max(1,bottom-top),top,bottom};
  }
  function worldRect(){
    const a=area(),scale=Math.min(a.spaceW/1000,a.spaceH/720),w=1000*scale,h=720*scale;
    return {x:a.cx-w/2,y:a.cy-h/2,width:w,height:h};
  }
  function layoutControls(){
    if($("touch-layer").hidden)return;
    const a=area(),r=worldRect(),joyBlock=document.querySelector(".joystick-block"),pulseBlock=document.querySelector(".pulse-block"),depthBlock=document.querySelector(".command-block");
    if(!joyBlock||!pulseBlock||!depthBlock)return;
    const j=Math.max(58,$("joystick").offsetWidth),p=Math.max(58,$("pulse-button").offsetWidth);
    const set=(el,x,y)=>{el.style.left=clamp(x,el.offsetWidth/2+4,Math.max(el.offsetWidth/2+4,width-el.offsetWidth/2-4))+"px";el.style.top=clamp(y,el.offsetHeight/2+4,Math.max(el.offsetHeight/2+4,height-el.offsetHeight/2-4))+"px";el.style.right="auto";el.style.bottom="auto";};
    const left=r.x,right=width-r.x-r.width,below=height-r.y-r.height;
    if(left>=j+10&&right>=p+10){
      const y=a.cy;set(joyBlock,left/2,y);set(pulseBlock,width-right/2,y+23);
      if(!depthBlock.hidden)set(depthBlock,width-right/2,y-p/2-13);
    }else{
      const bottomY=below>=Math.max(j,p)+10?r.y+r.height+below/2:height-Math.max(j,p)/2-7;
      set(joyBlock,j/2+8,bottomY);set(pulseBlock,width-p/2-8,bottomY);
      if(!depthBlock.hidden)set(depthBlock,width/2,bottomY);
    }
  }
  function geometry(){
    const c=canvas.getBoundingClientRect(),a=area(),r=worldRect(),rect=(el)=>{const v=el.getBoundingClientRect();return Object.freeze({x:v.x,y:v.y,width:v.width,height:v.height});};
    return Object.freeze({
      view,viewport:Object.freeze({width:window.innerWidth,height:window.innerHeight}),stage:rect(canvas),toolbar:rect($("cabinet-toolbar")),
      safe:Object.freeze({x:c.x+(width-a.spaceW)/2,y:c.y+a.top,width:a.spaceW,height:a.spaceH}),
      world:Object.freeze({x:c.x+r.x,y:c.y+r.y,width:r.width,height:r.height}),
      controls:Object.freeze(["joystick","pulse-button","depth-up","depth-down"].filter(id=>$(id).getClientRects().length).map(id=>Object.freeze({id,...rect($(id))})))
    });
  }
  Object.defineProperty(window,"hamLayoutSnapshot",{value:geometry,writable:false,configurable:false});
  function topDown() {
    const a=area(), scale=Math.min(a.spaceW/1000,a.spaceH/720);
    const point=(x,y)=>({x:a.cx+(x-500)*scale,y:a.cy+(y-360)*scale});
    const left=point(0,0),right=point(1000,720);
    ctx.strokeStyle="#32607580";ctx.lineWidth=1;ctx.strokeRect(left.x,left.y,right.x-left.x,right.y-left.y);
    for(let x=100;x<1000;x+=100)line(point(x,0),point(x,720),"#29465b4f");
    for(let y=90;y<720;y+=90)line(point(0,y),point(1000,y),"#29465b4f");
    const eSorted=current.entities.map((e,i)=>({...e,i})).sort((a,b)=>a.z-b.z);
    for(const e of eSorted){
      const p=point(e.x,e.y), r=Math.max(3,e.radius*scale), depthFactor=current.profile===2?clamp(1-Math.abs(e.z-current.z)/245,.32,1):1;
      ctx.globalAlpha=depthFactor;
      if(e.kind===1){
        ctx.shadowColor="#50f8df";ctx.shadowBlur=10;
        polygon([{x:p.x,y:p.y-r},{x:p.x+r*.72,y:p.y},{x:p.x,y:p.y+r},{x:p.x-r*.72,y:p.y}],"#38d4bc","#a5fff1",1.3);
        ctx.shadowBlur=0;circle(p.x,p.y,r*1.35,null,"#52dfcd55");
      }else{
        const path=Array.from({length:9},(_,i)=>{const ang=i*Math.PI*2/9+e.i*.73;const rr=r*(.82+.18*Math.sin(i*3.14+e.i));return {x:p.x+Math.cos(ang)*rr,y:p.y+Math.sin(ang)*rr};});
        const g=ctx.createLinearGradient(p.x-r,p.y-r,p.x+r,p.y+r);g.addColorStop(0,"#9cabb9");g.addColorStop(.55,"#4e617c");g.addColorStop(1,"#263a50");
        polygon(path,g,"#9cbbce",.8);polygon([path[1],path[2],{x:p.x+r*.16,y:p.y-r*.13},path[0]],"#8295ab66",null);
        circle(p.x-r*.19,p.y+r*.13,r*.26,"#233b50a0","#8096a34a");
      }
      ctx.globalAlpha=1;
      if(current.profile===2&&Math.abs(e.z-current.z)>35){ctx.fillStyle="#879aad";ctx.font="9px monospace";ctx.fillText((e.z>=0?"+":"")+Math.round(e.z),p.x+Math.max(r,7),p.y+3);}
    }
    const p=point(current.x,current.y), r=Math.max(8,15*scale);
    if(pulseFlash>0)circle(p.x,p.y,165*scale*(1-pulseFlash/23),null,"rgba(72,235,221,"+(pulseFlash/32)+")",2);
    if(current.grace>0)circle(p.x,p.y,r*1.65,null,"#74ffe580",1.2);
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(angle);
    polygon([{x:r*1.3,y:0},{x:-r*.8,y:-r*.8},{x:-r*.45,y:0},{x:-r*.8,y:r*.8}],"#63e3de","#b7fff9",1.2);
    polygon([{x:r*.65,y:0},{x:-r*.6,y:-r*.58},{x:-r*.32,y:0}],"#f3fffc",null);
    polygon([{x:-r*.6,y:-r*.35},{x:-r*1.25,y:0},{x:-r*.6,y:r*.35}],"#3ca5ec",null);ctx.restore();
    if(current.profile===2){ctx.fillStyle="#b0e6df";ctx.font="10px monospace";ctx.fillText("z "+Math.round(current.z),p.x+r+5,p.y+3);}
  }
  function perspective(){
    const a=area(), pitch=.61, cp=Math.cos(pitch),sp=Math.sin(pitch);
    // Camera coordinate transformation followed by a true perspective divide.
    const project=(x,y,z)=>{
      const yy=y-360, cameraDepth=yy*sp-z*cp, vertical=yy*cp+z*sp;
      const ratio=1040/(1330+cameraDepth);
      const scale=Math.min(a.spaceW/1000,a.spaceH/740)*1.16;
      return {x:a.cx+(x-500)*ratio*scale,y:a.cy+vertical*ratio*scale,depth:cameraDepth,unit:ratio*scale};
    };
    const floor=-180, shade="#385b7165";
    for(let x=0;x<=1000;x+=100)line(project(x,0,floor),project(x,720,floor),shade);
    for(let y=0;y<=720;y+=90)line(project(0,y,floor),project(1000,y,floor),shade);
    for(const x of [0,1000]) for(const y of [0,720])line(project(x,y,floor),project(x,y,180),"#5b7c984f");
    const bounds=[[0,0],[1000,0],[1000,720],[0,720]];
    for(let i=0;i<4;i++){let [x,y]=bounds[i], [xx,yy]=bounds[(i+1)%4];line(project(x,y,180),project(xx,yy,180),"#5a809838");}
    const faces=[];
    function mesh(vertices,triangles,palette,edge) {
      const projected=vertices.map(v=>project(...v));
      for(let i=0;i<triangles.length;i++){
        const tri=triangles[i], pts=tri.map(j=>projected[j]), depth=pts.reduce((sum,p)=>sum+p.depth,0)/pts.length;
        faces.push({pts,depth,fill:palette[i%palette.length],edge});
      }
    }
    current.entities.forEach((e,i)=>{
      const p=project(e.x,e.y,e.z), base=project(e.x,e.y,floor);
      line(p,base,e.kind===1?"#31d5bd55":"#7b98ac40");circle(base.x,base.y,Math.max(1.5,e.radius*base.unit*.45),null,"#456a7c50");
      if(e.kind===1){
        const r=e.radius, v=[[e.x,e.y,e.z+r*1.3],[e.x+r,e.y,e.z],[e.x,e.y+r,e.z],[e.x-r,e.y,e.z],[e.x,e.y-r,e.z],[e.x,e.y,e.z-r*1.3]];
        mesh(v,[[0,1,2],[0,2,3],[0,3,4],[0,4,1],[5,2,1],[5,3,2],[5,4,3],[5,1,4]],colors.core,"#a1ffed");
      }else{
        const r=e.radius, v=[[e.x,e.y,e.z+r*.88],[e.x,e.y,e.z-r*.7]], triangles=[];
        for(let j=0;j<7;j++){
          const t=j*Math.PI*2/7+i*.41,rr=r*(.83+.17*Math.sin(i*2.7+j));
          v.push([e.x+rr*Math.cos(t),e.y+rr*Math.sin(t),e.z+r*.15*Math.cos(j*2.1)]);
          triangles.push([0,2+j,2+(j+1)%7],[1,2+(j+1)%7,2+j]);
        }
        mesh(v,triangles,colors.rock,"#7897ad");
      }
    });
    const p=project(current.x,current.y,current.z),b=project(current.x,current.y,floor);
    line(p,b,"#64f0e594");circle(b.x,b.y,Math.max(3,9*b.unit),null,"#64f0e580");
    const ship=(x,y,z)=>[current.x+x*Math.cos(angle)-y*Math.sin(angle),current.y+x*Math.sin(angle)+y*Math.cos(angle),current.z+z];
    mesh([ship(25,0,0),ship(-15,-14,-4),ship(-15,14,-4),ship(-5,0,10),ship(-14,0,-8)],[[0,1,3],[0,3,2],[1,4,3],[3,4,2],[0,4,1],[0,2,4]],colors.ship,"#a6fff5");
    // Painter ordering across all triangles preserves the depth relation of solid geometry.
    faces.sort((a,b)=>b.depth-a.depth).forEach(f=>polygon(f.pts,f.fill,f.edge,.55));
    if(pulseFlash>0){
      const radius=165*(1-pulseFlash/23),ring=Array.from({length:40},(_,i)=>{const t=i*Math.PI*2/40;return project(current.x+Math.cos(t)*radius,current.y+Math.sin(t)*radius,current.z);});
      polygon(ring,null,"rgba(72,235,221,"+(pulseFlash/30)+")",1.8);
    }
    if(current.grace>0)circle(p.x,p.y,Math.max(10,22*p.unit),null,"#80ffde8c",1.2);
    ctx.fillStyle="#a4c4d7";ctx.font="10px monospace";ctx.fillText("Z "+Math.round(current.z),p.x+15,p.y-10);
  }
  function resize(){
    const bounds=canvas.getBoundingClientRect();
    width=Math.max(1,bounds.width);height=Math.max(1,bounds.height);dpr=Math.min(2,window.devicePixelRatio||1);
    const hud=document.querySelector(".hud"),rail=Math.max(0,(width-(height-10)*1000/720)/2);
    const inRail=rail>=96&&height>=250;hud.classList.toggle("rail-hud",inRail);
    if(inRail)hud.style.setProperty("--rail-width",Math.min(148,rail-9)+"px");else hud.style.removeProperty("--rail-width");
    const w=Math.round(width*dpr),h=Math.round(height*dpr);
    if(canvas.width!==w)canvas.width=w;if(canvas.height!==h)canvas.height=h;
    layoutControls();
  }
  function render(){background();if(view==="3D")perspective();else topDown();}
  function frame(now) {
    if(!ready)return;
    try {
      const delta=lastFrame?clamp(now-lastFrame,0,85):0;lastFrame=now;
      if(running&&!current.paused&&!current.gameOver&&!document.hidden) {
        accumulator+=delta;let steps=0;
        while(accumulator>=1000/60&&steps<5){game.ham_tick(...input());accumulator-=1000/60;steps++;}
        if(steps){sample();if(pulseFlash>0)pulseFlash=Math.max(0,pulseFlash-steps);display();if(current.gameOver)endFlight();}
      } else accumulator=0;
      render();
      requestAnimationFrame(frame);
    } catch(error){fail(error);}
  }
  async function load() {
    scoreboard();resize();updateTouch();
    if(!ctx){fail(Error("Canvas not available"));return;}
    try{
      const resp=await fetch("./game.wasm");
      if(!resp.ok)throw Error("WASM HTTP "+resp.status);
      const result=await WebAssembly.instantiate(await resp.arrayBuffer(),{});
      game=result.instance.exports;
      for(const symbol of ABI)if(typeof game[symbol]!=="function")throw Error("Missing ABI export "+symbol);
      game.ham_reset(SEED);sample();ready=true;
      setView(view,true); display();$("overlay-kicker").textContent="MISSION CONTROL";
      $("overlay-title").textContent="Ready to launch";
      $("overlay-description").textContent="Collect energy cores, avoid drifting rocks, and use a defense pulse. Your flight is entirely local.";
      $("start-button").textContent="Launch flight";$("view-toggle").disabled=false;status("Engine ready","ready");
      if(typeof ResizeObserver!=="undefined")new ResizeObserver(()=>{resize();if(ready)render();}).observe(canvas);
      window.addEventListener("resize",()=>{resetInput();resize();if(ready)render();});
      window.visualViewport?.addEventListener("resize",()=>{resetInput();resize();if(ready)render();});
      requestAnimationFrame(frame);
      if("serviceWorker"in navigator){
        navigator.serviceWorker.register("./sw.js").then(()=>navigator.serviceWorker.ready).then(()=>{
          $("offline-status").textContent="Offline cache available";
        }).catch(()=>{$("offline-status").textContent="Offline cache unavailable";});
      } else $("offline-status").textContent="Offline cache unsupported";
    } catch(error){fail(error);}
  }
  load();
})();
