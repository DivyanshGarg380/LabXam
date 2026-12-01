"use client";

import React, { useEffect, useRef } from "react";

function mountLabXam(host) {
  const chapters = [
    {shape:'emblem', tag:'01 / THE PEOPLE', title:'You made\nLabXam happen.', sub:'Your 2026, in numbers. Thank you for studying with us.', hero:'5,347', label:'students studied on LabXam in a single month', source:'', notes:[['38K+','page views','March to Dec 2026'],['152+','real lab questions','All in one searchable place'],['6','semesters covered','From Sem 1 to Sem 6'],['23K+','visitors','March to Dec 2026']]},
    {shape:'vault', tag:'02 / THE ARCHIVE', title:'Your whole\ndegree, shelved.', sub:'Hover a line to explore the most stocked semesters.', hero:'6', label:'semesters, one archive', source:'', notes:[['51','Sem 3 questions','Our most stocked shelf'],['48','Sem 4 questions','Close behind'],['42','Sem 5 questions','Packed for practicals'],['11','Sem 2 questions','And growing every semester']]},
    {shape:'terrain', tag:'03 / THE RUSH', title:'Exam week\nhit different.', sub:'Quiet valleys, then one big night. You showed up.', hero:'~460', label:'students on our busiest day', source:'', notes:[['29 Oct','busiest day of the year','The night everyone studied'],['~10x','a normal day','Exam season, in one graph'],['57%','explored beyond one page','Most of you stayed to study'],['100%','uptime','There when you needed it']]},
    {shape:'helix', tag:'04 / AI SOLUTIONS', title:'Less waiting.\nMore solving.', sub:'AI solutions referenced directly from lab manuals. Built for the questions on your bench.', hero:'80+', label:'questions with AI solutions', source:'Temporarily paused for performance improvements. Reopening soon.', notes:[['< 5 sec','average response time','From stuck to a solution'],['< 1 ms','cache latency','Previously generated solutions, ready again'],['Cached','solutions','Fewer model calls. More reuse.'],['Grounded','in lab manuals','Not generic answers']]},
    {shape:'mesh', tag:'05 / THE COMMUNITY', title:'Built by students,\nchecked together.', sub:'Your feedback shaped LabXam all year.', hero:'4.6', label:'average rating from students, out of 5', source:'', notes:[['68','feedback notes','You told us what to fix'],['4.6/5','student rating','Thank you'],['Reviewed','before going live','Every submission checked by an admin'],['Yours','questions, shared','Students sharing after every evaluation']]},
    {shape:'hourglass', tag:'06 / WHAT’S NEXT', title:'See you next\nsemester.', sub:'A short break to make LabXam faster. Then we reopen.', hero:'Soon', label:'LabXam is back next semester', source:'', notes:[['Faster','built for exam week','Ready for the next big night'],['Same','LabXam','Just faster'],['Bigger','archive','More questions each semester'],['Next','semester','See you there']]}
  ];
  const pipelines = [['/',57],['/questions',60],['/report',66],['/admin',67],['/admin/status',61],['/submit',73],['Supabase',112]];
  chapters.unshift({shape:'orbit',tag:'THE OPENING TRACK',title:'Your labs.\nYour late nights.\nYour 2026.',sub:'This one goes out to everyone who made LabXam part of their semester.',hero:'2026',label:'THE LABXAM WRAP',source:'',notes:[['You','made this happen','A year worth looking back on'],['Labs','were the soundtrack','The questions. The code. The practicals.'],['₹0','to use','Free for every student'],['Let’s go','back through it','Scroll down or swipe up to begin'] ]});
  chapters.splice(2,0,{shape:'orbit',tag:'ON REPEAT',title:'One more page.\nOne more problem.',sub:'You didn’t just drop by. You kept the revision going.',hero:'38K+',label:'page views, March to December 2026',source:'',notes:[['152+','real lab questions','All in one searchable place'],['57%','explored beyond one page','Most of you stayed to study'],['6','semesters covered','From Sem 1 to Sem 6'],['Mar–Dec','2026','Ten months of Development']]});
  chapters.splice(7,0,{shape:'pipeline',tag:'BEHIND THE SCENES',title:'Big exam energy.\nQuietly working\nbehind it.',sub:'The routes and services behind LabXam.',hero:'7 / 7',label:'',source:'',notes:[['UP','all seven pipelines','The routes and services behind LabXam'],['57 ms','/','Homepage response time'],['73 ms','/submit','Submission response time'],['112 ms','Supabase','Database service response time']]});
  chapters.splice(chapters.length-1,0,{shape:'orbit',tag:'2026, ON ONE PAGE',title:'The numbers.\nThe late nights.\nThe community.',sub:'If LabXam was part of your year, this wrap is yours too.',hero:'2026',label:'A YEAR MADE BY YOU',source:'',notes:[['5,347','students in a single month','You made LabXam happen'],['57,089','page views','March to Dec 2026'],['152+','real lab questions','All in one searchable place'],['4.6/5','student rating','Thank you']]});
  chapters.splice(8, 0, {
    shape: 'vault',
    tag: 'THE OPTIMIZATION',
    title: 'Under pressure.\nBuilt to handle more.',
    sub: 'Supabase_DiskIO_Oct26 exposed hidden database inefficiencies. We investigated the bottlenecks and optimized LabXam without experiencing an application outage.',
    hero: '156 MB',
    label: 'WAL generated by page-view inserts',
    source: 'Supabase_DiskIO_Oct26 · Fixes deployed Nov 28–30',
    notes: [
      [
        '83.3%',
        'fewer admin polling requests',
        'Polling interval optimized from 10s to 60s'
      ],
      [
        '30 days',
        'persistent question cache',
        'Cached across refreshes and tabs using localStorage'
      ],
      [
        '~60 sec',
        'cache invalidation window',
        'Version checks keep already-open tabs updated after uploads'
      ],
      [
        '0',
        'application downtime',
        'We experienced latency spikes, not an outage'
      ]
    ]
  });
  chapters.splice(9,0,{shape:'mesh',tag:'THE PEOPLE BEHIND IT',title:'Two developers.\nOne shared idea.',sub:'Built by students who know the lab grind. Meet the people turning that idea into LabXam.',hero:'Built by us.',label:'MADE FOR ALL OF US.',source:'',notes:[['Students','building for students','That’s where it started'],['Code','with a purpose','Less friction before your next lab'],['Together','behind LabXam','Meet the developers'],['GitHub','find us there','Explore the people and the project']],team:true});
  const developers=[
    {username:'Vidhan-152', name:'Vidhan', image:'https://github.com/Vidhan-152.png?size=240', url:'https://github.com/Vidhan-152'},
    {username:'DivyanshGarg380', name:'Divyansh Garg', image:'https://github.com/DivyanshGarg380.png?size=240', url:'https://github.com/DivyanshGarg380'}
  ];
  const total=chapters.length;
  const accents=['#c6ff69','#e3bbff','#ffb189','#c6ff69','#adcbff','#d4baff','#ffc5d6','#a5f0d0','#adcbff','#ffc5d6','#c6ff69','#e3bbff'];
  const words=['REWIND','YOU','ON REPEAT','ARCHIVE','EXAM MODE','SOLVED','TOGETHER','ALL UP','UPGRADED','THE BUILDERS','THAT’S YOU','NEXT UP'];
  chapters.forEach((c,i)=>{c.tag=String(i+1).padStart(2,'0')+' / '+c.tag.replace(/^\d+ \/ /,'');});
  const css = `
  .lx-wrap,.lx-wrap *{box-sizing:border-box}
  .lx-wrap{position:fixed;inset:0;height:100vh;height:100dvh;background:#080808;color:#f4f2ed;display:grid;grid-template-rows:auto minmax(0,1fr) auto;font:14px/1.4 Arial,sans-serif;isolation:isolate;overflow:hidden;padding: max(20px,env(safe-area-inset-top)) max(28px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(28px,env(safe-area-inset-left));}
  .lx-wrap button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .lx-wrap button:focus-visible{outline:1px solid #fff;outline-offset:4px;border-radius:2px}
  .lx-wrap button:disabled{opacity:.25;cursor:default}
  .lx-head,.lx-footer,.lx-stage{width:100%;max-width:1440px;margin-inline:auto;min-width:0}
  .lx-progress{display:grid;grid-template-columns:repeat(${total},minmax(0,1fr));gap:10px;margin:0 0 8px}
  .lx-progress button{padding:10px 0;position:relative}
  .lx-progress button:after{content:'';height:2px;display:block;background:#343434;transition:background .25s}
  .lx-progress button[data-active=true]:after{background:#f4f2ed}
  .lx-topbar{display:flex;justify-content:space-between;align-items:center;gap:20px;height:44px}
  .lx-brand{font:25px Georgia,serif;letter-spacing:-1px}.lx-brand em{font-size:19px;color:#8c8b87;margin-left:8px}
  .lx-play,.lx-nav button{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:44px;white-space:nowrap}
  .lx-play{font-size:12px!important;color:#aaa!important;padding:0 4px}
  .lx-stage{position:relative;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(220px,.65fr);gap:40px;align-items:center;}
  .lx-canvas,.lx-lines{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
  .lx-copy{position:relative;z-index:1;align-self:stretch;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(12px,3vh,36px) 0 clamp(14px,3vh,36px);pointer-events:none}
  .lx-tag{font-size:10px;letter-spacing:2px;color:#999;margin-bottom:18px}
  .lx-title{font:400 clamp(32px,3.65vw,56px)/1.04 Georgia,serif;letter-spacing:-2px;white-space:pre-line;margin:0;max-width:460px}
  .lx-sub{max-width:340px;color:#999;font-size:13px;line-height:1.6;margin:16px 0 0}
  .lx-hero{height:clamp(95px,17vh,164px);max-width:400px;position:relative}
  .lx-hero-fallback{font:400 80px/1 Georgia,serif;position:absolute;bottom:0}
  .lx-label{font-size:12px;color:#b5b5b1;max-width:300px;margin:12px 0 0;line-height:1.5}
  .lx-label:empty{display:none}
  .lx-notes{position:relative;z-index:2;justify-self:end;width:220px;list-style:none;padding:0;margin:0;display:grid;gap:clamp(16px,3.4vh,36px)}
  .lx-notes button{display:block;text-align:left;width:100%;padding:4px 0;transition:opacity .2s}
  .lx-notes strong{display:block;font:400 clamp(22px,2.1vw,32px)/1.1 Georgia,serif;letter-spacing:-.6px}
  .lx-notes span{display:block;font-size:12px;margin-top:6px;color:#d0cfca}
  .lx-notes small{display:block;font:italic 12px/1.4 Georgia,serif;color:#92928e;margin-top:3px}
  .lx-notes:has(button:hover) button:not(:hover){opacity:.5}
  .lx-footer{position:relative;border-top:1px solid #292929;padding-top:10px}
  .lx-footer-row{display:flex;align-items:center;justify-content:space-between;gap:20px}
  .lx-nav{display:flex;align-items:center;gap:28px}.lx-nav button{padding:0 4px;font-size:13px;min-width:70px}.lx-nav .lx-next{border-bottom:1px solid #74736e;min-height:34px}
  .lx-count{font-size:11px;color:#aaa;letter-spacing:2px;white-space:nowrap}
  .lx-source:empty{display:none}.lx-source{font-size:10px;color:#777;line-height:1.4;margin:6px 0 0;min-height:14px}
  .lx-wrap svg.lx-icon{width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:1.5}
  .lx-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
  @media(min-width:1100px){.lx-stage{grid-template-columns:1fr 270px}.lx-notes{width:250px}.lx-title{max-width:490px}}
  @media(max-width:899px){
    .lx-wrap{padding: max(12px,env(safe-area-inset-top)) 22px max(12px,env(safe-area-inset-bottom))}
    .lx-stage{display:flex;flex-direction:column;align-items:stretch;gap:12px;padding:16px 0}
    .lx-copy{padding:0;flex:1;min-height:0;gap:12px}.lx-tag{margin-bottom:10px;font-size:9px}
    .lx-title{font-size:clamp(29px,5.5vw,44px);letter-spacing:-1px}.lx-sub{margin-top:10px;max-width:440px;font-size:12px;line-height:1.4}
    .lx-hero{height:clamp(70px,13vh,125px);max-width:420px}.lx-label{margin-top:6px;max-width:none;font-size:11px}
    .lx-notes{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:12px 24px;flex:none}.lx-notes strong{font-size:24px}.lx-notes span{font-size:11px;margin-top:4px}.lx-notes small{font-size:11px;margin-top:2px}
    .lx-lines{display:none}.lx-source{font-size:9px}.lx-topbar{height:36px}.lx-brand{font-size:23px}.lx-progress{margin-bottom:0}
  }
  @media(max-height:650px) and (max-width:899px){.lx-wrap{padding-top:6px;padding-bottom:6px}.lx-stage{padding:8px 0;gap:8px}.lx-tag{display:none}.lx-title{font-size:28px}.lx-sub{font-size:11px;margin-top:6px}.lx-hero{height:66px}.lx-copy{gap:5px}.lx-notes{gap:5px 16px}.lx-notes strong{font-size:21px}.lx-notes small{display:none}.lx-footer{padding-top:5px}.lx-source{margin-top:3px}.lx-label{font-size:10px}}
  @media(max-height:580px) and (min-width:700px){.lx-stage{display:grid;grid-template-columns:1fr 1fr;gap:30px}.lx-copy{padding:8px 0}.lx-title{font-size:29px}.lx-tag{display:none}.lx-sub{margin-top:8px;font-size:11px}.lx-hero{height:65px}.lx-label{font-size:10px}.lx-notes{width:100%;grid-template-columns:1fr 1fr;gap:20px}.lx-notes strong{font-size:22px}.lx-notes small{display:none}.lx-lines{display:none}.lx-topbar{height:32px}.lx-source{font-size:9px}}
  /* Extreme zoom / tiny viewports: keep controls visible, allow the content to scroll. */
  @media(max-height:370px){.lx-stage{overflow:auto;display:block}.lx-copy{min-height:250px}.lx-notes{display:grid;grid-template-columns:1fr 1fr;padding:16px 0}.lx-canvas,.lx-lines{display:none}.lx-hero-fallback{visibility:visible!important;font-size:54px}}
  @media(prefers-reduced-motion:reduce){.lx-wrap *{transition:none!important}}

  .lx-wrap{--accent:#c6ff69;touch-action:pan-x pinch-zoom;overscroll-behavior:none;background:radial-gradient(ellipse at 60% 40%,color-mix(in srgb,var(--accent) 9%,#080808),#080808 65%);transition:background .5s}
  .lx-head,.lx-footer{z-index:4}.lx-brand{font:bold 23px Arial,sans-serif;letter-spacing:-1px}.lx-brand em{font:italic 18px Georgia,serif;color:var(--accent)}
  .lx-progress button[data-active=true]:after{background:var(--accent)}
  .lx-title{font-family:Arial,sans-serif;font-weight:900;letter-spacing:-2.8px;font-size:clamp(34px,4.15vw,62px);line-height:.98;max-width:500px;text-wrap:balance}
  .lx-tag{color:var(--accent);font-weight:bold;letter-spacing:2px}
  .lx-sub{color:#b6b6b6}.lx-label{color:var(--accent);font-weight:bold;letter-spacing:.5px}
  .lx-backdrop{position:absolute;left:32%;top:44%;transform:translateY(-50%) rotate(-10deg);font:900 clamp(70px,14vw,230px)/.8 Arial,sans-serif;letter-spacing:-8px;color:transparent;-webkit-text-stroke:1px color-mix(in srgb,var(--accent) 14%,transparent);pointer-events:none;max-width:70%;overflow:hidden;white-space:nowrap;z-index:-1}
  .lx-sticker{position:absolute;top:28px;right:26%;border:1px solid var(--accent);padding:9px 17px;border-radius:50%;transform:rotate(8deg);color:var(--accent);font-size:10px;font-weight:bold;letter-spacing:2px;pointer-events:none}
  .lx-hint{font-size:10px;letter-spacing:1px;color:#aaa}.lx-pipelines{display:none;position:relative;z-index:2;list-style:none;padding:0;margin:0;width:100%;align-self:center}
  .lx-pipelines li{display:grid;grid-template-columns:1fr auto;gap:2px 15px;padding:10px 0;border-bottom:1px solid #ffffff20;font-size:13px}.lx-pipelines b{color:var(--accent);font-size:11px;letter-spacing:1px}.lx-pipelines small{color:#aaa;grid-column:1/-1;font-size:11px}
  .lx-wrap[data-pipeline=true] .lx-notes{display:none}.lx-wrap[data-pipeline=true] .lx-pipelines{display:block}
  .lx-notes strong{color:var(--accent)}
  .lx-enter{animation:lxReveal .55s cubic-bezier(.2,.8,.2,1) both}@keyframes lxReveal{from{opacity:0}to{opacity:1}}
  @media(max-width:899px){.lx-title{font-size:clamp(29px,6.5vw,48px);letter-spacing:-1.5px}.lx-backdrop{left:4%;top:49%;font-size:23vw;max-width:96%;letter-spacing:-4px}.lx-sticker{top:45%;right:8%;font-size:9px;padding:7px 12px}.lx-hint{display:none}.lx-pipelines{grid-template-columns:1fr 1fr;gap:0 18px;flex:none}.lx-wrap[data-pipeline=true] .lx-pipelines{display:grid}.lx-pipelines li{padding:7px 0;font-size:12px}.lx-pipelines small{font-size:10px}.lx-copy{position:relative}.lx-hero{height:clamp(78px,16vh,145px)}.lx-wrap[data-pipeline=true] .lx-sticker{display:none}}
  @media(max-height:650px) and (max-width:899px){.lx-title{font-size:28px}.lx-hero{height:64px}.lx-sticker{display:none}.lx-pipelines li{padding:5px 0}.lx-label{letter-spacing:0}}
  @media(max-height:580px) and (min-width:700px){.lx-title{font-size:29px}.lx-hero{height:65px}.lx-sticker{display:none}.lx-pipelines{grid-template-columns:1fr 1fr;gap:0 20px}.lx-wrap[data-pipeline=true] .lx-pipelines{display:grid}.lx-backdrop{font-size:110px}}
  @media(max-height:370px){.lx-wrap{touch-action:auto}.lx-sticker,.lx-backdrop{display:none}}
  @media(prefers-reduced-motion:reduce){.lx-enter{animation:none}.lx-wrap{transition:none}}

  .lx-developers{display:none;position:relative;z-index:3;align-self:center;width:100%;gap:36px}
  .lx-developers a{display:flex;flex-direction:column;align-items:flex-start;gap:14px;text-decoration:none;color:inherit;border-top:1px solid #ffffff25;padding-top:16px;min-width:0}
  .lx-developers a:focus-visible{outline:2px solid var(--accent);outline-offset:6px}
  .lx-developers img{width:88px;height:88px;object-fit:cover;border-radius:50%;border:2px solid var(--accent)}
  .lx-developers strong{display:block;font-size:22px;line-height:1.2;letter-spacing:-.7px;margin:6px 0}
  .lx-dev-role{font-size:8px;letter-spacing:1.5px;color:#999}.lx-dev-handle{display:block;font-size:12px;color:var(--accent);overflow-wrap:anywhere}.lx-dev-link{display:block;font-size:10px;color:#aaa;margin-top:10px}
  .lx-wrap[data-team=true] .lx-notes{display:none}.lx-wrap[data-team=true] .lx-developers{display:grid}
  @media(max-width:899px){.lx-developers{grid-template-columns:1fr 1fr;gap:20px;flex:none}.lx-developers a{gap:10px;padding-top:12px}.lx-developers img{width:72px;height:72px}.lx-developers strong{font-size:19px}.lx-dev-handle{font-size:11px}.lx-dev-role{font-size:7px;letter-spacing:1px}.lx-dev-link{margin-top:7px}.lx-wrap[data-team=true] .lx-sticker{display:none}}
  @media(max-height:650px) and (max-width:899px){.lx-developers img{width:50px;height:50px}.lx-developers a{gap:6px;padding-top:8px}.lx-developers strong{font-size:16px}.lx-dev-role{display:none}.lx-dev-link{margin-top:4px}}
  @media(max-height:650px) and (min-width:900px){.lx-developers{gap:18px}.lx-developers a{flex-direction:row;align-items:center}.lx-developers img{width:60px;height:60px}.lx-developers strong{font-size:19px}}
  @media(max-height:580px) and (min-width:700px){.lx-developers{grid-template-columns:1fr 1fr;gap:15px}.lx-developers img{width:60px;height:60px}}
  .lx-wrap[data-optimization="true"] .lx-hero {
    height: clamp(64px, 10vh, 100px);
    max-width: 340px;
  }

  .lx-wrap[data-optimization="true"] .lx-hero-fallback {
    font-size: clamp(42px, 7vw, 64px);
    letter-spacing: -2px;
  }

  .lx-wrap[data-optimization="true"] .lx-label {
    margin-top: 5px;
    font-size: 11px;
    line-height: 1.35;
  }

  .lx-wrap[data-optimization="true"] .lx-notes {
    gap: 18px 20px;
  }

  @media (max-width: 899px) {
    .lx-wrap[data-optimization="true"] .lx-stage {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 8px 0;
      overflow-y: auto;
      min-height: 0;
    }

    .lx-wrap[data-optimization="true"] .lx-copy {
      flex: none;
      min-height: auto;
      gap: 5px;
      padding: 0;
    }

    .lx-wrap[data-optimization="true"] .lx-tag {
      margin-bottom: 5px;
    }

    .lx-wrap[data-optimization="true"] .lx-title {
      font-size: clamp(23px, 5vw, 34px);
      line-height: 1;
      letter-spacing: -1px;
    }

    .lx-wrap[data-optimization="true"] .lx-sub {
      margin-top: 6px;
      font-size: 11px;
      line-height: 1.35;
    }

    .lx-wrap[data-optimization="true"] .lx-hero {
      height: clamp(48px, 9vh, 68px);
      max-width: 100%;
    }

    .lx-wrap[data-optimization="true"] .lx-label {
      font-size: 10px;
      margin-top: 3px;
    }

    .lx-wrap[data-optimization="true"] .lx-notes {
      flex: none;
      grid-template-columns: 1fr 1fr;
      gap: 9px 16px;
      padding-bottom: 8px;
    }

    .lx-wrap[data-optimization="true"] .lx-notes strong {
      font-size: 19px;
    }

    .lx-wrap[data-optimization="true"] .lx-notes span,
    .lx-wrap[data-optimization="true"] .lx-notes small {
      font-size: 10px;
    }
  }

  @media (max-height: 370px) {
    .lx-wrap[data-optimization="true"] .lx-stage {
      overflow-y: auto;
      display: block;
    }

    .lx-wrap[data-optimization="true"] .lx-copy {
      min-height: auto;
    }
  }
  .lx-home{display:inline-flex;align-items:center;gap:10px;min-height:34px;padding:0 4px;font-size:13px;color:inherit;text-decoration:none;border-bottom:1px solid var(--accent)}
  .lx-home[hidden]{display:none}
  .lx-home:focus-visible{outline:1px solid #fff;outline-offset:4px;border-radius:2px}
  @media(max-width:899px){.lx-nav{gap:16px}.lx-nav button{min-width:0}}
  `;
  const icon = path => `<svg class="lx-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
  host.innerHTML = `<section class="lx-wrap" aria-label="LabXam 2026 wrap" tabindex="-1"><style>${css}</style><header class="lx-head"><nav class="lx-progress" aria-label="Story chapters">${chapters.map((c,i)=>`<button type="button" data-step="${i}" aria-label="Chapter ${i+1}: ${c.tag.slice(5)}"></button>`).join('')}</nav><div class="lx-topbar"><div class="lx-brand">LabXam <em>2026</em></div><button type="button" class="lx-play"></button></div></header><main class="lx-stage"><div class="lx-backdrop" aria-hidden="true"></div><div class="lx-sticker" aria-hidden="true">2026. WRAPPED.</div><canvas class="lx-canvas" aria-hidden="true"></canvas><svg class="lx-lines" aria-hidden="true">${[0,1,2,3].map(()=>'<g><polyline fill="none" stroke="#858580" stroke-width="1" stroke-dasharray="1 5" stroke-linecap="round"/><circle r="3" fill="#080808" stroke="#aaa"/></g>').join('')}</svg><div class="lx-copy"><div><div class="lx-tag"></div><h1 class="lx-title"></h1><p class="lx-sub"></p></div><div><div class="lx-hero"><span class="lx-hero-fallback" aria-hidden="true"></span></div><p class="lx-label"></p></div></div><ul class="lx-notes">${[0,1,2,3].map(i=>`<li><button type="button" data-note="${i}" aria-pressed="false"><strong></strong><span></span><small></small></button></li>`).join('')}</ul><ul class="lx-pipelines" aria-label="Pipeline status">${pipelines.map(([name,ms])=>`<li><span>${name}</span><b>UP</b><small>${ms} ms</small></li>`).join('')}</ul><div class="lx-developers" aria-label="LabXam developers">${developers.map(d=>`<a href="${d.url}" target="_blank" rel="noopener noreferrer"><img src="${d.image}" alt="${d.name}’s GitHub profile photo" width="112" height="112"/><div><span class="lx-dev-role">DEVELOPER / LABXAM</span><strong>${d.name}</strong><span class="lx-dev-handle">@${d.username}</span><span class="lx-dev-link">Meet on GitHub ↗</span></div></a>`).join('')}</div><span class="lx-sr" aria-live="polite" aria-atomic="true"></span></main><footer class="lx-footer"><div class="lx-footer-row"><div class="lx-nav"><button type="button" class="lx-back">${icon('m14 6-6 6 6 6')}<span>Back</span></button><button type="button" class="lx-next"></button><a class="lx-home" href="/" hidden>${icon('M4 11 12 4l8 7M6 10v10h12V10')}<span>Home</span></a></div><span class="lx-hint">SCROLL ↓ TO REWIND</span><span class="lx-count"></span></div><p class="lx-source"></p></footer></section>`;
  const $ = s => host.querySelector(s), $$ = s => [...host.querySelectorAll(s)];
  const root = $('.lx-wrap'), stage = $('.lx-stage'), canvas = $('.lx-canvas'), ctx = canvas.getContext('2d');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const events = [];
  function listen(el,type,fn,opts){el.addEventListener(type,fn,opts);events.push(()=>el.removeEventListener(type,fn,opts));}
  let step=0, playing=false, timer=0, raf=0, disposed=false, selected=-1, hover=-1, width=1,height=1, desktop=false, clock=0, last=0;
  let target=[], numeral=[], anchors=[], textBox={x:0,y:0,w:1,h:1}, center={x:0,y:0,scale:1};
  const pointer={x:-999,y:-999,on:false};
  const particles=Array.from({length:9000},()=>({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()*2-1}));
  const letters=Array.from({length:2800},()=>({x:0,y:0,a:0}));
  function geometry(shape){
    let seed=72;const r=()=>((seed=(seed*16807)%2147483647)-1)/2147483646;
    const hubs=[[-.5,-.4,.15],[.5,-.4,-.15],[-.5,.4,-.15],[.5,.4,.15]];
    return particles.map((_,i)=>{let x,y,z,g=i%4; const a=r()*Math.PI*2,t=r()*2-1,j=()=> (r()-.5)*.06;
      if(shape==='emblem') {g=i%4;if(g<2){x=(g===0?-1:1)*(.56+.14*Math.cos(t*Math.PI));y=t*.75;z=j()*3;}else if(g===2){const q=r()*Math.PI*1.65;x=Math.cos(q)*.28;y=-.22+Math.sin(q)*.28;z=j()*3;}else{x=Math.cos(a)*r()*.085;y=.48+Math.sin(a)*r()*.085;z=j()*2;}}
      else if(shape==='orbit'){const rad=.62+(r()-.5)*.12;x=Math.cos(a)*rad;y=Math.sin(a)*rad;z=t*.15;if(i%3===0){z=y;y=t*.12;}g=i%4;}
      else if(shape==='pipeline'){const row=i%7;const yy=-.7+row*.23;if(i%3===0){x=-.45;y=t*.75;z=j();}else{x=-.45+r()*.95;y=yy+Math.sin(a)*.035;z=j()*2;}g=row%4;}
      else if(shape==='vault'){y=-.54+g*.36;x=t*.68;z=(i%3===0?r()*2-1:Math.round(r()*6)/3-1)*.6;if(i%5===0){x=(r()<.5?-1:1)*.68;z=t*.6;}}
      else if(shape==='terrain'){x=t*.9;z=(r()*2-1)*.7;const e=Math.exp(-((x-.12)**2*12+z*z*7))*.95+Math.exp(-((x+.45)**2*20+z*z*8))*.3;y=.4-e+Math.sin(x*20+z*8)*.025;g=e>.6?0:e>.25?1:x<0?2:3;}
      else if(shape==='helix'){y=t*.75;const a=t*7+(i%2)*Math.PI,rad=i%5===0?r()*.43:.43;x=Math.cos(a)*rad;z=Math.sin(a)*rad;g=i%5===0?2:i%2;}
      else if(shape==='mesh'){const h=hubs[g];if(i%3){const b=hubs[(g+1+i%2)%4],q=r();x=h[0]+(b[0]-h[0])*q;y=h[1]+(b[1]-h[1])*q;z=h[2]+(b[2]-h[2])*q;}else{const q=r()*.15;x=h[0]+Math.cos(a)*q;y=h[1]+Math.sin(a)*q;z=h[2]+j()*2;}}
      else {y=t*.75;const rad=.04+Math.abs(t)**1.4*.5;x=Math.cos(a)*rad;z=Math.sin(a)*rad;g=t<-.1?0:t<.15?1:t<.5?2:3;}
      return {x:x+j(),y:y+j(),z:z+j(),g};
    });
  }
  function setHighlight(i){hover=i;$$('[data-note]').forEach((el,j)=>el.setAttribute('aria-pressed',String(selected===j)));if(media.matches)draw(performance.now(),true);}
  function setPlay(value){playing=value;clearTimeout(timer);$('.lx-play').innerHTML=icon(playing?'M8 5v14M16 5v14':'m8 5 11 7-11 7Z')+`<span>${playing?'Pause story':'Play story'}</span>`;$('.lx-play').setAttribute('aria-pressed',String(playing));if(playing&&!document.hidden)timer=setTimeout(()=>{if(step===total-1)setPlay(false);else{render(step+1);setPlay(true);}},6500);}
  function render(index){
    step=Math.max(0,Math.min(total-1,index));root.style.setProperty('--accent',accents[step]);root.dataset.pipeline=String(chapters[step].shape==='pipeline');root.dataset.team=String(!!chapters[step].team);$('.lx-backdrop').textContent=words[step];$('.lx-hint').textContent=step===total-1?'2026. WRAPPED.':'SCROLL ↓ / ↑ TO EXPLORE';selected=-1;hover=-1;const ch=chapters[step];target=geometry(ch.shape);
    root.dataset.optimization = String(ch.tag.includes('THE OPTIMIZATION'));
    $('.lx-tag').textContent=ch.tag;$('.lx-title').textContent=ch.title;$('.lx-sub').textContent=ch.sub;$('.lx-label').textContent=ch.label;$('.lx-source').textContent=ch.source;$('.lx-hero-fallback').textContent=ch.hero;
    $('.lx-sr').textContent=`Chapter ${step+1} of ${total}. ${ch.title.replace(/\n/g,' ')} ${ch.hero} ${ch.label}.`;
    $$('[data-note]').forEach((el,i)=>{el.querySelector('strong').textContent=ch.notes[i][0];el.querySelector('span').textContent=ch.notes[i][1];el.querySelector('small').textContent=ch.notes[i][2];el.setAttribute('aria-pressed','false');});
    $$('[data-step]').forEach((el,i)=>{el.dataset.active=String(i<=step);if(i===step)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});
    $('.lx-count').textContent=`${String(step+1).padStart(2,'0')} / ${String(total).padStart(2,'0')}`;$('.lx-back').disabled=step===0;
    $('.lx-next').innerHTML=step===total-1?`${icon('M3 10a9 9 0 1 1 2 9M3 4v6h6')}<span>Start over</span>`:`<span>Next</span>${icon('m10 6 6 6-6 6')}`;
    $('.lx-home').hidden=step!==total-1;
    for(const el of [$('.lx-copy'),$('.lx-notes'),$('.lx-pipelines'),$('.lx-developers')]){el.classList.remove('lx-enter');void el.offsetWidth;el.classList.add('lx-enter');}
    measure(); if(media.matches)draw(performance.now(),true);
  }
  function measure(){
    if(disposed)return;const sr=stage.getBoundingClientRect();width=sr.width;height=sr.height;desktop=width>=844&&height>390;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));if(!ctx)return;ctx.setTransform(dpr,0,0,dpr,0,0);
    const hr=$('.lx-hero').getBoundingClientRect();textBox={x:hr.left-sr.left,y:hr.top-sr.top,w:hr.width,h:hr.height};
    center={x:width*.54,y:height*.49,scale:Math.min(width*.23,height*.45)};
    anchors=$$('[data-note]').map(el=>{const r=el.getBoundingClientRect();return{x:r.left-sr.left-18,y:r.top-sr.top+20};});
    const off=document.createElement('canvas');off.width=Math.max(1,Math.ceil(textBox.w));off.height=Math.max(1,Math.ceil(textBox.h));const c=off.getContext('2d');c.font='900 100px Arial';const fs=Math.min(textBox.h*.84,100*(textBox.w-6)/c.measureText(chapters[step].hero).width);c.font=`900 ${fs}px Arial`;c.fillStyle='#fff';c.textBaseline='alphabetic';c.fillText(chapters[step].hero,0,textBox.h*.85);const data=c.getImageData(0,0,off.width,off.height).data,pts=[];
    for(let y=0;y<off.height;y+=2)for(let x=0;x<off.width;x+=2)if(data[(y*off.width+x)*4+3]>90)pts.push([x+textBox.x,y+textBox.y]);
    numeral=Array.from({length:2800},(_,i)=>pts[Math.floor(i*pts.length/2800)]||[textBox.x,textBox.y]);
    $('.lx-hero-fallback').style.visibility=pts.length?'hidden':'visible';
    if(media.matches)draw(performance.now(),true);
  }
  function draw(now,snap=false){
    if(!ctx||disposed)return;const dt=Math.min(2.5,(now-(last||now-16.67))/16.67);last=now;if(!snap)clock+=dt*.009;ctx.clearRect(0,0,width,height);ctx.fillStyle=accents[step];const yaw=.32+Math.sin(clock*.45)*.22,pitch=chapters[step].shape==='vault'?.44:.15;
    const project=(x,y,z)=>{const x1=x*Math.cos(yaw)-z*Math.sin(yaw),z1=z*Math.cos(yaw)+x*Math.sin(yaw),y1=y*Math.cos(pitch)-z1*Math.sin(pitch),pf=3/(3+z1*.6);return[center.x+x1*center.scale*pf,center.y+y1*center.scale*pf,pf];};
    const ease=snap?1:1-Math.pow(.9,dt),hi=hover>=0?hover:selected;
    if(desktop){const sums=Array.from({length:4},()=>[0,0,0,0]);for(let i=0;i<particles.length;i++){const p=particles[i],q=target[i];if(!q)continue;p.x+=(q.x-p.x)*ease;p.y+=(q.y-p.y)*ease;p.z+=(q.z-p.z)*ease;let[x,y,pf]=project(p.x,p.y,p.z);if(pointer.on&&!snap){const dx=x-pointer.x,dy=y-pointer.y,d=Math.hypot(dx,dy);if(d<70&&d>0){x+=dx/d*(1-d/70)*8;y+=dy/d*(1-d/70)*8;}}ctx.globalAlpha=hi<0?.65:hi===q.g?.95:.18;const size=(hi===q.g?1.65:1.1)*pf;ctx.fillRect(x,y,size,size);const s=sums[q.g];s[0]+=p.x;s[1]+=p.y;s[2]+=p.z;s[3]++;}
      $$('.lx-lines g').forEach((g,i)=>{const s=sums[i];if(!s[3])return;const[x,y]=project(s[0]/s[3],s[1]/s[3],s[2]/s[3]),a=anchors[i];g.querySelector('polyline').setAttribute('points',`${x},${y} ${a.x-28},${a.y} ${a.x},${a.y}`);const dot=g.querySelector('circle');dot.setAttribute('cx',x);dot.setAttribute('cy',y);g.style.opacity=hi<0||hi===i?'0.8':'0.2';});
    }
    $('.lx-lines').style.visibility=desktop&&chapters[step].shape!=='pipeline'&&!chapters[step].team?'visible':'hidden';
    letters.forEach((p,i)=>{const q=numeral[i];if(!q)return;p.x+=(q[0]-p.x)*ease;p.y+=(q[1]-p.y)*ease;p.a+=(.85-p.a)*ease;ctx.globalAlpha=p.a;ctx.fillRect(p.x,p.y,1.65,1.65);});ctx.globalAlpha=1;
  }
  function animate(now){draw(now);if(!disposed&&!media.matches&&!document.hidden)raf=requestAnimationFrame(animate);}
  function restartAnimation(){cancelAnimationFrame(raf);last=0;if(media.matches)draw(performance.now(),true);else if(!document.hidden)raf=requestAnimationFrame(animate);}
  function manual(index){setPlay(false);render(index);}
  $$('[data-step]').forEach((el,i)=>listen(el,'click',()=>manual(i)));
  $$('[data-note]').forEach((el,i)=>{listen(el,'pointerenter',()=>setHighlight(i));listen(el,'pointerleave',()=>setHighlight(-1));listen(el,'focus',()=>setHighlight(i));listen(el,'blur',()=>setHighlight(-1));listen(el,'click',()=>{selected=selected===i?-1:i;setHighlight(-1);});});
  listen($('.lx-back'),'click',()=>manual(Math.max(0,step-1)));listen($('.lx-next'),'click',()=>manual((step+1)%total));
  listen($('.lx-play'),'click',()=>{if(!playing&&step===total-1)render(0);setPlay(!playing);});
  listen(root,'keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,[contenteditable=true]'))return;if(e.key==='ArrowRight'||e.key==='ArrowDown'||e.key==='PageDown'){e.preventDefault();manual(Math.min(total-1,step+1));}else if(e.key==='ArrowLeft'||e.key==='ArrowUp'||e.key==='PageUp'){e.preventDefault();manual(Math.max(0,step-1));}else if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();if(!playing&&step===total-1)render(0);setPlay(!playing);}});
  // One chapter per gesture, including trackpad momentum.
  let wheelLast=0,wheelSum=0,wheelUsed=false,gestureUntil=0,touch=null,suppressClickUntil=0;
  function advance(direction){const next=Math.max(0,Math.min(total-1,step+direction));if(next!==step)manual(next);}
  function smallScrollable(){return stage.scrollHeight>stage.clientHeight+2 && getComputedStyle(stage).overflowY==='auto';}
  listen(root,'wheel',e=>{
    if(e.ctrlKey||e.metaKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY||smallScrollable())return;
    e.preventDefault();const now=performance.now();if(now-wheelLast>200){wheelSum=0;wheelUsed=false;}wheelLast=now;
    if(wheelUsed||now<gestureUntil)return;
    const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?height:1);
    if(Math.sign(delta)!==Math.sign(wheelSum))wheelSum=0;wheelSum+=delta;
    if(Math.abs(wheelSum)>=48){advance(Math.sign(wheelSum));wheelUsed=true;gestureUntil=now+750;wheelSum=0;}
  },{passive:false});
  listen(root,'touchstart',e=>{touch=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;},{passive:true});
  listen(root,'touchmove',e=>{
    if(!touch||e.touches.length!==1){touch=null;return;}if(smallScrollable())return;
    const dx=e.touches[0].clientX-touch.x,dy=e.touches[0].clientY-touch.y;
    if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx))e.preventDefault();
  },{passive:false});
  listen(root,'touchend',e=>{
    if(!touch||!e.changedTouches.length)return;const start=touch;touch=null;if(smallScrollable())return;
    const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y,now=performance.now();
    if(Math.abs(dy)>=50&&Math.abs(dy)>Math.abs(dx)*1.25){suppressClickUntil=now+400;if(now>=gestureUntil){advance(dy<0?1:-1);gestureUntil=now+750;}}
  },{passive:true});
  listen(root,'touchcancel',()=>touch=null,{passive:true});
  listen(root,'click',e=>{if(performance.now()<suppressClickUntil){e.preventDefault();e.stopPropagation();}},true);
  listen(stage,'pointermove',e=>{if(e.pointerType==='touch')return;const r=stage.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;pointer.on=true;});listen(stage,'pointerleave',()=>pointer.on=false);
  listen(media,'change',restartAnimation);listen(document,'visibilitychange',()=>{restartAnimation();setPlay(playing);});
  const observer=new ResizeObserver(measure);observer.observe(stage);render(0);setPlay(false);restartAnimation();
  return ()=>{disposed=true;cancelAnimationFrame(raf);clearTimeout(timer);observer.disconnect();events.forEach(off=>off());host.replaceChildren();};
}

export default function LabXamWrap() {
  const root = useRef(null);
  useEffect(() => mountLabXam(root.current), []);
  return React.createElement("div", { ref: root });
}