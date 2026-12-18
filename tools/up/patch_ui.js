/* ===== mfx UI v1 — premium design layer (supersedes theme A visuals) ===== */
{
const D=document,W=window;
if(!W.__mfxUI){W.__mfxUI=1;
const css=`
:root{--u-night:#08100B;--u-moss:#101A13;--u-bark:#18211A;--u-bone:#EEEBDF;--u-lichen:#9DA894;--u-ash:#626D60;--u-signal:#F2D936;--u-ember:#E5683C;--u-water:#7CC4E4;--u-hair:rgba(238,235,223,.10);--u-hair2:rgba(238,235,223,.18);--u-font:"Heebo","Assistant","Open Sans",system-ui,-apple-system,"Segoe UI",sans-serif;--u-ease:cubic-bezier(.2,.7,.1,1);
 --bg:#08100B!important;--paper:#101A13!important;--soft:#18211A!important;--ink:#EEEBDF!important;--mut:#9DA894!important;--line:rgba(238,235,223,.10)!important;--gold:#F2D936!important;--fire:#E5683C!important;--blue:#7CC4E4!important;--ok:#9DA894!important;--gov:#101A13!important;--gov2:#18211A!important;--hivis:#F2D936!important}
html body{background:radial-gradient(140% 50% at 85% 0%,#15231A 0%,rgba(8,16,11,0) 60%),#08100B!important;background-attachment:fixed!important;color:#EEEBDF!important;font-family:var(--u-font)!important;-webkit-font-smoothing:antialiased;font-feature-settings:"tnum" 1,"lnum" 1}
html body button,html body input,html body select,html body textarea{font-family:var(--u-font)!important}
html body ::selection{background:rgba(242,217,54,.35)}
/* ---- top bar ---- */
html body>.top{background:rgba(8,16,11,.78)!important;backdrop-filter:blur(18px) saturate(1.2);-webkit-backdrop-filter:blur(18px) saturate(1.2);border-bottom:1px solid var(--u-hair)!important;box-shadow:none!important;color:#EEEBDF!important}
html body>.top .id{padding:12px 20px!important;gap:12px!important}
html body>.top .plate{width:40px!important;height:40px!important;padding:0!important;border-radius:50%!important;background:#EEEBDF!important;box-shadow:0 0 0 1.5px #08100B,0 0 0 3px #F2D936,0 0 14px rgba(242,217,54,.35)!important;display:grid!important;place-items:center!important;overflow:hidden;flex:none}
html body>.top .plate .bb{height:30px!important;width:auto!important}
html body>.top .plate .bt{display:none!important}
html body>.top .nm b{font-size:17px!important;font-weight:700!important;letter-spacing:-.01em;color:#EEEBDF!important}
html body>.top .nm span{display:none!important}
html body>.top .nm:after{content:"MODERN FOREST";display:block;direction:ltr;text-align:right;font-size:9.5px;letter-spacing:.24em;color:#9DA894;font-weight:600;margin-top:3px}
html body .stripe{display:none!important}
/* ---- bottom nav ---- */
html body nav{background:rgba(10,18,13,.80)!important;backdrop-filter:blur(22px) saturate(1.3)!important;-webkit-backdrop-filter:blur(22px) saturate(1.3)!important;border-top:1px solid var(--u-hair)!important}
html body nav .in{padding:8px 6px 10px!important}
html body nav button{color:#626D60!important;font-size:11px!important;font-weight:500!important;position:relative;height:56px!important;min-height:56px!important;border:0!important;background:transparent!important}
html body nav button svg{background:transparent!important;padding:0!important;width:22px!important;height:22px!important;color:inherit}
html body nav button.on{color:#EEEBDF!important}
html body nav button.on svg{background:transparent!important;color:#F2D936!important}
html body nav button.on:before{content:"";position:absolute;top:-9px;left:50%;width:22px;height:2px;margin-left:-11px;border-radius:2px;background:#F2D936;box-shadow:0 0 10px rgba(242,217,54,.6)}
/* ---- type ---- */
html body .wrap{gap:16px!important;padding-left:20px!important;padding-right:20px!important}
html body .wrap h1{font-weight:300!important;font-size:30px!important;line-height:1.16!important;letter-spacing:-.025em!important;color:#EEEBDF!important}
html body .lead{color:#9DA894!important;font-size:15px!important;line-height:1.55!important;margin-top:10px!important}
html body .card h2{font-size:17px!important;font-weight:600!important;letter-spacing:-.005em;color:#EEEBDF!important}
html body .card h2::before,html body .sec h3::before,html body .about h3::before{display:none!important}
html body .sec h3{border:0!important;padding:0!important;font-size:15px!important;font-weight:600!important;color:#9DA894!important;margin:0 0 10px!important}
html body .note{color:#7d8977!important}
html body .warn{color:#E5683C!important}
html body .okc{color:#9DA894!important}
html body details summary{color:#EEEBDF!important;font-weight:600!important}
html body a{color:inherit}
/* ---- surfaces ---- */
html body .card,html body .contact,html body .about,html body .sheet{background:linear-gradient(180deg,rgba(24,33,26,.72),rgba(16,26,19,.72))!important;border:1px solid var(--u-hair)!important;border-radius:24px!important;box-shadow:none!important}
html body .card{padding:18px!important}
html body .fill,html body .q,html body .phase,html body .kpi,html body .lbox,html body .wup,html body .msec,html body .zooms{background:rgba(238,235,223,.03)!important;border:1px solid var(--u-hair)!important;border-radius:18px!important;box-shadow:none!important}
/* ---- buttons ---- */
html body .btn{min-height:52px!important;border-radius:16px!important;border:1px solid var(--u-hair2)!important;background:rgba(238,235,223,.04)!important;color:#EEEBDF!important;font-weight:600!important;font-size:15.5px!important;box-shadow:none!important;transition:transform .15s var(--u-ease),background .2s}
html body .btn:active{transform:scale(.98)}
html body .btn.pri,html body .btn.fire,html body .tile.fire{background:#F2D936!important;border-color:#F2D936!important;color:#121405!important;font-weight:700!important;box-shadow:0 10px 30px -12px rgba(242,217,54,.6),inset 0 1px 0 rgba(255,255,255,.45)!important}
html body .btn.pri svg,html body .btn.fire svg,html body .tile.fire svg,html body .tile.fire b,html body .tile.fire span{color:#121405!important}
html body .row .btn.pri~.btn.pri{background:rgba(238,235,223,.04)!important;border-color:var(--u-hair2)!important;color:#EEEBDF!important;box-shadow:none!important}
html body .btn:focus-visible,html body input:focus-visible,html body select:focus-visible,html body textarea:focus-visible,html body nav button:focus-visible{outline:2px solid #F2D936!important;outline-offset:3px!important}
/* ---- inputs ---- */
html body label{color:#9DA894!important;font-size:13px!important}
html body input:not([type=checkbox]):not([type=radio]):not([type=range]),html body select,html body textarea{background:#101A13!important;border:1px solid var(--u-hair)!important;border-radius:14px!important;color:#EEEBDF!important;min-height:52px;padding:12px 14px!important;box-shadow:none!important}
html body input::placeholder,html body textarea::placeholder{color:#626D60!important}
html body input:focus,html body select:focus,html body textarea:focus{border-color:rgba(242,217,54,.6)!important}
html body .chk{color:#9DA894!important;font-size:14px!important}
html body input[type=checkbox]{accent-color:#F2D936}
/* ---- steps ---- */
html body .steps{gap:6px!important}
html body .steps div{border:0!important;padding:0!important;font-size:11.5px!important;font-weight:500!important;color:#626D60!important}
html body .steps div i{display:none!important}
html body .steps div:before{content:"";display:block;height:3px;border-radius:2px;background:var(--u-hair);margin-bottom:8px}
html body .steps div.on{color:#EEEBDF!important;font-weight:600!important}
html body .steps div.on:before{background:#F2D936;box-shadow:0 0 10px rgba(242,217,54,.4)}
html body .steps div.done{color:#9DA894!important}
html body .steps div.done:before{background:rgba(242,217,54,.45)}
/* ---- Yaara persona card ---- */
html body .yaara{background:linear-gradient(180deg,#132017,#0D1610)!important;border:1px solid var(--u-hair)!important;border-radius:26px!important;box-shadow:none!important}
html body .yaara:before,html body .yaara:after{display:none!important}
html body .yaara .thanks{color:#626D60!important;font-size:12px!important;font-weight:500!important}
html body .yaara .ykick{color:#9DA894!important;font-weight:400!important}
html body .yaara .yname{background:none!important;-webkit-text-fill-color:#EEEBDF!important;color:#EEEBDF!important;font-weight:200!important;letter-spacing:-.04em!important;font-size:52px!important;line-height:1!important}
html body .yaara .ysub{color:#9DA894!important;font-weight:500!important}
html body .live{color:#9DA894!important}
html body .live i{background:#9DA894!important;box-shadow:none!important}
html body .ya-av{box-shadow:none!important;border-color:transparent!important}
html body .ya-av img{border:1.5px solid rgba(242,217,54,.7)!important;box-shadow:0 0 0 5px rgba(242,217,54,.06)!important}
html body .ya-av:after{display:none!important}
html body .ych{background:transparent!important;border:1px solid var(--u-hair)!important;border-radius:18px!important}
html body .ych i{background:transparent!important;border:1px solid var(--u-hair2)!important;color:#EEEBDF!important;border-radius:50%!important}
html body .ych b{font-weight:600!important;color:#EEEBDF!important}
html body .ych span{color:#7d8977!important}
html body .ymore summary{color:#EEEBDF!important}
/* ---- docs ---- */
html body .docs .dh{color:#9DA894!important;font-weight:600!important}
html body .docs .dh span{color:#626D60!important}
html body .doc{background:transparent!important;border:1px solid var(--u-hair)!important;border-radius:18px!important}
html body .doc i{background:transparent!important;border:1px solid var(--u-hair2)!important;color:#9DA894!important;border-radius:14px!important}
html body .doc i[style*="4b8dff"]{color:#7CC4E4!important}
html body .doc b{font-weight:600!important}
html body .doc:after{color:#9DA894!important}
/* ---- map + upload ---- */
html body .map{background:linear-gradient(180deg,#132017,#0D1610)!important;border:1px solid var(--u-hair)!important;border-radius:26px!important}
html body .card:has(>.map){padding:8px!important}
html body .hero{color:#9DA894!important}
html body .hero .hq{font-size:22px;font-weight:300;letter-spacing:-.02em;color:#EEEBDF}
html body .srcbox{background:transparent!important;border:0!important;box-shadow:none!important}
html body .srcbox>b{font-weight:600!important;color:#EEEBDF!important}
html body .srcbox .gen{background:transparent!important;border:1px solid rgba(242,217,54,.7)!important;color:#F2D936!important}
html body #geLink,html body #gmLink{background:rgba(238,235,223,.04)!important;border-color:var(--u-hair)!important;color:#EEEBDF!important;box-shadow:none!important;min-height:44px!important;font-weight:500!important}
html body .tile{background:#101A13!important;border:1px solid var(--u-hair)!important;border-radius:18px!important;color:#EEEBDF!important}
html body .tools button{background:rgba(238,235,223,.04)!important;border:1px solid var(--u-hair)!important;color:#EEEBDF!important;font-weight:600!important}
html body .tools button:not(.off){border-color:rgba(242,217,54,.6)!important;color:#F2D936!important}
html body .tag{background:rgba(8,16,11,.72)!important;backdrop-filter:blur(10px);border:1px solid var(--u-hair2);font-weight:500!important}
html body .legend{color:#9DA894!important;font-size:12px!important}
/* scan over the map while analysing */
html body .map{isolation:isolate}
html body.mfxScan .map .scanline,html body .map.scan .scanline{display:block!important;z-index:6!important;overflow:hidden!important;pointer-events:none!important}
html body .scanline::after{background-image:linear-gradient(rgba(238,235,223,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(238,235,223,.05) 1px,transparent 1px)!important;background-size:32px 32px!important;animation:mfxUfade .6s ease both!important}
html body .scanline::before{top:0!important;height:140px!important;background:linear-gradient(180deg,rgba(242,217,54,0) 0%,rgba(242,217,54,.06) 60%,rgba(242,217,54,.30) 99%)!important;border-bottom:2px solid #FFF3A0;box-shadow:0 2px 18px 2px rgba(242,217,54,.7);mix-blend-mode:screen;transform:translateY(-140px);animation:mfxUscan 3.4s cubic-bezier(.45,0,.55,1) .2s infinite!important}
@keyframes mfxUscan{0%{transform:translateY(-140px)}100%{transform:translateY(var(--mfxH,600px))}}
@keyframes mfxUfade{from{opacity:0}}
/* busy panel */
html body .radar{border-radius:50%!important;box-shadow:none!important;background:transparent!important}
html body .radar:before,html body .radar:after{border:1.5px solid rgba(242,217,54,.45)!important;inset:-5px!important}
html body .busy div{color:#626D60!important;padding:10px 0!important;border-bottom:1px solid rgba(238,235,223,.05);font-size:15px}
html body .busy div:last-child{border:0}
html body .busy div.on{color:#EEEBDF!important;font-weight:600!important}
html body .busy i{width:22px!important;height:22px!important;border-radius:50%!important;background:transparent!important;border:1.5px solid var(--u-hair2)!important;display:grid!important;place-items:center;flex:none;box-shadow:none!important}
html body .busy .on i{border-color:#F2D936!important}
html body .busy .on i:after{content:"";width:8px;height:8px;border-radius:50%;background:#F2D936;animation:mfxUpulse 1.2s ease-in-out infinite}
html body .busy .done i{background:#F2D936!important;border-color:#F2D936!important}
@keyframes mfxUpulse{50%{transform:scale(.5);opacity:.5}}
html body #panel .card{border:1px solid var(--u-hair2)!important;background:linear-gradient(180deg,rgba(17,27,20,.94),rgba(8,16,11,.97))!important;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);box-shadow:0 -20px 40px -20px rgba(0,0,0,.6)!important}
html body .mfx-shot{border-radius:20px!important}
html body #panel .card:has(.radar){display:grid!important;grid-template-columns:60px minmax(0,1fr);column-gap:14px;align-items:center;border-radius:30px!important;padding:14px 20px 8px!important}
html body #panel .card:has(.radar):before{content:"";grid-column:1/-1;justify-self:center;width:38px;height:4px;border-radius:4px;background:var(--u-hair2);margin:0 0 12px}
html body #panel .card:has(.radar) .mfx-shot{grid-column:1/-1;aspect-ratio:16/5!important;object-position:50% 28%;margin:0 0 14px!important;border-radius:18px!important}
html body #panel .card .radar{width:56px!important;height:56px!important;margin:0!important;grid-column:1}
html body #panel .card .radar img{border:1.5px solid #F2D936}
html body #panel .card:has(.radar) h2{grid-column:2;justify-content:flex-start!important;margin:0!important;font-size:19px!important;font-weight:600!important;text-align:start}
html body #panel .card:has(.radar) h2:before{content:"יערה מנתחת";display:none}
html body #panel .card:has(.radar) .busy{grid-column:1/-1;margin-top:10px}
/* ---- results sheet ---- */
html body .sheet{overflow:hidden}
html body .sheet .hd{border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;border-bottom:1px solid var(--u-hair)!important;padding:18px 20px!important;color:#EEEBDF!important}
html body .sheet .hd b{font-size:18px!important;font-weight:600!important}
html body .sheet .hd span{color:#626D60!important;opacity:1!important;font-size:12px!important}
html body .sheet .bd{padding:18px!important;gap:18px!important}
html body #results .mfx-score{display:none!important}
html body #results .mfx-3d #mfxSimBtn{display:none!important}
html body .gauge b{font-weight:600!important}
html body #results .gauge{grid-template-columns:minmax(0,1fr)!important;justify-items:start!important;text-align:start!important}
html body #results .gauge>svg{display:none!important}
html body .card ul li{font-size:15px;line-height:1.6;font-weight:400;color:#d9d6ca}
html body .kpi b{font-weight:250!important;letter-spacing:-.03em!important;color:#EEEBDF!important}
html body .kpi b.warn{color:#E5683C!important}
html body .kpi span{color:#7d8977!important}
html body .acts{gap:0!important}
html body .acts li{border:0!important;border-bottom:1px solid var(--u-hair)!important;border-radius:0!important;padding:14px 0!important;background:transparent!important;grid-template-columns:34px minmax(0,1fr)!important}
html body .acts li:last-child{border-bottom:0!important}
html body .wrap .acts .pin,html body .wrap .pin{background:transparent!important;border:0!important;color:#9DA894!important;font-weight:200!important;font-size:24px!important;width:auto!important;height:auto!important;line-height:1!important;place-items:start!important}
html body .wrap .mp .pin{font-size:15px!important;font-weight:400!important;border:1px solid var(--u-hair2)!important;border-radius:50%!important;width:28px!important;height:28px!important;place-items:center!important}
html body .acts li>.cost{background:transparent!important;color:#9DA894!important;font-weight:400!important;padding:0!important;font-size:14px!important}
html body .acts b{font-weight:600}
html body .pill{font-size:11px!important;font-weight:600!important;padding:3px 9px!important;border-radius:99px!important;background:rgba(238,235,223,.08)!important;color:#9DA894!important}
html body .pill.p1,html body .pill[style*="d1261b"]{background:rgba(229,104,60,.14)!important;color:#E5683C!important}
html body .pill.p2{background:rgba(238,235,223,.10)!important;color:#EEEBDF!important}
html body .wrap .pin{box-shadow:none!important}
html body .wrap .pin:before,html body .wrap .pin:after,html body .kpi:before,html body .kpi:after{display:none!important}
html body .when{color:#7d8977!important;display:block!important;background:none!important;border:0!important;padding:0!important;font-size:13px!important;margin-top:6px!important}
html body .when b{color:#9DA894!important;font-weight:500!important}
html body .alt{color:#9DA894!important;background:rgba(238,235,223,.03)!important;border:1px solid var(--u-hair)!important;border-radius:12px!important;padding:8px 10px!important;font-size:13.5px!important}
html body .phase{min-height:0!important;height:auto!important;padding:16px!important;align-content:start!important}
html body #results .gauge p{font-size:15px!important;line-height:1.6!important}
html body .kpi{border-inline-end:1px solid var(--u-hair)!important;border-inline-start:1px solid var(--u-hair)!important}
html body .mq{border:1px solid var(--u-hair)!important;border-radius:18px!important;background:rgba(238,235,223,.02)!important}
html body .mq b{color:#EEEBDF!important;font-weight:600!important}
html body .mq:first-child{border-color:rgba(229,104,60,.45)!important}
html body .mq:first-child b{color:#E5683C!important}
html body .acts b[style*="9cc2ff"]{color:#EEEBDF!important}
html body table th{color:#626D60!important;font-weight:500!important;border-color:var(--u-hair)!important;background:transparent!important}
html body table td{border-color:var(--u-hair)!important}
html body #results a.cta,html body #results .mfx-sup,html body #results .closing{display:none!important}
html body .slogan b{font-weight:600!important;letter-spacing:.34em!important;font-size:11px!important;color:#626D60!important}
html body .slogan i,html body .slogan span{color:#626D60!important}
/* ---- one logo: top bar only ---- */
html body .wrap [data-logo],html body #results .lk,html body .sheet .hd .lk,html body .slogan .sl-logo,html body footer [data-logo],html body .contact [data-logo],html body .about .lk{display:none!important}
/* ---- letters & tiles ---- */
html body .lt{background:#101A13!important;border:1px solid var(--u-hair)!important;border-radius:18px!important;box-shadow:none!important;color:#EEEBDF!important}
html body .lt em:empty,html body .lt em{display:none!important}
html body .lt b{font-weight:600!important}
html body .lt span{color:#7d8977!important}
html body .seg2 button{border-radius:12px!important;background:transparent!important;border:1px solid var(--u-hair)!important;color:#9DA894!important}
html body .seg2 button.on{background:#18211A!important;border-color:var(--u-hair2)!important;color:#EEEBDF!important;box-shadow:inset 0 0 0 1px var(--u-hair2)!important}
html body .chipl{background:transparent!important;border:1px solid var(--u-hair)!important;color:#9DA894!important;border-radius:99px!important}
html body .shot{border:1px dashed var(--u-hair2)!important;background:#101A13!important;border-radius:18px!important}
html body .contact .ch b{font-weight:600!important;font-size:18px!important}
html body .cbtn{background:transparent!important;border:1px solid var(--u-hair)!important;border-radius:18px!important;color:#EEEBDF!important}
html body .cbtn svg{color:#9DA894!important}
html body #kWa{background:#F2D936!important;border-color:#F2D936!important;color:#121405!important}
html body footer{color:#626D60!important;background:transparent!important;border-top:1px solid var(--u-hair)!important}
html body .wrap.mfxCtHide{display:none!important}
/* ---- results summary (s4) ---- */
#mfxSum{margin:0 0 18px;padding:22px 20px 20px;border-radius:26px;background:linear-gradient(180deg,rgba(24,33,26,.85),rgba(12,20,15,.85));border:1px solid var(--u-hair);color:#EEEBDF;font-family:var(--u-font)}
#mfxSum *{box-sizing:border-box}
#mfxSum .sb{display:flex;align-items:center;gap:18px}
#mfxSum .g{width:100px;height:100px;position:relative;flex:none}
#mfxSum .g svg{width:100px;height:100px;transform:rotate(-90deg)}
#mfxSum .g .trk{fill:none;stroke:rgba(238,235,223,.10);stroke-width:5}
#mfxSum .g .val{fill:none;stroke-width:5;stroke-linecap:round;transition:stroke-dasharray 1.6s var(--u-ease) .3s}
#mfxSum .g .n{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
#mfxSum .g .n b{font-size:38px;font-weight:250;line-height:1;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
#mfxSum .g .n small{display:block;font-size:11px;color:#626D60;margin-top:3px}
#mfxSum .v small{font-size:13px;color:#9DA894}
#mfxSum .v b{display:block;font-size:21px;font-weight:700;letter-spacing:-.01em;margin:2px 0 6px}
#mfxSum .v p{margin:0;font-size:14px;line-height:1.5;color:#EEEBDF;opacity:.86}
#mfxSum .cs{margin-top:18px;padding:14px 16px 14px;border-radius:18px;background:#101A13;border:1px solid var(--u-hair)}
#mfxSum .cs .t{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
#mfxSum .cs .l{font-size:13px;color:#9DA894}
#mfxSum .cs .vv{font-size:24px;font-weight:300;letter-spacing:-.02em;direction:ltr;unicode-bidi:isolate;white-space:nowrap;font-variant-numeric:tabular-nums}
#mfxSum .cs .vv small{font-size:14px;color:#9DA894;letter-spacing:0;margin-left:4px}
#mfxSum .rng{height:4px;border-radius:4px;background:rgba(238,235,223,.10);margin:12px 0 0;position:relative;direction:ltr}
#mfxSum .rng i{position:absolute;top:0;bottom:0;border-radius:6px;background:linear-gradient(90deg,rgba(238,235,223,.75),rgba(238,235,223,.35))}
#mfxSum h3{display:flex;justify-content:space-between;align-items:baseline;margin:22px 0 4px;font-size:15px;font-weight:600;color:#9DA894}
#mfxSum h3 span{font-weight:400;color:#626D60;font-size:13px}
#mfxSum ol{list-style:none;margin:0;padding:0}
#mfxSum li{display:grid;grid-template-columns:30px minmax(0,1fr);gap:12px;padding:14px 0;border-bottom:1px solid var(--u-hair)}
#mfxSum li:last-child{border:0}
#mfxSum li .k{font-size:26px;font-weight:200;color:#9DA894;line-height:1}
#mfxSum li.w .k{color:#7CC4E4}
#mfxSum h4{margin:0;font-size:16px;font-weight:650;display:flex;align-items:center;gap:8px;flex-wrap:wrap;line-height:1.35}
#mfxSum li p{margin:4px 0 0;font-size:13.5px;color:#9DA894;line-height:1.5}
#mfxSum .pw{font-size:11px;font-weight:700;padding:3px 9px;border-radius:99px;background:rgba(124,196,228,.14);color:#7CC4E4}
#mfxSum .dk{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:10px;margin-top:16px}
#mfxSum .dk.one{grid-template-columns:1fr}
#mfxSum .dk button{white-space:nowrap;padding:0 12px;height:54px;border-radius:18px;display:flex;align-items:center;justify-content:center;gap:10px;font:inherit;font-size:16px;font-weight:700;cursor:pointer;border:0}
#mfxSum .dk svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#mfxSum .sig{background:#F2D936;color:#121405;box-shadow:0 10px 30px -10px rgba(242,217,54,.55),inset 0 1px 0 rgba(255,255,255,.5)}
#mfxSum .gh{background:rgba(238,235,223,.04);color:#EEEBDF;border:1px solid var(--u-hair2)!important}
#mfxSum .ft{margin:14px 0 0;font-size:12px;color:#626D60;line-height:1.5}
#mfxSum .rv{opacity:0;transform:translateY(12px);animation:mfxUrise .8s var(--u-ease) forwards}
#mfxSum .rv.r2{animation-delay:.5s}#mfxSum .rv.r3{animation-delay:.7s}#mfxSum .rv.r4{animation-delay:.85s}
@keyframes mfxUrise{to{opacity:1;transform:none}}
/* ---- welcome (hook screen 0, like prototype s1) ---- */
html body #mfxHook{background:#08100B!important;font-family:var(--u-font)!important;color:#EEEBDF!important}
html body #mfxHook .scr[data-s="0"]{padding:0 24px 30px!important;background:#08100B;overflow:hidden auto}
html body #mfxHook .scr[data-s="0"]>.top{position:absolute;top:0;inset-inline:0;z-index:5;padding:22px 24px 0}
html body #mfxHook .scr[data-s="0"]>div[style*="height:10px"]{display:none}
html body #mfxHook .brand{font-size:19px!important;font-weight:700!important;gap:10px!important}
html body #mfxHook .brand img{border:1.5px solid #F2D936!important;box-shadow:0 0 0 3px rgba(8,16,11,.8),0 0 14px rgba(242,217,54,.35);width:34px!important;height:34px!important}
html body #mfxHook .brand small{font-size:9.5px!important;letter-spacing:.24em!important;color:#9DA894!important;direction:ltr}
html body #mfxHook .scr[data-s="0"] .ghost{font-size:13px!important;font-weight:500!important;color:#9DA894!important;border:1px solid var(--u-hair)!important;border-radius:99px!important;padding:6px 14px!important;backdrop-filter:blur(10px)}
html body #mfxHook #mfxM0{position:absolute!important;inset:0 0 auto 0!important;width:100%!important;height:62%!important;aspect-ratio:auto!important;border:0!important;border-radius:0!important;background:#08100B!important;overflow:hidden;z-index:0;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 16%,#000 58%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 16%,#000 58%,transparent 100%)}
html body #mfxHook #mfxM0>svg{inset:-4% -22% auto auto!important;width:128%!important;height:110%!important;transform-origin:62% 46%;animation:mfxUkb 22s linear both}
html body #mfxHook #mfxM0 svg>rect:first-of-type{fill:#0A130D}
html body #mfxHook #mfxM0 svg circle{fill:#1B2A1E}
html body #mfxHook #mfxM0 svg circle:nth-of-type(3n){fill:#223424}
html body #mfxHook #mfxM0 svg circle:nth-of-type(5n){fill:#142017}
html body #mfxHook #mfxM0 svg circle:nth-of-type(7n){fill:#2A3B29}
html body #mfxHook #mfxM0 svg .edge{fill:#111A13;stroke:#F2D936;stroke-width:2.4;filter:drop-shadow(0 0 4px rgba(242,217,54,.6))}
html body #mfxHook #mfxM0 svg rect[width="7"]{fill:rgba(238,235,223,.42)}
html body #mfxHook #mfxM0 svg rect[fill="#b4553a"]{fill:#E5683C;opacity:.75}
html body #mfxHook #mfxM0 svg path{stroke:rgba(238,235,223,.16)}
html body #mfxHook #mfxM0 svg line{stroke:#EEEBDF;stroke-width:1.4;opacity:.8}
html body #mfxHook #mfxM0 svg circle[r][fill="#ff6a2b"]{fill:#EEEBDF}
@keyframes mfxUkb{from{transform:scale(1.08)}to{transform:scale(1)}}
html body #mfxHook #mfxM0:after{content:"";position:absolute;inset:0;background:radial-gradient(120% 70% at 60% 40%,transparent 40%,rgba(8,16,11,.75) 100%);pointer-events:none}
html body #mfxHook #mfxM0 .ruler{left:22px!important;right:auto!important;top:34%!important;transform:none!important;background:none!important;border:0!important;padding:0!important;text-align:start!important;z-index:3;text-shadow:0 2px 24px rgba(8,16,11,.95);animation:mfxUrise .9s var(--u-ease) .6s both}
html body #mfxHook #mfxM0 .ruler b{font-size:104px!important;font-weight:200!important;line-height:.85!important;letter-spacing:-.05em!important;color:#EEEBDF!important;display:flex!important;align-items:baseline;gap:6px;direction:ltr}
html body #mfxHook #mfxM0 .ruler b i{font-style:normal;font-size:30px;font-weight:300;color:#9DA894;letter-spacing:0}
html body #mfxHook #mfxM0 .ruler span{display:block;font-size:12.5px!important;font-weight:400!important;color:#EEEBDF!important;opacity:.8;margin-top:12px;max-width:112px;line-height:1.45}
html body #mfxHook .scr[data-s="0"]>h1{margin-top:auto!important;position:relative;z-index:2;font-size:38px!important;font-weight:300!important;line-height:1.1!important;letter-spacing:-.03em!important;color:#EEEBDF!important;padding-top:44vh}
html body #mfxHook .scr[data-s="0"] .em{color:inherit!important}
html body #mfxHook .scr[data-s="0"] .sub{position:relative;z-index:2;color:#9DA894!important;font-size:16px!important;line-height:1.55!important;margin:14px 0 0!important;max-width:32ch}
html body #mfxHook .scr[data-s="0"] .grow{flex:0 0 26px!important}
html body #mfxHook .scr[data-s="0"] .stack{display:flex!important;flex-wrap:wrap;justify-content:space-between;gap:6px 16px!important;position:relative;z-index:2}
html body #mfxHook .scr[data-s="0"] .stack .b{flex:0 0 auto;width:auto;min-height:40px!important;background:none!important;border:0!important;box-shadow:none!important;color:#9DA894!important;font-size:14.5px!important;font-weight:500!important;padding:6px 0!important}
html body #mfxHook .scr[data-s="0"] .stack .b:first-child{flex:1 1 100%;width:100%;min-height:58px!important;border-radius:18px!important;background:#F2D936!important;color:#121405!important;font-size:17px!important;font-weight:700!important;margin-bottom:10px;box-shadow:0 10px 30px -10px rgba(242,217,54,.55),inset 0 1px 0 rgba(255,255,255,.5)!important}
html body #mfxHook .scr[data-s="0"] .stack .b:first-child:after{content:"→";font-weight:400;margin-inline-start:4px}
html[dir="rtl"] body #mfxHook .scr[data-s="0"] .stack .b:first-child:after{content:"←"}
html body #mfxHook .scr[data-s="0"] .trust{position:relative;z-index:2;margin-top:18px!important;padding-top:16px;border-top:1px solid var(--u-hair);font-size:11px!important;color:#626D60!important;letter-spacing:.02em}
html body #mfxHook .scr[data-s="0"].on>h1,html body #mfxHook .scr[data-s="0"].on>.sub,html body #mfxHook .scr[data-s="0"].on>.stack,html body #mfxHook .scr[data-s="0"].on>.trust{animation:mfxUrise 1s var(--u-ease) both}
html body #mfxHook .scr[data-s="0"].on>.sub{animation-delay:.12s}html body #mfxHook .scr[data-s="0"].on>.stack{animation-delay:.24s}html body #mfxHook .scr[data-s="0"].on>.trust{animation-delay:.36s}
html body #mfxHook .b{background:#F2D936!important;color:#121405!important;box-shadow:0 10px 30px -10px rgba(242,217,54,.55)!important;border-radius:18px!important}
html body #mfxHook .b.sec{background:rgba(238,235,223,.04)!important;color:#EEEBDF!important;border:1px solid var(--u-hair2)!important;box-shadow:none!important}
html body #mfxHook .b.lnk{background:none!important;color:#9DA894!important;box-shadow:none!important}
html body #mfxHook .em{color:#E5683C}
html body #mfxHook .top{background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important}
html body.mfxScan #cv{filter:saturate(.95) contrast(1.2) brightness(.72) sepia(.12)}
/* ---- splash ---- */
html body #splash,html body .splash{background:#08100B!important;color:#EEEBDF!important;font-family:var(--u-font)!important}
@media (prefers-reduced-motion:reduce){html body *,html body *:before,html body *:after{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01s!important}html body.mfxScan .map .scanline{display:none!important}
html body.mfxScan .map:after,html body .map.scan:after{display:none!important}#mfxSum .rv{opacity:1;transform:none}}
`;
const st=D.createElement('style');st.id='mfxUI';st.textContent=css;(D.body||D.head).appendChild(st);

const $=id=>D.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const EMO=/(?:[\u{1F000}-\u{1FAFF}\u{2600}-\u{26FF}\u{2702}-\u{2705}\u{2708}-\u{2712}\u{2716}-\u{27BF}\u{2B50}\u{2B55}\u{1F1E6}-\u{1F1FF}][\u{FE0F}\u{200D}\u{20E3}\u{1F3FB}-\u{1F3FF}]*)+\s?/gu;
const SKIP='script,style,textarea,input,select,svg,canvas,.letter,[contenteditable],#mfxHook';
const W_RE=/מים|ברז|water|hydrant|agua|hidrante|água|ماء|مياه|حنفي|вод|гидрант|წყალ|ჰიდრანტ|水|消火栓|給水|νερ|κρουν|υδροληψ|acqua|idrant|rifornim|wasser|hydrant|entnahme|su |hidrant|ikmal|eau|poteau|remplissage|용수|소화전|급수|vod|hidrant|punjen/i;

function stripEmoji(root){if(!root)return;const tw=D.createTreeWalker(root,NodeFilter.SHOW_TEXT);const hits=[];let n;
 while((n=tw.nextNode())){const v=n.nodeValue;if(!v||!/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B55}]/u.test(v))continue;const p=n.parentElement;if(!p||p.closest(SKIP))continue;hits.push(n)}
 hits.forEach(t=>{const nv=t.nodeValue.replace(EMO,'');if(nv!==t.nodeValue)t.nodeValue=nv})}

