import{g as ie,E as se,n as le,s as ue,b as m,d as R,o as b,_ as v,j as n,V as s,p as ce,H as de,f as pe,q as A,i as X,k as fe,S as me,v as he,w as ve,e as be,x as ge,X as xe,y as ye,z as we,A as Ee,B as C,D as h,F as Ce,G as Y,J as G,r as B,K as je,M as Fe,N as Se,O as Ne,P as ke,Q as Be,U as q,W as L}from"./vendors.f06fa1de.js";import{c as j,P as Te,B as E,C as _e,a as Ae,b as Pe,d as He,t as I,T as De}from"./common.6bac72ca.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))t(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const u of i.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&t(u)}).observe(document,{childList:!0,subtree:!0});function r(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function t(o){if(o.ep)return;o.ep=!0;const i=r(o);fetch(o.href,i)}})();var Oe=`
/* H5 端隐藏 TabBar 空图标（只隐藏没有 src 的图标） */
.weui-tabbar__icon:not([src]),
.weui-tabbar__icon[src=''] {
  display: none !important;
}

.weui-tabbar__item:has(.weui-tabbar__icon:not([src])) .weui-tabbar__label,
.weui-tabbar__item:has(.weui-tabbar__icon[src='']) .weui-tabbar__label {
  margin-top: 0 !important;
}

/* Vite 错误覆盖层无法选择文本的问题 */
vite-error-overlay {
  /* stylelint-disable-next-line property-no-vendor-prefix */
  -webkit-user-select: text !important;
}

vite-error-overlay::part(window) {
  max-width: 90vw;
  padding: 10px;
}

.taro_page {
  overflow: auto;
}

::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.3);
}

/* H5 导航栏页面自动添加顶部间距 */
body.h5-navbar-visible .taro_page {
  padding-top: 44px;
}

body.h5-navbar-visible .toaster[data-position^="top"] {
  top: 44px !important;
}

/* Sheet 组件在 H5 导航栏下的位置修正 */
body.h5-navbar-visible .sheet-content:not([data-side="bottom"]) {
    top: 44px !important;
}

/*
 * H5 端 rem 适配：与小程序 rpx 缩放一致
 * 375px 屏幕：1rem = 16px，小程序 32rpx = 16px
 */
html {
    font-size: 4vw !important;
}

/* H5 端组件默认样式修复 */
taro-view-core {
    display: block;
}

taro-text-core {
    display: inline;
}

taro-input-core {
    display: block;
    width: 100%;
}

taro-input-core input {
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
}

taro-input-core.taro-otp-hidden-input input {
    color: transparent;
    caret-color: transparent;
    -webkit-text-fill-color: transparent;
}

/* 全局按钮样式重置 */
taro-button-core,
button {
    margin: 0 !important;
    padding: 0 !important;
    line-height: inherit;
    display: flex;
    align-items: center;
    justify-content: center;
}

taro-button-core::after,
button::after {
    border: none;
}

taro-textarea-core > textarea,
.taro-textarea,
textarea.taro-textarea {
    resize: none !important;
}
`,ze=`
/* PC 宽屏适配 - 基础布局 */
@media (min-width: 769px) {
  html {
    font-size: 15px !important;
  }

  body {
    background-color: #f3f4f6 !important;
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
    min-height: 100vh !important;
  }
}
`,Re=`
/* PC 宽屏适配 - 手机框样式（有 TabBar 页面） */
@media (min-width: 769px) {
  .taro-tabbar__container {
    width: 375px !important;
    max-width: 375px !important;
    height: calc(100vh - 40px) !important;
    max-height: 900px !important;
    background-color: #fff !important;
    transform: translateX(0) !important;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1) !important;
    border-radius: 20px !important;
    overflow: hidden !important;
    position: relative !important;
  }

  .taro-tabbar__panel {
    height: 100% !important;
    overflow: auto !important;
  }
}

/* PC 宽屏适配 - Toast 定位到手机框范围内 */
@media (min-width: 769px) {
  body .toaster {
    left: 50% !important;
    right: auto !important;
    width: 375px !important;
    max-width: 375px !important;
    transform: translateX(-50%) !important;
    box-sizing: border-box !important;
  }
}

