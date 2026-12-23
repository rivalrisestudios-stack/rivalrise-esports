(function(){
  "use strict";

  var DEFAULTS={
    logo:"https://i.ibb.co/LXz1QKmR/1797682754937.png",
    banner:"https://i.ibb.co/tpfpS28h/file-000000002cb88246a1cdea0feba66078.png"
  };

  function esc(t){
    return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  }
  function setText(id,val){
    if(val===undefined||val===null||val==="") return;
    var el=document.getElementById(id);
    if(el) el.textContent=val;
  }
  function setHTML(id,val){
    if(!val) return;
    var el=document.getElementById(id);
    if(el) el.innerHTML=val;
  }

  function applyMedia(M){
    var lg=document.getElementById("site-logo");
    if(lg){
      lg.onerror=function(){
        lg.style.display="none";
        var f=document.getElementById("logo-fallback");
        if(f) f.style.display="grid";
      };
      lg.onload=function(){
        lg.style.display="";
        var f=document.getElementById("logo-fallback");
        if(f) f.style.display="none";
      };
      if(M.logo){ lg.style.display=""; lg.src=M.logo; }
      else { lg.style.display="none"; }
    }
    var bn=document.getElementById("site-banner"), sec=document.getElementById("banner");
    if(bn&&sec){
      bn.onerror=function(){ sec.hidden=true; };
      if(M.banner){ sec.hidden=false; bn.src=M.banner; } else { sec.hidden=true; }
    }
    var old=document.querySelectorAll("link[data-media]");
    for(var i=0;i<old.length;i++){ old[i].parentNode.removeChild(old[i]); }
    if(M.logo){
      var rels=["icon","apple-touch-icon"];
      for(var r=0;r<rels.length;r++){
        var l=document.createElement("link");
        l.rel=rels[r]; l.href=M.logo; l.setAttribute("data-media","1");
        document.head.appendChild(l);
      }
    }
  }

  function renderContent(C){
    applyMedia({ logo:C.logo||DEFAULTS.logo, banner:(C.banner!==undefined?C.banner:DEFAULTS.banner) });

    if(C.ticker){
      var t=esc(C.ticker)+" &nbsp;•&nbsp; ";
      var t1=document.getElementById("ticker-1"), t2=document.getElementById("ticker-2");
      if(t1) t1.innerHTML=t; if(t2) t2.innerHTML=t;
    }

    if(C.hero1||C.hero2||C.hero3){
      var a=C.hero1||"Compete", b=C.hero2||"Rise", c=C.hero3||"Conquer";
      setHTML("hero-title", esc(a)+"<br><em>"+esc(b)+"</em><br>"+esc(c));
    }
    setText("hero-sub", C.hero_sub);

    setText("status-title", C.status_title);
    setText("status-hi", C.status_hi);
    if(C.status_text){ setHTML("status-text", esc(C.status_text).replace(/15 January 2027/g,"<b>15 January 2027</b>")); }
    setText("status-text-hi", C.status_text_hi);
    if(C.status_note){
      var nh=document.getElementById("status-note-hi");
      var keep=nh?nh.outerHTML:"";
      setHTML("status-note", esc(C.status_note)+(keep?"<br>"+keep:""));
    }
    setText("status-note-hi", C.status_note_hi);

    if(C.feature && C.feature.length){
      var f=document.getElementById("features"), h="";
      for(var i=0;i<C.feature.length;i++){
        var p=C.feature[i];
        h+='<div class="card"><h3>'+esc(p[0]||"")+'</h3><p class="hi">'+esc(p[1]||"")+'</p></div>';
      }
      if(f) f.innerHTML=h;
    }

    if(C.game && C.game.length){
      var g=document.getElementById("games-grid"), gh="";
      for(var k=0;k<C.game.length;k++){
        var q=C.game[k];
        gh+='<div class="card"><span class="em">'+esc(q[0]||"")+'</span><div><h3>'+esc(q[1]||"")+'</h3><p>'+esc(q[2]||"")+'</p></div></div>';
      }
      if(g) g.innerHTML=gh;
    }

    if(C.tournament && C.tournament.length){
      var tg=document.getElementById("tournaments-grid"), th="";
      for(var m=0;m<C.tournament.length;m++){
        var r=C.tournament[m];
        var tag=(r[0]||"").trim();
        var cls=/live|soon|open/i.test(tag)?' class="tag live"':' class="tag"';
        th+='<div class="card"><span'+cls+'>'+esc(tag)+'</span><h3>'+esc(r[1]||"")+'</h3><p>'+esc(r[2]||"")+'</p></div>';
      }
      if(tg) tg.innerHTML=th;
    }

    if(C.row && C.row.length){
      var bd=document.getElementById("board-rows"), bh="";
      for(var n=0;n<C.row.length;n++){
        var s=C.row[n], rk=("0"+(n+1)).slice(-2);
        bh+='<div class="row"><span class="rk">'+rk+'</span><span class="nm">'+esc(s[0]||"")+'</span><span class="pt">'+esc(s[1]||"")+'</span></div>';
      }
      if(bd) bd.innerHTML=bh;
    }

    if(C.sponsor && C.sponsor.length){
      var sp=document.getElementById("sponsors-grid"), sh="";
      for(var z=0;z<C.sponsor.length;z++){
        sh+='<div class="slot"><b>'+esc(C.sponsor[z][0]||"")+'</b>Open</div>';
      }
      if(sp) sp.innerHTML=sh;
    }

    setText("footer-name", C.footer);
    if(C.updated){
      var lu=document.getElementById("last-updated");
      if(lu){ lu.textContent="Last updated: "+C.updated; lu.style.display="block"; }
    }

    setText("t-title", C.t_hero_title);
    setText("t-sub", C.t_hero_sub);

    if(C.tourney && C.tourney.length){
      var tl=document.getElementById("t-list"), tH="";
      for(var a1=0;a1<C.tourney.length;a1++){
        var tr=C.tourney[a1], tg=(tr[0]||"").trim();
        var tc=/live|soon|open/i.test(tg)?' class="tag live"':' class="tag"';
        tH+='<div class="card"><span'+tc+'>'+esc(tg)+'</span><h3>'+esc(tr[1]||"")+'</h3><p>'+esc(tr[2]||"")+'</p>'+(tr[3]?'<p class="hi">'+esc(tr[3])+'</p>':'')+'</div>';
      }
      if(tl) tl.innerHTML=tH;
    }

    if(C.rule && C.rule.length){
      var rl=document.getElementById("t-rules"), rH="";
      for(var a2=0;a2<C.rule.length;a2++){
        rH+='<div class="row"><span class="rk">'+("0"+(a2+1)).slice(-2)+'</span><span class="nm">'+esc(C.rule[a2][0]||"")+'</span><span class="pt">Rule</span></div>';
      }
      if(rl) rl.innerHTML=rH;
    }

    setText("reg-title", C.reg_title);
    setText("reg-hi", C.reg_hi);
    setText("reg-text", C.reg_text);
    setText("reg-text-hi", C.reg_text_hi);

    var rbtn=document.getElementById("t-register");
    if(rbtn && C.register_url!==undefined){
      if(C.register_url){
        rbtn.href=C.register_url;
        rbtn.textContent=C.register_label||"Register now";
      }else{
        rbtn.href="#register";
        rbtn.textContent=C.register_label||"Registration opens soon";
      }
    }
  }

  var API_BASE = "";

  function renderApiTournaments(items){
    if(!items || !items.length) return;

    var gh="";
    for(var i=0;i<items.length;i++){
      var t=items[i];
      var tag = (t.status==="live") ? "LIVE" : (t.status==="completed" ? "Completed" : "Registration soon");
      var cls = (t.status==="live"||t.status==="upcoming") ? ' class="tag live"' : ' class="tag"';
      var when = t.starts_at ? String(t.starts_at).replace("T"," ").slice(0,16) : "";
      var sub = [t.game, t.format, t.mode].filter(Boolean).join(" · ");
      var extra = [];
      if(t.prize) extra.push("Prize: "+t.prize);
      if(t.entry_fee) extra.push("Entry: "+t.entry_fee);
      if(t.map) extra.push("Map: "+t.map);
      gh += '<div class="card"><span'+cls+'>'+esc(tag)+'</span><h3>'+esc(t.title||"")+'</h3>'
          + '<p>'+esc(sub)+(when?' — '+esc(when):'')+'</p>'
          + (extra.length?'<p>'+esc(extra.join(" · "))+'</p>':'')
          + '<p class="hi">Slots: '+esc(t.slots!=null?t.slots:"")+'</p></div>';
    }
    var g=document.getElementById("tournaments-grid");
    if(g) g.innerHTML=gh;

    var th="";
    for(var k=0;k<items.length;k++){
      var u=items[k];
      var t2 = (u.status==="live") ? "LIVE" : (u.status==="completed" ? "Completed" : "Registration soon");
      var c2 = (u.status==="live"||u.status==="upcoming") ? ' class="tag live"' : ' class="tag"';
      var s2 = [u.game, u.format, u.mode].filter(Boolean).join(" · ");
      th += '<div class="card"><span'+c2+'>'+esc(t2)+'</span><h3>'+esc(u.title||"")+'</h3><p>'+esc(s2)+'</p>'
          + (u.prize?'<p class="hi">Prize: '+esc(u.prize)+'</p>':'')+'</div>';
    }
    var tl=document.getElementById("t-list");
    if(tl) tl.innerHTML=th;
  }

  function loadApiTournaments(){
    if(!API_BASE || !window.fetch) return;
    fetch(API_BASE.replace(/\/$/,"")+"/api/tournaments",{cache:"no-store"})
      .then(function(r){ return r.ok?r.json():null; })
      .then(function(d){ if(d && d.items) renderApiTournaments(d.items); })
      .catch(function(){ });
  }

  function applySettings(S){
    if(!S) return;

    if(S.theme){
      document.documentElement.style.setProperty("--gold", S.theme);
      document.documentElement.style.setProperty("--line", hexA(S.theme, .18));
    }

    if(S.hero1 || S.hero2 || S.hero3){
      setHTML("hero-title", esc(S.hero1||"Compete")+"<br><em>"+esc(S.hero2||"Rise")+"</em><br>"+esc(S.hero3||"Conquer"));
    }
    setText("hero-sub", S.hero_sub);

    if(S.ticker){
      var t=esc(S.ticker)+" &nbsp;•&nbsp; ";
      var t1=document.getElementById("ticker-1"), t2=document.getElementById("ticker-2");
      if(t1) t1.innerHTML=t; if(t2) t2.innerHTML=t;
    }

    applyMedia({ logo: S.logo || DEFAULTS.logo, banner: (S.banner!==undefined ? S.banner : DEFAULTS.banner) });

    var map={ show_status:"status", show_games:"games", show_tournaments:"tournaments",
              show_board:"board", show_watch:"watch", show_sponsors:"sponsors" };
    Object.keys(map).forEach(function(k){
      if(S[k]===undefined) return;
      var el=document.getElementById(map[k]);
      if(!el) return;
      el.style.display = (String(S[k])==="1") ? "" : "none";
    });
  }

  function hexA(hex, a){
    var h=String(hex).replace("#","");
    if(h.length===3) h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
    var r=parseInt(h.substr(0,2),16), g=parseInt(h.substr(2,2),16), b=parseInt(h.substr(4,2),16);
    return "rgba("+r+","+g+","+b+","+a+")";
  }

  function renderApiGames(items){
    if(!items || !items.length) return;
    var g=document.getElementById("games-grid");
    if(!g) return;
    var h="";
    for(var i=0;i<items.length;i++){
      var name=items[i].name||"";
      var badge=name.replace(/[^A-Za-z0-9]/g,"").slice(0,2).toUpperCase() || "+";
      h+='<div class="card"><span class="em">'+esc(badge)+'</span><div><h3>'+esc(name)+'</h3><p>Tournaments added from the admin panel</p></div></div>';
    }
    g.innerHTML=h;
  }

  function loadApiGames(){
    if(!API_BASE || !window.fetch) return;
    fetch(API_BASE.replace(/\/$/,"")+"/api/games",{cache:"no-store"})
      .then(function(r){ return r.ok?r.json():null; })
      .then(function(d){ if(d && d.items && d.items.length) renderApiGames(d.items); })
      .catch(function(){});
  }

  function loadSiteSettings(){
    if(!API_BASE || !window.fetch) return;
    fetch(API_BASE.replace(/\/$/,"")+"/api/settings",{cache:"no-store"})
      .then(function(r){ return r.ok?r.json():null; })
      .then(function(d){ if(d && d.items) applySettings(d.items); })
      .catch(function(){});
  }

  applyMedia(DEFAULTS);

  var LIST_KEYS={feature:1,game:1,tournament:1,row:1,sponsor:1,tourney:1,rule:1};

  if(window.fetch){
    fetch("content.txt?t="+Date.now(),{cache:"no-store"})
      .then(function(r){ return r.ok?r.text():""; })
      .then(function(txt){
        if(!txt) return;
        var C={}, lines=txt.split(/\r?\n/), used=false;
        for(var i=0;i<lines.length;i++){
          var line=lines[i].replace(/^\uFEFF/,"").trim();
          if(!line||line.charAt(0)==="#") continue;
          var eq=line.indexOf("=");
          if(eq<0) continue;
          var key=line.slice(0,eq).trim().toLowerCase();
          var val=line.slice(eq+1).trim();
          if(!key) continue;
          if(LIST_KEYS[key]){
            var parts=val.split("|");
            for(var p=0;p<parts.length;p++) parts[p]=parts[p].trim();
            if(!C[key]) C[key]=[];
            C[key].push(parts);
          }else{
            C[key]=val;
          }
          used=true;
        }
        if(used){
          if(C.api_base) API_BASE=C.api_base;
          renderContent(C);
          loadApiTournaments();
          loadSiteSettings();
          loadApiGames();
        }
      })
      .catch(function(){ loadApiTournaments(); loadSiteSettings(); loadApiGames(); });
  }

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

  var items=document.querySelectorAll(".reveal");
  document.documentElement.classList.add("anim");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){ if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);} });
    },{rootMargin:"0px 0px -8% 0px",threshold:.08});
    items.forEach(function(el){io.observe(el);});
    setTimeout(function(){items.forEach(function(el){el.classList.add("in");});},2500);
  }else{
    items.forEach(function(el){el.classList.add("in");});
  }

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
