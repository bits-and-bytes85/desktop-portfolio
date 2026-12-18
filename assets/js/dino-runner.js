// DINO RUNNER GAME MOVED FROM index.html
(function(){
  const cv = document.getElementById('dino-canvas');
  if (!cv) return;
  const cx = cv.getContext('2d');
  const $score = document.getElementById('dino-score');
  const $best  = document.getElementById('dino-best');

  // ── Tunables ──────────────────────────────────────────
  const GRAV=0.20, JUMP=7.0, START_SPD=1.2, MAX_SPD=3.8;
  const GY=120, DW=18, DH=22;
  const C={dino:'#d0fbe0',obs:'#ffd75f',obsDark:'#c9a230',ground:'#2a2a2a',dim:'#555',text:'#d0fbe0',parts:['#ffd75f','#d0fbe0','#ff8c69']};

  // ── State ─────────────────────────────────────────────
  let state='idle', score=0, best=0, frame=0, spd=START_SPD;
  let obs=[], parts=[], rafId=null;
  let d={x:48, y:GY-DH, dy:0, jumps:2, grounded:true};

  // ── Helpers ───────────────────────────────────────────
  const pad = n => String(n).padStart(3,'0');

  function burst(x, y, n, col) {
    for(let i=0;i<n;i++){
      const a=Math.random()*Math.PI*2, s=1+Math.random()*3;
      parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-2,life:1,decay:.025+Math.random()*.035,r:2+Math.random()*3,color:col||C.parts[i%3]});
    }
  }

  // ── Game control ──────────────────────────────────────
  function startGame() {
    // cancel any existing loop before starting fresh
    if(rafId){cancelAnimationFrame(rafId);rafId=null;}
    state='playing'; score=0; frame=0; spd=START_SPD;
    obs=[]; parts=[];
    d.y=GY-DH; d.dy=0; d.grounded=true; d.jumps=2;
    $score.textContent=pad(0);
    rafId=requestAnimationFrame(loop);
  }

  function die() {
    state='dead';
    if(score>best){best=score;$best.textContent=pad(best);}
    burst(d.x+DW/2, d.y+DH/2, 16, null);
  }

  function jump() {
    if(state==='idle'||state==='dead'){startGame();return;}
    if(d.jumps>0){d.dy=-JUMP;d.grounded=false;d.jumps--;burst(d.x+DW/2,d.y+DH,4,C.dino);}
  }

  // ── Main loop ─────────────────────────────────────────
  function loop() {
    rafId=null; // clear id at start of each frame
    frame++;
    cx.clearRect(0,0,cv.width,cv.height);

    if(state==='playing'){
      // physics
      d.dy+=GRAV; d.y+=d.dy;
      if(d.y>=GY-DH){d.y=GY-DH;d.dy=0;d.grounded=true;d.jumps=2;}

      // spawn obstacles — guaranteed gap so it's always jumpable
      const lastX = obs.length ? obs[obs.length-1].x : -999;
      const minGap = Math.max(160, 260-score*2);
      if(!obs.length || (lastX<cv.width-minGap && Math.random()<0.03)){
        const h=16+Math.floor(Math.random()*20);
        obs.push({x:cv.width+4, y:GY-h, w:14, h, scored:false});
      }

      // move + score + collide
      obs=obs.filter(o=>o.x+o.w>0);
      for(let o of obs){
        o.x-=spd;
        if(!o.scored&&o.x+o.w<d.x){
          o.scored=true; score++;
          $score.textContent=pad(score);
          if(score%8===0) spd=Math.min(spd+0.12,MAX_SPD);
        }
        if(d.x+3<o.x+o.w&&d.x+DW-3>o.x&&d.y+3<o.y+o.h&&d.y+DH-3>o.y) die();
      }

      // particles
      parts=parts.filter(p=>p.life>0);
      parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.12;p.life-=p.decay;});
    }

    // ── Draw ──────────────────────────────────────────────
    cx.fillStyle=C.ground; cx.fillRect(0,GY,cv.width,1);
    cx.fillStyle='#1e1e1e';
    for(let x=-(frame*spd*.8)%40;x<cv.width;x+=40) cx.fillRect(x,GY+4,12,2);

    for(let o of obs){
      cx.fillStyle=C.obs; cx.fillRect(o.x,o.y,o.w,o.h);
      cx.fillStyle=C.obsDark; cx.fillRect(o.x+o.w-4,o.y,4,o.h);
      if(o.h>22){cx.fillStyle=C.obs;cx.fillRect(o.x-6,o.y+8,6,5);cx.fillRect(o.x-6,o.y+4,3,5);}
    }

    if(state!=='dead'){
      const bob=d.grounded?Math.sin(frame*.18):0;
      if(d.grounded){
        const lp=Math.sin(frame*.22);
        cx.fillStyle=C.dino;
        cx.fillRect(d.x+3,d.y+DH,4,5+(lp>0?2:0));
        cx.fillRect(d.x+10,d.y+DH,4,5+(lp<0?2:0));
      }
      cx.fillStyle=C.dino; cx.fillRect(d.x,d.y+bob,DW,DH);
      cx.fillStyle='#111'; cx.fillRect(d.x+DW-5,d.y+4+bob,3,3);
      cx.fillStyle=C.dino; cx.fillRect(d.x-4,d.y+DH-8+bob,5,3);
    }

    parts.forEach(p=>{
      cx.globalAlpha=Math.max(0,p.life);
      cx.fillStyle=p.color;
      cx.beginPath();cx.arc(p.x,p.y,p.r,0,Math.PI*2);cx.fill();
    });
    cx.globalAlpha=1;

    // overlay — stops loop, restarts only via jump()
    if(state==='idle'||state==='dead'){
      if(state==='dead'&&parts.length>0){rafId=requestAnimationFrame(loop);return;}
      cx.fillStyle='rgba(17,17,17,.8)'; cx.fillRect(0,0,cv.width,cv.height);
      cx.textAlign='center';
      cx.fillStyle=C.text; cx.font="bold 14px 'Space Mono',monospace";
      cx.fillText(state==='idle'?'DINO RUNNER':`GAME OVER — ${score} pts`,cv.width/2,cv.height/2-10);
      cx.fillStyle=C.dim; cx.font="10px 'Space Mono',monospace";
      cx.fillText('space / tap to '+(state==='idle'?'start':'restart'),cv.width/2,cv.height/2+12);
      cx.textAlign='left';
      return; // loop fully stopped here
    }

    rafId=requestAnimationFrame(loop);
  }

  // ── Input ─────────────────────────────────────────────
  window.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='ArrowUp'){e.preventDefault();jump();}});
  cv.addEventListener('click',jump);
  cv.addEventListener('touchstart',e=>{e.preventDefault();jump();},{passive:false});

  loop(); // draw idle screen once, then stops
})();
