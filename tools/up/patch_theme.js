/* mfx theme A (Turnout) */
{const st=document.createElement('style');st.id='mfxThemeA';st.textContent=`
:root{--bg:#1a1f16!important;--paper:rgba(243,245,234,.055)!important;--soft:rgba(243,245,234,.05)!important;--ink:#f3f5ea!important;--mut:#a9b19c!important;--line:rgba(243,245,234,.13)!important;--gold:#f4e23c!important;--ok:#62d38f!important;--fire:#ff4e1a!important;--hivis:#f4e23c;--nb:74px}
body{background:radial-gradient(900px 520px at 85% -160px,rgba(244,226,60,.08),transparent 60%),radial-gradient(800px 600px at -10% 30%,rgba(98,211,143,.06),transparent 60%),#1a1f16!important;background-attachment:fixed!important;padding-bottom:calc(var(--nb) + env(safe-area-inset-bottom,0px))}
html .top{background:linear-gradient(180deg,rgba(26,31,22,.97),rgba(26,31,22,.85))!important}
html .stripe{height:10px!important;background:linear-gradient(180deg,#f4e23c 0 3px,#c9ced1 3px 7px,#f4e23c 7px 10px)!important;opacity:.95}
html nav{position:fixed!important;top:auto!important;bottom:0!important;left:0;right:0;z-index:40!important;background:#272e22!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border-top:1px solid rgba(243,245,234,.13)!important;border-bottom:0!important;padding-bottom:env(safe-area-inset-bottom,0px)}
html nav .in{display:grid!important;grid-template-columns:none!important;grid-auto-flow:column!important;grid-auto-columns:minmax(0,1fr)!important;gap:2px!important;padding:6px 4px 8px!important;max-width:640px!important;margin:0 auto!important}
html nav button{height:60px!important;min-height:60px!important;border:0!important;background:transparent!important;box-shadow:none!important;color:#a9b19c!important;font-size:12px!important;font-weight:650!important;gap:4px!important;border-radius:12px!important;padding:4px 0!important}
html nav button svg{box-sizing:content-box;width:22px!important;height:22px!important;padding:4px 16px;border-radius:999px;transition:background .3s cubic-bezier(.2,.9,.25,1.25)}
html nav button.on{color:#f3f5ea!important;background:transparent!important}
html nav button.on svg{background:#f4e23c;color:#1d2219}
html .btn.pri,html .btn.fire{background:#f4e23c!important;border-color:#f4e23c!important;color:#1d2219!important;box-shadow:0 6px 22px rgba(244,226,60,.18)!important}
html .btn.pri svg,html .btn.fire svg{color:#1d2219}
html .btn{border-radius:18px!important}
html body.mini nav .in{padding:6px 4px 8px!important;gap:2px!important}
html body.mini nav button{height:60px!important;min-height:60px!important;flex-direction:column!important;gap:4px!important;font-size:12px!important;border-radius:12px!important;padding:4px 0!important}
html body.mini nav button svg{width:22px!important;height:22px!important}
html .tile.fire{background:#f4e23c!important;border-color:#f4e23c!important;color:#1d2219!important;box-shadow:0 8px 26px rgba(244,226,60,.18)!important}
html .tile.fire span,html .tile.fire b,html .tile.fire svg{color:#1d2219!important;opacity:1}
html .mfx-3d .btn{border-radius:18px!important}
html body.mini nav .in{padding:6px 4px 8px!important;gap:2px!important}
html body.mini nav button{height:60px!important;min-height:60px!important;flex-direction:column!important;gap:4px!important;font-size:12px!important;border-radius:12px!important;padding:4px 0!important}
html body.mini nav button svg{width:22px!important;height:22px!important}
html .tile.fire{background:#f4e23c!important;border-color:#f4e23c!important;color:#1d2219!important;box-shadow:0 8px 26px rgba(244,226,60,.18)!important}
html .tile.fire span,html .tile.fire b,html .tile.fire svg{color:#1d2219!important;opacity:1}
`;document.head.appendChild(st)}
