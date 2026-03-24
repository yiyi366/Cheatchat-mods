// ==UserScript==
// @name        Bubble Messages
// @version     1.0
// @description iMessage-style speech bubbles for chat messages
// ==UserScript==

CheatChat.injectCSS(`
  .tmsg { align-items: flex-start !important; }
  .tmsg-body {
    background: #1a1630;
    border: 1px solid #2a2245;
    border-radius: 4px 14px 14px 14px;
    padding: 7px 12px;
    max-width: 78%;
    display: inline-block;
  }
  .tmsg-text { color: #d8d0f8 !important; }
  .tmsg:hover { background: transparent !important; }
  .tmsg:hover .tmsg-body { background: #1f1a38; border-color: #3a3060; }
  @keyframes bubblePop {
    0% { transform: scale(0.85); opacity: 0; }
    65% { transform: scale(1.04); }
    100% { transform: scale(1); opacity: 1; }
  }
  .tmsg-body { animation: bubblePop 0.2s cubic-bezier(.22,.68,0,1.2) both; }
`);
CheatChat.toast('Bubble Messages on');