function num(s){return +String(s||'').replace(/[^\d.]/g,'')||0}
function parseActs(sheet){const ul=sheet.querySelector('.sec .acts');if(!ul)return[];const out=[];
 ul.querySelectorAll(':scope>li').forEach((li,i)=>{const d=li.querySelector(':scope>div');if(!d||!d.querySelector('.pill'))return;
  let t='';const ds=[];d.childNodes.forEach(c=>{if(c.nodeType===1&&c.tagName==='B'&&!t)t=c.textContent.trim();else if(c.nodeType===3&&c.nodeValue.trim()&&t)ds.push(c.nodeValue.trim())});
  if(!t)return;out.push({t,d:ds.join(' '),i,w:W_RE.test(t+' '+ds.join(' '))})});
 return out.filter(a=>!a.w).concat(out.filter(a=>a.w))}
const SMT=(function(){const T={"he": {"sum": "סיכום התוכנית", "rd": "מוכנות", "of100": "מתוך 100", "kick": "מוכנות לשריפת יער", "v0": "תוכנית הגנה מאש", "v1": "נדרשת פעולה עכשיו", "v2": "נדרשת היערכות", "v3": "מוכנות טובה – לשמר", "cost": "עלות כוללת משוערת", "a3": "שלוש פעולות ראשונות", "a": "פעולות ראשונות", "ord": "לפי סדר עדיפות", "urg": "דחוף מאוד", "sim": "הדמיית התפשטות אש", "ft": "הערכה ראשונית על בסיס צילום אוויר. מומלץ לאמת בסיור שטח לפני הגשה לרשויות."}, "en": {"sum": "Plan summary", "rd": "Readiness", "of100": "out of 100", "kick": "Wildfire readiness", "v0": "Fire protection plan", "v1": "Action needed now", "v2": "Preparation needed", "v3": "Good readiness – maintain it", "cost": "Estimated total cost", "a3": "First three actions", "a": "First actions", "ord": "by priority", "urg": "Very urgent", "sim": "Fire spread simulation", "ft": "Preliminary assessment based on an aerial photo. Verify with a field visit before submitting to the authorities."}, "ar": {"sum": "ملخص الخطة", "rd": "الجاهزية", "of100": "من 100", "kick": "الجاهزية لحرائق الغابات", "v0": "خطة الحماية من الحرائق", "v1": "مطلوب التحرك الآن", "v2": "مطلوب الاستعداد", "v3": "جاهزية جيدة – حافظوا عليها", "cost": "التكلفة الإجمالية التقديرية", "a3": "أول ثلاثة إجراءات", "a": "الإجراءات الأولى", "ord": "حسب الأولوية", "urg": "عاجل جدًا", "sim": "محاكاة انتشار النار", "ft": "تقييم أولي استنادًا إلى صورة جوية. يُنصح بالتحقق بجولة ميدانية قبل التقديم إلى السلطات."}, "es": {"sum": "Resumen del plan", "rd": "Preparación", "of100": "de 100", "kick": "Preparación ante incendios forestales", "v0": "Plan de protección contra incendios", "v1": "Hay que actuar ya", "v2": "Hace falta prepararse", "v3": "Buena preparación – mantenerla", "cost": "Coste total estimado", "a3": "Tres primeras acciones", "a": "Primeras acciones", "ord": "por prioridad", "urg": "Muy urgente", "sim": "Simulación de propagación del fuego", "ft": "Evaluación preliminar basada en una foto aérea. Conviene verificarla con una visita de campo antes de presentarla a las autoridades."}, "pt": {"sum": "Resumo do plano", "rd": "Preparação", "of100": "de 100", "kick": "Preparação para incêndios florestais", "v0": "Plano de proteção contra incêndios", "v1": "É preciso agir já", "v2": "É preciso preparar-se", "v3": "Boa preparação – manter", "cost": "Custo total estimado", "a3": "Três primeiras ações", "a": "Primeiras ações", "ord": "por prioridade", "urg": "Muito urgente", "sim": "Simulação da propagação do fogo", "ft": "Avaliação preliminar com base numa fotografia aérea. Recomenda-se confirmar com uma visita ao terreno antes de submeter às autoridades."}, "ka": {"sum": "გეგმის შეჯამება", "rd": "მზადყოფნა", "of100": "100-დან", "kick": "ტყის ხანძრისთვის მზადყოფნა", "v0": "ხანძრისგან დაცვის გეგმა", "v1": "საჭიროა მოქმედება ახლავე", "v2": "საჭიროა მომზადება", "v3": "კარგი მზადყოფნა – შეინარჩუნეთ", "cost": "სავარაუდო ჯამური ღირებულება", "a3": "პირველი სამი ქმედება", "a": "პირველი ქმედებები", "ord": "პრიორიტეტის მიხედვით", "urg": "ძალიან სასწრაფო", "sim": "ცეცხლის გავრცელების სიმულაცია", "ft": "წინასწარი შეფასება საჰაერო ფოტოს საფუძველზე. ხელისუფლებისთვის წარდგენამდე რეკომენდებულია ადგილზე შემოწმება."},"ja": {"sum": "計画の概要", "rd": "備え", "of100": "/100", "kick": "林野火災への備え", "v0": "林野火災防護計画", "v1": "今すぐ対応が必要", "v2": "備えが必要", "v3": "備えは良好 – 維持を", "cost": "概算総費用", "a3": "最初の3つの対策", "a": "最初の対策", "ord": "優先順位順", "urg": "非常に緊急", "sim": "延焼シミュレーション", "ft": "空撮写真に基づく予備評価です。行政に提出する前に現地確認をおすすめします。"},"hr": {"sum": "Sažetak plana", "rd": "Pripremljenost", "of100": "od 100", "kick": "Pripremljenost za šumske požare", "v0": "Plan zaštite od požara", "v1": "Potrebno djelovati odmah", "v2": "Potrebna priprema", "v3": "Dobra pripremljenost – održavajte je", "cost": "Procijenjeni ukupni trošak", "a3": "Prve tri mjere", "a": "Prve mjere", "ord": "po prioritetu", "urg": "Vrlo hitno", "sim": "Simulacija požara", "ft": "Preliminarna procjena prema zračnoj snimci. Prije predaje institucijama provjerite na terenu."},"ko": {"sum": "계획 요약", "rd": "대비", "of100": "/100", "kick": "산불 대비", "v0": "산불 방호 계획", "v1": "지금 조치가 필요합니다", "v2": "대비가 필요합니다", "v3": "대비 양호 – 유지하세요", "cost": "추정 총비용", "a3": "첫 세 가지 조치", "a": "첫 조치", "ord": "우선순위순", "urg": "매우 긴급", "sim": "산불 시뮬레이션", "ft": "항공사진에 근거한 예비 평가입니다. 기관에 내기 전에 현장 확인을 권합니다."},"fr": {"sum": "Résumé du plan", "rd": "Préparation", "of100": "sur 100", "kick": "Préparation aux feux de forêt", "v0": "Plan de protection incendie", "v1": "Agir maintenant", "v2": "Préparation nécessaire", "v3": "Bonne préparation – à maintenir", "cost": "Coût total estimé", "a3": "Les trois premières actions", "a": "Premières actions", "ord": "par priorité", "urg": "Très urgent", "sim": "Simulation du feu", "ft": "Évaluation préliminaire d’après une photo aérienne. À vérifier sur le terrain avant de la soumettre aux autorités."},"tr": {"sum": "Plan özeti", "rd": "Hazırlık", "of100": "/ 100", "kick": "Orman yangını hazırlığı", "v0": "Yangın koruma planı", "v1": "Hemen harekete geçin", "v2": "Hazırlık gerekli", "v3": "Hazırlık iyi – sürdürün", "cost": "Tahmini toplam maliyet", "a3": "İlk üç iş", "a": "İlk işler", "ord": "önceliğe göre", "urg": "Çok acil", "sim": "Yangın simülasyonu", "ft": "Hava fotoğrafına dayalı ön değerlendirme. Kurumlara sunmadan önce sahada doğrulayın."},"de": {"sum": "Planübersicht", "rd": "Vorsorge", "of100": "von 100", "kick": "Waldbrandvorsorge", "v0": "Waldbrandschutzplan", "v1": "Jetzt handeln", "v2": "Vorbereitung nötig", "v3": "Gute Vorsorge – erhalten", "cost": "Geschätzte Gesamtkosten", "a3": "Die ersten drei Maßnahmen", "a": "Erste Maßnahmen", "ord": "nach Priorität", "urg": "Sehr dringend", "sim": "Brandsimulation", "ft": "Vorläufige Einschätzung anhand eines Luftbilds. Vor der Einreichung bei Behörden vor Ort prüfen."},"it": {"sum": "Sintesi del piano", "rd": "Preparazione", "of100": "su 100", "kick": "Preparazione agli incendi", "v0": "Piano antincendio", "v1": "Serve agire subito", "v2": "Serve prepararsi", "v3": "Buona preparazione – mantenetela", "cost": "Costo totale stimato", "a3": "I primi tre interventi", "a": "Primi interventi", "ord": "per priorità", "urg": "Molto urgente", "sim": "Simulazione del fuoco", "ft": "Valutazione preliminare da foto aerea. Verificate con un sopralluogo prima di presentarla agli enti."},"el": {"sum": "Σύνοψη σχεδίου", "rd": "Ετοιμότητα", "of100": "στα 100", "kick": "Ετοιμότητα για δασικές πυρκαγιές", "v0": "Σχέδιο πυροπροστασίας", "v1": "Χρειάζεται δράση τώρα", "v2": "Χρειάζεται προετοιμασία", "v3": "Καλή ετοιμότητα – διατηρήστε τη", "cost": "Εκτιμώμενο συνολικό κόστος", "a3": "Οι τρεις πρώτες ενέργειες", "a": "Πρώτες ενέργειες", "ord": "κατά προτεραιότητα", "urg": "Πολύ επείγον", "sim": "Προσομοίωση φωτιάς", "ft": "Προκαταρκτική εκτίμηση από αεροφωτογραφία. Επαληθεύστε με αυτοψία πριν την υποβολή στις αρχές."}, "ru": {"sum": "Сводка плана", "rd": "Готовность", "of100": "из 100", "kick": "Готовность к лесному пожару", "v0": "План защиты от пожаров", "v1": "Нужно действовать сейчас", "v2": "Нужна подготовка", "v3": "Хорошая готовность – поддерживать", "cost": "Ориентировочная общая стоимость", "a3": "Первые три действия", "a": "Первые действия", "ord": "по приоритету", "urg": "Очень срочно", "sim": "Симуляция распространения огня", "ft": "Предварительная оценка по аэрофотоснимку. Перед подачей в органы власти рекомендуется проверить на месте."}};const l=(document.documentElement.lang||'en').slice(0,2).toLowerCase();const t=T[l]||T.en;t.l=l;return t})();
function fmtCost(s){if(SMT.l!=='he')return s?esc(s):'';const m=String(s||'').match(/[\d,.]+/g);if(!m)return s?esc(s):'';const ns=m.map(num).filter(Boolean);if(!ns.length)return esc(s);
 const k=ns.every(x=>x>=10000);const f=x=>k?Math.round(x/1000).toLocaleString('he-IL'):x.toLocaleString('he-IL');
 return esc(ns.map(f).join('–'))+'<small>'+(k?'אלף ₪':'₪')+'</small>'}

