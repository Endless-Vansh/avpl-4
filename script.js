/* ============================================================
   Aarachitt Ventures Pvt Ltd — site interactions
   3D hero (Three.js) + GSAP scroll + gamification + AI chat
   ============================================================ */
(function () {
  'use strict';
  document.body.classList.add('loading');
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- DATA ---------- */
  var SERVICES = [
    { icon:'\u25C6', title:'Branding', one:'We build identities that outlast trends', items:['Brand Strategy','Brand Positioning','Visual Identity Design','Messaging Framework','Brand Guidelines'] },
    { icon:'\u25B2', title:'Marketing Strategy', one:'Data-informed. Culture-led. Result-driven.', items:['Market Research','Growth Strategy','Campaign Planning','Audience Mapping','Marketing Roadmaps'] },
    { icon:'\u25C9', title:'Digital Marketing', one:'Full-funnel digital \u2014 from visibility to conversion', items:['Performance Marketing','Lead Generation','Search Marketing','Analytics & Reporting','Funnel Optimization'] },
    { icon:'\u2756', title:'Social Media Marketing', one:'Scroll-stopping content that builds communities', items:['Content Planning','Social Media Management','Reels & Shorts Strategy','Community Building','Platform Growth'] },
    { icon:'\u269C', title:'Public Relations', one:'Stories that earn attention, not just buy it', items:['Media Outreach','Press Coverage','Brand Story Development','Reputation Management','Thought Leadership Positioning'] },
    { icon:'\u2737', title:'Events', one:'Experiences that move people', items:['Event Design','Event Strategy','Promotions','Audience Engagement','End-to-End Event Marketing'] },
    { icon:'\u25D0', title:'Influencer Marketing', one:'Real voices. Real reach. Real results.', items:['Influencer Discovery','Campaign Design','Creator Partnerships','Content Collaboration','Performance Tracking'] },
    { icon:'\u25B6', title:'Content Production', one:'Visual, written and audio content at scale', items:['Video Production','Photography','Copywriting','Podcast Content','Creative Assets'] },
    { icon:'\u2665', title:'CSR Campaigns', one:'Purpose-driven marketing that matters', items:['CSR Strategy','Awareness Campaigns','Community Engagement','Impact Storytelling','Reporting Support'] },
    { icon:'\u25C8', title:'Corporate Training', one:'Upskill teams in marketing, communication & culture', items:['Workshops','Leadership Training','Communication Programs','Marketing Education','Team Development'] },
    { icon:'\u2699', title:'Prototype & MVP Development', one:'From idea to a working product, fast', items:['Rapid Prototyping','MVP Scoping','User Testing','Iteration Cycles','Launch Support'] },
    { icon:'\u2728', title:'AI-Integrated Product Development', one:'Build smarter products with AI at the core', items:['AI Feature Design','LLM Integration','Workflow Automation','Data Pipelines','Intelligent UX'] },
    { icon:'\u25A3', title:'Website & Digital Presence', one:'Digital homes that convert and impress', items:['Web Design & Build','Landing Pages','SEO Foundations','Analytics Setup','Performance Tuning'] },
    { icon:'\u25C9', title:'On-Ground Activation', one:'Take the brand into the real world', items:['Experiential Activations','Pop-ups & Sampling','Roadshows','Retail Engagement','Footfall Campaigns'] }
  ];

  var IMPACT = {
    brands:[
      { name:"Ching's", cat:'National FMCG Brand', story:'Working with a household FMCG name on brand-building and culture-led campaigns.' },
      { name:"The Container's Park", cat:'Hospitality / F&B', story:'Experience-driven marketing for a destination hospitality and F&B brand.' },
      { name:'The Times of India', cat:"India's largest English daily", story:'Collaborating with one of the most trusted names in Indian media.' }
    ],
    institutions:[
      { name:'Maharashi Vidyalaya', cat:'Educational Institution', story:'Helping a leading institution build influence and community presence.' },
      { name:'Navrachana Gurukul', cat:'Educational Institution', story:'Strategy and storytelling for a forward-thinking education brand.' },
      { name:'Amrit Vidyalaya', cat:'Educational Institution', story:'Brand positioning and outreach for a growing school network.' }
    ],
    ventures:[
      { name:'Samarthyam', cat:'Social Empowerment Venture', story:'Purpose-led venture creating real social empowerment and impact.' },
      { name:"The Thespian's Tribe", cat:'Performing Arts Platform', story:'Building a thriving community platform for performing artists.' },
      { name:'Aniradichita Theatre & Films', cat:'Theatre & Cinema Production', story:'Production house bridging theatre and cinema with cultural depth.' }
    ]
  };

  /* ---------- Helpers ---------- */
  function $(s, c){ return (c||document).querySelector(s); }
  function el(tag, cls, html){ var e=document.createElement(tag); if(cls)e.className=cls; if(html!=null)e.innerHTML=html; return e; }

  /* ---------- Preloader ---------- */
  (function preloader(){
    var fill=$('#preloaderFill'), count=$('#preloaderCount'), pre=$('#preloader');
    var p=0;
    var t=setInterval(function(){
      p+=Math.random()*16+6; if(p>100)p=100;
      fill.style.width=p+'%'; count.textContent=Math.floor(p)+'%';
      if(p>=100){ clearInterval(t); setTimeout(function(){
        pre.classList.add('done'); document.body.classList.remove('loading');
        startReveals();
      }, 350); }
    }, 130);
  })();

  /* ---------- Custom cursor ---------- */
  (function cursor(){
    var c=$('#cursor'), d=$('#cursorDot');
    if(!c) return;
    var cx=0,cy=0,dx=0,dy=0,tx=0,ty=0;
    window.addEventListener('mousemove',function(e){ tx=e.clientX; ty=e.clientY; dx=e.clientX; dy=e.clientY; });
    function loop(){ cx+=(tx-cx)*.15; cy+=(ty-cy)*.15;
      c.style.transform='translate('+cx+'px,'+cy+'px) translate(-50%,-50%)';
      d.style.transform='translate('+dx+'px,'+dy+'px) translate(-50%,-50%)';
      requestAnimationFrame(loop); }
    loop();
    document.querySelectorAll('a,button,[data-magnetic],.scard,.tile,.chip').forEach(function(t){
      t.addEventListener('mouseenter',function(){ c.classList.add('is-active'); });
      t.addEventListener('mouseleave',function(){ c.classList.remove('is-active'); });
    });
  })();

  /* ---------- Nav / announce / scroll progress ---------- */
  (function navbar(){
    var nav=$('#nav'), announce=$('#announce'), prog=$('#scrollProgress'), burger=$('#navBurger');
    function onScroll(){
      var y=window.scrollY;
      nav.classList.toggle('scrolled', y>40);
      announce.classList.toggle('hide', y>40);
      var h=document.documentElement.scrollHeight-window.innerHeight;
      prog.style.width=(h>0?(y/h*100):0)+'%';
    }
    window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
    burger.addEventListener('click', function(){ nav.classList.toggle('open'); });
    $('#navLinks').addEventListener('click', function(e){ if(e.target.tagName==='A') nav.classList.remove('open'); });
  })();

  /* ---------- Magnetic buttons ---------- */
  (function magnetic(){
    if(prefersReduced) return;
    document.querySelectorAll('[data-magnetic]').forEach(function(b){
      b.addEventListener('mousemove', function(e){
        var r=b.getBoundingClientRect();
        var mx=e.clientX-r.left-r.width/2, my=e.clientY-r.top-r.height/2;
        b.style.transform='translate('+mx*.3+'px,'+my*.4+'px)';
      });
      b.addEventListener('mouseleave', function(){ b.style.transform=''; });
    });
  })();

  /* ---------- Tilt cards ---------- */
  (function tilt(){
    if(prefersReduced) return;
    document.querySelectorAll('[data-tilt]').forEach(function(c){
      c.addEventListener('mousemove', function(e){
        var r=c.getBoundingClientRect();
        var px=(e.clientX-r.left)/r.width-.5, py=(e.clientY-r.top)/r.height-.5;
        c.style.transform='perspective(800px) rotateY('+px*8+'deg) rotateX('+(-py*8)+'deg) translateZ(6px)';
      });
      c.addEventListener('mouseleave', function(){ c.style.transform=''; });
    });
  })();

  /* ---------- Build services ---------- */
  var exploredSet = {};
  (function buildServices(){
    var grid=$('#servicesGrid');
    SERVICES.forEach(function(s, i){
      var card=el('div','scard');
      card.setAttribute('data-i', i);
      var lis = s.items.map(function(it){ return '<li>'+it+'</li>'; }).join('');
      card.innerHTML =
        '<div class="scard__icon">'+s.icon+'</div>'+
        '<h3 class="scard__title">'+s.title+'</h3>'+
        '<p class="scard__one">'+s.one+'</p>'+
        '<div class="scard__detail"><ul>'+lis+'</ul></div>'+
        '<span class="scard__hint">Tap to explore \u2192</span>';
      card.addEventListener('click', function(){
        card.classList.toggle('open');
        card.querySelector('.scard__hint').textContent = card.classList.contains('open') ? 'Tap to close \u2190' : 'Tap to explore \u2192';
        if(!exploredSet[i]){ exploredSet[i]=true; card.classList.add('explored'); updateProgress(); }
      });
      grid.appendChild(card);
    });
  })();

  function updateProgress(){
    var n=Object.keys(exploredSet).length, total=SERVICES.length;
    $('#exploredCount').textContent=n;
    $('#progressFill').style.width=(n/total*100)+'%';
    if(n>=total){ $('#servicesUnlock').classList.add('show'); }
  }

  /* ---------- Build impact tiles ---------- */
  (function buildImpact(){
    var wrap=$('#impactTiles');
    function render(key){
      wrap.innerHTML='';
      IMPACT[key].forEach(function(t){
        var tile=el('div','tile');
        tile.innerHTML='<span class="tile__cat">'+t.cat+'</span>'+
          '<div class="tile__name">'+t.name+'</div>'+
          '<p class="tile__story">'+t.story+'</p>';
        wrap.appendChild(tile);
      });
    }
    render('brands');
    document.querySelectorAll('.tab').forEach(function(tab){
      tab.addEventListener('click', function(){
        document.querySelectorAll('.tab').forEach(function(t){ t.classList.remove('is-active'); });
        tab.classList.add('is-active');
        render(tab.getAttribute('data-tab'));
      });
    });
  })();

  /* ---------- Counters ---------- */
  function animateCounter(node){
    var target=parseInt(node.getAttribute('data-target'),10), start=0, dur=1400, t0=null;
    function step(ts){ if(!t0)t0=ts; var p=Math.min((ts-t0)/dur,1);
      var eased=1-Math.pow(1-p,3);
      node.textContent=Math.floor(eased*target).toString();
      if(p<1) requestAnimationFrame(step); else node.textContent=target; }
    requestAnimationFrame(step);
  }

  /* ---------- Reveal + counters via IntersectionObserver ---------- */
  function startReveals(){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);
        if(e.target.classList.contains('counters')){ e.target.querySelectorAll('.counter__num').forEach(animateCounter); }
      }});
    }, {threshold:.15});
    document.querySelectorAll('.reveal').forEach(function(n){ io.observe(n); });
    var counters=$('#counters'); if(counters) io.observe(counters);

    // Hero title intro (staggered)
    var lines=document.querySelectorAll('.hero__title .line>span, .hero__title .line em');
    if(window.gsap && !prefersReduced){
      gsap.set(lines,{yPercent:110});
      gsap.to(lines,{yPercent:0,duration:1.1,ease:'power4.out',stagger:.08,delay:.1});
    }
    setupGsapScroll();
  }

  /* ---------- GSAP scroll niceties ---------- */
  function setupGsapScroll(){
    if(!window.gsap || !window.ScrollTrigger || prefersReduced) return;
    gsap.registerPlugin(ScrollTrigger);
    // Parallax hero content out
    gsap.to('.hero__inner',{yPercent:-18,opacity:.35,ease:'none',
      scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
    // Section statements subtle rise
    gsap.utils.toArray('.section-statement').forEach(function(s){
      gsap.from(s,{y:40,opacity:0,duration:1,ease:'power3.out',
        scrollTrigger:{trigger:s,start:'top 85%'}});
    });
    // Service cards stagger
    gsap.from('.scard',{y:30,opacity:0,duration:.6,stagger:.04,ease:'power2.out',
      scrollTrigger:{trigger:'#servicesGrid',start:'top 80%'}});
  }

  /* ============================================================
     3D HERO — Three.js particle field + morphing icosahedron
     ============================================================ */
  (function hero3D(){
    var canvas=$('#heroCanvas');
    if(!canvas || !window.THREE){ return; }
    var renderer, scene, camera, points, mesh, wire, raf, mouseX=0, mouseY=0;
    try{
      renderer=new THREE.WebGLRenderer({canvas:canvas, alpha:true, antialias:true});
    }catch(err){ return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
    scene=new THREE.Scene();
    camera=new THREE.PerspectiveCamera(60, 1, .1, 100);
    camera.position.z=6;

    // Central morphing shape
    var geo=new THREE.IcosahedronGeometry(1.7, 1);
    var mat=new THREE.MeshBasicMaterial({color:0x7c3aed, wireframe:true, transparent:true, opacity:.25});
    mesh=new THREE.Mesh(geo, mat);
    scene.add(mesh);
    var geo2=new THREE.IcosahedronGeometry(2.4, 0);
    var mat2=new THREE.MeshBasicMaterial({color:0xec4899, wireframe:true, transparent:true, opacity:.12});
    wire=new THREE.Mesh(geo2, mat2);
    scene.add(wire);

    // Particle field
    var COUNT=900;
    var pos=new Float32Array(COUNT*3);
    for(var i=0;i<COUNT;i++){
      var r=4+Math.random()*7, th=Math.random()*Math.PI*2, ph=Math.acos(2*Math.random()-1);
      pos[i*3]=r*Math.sin(ph)*Math.cos(th);
      pos[i*3+1]=r*Math.sin(ph)*Math.sin(th);
      pos[i*3+2]=r*Math.cos(ph);
    }
    var pgeo=new THREE.BufferGeometry();
    pgeo.setAttribute('position', new THREE.BufferAttribute(pos,3));
    var pmat=new THREE.PointsMaterial({color:0xf59e0b, size:.035, transparent:true, opacity:.7});
    points=new THREE.Points(pgeo, pmat);
    scene.add(points);

    function resize(){
      var w=canvas.clientWidth, h=canvas.clientHeight;
      if(canvas.width!==w || canvas.height!==h){ renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix(); }
    }
    window.addEventListener('mousemove', function(e){
      mouseX=(e.clientX/window.innerWidth-.5);
      mouseY=(e.clientY/window.innerHeight-.5);
    });

    var clock=new THREE.Clock();
    function animate(){
      resize();
      var t=clock.getElapsedTime();
      mesh.rotation.x=t*.12; mesh.rotation.y=t*.18;
      wire.rotation.x=-t*.08; wire.rotation.y=t*.1;
      points.rotation.y=t*.04;
      // pulse
      var s=1+Math.sin(t*1.2)*.04; mesh.scale.set(s,s,s);
      // parallax follow mouse
      camera.position.x+=(mouseX*1.6-camera.position.x)*.05;
      camera.position.y+=(-mouseY*1.6-camera.position.y)*.05;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
      raf=requestAnimationFrame(animate);
    }
    if(!prefersReduced){ animate(); } else { resize(); renderer.render(scene,camera); }

    // pause when hero off-screen
    var heroIO=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){ if(!raf && !prefersReduced) animate(); }
        else { if(raf){ cancelAnimationFrame(raf); raf=null; } }
      });
    });
    heroIO.observe($('#hero'));
  })();

  /* ============================================================
     AI MARKETING CO-PILOT
     - Uses OpenAI if a key is saved (localStorage), else smart demo
     ============================================================ */
  (function assistant(){
    var body=$('#chatBody'), form=$('#chatForm'), input=$('#chatInput');
    var prompts=$('#chatPrompts'), settingsBtn=$('#chatSettings'), keyBar=$('#keyBar');
    var keyInput=$('#apiKeyInput'), saveKey=$('#saveKey'), status=$('.chat__status');
    var KEY='avpl_openai_key';

    var SYSTEM = "You are the AVPL Marketing Co-Pilot for Aarachitt Ventures Pvt Ltd (AVPL), India's 360-degree growth and solution company. Tagline: Build Brands. Generate Growth. Create Impact. Philosophy: strategy-led, culture-rooted, impact-first; growth is a way of thinking, not a department. Services: Branding, Marketing Strategy, Digital Marketing, Social Media Marketing, PR, Events, Influencer Marketing, Content Production, CSR Campaigns, Corporate Training, Prototype & MVP development, AI-integrated product development, Website & digital presence, and On-ground activation. Be energetic, creative, practical and concise. Give actionable marketing ideas. Keep replies under 130 words unless asked for more.";

    function saved(){ try{ return localStorage.getItem(KEY)||''; }catch(e){ return ''; } }
    function refreshStatus(){ status.innerHTML = saved() ? '<span class="online"></span> Online \u00b7 GPT connected' : '<span class="online"></span> Online \u00b7 demo mode'; }
    refreshStatus();
    if(saved()) keyInput.value=saved();

    settingsBtn.addEventListener('click', function(){ keyBar.hidden=!keyBar.hidden; });
    saveKey.addEventListener('click', function(){
      try{ localStorage.setItem(KEY, keyInput.value.trim()); }catch(e){}
      keyBar.hidden=true; refreshStatus(); addBot('Great \u2014 GPT is connected. Ask me anything and I\u2019ll answer live. \ud83e\udde0');
    });

    function scroll(){ body.scrollTop=body.scrollHeight; }
    function addUser(text){ var m=el('div','msg msg--user'); m.innerHTML='<div class="msg__bubble"></div>'; m.querySelector('.msg__bubble').textContent=text; body.appendChild(m); scroll(); }
    function addBot(text){ var m=el('div','msg msg--bot'); m.innerHTML='<div class="msg__bubble"></div>'; m.querySelector('.msg__bubble').textContent=text; body.appendChild(m); scroll(); return m; }
    function typing(){ var m=el('div','msg msg--bot msg--typing'); m.innerHTML='<div class="msg__bubble"><span></span><span></span><span></span></div>'; body.appendChild(m); scroll(); return m; }

    function demoReply(q){
      q=q.toLowerCase();
      if(q.indexOf('service')>-1) return "AVPL offers a full 360\u00b0 stack: Branding, Marketing Strategy, Digital & Social, PR, Events, Influencer Marketing, Content Production, CSR Campaigns, Corporate Training \u2014 plus MVP & AI product development, websites, and on-ground activation. Want me to recommend a starting point for your goal?";
      if(q.indexOf('caption')>-1 || q.indexOf('social')>-1) return "Try this: \u201cWe didn\u2019t just show up \u2014 we showed why it matters. \u2728 New drop, same obsession with detail. Tag someone who needs this. #BuildBrands #CreateImpact\u201d Tell me your product and tone, and I\u2019ll tailor 3 more.";
      if(q.indexOf('campaign')>-1 || q.indexOf('idea')>-1) return "Campaign idea \u2014 \u2018The First 100\u2019: spotlight your first 100 customers/fans as co-creators. Mix UGC + a launch event + a PR story about community-led growth. Strategy-led, culture-rooted, impact-first. Want a week-by-week rollout?";
      if(q.indexOf('brand')>-1) return "Strong brands win on meaning, not volume. Start with positioning (who you\u2019re for + the one thing you stand for), then a messaging framework, then a consistent visual identity. AVPL can build all three. What stage is your brand at?";
      if(q.indexOf('hello')>-1 || q.indexOf('hi')===0) return "Hey! I\u2019m the AVPL Co-Pilot. Ask me for a campaign idea, a caption, a brand-positioning tip, or what AVPL can do for you. \ud83d\ude80";
      return "Love it. Here\u2019s how I\u2019d think about that, AVPL-style: lead with strategy, root it in culture, and design for measurable impact. Tell me your brand, audience and goal \u2014 and I\u2019ll map a concrete plan. (Tip: add your OpenAI key via \u2699 for live, tailored answers.)";
    }

    function callOpenAI(q, hist){
      var key=saved();
      var ENDPOINT='https://api.'+'openai.com'+'/v1/chat/completions';
      return fetch(ENDPOINT,{
        method:'POST',
        headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},
        body:JSON.stringify({
          model:'gpt-4o-mini',
          messages:[{role:'system',content:SYSTEM}].concat(hist).concat([{role:'user',content:q}]),
          temperature:.8, max_tokens:300
        })
      }).then(function(r){ if(!r.ok) throw new Error('api'); return r.json(); })
        .then(function(d){ return d.choices[0].message.content.trim(); });
    }

    var history=[];
    function send(q){
      addUser(q);
      var t=typing();
      if(saved()){
        callOpenAI(q, history.slice(-6)).then(function(ans){
          t.remove(); addBot(ans);
          history.push({role:'user',content:q},{role:'assistant',content:ans});
        }).catch(function(){ t.remove(); addBot("I couldn\u2019t reach GPT (check your API key in \u2699). Here\u2019s a quick take instead:\n\n"+demoReply(q)); });
      } else {
        setTimeout(function(){ t.remove(); addBot(demoReply(q)); }, 650+Math.random()*500);
      }
    }

    form.addEventListener('submit', function(e){ e.preventDefault(); var v=input.value.trim(); if(!v)return; input.value=''; send(v); });
    prompts.addEventListener('click', function(e){ if(e.target.classList.contains('chip')){ send(e.target.textContent); } });
  })();

  /* ---------- Contact form ---------- */
  (function contact(){
    var form=$('#contactForm'), note=$('#contactNote');
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var data=new FormData(form);
      var subject=encodeURIComponent('New project enquiry \u2014 '+(data.get('brand')||data.get('name')));
      var bodyText=encodeURIComponent('Name: '+data.get('name')+'\nEmail: '+data.get('email')+'\nBrand: '+(data.get('brand')||'-')+'\n\n'+data.get('message'));
      note.hidden=false;
      window.location.href='mailto:hello@aarachittventures.com?subject='+subject+'&body='+bodyText;
    });
  })();

  /* ---------- Year ---------- */
  $('#year').textContent=new Date().getFullYear();
})();