/* PC 宽屏适配 - 手机框样式（无 TabBar 页面，通过 JS 添加 no-tabbar 类） */
@media (min-width: 769px) {
  body.no-tabbar #app {
    width: 375px !important;
    max-width: 375px !important;
    height: calc(100vh - 40px) !important;
    max-height: 900px !important;
    background-color: #fff !important;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1) !important;
    border-radius: 20px !important;
    overflow: hidden !important;
    position: relative !important;
    transform: translateX(0) !important;
  }

  body.no-tabbar #app .taro_router {
    height: 100% !important;
    overflow: auto !important;
  }
}
`;function Le(){var a=document.createElement("style");a.innerHTML=Oe+ze+Re,document.head.appendChild(a)}function Ie(){var a=function(){var t=!!document.querySelector(".taro-tabbar__container");document.body.classList.toggle("no-tabbar",!t)};a();var e=new MutationObserver(a);e.observe(document.body,{childList:!0,subtree:!0})}function Me(){Le(),Ie()}function Ue(){var a=ie();if(a===se.WEAPP)try{var e=le(),r=e.miniProgram.envVersion;console.log("[Debug] envVersion:",r),r!=="release"&&ue({enableDebug:!0})}catch(t){console.error("[Debug] 开启调试模式失败:",t)}}var Ve={visible:!1,title:"",bgColor:"#ffffff",textStyle:"black",navStyle:"default",transparent:"none",leftIcon:"none"},We=function(){var e,r=A();return(r==null||(e=r.config)===null||e===void 0?void 0:e.window)||{}},$e=function(){var e,r,t=(e=A())===null||e===void 0||(e=e.config)===null||e===void 0?void 0:e.tabBar;return new Set((t==null||(r=t.list)===null||r===void 0?void 0:r.map(function(o){return o.pagePath}))||[])},M=function(){var e,r=A();return(r==null||(e=r.config)===null||e===void 0||(e=e.pages)===null||e===void 0?void 0:e[0])||"pages/index/index"},F=function(e){return e.replace(/^\//,"")},Xe=function(e,r,t,o){if(!e)return"none";var i=F(e),u=F(o),f=i===u,l=r.has(i)||r.has("/".concat(i)),d=t>1;return l||f?"none":d?"back":"home"},Ye=function(){var e=m.useState(Ve),r=R(e,2),t=r[0],o=r[1],i=m.useState(0),u=R(i,2),f=u[0],l=u[1],d=m.useCallback(function(){var c=b.getCurrentPages();if(c.length===0){o(function(oe){return v(v({},oe),{},{visible:!1})});return}var p=c[c.length-1],D=(p==null?void 0:p.route)||"";if(D){var g=(p==null?void 0:p.config)||{},x=We(),y=$e(),ne=M(),w=F(D),O=F(ne),te=w===O,ae=y.has(w)||y.has("/".concat(w)),z=y.size<=1&&c.length<=1&&(te||ae);o({visible:!z,title:document.title||g.navigationBarTitleText||x.navigationBarTitleText||"",bgColor:g.navigationBarBackgroundColor||x.navigationBarBackgroundColor||"#ffffff",textStyle:g.navigationBarTextStyle||x.navigationBarTextStyle||"black",navStyle:g.navigationStyle||x.navigationStyle||"default",transparent:g.transparentTitle||x.transparentTitle||"none",leftIcon:z?"none":Xe(w,y,c.length,O)})}},[]);b.useDidShow(function(){d()}),b.usePageScroll(function(c){var p=c.scrollTop;t.transparent==="auto"&&l(Math.min(p/100,1))}),m.useEffect(function(){var c=null,p=new MutationObserver(function(){c&&clearTimeout(c),c=setTimeout(function(){d()},50)});return p.observe(document.head,{subtree:!0,childList:!0,characterData:!0}),d(),function(){p.disconnect(),c&&clearTimeout(c)}},[d]);var k=t.visible&&t.navStyle!=="custom";if(m.useEffect(function(){k?document.body.classList.add("h5-navbar-visible"):document.body.classList.remove("h5-navbar-visible")},[k]),!k)return n.jsx(n.Fragment,{});var H=t.textStyle==="white"?"#fff":"#333",Q=t.textStyle==="white"?"text-white":"text-gray-800",Z=function(){return t.transparent==="always"?{backgroundColor:"transparent"}:t.transparent==="auto"?{backgroundColor:t.bgColor,opacity:f}:{backgroundColor:t.bgColor}},ee=function(){return b.navigateBack()},re=function(){var p=M();b.reLaunch({url:"/".concat(p)})};return n.jsxs(n.Fragment,{children:[n.jsxs(s,{className:"fixed top-0 left-0 right-0 h-11 flex items-center justify-center z-1000",style:Z(),children:[t.leftIcon==="back"&&n.jsx(s,{className:"absolute left-2 top-1/2 -translate-y-1/2 p-1 flex items-center justify-center",onClick:ee,children:n.jsx(ce,{size:24,color:H})}),t.leftIcon==="home"&&n.jsx(s,{className:"absolute left-2 top-1/2 -translate-y-1/2 p-1 flex items-center justify-center",onClick:re,children:n.jsx(de,{size:22,color:H})}),n.jsx(pe,{className:"text-base font-medium max-w-3/5 truncate ".concat(Q),children:t.title})]}),n.jsx(s,{className:"h-11 shrink-0"})]})},Ge=function(e){var r=e.children;return n.jsxs(n.Fragment,{children:[n.jsx(Ye,{}),r]})},qe=["className","variant"],Je=fe("inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",{variants:{variant:{default:"border-transparent bg-primary text-primary-foreground hover:bg-primary hover:bg-opacity-80",secondary:"border-transparent bg-secondary text-secondary-foreground hover:bg-secondary hover:bg-opacity-80",destructive:"border-transparent bg-destructive text-destructive-foreground hover:bg-destructive hover:bg-opacity-80",outline:"text-foreground"}},defaultVariants:{variant:"default"}});function T(a){var e=a.className,r=a.variant,t=X(a,qe);return n.jsx(s,v({className:j(Je({variant:r}),e)},t))}var Ke=["className","children","orientation"],J=m.forwardRef(function(a,e){var r=a.className,t=a.children,o=a.orientation,i=o===void 0?"vertical":o,u=X(a,Ke),f=i==="horizontal"||i==="both",l=i==="vertical"||i==="both";return n.jsx(me,v(v({ref:e,className:j("relative",r),scrollY:l,scrollX:f,style:{overflowX:f?"auto":"hidden",overflowY:l?"auto":"hidden"}},u),{},{children:t}))});J.displayName="ScrollArea";var Qe={error:null,report:"",source:"",visible:!1,open:!1,timestamp:""},U="hsl(360, 100%, 45%)",V=!1,S=Qe,_=new Set,Ze=function(){_.forEach(function(e){return e()})},er=function(e){return _.add(e),function(){return _.delete(e)}},W=function(){return S},K=function(e){S=e,Ze()},rr=function(){var a=C(h().m(function e(r){var t,o,i,u,f;return h().w(function(l){for(;;)switch(l.p=l.n){case 0:if(typeof window!="undefined"){l.n=1;break}return l.a(2,!1);case 1:if(l.p=1,!((t=navigator.clipboard)!==null&&t!==void 0&&t.writeText)){l.n=3;break}return l.n=2,navigator.clipboard.writeText(r);case 2:return l.a(2,!0);case 3:l.n=5;break;case 4:l.p=4,u=l.v,console.warn("[H5ErrorBoundary] Clipboard API copy failed:",u);case 5:return l.p=5,o=document.createElement("textarea"),o.value=r,o.setAttribute("readonly","true"),o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select(),i=document.execCommand("copy"),document.body.removeChild(o),l.a(2,i);case 6:return l.p=6,f=l.v,console.warn("[H5ErrorBoundary] Fallback copy failed:",f),l.a(2,!1)}},e,null,[[5,6],[1,4]])}));return function(r){return a.apply(this,arguments)}}(),nr=function(e){if(e instanceof Error)return e;if(typeof e=="string")return new Error(e);try{return new Error(JSON.stringify(e))}catch(r){return new Error(String(e))}},tr=function(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=["[H5 Runtime Error]","Time: ".concat(new Date().toISOString()),r.source?"Source: ".concat(r.source):"","Name: ".concat(e.name),"Message: ".concat(e.message),e.stack?`Stack:
`.concat(e.stack):"",r.componentStack?`Component Stack:
`.concat(r.componentStack):"",typeof navigator!="undefined"?"User Agent: ".concat(navigator.userAgent):""].filter(Boolean);return t.join(`