function buildSum(){const R=$('results');if(!R||R.hidden)return;const sheet=R.querySelector('.sheet');if(!sheet)return;
 const ringB=sheet.querySelector('.mfx-score .mfx-ring b');let sc=ringB?num(ringB.textContent):null;
 if(sc==null&&typeof W.mfxScore==='number')sc=W.mfxScore;
 const gb=sheet.querySelector('.gauge b');if(sc==null&&gb){const m=gb.textContent.match(/(\d+)/);if(m)sc=100-10*m[1]}
 const why=(sheet.querySelector('.gauge .note')||{}).textContent||'';
 const cost=(sheet.querySelector('.kpis .cost')||{}).textContent||'';
 const acts=(()=>{const L=parseActs(sheet),nw=L.filter(a=>!a.w),ww=L.filter(a=>a.w);return ww.length?nw.slice(0,2).concat(ww.slice(0,1)):nw.slice(0,3)})();
 const sig=[sc,why,cost,acts.map(a=>a.t+a.d).join('|'),!!$('mfxSimBtn'),!!$('mfxPdf')].join('#');
 const old=$('mfxSum');if(old&&old.dataset.sig===sig&&old.parentElement===R&&R.firstElementChild===old)return;if(old)old.remove();
 const C=2*Math.PI*44,risk=sc!=null&&sc<70,col=risk?'#E5683C':'#EEEBDF';
 const verdict=sc==null?SMT.v0:sc<45?SMT.v1:sc<70?SMT.v2:SMT.v3;
 const ns=(cost.match(/[\d,]+/g)||[]).map(num).filter(Boolean);let rng='';
 if(ns.length>=2){const mx=ns[1]*1.3;rng=`<div class="rng"><i style="left:${(ns[0]/mx*100).toFixed(1)}%;right:${(100-ns[1]/mx*100).toFixed(1)}%"></i></div>`}
 const sim=$('mfxSimBtn'),pdf=$('mfxPdf');
 const el=D.createElement('section');el.id='mfxSum';el.dataset.sig=sig;el.setAttribute('aria-label',SMT.sum);
 el.innerHTML=`<div class="sb rv">${sc!=null?`<div class="g" role="img" aria-label="${SMT.rd} ${sc}/100"><svg viewBox="0 0 100 100"><circle class="trk" cx="50" cy="50" r="44"/><circle class="val" cx="50" cy="50" r="44" stroke="${col}" stroke-dasharray="0 ${C}"/></svg><div class="n"><b>${sc}</b><small>${SMT.of100}</small></div></div>`:''}
 <div class="v"><small>${SMT.kick}</small><b>${verdict}</b>${why?`<p>${esc(why)}</p>`:''}</div></div>
 ${cost?`<div class="cs rv r2"><div class="t"><span class="l">${SMT.cost}</span><span class="vv">${fmtCost(cost)}</span></div>${rng}</div>`:''}
 ${acts.length?`<div class="rv r3"><h3>${acts.length===3?SMT.a3:SMT.a}<span>${SMT.ord}</span></h3><ol>${acts.map((a,i)=>`<li class="${a.w?'w':''}"><span class="k">${i+1}</span><div><h4>${esc(a.t)}${a.w?'<span class="pw">'+SMT.urg+'</span>':''}</h4>${a.d?`<p>${esc(a.d)}</p>`:''}</div></li>`).join('')}</ol></div>`:''}
 ${sim||pdf?`<div class="dk rv r4${sim&&pdf?'':' one'}">${sim?`<button type="button" class="sig" data-go="sim"><svg viewBox="0 0 24 24"><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.2 1.2-3.6 2.4-4.6.2 1.6 1 2.6 2.1 3.1C11 9 11 6 12 3z"/></svg>${SMT.sim}</button>`:''}${pdf?`<button type="button" class="gh" data-go="pdf"><svg viewBox="0 0 24 24"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>PDF</button>`:''}</div>`:''}
 <p class="ft">${SMT.ft}</p>`;
 el.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;const t=$(b.dataset.go==='sim'?'mfxSimBtn':'mfxPdf');if(t)t.click()});
 R.insertBefore(el,R.firstChild);
 const v=el.querySelector('.val');if(v){const go=()=>v.setAttribute('stroke-dasharray',(C*sc/100).toFixed(1)+' '+C);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)go();else requestAnimationFrame(()=>requestAnimationFrame(go))}}

