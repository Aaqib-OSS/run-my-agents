// The look of the home, about and not-found pages: paper with a dot grid, thin frame lines, one green accent and
// headlines with a part set in pixels (docs/adr/0001). Light and dark follow the visitor's system. Text is Flisk Sans and
// JetBrains Mono from the shared stylesheet; only Handjet, the pixel face, is served by this site.
// Nothing here hides content that a script has to bring back: `.js` is set by client/home.js itself.
import { SITE } from "./site";

export const STYLE = `
@font-face{font-family:Handjet;src:url(/handjet.woff2) format("woff2");font-weight:100 900;font-display:swap}
:root{color-scheme:light dark;--bg:light-dark(${SITE.themeColor.light},${SITE.themeColor.dark});--alt:light-dark(#f3f4ee,#161815);--card:light-dark(#fff,#1c1f1b);--ink:light-dark(#12130f,#f2f2ea);--ink2:light-dark(#54574d,#b0b3a7);--ink3:light-dark(#66695e,#9a9d91);--line:light-dark(#e1e2d8,#2b2e29);--dot:light-dark(#d6d8cb,#2c302a);--wire:light-dark(#c5c8bb,#41453d);--acc:light-dark(#0b7a3b,#5fe394);--soft:light-dark(#e6f5ea,#163021);--bad:light-dark(#b93a22,#ff8d77);--softbad:light-dark(#fbeae6,#3a1f1a);
--body:"Flisk Sans",system-ui,-apple-system,"Segoe UI",sans-serif;--mono:"JetBrains Mono",ui-monospace,"SF Mono",Menlo,Consolas,monospace;--pixel:Handjet,var(--mono);--ease:cubic-bezier(.2,.8,.2,1);--pad:clamp(20px,5.6vw,72px)}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:84px;-webkit-text-size-adjust:100%}
body{margin:0;background-color:var(--bg);color:var(--ink);font:16px/1.5 var(--body);-webkit-font-smoothing:antialiased;overflow-x:clip}
h1,h2,h3,p,ul,ol,pre,dl,dd{margin:0}ul,ol{padding:0;list-style:none}img{display:block;max-width:100%}a{color:inherit}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:start}
:focus-visible{outline:2px solid var(--acc);outline-offset:3px;border-radius:8px}
[hidden]{display:none!important}

/* header */
header.top{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 84%,transparent);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border-bottom:1px solid var(--line)}
header.top nav{max-width:1232px;margin:auto;padding:0 calc(var(--pad) - 24px);height:64px;display:flex;align-items:center;gap:6px}
header.top a{text-decoration:none;color:var(--ink2);font-size:15px;min-height:44px;display:inline-flex;align-items:center;padding:0 11px;transition:color .2s}
header.top a:hover{color:var(--ink)}
header.top a.brand{color:var(--ink);font-weight:600;font-size:17px;letter-spacing:-.02em;gap:10px;padding-left:0;margin-right:auto;white-space:nowrap}
header.top a.play{color:var(--bg);background:var(--ink);border-radius:9px;min-height:40px;padding:0 15px 0 12px;gap:7px;font-weight:500;margin-left:8px;transition:transform .25s var(--ease)}
header.top a.play:hover{color:var(--bg);transform:translateY(-1px)}header.top a.play svg{width:11px;height:11px}
.lang{position:relative;flex:none}
.lang>summary{list-style:none;display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 12px;border:1px solid var(--line);border-radius:9px;background:var(--card);font-size:14px;white-space:nowrap;cursor:pointer}
.lang>summary::-webkit-details-marker{display:none}
.lang-menu{position:absolute;right:0;top:calc(100% + 6px);min-width:11rem;padding:6px;display:grid;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 24px 40px -24px #0009;z-index:30}
header.top .lang-menu a{justify-content:space-between;border-radius:8px}header.top .lang-menu a:hover{background:var(--alt)}
header.top .lang-menu a[aria-current="true"]{color:var(--acc)}header.top .lang-menu a[aria-current="true"]::after{content:"\\2713"}

/* frame, headlines, buttons */
section{border-bottom:1px solid var(--line);position:relative}section.alt{background:var(--alt)}
.wrap{max-width:1232px;margin:auto;padding:104px calc(var(--pad) - 24px);border-inline:1px solid var(--line);position:relative}
section>.wrap::before,section>.wrap::after{content:"";position:absolute;bottom:-5px;width:9px;height:9px;background:linear-gradient(var(--ink3),var(--ink3)) 50%/1px 100% no-repeat,linear-gradient(var(--ink3),var(--ink3)) 50%/100% 1px no-repeat;z-index:1}
section>.wrap::before{left:-5px}section>.wrap::after{right:-5px}
h1{font-size:clamp(50px,6.6vw,84px);line-height:.98;font-weight:400;letter-spacing:-.05em}h1 .px{display:block;white-space:nowrap}
h2{font-size:clamp(36px,4.5vw,57px);line-height:1.04;font-weight:400;letter-spacing:-.042em}h2 em{display:block;font-style:normal;color:var(--acc)}
h3{font-size:20px;line-height:1.25;font-weight:500;letter-spacing:-.02em}
.px{font-family:var(--pixel);font-weight:520;font-size:1.13em;line-height:.8;letter-spacing:-.02em;color:var(--acc);font-variation-settings:"ELSH" 2,"ELGR" 1}
:lang(zh) :is(h1,h2,h3){letter-spacing:0;line-height:1.16}:lang(zh) h1{font-size:clamp(38px,5vw,64px)}:lang(zh) h1 .px{font-family:var(--body);font-weight:500;font-size:1em;line-height:1.16;letter-spacing:0;white-space:normal}
.head{display:grid;gap:20px;margin-bottom:clamp(34px,4.4vw,56px)}
.lead{font-size:clamp(17px,1.5vw,19px);line-height:1.5;color:var(--ink2);max-width:36em;text-wrap:pretty}
.cap{font:500 12px/1.4 var(--mono);letter-spacing:.09em;text-transform:uppercase;color:var(--ink3)}
.note{font:14px/1.6 var(--mono);color:var(--ink3);max-width:88ch}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px}
.btn,.dlb{display:inline-flex;align-items:center;gap:12px;min-height:52px;padding:10px 24px;border-radius:11px;background:var(--ink);color:var(--bg);font-size:17px;font-weight:500;text-decoration:none;transition:transform .25s var(--ease),box-shadow .25s}
.btn:hover,.dlb:hover{transform:translateY(-2px);box-shadow:0 14px 26px -16px #000b}.dlb b{font-weight:500}
.btn::after,.dlb::after{content:"\\2192";transition:transform .3s var(--ease)}.btn:hover::after{transform:translateX(4px)}.dlb::after{content:"\\2193"}.dlb:hover::after{transform:translateY(3px)}.dlb.copied::after{content:none}
.btn.alt{background:var(--card);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}.btn.alt::after{content:none}
.acts{display:flex;flex-wrap:wrap;gap:10px}
.ava{display:block;flex:none}

/* hero: agents on the right, the hook in the middle, the repo on the left */
.hero .wrap{padding-block:52px 48px;background:radial-gradient(circle,var(--dot) 1.05px,transparent 1.35px) 6px 6px/21.6px 21.6px}
.stage{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);grid-template-rows:auto 1fr auto;min-height:600px;position:relative}
.wires{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.wires path{fill:none;stroke:var(--wire);stroke-width:1.2;transition:stroke .4s,stroke-width .4s}.wires path.on{stroke:var(--c);stroke-width:2}.wires path.bad{stroke:var(--bad);stroke-width:2;stroke-dasharray:5 6}
.wires .dash{stroke-width:2.6;stroke-linecap:round;transition:none}
.pitch{display:grid;gap:24px;justify-items:start;position:relative;z-index:2}.pitch .lead{max-width:29em}
.dl{display:grid;gap:12px}.dl .sub{font:14px/1.6 var(--mono);color:var(--ink3)}
.dl .steps{display:none;padding:18px 20px;max-width:36rem;border-radius:14px;background:var(--card);border:1px solid var(--line);box-shadow:0 24px 40px -30px #0009}
.dl .steps:target,.dl .steps.open{display:block}
.dl .ok{color:var(--acc);font-weight:600;margin-bottom:6px}.dl ol{list-style:decimal;padding-left:20px;line-height:1.75;margin-bottom:12px}
.dl pre{padding:13px 15px;border-radius:10px;background:var(--soft);border:1px solid var(--acc);font:500 14px/1.45 var(--mono);white-space:pre-wrap;overflow-wrap:anywhere;user-select:all}
.dl .small,.dl details{font-size:14px;color:var(--ink2);margin-top:10px}.dl summary{cursor:pointer;color:var(--acc);min-height:32px}.dl details p{margin:4px 0 8px}
.flow{display:grid;grid-template-columns:96px 1fr 250px;align-items:center;align-self:end;margin-right:84px;position:relative}
.node{display:grid;justify-items:center;text-align:center;font-size:15px;line-height:1.3;position:relative;top:24px}.node b{font-weight:500;margin-top:12px;white-space:nowrap}
.ball{width:88px;height:88px;border-radius:50%;background:var(--card);border:1px solid var(--line);display:grid;place-items:center;box-shadow:0 12px 24px -14px #0008;transition:transform .5s var(--ease),border-color .4s}.ball.hit{transform:scale(1.08);border-color:var(--acc)}
.key{justify-self:center;background:light-dark(#fffaf0,#2c2517);border:1px solid light-dark(#dcc692,#66552b);color:light-dark(#805c0d,#ecc46a);border-radius:7px;padding:5px 10px;font:500 12px/1.4 var(--mono);letter-spacing:.09em;text-transform:uppercase;white-space:nowrap;position:relative;z-index:1}
.flow canvas{width:290px;height:270px;margin:-6px -20px;display:block;background:url(/icon.svg) center/46% no-repeat;cursor:pointer}.flow canvas.live{background:none}
.say{font:14px/1.5 var(--mono);color:var(--ink2);min-height:42px;padding-top:4px;z-index:1}
.team{grid-area:1/2/4/3;display:grid;align-content:space-between;gap:4px;position:relative}
.agent{display:grid;grid-template-columns:44px minmax(0,1fr) auto;align-items:center;gap:14px;width:100%;min-height:66px;text-align:start}
.agent .ava{transition:transform .45s var(--ease)}.agent:hover .ava,.agent.now .ava{transform:scale(1.14) rotate(-5deg)}
.agent b{display:block;font-weight:400;font-size:22px;line-height:1.2;letter-spacing:-.025em}.agent small{display:block;font-size:14px;color:var(--ink3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.st{font:500 14px/1.3 var(--mono);color:var(--ink3);border:1px solid var(--line);background:var(--card);border-radius:8px;padding:5px 10px;white-space:nowrap;transition:background .3s,color .3s,border-color .3s}
.st.ok{color:var(--acc);background:var(--soft);border-color:var(--acc)}.st.bad{color:var(--bad);background:var(--softbad);border-color:var(--bad)}.st.info{color:var(--ink);border-color:var(--ink3)}
.ava circle[fill="#0b0b10"],.ava rect[fill="#0b0b10"],.ava ellipse[fill="#0b0b10"]{transform-box:fill-box;transform-origin:center;animation:blink 5s infinite}@keyframes blink{0%,94%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}

/* the board */
.mac{border-radius:18px;overflow:hidden;background:#0b0b10;border:1px solid light-dark(#cfd1c6,#33362f);box-shadow:0 50px 80px -56px #000c}
.mbar{display:flex;align-items:center;gap:7px;padding:11px 15px;background:#16161d}.mbar i{width:11px;height:11px;border-radius:50%;background:#ff5f57}.mbar i:nth-child(2){background:#febc2e}.mbar i:nth-child(3){background:#28c840}.mbar span{flex:1;text-align:center;margin-right:50px;font-size:14px;color:#b0b0ba}
.live{display:block;width:100%;height:min(78vh,720px);border:0;background:#06060a}.mac+.note{margin-top:18px}
.dir{margin-top:64px}.dir>div{display:grid;grid-template-columns:270px minmax(0,1fr);gap:24px;padding:26px 0;border-top:1px solid var(--line)}.dir>div:last-child{border-bottom:1px solid var(--line)}
.dir h3{font-size:25px;letter-spacing:-.03em;display:flex;align-items:center;gap:11px}.dir h3+.cap{margin-top:8px}
.led{width:17px;height:17px;border-radius:5px;background:color-mix(in srgb,var(--c) 26%,transparent);display:grid;place-items:center;flex:none}.led::after{content:"";width:9px;height:9px;border-radius:3px;background:var(--c)}
.dir ul{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 28px}.dir b{display:block;font-weight:500;font-size:17px;letter-spacing:-.012em}.dir li span{font:14px/1.45 var(--mono);color:var(--ink3)}
.js .dir li,.js .paper .r{opacity:0;transform:translateY(8px);transition:opacity .5s,transform .5s var(--ease);transition-delay:calc(var(--i)*70ms)}.js .seen li,.js .seen .paper .r{opacity:1;transform:none}

/* two panels */
.duo{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--line);border-radius:24px;overflow:hidden;position:relative;background:radial-gradient(circle,var(--dot) 1.05px,transparent 1.35px) 0 0/18px 18px var(--alt)}
.duo>div{padding:30px 32px 72px}.duo>div+span+div{border-left:1px solid var(--line);background:radial-gradient(60% 55% at 60% 65%,color-mix(in srgb,var(--acc) 20%,transparent),transparent)}.duo h3{margin-bottom:64px}
.duo ul{max-width:520px;margin:auto;padding:4px 18px;box-shadow:0 24px 40px -30px #0009}.duo li{display:flex;align-items:center;justify-content:space-between;gap:13px;min-height:62px;border-bottom:1px solid var(--line)}.duo li:last-child{border:0;color:var(--bad)}
.duo li span:last-child{font:14px var(--mono);color:var(--ink3);white-space:nowrap}.duo li:last-child span:last-child{color:inherit}
.duo li:last-child span:first-child{background:linear-gradient(currentColor,currentColor) 0 54%/100% 1.5px no-repeat;transition:background-size .8s var(--ease) .5s}.js .duo:not(.seen) li:last-child span:first-child{background-size:0 1.5px}
.arrow{position:absolute;left:50%;top:54%;translate:-50% -50%;width:44px;height:44px;border-radius:50%;background:var(--card);border:1px solid var(--line);display:grid;place-items:center;z-index:1}
.paper{background:light-dark(#fff,#24271f);max-width:460px;margin:auto;padding:26px 26px 44px;font:15px/1.5 var(--mono);transform:rotate(-1.6deg);--z:10px;clip-path:polygon(0 0,100% 0,100% calc(100% - var(--z)),95% 100%,90% calc(100% - var(--z)),85% 100%,80% calc(100% - var(--z)),75% 100%,70% calc(100% - var(--z)),65% 100%,60% calc(100% - var(--z)),55% 100%,50% calc(100% - var(--z)),45% 100%,40% calc(100% - var(--z)),35% 100%,30% calc(100% - var(--z)),25% 100%,20% calc(100% - var(--z)),15% 100%,10% calc(100% - var(--z)),5% 100%,0 calc(100% - var(--z)));transition:transform .6s var(--ease)}.paper:hover{transform:none}
.paper .cap{margin-bottom:12px}.paper .r{display:flex;justify-content:space-between;gap:12px;padding:7px 0}.paper .r span:first-child{color:var(--ink3)}
.sum{border-top:1.5px dashed var(--line);margin-top:12px;padding-top:16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:8px}.sum b{font:500 40px/.85 var(--pixel);color:var(--acc)}:lang(zh) .sum b{font:600 26px/1.1 var(--body)}
.fee{display:grid;justify-items:center;text-align:center;padding-top:84px}.fee p.big{font:480 clamp(44px,4.6vw,58px)/1 var(--pixel);color:var(--acc);margin-bottom:26px}.fee .big span{color:var(--ink)}:lang(zh) .fee p.big{font:500 40px/1.2 var(--body)}
.term{border:1px solid light-dark(#121411,#33362f);background:#121411;color:#ededea;border-radius:15px;padding:21px 26px;font:16px/1.6 var(--mono);max-width:760px;text-align:left;box-shadow:0 34px 50px -34px #000a}.term i{font-style:normal;color:#5fe394}
.term u{display:inline-block;width:9px;height:18px;background:#5fe394;vertical-align:-3px;margin-left:6px;animation:cur 1.1s steps(2) infinite}@keyframes cur{50%{opacity:0}}.fee .note{margin-top:18px}

/* cases */
.cases{display:grid;grid-template-columns:320px minmax(0,1fr);border:1px solid var(--line);border-radius:24px;overflow:hidden;background:var(--card);box-shadow:0 40px 70px -56px #000a}
.jobs{background:var(--bg);border-right:1px solid var(--line);padding:26px 12px;display:grid;gap:4px;align-content:start}.jobs>.cap{padding:0 16px 10px}
.jobs a{display:block;padding:11px 16px;border-radius:12px;border:1px solid transparent;position:relative;text-decoration:none;transition:background .3s}.jobs a:hover{background:var(--alt)}.jobs b{display:block;font-weight:500;letter-spacing:-.01em}.jobs small{font:14px/1.5 var(--mono);color:var(--ink3)}
.jobs a[aria-current=true]{background:var(--card);border-color:var(--line);box-shadow:0 10px 18px -16px #000a}.jobs a[aria-current=true]::before{content:"";position:absolute;left:-1px;top:14px;bottom:14px;width:2.5px;background:var(--acc);border-radius:2px}
.case+.case{border-top:1px solid var(--line)}.thead{padding:28px 32px 22px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:10px 20px}.thead h3{font-size:27px;letter-spacing:-.03em}
.keys{display:flex;gap:16px;font:14px var(--mono);color:var(--ink2)}.k{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:7px;background:var(--acc)}.k.bad{background:var(--bad)}
.mr{display:grid;grid-template-columns:26px 36px minmax(0,1.5fr) minmax(0,1fr) 128px;gap:14px;align-items:center;padding:0 32px;min-height:66px;border-top:1px solid var(--line);transition:background .4s}
.mr>span:first-child{font:14px var(--mono);color:var(--ink3)}.mr b{display:block;font-weight:500}.mr small{font:14px/1.4 var(--mono);color:var(--ink3)}.mr .res{font:500 14px/1.3 var(--mono);text-align:right}
.mr.ok{background:var(--soft)}.mr.ok .res{color:var(--acc)}.mr.bad{background:var(--softbad)}.mr.bad .res{color:var(--bad)}.mr.wait{background:none}.mr.wait .res{visibility:hidden}.mr.wait .ava{opacity:.45}
.ticks{height:15px;position:relative;background:repeating-linear-gradient(90deg,light-dark(#dfe1d7,#33372f) 0 5px,transparent 5px 7px)}.ticks i{position:absolute;inset:0;background:repeating-linear-gradient(90deg,var(--t,var(--acc)) 0 5px,transparent 5px 7px);transition:clip-path .7s linear}
.mr.bad .ticks i{--t:var(--bad);clip-path:inset(0 62% 0 0)}.mr.info .ticks i{--t:var(--ink3)}.mr.wait .ticks i{clip-path:inset(0 100% 0 0);transition:none}
.case>.note{padding:22px 32px 28px;border-top:1px solid var(--line)}

/* kitchen */
.kit{border:1px solid var(--line);border-radius:24px;overflow:hidden;background:var(--card)}.kit img{width:100%;height:auto;aspect-ratio:2.2;object-fit:cover;object-position:50% 12%}
.kit ol{display:grid;grid-template-columns:repeat(5,1fr);border-top:1px solid var(--line)}.kit li{padding:24px 22px 28px;position:relative}.kit li+li{border-left:1px solid var(--line)}.kit li b{display:block;font:500 32px/1 var(--pixel);color:var(--acc);margin-bottom:8px}:lang(zh) .kit li b{font:500 22px/1.2 var(--body)}
.kit li+li::before{content:"\\2192";position:absolute;left:-13px;top:24px;width:25px;height:25px;border-radius:50%;display:grid;place-items:center;background:var(--card);border:1px solid var(--line);font-size:13px}.kit li span{color:var(--ink2);font-size:15px}.kit+.acts{margin-top:26px}

/* three lists and the commands */
.trio{border:1px solid var(--line);border-radius:24px;overflow:hidden;background:var(--card)}.three{display:grid;grid-template-columns:repeat(3,1fr)}.three>div{padding:32px 26px 36px}.three>div+div{border-left:1px solid var(--line)}.three h3{margin-bottom:18px}
.three .card{background:var(--bg);padding:2px 16px}.three li{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:50px;padding:6px 0;border-bottom:1px solid var(--line);font-size:15px;line-height:1.35}.three li:last-child{border:0}.three li>span:last-child{font:14px/1.35 var(--mono);color:var(--acc);text-align:right;flex:none;max-width:52%}.three li code{font:14px/1.35 var(--mono);overflow-wrap:anywhere}
.trio>.note{padding:18px 26px;max-width:none;border-top:1px solid var(--line)}
.dark{background:#0f110e;color:#ececea}.dark .tabs{display:flex;gap:4px;padding:14px 20px 0;overflow-x:auto;scrollbar-width:none}.dark .tabs button{flex:none;min-height:44px;padding:8px 15px;border-radius:10px;font-size:15px;color:#aeb1a7;white-space:nowrap}.dark .tabs button[aria-pressed=true]{background:#272b25;color:#fff}
.cmd{display:flex;align-items:start;gap:16px;padding:20px 32px 32px}.cmd pre{flex:1;font:15px/1.8 var(--mono);white-space:pre-wrap;overflow-wrap:anywhere}.cmd pre span{color:#5fe394;user-select:none}.cmd:not([hidden])+.cmd{border-top:1px solid #272b25}
.cp{display:none;min-height:44px;padding:8px 16px;border-radius:9px;background:#272b25;color:#fff;font-size:15px;white-space:nowrap}.js .cp{display:inline-block}
.missing{display:grid;grid-template-columns:repeat(3,1fr);background:var(--card);border:1px solid var(--line);border-radius:20px}.missing li{padding:28px}.missing li+li{border-left:1px solid var(--line)}.missing p{color:var(--ink2);margin-top:8px}code{font-family:var(--mono);font-size:.92em}

/* the dark end, then the shared Flisk footer that footer.js adds */
.end{background:#0c0d0b;color:#f2f2ea;--line:#262925;--ink:#f2f2ea;--bg:#0c0d0b;--card:#181a17;--ink2:#b0b3a7;--ink3:#9a9d91;--acc:#5fe394}
.end .big{display:flex;justify-content:space-between;align-items:center;gap:30px}.end h2{font-size:clamp(48px,7.2vw,92px);line-height:.98;letter-spacing:-.05em;margin-bottom:40px}:lang(zh) .end h2{letter-spacing:0;font-size:clamp(38px,5vw,64px)}
.faces{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;flex:none}.faces .ava{animation:bob 3.4s ease-in-out infinite}.faces .ava:nth-child(2n){animation-delay:-1.1s}.faces .ava:nth-child(3n){animation-delay:-2.2s}@keyframes bob{50%{translate:0 -7px}}
.fine{font-size:14px;line-height:1.6;color:var(--ink3);max-width:80ch}.end .fine{margin-top:64px}
flisk-footer{display:flow-root;margin-top:-3rem}

/* about and not found */
.prose .wrap{padding-block:72px 96px}.prose h1{font-size:clamp(40px,5vw,64px);margin-bottom:20px}.prose h2{font-size:clamp(28px,3vw,38px);margin:64px 0 8px}.prose .dark{border:1px solid var(--line);border-radius:15px;margin-top:28px}.prose .cmd{padding:18px 24px}
.prose dl{border-top:1px solid var(--line);margin-top:24px}.prose dt{font-size:20px;letter-spacing:-.02em;padding-top:24px}.prose dd{color:var(--ink2);max-width:46em;padding:8px 0 24px;border-bottom:1px solid var(--line);overflow-wrap:anywhere}.prose .fine{margin-top:64px}

@media (max-width:1250px){section>.wrap::before,section>.wrap::after{content:none}}
@media (max-width:1000px){.wrap,header.top nav{padding-inline:var(--pad)}header.top a.sec{display:none}
.stage{grid-template-columns:minmax(0,1fr);grid-template-rows:none;row-gap:28px;min-height:0}.flow{margin-right:0}.team{grid-area:auto;padding-left:20px;order:3}.say{order:1}.flow{order:2}
.dir>div{grid-template-columns:1fr;gap:18px}.cases{grid-template-columns:minmax(0,1fr)}.jobs{border-right:0;border-bottom:1px solid var(--line);padding:16px 14px;display:flex;overflow-x:auto;scrollbar-width:none}.jobs>.cap,.jobs small{display:none}.jobs a{flex:none;min-height:44px}.jobs a[aria-current=true]::before{content:none}
.three,.missing{grid-template-columns:minmax(0,1fr)}.three>div+div,.missing li+li{border-left:0;border-top:1px solid var(--line)}.kit ol{grid-template-columns:minmax(0,1fr)}.kit li{display:flex;align-items:center;gap:16px;padding:14px 22px}.kit li b{margin:0;min-width:104px}.kit li+li{border-left:0;border-top:1px solid var(--line)}.kit li+li::before{content:none}}
@media (max-width:640px){.wrap{padding-block:68px;border:0}.hero .wrap{padding-block:34px 40px}h1{font-size:clamp(40px,12.6vw,60px)}header.top nav{gap:0}header.top a{padding:0 8px}header.top a.brand span{display:none}
.dl .acts>*{flex:1 1 auto;justify-content:center}.flow{grid-template-columns:88px 1fr 176px}.flow canvas{width:200px;height:200px;margin:0 -12px}.key{font-size:0;padding:8px}.agent{gap:12px;min-height:60px}.agent b{font-size:19px}
.live{height:640px}.dir ul{grid-template-columns:1fr}.duo{grid-template-columns:minmax(0,1fr)}.duo>div{padding:24px 18px 46px}.duo h3{margin-bottom:28px}.duo>div+span+div{border-left:0;border-top:1px solid var(--line)}.duo ul{padding:4px 14px}.duo li{line-height:1.35}.arrow{top:auto;bottom:calc(50% - 22px);display:none}.paper{padding-inline:18px;font-size:14px}.term{font-size:15px;padding:18px 20px}
.thead{padding:22px 18px}.mr{grid-template-columns:36px minmax(0,1fr) auto;gap:8px 12px;padding:12px 18px}.mr>span:first-child{display:none}.mr .res{max-width:104px}.mr .ticks{grid-column:1/-1;height:10px;order:1}.case>.note{padding:18px}
.kit img{aspect-ratio:1.5}.three>div{padding:26px 18px}.trio>.note{padding-inline:18px}.cmd{padding:18px 20px 26px;flex-wrap:wrap}.cmd pre{flex:1 1 100%;font-size:14px}.dark .tabs{padding-inline:12px}.end .big{display:grid}.faces{grid-template-columns:repeat(6,1fr);gap:10px;order:-1}.faces .ava{width:42px;height:42px}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}html{scroll-behavior:auto}}
`;
