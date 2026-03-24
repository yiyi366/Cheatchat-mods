// ==UserScript==
// @name        Retro Terminal
// @version     1.0
// @description Full green CRT terminal aesthetic
// ==UserScript==

CheatChat.injectCSS(`
  body { background: #000800 !important; color: #00ff41 !important; }
  body::after {
    content: ''; position: fixed; inset: 0; pointer-events: none; z-index: 9999;
    background: repeating-linear-gradient(0deg, rgba(0,0,0,0.08) 0px, rgba(0,0,0,0.08) 1px, transparent 1px, transparent 3px);
  }
  @keyframes crtFlicker { 0%,97%,100%{opacity:1} 98%{opacity:0.91} 99%{opacity:0.97} }
  #app, #homeScreen, #authScreen { animation: crtFlicker 9s infinite; position: relative; z-index: 1; }
  .sidebar, .main, #app, #homeScreen .home-main, .home-sb, .srv-strip { background: #000800 !important; }
  .auth-card, .modal, .sh, .sb-footer, .view-hdr, .input-wrap, .vcbar, .status-bar { background: #000e00 !important; border-color: #004d10 !important; }
  .auth-wrap { background: #000800 !important; }
  .home-logo, .auth-logo, .sh-name, .me-name, .tmsg-name, .ch { color: #00ff41 !important; }
  .home-logo span, .auth-logo span { color: #00ff41 !important; text-shadow: 0 0 10px #00ff41 !important; }
  @keyframes termGlow { 0%,100%{text-shadow:0 0 6px #00ff41} 50%{text-shadow:0 0 16px #00ff41} }
  .home-logo, .auth-logo { animation: termGlow 3s ease-in-out infinite !important; }
  .tmsg-text { color: #00cc33 !important; }
  .tmsg-time { color: #005514 !important; }
  .ch.active { color: #00ff41 !important; background: #001a00 !important; }
  .ch:hover { color: #00ff41 !important; background: #000f00 !important; }
  .ch-icon { color: #004d10 !important; }
  .ch.active .ch-icon { color: #00ff41 !important; }
  .sec { color: #004d10 !important; }
  .tinput, .fi, .mi { background: #000e00 !important; border-color: #004d10 !important; color: #00ff41 !important; }
  .tinput:focus, .fi:focus, .mi:focus { border-color: #00ff41 !important; box-shadow: 0 0 0 3px rgba(0,255,65,0.12) !important; }
  .tinput::placeholder, .fi::placeholder, .mi::placeholder { color: #003a0c !important; }
  .tsend, .abtn, .m-ok, .hbtn.prim, .join-vc-btn { background: #003a0c !important; border: 1px solid #00ff41 !important; color: #00ff41 !important; box-shadow: 0 0 10px rgba(0,255,65,0.2) !important; }
  .tsend:hover, .abtn:hover, .m-ok:hover, .hbtn.prim:hover { background: #004d10 !important; box-shadow: 0 0 18px rgba(0,255,65,0.45) !important; }
  .hbtn, .aghost, .m-cancel { background: none !important; border-color: #004d10 !important; color: #009922 !important; }
  .hbtn:hover, .aghost:hover, .m-cancel:hover { border-color: #00ff41 !important; color: #00ff41 !important; background: #000f00 !important; }
  .spill { border-radius: 4px !important; border-color: #004d10 !important; }
  .spill.active, .spill:hover { border-color: #00ff41 !important; box-shadow: 0 0 10px rgba(0,255,65,0.3) !important; }
  .spill.add { color: #00ff41 !important; }
  .tmsg:hover { background: #000f00 !important; }
  .sysmsg { color: #004d10 !important; }
  .mention { background: rgba(0,255,65,0.12) !important; color: #00ff41 !important; }
  .ubar { background: #000e00 !important; border-color: #004d10 !important; }
  .ubar-n { color: #00cc33 !important; }
  .srow { background: #000e00 !important; border-color: #003a0c !important; }
  .srow:hover { border-color: #00ff41 !important; background: #000f00 !important; }
  .toast { background: #000e00 !important; border-color: #00ff41 !important; color: #00ff41 !important; }
  ::-webkit-scrollbar-thumb { background: #004d10 !important; }
  .ch-badge { background: #00ff41 !important; color: #000800 !important; }
  .online-pulse { background: #00ff41 !important; }
  .online-name { color: #009922 !important; }
  .online-name.is-me { color: #00ff41 !important; }
  .rb-owner, .rb-admin, .rb-op, .rb-member { background: #000e00 !important; color: #00cc33 !important; border-color: #004d10 !important; }
`);
CheatChat.toast('RETRO TERMINAL ONLINE');