function declutter(){
 const R=$('results');
 if(R){R.querySelectorAll('.acts a, .acts .cta').forEach(a=>{const t=a.textContent;if(/Modern Forest\s*←|→\s*Modern Forest/.test(t)||a.classList.contains('cta'))a.remove()})}
 // contact: only on the principles view
 const cs=[...D.querySelectorAll('#contact,section.contact')];cs.slice(1).forEach(c=>{c.style.display='none'});
 const c=cs[0];if(c){const wr=c.closest('.wrap');const rul=$('vRul');const show=!!(rul&&!rul.hidden);if(wr)wr.classList.toggle('mfxCtHide',!show);else c.style.display=show?'':'none'}
 // busy scan
 const busy=!!D.querySelector('#panel .radar, #bsy, .map.scan');D.body.classList.toggle('mfxScan',busy);
 if(busy){const m=$('map');if(m)m.style.setProperty('--mfxH',(m.offsetHeight||600)+'px')}
 ['.top','nav','#vMap','#vSite','#vCut','#vLet','#vRul','#results','#panel','footer'].forEach(s=>D.querySelectorAll(s).forEach(stripEmoji));
 D.querySelectorAll('.wrap').forEach(stripEmoji);
 buildSum()}

/* split the welcome ruler into number + small unit */
function ruler(){const r=$('mfxRul');if(!r||r.__u)return;r.__u=1;const fix=()=>{if(r.children.length)return;const t=r.textContent,m=t.match(/^(\S+)\s+(.+)$/);if(m)r.innerHTML=esc(m[1])+'<i>'+esc(m[2])+'</i>'};
 new MutationObserver(fix).observe(r,{childList:true,characterData:true,subtree:true});fix()}

let q=0;const run=()=>{q=0;mo.disconnect();try{declutter();ruler()}catch(e){console.warn('mfxUI',e)}mo.observe(D.body,OPT)};
const OPT={childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']};
const mo=new MutationObserver(ms=>{if(q)return;for(const m of ms){if(m.target&&m.target.closest&&m.target.closest('#mfxSum'))continue;q=setTimeout(run,60);return}});
run();
}}