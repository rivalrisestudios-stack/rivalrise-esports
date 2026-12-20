(function(){
  "use strict";

  /* ---------- mobile menu ---------- */
  var burger=document.getElementById("burger"), menu=document.getElementById("menu");
  if(burger&&menu){
    burger.addEventListener("click",function(){
      var open=menu.classList.toggle("open");
      burger.setAttribute("aria-expanded",open?"true":"false");
    });
    menu.addEventListener("click",function(e){
      if(e.target.tagName==="A"){menu.classList.remove("open");burger.setAttribute("aria-expanded","false");}
    });
  }

  /* ---------- scroll reveal ---------- */
  var items=document.querySelectorAll(".reveal");
  document.documentElement.classList.add("anim");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){ if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);} });
    },{rootMargin:"0px 0px -8% 0px",threshold:.08});
    items.forEach(function(el){io.observe(el);});
    /* safety net: never leave content hidden */
    setTimeout(function(){items.forEach(function(el){el.classList.add("in");});},2500);
  }else{
    items.forEach(function(el){el.classList.add("in");});
  }

  /* ---------- low-poly wireframe globe ---------- */
  var cv=document.getElementById("bg");
  if(!cv||!cv.getContext) return;
  var ctx=cv.getContext("2d");
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var t=(1+Math.sqrt(5))/2;
  var V=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];
  var E=[];
  for(var i=0;i<V.length;i++){
    for(var j=i+1;j<V.length;j++){
      var dx=V[i][0]-V[j][0],dy=V[i][1]-V[j][1],dz=V[i][2]-V[j][2];
      if(Math.abs(Math.sqrt(dx*dx+dy*dy+dz*dz)-2)<0.001) E.push([i,j]);
    }
  }

  var W=0,H=0,DPR=1,cx=0,cy=0,R=0,rotY=0,rotX=-0.42;
  function size(){
    DPR=Math.min(window.devicePixelRatio||1,2);
    W=cv.clientWidth;H=cv.clientHeight;
    cv.width=Math.floor(W*DPR);cv.height=Math.floor(H*DPR);
    ctx.setTransform(DPR,0,0,DPR,0,0);
    cx=W*0.5; cy=H*0.44;
    R=Math.min(W*0.185,H*0.098);
  }
  size();
  window.addEventListener("resize",size,{passive:true});

  function project(p){
    var cy1=Math.cos(rotY),sy1=Math.sin(rotY),cx1=Math.cos(rotX),sx1=Math.sin(rotX);
    var x=p[0]*cy1 - p[2]*sy1;
    var z=p[0]*sy1 + p[2]*cy1;
    var y=p[1]*cx1 - z*sx1;
    z=p[1]*sx1 + z*cx1;
    var f=5.0, s=f/(f+z);
    return {x:cx+x*R*s, y:cy+y*R*s, z:z, s:s};
  }

  var last=0;
  function draw(now){
    var dt=Math.min((now-last)||16,60); last=now;
    if(!reduce) rotY+=dt*0.00019;
    ctx.clearRect(0,0,W,H);

    var pts=V.map(project);
    ctx.lineCap="round";
    for(var k=0;k<E.length;k++){
      var a=pts[E[k][0]], b=pts[E[k][1]];
      var depth=(a.z+b.z)/2;
      var al=0.055 + (1-(depth+1)/2)*0.42;
      ctx.strokeStyle="rgba(232,197,89,"+al.toFixed(3)+")";
      ctx.lineWidth=(a.s+b.s)*0.5*0.85;
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    }
    for(var m=0;m<pts.length;m++){
      var p=pts[m];
      var al2=0.12 + (1-(p.z+1)/2)*0.7;
      ctx.fillStyle="rgba(255,240,200,"+al2.toFixed(3)+")";
      ctx.beginPath();ctx.arc(p.x,p.y,Math.max(0.7,p.s*1.25),0,6.2832);ctx.fill();
    }
    if(!reduce) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