`)},$=function(e){S.visible&&K(v(v({},S),{},{open:e}))},P=function(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(typeof window!="undefined"){var t=nr(e),o=tr(t,r),i=new Date().toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit"});K({error:t,report:o,source:r.source||"runtime",timestamp:i,visible:!0,open:!1}),console.error("[H5ErrorOverlay] Showing error overlay:",t,r)}},ar=function(e){var r=e.error||new Error(e.message||"Unknown H5 runtime error");P(r,{source:"window.error"})},or=function(e){P(e.reason,{source:"window.unhandledrejection"})},ir=function(){typeof window=="undefined"||V||(V=!0,window.addEventListener("error",ar),window.addEventListener("unhandledrejection",or))},sr=function(){var e,r,t=m.useSyncExternalStore(er,W,W);if(!t.visible)return null;var o=((e=t.error)===null||e===void 0?void 0:e.name)||"Error";return n.jsx(Te,{children:n.jsxs(s,{className:"pointer-events-none fixed inset-0 z-[2147483646]",children:[n.jsx(s,{className:"pointer-events-auto fixed bottom-5 left-5",children:n.jsx(E,{variant:"outline",size:"icon",className:j("h-11 w-11 rounded-full shadow-md transition-transform"),style:{backgroundColor:"hsl(359, 100%, 97%)",borderColor:"hsl(359, 100%, 94%)",color:U},onClick:function(){return $(!t.open)},children:n.jsx(be,{size:22,color:U})})}),t.open&&n.jsx(s,{className:"pointer-events-none fixed inset-0 bg-white bg-opacity-15 supports-[backdrop-filter]:backdrop-blur-md",children:n.jsx(s,{className:"absolute inset-0 flex items-center justify-center px-4 py-4",children:n.jsx(s,{className:"w-full max-w-md",style:{width:"min(calc(100vw - 32px), var(--h5-phone-width, 390px))",height:"min(calc(100vh - 32px), 900px)"},children:n.jsx(_e,{className:j("pointer-events-auto h-full rounded-2xl border border-border bg-background text-foreground shadow-2xl"),children:n.jsxs(s,{className:"relative flex h-full flex-col",children:[n.jsxs(Ae,{className:"gap-2 p-4 pb-2",children:[n.jsxs(s,{className:"flex items-start justify-between gap-3",children:[n.jsxs(s,{className:"flex flex-wrap items-center gap-2",children:[n.jsx(T,{variant:"destructive",className:"border-none bg-red-500 px-3 py-1 text-xs font-medium text-white",children:"Runtime Error"}),n.jsx(T,{variant:"outline",className:"px-3 py-1 text-xs",children:t.source})]}),n.jsxs(s,{className:"flex shrink-0 items-center gap-1",children:[n.jsx(E,{variant:"ghost",size:"icon",className:"h-8 w-8 rounded-full",onClick:function(){return window.location.reload()},children:n.jsx(ge,{size:15,color:"inherit"})}),n.jsx(E,{variant:"ghost",size:"icon",className:"h-8 w-8 rounded-full",onClick:function(){return $(!1)},children:n.jsx(xe,{size:17,color:"inherit"})})]})]}),n.jsxs(s,{className:"flex items-center justify-between gap-3",children:[n.jsx(Pe,{className:"text-left text-lg",children:o}),n.jsxs(E,{variant:"outline",size:"sm",className:"shrink-0 rounded-lg",onClick:function(){var i=C(h().m(function f(){var l;return h().w(function(d){for(;;)switch(d.n){case 0:return d.n=1,rr(t.report);case 1:if(l=d.v,!l){d.n=2;break}return I.success("已复制错误信息",{description:"可发送给 Agent 进行自动修复",position:"top-center"}),d.a(2);case 2:I.warning("复制失败",{description:"请直接选中文本后手动复制。",position:"top-center"});case 3:return d.a(2)}},f)}));function u(){return i.apply(this,arguments)}return u}(),children:[n.jsx(ye,{size:15,color:"inherit"}),n.jsx(s,{children:"复制错误"})]})]})]}),n.jsx(He,{className:"min-h-0 flex-1 overflow-hidden px-4 pb-4 pt-2",children:n.jsxs(s,{className:"flex h-full min-h-0 flex-col gap-2",children:[n.jsxs(s,{className:"flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-border px-3 py-2 text-sm",children:[n.jsxs(s,{className:"flex items-center gap-2",children:[n.jsx(s,{className:"text-muted-foreground",children:"Error"}),n.jsx(s,{className:"font-medium text-foreground",children:((r=t.error)===null||r===void 0?void 0:r.name)||"Error"})]}),n.jsx(s,{className:"h-4 w-px bg-border"}),n.jsxs(s,{className:"flex items-center gap-2",children:[n.jsx(s,{className:"text-muted-foreground",children:"Source"}),n.jsx(s,{className:"font-medium text-foreground",children:t.source})]})]}),n.jsxs(s,{className:"min-h-0 flex flex-1 flex-col overflow-hidden rounded-xl border border-border bg-black text-white",children:[n.jsxs(s,{className:"flex items-center justify-between border-b border-white border-opacity-10 px-3 py-3",children:[n.jsx(s,{className:"text-xs font-medium uppercase tracking-wide text-zinc-400",children:"Full Report"}),n.jsx(T,{variant:"outline",className:"border-zinc-700 bg-transparent px-2 py-1 text-xs text-zinc-400",children:t.timestamp})]}),n.jsx(J,{className:"min-h-0 flex-1 w-full",orientation:"both",children:n.jsx(s,{className:"inline-block min-w-full whitespace-pre px-3 py-3 pb-8 font-mono text-xs leading-6 text-zinc-200",children:t.report})})]})]})})]})})})})})]})})},lr=function(a){function e(){var r;we(this,e);for(var t=arguments.length,o=new Array(t),i=0;i<t;i++)o[i]=arguments[i];return r=Ee(this,e,[].concat(o)),r.state={error:null},r}return he(e,a),ve(e,[{key:"componentDidUpdate",value:function(t){this.state.error&&t.children!==this.props.children&&this.setState({error:null})}},{key:"componentDidCatch",value:function(t,o){P(t,{source:"React Error Boundary",componentStack:o.componentStack||""})}},{key:"render",value:function(){return n.jsxs(n.Fragment,{children:[n.jsx(sr,{}),this.state.error?null:this.props.children]})}}],[{key:"getDerivedStateFromError",value:function(t){return{error:t}}}])}(m.Component),ur=function(e){var r=e.children;return n.jsx(lr,{children:r})},cr=function(e){var r=e.children;return ir(),b.useLaunch(function(){Ue(),Me()}),n.jsx(ur,{children:n.jsx(Ge,{children:r})})},dr=function(e){var r=e.children;return n.jsxs(Ce,{defaultColor:"#000",defaultSize:24,children:[n.jsx(cr,{children:r}),n.jsx(De,{})]})},N=Y.__taroAppConfig={router:{mode:"hash"},pages:["pages/index/index","pages/admin/index"],window:{backgroundTextStyle:"light",navigationBarBackgroundColor:"#fff",navigationBarTitleText:"Опрос о Китае",navigationBarTextStyle:"black"}};N.routes=[Object.assign({path:"pages/index/index",load:function(){var a=C(h().m(function r(t,o){var i;return h().w(function(u){for(;;)switch(u.n){case 0:return u.n=1,L(()=>import("./index.e47f9887.js"),["./index.e47f9887.js","./vendors.f06fa1de.js","../css/vendors.8886af03.css","./common.6bac72ca.js"],import.meta.url);case 1:return i=u.v,u.a(2,[i,t,o])}},r)}));function e(r,t){return a.apply(this,arguments)}return e}()},{navigationBarTitleText:"Опрос о Китае"}),Object.assign({path:"pages/admin/index",load:function(){var a=C(h().m(function r(t,o){var i;return h().w(function(u){for(;;)switch(u.n){case 0:return u.n=1,L(()=>import("./index.e12b265f.js"),["./index.e12b265f.js","./vendors.f06fa1de.js","../css/vendors.8886af03.css","./common.6bac72ca.js"],import.meta.url);case 1:return i=u.v,u.a(2,[i,t,o])}},r)}));function e(r,t){return a.apply(this,arguments)}return e}()},{navigationBarTitleText:"Результаты опроса"})];Object.assign(G,{findDOMNode:B.findDOMNode,render:B.render,unstable_batchedUpdates:B.unstable_batchedUpdates});je();var pr=Fe(dr,q,G,N),fr=Se({window:Y});Ne(N);ke(fr,pr,N,q);Be({designWidth:750,deviceRatio:{375:2,640:1.17,750:1,828:.905},baseFontSize:20,unitPrecision:void 0,targetUnit:void 0});
