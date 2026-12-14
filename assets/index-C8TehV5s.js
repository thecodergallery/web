const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/LearnLesson-BnCZd7H_.js","assets/play-B-2ckU-R.js","assets/dist-BQIP7mbL.js","assets/Playground-CfgEhHrZ.js"])))=>i.map(i=>d[i]);
var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function ee(){}var w={H:null,A:null,T:null,S:null},te=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ne(e,t){return T(e.type,t,e.props)}function re(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ie(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ae=/\/+/g;function oe(e,t){return typeof e==`object`&&e&&e.key!=null?ie(``+e.key):t.toString(36)}function se(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ee,ee):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ce(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ce(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+oe(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(ae,`$&/`)+`/`),ce(o,r,i,``,function(e){return e})):o!=null&&(re(o)&&(o=ne(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ae,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+oe(a,u),c+=ce(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+oe(a,u++),c+=ce(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ce(se(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function le(e,t,n){if(e==null)return e;var r=[],i=0;return ce(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ue(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var de=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function fe(e){var t=w.T,n={};n.types=t===null?null:t.types,w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ee,de)}catch(e){de(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}}function pe(e){var t=w.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else fe(pe.bind(null,e))}var me={map:le,forEach:function(e,t,n){le(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return le(e,function(){t++}),t},toArray:function(e){return le(e,function(e){return e})||[]},only:function(e){if(!re(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=me,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.addTransitionType=pe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!te.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)te.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=re,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ue}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=fe,e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,ne());else{var t=n(l);t!==null&&ae(x,t.startTime-e)}}}var S=!1,C=-1,ee=5,w=-1;function te(){return g?!0:!(e.unstable_now()-w<ee)}function T(){if(g=!1,S){var t=e.unstable_now();w=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&te());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ae(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ne():S=!1}}}var ne;if(typeof y==`function`)ne=function(){y(T)};else if(typeof MessageChannel<`u`){var re=new MessageChannel,ie=re.port2;re.port1.onmessage=T,ne=function(){ie.postMessage(null)}}else ne=function(){_(T,0)};function ae(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ee=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,ae(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,ne()))),r},e.unstable_shouldYield=te,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function ee(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function w(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function te(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var T=Object.assign,ne=Symbol.for(`react.element`),re=Symbol.for(`react.transitional.element`),ie=Symbol.for(`react.portal`),ae=Symbol.for(`react.fragment`),oe=Symbol.for(`react.strict_mode`),se=Symbol.for(`react.profiler`),ce=Symbol.for(`react.consumer`),le=Symbol.for(`react.context`),ue=Symbol.for(`react.forward_ref`),de=Symbol.for(`react.suspense`),fe=Symbol.for(`react.suspense_list`),pe=Symbol.for(`react.memo`),me=Symbol.for(`react.lazy`),he=Symbol.for(`react.activity`),ge=Symbol.for(`react.legacy_hidden`),_e=Symbol.for(`react.memo_cache_sentinel`),ve=Symbol.for(`react.view_transition`),ye=Symbol.for(`react.recoverable`),be=Symbol.iterator;function xe(e){return typeof e!=`object`||!e?null:(e=be&&e[be]||e[`@@iterator`],typeof e==`function`?e:null)}var Se=Symbol.for(`react.client.reference`);function Ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ae:return`Fragment`;case se:return`Profiler`;case oe:return`StrictMode`;case de:return`Suspense`;case fe:return`SuspenseList`;case he:return`Activity`;case ve:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ie:return`Portal`;case le:return e.displayName||`Context`;case ce:return(e._context.displayName||`Context`)+`.Consumer`;case ue:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case pe:return t=e.displayName||null,t===null?Ce(e.type)||`Memo`:t;case me:t=e._payload,e=e._init;try{return Ce(e(t))}catch{}}return null}var we=Array.isArray,E=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Te={pending:!1,data:null,method:null,action:null},Ee=[],De=-1;function Oe(e){return{current:e}}function ke(e){0>De||(e.current=Ee[De],Ee[De]=null,De--)}function O(e,t){De++,Ee[De]=e.current,e.current=t}var Ae=Oe(null),je=Oe(null),Me=Oe(null),Ne=Oe(null);function Pe(e,t){switch(O(Me,t),O(je,e),O(Ae,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}ke(Ae),O(Ae,e)}function Fe(){ke(Ae),ke(je),ke(Me)}function Ie(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,O(Ne,e)),t=Ae.current;var n=dp(t,e.type);t!==n&&(O(je,e),O(Ae,n))}function Le(e){je.current===e&&(ke(Ae),ke(je)),Ne.current===e&&(ke(Ne),sh._currentValue=Te)}var Re,ze;function Be(e){if(Re===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Re=t&&t[1]||``,ze=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Re+e+ze}var Ve=!1;function He(e,t){if(!e||Ve)return``;Ve=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ve=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Be(n):``}function Ue(e,t){switch(e.tag){case 26:case 27:case 5:return Be(e.type);case 16:return Be(`Lazy`);case 13:return e.child!==t&&t!==null?Be(`Suspense Fallback`):Be(`Suspense`);case 19:return Be(`SuspenseList`);case 0:case 15:return He(e.type,!1);case 11:return He(e.type.render,!1);case 1:return He(e.type,!0);case 31:return Be(`Activity`);case 30:return Be(`ViewTransition`);default:return``}}function We(e){try{var t=``,n=null;do t+=Ue(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ge=Object.prototype.hasOwnProperty,Ke=t.unstable_scheduleCallback,qe=t.unstable_cancelCallback,Je=t.unstable_shouldYield,Ye=t.unstable_requestPaint,Xe=t.unstable_now,Ze=t.unstable_getCurrentPriorityLevel,Qe=t.unstable_ImmediatePriority,$e=t.unstable_UserBlockingPriority,et=t.unstable_NormalPriority,tt=t.unstable_LowPriority,nt=t.unstable_IdlePriority,rt=t.log,it=t.unstable_setDisableYieldValue,at=null,ot=null;function st(e){if(typeof rt==`function`&&it(e),ot&&typeof ot.setStrictMode==`function`)try{ot.setStrictMode(at,e)}catch{}}var ct=Math.clz32?Math.clz32:dt,lt=Math.log,ut=Math.LN2;function dt(e){return e>>>=0,e===0?32:31-(lt(e)/ut|0)|0}var ft=256,pt=262144,mt=4194304;function ht(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function gt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=ht(n))):i=ht(o):i=ht(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=ht(n))):i=ht(o)):i=ht(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function _t(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function vt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-ct(n),i=1<<r;t|=e[r],n&=~i}return t}function yt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function bt(){var e=mt;return mt<<=1,!(mt&62914560)&&(mt=4194304),e}function xt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function St(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ct(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-ct(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&wt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function wt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-ct(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Tt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ct(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Et(e,t){var n=t&-t;return n=n&42?1:Dt(n),(n&(e.suspendedLanes|t))===0?n:0}function Dt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Ot(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function kt(){var e=D.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function At(e,t){var n=D.p;try{return D.p=e,t()}finally{D.p=n}}var jt=Math.random().toString(36).slice(2),Mt=`__reactFiber$`+jt,Nt=`__reactProps$`+jt,Pt=`__reactContainer$`+jt,k=`__reactEvents$`+jt,Ft=`__reactListeners$`+jt,It=`__reactHandles$`+jt,Lt=`__reactResources$`+jt,Rt=`__reactMarker$`+jt,zt=`__reactLoad$`+jt;function Bt(e){delete e[Mt],delete e[Nt],delete e[Ft],delete e[It]}function Vt(e){var t;if(t=e[Mt])return t;for(var n=e.parentNode;n;){if(t=n[Pt]||n[Mt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Mt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ht(e){if(e=e[Mt]||e[Pt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ut(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Wt(e){var t=e[Lt];return t||=e[Lt]={hoistableStyles:new Map,hoistableScripts:new Map}}function Gt(e){e[Rt]=!0}function Kt(e){e[zt]=void 0}var qt=new Set,Jt={};function Yt(e,t){Xt(e,t),Xt(e+`Capture`,t)}function Xt(e,t){for(Jt[e]=t,e=0;e<t.length;e++)qt.add(t[e])}var Zt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Qt={},$t={};function en(e){return Ge.call($t,e)?!0:Ge.call(Qt,e)?!1:Zt.test(e)?$t[e]=!0:(Qt[e]=!0,!1)}var A=!1;function tn(){var e=A;return A=!1,e}function nn(e,t,n){if(en(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function rn(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function j(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function an(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function on(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function sn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function cn(e){if(!e._valueTracker){var t=on(e)?`checked`:`value`;e._valueTracker=sn(e,t,``+e[t])}}function ln(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=on(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var un=/[\n"\\]/g;function dn(e){return e.replace(un,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function fn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+an(t)):e.value!==``+an(t)&&(e.value=``+an(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):mn(e,an(n)):o===`number`&&e.value==t?mn(e,an(e.value)):mn(e,an(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+an(s):e.removeAttribute(`name`)}function pn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){cn(e);return}n=n==null?``:``+an(n),t=t==null?n:``+an(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),cn(e)}function mn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function hn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+an(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function gn(e,t,n){t!=null&&(t=``+an(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+an(n)}function _n(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(we(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=an(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),cn(e)}function vn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var yn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function bn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||yn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function xn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,A=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(bn(e,a,r),A=!0)}else for(var o in t)t.hasOwnProperty(o)&&bn(e,o,t[o])}function Sn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Cn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),wn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Tn(e){return wn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function En(){}var Dn=null;function On(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var kn=null,An=null;function jn(e){var t=Ht(e);if(t&&(e=t.stateNode)){var n=e[Nt]||null;switch(e=t.stateNode,t.type){case`input`:if(fn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+dn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Nt]||null;if(!a)throw Error(i(90));fn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&ln(r)}break;case`textarea`:gn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&hn(e,!!n.multiple,t,!1)}}}var Mn=!1;function Nn(e,t,n){if(Mn)return e(t,n);Mn=!0;try{return e(t)}finally{if(Mn=!1,(kn!==null||An!==null)&&(zd(),kn&&(t=kn,e=An,An=kn=null,jn(t),e)))for(t=0;t<e.length;t++)jn(e[t])}}function Pn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Nt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Fn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,In=!1;if(Fn)try{var Ln={};Object.defineProperty(Ln,"passive",{get:function(){In=!0}}),window.addEventListener(`test`,Ln,Ln),window.removeEventListener(`test`,Ln,Ln)}catch{In=!1}var Rn=null,zn=null,Bn=null;function Vn(){if(Bn)return Bn;var e,t=zn,n=t.length,r,i=`value`in Rn?Rn.value:Rn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Bn=i.slice(e,1<r?1-r:void 0)}function Hn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Un(){return!0}function Wn(){return!1}function M(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Un:Wn,this.isPropagationStopped=Wn,this}return T(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Un)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Un)},persist:function(){},isPersistent:Un}),t}var Gn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kn=M(Gn),qn=T({},Gn,{view:0,detail:0}),Jn=M(qn),Yn,Xn,Zn,Qn=T({},qn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Zn&&(Zn&&e.type===`mousemove`?(Yn=e.screenX-Zn.screenX,Xn=e.screenY-Zn.screenY):Xn=Yn=0,Zn=e),Yn)},movementY:function(e){return`movementY`in e?e.movementY:Xn}}),$n=M(Qn),er=M(T({},Qn,{dataTransfer:0})),tr=M(T({},qn,{relatedTarget:0})),nr=M(T({},Gn,{animationName:0,elapsedTime:0,pseudoElement:0})),rr=M(T({},Gn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ir=M(T({},Gn,{data:0})),ar={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},or={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},sr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function cr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=sr[e])?!!t[e]:!1}function lr(){return cr}var ur=M(T({},qn,{key:function(e){if(e.key){var t=ar[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Hn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?or[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lr,charCode:function(e){return e.type===`keypress`?Hn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Hn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),dr=M(T({},Qn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),fr=M(T({},Gn,{submitter:0})),pr=M(T({},qn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lr})),mr=M(T({},Gn,{propertyName:0,elapsedTime:0,pseudoElement:0})),hr=M(T({},Qn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),gr=M(T({},Gn,{newState:0,oldState:0,source:0})),_r=[9,13,27,32],vr=Fn&&`CompositionEvent`in window,yr=null;Fn&&`documentMode`in document&&(yr=document.documentMode);var br=Fn&&`TextEvent`in window&&!yr,xr=Fn&&(!vr||yr&&8<yr&&11>=yr),Sr=` `,Cr=!1;function wr(e,t){switch(e){case`keyup`:return _r.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Tr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Er=!1;function Dr(e,t){switch(e){case`compositionend`:return Tr(t);case`keypress`:return t.which===32?(Cr=!0,Sr):null;case`textInput`:return e=t.data,e===Sr&&Cr?null:e;default:return null}}function Or(e,t){if(Er)return e===`compositionend`||!vr&&wr(e,t)?(e=Vn(),Bn=zn=Rn=null,Er=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return xr&&t.locale!==`ko`?null:t.data;default:return null}}var kr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ar(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!kr[e.type]:t===`textarea`}function jr(e,t,n,r){kn?An?An.push(r):An=[r]:kn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Kn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Mr=null,Nr=null;function Pr(e){Vf(e,0)}function Fr(e){if(ln(Ut(e)))return e}function Ir(e,t){if(e===`change`)return t}var Lr=!1;if(Fn){var Rr;if(Fn){var zr=`oninput`in document;if(!zr){var Br=document.createElement(`div`);Br.setAttribute(`oninput`,`return;`),zr=typeof Br.oninput==`function`}Rr=zr}else Rr=!1;Lr=Rr&&(!document.documentMode||9<document.documentMode)}function Vr(){Mr&&(Mr.detachEvent(`onpropertychange`,Hr),Nr=Mr=null)}function Hr(e){if(e.propertyName===`value`&&Fr(Nr)){var t=[];jr(t,Nr,e,On(e)),Nn(Pr,t)}}function Ur(e,t,n){e===`focusin`?(Vr(),Mr=t,Nr=n,Mr.attachEvent(`onpropertychange`,Hr)):e===`focusout`&&Vr()}function Wr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Fr(Nr)}function Gr(e,t){if(e===`click`)return Fr(t)}function Kr(e,t){if(e===`input`||e===`change`)return Fr(t)}function qr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Jr=typeof Object.is==`function`?Object.is:qr;function Yr(e,t){if(Jr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ge.call(t,i)||!Jr(e[i],t[i]))return!1}return!0}function Xr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Zr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Qr(e,t){var n=Zr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Zr(n)}}function $r(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?$r(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ei(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Xr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Xr(e.document)}return t}function ti(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ni=Fn&&`documentMode`in document&&11>=document.documentMode,ri=null,ii=null,ai=null,oi=!1;function si(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;oi||ri==null||ri!==Xr(r)||(r=ri,`selectionStart`in r&&ti(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ai&&Yr(ai,r)||(ai=r,r=Jf(ii,`onSelect`),0<r.length&&(t=new Kn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ri)))}function ci(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var li={animationend:ci(`Animation`,`AnimationEnd`),animationiteration:ci(`Animation`,`AnimationIteration`),animationstart:ci(`Animation`,`AnimationStart`),transitionrun:ci(`Transition`,`TransitionRun`),transitionstart:ci(`Transition`,`TransitionStart`),transitioncancel:ci(`Transition`,`TransitionCancel`),transitionend:ci(`Transition`,`TransitionEnd`)},ui={},di={};Fn&&(di=document.createElement(`div`).style,`AnimationEvent`in window||(delete li.animationend.animation,delete li.animationiteration.animation,delete li.animationstart.animation),`TransitionEvent`in window||delete li.transitionend.transition);function fi(e){if(ui[e])return ui[e];if(!li[e])return e;var t=li[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in di)return ui[e]=t[n];return e}var pi=fi(`animationend`),mi=fi(`animationiteration`),hi=fi(`animationstart`),gi=fi(`transitionrun`),_i=fi(`transitionstart`),vi=fi(`transitioncancel`),yi=fi(`transitionend`),bi=new Map,xi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);xi.push(`scrollEnd`);function Si(e,t){bi.set(e,t),Yt(t,[e])}var Ci=0;function wi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=Ci++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Ti(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Ei(e,t){return e=Ti(e),t=Ti(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Di=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Oi=[],ki=0,Ai=0;function ji(){for(var e=ki,t=Ai=ki=0;t<e;){var n=Oi[t];Oi[t++]=null;var r=Oi[t];Oi[t++]=null;var i=Oi[t];Oi[t++]=null;var a=Oi[t];if(Oi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Fi(n,i,a)}}function Mi(e,t,n,r){Oi[ki++]=e,Oi[ki++]=t,Oi[ki++]=n,Oi[ki++]=r,Ai|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ni(e,t,n,r){return Mi(e,t,n,r),Ii(e)}function Pi(e,t){return Mi(e,null,null,t),Ii(e)}function Fi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-ct(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Ii(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Li={};function Ri(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function zi(e,t,n,r){return new Ri(e,t,n,r)}function Bi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Vi(e,t){var n=e.alternate;return n===null?(n=zi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Hi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ui(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Bi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Ae.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case he:return e=zi(31,n,t,a),e.elementType=he,e.lanes=o,e;case ae:return Wi(n.children,a,o,t);case oe:s=8,a|=24;break;case se:return e=zi(12,n,t,a|2),e.elementType=se,e.lanes=o,e;case de:return e=zi(13,n,t,a),e.elementType=de,e.lanes=o,e;case fe:return e=zi(19,n,t,a),e.elementType=fe,e.lanes=o,e;case ge:case ve:return e=a|32,e=zi(30,n,t,e),e.elementType=ve,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case le:s=10;break e;case ce:s=9;break e;case ue:s=11;break e;case pe:s=14;break e;case me:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=zi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Wi(e,t,n,r){return e=zi(7,e,r,t),e.lanes=n,e}function Gi(e,t,n){return e=zi(6,e,null,t),e.lanes=n,e}function Ki(e){var t=zi(18,null,null,0);return t.stateNode=e,t}function qi(e,t,n){return t=zi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ji=new WeakMap;function Yi(e,t){if(typeof e==`object`&&e){var n=Ji.get(e);return n===void 0?(t={value:e,source:t,stack:We(t)},Ji.set(e,t),t):n}return{value:e,source:t,stack:We(t)}}var Xi=[],Zi=0,Qi=null,$i=0,ea=[],ta=0,na=null,ra=1,ia=``;function aa(e,t){Xi[Zi++]=$i,Xi[Zi++]=Qi,Qi=e,$i=t}function oa(e,t,n){ea[ta++]=ra,ea[ta++]=ia,ea[ta++]=na,na=e;var r=ra;e=ia;var i=32-ct(r)-1;r&=~(1<<i),n+=1;var a=32-ct(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ra=1<<32-ct(t)+i|n<<i|r,ia=a+e}else ra=1<<a|n<<i|r,ia=e}function sa(e){e.return!==null&&(aa(e,1),oa(e,1,0))}function ca(e){for(;e===Qi;)Qi=Xi[--Zi],Xi[Zi]=null,$i=Xi[--Zi],Xi[Zi]=null;for(;e===na;)na=ea[--ta],ea[ta]=null,ia=ea[--ta],ea[ta]=null,ra=ea[--ta],ea[ta]=null}function la(e,t){ea[ta++]=ra,ea[ta++]=ia,ea[ta++]=na,ra=t.id,ia=t.overflow,na=e}var ua=null,N=null,P=!1,da=null,fa=!1,pa=Error(i(519));function ma(e){throw ba(Yi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),pa}function ha(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Mt]=e,t[Nt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),pn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),_n(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=En),t=!0):t=!1,t||ma(e,!0)}function ga(e){for(ua=e.return;ua;)switch(ua.tag){case 5:case 31:case 13:fa=!1;return;case 27:case 3:fa=!0;return;default:ua=ua.return}}function _a(e){if(e!==ua)return!1;if(!P)return ga(e),P=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&N&&ma(e),ga(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));N=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));N=dm(e)}else t===27?(t=N,Sp(e.type)?(e=um,um=null,N=e):N=t):N=ua?lm(e.stateNode.nextSibling):null;return!0}function va(){N=ua=null,P=!1}function ya(){var e=da;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),da=null),e}function ba(e){da===null?da=[e]:da.push(e)}var xa=Oe(null),Sa=null,Ca=null;function wa(e,t,n){O(xa,t._currentValue),t._currentValue=n}function Ta(e){e._currentValue=xa.current,ke(xa)}function Ea(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Da(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Ea(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Ea(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Ea(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Oa(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Jr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Ne.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Da(t,e,n,r),t.flags|=262144,e!==null}function ka(e){for(e=e.firstContext;e!==null;){if(!Jr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Aa(e){Sa=e,Ca=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ja(e){return Na(Sa,e)}function Ma(e,t){return Sa===null&&Aa(e),Na(e,t)}function Na(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ca===null){if(e===null)throw Error(i(308));Ca=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ca=Ca.next=t;return n}var Pa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Fa=t.unstable_scheduleCallback,Ia=t.unstable_NormalPriority,La={$$typeof:le,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ra(){return{controller:new Pa,data:new Map,refCount:0}}function za(e){e.refCount--,e.refCount===0&&Fa(Ia,function(){e.controller.abort()})}function Ba(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Va=null;function Ha(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ua=null,Wa=0,Ga=0,Ka=null;function qa(e,t){if(Ua===null){var n=Ua=[];Wa=0,Ga=Pf(),Ka={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Wa++,t.then(Ja,Ja),t}function Ja(){if(--Wa===0&&(Va=null,Ua!==null)){Ka!==null&&(Ka.status=`fulfilled`);var e=Ua;Ua=null,Ga=0,Ka=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ya(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Xa=E.S;E.S=function(e,t){if(gd=Xe(),typeof t==`object`&&t&&typeof t.then==`function`&&qa(e,t),Va!==null)for(var n=bf;n!==null;)Ba(n,Va),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ba(r,n),r=r.next;if(Ga!==0){r=Va,r===null&&(r=Va=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Xa!==null&&Xa(e,t)};var Za=Oe(null);function Qa(){var e=Za.current;return e===null?K.pooledCache:e}function $a(e,t){t===null?O(Za,Za.current):O(Za,t.pool)}function eo(){var e=Qa();return e===null?null:{parent:La._currentValue,pool:e}}var to=Error(i(460)),no=Error(i(474)),ro=Error(i(542)),io={then:function(){}};function ao(e){return e=e.status,e===`fulfilled`||e===`rejected`}function oo(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(En,En),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(En,En);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e}throw co=t,to}}function so(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(co=e,to):e}}var co=null;function lo(){if(co===null)throw Error(i(459));var e=co;return co=null,e}function uo(e){if(e===to||e===ro)throw Error(i(483))}var fo=null,po=0;function mo(e){var t=po;return po+=1,fo===null&&(fo=[]),oo(fo,e,t)}function ho(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function go(e,t){throw t.$$typeof===ne?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function _o(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Vi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Gi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ae?(e=d(e,t,n.props.children,r,n.key),ho(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===me&&so(i)===t.type)?(t=a(t,n.props),ho(t,n),t.return=e,t):(t=Ui(n.type,n.key,n.props,null,e.mode,r),ho(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=qi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Wi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Gi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case re:return n=Ui(t.type,t.key,t.props,null,e.mode,n),ho(n,t),n.return=e,n;case ie:return t=qi(t,e.mode,n),t.return=e,t;case me:return t=so(t),f(e,t,n)}if(we(t)||xe(t))return t=Wi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,mo(t),n);if(t.$$typeof===le)return f(e,Ma(e,t),n);go(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case re:return n.key===i?l(e,t,n,r):null;case ie:return n.key===i?u(e,t,n,r):null;case me:return n=so(n),p(e,t,n,r)}if(we(n)||xe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,mo(n),r);if(n.$$typeof===le)return p(e,t,Ma(e,n),r);go(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case re:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ie:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case me:return r=so(r),m(e,t,n,r,i)}if(we(r)||xe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,mo(r),i);if(r.$$typeof===le)return m(e,t,n,Ma(t,r),i);go(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),P&&aa(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return P&&aa(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),P&&aa(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),P&&aa(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return P&&aa(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),P&&aa(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===ae&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case re:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===ae){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),ho(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===me&&so(l)===r.type){n(e,r.sibling),c=a(r,o.props),ho(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===ae?(c=Wi(o.props.children,e.mode,c,o.key),ho(c,o),c.return=e,e=c):(c=Ui(o.type,o.key,o.props,null,e.mode,c),ho(c,o),c.return=e,e=c)}return s(e);case ie:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=qi(o,e.mode,c),c.return=e,e=c}return s(e);case me:return o=so(o),_(e,r,o,c)}if(we(o))return h(e,r,o,c);if(xe(o)){if(l=xe(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,mo(o),c);if(o.$$typeof===le)return _(e,r,Ma(e,o),c);go(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Gi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{po=0;var i=_(e,t,n,r);return fo=null,i}catch(t){if(t===to||t===ro)throw t;var a=zi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var vo=_o(!0),yo=_o(!1),bo=!1;function xo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function So(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Co(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Ii(e),Fi(e,null,n),t}return Mi(e,r,t,n),Ii(e)}function To(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Tt(e,n)}}function Eo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Do=!1;function Oo(){if(Do){var e=Ka;if(e!==null)throw e}}function ko(e,t,n,r){Do=!1;var i=e.updateQueue;bo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===Ga&&(Do=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=T({},d,f);break e;case 2:bo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Ao(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function jo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ao(n[e],t)}var Mo=Oe(null),No=Oe(0);function Po(e,t){e=ad,O(No,e),O(Mo,t),ad=e|t.baseLanes}function Fo(){O(No,ad),O(Mo,Mo.current)}function Io(){ad=No.current,ke(Mo),ke(No)}var Lo=Oe(null),Ro=null;function zo(e){var t=e.alternate;O(Wo,Wo.current&1),O(Lo,e),Ro===null&&(t===null||Mo.current!==null||t.memoizedState!==null)&&(Ro=e)}function Bo(e){O(Wo,Wo.current),O(Lo,e),Ro===null&&(Ro=e)}function Vo(e){e.tag===22?(O(Wo,Wo.current),O(Lo,e),Ro===null&&(Ro=e)):Ho()}function Ho(){O(Wo,Wo.current),O(Lo,Lo.current)}function Uo(e){ke(Lo),Ro===e&&(Ro=null),ke(Wo)}var Wo=Oe(0);function Go(e,t){O(Lo,Lo.current),O(Wo,t)}function Ko(e){ke(Wo),ke(Lo),Ro===e&&(Ro=null)}function qo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Jo=0,F=null,I=null,Yo=null,Xo=!1,Zo=!1,Qo=!1,L=0,R=0,z=null,$o=0;function es(){throw Error(i(321))}function ts(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Jr(e[n],t[n]))return!1;return!0}function ns(e,t,n,r,i,a){return Jo=a,F=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,E.H=e===null||e.memoizedState===null?vc:yc,Qo=!1,a=n(r,i),Qo=!1,Zo&&(a=is(t,n,r,i)),rs(e),a}function rs(e){E.H=_c;var t=I!==null&&I.next!==null;if(Jo=0,Yo=I=F=null,Xo=!1,R=0,z=null,t)throw Error(i(300));e===null||V||(e=e.dependencies,e!==null&&ka(e)&&(V=!0))}function is(e,t,n,r){F=e;var a=0;do{if(Zo&&(z=null),R=0,Zo=!1,25<=a)throw Error(i(301));if(a+=1,Yo=I=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}E.H=bc,o=t(n,r)}while(Zo);return o}function as(){var e=E.H,t=e.useState()[0];return t=typeof t.then==`function`?fs(t):t,e=e.useState()[0],(I===null?null:I.memoizedState)!==e&&(F.flags|=1024),t}function os(){var e=L!==0;return L=0,e}function ss(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function cs(e){if(Xo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Xo=!1}Jo=0,Yo=I=F=null,Zo=!1,R=L=0,z=null}function ls(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Yo===null?F.memoizedState=Yo=e:Yo=Yo.next=e,Yo}function us(){if(I===null){var e=F.alternate;e=e===null?null:e.memoizedState}else e=I.next;var t=Yo===null?F.memoizedState:Yo.next;if(t!==null)Yo=t,I=e;else{if(e===null)throw F.alternate===null?Error(i(467)):Error(i(310));I=e,e={memoizedState:I.memoizedState,baseState:I.baseState,baseQueue:I.baseQueue,queue:I.queue,next:null},Yo===null?F.memoizedState=Yo=e:Yo=Yo.next=e}return Yo}function ds(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fs(e){var t=R;return R+=1,z===null&&(z=[]),e=oo(z,e,t),t=F,(Yo===null?t.memoizedState:Yo.next)===null&&(t=t.alternate,E.H=t===null||t.memoizedState===null?vc:yc),e}function ps(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return fs(e);if(e.$$typeof===ye)return;if(e.$$typeof===le)return ja(e)}throw Error(i(438,String(e)))}function ms(e){var t=null,n=F.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=F.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ds(),F.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=_e;return t.index++,n}function hs(e,t){return typeof t==`function`?t(e):t}function B(e){return gs(us(),I,e)}function gs(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Jo&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ga&&(d=!0);else if((Jo&p)===p){u=u.next,p===Ga&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,F.lanes|=p,sd|=p;f=u.action,Qo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,F.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Jr(o,e.memoizedState)&&(V=!0,d&&(n=Ka,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function _s(e){var t=us(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Jr(o,t.memoizedState)||(V=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function vs(e,t,n){var r=F,a=us(),o=P;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Jr((I||a).memoizedState,n);if(s&&(a.memoizedState=n,V=!0),a=a.queue,Us(xs.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Yo!==null&&!!(Yo.memoizedState.tag&1),Rs(e?9:8,{destroy:void 0},bs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,K===null)throw Error(i(349));o||Jo&127||ys(r,t,n)}return n}function ys(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=F.updateQueue,t===null?(t=ds(),F.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function bs(e,t,n,r){t.value=n,t.getSnapshot=r,Ss(t)&&Cs(e)}function xs(e,t,n){return n(function(){Ss(t)&&Cs(e)})}function Ss(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Jr(e,n)}catch{return!0}}function Cs(e){var t=Pi(e,2);t!==null&&Pd(t,e,2)}function ws(e){var t=ls();if(typeof e==`function`){var n=e;if(e=n(),Qo){st(!0);try{n()}finally{st(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:e},t}function Ts(e,t,n,r){return e.baseState=n,gs(e,I,typeof r==`function`?r:hs)}function Es(e,t,n,r,a){if(mc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};E.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Ds(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Ds(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=E.T,o={};o.types=a===null?null:a.types,E.T=o;try{var s=n(i,r),c=E.S;c!==null&&c(o,s),Os(e,t,s)}catch(n){As(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),E.T=a}}else try{a=n(i,r),Os(e,t,a)}catch(n){As(e,t,n)}}function Os(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){ks(e,t,n)},function(n){return As(e,t,n)}):ks(e,t,n)}function ks(e,t,n){t.status=`fulfilled`,t.value=n,js(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ds(e,n)))}function As(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,js(t),t=t.next;while(t!==r)}e.action=null}function js(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ms(e,t){return t}function Ns(e,t){if(P){var n=K.formState;if(n!==null){e:{var r=F;if(P){if(N){t:{for(var i=N,a=fa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){N=lm(i.nextSibling),r=i.data===`F!`;break e}}ma(r)}r=!1}r&&(t=n[0])}}return n=ls(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ms,lastRenderedState:t},n.queue=r,n=dc.bind(null,F,r),r.dispatch=n,r=ws(!1),a=pc.bind(null,F,!1,r.queue),r=ls(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Es.bind(null,F,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ps(e){return Fs(us(),I,e)}function Fs(e,t,n){if(t=gs(e,t,Ms)[0],e=B(hs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=fs(t)}catch(e){throw e===to?ro:e}else r=t;t=us();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(F.flags|=2048,Rs(9,{destroy:void 0},Is.bind(null,i,n),null)),[r,a,e]}function Is(e,t){e.action=t}function Ls(e){var t=us(),n=I;if(n!==null)return Fs(t,n,e);us(),t=t.memoizedState,n=us();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Rs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=F.updateQueue,t===null&&(t=ds(),F.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function zs(){return us().memoizedState}function Bs(e,t,n,r){var i=ls();F.flags|=e,i.memoizedState=Rs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Vs(e,t,n,r){var i=us();r=r===void 0?null:r;var a=i.memoizedState.inst;I!==null&&r!==null&&ts(r,I.memoizedState.deps)?i.memoizedState=Rs(t,a,n,r):(F.flags|=e,i.memoizedState=Rs(1|t,a,n,r))}function Hs(e,t){Bs(8390656,8,e,t)}function Us(e,t){Vs(2048,8,e,t)}function Ws(e){F.flags|=4;var t=F.updateQueue;if(t===null)t=ds(),F.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Gs(e){var t=us().memoizedState;return Ws({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Ks(e,t){return Vs(4,2,e,t)}function qs(e,t){return Vs(4,4,e,t)}function Js(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ys(e,t,n){n=n==null?null:n.concat([e]),Vs(4,4,Js.bind(null,t,e),n)}function Xs(){}function Zs(e,t){var n=us();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&ts(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Qs(e,t){var n=us();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&ts(t,r[1]))return r[0];if(r=e(),Qo){st(!0);try{e()}finally{st(!1)}}return n.memoizedState=[r,t],r}function $s(e,t,n){return n===void 0||Jo&0x40000000&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),F.lanes|=e,sd|=e,n)}function ec(e,t,n,r){return Jr(n,t)?n:Mo.current===null?!(Jo&106)||Jo&0x40000000&&!(J&261930)?(V=!0,e.memoizedState=n):(e=Md(),F.lanes|=e,sd|=e,t):(e=$s(e,n,r),Jr(e,t)||(V=!0),e)}function tc(e,t,n,r,i){var a=D.p;D.p=a!==0&&8>a?a:8;var o=E.T,s={};s.types=o===null?null:o.types,E.T=s,pc(e,!1,t,n);try{var c=i(),l=E.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?fc(e,t,Ya(c,r),jd(e)):fc(e,t,r,jd(e))}catch(n){fc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{D.p=a,o!==null&&s.types!==null&&(o.types=s.types),E.T=o}}function nc(){}function rc(e,t,n,r){if(e.tag!==5)throw Error(i(476));tc(e,ic(e).queue,t,Te,n===null?nc:function(){return ac(e),n(r)})}function ic(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Te,baseState:Te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:Te},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ac(e){var t=ic(e);t.next===null&&(t=e.alternate.memoizedState),fc(e,t.next.queue,{},jd())}function oc(){return ja(sh)}function sc(){return us().memoizedState}function cc(){return us().memoizedState}function lc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=Co(n);var r=wo(t,e,n);r!==null&&(Pd(r,t,n),To(r,t,n)),t={cache:Ra()},e.payload=t;return}t=t.return}}function uc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},mc(e)?hc(t,n):(n=Ni(e,t,n,r),n!==null&&(Pd(n,e,r),gc(n,t,r)))}function dc(e,t,n){fc(e,t,n,jd())}function fc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(mc(e))hc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Jr(s,o))return Mi(e,t,i,0),K===null&&ji(),!1}catch{}if(n=Ni(e,t,i,r),n!==null)return Pd(n,e,r),gc(n,t,r),!0}return!1}function pc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(e)){if(t)throw Error(i(479))}else t=Ni(e,n,r,2),t!==null&&Pd(t,e,2)}function mc(e){var t=e.alternate;return e===F||t!==null&&t===F}function hc(e,t){Zo=Xo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function gc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Tt(e,n)}}var _c={readContext:ja,use:ps,useCallback:es,useContext:es,useEffect:es,useImperativeHandle:es,useLayoutEffect:es,useInsertionEffect:es,useMemo:es,useReducer:es,useRef:es,useState:es,useDebugValue:es,useDeferredValue:es,useTransition:es,useSyncExternalStore:es,useId:es,useHostTransitionStatus:es,useFormState:es,useActionState:es,useOptimistic:es,useMemoCache:es,useCacheRefresh:es,useEffectEvent:es},vc={readContext:ja,use:ps,useCallback:function(e,t){return ls().memoizedState=[e,t===void 0?null:t],e},useContext:ja,useEffect:Hs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Bs(4194308,4,Js.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Bs(4194308,4,e,t)},useInsertionEffect:function(e,t){Bs(4,2,e,t)},useMemo:function(e,t){var n=ls();t=t===void 0?null:t;var r=e();if(Qo){st(!0);try{e()}finally{st(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ls();if(n!==void 0){var i=n(t);if(Qo){st(!0);try{n(t)}finally{st(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=uc.bind(null,F,e),[r.memoizedState,e]},useRef:function(e){var t=ls();return e={current:e},t.memoizedState=e},useState:function(e){e=ws(e);var t=e.queue,n=dc.bind(null,F,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Xs,useDeferredValue:function(e,t){return $s(ls(),e,t)},useTransition:function(){var e=ws(!1);return e=tc.bind(null,F,e.queue,!0,!1),ls().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=F,a=ls();if(P){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||ys(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Hs(xs.bind(null,r,o,e),[e]),r.flags|=2048,Rs(9,{destroy:void 0},bs.bind(null,r,o,n,t),null),n},useId:function(){var e=ls(),t=K.identifierPrefix;if(P){var n=ia,r=ra;n=(r&~(1<<32-ct(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=L++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=$o++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:oc,useFormState:Ns,useActionState:Ns,useOptimistic:function(e){var t=ls();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=pc.bind(null,F,!0,n),n.dispatch=t,[e,t]},useMemoCache:ms,useCacheRefresh:function(){return ls().memoizedState=lc.bind(null,F)},useEffectEvent:function(e){var t=ls(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},yc={readContext:ja,use:ps,useCallback:Zs,useContext:ja,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:B,useRef:zs,useState:function(){return B(hs)},useDebugValue:Xs,useDeferredValue:function(e,t){return ec(us(),I.memoizedState,e,t)},useTransition:function(){var e=B(hs)[0],t=us().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:vs,useId:sc,useHostTransitionStatus:oc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e,t){return Ts(us(),I,e,t)},useMemoCache:ms,useCacheRefresh:cc,useEffectEvent:Gs},bc={readContext:ja,use:ps,useCallback:Zs,useContext:ja,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:_s,useRef:zs,useState:function(){return _s(hs)},useDebugValue:Xs,useDeferredValue:function(e,t){var n=us();return I===null?$s(n,e,t):ec(n,I.memoizedState,e,t)},useTransition:function(){var e=_s(hs)[0],t=us().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:vs,useId:sc,useHostTransitionStatus:oc,useFormState:Ls,useActionState:Ls,useOptimistic:function(e,t){var n=us();return I===null?(n.baseState=e,[e,n.queue.dispatch]):Ts(n,I,e,t)},useMemoCache:ms,useCacheRefresh:cc,useEffectEvent:Gs};function xc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:T({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Sc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=Co(n);r.tag=2,t!=null&&(r.callback=t),t=wo(e,r,n),t!==null&&(Pd(t,e,n),To(t,e,n))}};function Cc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Yr(n,r)||!Yr(i,a):!0}function wc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Sc.enqueueReplaceState(t,t.state,null)}function Tc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=T({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Ec(e){Di(e)}function Dc(e){console.error(e)}function Oc(e){Di(e)}function kc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function jc(e,t,n){return n=Co(n),n.tag=3,n.payload={element:null},n.callback=function(){kc(e,t)},n}function Mc(e){return e=Co(e),e.tag=3,e}function Nc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Ac(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Ac(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Pc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Oa(t,n,a,!0),n=Lo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ro===null?Kd():n.alternate===null&&od===0&&(od=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===io?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===io?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(P)return t=Lo.current,t===null?(r!==pa&&(t=Error(i(423),{cause:r}),ba(Yi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Yi(r,n),a=jc(e.stateNode,r,a),Eo(e,a),od!==4&&(od=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==pa&&(e=Error(i(422),{cause:r}),ba(Yi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Yi(o,n),fd===null?fd=[o]:fd.push(o),od!==4&&(od=2),t===null)return!0;r=Yi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=jc(n.stateNode,r,e),Eo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Mc(a),Nc(a,e,n,r),Eo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Fc=Error(i(461)),V=!1;function Ic(e,t,n,r){t.child=e===null?yo(t,null,n,r):vo(t,e.child,n,r)}function Lc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Aa(t),r=ns(e,t,n,o,a,i),s=os(),e!==null&&!V?(ss(e,t,i),dl(e,t,i)):(P&&s&&sa(t),t.flags|=1,Ic(e,t,r,i),t.child)}function Rc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Bi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,zc(e,t,a,r,i)):(e=Ui(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!fl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Yr:n,n(o,r)&&e.ref===t.ref)return dl(e,t,i)}return t.flags|=1,e=Vi(a,r),e.ref=t.ref,e.return=t,t.child=e}function zc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Yr(a,r)&&e.ref===t.ref){if(V=!1,t.pendingProps=r=a,fl(e,i))e.flags&131072&&(V=!0);else return t.lanes=e.lanes,dl(e,t,i)}}return qc(e,t,n,r,i)}function Bc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Hc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&$a(t,a===null?null:a.cachePool),a===null?Fo():Po(t,a),Vo(t);else return r=t.lanes=536870912,Hc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&$a(t,null),Fo(),Ho()):($a(t,a.cachePool),Po(t,a),Ho(),t.memoizedState=null);return Ic(e,t,i,n),t.child}function Vc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Hc(e,t,n,r,i){var a=Qa();return a=a===null?null:{parent:La._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&$a(t,null),Fo(),Vo(t),e!==null&&Oa(e,t,r,!0),t.childLanes=i,null}function Uc(e,t){return t=nl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Wc(e,t,n){return vo(t,e.child,null,n),e=Uc(t,t.pendingProps),e.flags|=2,Uo(t),t.memoizedState=null,e}function Gc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(P){if(r.mode===`hidden`)return e=Uc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Vc(null,e);if(Bo(t),(e=N)?(e=am(e,fa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:na===null?null:{id:ra,overflow:ia},retryLane:536870912,hydrationErrors:null},n=Ki(e),n.return=t,t.child=n,ua=t,N=null)):e=null,e===null)throw ma(t);return t.lanes=536870912,null}return Uc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Bo(t),a){if(t.flags&256)t.flags&=-257,t=Wc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(V||Oa(e,t,n,!1),a=(n&e.childLanes)!==0,V||a){if(Mo.current===null){if(r=K,r!==null&&(s=Et(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Pi(e,s),Pd(r,e,s),Fc;Kd()}t=Wc(e,t,n)}else e=o.treeContext,N=lm(s.nextSibling),ua=t,P=!0,da=null,fa=!1,e!==null&&la(t,e),t=Uc(t,r),t.flags|=0x8001000;return t}return e=Vi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Kc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function qc(e,t,n,r,i){return Aa(t),n=ns(e,t,n,r,void 0,i),r=os(),e!==null&&!V?(ss(e,t,i),dl(e,t,i)):(P&&r&&sa(t),t.flags|=1,Ic(e,t,n,i),t.child)}function Jc(e,t,n,r,i,a){return Aa(t),t.updateQueue=null,n=is(t,r,n,i),rs(e),r=os(),e!==null&&!V?(ss(e,t,a),dl(e,t,a)):(P&&r&&sa(t),t.flags|=1,Ic(e,t,n,a),t.child)}function Yc(e,t,n,r,i){if(Aa(t),t.stateNode===null){var a=Li,o=n.contextType;typeof o==`object`&&o&&(a=ja(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Sc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},xo(t),o=n.contextType,a.context=typeof o==`object`&&o?ja(o):Li,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(xc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Sc.enqueueReplaceState(a,a.state,null),ko(t,r,a,i),Oo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Tc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Li,typeof u==`object`&&u&&(o=ja(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&wc(t,a,r,o),bo=!1;var f=t.memoizedState;a.state=f,ko(t,r,a,i),Oo(),l=t.memoizedState,s||f!==l||bo?(typeof d==`function`&&(xc(t,n,d,r),l=t.memoizedState),(c=bo||Cc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,So(e,t),o=t.memoizedProps,u=Tc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Li,typeof l==`object`&&l&&(c=ja(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&wc(t,a,r,c),bo=!1,f=t.memoizedState,a.state=f,ko(t,r,a,i),Oo();var p=t.memoizedState;o!==d||f!==p||bo||e!==null&&e.dependencies!==null&&ka(e.dependencies)?(typeof s==`function`&&(xc(t,n,s,r),p=t.memoizedState),(u=bo||Cc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ka(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Kc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=vo(t,e.child,null,i),t.child=vo(t,null,n,i)):Ic(e,t,n,i),t.memoizedState=a.state,e=t.child):e=dl(e,t,i),e}function Xc(e,t,n,r){return va(),t.flags|=256,Ic(e,t,n,r),t.child}var Zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qc(e){return{baseLanes:e,cachePool:eo()}}function $c(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function el(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Wo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(P){if(i?zo(t):Ho(),(e=N)?(e=am(e,fa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:na===null?null:{id:ra,overflow:ia},retryLane:536870912,hydrationErrors:null},n=Ki(e),n.return=t,t.child=n,ua=t,N=null)):e=null,e===null)throw ma(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Ho(),i=t.mode,a=nl({mode:`hidden`,children:a},i),r=Wi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Qc(n),r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(null,r)):(zo(t),tl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return il(e,t,a,o,r,c,s,n)}return i?(Ho(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Vi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Wi(i,a,n,null),i.flags|=2):i=Vi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Vc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Qc(n):(a=i.cachePool,a===null?a=eo():(s=La._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(e.child,r)):(zo(t),n=e.child,e=n.sibling,n=Vi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function tl(e,t){return t=nl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function nl(e,t){return e=zi(22,e,null,t),e.lanes=0,e}function rl(e,t,n){return vo(t,e.child,null,n),e=tl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function il(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(zo(t),t.flags&=-257,rl(e,t,c)):t.memoizedState===null?(Ho(),o=a.fallback,s=t.mode,a=nl({mode:`visible`,children:a.children},s),o=Wi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,vo(t,e.child,null,c),a=t.child,a.memoizedState=Qc(c),a.childLanes=$c(e,r,c),t.memoizedState=Zc,Vc(null,a)):(Ho(),t.child=e.child,t.flags|=128,null);if(zo(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,ba({value:a,source:null,stack:null})),rl(e,t,c)}if(V||Oa(e,t,c,!1),r=(c&e.childLanes)!==0,V||r){if(Mo.current!==null)return rl(e,t,c);if(r=K,r!==null&&(a=Et(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Pi(e,a),Pd(r,e,a),Fc;return om(o)||Kd(),rl(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,N=lm(o.nextSibling),ua=t,P=!0,da=null,fa=!1,e!==null&&la(t,e),t=tl(t,a.children),t.flags|=0x8001000,t)}function al(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ea(e.return,t,n)}function ol(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&qo(n)===null&&(t=e),e=e.sibling}return t}function sl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function cl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ll(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Wo.current;if(t.flags&128)return Go(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Go(t,o),i===`backwards`&&e!==null?(cl(e),Ic(e,t,r,n),cl(e)):Ic(e,t,r,n),r=P?$i:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&al(e,n,t);else if(e.tag===19)al(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,cl(t)),sl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&qo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}sl(t,!0,n,null,a,r);break;case`together`:sl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),sl(t,!1,i,n,a,r)}return t.child}function ul(e,t,n){var r=t.pendingProps;return wa(t,t.type,r.value),Ic(e,t,r.children,n),t.child}function dl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Oa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Vi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Vi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function fl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&ka(e)))}function pl(e,t,n){switch(t.tag){case 3:Pe(t,t.stateNode.containerInfo),wa(t,La,e.memoizedState.cache),va();break;case 27:case 5:Ie(t);break;case 4:Pe(t,t.stateNode.containerInfo);break;case 10:wa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Bo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return zo(t),t.flags|=128,null;r=Oa(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?el(e,t,n):(zo(t),e=dl(e,t,n),e===null?null:e.sibling)}zo(t);break;case 19:if(t.flags&128)return ll(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Oa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ll(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Go(t,Wo.current),r)break;return null;case 22:return t.lanes=0,Bc(e,t,n,t.pendingProps);case 24:wa(t,La,e.memoizedState.cache)}return dl(e,t,n)}function ml(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)V=!0;else{if(!fl(e,n)&&!(t.flags&128))return V=!1,pl(e,t,n);V=!!(e.flags&131072)}}else V=!1,P&&t.flags&1048576&&oa(t,$i,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=so(t.elementType),t.type=e,typeof e==`function`)Bi(e)?(r=Tc(e,r),t.tag=1,t=Yc(null,t,e,r,n)):(t.tag=0,t=qc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ue){t.tag=11,t=Lc(null,t,e,r,n);break e}if(a===pe){t.tag=14,t=Rc(null,t,e,r,n);break e}if(a===le){t.tag=10,t.type=e,t=ul(null,t,n);break e}}throw t=Ce(e)||e,Error(i(306,t,``))}}return t;case 0:return qc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Tc(r,t.pendingProps),Yc(e,t,r,a,n);case 3:e:{if(Pe(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,So(e,t),ko(t,r,null,n);var s=t.memoizedState;if(r=s.cache,wa(t,La,r),r!==o.cache&&Da(t,[La],n,!0),Oo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Xc(e,t,r,n);break e}if(r!==a){a=Yi(Error(i(424)),t),ba(a),t=Xc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,N=lm(e.firstChild),ua=t,P=!0,da=null,fa=!0,n=yo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(va(),r===a){t=dl(e,t,n);break e}Ic(e,t,r,n)}t=t.child}return t;case 26:return Kc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:P||(t.stateNode=fp(t.type,t.pendingProps,Me.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ie(t),e===null&&P&&(r=t.stateNode=hm(t.type,t.pendingProps,Me.current),ua=t,fa=!0,a=N,Sp(t.type)?(um=a,N=lm(r.firstChild)):N=a),Ic(e,t,t.pendingProps.children,n),Kc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&P&&((a=r=N)&&(r=rm(r,t.type,t.pendingProps,fa),r===null?a=!1:(t.stateNode=r,ua=t,N=lm(r.firstChild),fa=!1,a=!0)),a||ma(t)),Ie(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=ns(e,t,as,null,null,n),sh._currentValue=a),Kc(e,t),Ic(e,t,r,n),t.child;case 6:return e===null&&P&&((e=n=N)&&(n=im(n,t.pendingProps,fa),n===null?e=!1:(t.stateNode=n,ua=t,N=null,e=!0)),e||ma(t)),null;case 13:return el(e,t,n);case 4:return Pe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=vo(t,null,r,n):Ic(e,t,r,n),t.child;case 11:return Lc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Kc(e,t),Ic(e,t,r,n),t.child;case 8:case 12:return Ic(e,t,t.pendingProps.children,n),t.child;case 10:return ul(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Aa(t),a=ja(a),r=r(a),t.flags|=1,Ic(e,t,r,n),t.child;case 14:return Rc(e,t,t.type,t.pendingProps,n);case 15:return zc(e,t,t.type,t.pendingProps,n);case 19:return ll(e,t,n);case 31:return Gc(e,t,n);case 22:return Bc(e,t,n,t.pendingProps);case 24:return Aa(t),r=ja(La),e===null?(a=Qa(),a===null&&(a=K,o=Ra(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},xo(t),wa(t,La,a)):((e.lanes&n)!==0&&(So(e,t),ko(t,null,null,n),Oo()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,wa(t,La,r),r!==a.cache&&Da(t,[La],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),wa(t,La,r))),Ic(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:P&&sa(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Kc(e,t),Ic(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function hl(e){e.flags|=4}function gl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw co=io,no}}else e.flags&=-16777217}function _l(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw co=io,no}}function vl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:bt(),e.lanes|=t,dd|=t)}function yl(e,t){if(!P)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function bl(e,t,n){var r=t.pendingProps;switch(ca(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ta(La),Fe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(_a(t)?hl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ya())),H(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(hl(t),o===null?(H(t),gl(t,a,null,r,n)):(H(t),_l(t,o))):o?o===e.memoizedState?(H(t),t.flags&=-16777217):(hl(t),H(t),_l(t,o)):(e=e.memoizedProps,e!==r&&hl(t),H(t),gl(t,a,e,r,n)),null;case 27:if(Le(t),n=Me.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),t.subtreeFlags&=-33554433,null}e=Ae.current,_a(t)?ha(t,e):(e=hm(a,r,n),t.stateNode=e,hl(t))}return H(t),t.subtreeFlags&=-33554433,null;case 5:if(Le(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),t.subtreeFlags&=-33554433,null}if(o=Ae.current,_a(t))ha(t,o);else{var s=lp(Me.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Mt]=t,o[Nt]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&hl(t)}}return H(t),t.subtreeFlags&=-33554433,gl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Me.current,_a(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=ua,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Mt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ma(t,!0)}else e=lp(e).createTextNode(r),e[Mt]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=_a(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Mt]=t}else va(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=ya(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Uo(t),t):(Uo(t),null);if(t.flags&128)throw Error(i(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=_a(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Mt]=t}else va(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),a=!1}else a=ya(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Uo(t),t):(Uo(t),null)}return Uo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),vl(t,t.updateQueue),H(t),null);case 4:return Fe(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,H(t),null;case 10:return Ta(t.type),H(t),null;case 19:if(Ko(t),r=t.memoizedState,r===null)return H(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)yl(r,!1);else{if(od!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=qo(e),o!==null){for(t.flags|=128,yl(r,!1),e=o.updateQueue,t.updateQueue=e,vl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Hi(n,e),n=n.sibling;return Go(t,Wo.current&1|2),P&&aa(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Xe()>_d&&(t.flags|=128,a=!0,yl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=qo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,vl(t,e),yl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!P)return H(t),null}else 2*Xe()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,a=!0,yl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Xe(),e.sibling=null,o=Wo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||P?Go(t,o):(n=o,O(Lo,t),O(Wo,n),Ro===null&&(Ro=t)),P&&aa(t,r.treeForkCount),e}return H(t),null;case 22:case 23:return Uo(t),Io(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),n=t.updateQueue,n!==null&&vl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&ke(Za),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ta(La),H(t),null;case 25:return null;case 30:return t.flags|=33554432,H(t),null}throw Error(i(156,t.tag))}function xl(e,t){switch(ca(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ta(La),Fe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Le(t),null;case 31:if(t.memoizedState!==null){if(Uo(t),t.alternate===null)throw Error(i(340));va()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Uo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));va()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ko(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Fe(),null;case 10:return Ta(t.type),null;case 22:case 23:return Uo(t),Io(),e!==null&&ke(Za),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ta(La),null;default:return null}}function Sl(e,t){switch(ca(t),t.tag){case 3:Ta(La),Fe();break;case 26:case 27:case 5:Le(t);break;case 4:Fe();break;case 31:t.memoizedState!==null&&Uo(t);break;case 13:Uo(t);break;case 19:Ko(t);break;case 10:Ta(t.type);break;case 22:case 23:Uo(t),Io(),e!==null&&ke(Za);break;case 24:Ta(La)}}function Cl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function wl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Tl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{jo(t,n)}catch(t){Z(e,e.return,t)}}}function El(e,t,n){n.props=Tc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Dl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=wi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Ol(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function kl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Al(e){for(var t=e.return;t!==null&&(Nl(t)&&em(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function jl(e){for(var t=e.return;t!==null&&(Nl(t)&&tm(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function Ml(e){return e.tag===5||e.tag===3||e.tag===27}function Nl(e){return e&&e.tag===7&&e.stateNode!==null}function Pl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Fl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Nt]=t}catch(t){Z(e,e.return,t)}}function Il(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Ll(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Il(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Rl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=En)),kl(e,r),A=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Rl(e,t,n,r),e=e.sibling;e!==null;)Rl(e,t,n,r),e=e.sibling}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),kl(e,r),A=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Mt]=e,t[Nt]=n}catch(t){Z(e,e.return,t)}}var Vl=!1,Hl=null;function Ul(e){(e.tag===30||e.subtreeFlags&33554432)&&(Vl=!0)}var Wl=null;function Gl(){var e=Wl;return Wl=null,e}var Kl=0;function ql(e,t,n,r,i){return Kl=0,Jl(e.child,t,n,r,i)}function Jl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Vl=!0,Tp(o,Kl===0?t:t+`_`+Kl,n),Kl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Jl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Yl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Yl(e.child,t),e=e.sibling}function Xl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Xl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Ei(t.default,t.share),t!==`none`&&(ql(e,n,t,null,!1)||Yl(e.child,!1))}e=e.sibling}}function Zl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=wi(r,n),a=Ei(r.default,n.paired?r.share:r.enter);a===`none`?Xl(e):ql(e,i,a,null,!1)?(Xl(e),n.paired||t||Nd(e,r.onEnter)):Yl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e,t),e=e.sibling;else Xl(e)}function Ql(e){if(Hl!==null&&Hl.size!==0){var t=Hl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Ei(n.default,n.share);if(a!==`none`&&(ql(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Yl(e.child,!1)),t.delete(r),t.size===0)break}}}Ql(e)}e=e.sibling}}}function $l(e){if(e.tag===30){var t=e.memoizedProps,n=wi(t,e.stateNode),r=Hl===null?void 0:Hl.get(n),i=Ei(t.default,r===void 0?t.exit:t.share);i!==`none`&&(ql(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Hl.delete(n),Nd(e,t.onShare)):Yl(e.child,!1)),Hl!==null&&Ql(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)$l(e),e=e.sibling;else Hl!==null&&Ql(e)}function eu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=wi(t,e.stateNode);t=Ei(t.default,t.update),e.flags&=-5,t!==`none`&&ql(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&eu(e);e=e.sibling}}function tu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Yl(e.child,!1))}tu(e)}e=e.sibling}}function nu(e){if(e.tag===30)e.stateNode.paired=null,Yl(e.child,!1),tu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)nu(e),e=e.sibling;else tu(e)}function ru(e){for(e=e.child;e!==null;)e.tag===30?Yl(e.child,!1):e.subtreeFlags&33554432&&ru(e),e=e.sibling}function iu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Kl<a.length){var l=a[Kl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Kl===0?n:n+`_`+Kl,i),s&&e.flags&4||(Wl===null&&(Wl=[]),Wl.push(c,Kl===0?r:r+`_`+Kl,t.memoizedProps)),Kl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:iu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function au(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=wi(n,r),a=Ei(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Kl=0,i=iu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&au(e,t);e=e.sibling}}var ou=!1,U=!1,su=!1,cu=!1,lu=typeof WeakSet==`function`?WeakSet:Set,uu=null,du=!1,fu=!1,pu=!1,mu=!1;function hu(e,t,n){if(e=e.containerInfo,sp=gh,e=ei(e),ti(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,uu=t,t=n?9270:1024;uu!==null;){if(e=uu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&$l(r[a]);if(e.alternate===null&&e.flags&2)n&&Ul(e),gu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&$l(r),gu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Ul(e),gu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,uu=r):(n&&eu(e),gu(n))}}Hl=null}function gu(e){for(;uu!==null;){var t=uu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Tc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=wi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Ei(a.default,a.update),a!==`none`&&ql(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,uu=r;break}uu=t.return}}function _u(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Iu(e,n),r&4&&Cl(5,n);break;case 1:if(Iu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Tc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Tl(n),r&512&&Dl(n,n.return);break;case 3:if(Iu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{jo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Bl(n);case 26:case 5:Iu(e,n),t===null&&r&4&&Pl(n),r&512&&Dl(n,n.return);break;case 12:Iu(e,n);break;case 31:Iu(e,n),r&4&&Tu(e,n);break;case 13:Iu(e,n),r&4&&Eu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||ou,!r){var a=t!==null&&t.memoizedState!==null||U;t=ou,i=U,ou=r,(U=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Ru(e,n,r)):Iu(e,n),ou=t,U=i}break;case 30:Iu(e,n),r&512&&Dl(n,n.return);break;case 7:r&512&&Dl(n,n.return);default:Iu(e,n)}}function vu(e,t){for(e=e.child;e!==null;)yu(e,t),e=e.sibling}function yu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}bu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,A=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&vu(e,t);break;default:vu(e,t)}}function bu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:yu(n,r);break e;case 22:n.memoizedState===null&&bu(n,r);break e;default:bu(n,r)}}e=e.sibling}}function xu(e){var t=e.alternate;t!==null&&(e.alternate=null,xu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Bt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,Su=!1;function Cu(e,t,n){for(n=n.child;n!==null;)wu(e,t,n),n=n.sibling}function wu(e,t,n){if(ot&&typeof ot.onCommitFiberUnmount==`function`)try{ot.onCommitFiberUnmount(at,n)}catch{}switch(n.tag){case 26:U||Ol(n,t),Cu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!U&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:U||Ol(n,t),jl(n);var r=W,i=Su;Sp(n.type)&&(W=n.stateNode,Su=!1),Cu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),W=r,Su=i;break;case 5:U||Ol(n,t),jl(n);case 6:if(n.tag===6&&jl(n),r=W,i=Su,W=null,Cu(e,t,n),W=r,Su=i,W!==null){if(Su)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}}break;case 18:W!==null&&(Su?(e=W,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(W,n.stateNode));break;case 4:r=W,i=Su,W=n.stateNode.containerInfo,Su=!0,Cu(e,t,n),W=r,Su=i;break;case 0:case 11:case 14:case 15:wl(2,n,t),U||wl(4,n,t),Cu(e,t,n);break;case 1:U||(Ol(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&El(n,t,r)),Cu(e,t,n);break;case 21:Cu(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,Cu(e,t,n),U=r;break;case 30:Ol(n,t),Cu(e,t,n);break;case 7:U||Ol(n,t),Cu(e,t,n);break;default:Cu(e,t,n)}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Du(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new lu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new lu),t;default:throw Error(i(435,e.tag))}}function Ou(e,t){var n=Du(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function ku(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){W=l.stateNode,Su=!1;break e}break;case 5:W=l.stateNode,Su=!1;break e;case 3:case 4:W=l.stateNode.containerInfo,Su=!0;break e}l=l.return}if(W===null)throw Error(i(160));wu(s,c,o),W=null,Su=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ju(t,e,n),t=t.sibling}var Au=null;function ju(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}ku(t,e,n),Mu(e),a&4&&(wl(3,e,e.return),Cl(3,e),wl(5,e,e.return));break;case 1:ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),a&64&&ou&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Au,ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(ou)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Rt]||r[Mt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[Mt]=e,Gt(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Mt]=e,Gt(r),t=r}e.stateNode=t}}else ou||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Fl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||U||t.parentNode.removeChild(t)):a.count--,n===null?ou||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),r!==null&&a&4&&Fl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=su,su=!1,ku(t,e,n),su=o,Mu(e),a&512&&(U||r===null||Ol(r,r.return)),e.flags&32){t=e.stateNode;try{vn(t,``),A=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Fl(e,t,r===null?t:r.memoizedProps)),a&1024&&(cu=!0);break;case 6:if(ku(t,e,n),Mu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,A=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(A=!1,Wm=null,o=Au,Au=bm(t.containerInfo),ku(t,e,n),Au=o,Mu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}cu&&(cu=!1,Nu(e)),A=!1;break;case 4:a=su,su=ou,r=tn(),o=Au,Au=bm(e.stateNode.containerInfo),ku(t,e,n),Mu(e),Au=o,A&&fu&&(pu=!0),A=r,su=a;break;case 12:ku(t,e,n),Mu(e);break;case 31:ku(t,e,n),Mu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 13:ku(t,e,n),Mu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Xe()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=ou,l=U,u=su;ou=c||o,su=u||o,U=l||s,ku(t,e,n),U=l,su=u,ou=c,Mu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||ou||U||(t=s||U,n=ou,r=U,ou=o||ou,U=t,Lu(e,2),ou=n,U=r),!o&&su||vu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ou(e,n))));break;case 19:ku(t,e,n),Mu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 30:a&512&&(U||r===null||Ol(r,r.return)),a=tn(),o=fu,s=(n&335544064)===n,c=e.memoizedProps,fu=s&&Ei(c.default,c.update)!==`none`,ku(t,e,n),Mu(e),s&&r!==null&&A&&(e.flags|=4),fu=o,A=a;break;case 21:break;case 7:a&512&&(U||r===null||Ol(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:ku(t,e,n),Mu(e)}}function Mu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Il(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Nl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Ml(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;zl(e,Ll(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(vn(l,``),n.flags&=-33),zl(e,Ll(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Rl(e,Ll(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Nu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Nu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Pu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Fu(t,e),t=t.sibling;else au(t,!1)}function Fu(e,t){var n=e.alternate;if(n===null)Zl(e,!1);else switch(e.tag){case 3:if(mu=du=!1,Gl(),Pu(t,e),!du&&!pu){if(e=Wl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),mu=!0}Wl=null;break;case 5:Pu(t,e);break;case 4:r=du,du=!1,Pu(t,e),du&&(pu=!0),du=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Pu(t,e):Zl(e,!1));break;case 30:r=du,i=Gl(),du=!1,Pu(t,e),du&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=wi(a,o),o=wi(n.memoizedProps,o);var s=Ei(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Kl=0,t=iu(e,n,t,o,s,a,!0),Kl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Wl=i):i!==null&&(i.push.apply(i,Wl),Wl=i),du=e.flags&32?!0:r;break;default:Pu(t,e)}}function Iu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_u(e,t.alternate,t),t=t.sibling}function Lu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:wl(4,n,n.return),Lu(n,r);break;case 1:Ol(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&El(n,n.return,i),Lu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Ol(n,n.return),n.tag!==5&&n.tag!==27||jl(n),Lu(n,r);break;case 6:jl(n);break;case 26:Ol(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||U||i.parentNode.removeChild(i),Lu(n,r);break;case 22:n.memoizedState===null&&Lu(n,r);break;case 30:Ol(n,n.return),Lu(n,r);break;case 7:Ol(n,n.return);default:Lu(n,r)}e=e.sibling}}function Ru(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Ru(i,a,n),Cl(4,a);break;case 1:if(Ru(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Ao(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Tl(a),Dl(a,a.return);break;case 27:n&2&&Bl(a);case 5:a.tag!==5&&a.tag!==27||Al(a),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 6:Al(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||ou||Km(bm(c.ownerDocument),a.type,c),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 12:Ru(i,a,n);break;case 31:Ru(i,a,n),s&&o&4&&Tu(i,a);break;case 13:Ru(i,a,n),s&&o&4&&Eu(i,a);break;case 22:a.memoizedState===null&&Ru(i,a,n),Dl(a,a.return);break;case 30:Ru(i,a,n),Dl(a,a.return);break;case 7:Dl(a,a.return);default:Ru(i,a,n)}t=t.sibling}}function zu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&za(n))}function Bu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&za(e))}function Vu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Hu(e,t,n,r),t=t.sibling;else i&&ru(t)}function Hu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&nu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Vu(e,t,n,r),a&2048&&Cl(9,t);break;case 1:Vu(e,t,n,r);break;case 3:Vu(e,t,n,r),i&&mu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&za(a)));break;case 12:if(a&2048){Vu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Vu(e,t,n,r);break;case 31:case 13:Vu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&nu(t),o._visibility&2?Vu(e,t,n,r):(o._visibility|=2,Uu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&nu(s),o._visibility&2?Vu(e,t,n,r):Wu(e,t)),a&2048&&zu(s,t);break;case 24:Vu(e,t,n,r),a&2048&&Bu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Yl(a.child,!0),Yl(t.child,!0))),Vu(e,t,n,r);break;default:Vu(e,t,n,r)}}function Uu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Uu(a,o,s,c,i),Cl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Uu(a,o,s,c,i)):u._visibility&2?Uu(a,o,s,c,i):Wu(a,o),i&&l&2048&&zu(o.alternate,o);break;case 24:Uu(a,o,s,c,i),i&&l&2048&&Bu(o.alternate,o);break;default:Uu(a,o,s,c,i)}t=t.sibling}}function Wu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Wu(n,r),i&2048&&zu(r.alternate,r);break;case 24:Wu(n,r),i&2048&&Bu(r.alternate,r);break;default:Wu(n,r)}t=t.sibling}}var Gu=8192;function Ku(e,t,n){if(e.subtreeFlags&Gu)for(e=e.child;e!==null;)qu(e,t,n),e=e.sibling}function qu(e,t,n){switch(e.tag){case 26:Ku(e,t,n),e.flags&Gu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Au,e.memoizedState,e.memoizedProps));break;case 5:Ku(e,t,n),e.flags&Gu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Au;Au=bm(e.stateNode.containerInfo),Ku(e,t,n),Au=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Gu,Gu=16777216,Ku(e,t,n),Gu=r):Ku(e,t,n));break;case 30:if((e.flags&Gu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Hl===null&&(Hl=new Map),Hl.set(r,i)}Ku(e,t,n);break;default:Ku(e,t,n)}}function Ju(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Yu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Xu(e),e=e.sibling}function Xu(e){switch(e.tag){case 0:case 11:case 15:Yu(e),e.flags&2048&&wl(9,e,e.return);break;case 3:case 12:Yu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Zu(e)):Yu(e);break;default:Yu(e)}}function Zu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:wl(8,t,t.return),Zu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Zu(t));break;default:Zu(t)}e=e.sibling}}function Qu(e,t){for(;uu!==null;){var n=uu;switch(n.tag){case 0:case 11:case 15:wl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:za(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,uu=r;else for(n=e;uu!==null;){r=uu;var i=r.sibling,a=r.return;if(xu(r),r===n){uu=null;break}if(i!==null){i.return=a,uu=i;break}uu=a}}}var $u={getCacheForType:function(e){var t=ja(La),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ja(La).controller.signal}},ed=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,td=null,nd=!1,rd=!1,id=!1,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return G&2&&J!==0?J&-J:E.T===null?kt():Pf()}function Md(){if(ud===0){if(!(J&536870912)||P){var e=pt;pt<<=1,!(pt&3932160)&&(pt=262144),ud=e}else ud=536870912}return e=Lo.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(wi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,J,ud,!1)),St(e,n),G&2&&e===K||(e===K&&(!(G&2)&&(cd|=n),od===4&&Rd(e,J,ud,!1)),Ef(e))}function Fd(e,t,n){if(G&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||_t(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){rd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(id&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,a=4;break e}o=pd,pd=a,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!nd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=hd+300-Xe(),10<a)){if(Rd(r,t,ud,!nd),gt(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,nd,o,`Throttled`,-0,0),a);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,nd,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:En},Hl=null,qu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Xe():(a&4194048)===a?gd-Xe():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Jr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=vt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-ct(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&wt(e,n,t)}function zd(){return G&6?!0:(Df(0,!1),!1)}function Bd(){if(q!==null){if(Y===0)var e=q.return;else e=q,Ca=Sa=null,cs(e),fo=null,po=0,e=q;for(;e!==null;)Sl(e.alternate,e),e=e.return;q=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),K=e,q=n=Vi(e.current,null),J=t,Y=0,td=null,nd=!1,rd=_t(e,t),id=!1,dd=ud=ld=cd=sd=od=0,pd=fd=null,md=!1,ad=vt(e,t),ji(),n}function Hd(e,t){F=null,E.H=_c,t===to||t===ro?(t=lo(),Y=3):t===no?(t=lo(),Y=4):Y=t===Fc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,td=t,q===null&&(od=1,kc(e,Yi(t,e.current)))}function Ud(){var e=Lo.current;return e===null?!0:(J&4194048)===J?Ro===null:(J&62914560)===J||J&536870912?e===Ro:!1}function Wd(){var e=E.H;return E.H=_c,e===null?_c:e}function Gd(){var e=E.A;return E.A=$u,e}function Kd(){od=4,nd||(J&4194048)!==J&&Lo.current!==null||(rd=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||K===null||Rd(K,J,ud,!1)}function qd(e,t,n){var r=G;G|=2;var i=Wd(),a=Gd();(K!==e||J!==t)&&(vd=null,Vd(e,t)),t=!1;var o=od;e:do try{if(Y!==0&&q!==null){var s=q,c=td;switch(Y){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Lo.current===null&&(t=!0);var l=Y;if(Y=0,td=null,$d(e,s,c,l),n&&rd){o=0;break e}break;default:l=Y,Y=0,td=null,$d(e,s,c,l)}}Jd(),o=od;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,Ca=Sa=null,G=r,E.H=i,E.A=a,q===null&&(K=null,J=0,ji()),o}function Jd(){for(;q!==null;)Zd(q)}function Yd(e,t){var n=G;G|=2;var r=Wd(),a=Gd();K!==e||J!==t?(vd=null,_d=Xe()+500,Vd(e,t)):rd=_t(e,t);e:do try{if(Y!==0&&q!==null){t=q;var o=td;t:switch(Y){case 1:Y=0,td=null,$d(e,t,o,1);break;case 2:case 9:if(ao(o)){Y=0,td=null,Qd(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),Ef(e)},o.then(t,t);break e;case 3:Y=7;break e;case 4:Y=5;break e;case 7:ao(o)?(Y=0,td=null,Qd(t)):(Y=0,td=null,$d(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Ym(s):c.stateNode.complete){Y=0,td=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,ef(u))}break t}}Y=0,td=null,$d(e,t,o,5);break;case 6:Y=0,td=null,$d(e,t,o,6);break;case 8:Bd(),od=6;break e;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return Ca=Sa=null,E.H=r,E.A=a,G=n,q===null?(K=null,J=0,ji(),od):0}function Xd(){for(;q!==null&&!Je();)Zd(q)}function Zd(e){var t=ml(e.alternate,e,ad);e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Jc(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=Jc(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:cs(t);var r=t;r===ua&&(P?(ga(r),r.tag===5&&r.stateNode!=null&&(N=r.stateNode)):(ga(r),P=!0));default:Sl(n,t),t=q=Hi(t,ad),t=ml(n,t,ad)}e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function $d(e,t,n,r){Ca=Sa=null,cs(t),fo=null,po=0;var i=t.return;try{if(Pc(e,i,t,n,J)){od=1,kc(e,Yi(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;od=1,kc(e,Yi(n,e.current)),q=null;return}t.flags&32768?(P||r===1?e=!0:rd||J&536870912?e=!1:(nd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Lo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,nd);return}e=t.return;var n=bl(t.alternate,t,ad);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);od===0&&(od=5)}function tf(e,t){do{var n=xl(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);od=6,q=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===K&&(q=K=null,J=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Ai,Ct(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ha(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(et,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Vl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=E.T,E.T=null,i=D.p,D.p=2,a=G,G|=4;try{hu(e,t,n)}finally{G=a,D.p=i,E.T=r}}X=1,Vl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Fu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=E.T,E.T=null;var i=D.p;D.p=2;var a=G;G|=4;try{fu=pu=!1,ju(t,e,n),n=cp;var o=ei(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&$r(s.ownerDocument.documentElement,s)){if(c!==null&&ti(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Qr(s,h),v=Qr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{G=a,D.p=i,E.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=G;G|=4;try{_u(e,t.alternate,t)}finally{G=i,D.p=r,E.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Ye();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),Ot(r),n=n.stateNode,ot&&typeof ot.onCommitFiberRoot==`function`)try{ot.onCommitFiberRoot(at,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=E.T,a=D.p,D.p=2,E.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{E.T=n,D.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,za(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Ot(Sd),r=E.T,a=D.p;try{D.p=32>n?32:n,E.T=null,n=wd,wd=null;var o=bd,s=Sd;if(X=0,xd=bd=null,Sd=0,G&6)throw Error(i(331));var c=G;if(G|=4,Xu(o.current),Hu(o,o.current,s,n),G=c,Df(0,!1),ot&&typeof ot.onPostCommitFiberRoot==`function`)try{ot.onPostCommitFiberRoot(at,o)}catch{}return!0}finally{D.p=a,E.T=r,uf(e,t)}}function pf(e,t,n){t=Yi(n,t),t=jc(e.stateNode,t,2),e=wo(e,t,2),e!==null&&(St(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Yi(n,e),n=Mc(2),r=wo(t,n,2),r!==null&&(Nc(n,r,t,e),St(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new ed;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(id=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(od===4||od===3&&(J&62914560)===J&&300>Xe()-hd?G&2?ld|=n:Vd(e,0):ld|=n,dd===J&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=bt()),e=Pi(e,t),e!==null&&(St(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ke(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-ct(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=J,a=gt(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||_t(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Xe(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-ct(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=yt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=gt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&qe(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||_t(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&qe(r),Ot(n)){case 2:case 8:n=$e;break;case 32:n=et;break;case 268435456:n=nt;break;default:n=et}return r=jf.bind(null,e),n=Ke(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&qe(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=J;return r=gt(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Xe()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){G&6?Ke(Qe,Of):kf()})}function Pf(){if(Tf===0){var e=Ga;e===0&&(e=ft,ft<<=1,!(ft&261888)&&(ft=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Tn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Nt]||null).action),o=r.submitter;o&&(t=(t=o[Nt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Kn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);rc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),rc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<xi.length;Lf++){var Rf=xi[Lf];Si(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Si(pi,`onAnimationEnd`),Si(mi,`onAnimationIteration`),Si(hi,`onAnimationStart`),Si(`dblclick`,`onDoubleClick`),Si(`focusin`,`onFocus`),Si(`focusout`,`onBlur`),Si(gi,`onTransitionRun`),Si(_i,`onTransitionStart`),Si(vi,`onTransitionCancel`),Si(yi,`onTransitionEnd`),Xt(`onMouseEnter`,[`mouseout`,`mouseover`]),Xt(`onMouseLeave`,[`mouseout`,`mouseover`]),Xt(`onPointerEnter`,[`pointerout`,`pointerover`]),Xt(`onPointerLeave`,[`pointerout`,`pointerover`]),Yt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Yt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Yt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Yt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Yt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Yt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Di(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Di(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[k];n===void 0&&(n=t[k]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,qt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!In||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Vt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}Nn(function(){var r=a,i=On(n),s=[];e:{var c=bi.get(e);if(c!==void 0){var l=Kn,u=e;switch(e){case`keypress`:if(Hn(n)===0)break e;case`keydown`:case`keyup`:l=ur;break;case`focusin`:u=`focus`,l=tr;break;case`focusout`:u=`blur`,l=tr;break;case`beforeblur`:case`afterblur`:l=tr;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=$n;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=er;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=pr;break;case pi:case mi:case hi:l=nr;break;case yi:l=mr;break;case`scroll`:case`scrollend`:l=Jn;break;case`wheel`:l=hr;break;case`copy`:case`cut`:case`paste`:l=rr;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=dr;break;case`submit`:l=fr;break;case`toggle`:case`beforetoggle`:l=gr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Pn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==Dn&&(u=n.relatedTarget||n.fromElement)&&(Vt(u)||u[Pt]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Vt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=$n,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=dr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Ut(c),h=l==null?u:Ut(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Vt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?te(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?Ut(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Ir;else if(Ar(c)){if(Lr)_=Kr;else{_=Wr;var v=Ur}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Sn(r.elementType)&&(_=Ir):_=Gr;if(_&&=_(e,r)){jr(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?Ut(r):window,e){case`focusin`:(Ar(v)||v.contentEditable===`true`)&&(ri=v,ii=r,ai=null);break;case`focusout`:ai=ii=ri=null;break;case`mousedown`:oi=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:oi=!1,si(s,n,i);break;case`selectionchange`:if(ni)break;case`keydown`:case`keyup`:si(s,n,i)}var y;if(vr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Er?wr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(xr&&n.locale!==`ko`&&(Er||b!==`onCompositionStart`?b===`onCompositionEnd`&&Er&&(y=Vn()):(Rn=i,zn=`value`in Rn?Rn.value:Rn.textContent,Er=!0)),v=Jf(r,b),0<v.length&&(b=new ir(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=Tr(n),y!==null&&(b.data=y)))),(y=br?Dr(e,n):Or(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new ir(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Pn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Pn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Pn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Pn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||vn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&vn(e,``+r);else return;break;case`className`:rn(e,`class`,r);break;case`tabIndex`:rn(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:rn(e,n,r);break;case`style`:xn(e,r,o);return;case`data`:if(t!==`object`){rn(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Tn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Tn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=En);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Tn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),nn(e,`popover`,r);break;case`xlinkActuate`:j(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:j(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:j(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:j(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:j(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:j(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:j(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:j(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:j(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:nn(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=Cn.get(n)||n,nn(e,n,r);else return}A=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:xn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)vn(e,r);else if(typeof r==`number`||typeof r==`bigint`)vn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=En);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Jt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Nt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}A=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):nn(e,n,r)}return}A=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}pn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&hn(e,!!r,n,!0):hn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}_n(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(Sn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(A=!0),o=m;break;case`name`:m!==f&&(A=!0),a=m;break;case`checked`:m!==f&&(A=!0),u=m;break;case`defaultChecked`:m!==f&&(A=!0),d=m;break;case`value`:m!==f&&(A=!0),s=m;break;case`defaultValue`:m!==f&&(A=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}fn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(A=!0),p=o;break;case`defaultValue`:o!==l&&(A=!0),c=o;break;case`multiple`:o!==l&&(A=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?hn(e,!!n,n?[]:``,!1):hn(e,!!n,t,!0)):hn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(A=!0),p=a;break;case`defaultValue`:a!==o&&(A=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}gn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(A=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Sn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Mt]=r,n[Nt]=t,np(n,e,t),Gt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Rt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:T({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Vt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=te(n,a,w),t===null?t=!1:(h(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=te(r,a,w),t===null?t=!1:(h(t,!0,ee,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Bt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Rt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===En&&(e.onclick=null),Bt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Bt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=D.d;D.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Ht(e);t!==null&&t.tag===5&&t.type===`form`?ac(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=dn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Gt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+dn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+dn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+dn(n.imageSizes)+`"]`)):i+=`[href="`+dn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=T({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[zt]=!0,o.onload=o.onerror=function(){Kt(o)}),Gt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+dn(r)+`"][href="`+dn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=T({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Gt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Wt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=T({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Gt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Wt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Gt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Wt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Gt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Me.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Wt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Wt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Wt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+dn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return T({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[zt]){r.loading=1;return}}else t=e.createElement(`link`),t[zt]=!0,t.onload=t.onerror=Kt.bind(null,t),np(t,`link`,n),Gt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+dn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+dn(n.href)+`"]`);if(r)return t.instance=r,Gt(r),r;var a=T({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Gt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Gt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Gt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Gt(a),a):(r=n,(a=vm.get(o))&&(r=T({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Gt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Rt]||a[Mt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Gt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Gt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:le,Provider:null,Consumer:null,_currentValue:Te,_currentValue2:Te,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xt(0),this.hiddenUpdates=xt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=zi(3,null,null,t),e.current=a,a.stateNode=e,t=Ra(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},xo(a),e}function uh(e){return e?e=Li:Li}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=Co(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=wo(e,r,t),n!==null&&(Pd(n,e,t),To(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Pi(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Dt(t);var n=Pi(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=2,yh(e,t,n,r)}finally{D.p=a,E.T=i}}function vh(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=8,yh(e,t,n,r)}finally{D.p=a,E.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ht(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=ht(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-ct(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(G&6)&&(_d=Xe()+500,Df(0,!1))}}break;case 31:case 13:s=Pi(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=On(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Vt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ze()){case Qe:return 2;case $e:return 8;case et:case tt:return 32;case nt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ht(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Vt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,At(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,At(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Dn=r,n.target.dispatchEvent(r),Dn=null}else return t=Ht(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ht(n);a!==null&&(e.splice(t,3),t-=3,rc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Nt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Nt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Pt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=kt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));D.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:E,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{at=Jh.inject(qh),ot=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Ec,s=Dc,c=Oc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Pt]=t.current,Wf(e),new Wh(t)},e.hydrateRoot=function(e,t,n){if(!a(e))throw Error(i(299));var r=!1,o=``,s=Ec,c=Dc,l=Oc,u=null;return n!=null&&(!0===n.unstable_strictMode&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(u=n.formState)),t=lh(e,1,!0,t,n??null,r,o,u,s,c,l,Uh),t.context=uh(null),n=t.current,r=jd(),r=Dt(r),o=Co(r),o.callback=null,wo(n,o,r),n=r,t.current.lanes=n,St(t,n),Ef(t),e[Pt]=t.current,Wf(e),new Gh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u());m();var v=g();function y(){return y=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},y.apply(null,arguments)}var b;(function(e){e.Pop=`POP`,e.Push=`PUSH`,e.Replace=`REPLACE`})(b||={});var x=`popstate`;function S(e){e===void 0&&(e={});function t(e,t){let{pathname:n,search:r,hash:i}=e.location;return T(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)}function n(e,t){return typeof t==`string`?t:ne(t)}return ie(t,n,null,e)}function C(e,t){if(e===!1||e==null)throw Error(t)}function ee(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function w(){return Math.random().toString(36).substr(2,8)}function te(e,t){return{usr:e.state,key:e.key,idx:t}}function T(e,t,n,r){return n===void 0&&(n=null),y({pathname:typeof e==`string`?e:e.pathname,search:``,hash:``},typeof t==`string`?re(t):t,{state:n,key:t&&t.key||r||w()})}function ne(e){let{pathname:t=`/`,search:n=``,hash:r=``}=e;return n&&n!==`?`&&(t+=n.charAt(0)===`?`?n:`?`+n),r&&r!==`#`&&(t+=r.charAt(0)===`#`?r:`#`+r),t}function re(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function ie(e,t,n,r){r===void 0&&(r={});let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=b.Pop,c=null,l=u();l??(l=0,o.replaceState(y({},o.state,{idx:l}),``));function u(){return(o.state||{idx:null}).idx}function d(){s=b.Pop;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=b.Push;let r=T(h.location,e,t);n&&n(r,e),l=u()+1;let d=te(r,l),f=h.createHref(r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=b.Replace;let r=T(h.location,e,t);n&&n(r,e),l=u();let i=te(r,l),d=h.createHref(r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){let t=i.location.origin===`null`?i.location.href:i.location.origin,n=typeof e==`string`?e:ne(e);return n=n.replace(/ $/,`%20`),C(t,`No window.location.(origin|href) available to create URL for href: `+n),new URL(n,t)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(x,d),c=e,()=>{i.removeEventListener(x,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}var ae;(function(e){e.data=`data`,e.deferred=`deferred`,e.redirect=`redirect`,e.error=`error`})(ae||={});function oe(e,t,n){return n===void 0&&(n=`/`),se(e,t,n,!1)}function se(e,t,n,r){let i=we((typeof t==`string`?re(t):t).pathname||`/`,n);if(i==null)return null;let a=ce(e);ue(a);let o=null,s=Ce(i);for(let e=0;o==null&&e<a.length;++e)o=be(a[e],s,r);return o}function ce(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r=``);let i=(e,i,a)=>{let o={relativePath:a===void 0?e.path||``:a,caseSensitive:e.caseSensitive===!0,childrenIndex:i,route:e};o.relativePath.startsWith(`/`)&&(C(o.relativePath.startsWith(r),`Absolute route path "`+o.relativePath+`" nested under path "`+r+`" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),o.relativePath=o.relativePath.slice(r.length));let s=O([r,o.relativePath]),c=n.concat(o);e.children&&e.children.length>0&&(C(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "`+s+`".`),ce(e.children,t,c,s)),(e.path!=null||e.index)&&t.push({path:s,score:ve(s,e.index),routesMeta:c})};return e.forEach((e,t)=>{var n;if(e.path===``||!((n=e.path)!=null&&n.includes(`?`)))i(e,t);else for(let n of le(e.path))i(e,t,n)}),t}function le(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=le(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function ue(e){e.sort((e,t)=>e.score===t.score?ye(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var de=/^:[\w-]+$/,fe=3,pe=2,me=1,he=10,ge=-2,_e=e=>e===`*`;function ve(e,t){let n=e.split(`/`),r=n.length;return n.some(_e)&&(r+=ge),t&&(r+=pe),n.filter(e=>!_e(e)).reduce((e,t)=>e+(de.test(t)?fe:t===``?me:he),r)}function ye(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function be(e,t,n){n===void 0&&(n=!1);let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u=xe({path:s.relativePath,caseSensitive:s.caseSensitive,end:c},l),d=s.route;if(!u&&c&&n&&!r[r.length-1].route.index&&(u=xe({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!u)return null;Object.assign(i,u.params),o.push({params:i,pathname:O([a,u.pathname]),pathnameBase:Ae(O([a,u.pathnameBase])),route:d}),u.pathnameBase!==`/`&&(a=O([a,u.pathnameBase]))}return o}function xe(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=Se(e.path,e.caseSensitive,e.end),i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,t,n)=>{let{paramName:r,isOptional:i}=t;if(r===`*`){let e=s[n]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let c=s[n];return e[r]=i&&!c?void 0:(c||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Se(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),ee(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "`+e+`" will be treated as if it were "`+e.replace(/\*$/,`/*`)+'" because the `*` character must always follow a `/` in the pattern. To get rid of this warning, please change the route path to "'+e.replace(/\*$/,`/*`)+`".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n)=>(r.push({paramName:t,isOptional:n!=null}),n?`/?([^\\/]+)?`:`/([^\\/]+)`));return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Ce(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return ee(!1,`The URL path "`+e+`" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent encoding (`+t+`).`),e}}function we(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function E(e,t){t===void 0&&(t=`/`);let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?re(e):e,a;return n?(n=ke(n),a=n.startsWith(`/`)?D(n.substring(1),`/`):D(n,t)):a=t,{pathname:a,search:je(r),hash:Me(i)}}function D(e,t){let n=t.replace(/\/+$/,``).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Te(e,t,n,r){return`Cannot include a '`+e+"' character in a manually specified `to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the `to."+n+'` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.'}function Ee(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function De(e,t){let n=Ee(e);return t?n.map((e,t)=>t===n.length-1?e.pathname:e.pathnameBase):n.map(e=>e.pathnameBase)}function Oe(e,t,n,r){r===void 0&&(r=!1);let i;typeof e==`string`?i=re(e):(i=y({},e),C(!i.pathname||!i.pathname.includes(`?`),Te(`?`,`pathname`,`search`,i)),C(!i.pathname||!i.pathname.includes(`#`),Te(`#`,`pathname`,`hash`,i)),C(!i.search||!i.search.includes(`#`),Te(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=E(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var ke=e=>e.replace(/\/\/+/g,`/`),O=e=>ke(e.join(`/`)),Ae=e=>e.replace(/\/+$/,``).replace(/^\/*/,`/`),je=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Me=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e;function Ne(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}var Pe=[`post`,`put`,`patch`,`delete`];new Set(Pe);var Fe=[`get`,...Pe];new Set(Fe);function Ie(){return Ie=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Ie.apply(null,arguments)}var Le=_.createContext(null),Re=_.createContext(null),ze=_.createContext(null),Be=_.createContext(null),Ve=_.createContext({outlet:null,matches:[],isDataRoute:!1}),He=_.createContext(null);function Ue(e,t){let{relative:n}=t===void 0?{}:t;!We()&&C(!1);let{basename:r,navigator:i}=_.useContext(ze),{hash:a,pathname:o,search:s}=Xe(e,{relative:n}),c=o;return r!==`/`&&(c=o===`/`?r:O([r,o])),i.createHref({pathname:c,search:s,hash:a})}function We(){return _.useContext(Be)!=null}function Ge(){return!We()&&C(!1),_.useContext(Be).location}function Ke(e){_.useContext(ze).static||_.useLayoutEffect(e)}function qe(){let{isDataRoute:e}=_.useContext(Ve);return e?dt():Je()}function Je(){!We()&&C(!1);let e=_.useContext(Le),{basename:t,future:n,navigator:r}=_.useContext(ze),{matches:i}=_.useContext(Ve),{pathname:a}=Ge(),o=JSON.stringify(De(i,n.v7_relativeSplatPath)),s=_.useRef(!1);return Ke(()=>{s.current=!0}),_.useCallback(function(n,i){if(i===void 0&&(i={}),!s.current)return;if(typeof n==`number`){r.go(n);return}let c=Oe(n,JSON.parse(o),a,i.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:O([t,c.pathname])),(i.replace?r.replace:r.push)(c,i.state,i)},[t,r,o,a,e])}function Ye(){let{matches:e}=_.useContext(Ve),t=e[e.length-1];return t?t.params:{}}function Xe(e,t){let{relative:n}=t===void 0?{}:t,{future:r}=_.useContext(ze),{matches:i}=_.useContext(Ve),{pathname:a}=Ge(),o=JSON.stringify(De(i,r.v7_relativeSplatPath));return _.useMemo(()=>Oe(e,JSON.parse(o),a,n===`path`),[e,o,a,n])}function Ze(e,t){return Qe(e,t)}function Qe(e,t,n,r){!We()&&C(!1);let{navigator:i}=_.useContext(ze),{matches:a}=_.useContext(Ve),o=a[a.length-1],s=o?o.params:{};o&&o.pathname;let c=o?o.pathnameBase:`/`;o&&o.route;let l=Ge(),u;if(t){var d;let e=typeof t==`string`?re(t):t;!(c===`/`||(d=e.pathname)!=null&&d.startsWith(c))&&C(!1),u=e}else u=l;let f=u.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=oe(e,{pathname:p}),h=rt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},s,e.params),pathname:O([c,i.encodeLocation?i.encodeLocation(e.pathname).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:O([c,i.encodeLocation?i.encodeLocation(e.pathnameBase).pathname:e.pathnameBase])})),a,n,r);return t&&h?_.createElement(Be.Provider,{value:{location:Ie({pathname:`/`,search:``,hash:``,state:null,key:`default`},u),navigationType:b.Pop}},h):h}function $e(){let e=ut(),t=Ne(e)?e.status+` `+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null;return _.createElement(_.Fragment,null,_.createElement(`h2`,null,`Unexpected Application Error!`),_.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?_.createElement(`pre`,{style:{padding:`0.5rem`,backgroundColor:`rgba(200,200,200, 0.5)`}},n):null,null)}var et=_.createElement($e,null),tt=class extends _.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error(`React Router caught the following error during render`,e,t)}render(){return this.state.error===void 0?this.props.children:_.createElement(Ve.Provider,{value:this.props.routeContext},_.createElement(He.Provider,{value:this.state.error,children:this.props.component}))}};function nt(e){let{routeContext:t,match:n,children:r}=e,i=_.useContext(Le);return i&&i.static&&i.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=n.route.id),_.createElement(Ve.Provider,{value:t},r)}function rt(e,t,n,r){if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var i;if(!n)return null;if(n.errors)e=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let a=e,o=n?.errors;if(o!=null){let e=a.findIndex(e=>e.route.id&&o?.[e.route.id]!==void 0);!(e>=0)&&C(!1),a=a.slice(0,Math.min(a.length,e+1))}let s=!1,c=-1;if(n&&r&&r.v7_partialHydration)for(let e=0;e<a.length;e++){let t=a[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(c=e),t.route.id){let{loaderData:e,errors:r}=n,i=t.route.loader&&e[t.route.id]===void 0&&(!r||r[t.route.id]===void 0);if(t.route.lazy||i){s=!0,a=c>=0?a.slice(0,c+1):[a[0]];break}}}return a.reduceRight((e,r,i)=>{let l,u=!1,d=null,f=null;n&&(l=o&&r.route.id?o[r.route.id]:void 0,d=r.route.errorElement||et,s&&(c<0&&i===0?(pt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),u=!0,f=null):c===i&&(u=!0,f=r.route.hydrateFallbackElement||null)));let p=t.concat(a.slice(0,i+1)),m=()=>{let t;return t=l?d:u?f:r.route.Component?_.createElement(r.route.Component,null):r.route.element?r.route.element:e,_.createElement(nt,{match:r,routeContext:{outlet:e,matches:p,isDataRoute:n!=null},children:t})};return n&&(r.route.ErrorBoundary||r.route.errorElement||i===0)?_.createElement(tt,{location:n.location,revalidation:n.revalidation,component:d,error:l,children:m(),routeContext:{outlet:null,matches:p,isDataRoute:!0}}):m()},null)}var it=function(e){return e.UseBlocker=`useBlocker`,e.UseRevalidator=`useRevalidator`,e.UseNavigateStable=`useNavigate`,e}(it||{}),at=function(e){return e.UseBlocker=`useBlocker`,e.UseLoaderData=`useLoaderData`,e.UseActionData=`useActionData`,e.UseRouteError=`useRouteError`,e.UseNavigation=`useNavigation`,e.UseRouteLoaderData=`useRouteLoaderData`,e.UseMatches=`useMatches`,e.UseRevalidator=`useRevalidator`,e.UseNavigateStable=`useNavigate`,e.UseRouteId=`useRouteId`,e}(at||{});function ot(e){let t=_.useContext(Le);return!t&&C(!1),t}function st(e){let t=_.useContext(Re);return!t&&C(!1),t}function ct(e){let t=_.useContext(Ve);return!t&&C(!1),t}function lt(e){let t=ct(e),n=t.matches[t.matches.length-1];return!n.route.id&&C(!1),n.route.id}function ut(){let e=_.useContext(He),t=st(at.UseRouteError),n=lt(at.UseRouteError);return e===void 0?t.errors?.[n]:e}function dt(){let{router:e}=ot(it.UseNavigateStable),t=lt(at.UseNavigateStable),n=_.useRef(!1);return Ke(()=>{n.current=!0}),_.useCallback(function(r,i){i===void 0&&(i={}),n.current&&(typeof r==`number`?e.navigate(r):e.navigate(r,Ie({fromRouteId:t},i)))},[e,t])}var ft={};function pt(e,t,n){!t&&!ft[e]&&(ft[e]=!0)}var mt=(e,t,n)=>(``+t+e+n,void 0);function ht(e,t){e?.v7_startTransition===void 0&&mt(`v7_startTransition`,"React Router will begin wrapping state updates in `React.startTransition` in v7",`https://reactrouter.com/v6/upgrading/future#v7_starttransition`),e?.v7_relativeSplatPath!==void 0||t&&t.v7_relativeSplatPath!==void 0||mt(`v7_relativeSplatPath`,`Relative route resolution within Splat routes is changing in v7`,`https://reactrouter.com/v6/upgrading/future#v7_relativesplatpath`),t&&(t.v7_fetcherPersist===void 0&&mt(`v7_fetcherPersist`,`The persistence behavior of fetchers is changing in v7`,`https://reactrouter.com/v6/upgrading/future#v7_fetcherpersist`),t.v7_normalizeFormMethod===void 0&&mt(`v7_normalizeFormMethod`,"Casing of `formMethod` fields is being normalized to uppercase in v7",`https://reactrouter.com/v6/upgrading/future#v7_normalizeformmethod`),t.v7_partialHydration===void 0&&mt(`v7_partialHydration`,"`RouterProvider` hydration behavior is changing in v7",`https://reactrouter.com/v6/upgrading/future#v7_partialhydration`),t.v7_skipActionErrorRevalidation===void 0&&mt(`v7_skipActionErrorRevalidation`,"The revalidation behavior after 4xx/5xx `action` responses is changing in v7",`https://reactrouter.com/v6/upgrading/future#v7_skipactionerrorrevalidation`))}function gt(e){C(!1)}function _t(e){let{basename:t=`/`,children:n=null,location:r,navigationType:i=b.Pop,navigator:a,static:o=!1,future:s}=e;We()&&C(!1);let c=t.replace(/^\/*/,`/`),l=_.useMemo(()=>({basename:c,navigator:a,static:o,future:Ie({v7_relativeSplatPath:!1},s)}),[c,s,a,o]);typeof r==`string`&&(r=re(r));let{pathname:u=`/`,search:d=``,hash:f=``,state:p=null,key:m=`default`}=r,h=_.useMemo(()=>{let e=we(u,c);return e==null?null:{location:{pathname:e,search:d,hash:f,state:p,key:m},navigationType:i}},[c,u,d,f,p,m,i]);return h==null?null:_.createElement(ze.Provider,{value:l},_.createElement(Be.Provider,{children:n,value:h}))}function vt(e){let{children:t,location:n}=e;return Ze(bt(t),n)}var yt=function(e){return e[e.pending=0]=`pending`,e[e.success=1]=`success`,e[e.error=2]=`error`,e}(yt||{});new Promise(()=>{}),_.Component;function bt(e,t){t===void 0&&(t=[]);let n=[];return _.Children.forEach(e,(e,r)=>{if(!_.isValidElement(e))return;let i=[...t,r];if(e.type===_.Fragment){n.push.apply(n,bt(e.props.children,i));return}e.type!==gt&&C(!1),e.props.index&&e.props.children&&C(!1);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,loader:e.props.loader,action:e.props.action,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=bt(e.props.children,i)),n.push(a)}),n}function xt(){return xt=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},xt.apply(null,arguments)}function St(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function Ct(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function wt(e,t){return e.button===0&&(!t||t===`_self`)&&!Ct(e)}function Tt(e){return e===void 0&&(e=``),new URLSearchParams(typeof e==`string`||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(e=>[n,e]):[[n,r]])},[]))}function Et(e,t){let n=Tt(e);return t&&t.forEach((e,r)=>{n.has(r)||t.getAll(r).forEach(e=>{n.append(r,e)})}),n}var Dt=[`onClick`,`relative`,`reloadDocument`,`replace`,`state`,`target`,`to`,`preventScrollReset`,`viewTransition`],Ot=[`aria-current`,`caseSensitive`,`className`,`end`,`style`,`to`,`viewTransition`,`children`],kt=`6`;try{window.__reactRouterVersion=kt}catch{}var At=_.createContext({isTransitioning:!1}),jt=_.startTransition;function Mt(e){let{basename:t,children:n,future:r,window:i}=e,a=_.useRef();a.current??=S({window:i,v5Compat:!0});let o=a.current,[s,c]=_.useState({action:o.action,location:o.location}),{v7_startTransition:l}=r||{},u=_.useCallback(e=>{l&&jt?jt(()=>c(e)):c(e)},[c,l]);return _.useLayoutEffect(()=>o.listen(u),[o,u]),_.useEffect(()=>ht(r),[r]),_.createElement(_t,{basename:t,children:n,location:s.location,navigationType:s.action,navigator:o,future:r})}var Nt=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Pt=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,k=_.forwardRef(function(e,t){let{onClick:n,relative:r,reloadDocument:i,replace:a,state:o,target:s,to:c,preventScrollReset:l,viewTransition:u}=e,d=St(e,Dt),{basename:f}=_.useContext(ze),p,m=!1;if(typeof c==`string`&&Pt.test(c)&&(p=c,Nt))try{let e=new URL(window.location.href),t=c.startsWith(`//`)?new URL(e.protocol+c):new URL(c),n=we(t.pathname,f);t.origin===e.origin&&n!=null?c=n+t.search+t.hash:m=!0}catch{}let h=Ue(c,{relative:r}),g=zt(c,{replace:a,state:o,target:s,preventScrollReset:l,relative:r,viewTransition:u});function v(e){n&&n(e),e.defaultPrevented||g(e)}return _.createElement(`a`,xt({},d,{href:p||h,onClick:m||i?n:v,ref:t,target:s}))}),Ft=_.forwardRef(function(e,t){let{"aria-current":n=`page`,caseSensitive:r=!1,className:i=``,end:a=!1,style:o,to:s,viewTransition:c,children:l}=e,u=St(e,Ot),d=Xe(s,{relative:u.relative}),f=Ge(),p=_.useContext(Re),{navigator:m,basename:h}=_.useContext(ze),g=p!=null&&Vt(d)&&c===!0,v=m.encodeLocation?m.encodeLocation(d).pathname:d.pathname,y=f.pathname,b=p&&p.navigation&&p.navigation.location?p.navigation.location.pathname:null;r||(y=y.toLowerCase(),b=b?b.toLowerCase():null,v=v.toLowerCase()),b&&h&&(b=we(b,h)||b);let x=v!==`/`&&v.endsWith(`/`)?v.length-1:v.length,S=y===v||!a&&y.startsWith(v)&&y.charAt(x)===`/`,C=b!=null&&(b===v||!a&&b.startsWith(v)&&b.charAt(v.length)===`/`),ee={isActive:S,isPending:C,isTransitioning:g},w=S?n:void 0,te;te=typeof i==`function`?i(ee):[i,S?`active`:null,C?`pending`:null,g?`transitioning`:null].filter(Boolean).join(` `);let T=typeof o==`function`?o(ee):o;return _.createElement(k,xt({},u,{"aria-current":w,className:te,ref:t,style:T,to:s,viewTransition:c}),typeof l==`function`?l(ee):l)}),It;(function(e){e.UseScrollRestoration=`useScrollRestoration`,e.UseSubmit=`useSubmit`,e.UseSubmitFetcher=`useSubmitFetcher`,e.UseFetcher=`useFetcher`,e.useViewTransitionState=`useViewTransitionState`})(It||={});var Lt;(function(e){e.UseFetcher=`useFetcher`,e.UseFetchers=`useFetchers`,e.UseScrollRestoration=`useScrollRestoration`})(Lt||={});function Rt(e){let t=_.useContext(Le);return!t&&C(!1),t}function zt(e,t){let{target:n,replace:r,state:i,preventScrollReset:a,relative:o,viewTransition:s}=t===void 0?{}:t,c=qe(),l=Ge(),u=Xe(e,{relative:o});return _.useCallback(t=>{if(wt(t,n)){t.preventDefault();let n=r===void 0?ne(l)===ne(u):r;c(e,{replace:n,state:i,preventScrollReset:a,relative:o,viewTransition:s})}},[l,c,u,r,i,n,e,a,o,s])}function Bt(e){let t=_.useRef(Tt(e)),n=_.useRef(!1),r=Ge(),i=_.useMemo(()=>Et(r.search,n.current?null:t.current),[r.search]),a=qe();return[i,_.useCallback((e,t)=>{let r=Tt(typeof e==`function`?e(i):e);n.current=!0,a(`?`+r,t)},[a,i])]}function Vt(e,t){t===void 0&&(t={});let n=_.useContext(At);n??C(!1);let{basename:r}=Rt(It.useViewTransitionState),i=Xe(e,{relative:t.relative});if(!n.isTransitioning)return!1;let a=we(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=we(n.nextLocation.pathname,r)||n.nextLocation.pathname;return xe(i.pathname,o)!=null||xe(i.pathname,a)!=null}var Ht=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function Ut(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:Ht(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var Wt=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},Gt=e=>{let t=Wt(e);return t.charAt(0).toUpperCase()+t.slice(1)},Kt=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},qt={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function Jt(e){return e!=null}function Yt(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??qt.width,a=e.size??e.height??qt.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?Kt(...c):Kt(`lucide`,...s,...c),u=t.strokeWidth??qt[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??qt.width)/Number(t.size??t.width??qt.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(qt).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&Jt(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&Jt(t.width)&&{[r(`width`)]:t.width},...`height`in t&&Jt(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function Xt(e,t={}){return Yt(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var Zt=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},Qt=(0,_.createContext)({}),$t=()=>(0,_.useContext)(Qt),en=(0,_.forwardRef)(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:v=`currentColor`,className:y=``}=$t()??{},b=Zt(d),[x,S,C=[]]=Xt(u,{color:e??v,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:Kt(y,s),hasA11yProp:b,attributes:d});return(0,_.createElement)(x,{ref:f,...S},[...C.map(([e,t])=>(0,_.createElement)(e,t)),...Array.isArray(c)?c:[c]])});function A(e,t=[],n=[]){let r=typeof e==`string`?Ut(e,t,n):e,i=(0,_.forwardRef)(({className:e,...t},n)=>(0,_.createElement)(en,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=Gt(r.name)),i}var tn={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};tn.node;var nn=A(tn),rn={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};rn.node;var j=A(rn),an={name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]};an.node;var on=A(an),sn={name:`at-sign`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8`,key:`7n84p3`}]]};sn.node;var cn=A(sn),ln={name:`book-open`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`,key:`1hjely`}]]};ln.node;var un=A(ln),dn={name:`bot`,size:24,node:[[`path`,{d:`M12 8V4H8`,key:`hb8ula`}],[`rect`,{width:`16`,height:`12`,x:`4`,y:`8`,rx:`2`,key:`enze0r`}],[`path`,{d:`M2 14h2`,key:`vft8re`}],[`path`,{d:`M20 14h2`,key:`4cs60a`}],[`path`,{d:`M15 13v2`,key:`1xurst`}],[`path`,{d:`M9 13v2`,key:`rq6x2g`}]]};dn.node;var fn=A(dn),pn={name:`boxes`,size:24,node:[[`path`,{d:`M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z`,key:`1qlbk4`}],[`path`,{d:`m7 16.5-4.74-2.85`,key:`1o9zyk`}],[`path`,{d:`m7 16.5 5-3`,key:`va8pkn`}],[`path`,{d:`M7 16.5v5.17`,key:`jnp8gn`}],[`path`,{d:`M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z`,key:`5rf302`}],[`path`,{d:`m17 16.5-5-3`,key:`8arw3v`}],[`path`,{d:`m17 16.5 4.74-2.85`,key:`8rfmw`}],[`path`,{d:`M17 16.5v5.17`,key:`k6z78m`}],[`path`,{d:`M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z`,key:`l0qva1`}],[`path`,{d:`M12 8 7.26 5.15`,key:`1vbdud`}],[`path`,{d:`m12 8 4.74-2.85`,key:`3rx089`}],[`path`,{d:`M12 13.5V8`,key:`1io7kd`}]]};pn.node;var mn=A(pn),hn={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};hn.node;var gn=A(hn),_n={name:`code-xml`,size:24,node:[[`path`,{d:`m18 16 4-4-4-4`,key:`1inbqp`}],[`path`,{d:`m6 8-4 4 4 4`,key:`15zrgr`}],[`path`,{d:`m14.5 4-5 16`,key:`e7oirm`}]],aliases:[`code-2`]};_n.node;var vn=A(_n),yn={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]};yn.node;var bn=A(yn),xn={name:`eye`,size:24,node:[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,key:`1nclc0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};xn.node;var Sn=A(xn),Cn={name:`heart`,size:24,node:[[`path`,{d:`M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`,key:`mvr1a0`}]]};Cn.node;var wn=A(Cn),Tn={name:`layout-list`,size:24,node:[[`rect`,{width:`7`,height:`7`,x:`3`,y:`3`,rx:`1`,key:`1g98yp`}],[`rect`,{width:`7`,height:`7`,x:`3`,y:`14`,rx:`1`,key:`1bb6yr`}],[`path`,{d:`M14 4h7`,key:`3xa0d5`}],[`path`,{d:`M14 9h7`,key:`1icrd9`}],[`path`,{d:`M14 15h7`,key:`1mj8o2`}],[`path`,{d:`M14 20h7`,key:`11slyb`}]]};Tn.node;var En=A(Tn),Dn={name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]};Dn.node;var On=A(Dn),kn={name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]};kn.node;var An=A(kn),jn={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};jn.node;var Mn=A(jn),Nn={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};Nn.node;var Pn=A(Nn),Fn={name:`sliders-horizontal`,size:24,node:[[`path`,{d:`M10 5H3`,key:`1qgfaw`}],[`path`,{d:`M12 19H3`,key:`yhmn1j`}],[`path`,{d:`M14 3v4`,key:`1sua03`}],[`path`,{d:`M16 17v4`,key:`1q0r14`}],[`path`,{d:`M21 12h-9`,key:`1o4lsq`}],[`path`,{d:`M21 19h-5`,key:`1rlt1p`}],[`path`,{d:`M21 5h-7`,key:`1oszz2`}],[`path`,{d:`M8 10v4`,key:`tgpxqk`}],[`path`,{d:`M8 12H3`,key:`a7s4jb`}]]};Fn.node;var In=A(Fn),Ln={name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]};Ln.node;var Rn=A(Ln),zn={name:`terminal`,size:24,node:[[`path`,{d:`M12 19h8`,key:`baeox8`}],[`path`,{d:`m4 17 6-6-6-6`,key:`1yngyt`}]]};zn.node;var Bn=A(zn),Vn={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};Vn.node;var Hn=A(Vn),Un=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),Wn=o(((e,t)=>{t.exports=Un()})),M=Wn();function Gn({className:e=`h-7 w-7`}){return(0,M.jsxs)(`svg`,{viewBox:`0 0 32 32`,className:e,"aria-hidden":`true`,children:[(0,M.jsx)(`path`,{d:`M16 2.5 28 9.25v13.5L16 29.5 4 22.75V9.25Z`,fill:`hsl(var(--foreground))`}),(0,M.jsx)(`path`,{d:`m11 12 4 4-4 4M17 20.5h5`,fill:`none`,stroke:`hsl(var(--background))`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`})]})}function Kn(){return(0,M.jsxs)(k,{to:`/`,className:`flex items-center gap-2.5 font-semibold tracking-tight`,"aria-label":`CoderGallery home`,children:[(0,M.jsx)(Gn,{}),(0,M.jsx)(`span`,{className:`text-[17px]`,children:`CoderGallery`})]})}var qn=new Set,Jn=()=>document.documentElement.classList.contains(`dark`);function Yn(){return{dark:(0,_.useSyncExternalStore)(e=>(qn.add(e),()=>qn.delete(e)),Jn,()=>!0),toggle:()=>{let e=!Jn();document.documentElement.classList.toggle(`dark`,e);try{localStorage.setItem(`cg-theme`,e?`dark`:`light`)}catch{}qn.forEach(e=>e())}}}var Xn=`thecodergallery/web`,Zn=`https://github.com/${Xn}`,Qn=`cg-gh-stars`,$n=36e5;function er(e){if(e<1e3)return String(e);let t=e/1e3;return`${t>=10?Math.round(t):t.toFixed(1).replace(/\.0$/,``)}K`}function tr(){try{let e=JSON.parse(localStorage.getItem(Qn)||`null`);if(e&&e.repo===`thecodergallery/web`&&Date.now()-e.t<$n)return e.n}catch{}return null}function nr(){let[e,t]=(0,_.useState)(null);return(0,_.useEffect)(()=>{let e=tr();if(e!==null)return t(e);let n=!0;return fetch(`https://api.github.com/repos/${Xn}`,{headers:{Accept:`application/vnd.github+json`}}).then(e=>e.ok?e.json():Promise.reject()).then(e=>{let r=Number(e.stargazers_count);if(Number.isFinite(r)){try{localStorage.setItem(Qn,JSON.stringify({repo:Xn,n:r,t:Date.now()}))}catch{}n&&t(r)}}).catch(()=>{}),()=>{n=!1}},[]),e}function rr({size:e=16}){return(0,M.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 16 16`,fill:`currentColor`,"aria-hidden":`true`,children:(0,M.jsx)(`path`,{d:`M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z`})})}function ir(){return(0,M.jsx)(`svg`,{width:`13`,height:`13`,viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,children:(0,M.jsx)(`path`,{d:`M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5z`})})}function ar({className:e=``}){let t=nr(),n=t&&t>=50?er(t):`Star`;return(0,M.jsxs)(`a`,{href:Zn,target:`_blank`,rel:`noreferrer`,className:`group inline-flex h-9 items-center gap-2 rounded-full border border-line-subtle px-3 text-[13.5px] font-medium text-fg-2 transition hover:border-line-strong hover:bg-raised hover:text-foreground ${e}`,"aria-label":t?`Star CoderGallery on GitHub (${t} stars)`:`Star CoderGallery on GitHub`,children:[(0,M.jsx)(rr,{}),(0,M.jsx)(`span`,{className:`h-3.5 w-px bg-[hsl(var(--line-subtle))]`,"aria-hidden":`true`}),(0,M.jsxs)(`span`,{className:`inline-flex items-center gap-1 tabular-nums`,children:[(0,M.jsx)(`span`,{className:`text-fg-3 transition group-hover:text-[#e3b341]`,children:(0,M.jsx)(ir,{})}),n]})]})}var or=[{label:`Components`,to:`/components`},{label:`Learn`,to:`/learn`},{label:`Playground`,to:`/playground`},{label:`Blog`,to:`/blog/`,external:!0}],sr=`https://instagram.com/codergallery`;function cr(){let{dark:e,toggle:t}=Yn();return(0,M.jsx)(`button`,{onClick:t,className:`grid h-9 w-9 place-items-center rounded-full text-fg-2 transition hover:bg-raised hover:text-foreground`,"aria-label":e?`Switch to light mode`:`Switch to dark mode`,children:e?(0,M.jsx)(Rn,{size:17}):(0,M.jsx)(An,{size:17})})}function lr(){let[e,t]=(0,_.useState)(!1),{pathname:n}=Ge();(0,_.useEffect)(()=>{t(!1)},[n]);let r=({isActive:e})=>`rounded-full px-3.5 py-2 text-[14.5px] transition ${e?`bg-[color:var(--h-sunk)] text-foreground`:`text-fg-2 hover:text-foreground`}`;return(0,M.jsxs)(`header`,{className:`fixed inset-x-0 top-3 z-50 px-3 sm:top-4`,children:[(0,M.jsxs)(`nav`,{className:`glass-nav mx-auto flex h-14 max-w-[1160px] items-center justify-between rounded-full pl-5 pr-2`,"aria-label":`Main`,children:[(0,M.jsx)(Kn,{}),(0,M.jsx)(`div`,{className:`hidden items-center gap-1 md:flex`,children:or.map(e=>e.external?(0,M.jsx)(`a`,{href:e.to,className:`rounded-full px-3.5 py-2 text-[14.5px] text-fg-2 transition hover:text-foreground`,children:e.label},e.to):(0,M.jsx)(Ft,{to:e.to,className:r,children:e.label},e.to))}),(0,M.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[(0,M.jsx)(ar,{}),(0,M.jsx)(cr,{}),(0,M.jsx)(`a`,{href:sr,target:`_blank`,rel:`noreferrer`,className:`btn-primary hidden !min-h-[40px] !px-4 !py-2 !text-[14px] sm:inline-flex`,children:`Follow @codergallery`}),(0,M.jsx)(`button`,{className:`grid h-10 w-10 place-items-center rounded-full md:hidden`,onClick:()=>t(e=>!e),"aria-label":`Open menu`,"aria-expanded":e,children:e?(0,M.jsx)(Hn,{size:20}):(0,M.jsx)(On,{size:20})})]})]}),e&&(0,M.jsxs)(`div`,{className:`glass-nav mx-auto mt-2 max-w-[1160px] rounded-3xl p-3 md:hidden`,children:[or.map(e=>e.external?(0,M.jsx)(`a`,{href:e.to,className:`block rounded-2xl px-4 py-3 text-lg`,children:e.label},e.to):(0,M.jsx)(Ft,{to:e.to,className:`block rounded-2xl px-4 py-3 text-lg`,children:e.label},e.to)),(0,M.jsx)(`a`,{href:`https://instagram.com/codergallery`,target:`_blank`,rel:`noreferrer`,className:`btn-primary mt-2 w-full`,children:`Follow @codergallery`})]})]})}var ur=`.aurora {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
}

.aurora__layer {
  position: absolute;
  inset: -20%;
  z-index: -1;
  filter: blur(var(--aurora-blur, 80px));
  opacity: var(--aurora-opacity, 0.65);
  pointer-events: none;
}

.aurora__blob {
  position: absolute;
  width: 55%;
  aspect-ratio: 1;
  border-radius: 50%;
  mix-blend-mode: screen;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  animation-direction: alternate;
}

.aurora__blob--1 {
  top: 5%;
  left: 5%;
  animation-name: aurora-drift-1;
}

.aurora__blob--2 {
  top: 15%;
  right: 0%;
  animation-name: aurora-drift-2;
}

.aurora__blob--3 {
  bottom: 0%;
  left: 25%;
  animation-name: aurora-drift-3;
}

.aurora__content {
  position: relative;
  height: 100%;
}

@keyframes aurora-drift-1 {
  0% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(25%, 15%) scale(1.15); }
  100% { transform: translate(10%, 30%) scale(0.9); }
}

@keyframes aurora-drift-2 {
  0% { transform: translate(0, 0) scale(1.1); }
  50% { transform: translate(-30%, 10%) scale(0.9); }
  100% { transform: translate(-10%, 25%) scale(1.2); }
}

@keyframes aurora-drift-3 {
  0% { transform: translate(0, 0) scale(0.95); }
  50% { transform: translate(20%, -25%) scale(1.2); }
  100% { transform: translate(-20%, -10%) scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .aurora__blob {
    animation: none;
  }
}
`,dr=`import './Aurora.css';

/**
 * Aurora — soft, slowly drifting colour light for hero sections.
 * Fills its parent. Pure CSS animation. Zero dependencies.
 */
export default function Aurora({
  colors = ['#FF8A3D', '#FF3D8B', '#7C5CFF'],
  speed = 1, // 1 = default, 2 = twice as fast
  blur = 80, // px
  opacity = 0.65,
  className = '',
  children,
}) {
  return (
    <div
      className={\`aurora \${className}\`}
      style={{ '--aurora-blur': \`\${blur}px\`, '--aurora-opacity': opacity }}
    >
      <div className="aurora__layer" aria-hidden="true">
        {colors.slice(0, 3).map((color, i) => (
          <span
            key={i}
            className={\`aurora__blob aurora__blob--\${i + 1}\`}
            style={{
              background: color,
              animationDuration: \`\${(16 + i * 5) / speed}s\`,
            }}
          />
        ))}
      </div>
      {children && <div className="aurora__content">{children}</div>}
    </div>
  );
}
`,fr=`.border-beam {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: var(--bb-width);
  border-radius: var(--bb-radius);
  background: rgba(255, 255, 255, 0.08);
}

/* a big rotating conic gradient, clipped to the border by the content box */
.border-beam__spin {
  position: absolute;
  z-index: -1;
  top: 50%;
  left: 50%;
  width: 200%;
  aspect-ratio: 1;
  translate: -50% -50%;
  background: conic-gradient(
    from 0deg,
    transparent 0deg 250deg,
    var(--bb-c1) 300deg,
    var(--bb-c2) 345deg,
    transparent 360deg
  );
  animation: border-beam-spin var(--bb-duration) linear infinite;
}

.border-beam__content {
  position: relative;
  height: 100%;
  border-radius: calc(var(--bb-radius) - var(--bb-width));
  background: #12171d;
}

@keyframes border-beam-spin {
  to {
    rotate: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .border-beam__spin {
    animation: none;
  }
}
`,pr=`import './BorderBeam.css';

/**
 * BorderBeam — a card whose border carries a travelling beam of light.
 * Pure CSS, works in every modern browser. Zero dependencies.
 */
export default function BorderBeam({
  children,
  colors = ['#FF8A3D', '#FF3D8B'],
  duration = 4, // seconds per lap
  borderWidth = 1.5, // px
  radius = 20, // px
  className = '',
}) {
  return (
    <div
      className={\`border-beam \${className}\`}
      style={{
        '--bb-c1': colors[0],
        '--bb-c2': colors[1] || colors[0],
        '--bb-duration': \`\${duration}s\`,
        '--bb-width': \`\${borderWidth}px\`,
        '--bb-radius': \`\${radius}px\`,
      }}
    >
      <span className="border-beam__spin" aria-hidden="true" />
      <div className="border-beam__content">{children}</div>
    </div>
  );
}
`,mr=`.card-stack {
  position: relative;
  display: grid;
  isolation: isolate;
}

/* every card sits in the same grid cell, so the stack sizes itself to its cards */
.card-stack__card {
  grid-area: 1 / 1;
  border-radius: 20px;
  transform-origin: 50% 100%;
  transition:
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.35s ease;
  box-shadow: 0 24px 48px -28px rgba(0, 0, 0, 0.55);
  user-select: none;
  will-change: transform;
}

.card-stack__card[data-top] {
  cursor: grab;
  touch-action: none;
}

.card-stack__card[data-moving] {
  cursor: grabbing;
  transition: none;
}

@media (prefers-reduced-motion: reduce) {
  .card-stack__card {
    transition: opacity 0.2s ease;
  }
}
`,hr=`import { Children, useEffect, useRef, useState } from 'react';
import './CardStack.css';

/**
 * CardStack — a deck of cards. Drag the top card away (or click it, or
 * press Enter / arrow keys) and it flies off, then tucks in at the back.
 * Your children are the cards. Zero dependencies.
 */
export default function CardStack({
  children,
  offset = 14, // px each card sits below the one in front
  scaleStep = 0.06, // how much smaller each card behind gets
  rotate = 2, // degrees the cards behind fan out
  visible = 3, // cards shown behind each other
  threshold = 90, // px of drag that throws a card
  className = '',
}) {
  const cards = Children.toArray(children);
  const n = cards.length;
  const [order, setOrder] = useState(() => cards.map((_, i) => i));
  const [drag, setDrag] = useState(null); // { x, y } while dragging the top card
  const [leaving, setLeaving] = useState(null); // { i, x, y } while a card flies off
  const start = useRef(null);
  const timer = useRef(0);

  // a different number of cards starts the deck over
  if (order.length !== n) setOrder(Array.from({ length: n }, (_, i) => i));
  useEffect(() => () => clearTimeout(timer.current), []);

  const top = order[0];

  const fling = (dx, dy) => {
    if (leaving || n < 2) return;
    const len = Math.hypot(dx, dy) || 1;
    setDrag(null);
    setLeaving({ i: top, x: (dx / len) * 520, y: (dy / len) * 520 });
    timer.current = setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setLeaving(null);
    }, 320);
  };

  const onPointerDown = (e) => {
    if (leaving) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    setDrag({ x: 0, y: 0 });
  };
  const onPointerMove = (e) => {
    if (!start.current) return;
    setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });
  };
  const onPointerUp = (e) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    const moved = Math.hypot(dx, dy);
    if (moved > threshold) fling(dx, dy);
    else if (moved < 5) fling(1, -0.15); // a tap sends it away too
    else setDrag(null);
  };
  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
      e.preventDefault();
      fling(1, -0.15);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      fling(-1, -0.15);
    }
  };

  return (
    <div
      className={\`card-stack \${className}\`}
      style={{ paddingBottom: \`\${(Math.min(visible, n) - 1) * offset}px\` }}
      role="group"
      aria-roledescription="card stack"
    >
      {cards.map((card, i) => {
        const depth = (order.indexOf(i) + n) % n;
        const d = Math.min(depth, visible - 1);
        let transform = \`translate3d(0, \${d * offset}px, 0) scale(\${1 - d * scaleStep}) rotate(\${d ? (d % 2 ? rotate : -rotate) * d : 0}deg)\`;
        let opacity = depth < visible ? 1 : 0;
        let moving = false;
        if (leaving && leaving.i === i) {
          transform = \`translate3d(\${leaving.x}px, \${leaving.y}px, 0) rotate(\${leaving.x * 0.04}deg)\`;
          opacity = 0;
        } else if (i === top && drag) {
          transform = \`translate3d(\${drag.x}px, \${drag.y}px, 0) rotate(\${drag.x * 0.05}deg)\`;
          moving = true;
        }
        const isTop = i === top;
        return (
          <div
            key={i}
            className="card-stack__card"
            style={{ transform, opacity, zIndex: leaving?.i === i ? n + 1 : n - depth }}
            data-moving={moving ? '' : undefined}
            data-top={isTop ? '' : undefined}
            aria-hidden={!isTop}
            tabIndex={isTop ? 0 : -1}
            onPointerDown={isTop ? onPointerDown : undefined}
            onPointerMove={isTop ? onPointerMove : undefined}
            onPointerUp={isTop ? onPointerUp : undefined}
            onPointerCancel={isTop ? onPointerUp : undefined}
            onKeyDown={isTop ? onKeyDown : undefined}
          >
            {card}
          </div>
        );
      })}
    </div>
  );
}
`,gr=`.click-spark {
  position: relative;
  width: 100%;
  height: 100%;
}

.click-spark__canvas {
  position: absolute;
  inset: 0;
  z-index: 10;
  pointer-events: none;
}
`,_r=`import { useEffect, useRef } from 'react';
import './ClickSpark.css';

/**
 * ClickSpark — bursts of sparks wherever you click inside it.
 * Canvas based, only animates while sparks are alive. Zero dependencies.
 */
export default function ClickSpark({
  children,
  sparkColor = '#FF8A3D',
  sparkSize = 12, // length of each spark line
  sparkRadius = 22, // how far sparks travel
  sparkCount = 8,
  duration = 450, // ms
  className = '',
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const sparks = useRef([]);
  const frame = useRef(0);
  const opts = useRef({});
  opts.current = { sparkColor, sparkSize, sparkRadius, duration };

  // keep the canvas the same size as the wrapper (sharp on retina)
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = \`\${width}px\`;
      canvas.style.height = \`\${height}px\`;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const draw = (now) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const { sparkColor, sparkSize, sparkRadius, duration } = opts.current;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.strokeStyle = sparkColor;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    sparks.current = sparks.current.filter((s) => {
      const t = (now - s.start) / duration;
      if (t >= 1) return false;
      const eased = t * (2 - t); // ease-out
      const dist = eased * sparkRadius;
      const len = sparkSize * (1 - eased);
      const cos = Math.cos(s.angle);
      const sin = Math.sin(s.angle);
      ctx.globalAlpha = 1 - t * 0.6;
      ctx.beginPath();
      ctx.moveTo(s.x + dist * cos, s.y + dist * sin);
      ctx.lineTo(s.x + (dist + len) * cos, s.y + (dist + len) * sin);
      ctx.stroke();
      return true;
    });
    ctx.globalAlpha = 1;

    frame.current = sparks.current.length ? requestAnimationFrame(draw) : 0;
  };

  const handleClick = (e) => {
    const rect = wrapRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const start = performance.now();
    for (let i = 0; i < sparkCount; i++) {
      sparks.current.push({ x, y, start, angle: (2 * Math.PI * i) / sparkCount });
    }
    if (!frame.current) frame.current = requestAnimationFrame(draw);
  };

  return (
    <div ref={wrapRef} onClick={handleClick} className={\`click-spark \${className}\`}>
      <canvas ref={canvasRef} className="click-spark__canvas" aria-hidden="true" />
      {children}
    </div>
  );
}
`,vr=`.contour-map {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
}

.contour-map__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
}

.contour-map__content {
  position: relative;
  height: 100%;
}
`,yr=`import { useEffect, useRef } from 'react';
import './ContourMap.css';

// marching squares: which cell edges (0 top, 1 right, 2 bottom, 3 left) each case joins
const CASES = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[3, 0], [2, 1]], [[0, 2]], [[3, 0]], [[3, 0]], [[0, 2]], [[0, 1], [3, 2]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], []];

/**
 * ContourMap — a topographic map that slowly shifts, drawn as contour
 * lines like a hiking map, with a bolder index line every few levels.
 * The cursor raises a hill under it. Canvas based, pauses off screen.
 * Uses the text colour by default. Zero dependencies.
 */
export default function ContourMap({
  color = 'currentColor',
  levels = 14, // number of contour lines
  detail = 12, // px per sample, lower is smoother and heavier
  speed = 1,
  lineWidth = 1,
  radius = 180, // size of the cursor hill in px, 0 = off
  indexEvery = 5, // every Nth line is drawn bolder, 0 = off
  className = '',
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const opts = useRef({});
  opts.current = { color, levels, detail, speed, lineWidth, radius, indexEvery };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();
    let field = new Float32Array(0);

    const draw = () => {
      const { color, levels, detail, speed, lineWidth, radius, indexEvery } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      const cell = Math.max(4, detail);
      const cols = Math.ceil(w / cell) + 1;
      const rows = Math.ceil(h / cell) + 1;
      if (field.length < cols * rows) field = new Float32Array(cols * rows);
      const s = t * speed;
      const sig = (radius / 2) ** 2 * 2;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * cell;
          const y = j * cell;
          let v =
            0.5 +
            0.2 * Math.sin(x * 0.0058 + s * 0.13) * Math.cos(y * 0.0069 - s * 0.1) +
            0.15 * Math.sin((x * 0.6 - y) * 0.0047 + s * 0.08) +
            0.11 * Math.cos(Math.hypot(x - w * 0.3, y - h * 0.62) * 0.0085 - s * 0.16);
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            v += 0.3 * mouse.f * Math.exp(-(dx * dx + dy * dy) / sig);
          }
          field[j * cols + i] = v;
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = ink;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      const n = Math.max(2, Math.round(levels));
      for (let l = 1; l < n; l++) {
        const th = 0.12 + (l / n) * 0.82;
        const bold = indexEvery > 0 && l % indexEvery === 0;
        ctx.globalAlpha = bold ? 0.85 : 0.38;
        ctx.lineWidth = bold ? lineWidth * 1.9 : lineWidth;
        ctx.beginPath();
        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const a = field[j * cols + i];
            const b = field[j * cols + i + 1];
            const c = field[(j + 1) * cols + i + 1];
            const d = field[(j + 1) * cols + i];
            const k = (a > th ? 8 : 0) | (b > th ? 4 : 0) | (c > th ? 2 : 0) | (d > th ? 1 : 0);
            if (k === 0 || k === 15) continue;
            const x0 = i * cell;
            const y0 = j * cell;
            const edge = (e) => {
              if (e === 0) return [x0 + ((th - a) / (b - a)) * cell, y0];
              if (e === 1) return [x0 + cell, y0 + ((th - b) / (c - b)) * cell];
              if (e === 2) return [x0 + ((th - d) / (c - d)) * cell, y0 + cell];
              return [x0, y0 + ((th - a) / (d - a)) * cell];
            };
            for (const [e1, e2] of CASES[k]) {
              const p = edge(e1);
              const q = edge(e2);
              ctx.moveTo(p[0], p[1]);
              ctx.lineTo(q[0], q[1]);
            }
          }
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      raf = 0;
      if (!visible) return;
      if (!still) t += Math.min(64, now - last) / 1000;
      last = now;
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.08;
      draw();
      if (!still || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`contour-map \${className}\`}>
      <canvas ref={canvasRef} className="contour-map__canvas" aria-hidden="true" />
      {children && <div className="contour-map__content">{children}</div>}
    </div>
  );
}
`,br=`.dock {
  display: inline-flex;
  align-items: flex-end;
  gap: 10px;
  height: calc(var(--dock-base) + 20px);
  padding: 10px 12px;
  border-radius: 22px;
  background: rgba(23, 29, 36, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.7);
}

.dock__item {
  position: relative;
  flex: none;
  width: var(--dock-base);
  height: var(--dock-base);
  display: grid;
  place-items: center;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 28%;
  background: linear-gradient(180deg, #232b34, #161b21);
  color: #edeff2;
  cursor: pointer;
  transition: width 0.18s ease-out, height 0.18s ease-out;
}

.dock__icon {
  width: 46%;
  height: 46%;
  display: grid;
  place-items: center;
}

.dock__icon svg {
  width: 100%;
  height: 100%;
}

.dock__label {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  translate: -50% 4px;
  padding: 4px 9px;
  border-radius: 7px;
  background: #edeff2;
  color: #0c1014;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s, translate 0.15s;
}

.dock__item:hover .dock__label,
.dock__item:focus-visible .dock__label {
  opacity: 1;
  translate: -50% 0;
}
`,xr=`import { useRef } from 'react';
import './Dock.css';

/**
 * Dock — a macOS-style dock: icons swell smoothly as the cursor passes
 * over them, with labels on hover. Zero dependencies.
 *
 * items: [{ icon: <svg/>, label: 'Home', href: '#', onClick: fn }]
 */
export default function Dock({
  items = [],
  baseSize = 48, // px
  magnification = 78, // px at the cursor
  distance = 140, // px of influence
  className = '',
}) {
  const refs = useRef([]);

  const size = (d) => {
    if (d > distance) return baseSize;
    const t = Math.cos((d / distance) * (Math.PI / 2)); // 1 at cursor → 0 at edge
    return baseSize + (magnification - baseSize) * t;
  };

  const onMove = (e) => {
    refs.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const s = size(Math.abs(e.clientX - (r.left + r.width / 2)));
      el.style.width = el.style.height = \`\${s}px\`;
    });
  };

  const onLeave = () => {
    refs.current.forEach((el) => {
      if (el) el.style.width = el.style.height = \`\${baseSize}px\`;
    });
  };

  return (
    <nav
      className={\`dock \${className}\`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ '--dock-base': \`\${baseSize}px\` }}
    >
      {items.map((item, i) => {
        const Tag = item.href ? 'a' : 'button';
        return (
          <Tag
            key={item.label || i}
            ref={(el) => (refs.current[i] = el)}
            className="dock__item"
            href={item.href}
            onClick={item.onClick}
            aria-label={item.label}
          >
            <span className="dock__icon">{item.icon}</span>
            {item.label && <span className="dock__label">{item.label}</span>}
          </Tag>
        );
      })}
    </nav>
  );
}
`,Sr=`.dot-matrix {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
}

.dot-matrix__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
}

.dot-matrix__content {
  position: relative;
  height: 100%;
}
`,Cr=`import { useEffect, useRef } from 'react';
import './DotMatrix.css';

/**
 * DotMatrix — a halftone grid of dots. A slow wave breathes through it
 * and the dots swell and part around the cursor. Canvas based, pauses
 * off screen. Uses the text colour by default, so it fits light and dark
 * themes. Zero dependencies.
 */
export default function DotMatrix({
  color = 'currentColor',
  gap = 22, // px between dots
  dotSize = 1.4, // resting radius in px
  radius = 150, // cursor reach in px, 0 = off
  wave = true,
  speed = 1,
  className = '',
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const opts = useRef({});
  opts.current = { color, gap, dotSize, radius, wave, speed };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const { color, gap, dotSize, radius, wave, speed } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      const cols = Math.ceil(w / gap) + 1;
      const rows = Math.ceil(h / gap) + 1;
      const ox = (w - (cols - 1) * gap) / 2;
      const oy = (h - (rows - 1) * gap) / 2;
      const cx = w / 2;
      const cy = h / 2;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          let x = ox + i * gap;
          let y = oy + j * gap;
          let a = 0.22;
          let r = dotSize;
          if (wave && !still) {
            const d = Math.hypot(x - cx, y - cy);
            const s = (Math.sin(d * 0.018 - t * 1.6 * speed) + 1) / 2;
            a += s * 0.28;
            r += s * dotSize * 0.35;
          }
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < radius) {
              const f = (1 - d / radius) ** 2 * mouse.f;
              a += f * 0.75;
              r += f * dotSize * 1.8;
              if (d > 0) {
                x += (dx / d) * f * 7;
                y += (dy / d) * f * 7;
              }
            }
          }
          ctx.globalAlpha = Math.min(1, a);
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      raf = 0;
      if (!visible) return;
      if (!still) t += Math.min(64, now - last) / 1000;
      last = now;
      // ease the cursor influence in and out
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.12;
      draw();
      if (!still || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`dot-matrix \${className}\`}>
      <canvas ref={canvasRef} className="dot-matrix__canvas" aria-hidden="true" />
      {children && <div className="dot-matrix__content">{children}</div>}
    </div>
  );
}
`,wr=`.elastic-letters {
  position: relative;
  margin: 0;
}

.elastic-letters__word {
  display: inline-block;
  white-space: nowrap;
}

.elastic-letters__char {
  display: inline-block;
  will-change: transform;
  user-select: none;
}
`,Tr=`import { useEffect, useRef } from 'react';
import './ElasticLetters.css';

/**
 * ElasticLetters — every letter hangs on its own spring. The cursor
 * pushes letters out of the way and they wobble back into place.
 * Inherits your font, size and colour. Respects reduced motion.
 * Zero dependencies.
 */
export default function ElasticLetters({
  text = 'Push the letters around',
  as: Tag = 'h2',
  radius = 110, // cursor reach in px
  strength = 36, // how far letters get pushed, in px
  stiffness = 0.12, // spring pull, 0–1
  damping = 0.8, // 0–1, lower wobbles longer
  className = '',
}) {
  const wrapRef = useRef(null);
  const letters = useRef([]);
  const opts = useRef({});
  opts.current = { radius, strength, stiffness, damping };

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const els = letters.current.filter(Boolean);
    const s = els.map(() => ({ cx: 0, cy: 0, x: 0, y: 0, vx: 0, vy: 0 }));
    const mouse = { x: -9999, y: -9999, on: false };
    let raf = 0;

    // rest centres, from layout offsets (these ignore transforms)
    const measure = () => {
      els.forEach((el, i) => {
        let x = el.offsetWidth / 2;
        let y = el.offsetHeight / 2;
        let n = el;
        while (n && n !== wrap) {
          x += n.offsetLeft;
          y += n.offsetTop;
          n = n.offsetParent;
        }
        s[i].cx = x;
        s[i].cy = y;
      });
    };

    const tick = () => {
      raf = 0;
      const { radius, strength, stiffness, damping } = opts.current;
      let moving = false;
      els.forEach((el, i) => {
        const p = s[i];
        let tx = 0;
        let ty = 0;
        if (mouse.on) {
          const dx = p.cx - mouse.x;
          const dy = p.cy - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < radius) {
            const f = (1 - d / radius) ** 2 * strength;
            tx = (dx / d) * f;
            ty = (dy / d) * f;
          }
        }
        p.vx = (p.vx + (tx - p.x) * stiffness) * damping;
        p.vy = (p.vy + (ty - p.y) * stiffness) * damping;
        p.x += p.vx;
        p.y += p.vy;
        if (Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(tx - p.x) + Math.abs(ty - p.y) > 0.02) moving = true;
        const rot = Math.max(-18, Math.min(18, p.vx * 1.6));
        el.style.transform = \`translate(\${p.x.toFixed(2)}px, \${p.y.toFixed(2)}px) rotate(\${rot.toFixed(2)}deg)\`;
      });
      if (moving || mouse.on) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      const reach = opts.current.radius;
      const inside = e.clientX > r.left - reach && e.clientX < r.right + reach && e.clientY > r.top - reach && e.clientY < r.bottom + reach;
      if (!inside && !mouse.on) return;
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = inside;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      els.forEach((el) => {
        el.style.transform = '';
      });
    };
  }, [text]);

  let k = 0;
  letters.current = [];
  const words = text.split(' ');

  return (
    <Tag ref={wrapRef} className={\`elastic-letters \${className}\`} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden="true">
          <span className="elastic-letters__word">
            {Array.from(word).map((ch) => {
              const i = k++;
              return (
                <span key={i} ref={(el) => {
                    letters.current[i] = el;
                  }} className="elastic-letters__char">
                  {ch}
                </span>
              );
            })}
          </span>
          {wi < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}
`,Er=`.expanding-panels {
  display: flex;
  gap: var(--ep-gap);
  width: 100%;
  height: var(--ep-height);
}

.expanding-panels__panel {
  position: relative;
  flex: 1 1 0;
  min-width: 56px;
  overflow: hidden;
  border-radius: 18px;
  cursor: pointer;
  outline-offset: 3px;
  transition: flex-grow var(--ep-duration) cubic-bezier(0.22, 1, 0.36, 1);
}

.expanding-panels__panel[data-open] {
  flex-grow: 5;
  cursor: default;
}

/* flat shade so text stays readable on photos */
.expanding-panels__shade {
  position: absolute;
  inset: 0;
  background: rgba(10, 10, 9, 0.45);
}

.expanding-panels__index {
  position: absolute;
  top: 18px;
  left: 18px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  letter-spacing: 0.12em;
  opacity: 0.7;
}

.expanding-panels__spine {
  position: absolute;
  left: 50%;
  bottom: 22px;
  writing-mode: vertical-rl;
  transform: translateX(-50%) rotate(180deg);
  white-space: nowrap;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.01em;
  transition: opacity calc(var(--ep-duration) * 0.5) ease;
}

.expanding-panels__panel[data-open] .expanding-panels__spine {
  opacity: 0;
}

.expanding-panels__body {
  position: absolute;
  left: 24px;
  right: 24px;
  bottom: 22px;
  min-width: 240px;
  opacity: 0;
  transform: translateY(12px);
  transition:
    opacity calc(var(--ep-duration) * 0.4) ease,
    transform calc(var(--ep-duration) * 0.4) ease;
  pointer-events: none;
}

.expanding-panels__panel[data-open] .expanding-panels__body {
  opacity: 1;
  transform: none;
  transition-delay: calc(var(--ep-duration) * 0.35);
  pointer-events: auto;
}

.expanding-panels__title {
  margin: 0;
  font-size: clamp(22px, 3vw, 30px);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.05;
}

.expanding-panels__subtitle {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.5;
  opacity: 0.75;
  max-width: 36ch;
}

.expanding-panels__content {
  margin-top: 14px;
}

@media (max-width: 640px) {
  .expanding-panels {
    flex-direction: column;
  }
  .expanding-panels__panel {
    min-width: 0;
    min-height: 48px;
  }
  .expanding-panels__spine {
    left: 56px;
    bottom: auto;
    top: 50%;
    writing-mode: horizontal-tb;
    transform: translateY(-50%);
  }
  .expanding-panels__index {
    top: 50%;
    transform: translateY(-50%);
  }
  .expanding-panels__panel[data-open] .expanding-panels__index {
    top: 18px;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .expanding-panels__panel,
  .expanding-panels__spine,
  .expanding-panels__body {
    transition: none !important;
  }
}
`,Dr=`import { useState } from 'react';
import './ExpandingPanels.css';

/**
 * ExpandingPanels — a row of panels where the active one opens wide and
 * the others fold into slim spines with vertical titles. Opens on hover,
 * focus or click. Stacks vertically on small screens. Zero dependencies.
 */
export default function ExpandingPanels({
  items = [], // { title, subtitle?, content?, color?, textColor?, image? }[]
  defaultIndex = 0,
  trigger = 'hover', // 'hover' | 'click'
  height = 380, // px
  gap = 8, // px
  duration = 700, // ms
  className = '',
}) {
  const [active, setActive] = useState(defaultIndex);

  return (
    <div
      className={\`expanding-panels \${className}\`}
      style={{ '--ep-height': \`\${height}px\`, '--ep-gap': \`\${gap}px\`, '--ep-duration': \`\${duration}ms\` }}
    >
      {items.map((item, i) => {
        const open = i === active;
        return (
          <div
            key={i}
            className="expanding-panels__panel"
            data-open={open ? '' : undefined}
            role="button"
            tabIndex={0}
            aria-expanded={open}
            onMouseEnter={trigger === 'hover' ? () => setActive(i) : undefined}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(i);
              }
            }}
            style={{
              background: item.image ? \`center / cover no-repeat url(\${item.image})\` : item.color || '#1B1B18',
              color: item.textColor || '#ECE8DF',
            }}
          >
            {item.image && <span className="expanding-panels__shade" aria-hidden="true" />}
            <span className="expanding-panels__index">{String(i + 1).padStart(2, '0')}</span>
            <span className="expanding-panels__spine" aria-hidden={open}>
              {item.title}
            </span>
            <div className="expanding-panels__body" aria-hidden={!open}>
              <h3 className="expanding-panels__title">{item.title}</h3>
              {item.subtitle && <p className="expanding-panels__subtitle">{item.subtitle}</p>}
              {item.content && <div className="expanding-panels__content">{item.content}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
`,Or=`.follow-cursor {
  position: relative;
  isolation: isolate;
}

@media (pointer: fine) {
  .follow-cursor[data-hide][data-active],
  .follow-cursor[data-hide][data-active] * {
    cursor: none !important;
  }
}

.follow-cursor__ring,
.follow-cursor__dot {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10;
  pointer-events: none;
  border-radius: 999px;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.follow-cursor[data-active] .follow-cursor__ring,
.follow-cursor[data-active] .follow-cursor__dot {
  opacity: 1;
}

.follow-cursor__ring {
  display: grid;
  place-items: center;
  width: var(--fc-size);
  height: var(--fc-size);
  border: 1px solid var(--fc-color);
  transition:
    opacity 0.25s ease,
    background-color 0.25s ease,
    border-color 0.25s ease;
}

.follow-cursor__dot {
  width: var(--fc-dot);
  height: var(--fc-dot);
  background: var(--fc-color);
}

/* over a link or button the ring fills softly */
.follow-cursor[data-hover] .follow-cursor__ring {
  background: color-mix(in srgb, var(--fc-color) 12%, transparent);
}

/* over a [data-cursor] element the ring becomes a solid label */
.follow-cursor[data-label] .follow-cursor__ring {
  background: var(--fc-color);
}

.follow-cursor[data-label] .follow-cursor__dot {
  opacity: 0;
}

.follow-cursor__label {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: calc(var(--fc-size) * 0.15);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--fc-label);
  opacity: 0;
  transition: opacity 0.2s ease;
}

.follow-cursor[data-label] .follow-cursor__label {
  opacity: 1;
}

.follow-cursor[data-blend] .follow-cursor__ring,
.follow-cursor[data-blend] .follow-cursor__dot {
  mix-blend-mode: difference;
}
`,kr=`import { useEffect, useRef } from 'react';
import './FollowCursor.css';

const TARGETS = '[data-cursor], a, button, [role="button"], input, textarea, select, label';

/**
 * FollowCursor — a custom cursor for one area of your page: a dot that
 * sticks to the pointer and a ring that trails behind it. The ring grows
 * over links and buttons, and shows a label over anything with a
 * data-cursor="View" attribute. Mouse only; touch keeps the normal
 * behaviour. Zero dependencies.
 */
export default function FollowCursor({
  children,
  color = '#ECE8DF',
  labelColor = '#121210', // text inside the ring when it shows a label
  size = 34, // ring diameter in px
  dotSize = 6, // px
  smoothing = 0.18, // 0–1, lower trails further behind
  hoverScale = 1.8,
  blend = false, // mix-blend-mode: difference, inverts what's under it
  hideCursor = true,
  className = '',
}) {
  const wrapRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const labelRef = useRef(null);
  const opts = useRef({});
  opts.current = { smoothing, hoverScale };

  useEffect(() => {
    const wrap = wrapRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0, s: 1 };
    let scale = 1;
    let raf = 0;

    const render = () => {
      ring.style.transform = \`translate3d(\${pos.x}px, \${pos.y}px, 0) translate(-50%, -50%) scale(\${pos.s})\`;
      dot.style.transform = \`translate3d(\${target.x}px, \${target.y}px, 0) translate(-50%, -50%)\`;
    };
    const tick = () => {
      const k = still ? 1 : opts.current.smoothing;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      pos.s += (scale - pos.s) * (still ? 1 : 0.2);
      render();
      const done = Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1 && Math.abs(scale - pos.s) < 0.005;
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = wrap.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      if (!wrap.hasAttribute('data-active')) {
        // first move: jump straight to the pointer instead of flying in from a corner
        pos.x = target.x;
        pos.y = target.y;
        wrap.setAttribute('data-active', '');
      }
      const found = e.target instanceof Element ? e.target.closest(TARGETS) : null;
      const hit = found && wrap.contains(found) ? found : null;
      const text = hit ? hit.getAttribute('data-cursor') : null;
      label.textContent = text || '';
      wrap.toggleAttribute('data-hover', Boolean(hit));
      wrap.toggleAttribute('data-label', Boolean(text));
      scale = hit ? (text ? opts.current.hoverScale * 1.6 : opts.current.hoverScale) : 1;
      kick();
    };
    const onLeave = () => wrap.removeAttribute('data-active');
    const onDown = () => {
      scale *= 0.8;
      kick();
    };
    const onUp = () => {
      scale /= 0.8;
      kick();
    };

    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('pointerdown', onDown);
    wrap.addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('pointerdown', onDown);
      wrap.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={\`follow-cursor \${className}\`}
      data-blend={blend ? '' : undefined}
      data-hide={hideCursor ? '' : undefined}
      style={{ '--fc-color': color, '--fc-label': labelColor, '--fc-size': \`\${size}px\`, '--fc-dot': \`\${dotSize}px\` }}
    >
      {children}
      <div ref={ringRef} className="follow-cursor__ring" aria-hidden="true">
        <span ref={labelRef} className="follow-cursor__label" />
      </div>
      <div ref={dotRef} className="follow-cursor__dot" aria-hidden="true" />
    </div>
  );
}
`,Ar=`.glyph-field {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
}

.glyph-field__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
}

.glyph-field__content {
  position: relative;
  height: 100%;
}
`,jr=`import { useEffect, useRef } from 'react';
import './GlyphField.css';

/**
 * GlyphField — a living field of ASCII glyphs. Slow interference waves
 * set how dense each character is, the cursor brightens the field around
 * it and a click sends a ripple through it. Canvas based, pauses off
 * screen. Uses the text colour by default. Zero dependencies.
 */
export default function GlyphField({
  color = 'currentColor',
  chars = ' .:-=+*#%@', // light to dense
  cellSize = 14, // px per glyph
  speed = 1,
  radius = 140, // cursor reach in px, 0 = off
  ripple = true, // click to send a ripple
  className = '',
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const opts = useRef({});
  opts.current = { color, chars, cellSize, speed, radius, ripple };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    const waves = []; // click ripples: { x, y, t }
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const { color, chars, cellSize, speed, radius } = opts.current;
      const set = chars.length ? chars : ' .';
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      const cell = Math.max(6, cellSize);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      ctx.font = \`\${Math.round(cell * 0.92)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace\`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      const ox = (w - cols * cell) / 2 + cell / 2;
      const oy = (h - rows * cell) / 2 + cell / 2;
      const s = t * speed;
      for (let i = waves.length - 1; i >= 0; i--) if (t - waves[i].t > 2.2) waves.splice(i, 1);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = ox + i * cell;
          const y = oy + j * cell;
          // three slow waves crossing each other
          let v =
            0.5 +
            0.22 * Math.sin(x * 0.011 + s * 0.6) * Math.cos(y * 0.013 - s * 0.45) +
            0.18 * Math.sin((x + y) * 0.006 - s * 0.8) +
            0.1 * Math.sin(Math.hypot(x - w * 0.7, y - h * 0.3) * 0.02 - s * 1.2);
          v = v * 0.75 - 0.08;
          if (radius > 0 && mouse.f > 0.001) {
            const d = Math.hypot(x - mouse.x, y - mouse.y);
            if (d < radius) v += (1 - d / radius) ** 2 * 0.85 * mouse.f;
          }
          for (const r of waves) {
            const age = t - r.t;
            const ring = age * 420;
            const d = Math.hypot(x - r.x, y - r.y) - ring;
            v += Math.exp(-(d * d) / 700) * (1 - age / 2.2) * 0.9;
          }
          if (v <= 0.02) continue;
          const k = Math.min(set.length - 1, Math.floor(Math.min(1, v) * set.length));
          const ch = set[k];
          if (ch === ' ') continue;
          ctx.globalAlpha = Math.min(1, 0.2 + v * 0.8);
          ctx.fillText(ch, x, y);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      if (!still) t += dt;
      else if (waves.length) t += dt; // ripples are user driven, so they still play
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.12;
      draw();
      if (!still || waves.length || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const local = (e) => {
      const r = wrap.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const onMove = (e) => {
      [mouse.x, mouse.y] = local(e);
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    const onDown = (e) => {
      if (!opts.current.ripple) return;
      const [x, y] = local(e);
      waves.push({ x, y, t });
      if (waves.length > 6) waves.shift();
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('pointerdown', onDown);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`glyph-field \${className}\`}>
      <canvas ref={canvasRef} className="glyph-field__canvas" aria-hidden="true" />
      {children && <div className="glyph-field__content">{children}</div>}
    </div>
  );
}
`,Mr=`.grid-beams {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
}

.grid-beams__grid {
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image:
    linear-gradient(to right, var(--gb-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--gb-line) 1px, transparent 1px);
  background-size: var(--gb-cell) var(--gb-cell);
  -webkit-mask-image: radial-gradient(ellipse at center, #000 45%, transparent 95%);
  mask-image: radial-gradient(ellipse at center, #000 45%, transparent 95%);
}

.grid-beams__beam {
  position: absolute;
  opacity: 0;
  animation-name: grid-beam-x;
  animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  animation-iteration-count: infinite;
}

.grid-beams__beam--x {
  left: 0;
  width: 160px;
  height: 1.5px;
  background: linear-gradient(90deg, transparent, var(--gb-color));
  box-shadow: 0 0 14px 1px var(--gb-color);
}

.grid-beams__beam--y {
  top: 0;
  width: 1.5px;
  height: 160px;
  background: linear-gradient(180deg, transparent, var(--gb-color));
  box-shadow: 0 0 14px 1px var(--gb-color);
  animation-name: grid-beam-y;
}

.grid-beams__beam--x.is-reverse {
  background: linear-gradient(270deg, transparent, var(--gb-color));
  animation-direction: reverse;
}

.grid-beams__beam--y.is-reverse {
  background: linear-gradient(0deg, transparent, var(--gb-color));
  animation-direction: reverse;
}

.grid-beams__content {
  position: relative;
  height: 100%;
}

@keyframes grid-beam-x {
  0% { transform: translateX(-160px); opacity: 0; }
  10% { opacity: 1; }
  70% { opacity: 1; }
  100% { transform: translateX(var(--gb-w, 1600px)); opacity: 0; }
}

@keyframes grid-beam-y {
  0% { transform: translateY(-160px); opacity: 0; }
  10% { opacity: 1; }
  70% { opacity: 1; }
  100% { transform: translateY(var(--gb-h, 1000px)); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .grid-beams__beam {
    display: none;
  }
}
`,Nr=`import { useEffect, useMemo, useRef, useState } from 'react';
import './GridBeams.css';

/**
 * GridBeams — a fine grid with beams of light racing along its lines.
 * Beams snap to the grid and stay inside it. Pure CSS animation.
 * Zero dependencies.
 */
export default function GridBeams({
  cellSize = 48, // px
  beamCount = 8,
  color = '#FF8A3D',
  lineColor = 'rgba(255, 255, 255, 0.06)',
  speed = 1,
  className = '',
  children,
}) {
  const ref = useRef(null);
  const [size, setSize] = useState({ cols: 0, rows: 0 });

  // count how many grid lines fit, so every beam lands on a visible line
  useEffect(() => {
    const el = ref.current;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setSize({ cols: Math.floor(r.width / cellSize), rows: Math.floor(r.height / cellSize) });
      el.style.setProperty('--gb-w', \`\${r.width + 160}px\`);
      el.style.setProperty('--gb-h', \`\${r.height + 160}px\`);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, [cellSize]);

  const beams = useMemo(() => {
    if (!size.cols || !size.rows) return [];
    return Array.from({ length: beamCount }, (_, i) => {
      const axis = i % 2 ? 'y' : 'x';
      const max = axis === 'x' ? size.rows : size.cols;
      return {
        axis,
        line: 1 + Math.floor(Math.random() * Math.max(1, max - 1)),
        delay: Math.random() * 4,
        duration: 2.5 + Math.random() * 3,
        reverse: Math.random() > 0.5,
      };
    });
  }, [beamCount, size.cols, size.rows]);

  return (
    <div
      ref={ref}
      className={\`grid-beams \${className}\`}
      style={{ '--gb-cell': \`\${cellSize}px\`, '--gb-color': color, '--gb-line': lineColor }}
    >
      <div className="grid-beams__grid" aria-hidden="true">
        {beams.map((b, i) => (
          <span
            key={i}
            className={\`grid-beams__beam grid-beams__beam--\${b.axis} \${b.reverse ? 'is-reverse' : ''}\`}
            style={{
              [b.axis === 'x' ? 'top' : 'left']: \`\${b.line * cellSize}px\`,
              animationDelay: \`\${b.delay / speed}s\`,
              animationDuration: \`\${b.duration / speed}s\`,
            }}
          />
        ))}
      </div>
      {children && <div className="grid-beams__content">{children}</div>}
    </div>
  );
}
`,Pr=`.liquid-gradient {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background: var(--lg-fallback);
}

.liquid-gradient__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  display: block;
}

.liquid-gradient__content {
  position: relative;
  height: 100%;
}
`,Fr=`import { useEffect, useRef } from 'react';
import './LiquidGradient.css';

/**
 * LiquidGradient — a flowing, film-grain gradient rendered on the GPU
 * with a tiny WebGL shader. Reacts softly to the cursor. Zero dependencies.
 */
const VERT = \`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}\`;
const FRAG = \`precision highp float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uGrain;
uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform vec3 uBg;
void main(){
  vec2 p=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y);
  p+=(uMouse-.5)*.25;
  float t=uTime;
  for(int i=1;i<6;i++){
    float f=float(i);
    p.x+=.35/f*sin(f*2.2*p.y+t+.4*f);
    p.y+=.35/f*cos(f*1.8*p.x+t*.8+.6*f);
  }
  float a=.5+.5*sin(p.x*1.6+t*.7);
  float b=.5+.5*cos(p.y*1.4-t*.9);
  vec3 col=mix(uBg,uC1,smoothstep(.15,.95,a));
  col=mix(col,uC2,smoothstep(.35,1.,b)*.85);
  col=mix(col,uC3,smoothstep(.55,1.,a*b)*.9);
  float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  col+=(g-.5)*uGrain;
  gl_FragColor=vec4(col,1.);
}\`;

const hexToRgb = (hex) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

export default function LiquidGradient({
  colors = ['#FF8A3D', '#FF3D8B', '#7C5CFF'],
  background = '#0C1014',
  speed = 1,
  grain = 0.08, // 0 = clean, 0.15 = heavy film grain
  interactive = true,
  className = '',
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const opts = useRef({});
  opts.current = { colors, background, speed, grain, interactive };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return; // very old browser: the CSS fallback background stays visible

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name) => gl.getUniformLocation(prog, name);
    const U = {
      res: u('uRes'), time: u('uTime'), mouse: u('uMouse'), grain: u('uGrain'),
      c1: u('uC1'), c2: u('uC2'), c3: u('uC3'), bg: u('uBg'),
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener('pointermove', onMove);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let t = 0;
    let last = performance.now();
    const frame = (now) => {
      const o = opts.current;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible) {
        t += dt * 0.35 * o.speed;
        if (o.interactive) {
          mouse.x += (mouse.tx - mouse.x) * 0.04;
          mouse.y += (mouse.ty - mouse.y) * 0.04;
        }
        const [c1, c2, c3] = o.colors.map(hexToRgb);
        gl.uniform2f(U.res, canvas.width, canvas.height);
        gl.uniform1f(U.time, t);
        gl.uniform2f(U.mouse, o.interactive ? mouse.x : 0.5, o.interactive ? mouse.y : 0.5);
        gl.uniform1f(U.grain, o.grain);
        gl.uniform3fv(U.c1, c1);
        gl.uniform3fv(U.c2, c2 || c1);
        gl.uniform3fv(U.c3, c3 || c1);
        gl.uniform3fv(U.bg, hexToRgb(o.background));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (!still) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={\`liquid-gradient \${className}\`}
      style={{ '--lg-fallback': \`linear-gradient(135deg, \${colors.join(', ')})\` }}
    >
      <canvas ref={canvasRef} className="liquid-gradient__canvas" aria-hidden="true" />
      {children && <div className="liquid-gradient__content">{children}</div>}
    </div>
  );
}
`,Ir=`.magnet {
  display: inline-block;
  position: relative;
}

.magnet__inner {
  will-change: transform;
}

@media (prefers-reduced-motion: reduce) {
  .magnet__inner {
    transform: none !important;
  }
}
`,Lr=`import { useEffect, useRef } from 'react';
import './Magnet.css';

/**
 * Magnet — pulls its children toward the cursor when the cursor
 * comes near, then springs back. Zero dependencies.
 */
export default function Magnet({
  children,
  strength = 0.35, // 0 = no pull, 1 = follows the cursor
  padding = 80, // px around the element that activates the pull
  disabled = false,
  className = '',
}) {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;

    const reset = () => {
      inner.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';
      inner.style.transform = 'translate3d(0, 0, 0)';
    };

    if (disabled) {
      reset();
      return;
    }

    let active = false;
    const onMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const inside =
        Math.abs(dx) < rect.width / 2 + padding &&
        Math.abs(dy) < rect.height / 2 + padding;

      if (inside) {
        active = true;
        inner.style.transition = 'transform 0.2s ease-out';
        inner.style.transform = \`translate3d(\${dx * strength}px, \${dy * strength}px, 0)\`;
      } else if (active) {
        active = false;
        reset();
      }
    };

    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
    };
  }, [strength, padding, disabled]);

  return (
    <div ref={wrapRef} className={\`magnet \${className}\`}>
      <div ref={innerRef} className="magnet__inner">
        {children}
      </div>
    </div>
  );
}
`,Rr=`.number-ticker {
  display: inline-flex;
  align-items: baseline;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.number-ticker__window {
  display: inline-block;
  height: 1em;
  overflow: hidden;
}

.number-ticker__reel {
  display: flex;
  flex-direction: column;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
}

.number-ticker__reel > span {
  display: block;
  height: 1em;
  line-height: 1;
  text-align: center;
}

@media (prefers-reduced-motion: reduce) {
  .number-ticker__reel {
    transition: none !important;
  }
}
`,zr=`import { useEffect, useRef, useState } from 'react';
import './NumberTicker.css';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

/** 12480.5 -> "12,480.50" with your separator and number of decimals. */
const format = (value, decimals, separator) => {
  const [int, frac] = Math.abs(value).toFixed(decimals).split('.');
  const grouped = int.replace(/\\B(?=(\\d{3})+$)/g, separator);
  return frac ? \`\${grouped}.\${frac}\` : grouped;
};

/**
 * NumberTicker — an odometer. Each digit rolls into place on its own
 * reel when the number scrolls into view, and rolls again whenever the
 * value changes. Inherits your font and colour. Zero dependencies.
 */
export default function NumberTicker({
  value = 12480,
  decimals = 0,
  prefix = '',
  suffix = '',
  separator = ',',
  duration = 1600, // ms per reel
  stagger = 70, // ms between reels, starting from the right
  className = '',
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const text = format(value, decimals, separator);
  const sign = value < 0 ? '-' : '';
  const chars = Array.from(text);
  let digitFromEnd = chars.filter((c) => c >= '0' && c <= '9').length;

  return (
    <span ref={ref} className={\`number-ticker \${className}\`} role="img" aria-label={\`\${sign}\${prefix}\${text}\${suffix}\`}>
      <span aria-hidden="true">{sign + prefix}</span>
      {chars.map((ch, i) => {
        const key = chars.length - i; // keyed from the right, so reels survive a change in length
        if (ch < '0' || ch > '9') {
          return (
            <span key={\`s\${key}\`} aria-hidden="true">
              {ch}
            </span>
          );
        }
        digitFromEnd--;
        return (
          <span key={\`d\${key}\`} className="number-ticker__window" aria-hidden="true">
            <span
              className="number-ticker__reel"
              style={{
                transform: \`translateY(\${shown ? -Number(ch) * 10 : 0}%)\`,
                transitionDuration: \`\${duration}ms\`,
                transitionDelay: \`\${digitFromEnd * stagger}ms\`,
              }}
            >
              {DIGITS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        );
      })}
      <span aria-hidden="true">{suffix}</span>
    </span>
  );
}
`,Br=`.particle-field {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
}

.particle-field__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
}

.particle-field__content {
  position: relative;
  height: 100%;
}
`,Vr=`import { useEffect, useRef } from 'react';
import './ParticleField.css';

/**
 * ParticleField — drifting particles that link up when close and
 * scatter away from the cursor. Canvas based. Zero dependencies.
 */
export default function ParticleField({
  count = 90,
  color = '#FF8A3D',
  linkDistance = 120, // px
  speed = 0.4,
  mouseRadius = 140, // px, 0 = no interaction
  className = '',
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const opts = useRef({});
  opts.current = { color, linkDistance, speed, mouseRadius };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let dpr = 1;
    let parts = [];
    const mouse = { x: -9999, y: -9999 };

    const seed = () => {
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5),
        vy: (Math.random() - 0.5),
        r: Math.random() * 1.6 + 0.6,
      }));
    };
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (!parts.length) seed();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap);

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const { color, linkDistance, speed, mouseRadius } = opts.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;

      for (const p of parts) {
        if (mouseRadius > 0) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < mouseRadius && d > 0) {
            const f = (1 - d / mouseRadius) * 1.6;
            p.x += (dx / d) * f;
            p.y += (dy / d) * f;
          }
        }
        p.x += p.vx * speed;
        p.y += p.vy * speed;
        if (p.x < 0) p.x += w;
        if (p.x > w) p.x -= w;
        if (p.y < 0) p.y += h;
        if (p.y > h) p.y -= h;
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < parts.length; i++) {
        const a = parts[i];
        for (let j = i + 1; j < parts.length; j++) {
          const b = parts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDistance) {
            ctx.globalAlpha = (1 - d / linkDistance) * 0.35;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 0.9;
      for (const p of parts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [count]);

  return (
    <div ref={wrapRef} className={\`particle-field \${className}\`}>
      <canvas ref={canvasRef} className="particle-field__canvas" aria-hidden="true" />
      {children && <div className="particle-field__content">{children}</div>}
    </div>
  );
}
`,Hr=`.rotating-text {
  position: relative;
  display: inline-flex;
  vertical-align: bottom;
  overflow: hidden;
  padding-bottom: 0.08em;
  transition: width 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.rotating-text__measure {
  position: absolute;
  visibility: hidden;
  white-space: pre;
  pointer-events: none;
}

.rotating-text__word {
  display: inline-flex;
  white-space: pre;
}

.rotating-text__char {
  display: inline-block;
  animation: rotating-text-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

@keyframes rotating-text-in {
  from {
    transform: translateY(110%);
    opacity: 0;
    filter: blur(6px);
  }
  to {
    transform: none;
    opacity: 1;
    filter: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rotating-text__char {
    animation: none;
  }
}
`,Ur=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './RotatingText.css';

/**
 * RotatingText — cycles through words with a staggered letter roll
 * and a smooth width change. Zero dependencies.
 */
export default function RotatingText({
  words = ['websites', 'products', 'brands'],
  interval = 2200, // ms each word stays
  stagger = 30, // ms between letters
  className = '',
}) {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState('auto');
  const measureRef = useRef(null);

  useEffect(() => {
    if (words.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  useLayoutEffect(() => {
    if (measureRef.current) setWidth(\`\${measureRef.current.offsetWidth}px\`);
  }, [index, words]);

  const word = words[index % words.length] || '';

  return (
    <span className={\`rotating-text \${className}\`} style={{ width }} aria-live="polite">
      <span ref={measureRef} className="rotating-text__measure" aria-hidden="true">
        {word}
      </span>
      <span key={index} className="rotating-text__word" aria-label={word}>
        {Array.from(word).map((ch, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="rotating-text__char"
            style={{ animationDelay: \`\${i * stagger}ms\` }}
          >
            {ch === ' ' ? '\xA0' : ch}
          </span>
        ))}
      </span>
    </span>
  );
}
`,Wr=`.scramble-text {
  display: inline-block;
  font-variant-numeric: tabular-nums;
  white-space: pre-wrap;
}
`,Gr=`import { useCallback, useEffect, useRef, useState } from 'react';
import './ScrambleText.css';

/**
 * ScrambleText — text that decrypts itself, left to right, out of random
 * glyphs. Plays when it scrolls into view and/or on hover. Zero dependencies.
 */
export default function ScrambleText({
  text = 'Decrypting the future',
  trigger = 'both', // 'view' | 'hover' | 'both'
  speed = 30, // ms per frame
  scramble = 6, // random frames before each letter settles
  characters = '!<>-_\\\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
  as: Tag = 'span',
  className = '',
}) {
  const ref = useRef(null);
  const timer = useRef(0);
  const [out, setOut] = useState(text);

  const play = useCallback(() => {
    clearInterval(timer.current);
    let frame = 0;
    const total = text.length * 1 + scramble;
    timer.current = setInterval(() => {
      const settled = Math.max(0, frame - scramble);
      setOut(
        Array.from(text)
          .map((ch, i) => {
            if (ch === ' ' || i < settled) return ch;
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join('')
      );
      if (frame++ >= total) {
        clearInterval(timer.current);
        setOut(text);
      }
    }, speed);
  }, [text, speed, scramble, characters]);

  useEffect(() => {
    setOut(text);
    if (trigger === 'hover') return;
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        play();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer.current);
    };
  }, [text, trigger, play]);

  return (
    <Tag
      ref={ref}
      aria-label={text}
      className={\`scramble-text \${className}\`}
      onMouseEnter={trigger !== 'view' ? play : undefined}
    >
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
}
`,Kr=`.scroll-highlight {
  --sh-p: 0;
  margin: 0;
}

.scroll-highlight__word {
  opacity: clamp(var(--sh-dim), calc(var(--sh-p) * var(--sh-n) - var(--i)), 1);
  transition: opacity 0.15s linear;
}

@media (prefers-reduced-motion: reduce) {
  .scroll-highlight__word {
    opacity: 1;
  }
}
`,qr=`import { useEffect, useRef } from 'react';
import './ScrollHighlight.css';

/**
 * ScrollHighlight — a paragraph that lights up word by word as you
 * scroll through it. One CSS variable drives every word, so it stays
 * smooth even for long text. Zero dependencies.
 */
export default function ScrollHighlight({
  text = 'Great interfaces feel inevitable. Every pixel earns its place, every motion has a reason.',
  dimOpacity = 0.15,
  start = 0.85, // where it starts, as a fraction of viewport height
  end = 0.35, // where it finishes
  scrollContainer, // optional ref to a scrolling element (defaults to the page)
  as: Tag = 'p',
  className = '',
}) {
  const ref = useRef(null);
  const words = text.split(/\\s+/);

  useEffect(() => {
    const el = ref.current;
    const scroller = scrollContainer?.current || window;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const box =
        scroller === window
          ? { top: 0, height: window.innerHeight }
          : scroller.getBoundingClientRect();
      const from = box.top + box.height * start;
      const to = box.top + box.height * end - r.height;
      const p = Math.min(1, Math.max(0, (from - r.top) / (from - to)));
      el.style.setProperty('--sh-p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollContainer, start, end]);

  return (
    <Tag
      ref={ref}
      className={\`scroll-highlight \${className}\`}
      style={{ '--sh-n': words.length, '--sh-dim': dimOpacity }}
    >
      {words.map((w, i) => (
        <span key={i} className="scroll-highlight__word" style={{ '--i': i }}>
          {w}{' '}
        </span>
      ))}
    </Tag>
  );
}
`,Jr=`.shiny-text {
  display: inline-block;
  color: transparent;
  background-image: linear-gradient(
    110deg,
    var(--shiny-base) 0%,
    var(--shiny-base) 40%,
    var(--shiny-shine) 50%,
    var(--shiny-base) 60%,
    var(--shiny-base) 100%
  );
  background-size: 250% 100%;
  background-repeat: no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: shiny-text-sweep var(--shiny-speed, 3s) linear infinite;
}

.shiny-text.is-disabled {
  animation: none;
  background-position: 0 0;
}

@keyframes shiny-text-sweep {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .shiny-text {
    animation: none;
  }
}
`,Yr=`import './ShinyText.css';

/**
 * ShinyText — a light sweep that glides across text on a loop.
 * Pure CSS animation. Zero dependencies.
 */
export default function ShinyText({
  text = 'Shiny text',
  speed = 3, // seconds per sweep
  baseColor = '#8A93A0',
  shineColor = '#FFFFFF',
  disabled = false,
  className = '',
}) {
  return (
    <span
      className={\`shiny-text \${disabled ? 'is-disabled' : ''} \${className}\`}
      style={{
        '--shiny-speed': \`\${speed}s\`,
        '--shiny-base': baseColor,
        '--shiny-shine': shineColor,
      }}
    >
      {text}
    </span>
  );
}
`,Xr=`.split-flap {
  display: inline-block;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-weight: 600;
  line-height: 1;
}

.split-flap__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.split-flap__board {
  display: inline-flex;
  gap: 0.08em;
}

.split-flap__tile {
  position: relative;
  display: inline-block;
  width: 0.82em;
  height: 1.22em;
  perspective: 3em;
}

/* a 1px seam across the middle, like the hinge on a real board */
.split-flap__tile::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
  margin-top: -0.5px;
  background: rgba(0, 0, 0, 0.55);
  z-index: 3;
}

.split-flap__half {
  position: absolute;
  left: 0;
  right: 0;
  height: 50%;
  overflow: hidden;
  background: var(--sf-tile);
  color: var(--sf-text);
  backface-visibility: hidden;
}

.split-flap__half--top {
  top: 0;
  border-radius: 0.09em 0.09em 0 0;
  transform-origin: 50% 100%;
}

.split-flap__half--bottom {
  bottom: 0;
  border-radius: 0 0 0.09em 0.09em;
  transform-origin: 50% 0;
}

.split-flap__glyph {
  position: absolute;
  left: 0;
  right: 0;
  height: 1.22em;
  line-height: 1.22em;
  text-align: center;
  white-space: pre;
}

.split-flap__half--bottom .split-flap__glyph {
  top: -0.61em;
}

.split-flap__leaf {
  z-index: 2;
}

.split-flap__leaf--top {
  animation: split-flap-fall calc(var(--sf-step) / 2) ease-in both;
}

.split-flap__leaf--bottom {
  transform: rotateX(90deg);
  animation: split-flap-land calc(var(--sf-step) / 2) ease-out calc(var(--sf-step) / 2) both;
}

@keyframes split-flap-fall {
  from {
    transform: rotateX(0deg);
  }
  to {
    transform: rotateX(-90deg);
  }
}

@keyframes split-flap-land {
  from {
    transform: rotateX(90deg);
  }
  to {
    transform: rotateX(0deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .split-flap__leaf {
    display: none;
  }
}
`,Zr=`import { useEffect, useRef, useState } from 'react';
import './SplitFlap.css';

const CHARSET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:!?-&/';

/** One tile. It steps through the alphabet until it shows its target. */
function Flap({ target, stepMs }) {
  const [cur, setCur] = useState(' ');
  const [prev, setPrev] = useState(' ');
  const [n, setN] = useState(0);

  useEffect(() => {
    if (cur === target) return undefined;
    const id = setTimeout(() => {
      const i = CHARSET.indexOf(cur);
      const jump = i < 0 || CHARSET.indexOf(target) < 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const next = jump ? target : CHARSET[(i + 1) % CHARSET.length];
      setPrev(cur);
      setCur(next);
      setN((x) => x + 1);
    }, stepMs);
    return () => clearTimeout(id);
  }, [cur, target, stepMs]);

  return (
    <span className="split-flap__tile">
      <span className="split-flap__half split-flap__half--top">
        <span className="split-flap__glyph">{cur}</span>
      </span>
      <span className="split-flap__half split-flap__half--bottom">
        <span className="split-flap__glyph">{prev}</span>
      </span>
      {n > 0 && (
        <>
          <span key={\`t\${n}\`} className="split-flap__half split-flap__half--top split-flap__leaf split-flap__leaf--top">
            <span className="split-flap__glyph">{prev}</span>
          </span>
          <span key={\`b\${n}\`} className="split-flap__half split-flap__half--bottom split-flap__leaf split-flap__leaf--bottom">
            <span className="split-flap__glyph">{cur}</span>
          </span>
        </>
      )}
    </span>
  );
}

/**
 * SplitFlap — an airport departure board. Each tile flips through the
 * alphabet, one leaf at a time, until it lands on its letter, then the
 * board moves on to the next word. Starts when it scrolls into view.
 * Font size sets the tile size. Zero dependencies.
 */
export default function SplitFlap({
  words = ['DEPARTING', 'ON TIME', 'BOARDING'],
  interval = 3200, // ms a word stays after it lands
  stepMs = 60, // ms per flip
  length = 0, // tiles; 0 = the longest word
  tileColor = '#1B1B18',
  textColor = '#ECE8DF',
  className = '',
}) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const list = words.length ? words.map((w) => String(w).toUpperCase()) : [''];
  const size = length || Math.max(...list.map((w) => w.length));
  const word = list[index % list.length];
  const shown = (active ? word : '').padEnd(size, ' ').slice(0, size);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active || list.length < 2) return undefined;
    // the longest a tile can take to land, plus the hold
    const id = setTimeout(() => setIndex((i) => (i + 1) % list.length), CHARSET.length * stepMs + interval);
    return () => clearTimeout(id);
  }, [active, index, list.length, stepMs, interval]);

  return (
    <span
      ref={ref}
      className={\`split-flap \${className}\`}
      style={{ '--sf-tile': tileColor, '--sf-text': textColor, '--sf-step': \`\${stepMs}ms\` }}
    >
      <span className="split-flap__sr" aria-live="polite">
        {word}
      </span>
      <span className="split-flap__board" aria-hidden="true">
        {Array.from(shown).map((c, i) => (
          <Flap key={i} target={c} stepMs={stepMs} />
        ))}
      </span>
    </span>
  );
}
`,Qr=`.split-text {
  margin: 0;
}

.split-text__word {
  display: inline-block;
  white-space: nowrap;
}

.split-text__piece {
  display: inline-block;
  opacity: 0;
  transition-property: opacity, transform, filter;
  transition-timing-function: cubic-bezier(0.2, 0.65, 0.3, 1);
  will-change: opacity, transform;
}

.split-text--bottom .split-text__piece {
  transform: translateY(0.6em);
}

.split-text--top .split-text__piece {
  transform: translateY(-0.6em);
}

.split-text--blur .split-text__piece {
  filter: blur(10px);
  transform: scale(1.15);
}

.split-text.is-visible .split-text__piece {
  opacity: 1;
  transform: none;
  filter: none;
}

@media (prefers-reduced-motion: reduce) {
  .split-text__piece {
    transition: none !important;
    opacity: 1;
    transform: none;
    filter: none;
  }
}
`,$r=`import { useEffect, useRef, useState } from 'react';
import './SplitText.css';

/**
 * SplitText — reveals text letter-by-letter (or word-by-word)
 * when it scrolls into view. Zero dependencies.
 */
export default function SplitText({
  text = 'Hello, CoderGallery!',
  splitBy = 'chars', // 'chars' | 'words'
  delay = 35, // ms between each piece
  duration = 700, // ms for each piece
  from = 'bottom', // 'bottom' | 'top' | 'blur'
  threshold = 0.2,
  as: Tag = 'p',
  className = '',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  let index = 0;
  const piece = (content, key) => (
    <span
      key={key}
      className="split-text__piece"
      style={{
        transitionDelay: \`\${index++ * delay}ms\`,
        transitionDuration: \`\${duration}ms\`,
      }}
    >
      {content}
    </span>
  );

  const words = text.split(' ');

  return (
    <Tag
      ref={ref}
      aria-label={text}
      className={\`split-text split-text--\${from} \${visible ? 'is-visible' : ''} \${className}\`}
    >
      {words.map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="split-text__word">
            {splitBy === 'words'
              ? piece(word, w)
              : Array.from(word).map((char, c) => piece(char, \`\${w}-\${c}\`))}
          </span>
          {w < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}
`,ei=`.spotlight-card {
  --spot-x: 50%;
  --spot-y: 50%;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  border-radius: 20px;
  padding: 28px;
  background: #12171d;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

/* soft glow */
.spotlight-card::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(
    calc(var(--spot-size) / 2) circle at var(--spot-x) var(--spot-y),
    var(--spot-color),
    transparent 100%
  );
  opacity: 0;
  transition: opacity 0.4s ease;
}

/* border highlight */
.spotlight-card::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  background: radial-gradient(
    calc(var(--spot-size) / 3) circle at var(--spot-x) var(--spot-y),
    var(--spot-color),
    transparent 100%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.4s ease;
  filter: saturate(2) brightness(1.6);
}

.spotlight-card:hover::before,
.spotlight-card:hover::after {
  opacity: 1;
}
`,ti=`import { useRef } from 'react';
import './SpotlightCard.css';

/**
 * SpotlightCard — a card with a soft glow that follows the cursor,
 * plus a matching border highlight. Zero dependencies.
 */
export default function SpotlightCard({
  children,
  spotlightColor = 'rgba(255, 138, 61, 0.22)',
  size = 380, // glow diameter in px
  className = '',
  style = {},
  ...rest
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', \`\${e.clientX - rect.left}px\`);
    el.style.setProperty('--spot-y', \`\${e.clientY - rect.top}px\`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      className={\`spotlight-card \${className}\`}
      {...rest}
      style={{ ...style, '--spot-color': spotlightColor, '--spot-size': \`\${size}px\` }}
    >
      {children}
    </div>
  );
}
`,ni=`.stack-scroll {
  display: flex;
  flex-direction: column;
  gap: var(--ss-gap);
}

.stack-scroll__item {
  position: sticky;
}

.stack-scroll__card {
  --ss-scale: 1;
  --ss-dim: 1;
  border-radius: 22px;
  overflow: hidden;
  transform: scale(var(--ss-scale));
  transform-origin: 50% 0;
  filter: brightness(var(--ss-dim));
  box-shadow: 0 -12px 40px -24px rgba(0, 0, 0, 0.5);
  will-change: transform;
}
`,ri=`import { Children, useEffect, useRef } from 'react';
import './StackScroll.css';

/**
 * StackScroll — cards pin to the top as you scroll and pile up like a
 * deck: each new card slides over the last one, which shrinks and dims
 * a touch. Pure CSS sticky positioning, with a little JavaScript for the
 * depth. Your children are the cards. Zero dependencies.
 */
export default function StackScroll({
  children,
  top = 80, // px from the top where the first card pins
  offset = 14, // px each next card pins lower, so the edges peek out
  gap = 120, // px of scrolling between cards
  scaleStep = 0.05, // how much a card shrinks for each card on top of it
  dim = 0.12, // how much a card darkens for each card on top of it
  scrollContainer, // optional ref to a scrolling element (defaults to the page)
  className = '',
}) {
  const ref = useRef(null);
  const cards = Children.toArray(children);

  useEffect(() => {
    const list = ref.current;
    const scroller = scrollContainer?.current || window;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const items = Array.from(list.children);
      const boxTop = scroller === window ? 0 : scroller.getBoundingClientRect().top;
      // how far each card has slid over the one before it (0 to 1)
      const arrive = items.map((el, j) => {
        if (j === 0) return 0;
        const prev = items[j - 1].getBoundingClientRect();
        const pin = boxTop + top + (j - 1) * offset;
        const from = pin + prev.height;
        const to = pin + offset;
        const t = el.getBoundingClientRect().top;
        return Math.min(1, Math.max(0, (from - t) / Math.max(1, from - to)));
      });
      let above = 0;
      for (let i = items.length - 1; i >= 0; i--) {
        const card = items[i].firstElementChild;
        card.style.setProperty('--ss-scale', String(1 - above * scaleStep));
        card.style.setProperty('--ss-dim', String(Math.max(0, 1 - above * dim)));
        above += arrive[i];
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    if (still) return undefined;
    update();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollContainer, top, offset, scaleStep, dim, cards.length]);

  return (
    <div ref={ref} className={\`stack-scroll \${className}\`} style={{ '--ss-gap': \`\${gap}px\` }}>
      {cards.map((card, i) => (
        <div key={i} className="stack-scroll__item" style={{ top: \`\${top + i * offset}px\` }}>
          <div className="stack-scroll__card">{card}</div>
        </div>
      ))}
    </div>
  );
}
`,ii=`.tactile-keys {
  display: inline-flex;
  flex-wrap: wrap;
  gap: var(--tk-gap);
  padding-bottom: var(--tk-depth);
}

.tactile-keys__key {
  position: relative;
  height: var(--tk-size);
  padding: 0;
  border: 0;
  border-radius: calc(var(--tk-size) * 0.2);
  background: var(--tk-color);
  color: var(--tk-text);
  font: inherit;
  font-size: calc(var(--tk-size) * 0.34);
  font-weight: 600;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  /* side wall, then a soft drop shadow */
  box-shadow:
    0 var(--tk-depth) 0 var(--tk-side),
    0 calc(var(--tk-depth) + 4px) 14px rgba(0, 0, 0, 0.28);
  transform: translateY(0);
  transition:
    transform 90ms cubic-bezier(0.3, 0.7, 0.4, 1.4),
    box-shadow 90ms cubic-bezier(0.3, 0.7, 0.4, 1.4);
}

/* the dished top of the cap */
.tactile-keys__key::before {
  content: '';
  position: absolute;
  inset: 8%;
  border-radius: calc(var(--tk-size) * 0.14);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.45),
    inset 0 -1px 0 rgba(0, 0, 0, 0.08);
  pointer-events: none;
}

.tactile-keys__key[data-down] {
  transform: translateY(calc(var(--tk-depth) - 1px));
  box-shadow:
    0 1px 0 var(--tk-side),
    0 2px 5px rgba(0, 0, 0, 0.25);
  transition-duration: 40ms;
}

.tactile-keys__key:focus-visible {
  outline: 2px solid var(--tk-color);
  outline-offset: calc(var(--tk-depth) + 3px);
}

.tactile-keys__cap {
  position: relative;
  display: grid;
  place-items: center;
  height: 100%;
  user-select: none;
}

@media (prefers-reduced-motion: reduce) {
  .tactile-keys__key {
    transition: none;
  }
}
`,ai=`import { useEffect, useRef, useState } from 'react';
import './TactileKeys.css';

const norm = (k) => (typeof k === 'string' ? { label: k } : k);
const toggle = (s, i, on) => {
  if (s.has(i) === on) return s;
  const next = new Set(s);
  if (on) next.add(i);
  else next.delete(i);
  return next;
};
const matches = (k, e) => (k.code ? k.code === e.code || k.code === e.key : k.label.toLowerCase() === e.key.toLowerCase());

/**
 * TactileKeys — chunky 3D keycaps that press down when you click them
 * or type the matching key on your keyboard. Flat colours, a solid side
 * wall and a soft drop shadow. Pass strings, or objects with a label,
 * a key code and a width in key units. Zero dependencies.
 */
export default function TactileKeys({
  keys = ['C', 'O', 'D', 'E'],
  size = 64, // px for a 1-unit key
  depth = 7, // px of side wall
  gap = 10,
  color = '#ECE8DF',
  textColor = '#121210',
  sideColor = '', // defaults to a darker shade of color
  keyboard = true, // press along with the real keyboard
  onPress = null,
  className = '',
}) {
  const list = keys.map(norm);
  const [down, setDown] = useState(() => new Set());
  const live = useRef({});
  live.current = { list, onPress };

  const press = (i, on) => setDown((s) => toggle(s, i, on));

  useEffect(() => {
    if (!keyboard) return undefined;
    const set = (i, on) => setDown((s) => toggle(s, i, on));
    const onDown = (e) => {
      if (e.repeat) return;
      const { list, onPress } = live.current;
      list.forEach((k, i) => {
        if (matches(k, e)) {
          set(i, true);
          onPress?.(k.code ?? k.label);
        }
      });
    };
    const onUp = (e) => live.current.list.forEach((k, i) => matches(k, e) && set(i, false));
    const clear = () => setDown(new Set());
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', clear);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', clear);
    };
  }, [keyboard]);

  return (
    <div
      className={\`tactile-keys \${className}\`}
      style={{
        '--tk-size': \`\${size}px\`,
        '--tk-depth': \`\${depth}px\`,
        '--tk-gap': \`\${gap}px\`,
        '--tk-color': color,
        '--tk-text': textColor,
        '--tk-side': sideColor || \`color-mix(in srgb, \${color} 68%, #000)\`,
      }}
    >
      {list.map((k, i) => (
        <button
          key={i}
          type="button"
          className="tactile-keys__key"
          data-down={down.has(i) || undefined}
          style={{ width: \`calc(var(--tk-size) * \${k.width ?? 1} + var(--tk-gap) * \${(k.width ?? 1) - 1})\` }}
          aria-label={k.aria ?? k.label}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            press(i, true);
            onPress?.(k.code ?? k.label);
          }}
          onPointerUp={() => press(i, false)}
          onPointerCancel={() => press(i, false)}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
              press(i, true);
              onPress?.(k.code ?? k.label);
            }
          }}
          onKeyUp={(e) => (e.key === 'Enter' || e.key === ' ') && press(i, false)}
        >
          <span className="tactile-keys__cap">{k.label}</span>
        </button>
      ))}
    </div>
  );
}
`,oi=`.terminal {
  --term-bg: #1b1b18;
  --term-text: #ece8df;
  width: 100%;
  max-width: 640px;
  overflow: hidden;
  border: 1px solid rgba(236, 232, 223, 0.12);
  border-radius: 14px;
  background: var(--term-bg);
  color: var(--term-text);
  box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.6);
  text-align: left;
}

.terminal__bar {
  position: relative;
  display: flex;
  align-items: center;
  height: 38px;
  padding: 0 14px;
  border-bottom: 1px solid rgba(236, 232, 223, 0.08);
}

.terminal__dots {
  display: flex;
  gap: 7px;
}

.terminal__dots i {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: rgba(236, 232, 223, 0.16);
}

.terminal__title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font: 500 12px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  letter-spacing: 0.04em;
  opacity: 0.5;
}

.terminal__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: pre;
}

.terminal__body {
  padding: 18px 20px 22px;
  font: 13.5px/1.75 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.terminal__line {
  display: flex;
  gap: 0.7em;
  min-height: 1.75em;
  white-space: pre-wrap;
  word-break: break-word;
}

/* lines not reached yet keep their space, so nothing jumps */
.terminal__line[data-hidden] {
  visibility: hidden;
}

.terminal__line--out {
  opacity: 0.78;
}

.terminal__line--dim {
  opacity: 0.45;
}

.terminal__prompt,
.terminal__tick,
.terminal__line--ok {
  color: var(--term-accent);
}

.terminal__caret {
  display: inline-block;
  align-self: center;
  width: 0.6em;
  height: 1.2em;
  margin-left: -0.55em;
  background: currentColor;
  opacity: 0.85;
  animation: terminal-blink 1s steps(1) infinite;
}

@keyframes terminal-blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .terminal__caret {
    animation: none;
  }
}
`,si=`import { useEffect, useRef, useState } from 'react';
import './Terminal.css';

// "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output
const parse = (line) => {
  if (line.startsWith('$ ')) return { kind: 'cmd', text: line.slice(2) };
  if (line.startsWith('✓ ')) return { kind: 'ok', text: line.slice(2) };
  if (line.startsWith('# ')) return { kind: 'dim', text: line.slice(2) };
  return { kind: 'out', text: line };
};

/**
 * Terminal — a terminal window that replays a session. Commands type
 * themselves out letter by letter, output lands line by line, then it
 * loops. Starts when it scrolls into view. Space for every line is kept
 * from the start, so nothing jumps. Zero dependencies.
 */
export default function Terminal({
  lines = [
    '$ npm create vite@latest my-app',
    '# Scaffolding project in ./my-app',
    '$ cd my-app && npm install',
    'added 214 packages in 6s',
    '$ npm run dev',
    '✓ ready in 312 ms',
    '# Local: http://localhost:5173/',
  ],
  title = 'zsh',
  prompt = '$',
  typeSpeed = 42, // ms per letter
  lineDelay = 420, // ms between lines
  loop = true,
  accent = '#B3C7A6', // prompt and success colour
  className = '',
}) {
  const rows = lines.map(parse);
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const [line, setLine] = useState(0); // lines fully shown
  const [chars, setChars] = useState(0); // letters typed of the current command
  const [still, setStill] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    const id = setTimeout(() => setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches));
    return () => {
      io.disconnect();
      clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    if (!active || still) return undefined;
    let id;
    if (line >= lines.length) {
      if (loop)
        id = setTimeout(() => {
          setLine(0);
          setChars(0);
        }, 2600);
    } else {
      const row = parse(lines[line]);
      if (row.kind === 'cmd' && chars < row.text.length) {
        id = setTimeout(() => setChars((c) => c + 1), typeSpeed * (0.6 + Math.random() * 0.8));
      } else {
        id = setTimeout(
          () => {
            setLine((l) => l + 1);
            setChars(0);
          },
          row.kind === 'cmd' ? lineDelay * 1.4 : lineDelay,
        );
      }
    }
    return () => clearTimeout(id);
  }, [active, still, line, chars, lines, loop, typeSpeed, lineDelay]);

  const done = still ? rows.length : line;

  return (
    <div ref={ref} className={\`terminal \${className}\`} style={{ '--term-accent': accent }}>
      <div className="terminal__bar">
        <span className="terminal__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="terminal__title">{title}</span>
      </div>
      <pre className="terminal__sr">{lines.join('\\n')}</pre>
      <div className="terminal__body" aria-hidden="true">
        {rows.map((row, i) => {
          const shown = i < done || (i === done && row.kind === 'cmd' && active);
          const text = i === done && row.kind === 'cmd' ? row.text.slice(0, chars) : row.text;
          const caret = !still && active && i === done && row.kind === 'cmd';
          return (
            <div key={i} className={\`terminal__line terminal__line--\${row.kind}\`} data-hidden={!shown || undefined}>
              {row.kind === 'cmd' && <span className="terminal__prompt">{prompt}</span>}
              {row.kind === 'ok' && <span className="terminal__tick">✓</span>}
              <span>{text}</span>
              {caret && <span className="terminal__caret" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
`,ci=`.tile-trail {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
}

.tile-trail__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
}

.tile-trail__content {
  position: relative;
  height: 100%;
}
`,li=`import { useEffect, useRef } from 'react';
import './TileTrail.css';

/**
 * TileTrail — a quiet grid that lights up tile by tile under the
 * cursor and fades back behind it, like a trail of mosaic pieces.
 * Fast moves fill every tile on the way, so the trail never breaks.
 * Canvas based, idle when nothing moves. Zero dependencies.
 */
export default function TileTrail({
  color = 'currentColor',
  cellSize = 32, // px per tile
  gap = 3, // px between tiles
  duration = 900, // ms a tile takes to fade
  brush = 1, // tiles lit around the cursor (1 = just the one under it)
  grid = true, // faint grid lines
  className = '',
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const opts = useRef({});
  const redraw = useRef(null);
  opts.current = { color, cellSize, gap, duration, brush, grid };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    const lit = new Map(); // "i,j" -> time lit
    let lastPt = null;

    const draw = () => {
      const { color, cellSize, gap, duration, grid } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      const now = performance.now();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      ctx.strokeStyle = ink;
      if (grid) {
        ctx.globalAlpha = 0.07;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = cellSize; x < w; x += cellSize) {
          ctx.moveTo(Math.round(x) + 0.5, 0);
          ctx.lineTo(Math.round(x) + 0.5, h);
        }
        for (let y = cellSize; y < h; y += cellSize) {
          ctx.moveTo(0, Math.round(y) + 0.5);
          ctx.lineTo(w, Math.round(y) + 0.5);
        }
        ctx.stroke();
      }
      for (const [key, t0] of lit) {
        const age = (now - t0) / duration;
        if (age >= 1) {
          lit.delete(key);
          continue;
        }
        const [i, j] = key.split(',').map(Number);
        const k = 1 - age;
        const inset = gap / 2 + age * cellSize * 0.18; // tiles shrink a little as they fade
        ctx.globalAlpha = k * k * 0.9;
        ctx.fillRect(i * cellSize + inset, j * cellSize + inset, cellSize - inset * 2, cellSize - inset * 2);
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      raf = 0;
      draw();
      if (lit.size) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const light = (x, y) => {
      const { cellSize, brush } = opts.current;
      const ci = Math.floor(x / cellSize);
      const cj = Math.floor(y / cellSize);
      const r = Math.max(0, Math.round(brush) - 1);
      const now = performance.now();
      for (let dj = -r; dj <= r; dj++)
        for (let di = -r; di <= r; di++) {
          if (di * di + dj * dj > r * r + r) continue;
          lit.set(\`\${ci + di},\${cj + dj}\`, now);
        }
    };

    const onMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      // fill in every tile between this event and the last one
      if (lastPt) {
        const steps = Math.ceil(Math.hypot(x - lastPt[0], y - lastPt[1]) / (opts.current.cellSize / 2));
        for (let s = 1; s < steps; s++) light(lastPt[0] + ((x - lastPt[0]) * s) / steps, lastPt[1] + ((y - lastPt[1]) * s) / steps);
      }
      light(x, y);
      lastPt = [x, y];
      start();
    };
    const onLeave = () => {
      lastPt = null;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    redraw.current = draw;
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      redraw.current = null;
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // redraw the grid when its look changes while idle
  useEffect(() => {
    const id = requestAnimationFrame(() => redraw.current?.());
    return () => cancelAnimationFrame(id);
  }, [color, cellSize, grid]);

  return (
    <div ref={wrapRef} className={\`tile-trail \${className}\`}>
      <canvas ref={canvasRef} className="tile-trail__canvas" aria-hidden="true" />
      {children && <div className="tile-trail__content">{children}</div>}
    </div>
  );
}
`,ui=`.tilt-card-wrap {
  perspective: 900px;
  display: inline-block;
}

.tilt-card {
  --tilt-x: 0deg;
  --tilt-y: 0deg;
  --tilt-scale: 1;
  position: relative;
  transform-style: preserve-3d;
  transform: rotateX(var(--tilt-x)) rotateY(var(--tilt-y)) scale(var(--tilt-scale));
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
  border-radius: 20px;
  will-change: transform;
}

.tilt-card.is-active {
  transition: transform 0.12s ease-out;
}

.tilt-card .tilt-pop {
  transform: translateZ(40px);
}

.tilt-card__glare {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: radial-gradient(
    circle at var(--glare-x, 50%) var(--glare-y, 50%),
    rgba(255, 255, 255, var(--glare-opacity)),
    transparent 55%
  );
  mix-blend-mode: overlay;
  opacity: 0;
  transition: opacity 0.4s;
}

.tilt-card.is-active .tilt-card__glare {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .tilt-card {
    transform: none !important;
  }
}
`,di=`import { useRef } from 'react';
import './TiltCard.css';

/**
 * TiltCard — a 3D card that tilts toward the cursor with a moving
 * glare. Children marked with className="tilt-pop" float above it.
 * Zero dependencies.
 */
export default function TiltCard({
  children,
  maxTilt = 12, // degrees
  scale = 1.03,
  glare = true,
  glareOpacity = 0.35,
  className = '',
}) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0 → 1
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--tilt-x', \`\${(0.5 - py) * maxTilt * 2}deg\`);
    el.style.setProperty('--tilt-y', \`\${(px - 0.5) * maxTilt * 2}deg\`);
    el.style.setProperty('--glare-x', \`\${px * 100}%\`);
    el.style.setProperty('--glare-y', \`\${py * 100}%\`);
    el.style.setProperty('--tilt-scale', scale);
    el.classList.add('is-active');
  };

  const onLeave = () => {
    const el = ref.current;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--tilt-scale', 1);
    el.classList.remove('is-active');
  };

  return (
    <div className={\`tilt-card-wrap \${className}\`}>
      <div
        ref={ref}
        className="tilt-card"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ '--glare-opacity': glareOpacity }}
      >
        {children}
        {glare && <span className="tilt-card__glare" aria-hidden="true" />}
      </div>
    </div>
  );
}
`,fi=`.typewriter {
  white-space: pre-wrap;
}

/* visible to screen readers only */
.typewriter__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.typewriter__caret {
  display: inline-block;
  margin-left: 0.06em;
  vertical-align: baseline;
  background: currentColor;
  animation: typewriter-blink 1.05s steps(1) infinite;
}

/* solid while letters are moving, blinking while it waits */
.typewriter__caret[data-typing] {
  animation: none;
}

.typewriter__caret--bar {
  width: 0.08em;
  height: 0.9em;
  transform: translateY(0.1em);
}

.typewriter__caret--block {
  width: 0.55em;
  height: 0.9em;
  transform: translateY(0.1em);
  opacity: 0.85;
}

.typewriter__caret--underscore {
  width: 0.55em;
  height: 0.08em;
}

@keyframes typewriter-blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .typewriter__caret {
    animation: none;
  }
}
`,pi=`import { useEffect, useState } from 'react';
import './Typewriter.css';

/**
 * Typewriter — types a phrase, holds it, deletes it and types the next,
 * with a blinking caret. Screen readers get the full phrases. Inherits
 * your font and colour. Zero dependencies.
 */
export default function Typewriter({
  phrases = ['Hello, world.', 'Ship something today.'],
  typeSpeed = 70, // ms per letter
  deleteSpeed = 35, // ms per letter
  pause = 1600, // ms a finished phrase stays
  loop = true,
  caret = 'bar', // 'bar' | 'block' | 'underscore'
  as: Tag = 'span',
  className = '',
}) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[index % phrases.length] || '';
  const chars = Array.from(phrase);

  useEffect(() => {
    if (!phrases.length) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const last = index % phrases.length === phrases.length - 1;
    let id;
    if (still) {
      // no typing: show whole phrases and swap them
      if (length !== chars.length) id = setTimeout(() => setLength(chars.length), 0);
      else if (loop || !last)
        id = setTimeout(() => {
          setLength(0);
          setIndex((i) => (i + 1) % phrases.length);
        }, pause * 1.5);
    } else if (!deleting && length < chars.length) {
      id = setTimeout(() => setLength((n) => n + 1), typeSpeed * (0.6 + Math.random() * 0.8));
    } else if (!deleting) {
      if (loop || !last) id = setTimeout(() => setDeleting(true), pause);
    } else if (length > 0) {
      id = setTimeout(() => setLength((n) => n - 1), deleteSpeed);
    } else {
      id = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      }, typeSpeed * 3);
    }
    return () => clearTimeout(id);
  }, [length, deleting, index, chars.length, phrases.length, typeSpeed, deleteSpeed, pause, loop]);

  return (
    <Tag className={\`typewriter \${className}\`}>
      <span className="typewriter__sr">{phrases.join('. ')}</span>
      <span aria-hidden="true">
        {chars.slice(0, length).join('')}
        <span className={\`typewriter__caret typewriter__caret--\${caret}\`} data-typing={length < chars.length || deleting ? '' : undefined} />
      </span>
    </Tag>
  );
}
`,mi=`.velocity-marquee {
  position: relative;
  width: 100%;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
}

.velocity-marquee__track {
  display: flex;
  width: max-content;
  will-change: transform;
}

.velocity-marquee__group {
  display: flex;
  align-items: center;
  flex: none;
}
`,hi=`import { useEffect, useRef } from 'react';
import './VelocityMarquee.css';

/**
 * VelocityMarquee — an endless marquee that speeds up and flips
 * direction with your scroll. Fades at the edges. Zero dependencies.
 */
export default function VelocityMarquee({
  children,
  speed = 60, // px per second at rest
  velocityFactor = 4, // how much scrolling boosts it
  direction = 'left', // 'left' | 'right'
  pauseOnHover = true,
  gap = 40, // px between items
  className = '',
}) {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const opts = useRef({});
  opts.current = { speed, velocityFactor, direction, pauseOnHover };

  useEffect(() => {
    const track = trackRef.current;
    const wrap = wrapRef.current;
    let x = 0;
    let boost = 0;
    let dir = 1;
    let hovered = false;
    let lastY = window.scrollY;
    let last = performance.now();
    let raf = 0;

    const onEnter = () => (hovered = true);
    const onLeave = () => (hovered = false);
    wrap.addEventListener('pointerenter', onEnter);
    wrap.addEventListener('pointerleave', onLeave);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = (now) => {
      const o = opts.current;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      if (dy !== 0) dir = dy > 0 ? 1 : -1;
      boost += ((Math.abs(dy) * o.velocityFactor) / 20 - boost) * 0.08;

      const base = o.direction === 'left' ? 1 : -1;
      const paused = (o.pauseOnHover && hovered) || still;
      const v = paused ? 0 : o.speed * (1 + boost) * base * dir;

      const half = track.scrollWidth / 2; // the content is rendered twice
      x -= v * dt;
      if (half > 0) {
        if (x <= -half) x += half;
        if (x > 0) x -= half;
      }
      track.style.transform = \`translate3d(\${x}px, 0, 0)\`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointerenter', onEnter);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const copy = (key) => (
    <div className="velocity-marquee__group" key={key} aria-hidden={key === 'b'} style={{ gap, paddingRight: gap }}>
      {children}
    </div>
  );

  return (
    <div ref={wrapRef} className={\`velocity-marquee \${className}\`}>
      <div ref={trackRef} className="velocity-marquee__track">
        {copy('a')}
        {copy('b')}
      </div>
    </div>
  );
}
`,gi=`.wave-lines {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
}

.wave-lines__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
}

.wave-lines__content {
  position: relative;
  height: 100%;
}
`,_i=`import { useEffect, useRef } from 'react';
import './WaveLines.css';

/**
 * WaveLines — layered contour lines that roll like a slow sea and bend
 * away from the cursor. Canvas based, pauses off screen. Uses the text
 * colour by default, so it fits light and dark themes. Zero dependencies.
 */
export default function WaveLines({
  color = 'currentColor',
  lines = 22,
  amplitude = 18, // px
  speed = 1,
  lineWidth = 1,
  radius = 160, // cursor reach in px, 0 = off
  className = '',
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const opts = useRef({});
  opts.current = { color, lines, amplitude, speed, lineWidth, radius };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const { color, lines, amplitude, speed, lineWidth, radius } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = ink;
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = 'round';
      const step = 8;
      const time = t * speed;
      for (let i = 0; i < lines; i++) {
        const base = ((i + 0.5) / lines) * h;
        const k = i / Math.max(1, lines - 1);
        // lines near the middle are a little brighter
        ctx.globalAlpha = 0.18 + 0.42 * (1 - Math.abs(k - 0.5) * 2);
        ctx.beginPath();
        for (let x = -step; x <= w + step; x += step) {
          let y =
            base +
            Math.sin(x * 0.006 + time * 0.9 + i * 0.35) * amplitude +
            Math.sin(x * 0.013 - time * 0.6 + i * 0.6) * amplitude * 0.45;
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < radius) {
              const f = (1 - d / radius) ** 2 * mouse.f;
              y += Math.tanh(dy / 24) * f * radius * 0.35; // smooth push up or down, no seam
            }
          }
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      raf = 0;
      if (!visible) return;
      if (!still) t += Math.min(64, now - last) / 1000;
      last = now;
      const target = mouse.on ? 1 : 0;
      mouse.f += (target - mouse.f) * 0.1;
      draw();
      if (!still || Math.abs(mouse.f - target) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`wave-lines \${className}\`}>
      <canvas ref={canvasRef} className="wave-lines__canvas" aria-hidden="true" />
      {children && <div className="wave-lines__content">{children}</div>}
    </div>
  );
}
`,vi=`.zoom-reveal {
  position: relative;
  width: 100%;
}

.zoom-reveal__stage {
  --zr-x: 36%;
  --zr-y: 36%;
  --zr-r: 24px;
  --zr-gap: 14%;
  --zr-shift: 0px;
  --zr-p: 0;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
  /* the words size to the scene, not the viewport, so they fit any box */
  container-type: inline-size;
}

.zoom-reveal__words {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  pointer-events: none;
}

.zoom-reveal__word {
  position: absolute;
  font-size: clamp(1.5rem, 9cqi, 6rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1;
  white-space: nowrap;
  opacity: calc(1 - var(--zr-p) * 1.4);
}

.zoom-reveal__word--left {
  right: calc(50% + var(--zr-gap) + 0.3em);
  transform: translateX(calc(var(--zr-shift) * -1));
}

.zoom-reveal__word--right {
  left: calc(50% + var(--zr-gap) + 0.3em);
  transform: translateX(var(--zr-shift));
}

.zoom-reveal__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* the window: full size, clipped down to a small rounded rectangle */
.zoom-reveal__window {
  position: absolute;
  inset: 0;
  clip-path: inset(var(--zr-y) var(--zr-x) round var(--zr-r));
}
`,yi=`import { useEffect, useRef } from 'react';
import './ZoomReveal.css';

/**
 * ZoomReveal — a scroll scene. A small window sits between two words;
 * as you scroll, the words slide apart and the window opens up until
 * your content fills the screen. Clipped, not scaled, so text stays
 * sharp. Works with the page or any scrolling box. Zero dependencies.
 */
export default function ZoomReveal({
  children,
  left = 'Look',
  right = 'closer.',
  length = 2.5, // screens of scrolling the scene takes
  startScale = 0.28, // size of the window at the start, 0–1
  radius = 24, // corner radius at the start, px
  scrollContainer, // optional ref to a scrolling element
  className = '',
}) {
  const outerRef = useRef(null);
  const stageRef = useRef(null);
  const opts = useRef({});
  const refresh = useRef(null);
  opts.current = { length, startScale, radius };

  useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    if (!outer || !stage) return undefined;
    const box = scrollContainer?.current ?? null;
    const target = box ?? window;
    let raf = 0;

    const update = () => {
      raf = 0;
      const { length, startScale, radius } = opts.current;
      const vh = box ? box.clientHeight : window.innerHeight;
      const H = Math.max(1, vh * length);
      if (Math.abs(outer.offsetHeight - H) > 1) outer.style.height = \`\${H}px\`;
      stage.style.height = \`\${vh}px\`;
      const top = outer.getBoundingClientRect().top - (box ? box.getBoundingClientRect().top : 0);
      const raw = Math.min(1, Math.max(0, -top / Math.max(1, H - vh)));
      const p = raw * raw * (3 - 2 * raw); // ease in and out
      const s = startScale + (1 - startScale) * p;
      const W = stage.clientWidth;
      stage.style.setProperty('--zr-x', \`\${((1 - s) * W) / 2}px\`);
      stage.style.setProperty('--zr-y', \`\${((1 - s) * vh) / 2}px\`);
      stage.style.setProperty('--zr-r', \`\${radius * (1 - p)}px\`);
      stage.style.setProperty('--zr-gap', \`\${(startScale * W) / 2}px\`);
      stage.style.setProperty('--zr-shift', \`\${p * W * 0.35}px\`);
      stage.style.setProperty('--zr-p', p.toFixed(4));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    refresh.current = queue;
    target.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    const ro = new ResizeObserver(queue);
    ro.observe(stage);
    return () => {
      cancelAnimationFrame(raf);
      refresh.current = null;
      target.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      ro.disconnect();
    };
  }, [scrollContainer]);

  // re-measure when the scene's settings change
  useEffect(() => {
    refresh.current?.();
  }, [length, startScale, radius]);

  return (
    <div ref={outerRef} className={\`zoom-reveal \${className}\`}>
      <div ref={stageRef} className="zoom-reveal__stage">
        <div className="zoom-reveal__words" aria-hidden="true">
          <span className="zoom-reveal__word zoom-reveal__word--left">{left}</span>
          <span className="zoom-reveal__word zoom-reveal__word--right">{right}</span>
        </div>
        <span className="zoom-reveal__sr">{\`\${left} \${right}\`}</span>
        <div className="zoom-reveal__window">{children}</div>
      </div>
    </div>
  );
}
`,bi=`/**
 * Aurora — soft, slowly drifting colour light for hero sections.
 * Fills its parent. Tailwind CSS (v3 or v4). Zero dependencies.
 */
const KEYFRAMES = \`
@keyframes aurora-drift-1{0%{transform:translate(0,0) scale(1)}50%{transform:translate(25%,15%) scale(1.15)}100%{transform:translate(10%,30%) scale(.9)}}
@keyframes aurora-drift-2{0%{transform:translate(0,0) scale(1.1)}50%{transform:translate(-30%,10%) scale(.9)}100%{transform:translate(-10%,25%) scale(1.2)}}
@keyframes aurora-drift-3{0%{transform:translate(0,0) scale(.95)}50%{transform:translate(20%,-25%) scale(1.2)}100%{transform:translate(-20%,-10%) scale(1)}}
@media (prefers-reduced-motion:reduce){[data-aurora-blob]{animation:none!important}}\`;

const BLOB_POSITION = ['left-[5%] top-[5%]', 'right-0 top-[15%]', 'bottom-0 left-[25%]'];

export default function Aurora({
  colors = ['#FF8A3D', '#FF3D8B', '#7C5CFF'],
  speed = 1,
  blur = 80,
  opacity = 0.65,
  className = '',
  children,
}) {
  return (
    <div
      className={\`relative isolate h-full w-full overflow-hidden \${className}\`}
      style={{ '--aurora-blur': \`\${blur}px\`, '--aurora-opacity': opacity }}
    >
      <style>{KEYFRAMES}</style>
      <div
        className="pointer-events-none absolute -inset-[20%] -z-10 opacity-[var(--aurora-opacity)] [filter:blur(var(--aurora-blur))]"
        aria-hidden="true"
      >
        {colors.slice(0, 3).map((color, i) => (
          <span
            key={i}
            data-aurora-blob=""
            className={\`absolute aspect-square w-[55%] rounded-full mix-blend-screen \${BLOB_POSITION[i]}\`}
            style={{
              background: color,
              animation: \`aurora-drift-\${i + 1} \${(16 + i * 5) / speed}s ease-in-out infinite alternate\`,
            }}
          />
        ))}
      </div>
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,xi=`/**
 * BorderBeam — a card whose border carries a travelling beam of light.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */
const KEYFRAMES = \`@keyframes border-beam-spin{to{rotate:360deg}}
@media (prefers-reduced-motion:reduce){[data-border-beam]{animation:none!important}}\`;

export default function BorderBeam({
  children,
  colors = ['#FF8A3D', '#FF3D8B'],
  duration = 4,
  borderWidth = 1.5,
  radius = 20,
  className = '',
}) {
  return (
    <div
      className={\`relative isolate overflow-hidden rounded-[var(--bb-radius)] bg-white/[0.08] p-[var(--bb-width)] \${className}\`}
      style={{
        '--bb-c1': colors[0],
        '--bb-c2': colors[1] || colors[0],
        '--bb-width': \`\${borderWidth}px\`,
        '--bb-radius': \`\${radius}px\`,
      }}
    >
      <style>{KEYFRAMES}</style>
      {/* a big rotating conic gradient, clipped to the border by the content box */}
      <span
        data-border-beam=""
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[200%] [translate:-50%_-50%] [background:conic-gradient(from_0deg,transparent_0deg_250deg,var(--bb-c1)_300deg,var(--bb-c2)_345deg,transparent_360deg)]"
        style={{ animation: \`border-beam-spin \${duration}s linear infinite\` }}
      />
      <div className="relative h-full rounded-[calc(var(--bb-radius)_-_var(--bb-width))] bg-[#12171d]">{children}</div>
    </div>
  );
}
`,Si=`import { Children, useEffect, useRef, useState } from 'react';

/**
 * CardStack — a deck of cards. Drag the top card away (or click it, or
 * press Enter / arrow keys) and it flies off, then tucks in at the back.
 * Your children are the cards. Tailwind CSS (v3 or v4). Zero dependencies.
 */

export default function CardStack({
  children,
  offset = 14,
  scaleStep = 0.06,
  rotate = 2,
  visible = 3,
  threshold = 90,
  className = '',
}) {
  const cards = Children.toArray(children);
  const n = cards.length;
  const [order, setOrder] = useState(() => cards.map((_, i) => i));
  const [drag, setDrag] = useState(null);
  const [leaving, setLeaving] = useState(null);
  const start = useRef(null);
  const timer = useRef(undefined);

  // a different number of cards starts the deck over
  if (order.length !== n) setOrder(Array.from({ length: n }, (_, i) => i));
  useEffect(() => () => clearTimeout(timer.current), []);

  const top = order[0];

  const fling = (dx, dy) => {
    if (leaving || n < 2) return;
    const len = Math.hypot(dx, dy) || 1;
    setDrag(null);
    setLeaving({ i: top, x: (dx / len) * 520, y: (dy / len) * 520 });
    timer.current = setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setLeaving(null);
    }, 320);
  };

  const onPointerDown = (e) => {
    if (leaving) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    setDrag({ x: 0, y: 0 });
  };
  const onPointerMove = (e) => {
    if (!start.current) return;
    setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });
  };
  const onPointerUp = (e) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    const moved = Math.hypot(dx, dy);
    if (moved > threshold) fling(dx, dy);
    else if (moved < 5)
      fling(1, -0.15); // a tap sends it away too
    else setDrag(null);
  };
  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
      e.preventDefault();
      fling(1, -0.15);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      fling(-1, -0.15);
    }
  };

  return (
    <div
      className={\`relative isolate grid \${className}\`}
      style={{ paddingBottom: \`\${(Math.min(visible, n) - 1) * offset}px\` }}
      role="group"
      aria-roledescription="card stack"
    >
      {cards.map((card, i) => {
        const depth = (order.indexOf(i) + n) % n;
        const d = Math.min(depth, visible - 1);
        let transform = \`translate3d(0, \${d * offset}px, 0) scale(\${1 - d * scaleStep}) rotate(\${d ? (d % 2 ? rotate : -rotate) * d : 0}deg)\`;
        let opacity = depth < visible ? 1 : 0;
        let moving = false;
        if (leaving && leaving.i === i) {
          transform = \`translate3d(\${leaving.x}px, \${leaving.y}px, 0) rotate(\${leaving.x * 0.04}deg)\`;
          opacity = 0;
        } else if (i === top && drag) {
          transform = \`translate3d(\${drag.x}px, \${drag.y}px, 0) rotate(\${drag.x * 0.05}deg)\`;
          moving = true;
        }
        const isTop = i === top;
        return (
          <div
            key={i}
            className={\`origin-bottom select-none rounded-[20px] shadow-[0_24px_48px_-28px_rgba(0,0,0,0.55)] will-change-transform [grid-area:1/1] motion-reduce:[transition:opacity_0.2s_ease] \${
              moving
                ? 'cursor-grabbing touch-none'
                : \`[transition:transform_0.45s_cubic-bezier(0.22,1,0.36,1),opacity_0.35s_ease] \${isTop ? 'cursor-grab touch-none' : ''}\`
            }\`}
            style={{ transform, opacity, zIndex: leaving?.i === i ? n + 1 : n - depth }}
            aria-hidden={!isTop}
            tabIndex={isTop ? 0 : -1}
            onPointerDown={isTop ? onPointerDown : undefined}
            onPointerMove={isTop ? onPointerMove : undefined}
            onPointerUp={isTop ? onPointerUp : undefined}
            onPointerCancel={isTop ? onPointerUp : undefined}
            onKeyDown={isTop ? onKeyDown : undefined}
          >
            {card}
          </div>
        );
      })}
    </div>
  );
}
`,Ci=`import { useEffect, useRef } from 'react';

/**
 * ClickSpark — bursts of sparks wherever you click inside it.
 * Canvas based, only animates while sparks are alive. Tailwind CSS. Zero dependencies.
 */

export default function ClickSpark({
  children,
  sparkColor = '#FF8A3D',
  sparkSize = 12,
  sparkRadius = 22,
  sparkCount = 8,
  duration = 450,
  className = '',
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const sparks = useRef([]);
  const frame = useRef(0);
  const opts = useRef({ sparkColor, sparkSize, sparkRadius, duration });
  opts.current = { sparkColor, sparkSize, sparkRadius, duration };

  // keep the canvas the same size as the wrapper (sharp on retina)
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = \`\${width}px\`;
      canvas.style.height = \`\${height}px\`;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const draw = (now) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const { sparkColor, sparkSize, sparkRadius, duration } = opts.current;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.strokeStyle = sparkColor;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    sparks.current = sparks.current.filter((s) => {
      const t = (now - s.start) / duration;
      if (t >= 1) return false;
      const eased = t * (2 - t); // ease-out
      const dist = eased * sparkRadius;
      const len = sparkSize * (1 - eased);
      const cos = Math.cos(s.angle);
      const sin = Math.sin(s.angle);
      ctx.globalAlpha = 1 - t * 0.6;
      ctx.beginPath();
      ctx.moveTo(s.x + dist * cos, s.y + dist * sin);
      ctx.lineTo(s.x + (dist + len) * cos, s.y + (dist + len) * sin);
      ctx.stroke();
      return true;
    });
    ctx.globalAlpha = 1;

    frame.current = sparks.current.length ? requestAnimationFrame(draw) : 0;
  };

  const handleClick = (e) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const start = performance.now();
    for (let i = 0; i < sparkCount; i++) {
      sparks.current.push({ x, y, start, angle: (2 * Math.PI * i) / sparkCount });
    }
    if (!frame.current) frame.current = requestAnimationFrame(draw);
  };

  return (
    <div ref={wrapRef} onClick={handleClick} className={\`relative h-full w-full \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-10" aria-hidden="true" />
      {children}
    </div>
  );
}
`,wi=`import { useEffect, useRef } from 'react';

// marching squares: which cell edges (0 top, 1 right, 2 bottom, 3 left) each case joins
const CASES = [
  [],
  [[3, 2]],
  [[2, 1]],
  [[3, 1]],
  [[0, 1]],
  [
    [3, 0],
    [2, 1],
  ],
  [[0, 2]],
  [[3, 0]],
  [[3, 0]],
  [[0, 2]],
  [
    [0, 1],
    [3, 2],
  ],
  [[0, 1]],
  [[3, 1]],
  [[2, 1]],
  [[3, 2]],
  [],
];

/**
 * ContourMap — a topographic map that slowly shifts, drawn as contour
 * lines like a hiking map, with a bolder index line every few levels.
 * The cursor raises a hill under it. Canvas based, pauses off screen.
 * Uses the text colour by default. Tailwind CSS (v3 or v4). Zero dependencies.
 */

export default function ContourMap({
  color = 'currentColor',
  levels = 14,
  detail = 12,
  speed = 1,
  lineWidth = 1,
  radius = 180,
  indexEvery = 5,
  className = '',
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const opts = useRef({ color, levels, detail, speed, lineWidth, radius, indexEvery });
  opts.current = { color, levels, detail, speed, lineWidth, radius, indexEvery };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();
    let field = new Float32Array(0);

    const draw = () => {
      const { color, levels, detail, speed, lineWidth, radius, indexEvery } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      const cell = Math.max(4, detail);
      const cols = Math.ceil(w / cell) + 1;
      const rows = Math.ceil(h / cell) + 1;
      if (field.length < cols * rows) field = new Float32Array(cols * rows);
      const s = t * speed;
      const sig = (radius / 2) ** 2 * 2;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * cell;
          const y = j * cell;
          let v =
            0.5 +
            0.2 * Math.sin(x * 0.0058 + s * 0.13) * Math.cos(y * 0.0069 - s * 0.1) +
            0.15 * Math.sin((x * 0.6 - y) * 0.0047 + s * 0.08) +
            0.11 * Math.cos(Math.hypot(x - w * 0.3, y - h * 0.62) * 0.0085 - s * 0.16);
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            v += 0.3 * mouse.f * Math.exp(-(dx * dx + dy * dy) / sig);
          }
          field[j * cols + i] = v;
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = ink;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      const n = Math.max(2, Math.round(levels));
      for (let l = 1; l < n; l++) {
        const th = 0.12 + (l / n) * 0.82;
        const bold = indexEvery > 0 && l % indexEvery === 0;
        ctx.globalAlpha = bold ? 0.85 : 0.38;
        ctx.lineWidth = bold ? lineWidth * 1.9 : lineWidth;
        ctx.beginPath();
        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const a = field[j * cols + i];
            const b = field[j * cols + i + 1];
            const c = field[(j + 1) * cols + i + 1];
            const d = field[(j + 1) * cols + i];
            const k = (a > th ? 8 : 0) | (b > th ? 4 : 0) | (c > th ? 2 : 0) | (d > th ? 1 : 0);
            if (k === 0 || k === 15) continue;
            const x0 = i * cell;
            const y0 = j * cell;
            const edge = (e) => {
              if (e === 0) return [x0 + ((th - a) / (b - a)) * cell, y0];
              if (e === 1) return [x0 + cell, y0 + ((th - b) / (c - b)) * cell];
              if (e === 2) return [x0 + ((th - d) / (c - d)) * cell, y0 + cell];
              return [x0, y0 + ((th - a) / (d - a)) * cell];
            };
            for (const [e1, e2] of CASES[k]) {
              const p = edge(e1);
              const q = edge(e2);
              ctx.moveTo(p[0], p[1]);
              ctx.lineTo(q[0], q[1]);
            }
          }
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      raf = 0;
      if (!visible) return;
      if (!still) t += Math.min(64, now - last) / 1000;
      last = now;
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.08;
      draw();
      if (!still || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,Ti=`import { useRef } from 'react';

/**
 * Dock — a macOS-style dock: icons swell smoothly as the cursor passes
 * over them, with labels on hover. Tailwind CSS (v3 or v4). Zero dependencies.
 */

const ITEM =
  'group relative grid flex-none cursor-pointer place-items-center rounded-[28%] border border-white/10 bg-[linear-gradient(180deg,#232b34,#161b21)] p-0 text-[#edeff2] h-[var(--dock-base)] w-[var(--dock-base)] [transition:width_0.18s_ease-out,height_0.18s_ease-out]';
const LABEL =
  'pointer-events-none absolute bottom-[calc(100%_+_10px)] left-1/2 whitespace-nowrap rounded-[7px] bg-[#edeff2] px-[9px] py-1 text-xs font-semibold text-[#0c1014] opacity-0 [translate:-50%_4px] [transition:opacity_0.15s,translate_0.15s] group-hover:opacity-100 group-hover:[translate:-50%_0] group-focus-visible:opacity-100 group-focus-visible:[translate:-50%_0]';

export default function Dock({ items = [], baseSize = 48, magnification = 78, distance = 140, className = '' }) {
  const refs = useRef([]);

  const size = (d) => {
    if (d > distance) return baseSize;
    const t = Math.cos((d / distance) * (Math.PI / 2)); // 1 at cursor → 0 at edge
    return baseSize + (magnification - baseSize) * t;
  };

  const onMove = (e) => {
    refs.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const s = size(Math.abs(e.clientX - (r.left + r.width / 2)));
      el.style.width = el.style.height = \`\${s}px\`;
    });
  };

  const onLeave = () => {
    refs.current.forEach((el) => {
      if (el) el.style.width = el.style.height = \`\${baseSize}px\`;
    });
  };

  return (
    <nav
      className={\`inline-flex h-[calc(var(--dock-base)_+_20px)] items-end gap-2.5 rounded-[22px] border border-white/10 bg-[rgba(23,29,36,0.7)] px-3 py-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur-[16px] \${className}\`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ '--dock-base': \`\${baseSize}px\` }}
    >
      {items.map((item, i) => {
        const content = (
          <>
            <span className="grid h-[46%] w-[46%] place-items-center [&_svg]:h-full [&_svg]:w-full">{item.icon}</span>
            {item.label && <span className={LABEL}>{item.label}</span>}
          </>
        );
        const setRef = (el) => {
          refs.current[i] = el;
        };
        return item.href ? (
          <a
            key={item.label || i}
            ref={setRef}
            className={ITEM}
            href={item.href}
            onClick={item.onClick}
            aria-label={item.label}
          >
            {content}
          </a>
        ) : (
          <button
            key={item.label || i}
            ref={setRef}
            type="button"
            className={ITEM}
            onClick={item.onClick}
            aria-label={item.label}
          >
            {content}
          </button>
        );
      })}
    </nav>
  );
}
`,Ei=`import { useEffect, useRef } from 'react';

/**
 * DotMatrix — a halftone grid of dots. A slow wave breathes through it
 * and the dots swell and part around the cursor. Canvas based, pauses
 * off screen. Uses the text colour by default, so it fits light and dark
 * themes. Tailwind CSS (v3 or v4). Zero dependencies.
 */

export default function DotMatrix({
  color = 'currentColor',
  gap = 22,
  dotSize = 1.4,
  radius = 150,
  wave = true,
  speed = 1,
  className = '',
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const opts = useRef({ color, gap, dotSize, radius, wave, speed });
  opts.current = { color, gap, dotSize, radius, wave, speed };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const { color, gap, dotSize, radius, wave, speed } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      const cols = Math.ceil(w / gap) + 1;
      const rows = Math.ceil(h / gap) + 1;
      const ox = (w - (cols - 1) * gap) / 2;
      const oy = (h - (rows - 1) * gap) / 2;
      const cx = w / 2;
      const cy = h / 2;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          let x = ox + i * gap;
          let y = oy + j * gap;
          let a = 0.22;
          let r = dotSize;
          if (wave && !still) {
            const d = Math.hypot(x - cx, y - cy);
            const s = (Math.sin(d * 0.018 - t * 1.6 * speed) + 1) / 2;
            a += s * 0.28;
            r += s * dotSize * 0.35;
          }
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < radius) {
              const f = (1 - d / radius) ** 2 * mouse.f;
              a += f * 0.75;
              r += f * dotSize * 1.8;
              if (d > 0) {
                x += (dx / d) * f * 7;
                y += (dy / d) * f * 7;
              }
            }
          }
          ctx.globalAlpha = Math.min(1, a);
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      raf = 0;
      if (!visible) return;
      if (!still) t += Math.min(64, now - last) / 1000;
      last = now;
      // ease the cursor influence in and out
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.12;
      draw();
      if (!still || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,Di=`import { useEffect, useRef } from 'react';

/**
 * ElasticLetters — every letter hangs on its own spring. The cursor
 * pushes letters out of the way and they wobble back into place.
 * Inherits your font, size and colour. Respects reduced motion.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */

export default function ElasticLetters({
  text = 'Push the letters around',
  as: Tag = 'h2',
  radius = 110,
  strength = 36,
  stiffness = 0.12,
  damping = 0.8,
  className = '',
}) {
  const wrapRef = useRef(null);
  const letters = useRef([]);
  const opts = useRef({ radius, strength, stiffness, damping });
  opts.current = { radius, strength, stiffness, damping };

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const els = letters.current.filter((el) => el !== null);
    const s = els.map(() => ({ cx: 0, cy: 0, x: 0, y: 0, vx: 0, vy: 0 }));
    const mouse = { x: -9999, y: -9999, on: false };
    let raf = 0;

    // rest centres, from layout offsets (these ignore transforms)
    const measure = () => {
      els.forEach((el, i) => {
        let x = el.offsetWidth / 2;
        let y = el.offsetHeight / 2;
        let n = el;
        while (n && n !== wrap) {
          x += n.offsetLeft;
          y += n.offsetTop;
          n = n.offsetParent;
        }
        s[i].cx = x;
        s[i].cy = y;
      });
    };

    const tick = () => {
      raf = 0;
      const { radius, strength, stiffness, damping } = opts.current;
      let moving = false;
      els.forEach((el, i) => {
        const p = s[i];
        let tx = 0;
        let ty = 0;
        if (mouse.on) {
          const dx = p.cx - mouse.x;
          const dy = p.cy - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < radius) {
            const f = (1 - d / radius) ** 2 * strength;
            tx = (dx / d) * f;
            ty = (dy / d) * f;
          }
        }
        p.vx = (p.vx + (tx - p.x) * stiffness) * damping;
        p.vy = (p.vy + (ty - p.y) * stiffness) * damping;
        p.x += p.vx;
        p.y += p.vy;
        if (Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(tx - p.x) + Math.abs(ty - p.y) > 0.02) moving = true;
        const rot = Math.max(-18, Math.min(18, p.vx * 1.6));
        el.style.transform = \`translate(\${p.x.toFixed(2)}px, \${p.y.toFixed(2)}px) rotate(\${rot.toFixed(2)}deg)\`;
      });
      if (moving || mouse.on) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      const reach = opts.current.radius;
      const inside =
        e.clientX > r.left - reach &&
        e.clientX < r.right + reach &&
        e.clientY > r.top - reach &&
        e.clientY < r.bottom + reach;
      if (!inside && !mouse.on) return;
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = inside;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      els.forEach((el) => {
        el.style.transform = '';
      });
    };
  }, [text]);

  let k = 0;
  letters.current = [];
  const words = text.split(' ');

  return (
    <Tag ref={wrapRef} className={\`relative m-0 \${className}\`} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden="true">
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((ch) => {
              const i = k++;
              return (
                <span
                  key={i}
                  ref={(el) => {
                    letters.current[i] = el;
                  }}
                  className="inline-block select-none will-change-transform"
                >
                  {ch}
                </span>
              );
            })}
          </span>
          {wi < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}
`,Oi=`import { useState } from 'react';

/**
 * ExpandingPanels — a row of panels where the active one opens wide and
 * the others fold into slim spines with vertical titles. Opens on hover,
 * focus or click. Stacks vertically on small screens. Tailwind CSS (v3 or v4). Zero dependencies.
 */

export default function ExpandingPanels({
  items = [],
  defaultIndex = 0,
  trigger = 'hover',
  height = 380,
  gap = 8,
  duration = 700,
  className = '',
}) {
  const [active, setActive] = useState(defaultIndex);

  return (
    <div
      className={\`flex h-[var(--ep-height)] w-full gap-[var(--ep-gap)] max-sm:flex-col \${className}\`}
      style={{ '--ep-height': \`\${height}px\`, '--ep-gap': \`\${gap}px\`, '--ep-duration': \`\${duration}ms\` }}
    >
      {items.map((item, i) => {
        const open = i === active;
        return (
          <div
            key={i}
            className="group relative min-w-[56px] flex-1 cursor-pointer overflow-hidden rounded-[18px] outline-offset-[3px] [transition:flex-grow_var(--ep-duration)_cubic-bezier(0.22,1,0.36,1)] data-[open]:grow-[5] data-[open]:cursor-default max-sm:min-h-[48px] max-sm:min-w-0 motion-reduce:!transition-none"
            data-open={open ? '' : undefined}
            role="button"
            tabIndex={0}
            aria-expanded={open}
            onMouseEnter={trigger === 'hover' ? () => setActive(i) : undefined}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(i);
              }
            }}
            style={{
              background: item.image ? \`center / cover no-repeat url(\${item.image})\` : item.color || '#1B1B18',
              color: item.textColor || '#ECE8DF',
            }}
          >
            {item.image && <span className="absolute inset-0 bg-[rgba(10,10,9,0.45)]" aria-hidden="true" />}
            <span className="absolute left-[18px] top-[18px] font-mono text-[12px] tracking-[0.12em] opacity-70 max-sm:top-1/2 max-sm:-translate-y-1/2 max-sm:group-data-[open]:top-[18px] max-sm:group-data-[open]:translate-y-0">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span
              className="absolute bottom-[22px] left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap text-[15px] font-medium tracking-[-0.01em] [writing-mode:vertical-rl] [transition:opacity_calc(var(--ep-duration)*0.5)_ease] group-data-[open]:opacity-0 max-sm:bottom-auto max-sm:left-[56px] max-sm:top-1/2 max-sm:-translate-y-1/2 max-sm:translate-x-0 max-sm:rotate-0 max-sm:[writing-mode:horizontal-tb] motion-reduce:!transition-none"
              aria-hidden={open}
            >
              {item.title}
            </span>
            <div
              className="pointer-events-none absolute bottom-[22px] left-6 right-6 min-w-[240px] translate-y-3 opacity-0 [transition:opacity_calc(var(--ep-duration)*0.4)_ease,transform_calc(var(--ep-duration)*0.4)_ease] group-data-[open]:pointer-events-auto group-data-[open]:translate-y-0 group-data-[open]:opacity-100 group-data-[open]:[transition-delay:calc(var(--ep-duration)*0.35)] motion-reduce:!transition-none"
              aria-hidden={!open}
            >
              <h3 className="m-0 text-[clamp(22px,3vw,30px)] font-semibold leading-[1.05] tracking-[-0.03em]">
                {item.title}
              </h3>
              {item.subtitle && (
                <p className="mb-0 mt-2 max-w-[36ch] text-[14px] leading-normal opacity-75">{item.subtitle}</p>
              )}
              {item.content && <div className="mt-3.5">{item.content}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
`,ki=`import { useEffect, useRef } from 'react';

/**
 * FollowCursor — a custom cursor for one area of your page: a dot that
 * sticks to the pointer and a ring that trails behind it. The ring grows
 * over links and buttons, and shows a label over anything with a
 * data-cursor="View" attribute. Mouse only; touch keeps the normal
 * behaviour. Tailwind CSS (v3 or v4). Zero dependencies.
 */

const TARGETS = '[data-cursor], a, button, [role="button"], input, textarea, select, label';

const PART = 'pointer-events-none absolute left-0 top-0 z-10 rounded-full opacity-0 [transition:opacity_0.25s_ease]';
// State styles, switched by data attributes the effect sets (no re-render on every move).
const STATES = \`[data-fc][data-active] [data-fc-part]{opacity:1}
[data-fc][data-hover] [data-fc-ring]{background:color-mix(in srgb,var(--fc-color) 12%,transparent)}
[data-fc][data-label] [data-fc-ring]{background:var(--fc-color)}
[data-fc][data-label] [data-fc-dot]{opacity:0}
[data-fc][data-label] [data-fc-text]{opacity:1}
[data-fc][data-blend] [data-fc-part]{mix-blend-mode:difference}
@media (pointer:fine){[data-fc][data-hide][data-active],[data-fc][data-hide][data-active] *{cursor:none!important}}\`;

export default function FollowCursor({
  children,
  color = '#ECE8DF',
  labelColor = '#121210',
  size = 34,
  dotSize = 6,
  smoothing = 0.18,
  hoverScale = 1.8,
  blend = false,
  hideCursor = true,
  className = '',
}) {
  const wrapRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const labelRef = useRef(null);
  const opts = useRef({ smoothing, hoverScale });
  opts.current = { smoothing, hoverScale };

  useEffect(() => {
    const wrap = wrapRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!wrap || !ring || !dot || !label) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0, s: 1 };
    let scale = 1;
    let raf = 0;

    const render = () => {
      ring.style.transform = \`translate3d(\${pos.x}px, \${pos.y}px, 0) translate(-50%, -50%) scale(\${pos.s})\`;
      dot.style.transform = \`translate3d(\${target.x}px, \${target.y}px, 0) translate(-50%, -50%)\`;
    };
    const tick = () => {
      const k = still ? 1 : opts.current.smoothing;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      pos.s += (scale - pos.s) * (still ? 1 : 0.2);
      render();
      const done =
        Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1 && Math.abs(scale - pos.s) < 0.005;
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = wrap.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      if (!wrap.hasAttribute('data-active')) {
        // first move: jump straight to the pointer instead of flying in from a corner
        pos.x = target.x;
        pos.y = target.y;
        wrap.setAttribute('data-active', '');
      }
      const found = e.target instanceof Element ? e.target.closest(TARGETS) : null;
      const hit = found && wrap.contains(found) ? found : null;
      const text = hit ? hit.getAttribute('data-cursor') : null;
      label.textContent = text || '';
      wrap.toggleAttribute('data-hover', Boolean(hit));
      wrap.toggleAttribute('data-label', Boolean(text));
      scale = hit ? (text ? opts.current.hoverScale * 1.6 : opts.current.hoverScale) : 1;
      kick();
    };
    const onLeave = () => wrap.removeAttribute('data-active');
    const onDown = () => {
      scale *= 0.8;
      kick();
    };
    const onUp = () => {
      scale /= 0.8;
      kick();
    };

    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('pointerdown', onDown);
    wrap.addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('pointerdown', onDown);
      wrap.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={\`relative isolate \${className}\`}
      data-fc=""
      data-blend={blend ? '' : undefined}
      data-hide={hideCursor ? '' : undefined}
      style={{ '--fc-color': color, '--fc-label': labelColor, '--fc-size': \`\${size}px\`, '--fc-dot': \`\${dotSize}px\` }}
    >
      <style>{STATES}</style>
      {children}
      <div
        ref={ringRef}
        data-fc-part=""
        data-fc-ring=""
        className={\`\${PART} grid h-[var(--fc-size)] w-[var(--fc-size)] place-items-center border border-[var(--fc-color)] [transition:opacity_0.25s_ease,background-color_0.25s_ease]\`}
        aria-hidden="true"
      >
        <span
          ref={labelRef}
          data-fc-text=""
          className="whitespace-nowrap font-mono text-[calc(var(--fc-size)*0.15)] uppercase tracking-[0.08em] text-[var(--fc-label)] opacity-0 [transition:opacity_0.2s_ease]"
        />
      </div>
      <div
        ref={dotRef}
        data-fc-part=""
        data-fc-dot=""
        className={\`\${PART} h-[var(--fc-dot)] w-[var(--fc-dot)] bg-[var(--fc-color)]\`}
        aria-hidden="true"
      />
    </div>
  );
}
`,Ai=`import { useEffect, useRef } from 'react';

/**
 * GlyphField — a living field of ASCII glyphs. Slow interference waves
 * set how dense each character is, the cursor brightens the field around
 * it and a click sends a ripple through it. Canvas based, pauses off
 * screen. Uses the text colour by default. Tailwind CSS (v3 or v4). Zero dependencies.
 */

export default function GlyphField({
  color = 'currentColor',
  chars = ' .:-=+*#%@',
  cellSize = 14,
  speed = 1,
  radius = 140,
  ripple = true,
  className = '',
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const opts = useRef({ color, chars, cellSize, speed, radius, ripple });
  opts.current = { color, chars, cellSize, speed, radius, ripple };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    const waves = []; // click ripples
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const { color, chars, cellSize, speed, radius } = opts.current;
      const set = chars.length ? chars : ' .';
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      const cell = Math.max(6, cellSize);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      ctx.font = \`\${Math.round(cell * 0.92)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace\`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      const ox = (w - cols * cell) / 2 + cell / 2;
      const oy = (h - rows * cell) / 2 + cell / 2;
      const s = t * speed;
      for (let i = waves.length - 1; i >= 0; i--) if (t - waves[i].t > 2.2) waves.splice(i, 1);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = ox + i * cell;
          const y = oy + j * cell;
          // three slow waves crossing each other
          let v =
            0.5 +
            0.22 * Math.sin(x * 0.011 + s * 0.6) * Math.cos(y * 0.013 - s * 0.45) +
            0.18 * Math.sin((x + y) * 0.006 - s * 0.8) +
            0.1 * Math.sin(Math.hypot(x - w * 0.7, y - h * 0.3) * 0.02 - s * 1.2);
          v = v * 0.75 - 0.08;
          if (radius > 0 && mouse.f > 0.001) {
            const d = Math.hypot(x - mouse.x, y - mouse.y);
            if (d < radius) v += (1 - d / radius) ** 2 * 0.85 * mouse.f;
          }
          for (const r of waves) {
            const age = t - r.t;
            const ring = age * 420;
            const d = Math.hypot(x - r.x, y - r.y) - ring;
            v += Math.exp(-(d * d) / 700) * (1 - age / 2.2) * 0.9;
          }
          if (v <= 0.02) continue;
          const k = Math.min(set.length - 1, Math.floor(Math.min(1, v) * set.length));
          const ch = set[k];
          if (ch === ' ') continue;
          ctx.globalAlpha = Math.min(1, 0.2 + v * 0.8);
          ctx.fillText(ch, x, y);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      if (!still) t += dt;
      else if (waves.length) t += dt; // ripples are user driven, so they still play
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.12;
      draw();
      if (!still || waves.length || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const local = (e) => {
      const r = wrap.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const onMove = (e) => {
      [mouse.x, mouse.y] = local(e);
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    const onDown = (e) => {
      if (!opts.current.ripple) return;
      const [x, y] = local(e);
      waves.push({ x, y, t });
      if (waves.length > 6) waves.shift();
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('pointerdown', onDown);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,ji=`import { useEffect, useMemo, useRef, useState } from 'react';

/**
 * GridBeams — a fine grid with beams of light racing along its lines.
 * Beams snap to the grid and stay inside it. Tailwind CSS (v3 or v4).
 * Zero dependencies.
 */
const KEYFRAMES = \`
@keyframes grid-beam-x{0%{transform:translateX(-160px);opacity:0}10%{opacity:1}70%{opacity:1}100%{transform:translateX(var(--gb-w,1600px));opacity:0}}
@keyframes grid-beam-y{0%{transform:translateY(-160px);opacity:0}10%{opacity:1}70%{opacity:1}100%{transform:translateY(var(--gb-h,1000px));opacity:0}}
@media (prefers-reduced-motion:reduce){[data-grid-beam]{display:none}}\`;

const GRID =
  'absolute inset-0 -z-10 [background-image:linear-gradient(to_right,var(--gb-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--gb-line)_1px,transparent_1px)] [background-size:var(--gb-cell)_var(--gb-cell)] [-webkit-mask-image:radial-gradient(ellipse_at_center,#000_45%,transparent_95%)] [mask-image:radial-gradient(ellipse_at_center,#000_45%,transparent_95%)]';

export default function GridBeams({
  cellSize = 48,
  beamCount = 8,
  color = '#FF8A3D',
  lineColor = 'rgba(255, 255, 255, 0.06)',
  speed = 1,
  className = '',
  children,
}) {
  const ref = useRef(null);
  const [size, setSize] = useState({ cols: 0, rows: 0 });

  // count how many grid lines fit, so every beam lands on a visible line
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setSize({ cols: Math.floor(r.width / cellSize), rows: Math.floor(r.height / cellSize) });
      el.style.setProperty('--gb-w', \`\${r.width + 160}px\`);
      el.style.setProperty('--gb-h', \`\${r.height + 160}px\`);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, [cellSize]);

  const beams = useMemo(() => {
    if (!size.cols || !size.rows) return [];
    return Array.from({ length: beamCount }, (_, i) => {
      const axis = i % 2 ? 'y' : 'x';
      const max = axis === 'x' ? size.rows : size.cols;
      return {
        axis,
        line: 1 + Math.floor(Math.random() * Math.max(1, max - 1)),
        delay: Math.random() * 4,
        duration: 2.5 + Math.random() * 3,
        reverse: Math.random() > 0.5,
      };
    });
  }, [beamCount, size.cols, size.rows]);

  return (
    <div
      ref={ref}
      className={\`relative isolate h-full w-full overflow-hidden \${className}\`}
      style={{ '--gb-cell': \`\${cellSize}px\`, '--gb-color': color, '--gb-line': lineColor }}
    >
      <style>{KEYFRAMES}</style>
      <div className={GRID} aria-hidden="true">
        {beams.map((b, i) => {
          const x = b.axis === 'x';
          const angle = x ? (b.reverse ? 270 : 90) : b.reverse ? 0 : 180;
          return (
            <span
              key={i}
              data-grid-beam=""
              className="absolute opacity-0 shadow-[0_0_14px_1px_var(--gb-color)]"
              style={{
                ...(x
                  ? { left: 0, top: b.line * cellSize, width: 160, height: 1.5 }
                  : { top: 0, left: b.line * cellSize, width: 1.5, height: 160 }),
                background: \`linear-gradient(\${angle}deg, transparent, var(--gb-color))\`,
                animation: \`grid-beam-\${b.axis} \${b.duration / speed}s cubic-bezier(0.4, 0, 0.2, 1) \${b.delay / speed}s infinite \${b.reverse ? 'reverse' : 'normal'}\`,
              }}
            />
          );
        })}
      </div>
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,Mi=`import { useEffect, useRef } from 'react';

/**
 * LiquidGradient — a flowing, film-grain gradient rendered on the GPU
 * with a tiny WebGL shader. Reacts softly to the cursor. Tailwind CSS. Zero dependencies.
 */
const VERT = \`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}\`;
const FRAG = \`precision highp float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uGrain;
uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform vec3 uBg;
void main(){
  vec2 p=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y);
  p+=(uMouse-.5)*.25;
  float t=uTime;
  for(int i=1;i<6;i++){
    float f=float(i);
    p.x+=.35/f*sin(f*2.2*p.y+t+.4*f);
    p.y+=.35/f*cos(f*1.8*p.x+t*.8+.6*f);
  }
  float a=.5+.5*sin(p.x*1.6+t*.7);
  float b=.5+.5*cos(p.y*1.4-t*.9);
  vec3 col=mix(uBg,uC1,smoothstep(.15,.95,a));
  col=mix(col,uC2,smoothstep(.35,1.,b)*.85);
  col=mix(col,uC3,smoothstep(.55,1.,a*b)*.9);
  float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  col+=(g-.5)*uGrain;
  gl_FragColor=vec4(col,1.);
}\`;

const hexToRgb = (hex) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

export default function LiquidGradient({
  colors = ['#FF8A3D', '#FF3D8B', '#7C5CFF'],
  background = '#0C1014',
  speed = 1,
  grain = 0.08,
  interactive = true,
  className = '',
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const opts = useRef({ colors, background, speed, grain, interactive });
  opts.current = { colors, background, speed, grain, interactive };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return; // very old browser: the CSS fallback background stays visible

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name) => gl.getUniformLocation(prog, name);
    const U = {
      res: u('uRes'),
      time: u('uTime'),
      mouse: u('uMouse'),
      grain: u('uGrain'),
      c1: u('uC1'),
      c2: u('uC2'),
      c3: u('uC3'),
      bg: u('uBg'),
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener('pointermove', onMove);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let t = 0;
    let last = performance.now();
    const frame = (now) => {
      const o = opts.current;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible) {
        t += dt * 0.35 * o.speed;
        if (o.interactive) {
          mouse.x += (mouse.tx - mouse.x) * 0.04;
          mouse.y += (mouse.ty - mouse.y) * 0.04;
        }
        const [c1, c2, c3] = o.colors.map(hexToRgb);
        gl.uniform2f(U.res, canvas.width, canvas.height);
        gl.uniform1f(U.time, t);
        gl.uniform2f(U.mouse, o.interactive ? mouse.x : 0.5, o.interactive ? mouse.y : 0.5);
        gl.uniform1f(U.grain, o.grain);
        gl.uniform3fv(U.c1, c1);
        gl.uniform3fv(U.c2, c2 || c1);
        gl.uniform3fv(U.c3, c3 || c1);
        gl.uniform3fv(U.bg, hexToRgb(o.background));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (!still) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={\`relative isolate h-full w-full overflow-hidden \${className}\`}
      style={{ background: \`linear-gradient(135deg, \${colors.join(', ')})\` }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 -z-10 block h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,Ni=`import { useEffect, useRef } from 'react';

/**
 * Magnet — pulls its children toward the cursor when the cursor
 * comes near, then springs back. Tailwind CSS. Zero dependencies.
 */

export default function Magnet({ children, strength = 0.35, padding = 80, disabled = false, className = '' }) {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;

    const reset = () => {
      inner.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';
      inner.style.transform = 'translate3d(0, 0, 0)';
    };

    if (disabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reset();
      return;
    }

    let active = false;
    const onMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const inside = Math.abs(dx) < rect.width / 2 + padding && Math.abs(dy) < rect.height / 2 + padding;

      if (inside) {
        active = true;
        inner.style.transition = 'transform 0.2s ease-out';
        inner.style.transform = \`translate3d(\${dx * strength}px, \${dy * strength}px, 0)\`;
      } else if (active) {
        active = false;
        reset();
      }
    };

    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
    };
  }, [strength, padding, disabled]);

  return (
    <div ref={wrapRef} className={\`relative inline-block \${className}\`}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
`,Pi=`import { useEffect, useRef, useState } from 'react';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

/** 12480.5 -> "12,480.50" with your separator and number of decimals. */
const format = (value, decimals, separator) => {
  const [int, frac] = Math.abs(value).toFixed(decimals).split('.');
  const grouped = int.replace(/\\B(?=(\\d{3})+$)/g, separator);
  return frac ? \`\${grouped}.\${frac}\` : grouped;
};

/**
 * NumberTicker — an odometer. Each digit rolls into place on its own
 * reel when the number scrolls into view, and rolls again whenever the
 * value changes. Inherits your font and colour. Tailwind CSS (v3 or v4). Zero dependencies.
 */

export default function NumberTicker({
  value = 12480,
  decimals = 0,
  prefix = '',
  suffix = '',
  separator = ',',
  duration = 1600,
  stagger = 70,
  className = '',
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const text = format(value, decimals, separator);
  const sign = value < 0 ? '-' : '';
  const chars = Array.from(text);
  let digitFromEnd = chars.filter((c) => c >= '0' && c <= '9').length;

  return (
    <span
      ref={ref}
      className={\`inline-flex items-baseline whitespace-nowrap leading-none tabular-nums \${className}\`}
      role="img"
      aria-label={\`\${sign}\${prefix}\${text}\${suffix}\`}
    >
      <span aria-hidden="true">{sign + prefix}</span>
      {chars.map((ch, i) => {
        const key = chars.length - i; // keyed from the right, so reels survive a change in length
        if (ch < '0' || ch > '9') {
          return (
            <span key={\`s\${key}\`} aria-hidden="true">
              {ch}
            </span>
          );
        }
        digitFromEnd--;
        return (
          <span key={\`d\${key}\`} className="inline-block h-[1em] overflow-hidden" aria-hidden="true">
            <span
              className="flex flex-col will-change-transform [transition-property:transform] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] motion-reduce:!transition-none"
              style={{
                transform: \`translateY(\${shown ? -Number(ch) * 10 : 0}%)\`,
                transitionDuration: \`\${duration}ms\`,
                transitionDelay: \`\${digitFromEnd * stagger}ms\`,
              }}
            >
              {DIGITS.map((d) => (
                <span key={d} className="block h-[1em] text-center leading-none">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      <span aria-hidden="true">{suffix}</span>
    </span>
  );
}
`,Fi=`import { useEffect, useRef } from 'react';

/**
 * ParticleField — drifting particles that link up when close and
 * scatter away from the cursor. Canvas based. Tailwind CSS. Zero dependencies.
 */

export default function ParticleField({
  count = 90,
  color = '#FF8A3D',
  linkDistance = 120,
  speed = 0.4,
  mouseRadius = 140,
  className = '',
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const opts = useRef({ color, linkDistance, speed, mouseRadius });
  opts.current = { color, linkDistance, speed, mouseRadius };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let parts = [];
    const mouse = { x: -9999, y: -9999 };

    const seed = () => {
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: Math.random() - 0.5,
        vy: Math.random() - 0.5,
        r: Math.random() * 1.6 + 0.6,
      }));
    };
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (!parts.length) seed();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap);

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const { color, linkDistance, speed, mouseRadius } = opts.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;

      for (const p of parts) {
        if (mouseRadius > 0) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < mouseRadius && d > 0) {
            const f = (1 - d / mouseRadius) * 1.6;
            p.x += (dx / d) * f;
            p.y += (dy / d) * f;
          }
        }
        p.x += p.vx * speed;
        p.y += p.vy * speed;
        if (p.x < 0) p.x += w;
        if (p.x > w) p.x -= w;
        if (p.y < 0) p.y += h;
        if (p.y > h) p.y -= h;
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < parts.length; i++) {
        const a = parts[i];
        for (let j = i + 1; j < parts.length; j++) {
          const b = parts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDistance) {
            ctx.globalAlpha = (1 - d / linkDistance) * 0.35;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 0.9;
      for (const p of parts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [count]);

  return (
    <div ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,Ii=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * RotatingText — cycles through words with a staggered letter roll
 * and a smooth width change. Tailwind CSS (v3 or v4). Zero dependencies.
 */
const KEYFRAMES = \`@keyframes rotating-text-in{from{transform:translateY(110%);opacity:0;filter:blur(6px)}to{transform:none;opacity:1;filter:none}}
@media (prefers-reduced-motion:reduce){[data-rotating-char]{animation:none!important}}\`;

export default function RotatingText({
  words = ['websites', 'products', 'brands'],
  interval = 2200,
  stagger = 30,
  className = '',
}) {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState('auto');
  const measureRef = useRef(null);

  useEffect(() => {
    if (words.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  useLayoutEffect(() => {
    if (measureRef.current) setWidth(\`\${measureRef.current.offsetWidth}px\`);
  }, [index, words]);

  const word = words[index % words.length] || '';

  return (
    <span
      className={\`relative inline-flex overflow-hidden pb-[0.08em] align-bottom [transition:width_0.5s_cubic-bezier(0.2,0.8,0.2,1)] \${className}\`}
      style={{ width }}
      aria-live="polite"
    >
      <style>{KEYFRAMES}</style>
      <span ref={measureRef} className="pointer-events-none invisible absolute whitespace-pre" aria-hidden="true">
        {word}
      </span>
      <span key={index} className="inline-flex whitespace-pre" aria-label={word}>
        {Array.from(word).map((ch, i) => (
          <span
            key={i}
            aria-hidden="true"
            data-rotating-char=""
            className="inline-block"
            style={{ animation: \`rotating-text-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) \${i * stagger}ms both\` }}
          >
            {ch === ' ' ? '\xA0' : ch}
          </span>
        ))}
      </span>
    </span>
  );
}
`,Li=`import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * ScrambleText — text that decrypts itself, left to right, out of random
 * glyphs. Plays when it scrolls into view and/or on hover. Tailwind CSS. Zero dependencies.
 */

export default function ScrambleText({
  text = 'Decrypting the future',
  trigger = 'both',
  speed = 30,
  scramble = 6,
  characters = '!<>-_\\\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
  as: Tag = 'span',
  className = '',
}) {
  const ref = useRef(null);
  const timer = useRef(undefined);
  const [out, setOut] = useState(text);

  const play = useCallback(() => {
    clearInterval(timer.current);
    let frame = 0;
    const total = text.length + scramble;
    timer.current = setInterval(() => {
      const settled = Math.max(0, frame - scramble);
      setOut(
        Array.from(text)
          .map((ch, i) => {
            if (ch === ' ' || i < settled) return ch;
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join(''),
      );
      if (frame++ >= total) {
        clearInterval(timer.current);
        setOut(text);
      }
    }, speed);
  }, [text, speed, scramble, characters]);

  useEffect(() => {
    setOut(text);
    if (trigger === 'hover') return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        play();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer.current);
    };
  }, [text, trigger, play]);

  return (
    <Tag
      ref={ref}
      aria-label={text}
      className={\`inline-block whitespace-pre-wrap tabular-nums \${className}\`}
      onMouseEnter={trigger !== 'view' ? play : undefined}
    >
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
}
`,Ri=`import { useEffect, useRef } from 'react';

/**
 * ScrollHighlight — a paragraph that lights up word by word as you
 * scroll through it. One CSS variable drives every word, so it stays
 * smooth even for long text. Tailwind CSS (v3 or v4). Zero dependencies.
 */

const WORD =
  'opacity-[clamp(var(--sh-dim),calc(var(--sh-p)*var(--sh-n)_-_var(--i)),1)] [transition:opacity_0.15s_linear] motion-reduce:opacity-100';

export default function ScrollHighlight({
  text = 'Great interfaces feel inevitable. Every pixel earns its place, every motion has a reason.',
  dimOpacity = 0.15,
  start = 0.85,
  end = 0.35,
  scrollContainer,
  as: Tag = 'p',
  className = '',
}) {
  const ref = useRef(null);
  const words = text.split(/\\s+/);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const scroller = scrollContainer?.current || window;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const box = scroller === window ? { top: 0, height: window.innerHeight } : scroller.getBoundingClientRect();
      const from = box.top + box.height * start;
      const to = box.top + box.height * end - r.height;
      const p = Math.min(1, Math.max(0, (from - r.top) / (from - to)));
      el.style.setProperty('--sh-p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollContainer, start, end]);

  return (
    <Tag
      ref={ref}
      className={\`m-0 \${className}\`}
      style={{ '--sh-p': 0, '--sh-n': words.length, '--sh-dim': dimOpacity }}
    >
      {words.map((w, i) => (
        <span key={i} className={WORD} style={{ '--i': i }}>
          {w}{' '}
        </span>
      ))}
    </Tag>
  );
}
`,zi=`/**
 * ShinyText — a light sweep that glides across text on a loop.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */
const KEYFRAMES = \`@keyframes shiny-text-sweep{from{background-position:100% 0}to{background-position:0% 0}}
@media (prefers-reduced-motion:reduce){[data-shiny-text]{animation:none!important}}\`;

export default function ShinyText({
  text = 'Shiny text',
  speed = 3,
  baseColor = '#8A93A0',
  shineColor = '#FFFFFF',
  disabled = false,
  className = '',
}) {
  return (
    <span
      data-shiny-text=""
      className={\`inline-block bg-clip-text bg-no-repeat text-transparent [-webkit-background-clip:text] [background-image:linear-gradient(110deg,var(--shiny-base)_0%,var(--shiny-base)_40%,var(--shiny-shine)_50%,var(--shiny-base)_60%,var(--shiny-base)_100%)] [background-size:250%_100%] \${className}\`}
      style={{
        ...{ '--shiny-base': baseColor, '--shiny-shine': shineColor },
        ...(disabled ? { backgroundPosition: '0 0' } : { animation: \`shiny-text-sweep \${speed}s linear infinite\` }),
      }}
    >
      <style>{KEYFRAMES}</style>
      {text}
    </span>
  );
}
`,Bi=`import { useEffect, useRef, useState } from 'react';

const CHARSET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:!?-&/';

// keyframes and the hinge seam can't be written as utilities
const STYLES = \`[data-sf-tile]::after{content:'';position:absolute;left:0;right:0;top:50%;height:1px;margin-top:-.5px;background:rgba(0,0,0,.55);z-index:3}
[data-sf-leaf=top]{animation:split-flap-fall calc(var(--sf-step)/2) ease-in both}
[data-sf-leaf=bottom]{transform:rotateX(90deg);animation:split-flap-land calc(var(--sf-step)/2) ease-out calc(var(--sf-step)/2) both}
@keyframes split-flap-fall{from{transform:rotateX(0)}to{transform:rotateX(-90deg)}}
@keyframes split-flap-land{from{transform:rotateX(90deg)}to{transform:rotateX(0)}}
@media (prefers-reduced-motion:reduce){[data-sf-leaf]{display:none}}\`;

const HALF =
  'absolute inset-x-0 h-1/2 overflow-hidden bg-[var(--sf-tile)] text-[var(--sf-text)] [backface-visibility:hidden]';
const TOP = \`\${HALF} top-0 origin-bottom rounded-t-[0.09em]\`;
const BOTTOM = \`\${HALF} bottom-0 origin-top rounded-b-[0.09em]\`;
const GLYPH = 'absolute inset-x-0 h-[1.22em] whitespace-pre text-center leading-[1.22em]';

/** One tile. It steps through the alphabet until it shows its target. */
function Flap({ target, stepMs }) {
  const [cur, setCur] = useState(' ');
  const [prev, setPrev] = useState(' ');
  const [n, setN] = useState(0);

  useEffect(() => {
    if (cur === target) return undefined;
    const id = setTimeout(() => {
      const i = CHARSET.indexOf(cur);
      const jump =
        i < 0 || CHARSET.indexOf(target) < 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const next = jump ? target : CHARSET[(i + 1) % CHARSET.length];
      setPrev(cur);
      setCur(next);
      setN((x) => x + 1);
    }, stepMs);
    return () => clearTimeout(id);
  }, [cur, target, stepMs]);

  return (
    <span data-sf-tile="" className="relative inline-block h-[1.22em] w-[0.82em] [perspective:3em]">
      <span className={TOP}>
        <span className={GLYPH}>{cur}</span>
      </span>
      <span className={BOTTOM}>
        <span className={\`\${GLYPH} -top-[0.61em]\`}>{prev}</span>
      </span>
      {n > 0 && (
        <>
          <span key={\`t\${n}\`} data-sf-leaf="top" className={\`\${TOP} z-[2]\`}>
            <span className={GLYPH}>{prev}</span>
          </span>
          <span key={\`b\${n}\`} data-sf-leaf="bottom" className={\`\${BOTTOM} z-[2]\`}>
            <span className={\`\${GLYPH} -top-[0.61em]\`}>{cur}</span>
          </span>
        </>
      )}
    </span>
  );
}

/**
 * SplitFlap — an airport departure board. Each tile flips through the
 * alphabet, one leaf at a time, until it lands on its letter, then the
 * board moves on to the next word. Starts when it scrolls into view.
 * Font size sets the tile size. Tailwind CSS (v3 or v4). Zero dependencies.
 */

export default function SplitFlap({
  words = ['DEPARTING', 'ON TIME', 'BOARDING'],
  interval = 3200,
  stepMs = 60,
  length = 0,
  tileColor = '#1B1B18',
  textColor = '#ECE8DF',
  className = '',
}) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const list = words.length ? words.map((w) => String(w).toUpperCase()) : [''];
  const size = length || Math.max(...list.map((w) => w.length));
  const word = list[index % list.length];
  const shown = (active ? word : '').padEnd(size, ' ').slice(0, size);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active || list.length < 2) return undefined;
    // the longest a tile can take to land, plus the hold
    const id = setTimeout(() => setIndex((i) => (i + 1) % list.length), CHARSET.length * stepMs + interval);
    return () => clearTimeout(id);
  }, [active, index, list.length, stepMs, interval]);

  return (
    <span
      ref={ref}
      className={\`inline-block font-mono font-semibold leading-none \${className}\`}
      style={{ '--sf-tile': tileColor, '--sf-text': textColor, '--sf-step': \`\${stepMs}ms\` }}
    >
      <style>{STYLES}</style>
      <span className="sr-only" aria-live="polite">
        {word}
      </span>
      <span className="inline-flex gap-[0.08em]" aria-hidden="true">
        {Array.from(shown).map((c, i) => (
          <Flap key={i} target={c} stepMs={stepMs} />
        ))}
      </span>
    </span>
  );
}
`,Vi=`import { useEffect, useRef, useState } from 'react';

/**
 * SplitText — reveals text letter-by-letter (or word-by-word)
 * when it scrolls into view. Tailwind CSS (v3 or v4). Zero dependencies.
 */

const HIDDEN = {
  bottom: 'opacity-0 [transform:translateY(0.6em)]',
  top: 'opacity-0 [transform:translateY(-0.6em)]',
  blur: 'opacity-0 [filter:blur(10px)] [transform:scale(1.15)]',
};
const SHOWN = 'opacity-100 [filter:none] [transform:none]';
const PIECE =
  'inline-block [transition-property:opacity,transform,filter] [transition-timing-function:cubic-bezier(0.2,0.65,0.3,1)] [will-change:opacity,transform] motion-reduce:opacity-100 motion-reduce:[filter:none] motion-reduce:[transform:none] motion-reduce:[transition:none]';

export default function SplitText({
  text = 'Hello, CoderGallery!',
  splitBy = 'chars',
  delay = 35,
  duration = 700,
  from = 'bottom',
  threshold = 0.2,
  as: Tag = 'p',
  className = '',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  let index = 0;
  const piece = (content, key) => (
    <span
      key={key}
      className={\`\${PIECE} \${visible ? SHOWN : HIDDEN[from]}\`}
      style={{ transitionDelay: \`\${index++ * delay}ms\`, transitionDuration: \`\${duration}ms\` }}
    >
      {content}
    </span>
  );

  const words = text.split(' ');

  return (
    <Tag ref={ref} aria-label={text} className={\`m-0 \${className}\`}>
      {words.map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="inline-block whitespace-nowrap">
            {splitBy === 'words' ? piece(word, w) : Array.from(word).map((char, c) => piece(char, \`\${w}-\${c}\`))}
          </span>
          {w < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}
`,Hi=`import { useRef } from 'react';

/**
 * SpotlightCard — a card with a soft glow that follows the cursor,
 * plus a matching border highlight. Tailwind CSS (v3 or v4). Zero dependencies.
 */

const GLOW =
  'pointer-events-none absolute inset-0 -z-10 opacity-0 [transition:opacity_0.4s_ease] group-hover:opacity-100 [background:radial-gradient(calc(var(--spot-size)/2)_circle_at_var(--spot-x)_var(--spot-y),var(--spot-color),transparent_100%)]';
const EDGE =
  'pointer-events-none absolute inset-0 rounded-[inherit] p-px opacity-0 [transition:opacity_0.4s_ease] group-hover:opacity-100 [background:radial-gradient(calc(var(--spot-size)/3)_circle_at_var(--spot-x)_var(--spot-y),var(--spot-color),transparent_100%)] [filter:saturate(2)_brightness(1.6)] [-webkit-mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [-webkit-mask-composite:xor] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude]';

export default function SpotlightCard({
  children,
  spotlightColor = 'rgba(255, 138, 61, 0.22)',
  size = 380,
  className = '',
  style,
  ...rest
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', \`\${e.clientX - rect.left}px\`);
    el.style.setProperty('--spot-y', \`\${e.clientY - rect.top}px\`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      className={\`group relative isolate overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#12171d] p-7 \${className}\`}
      {...rest}
      style={{
        '--spot-x': '50%',
        '--spot-y': '50%',
        ...style,
        '--spot-color': spotlightColor,
        '--spot-size': \`\${size}px\`,
      }}
    >
      {/* soft glow */}
      <span className={GLOW} aria-hidden="true" />
      {children}
      {/* border highlight */}
      <span className={EDGE} aria-hidden="true" />
    </div>
  );
}
`,Ui=`import { Children, useEffect, useRef } from 'react';

/**
 * StackScroll — cards pin to the top as you scroll and pile up like a
 * deck: each new card slides over the last one, which shrinks and dims
 * a touch. Pure CSS sticky positioning, with a little JavaScript for the
 * depth. Your children are the cards. Tailwind CSS (v3 or v4). Zero dependencies.
 */

export default function StackScroll({
  children,
  top = 80,
  offset = 14,
  gap = 120,
  scaleStep = 0.05,
  dim = 0.12,
  scrollContainer,
  className = '',
}) {
  const ref = useRef(null);
  const cards = Children.toArray(children);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const box = scrollContainer?.current;
    const scroller = box || window;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const items = Array.from(list.children);
      const boxTop = box ? box.getBoundingClientRect().top : 0;
      // how far each card has slid over the one before it (0 to 1)
      const arrive = items.map((el, j) => {
        if (j === 0) return 0;
        const prev = items[j - 1].getBoundingClientRect();
        const pin = boxTop + top + (j - 1) * offset;
        const from = pin + prev.height;
        const to = pin + offset;
        const t = el.getBoundingClientRect().top;
        return Math.min(1, Math.max(0, (from - t) / Math.max(1, from - to)));
      });
      let above = 0;
      for (let i = items.length - 1; i >= 0; i--) {
        const card = items[i].firstElementChild;
        card?.style.setProperty('--ss-scale', String(1 - above * scaleStep));
        card?.style.setProperty('--ss-dim', String(Math.max(0, 1 - above * dim)));
        above += arrive[i];
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    if (still) return undefined;
    update();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollContainer, top, offset, scaleStep, dim, cards.length]);

  return (
    <div ref={ref} className={\`flex flex-col gap-[var(--ss-gap)] \${className}\`} style={{ '--ss-gap': \`\${gap}px\` }}>
      {cards.map((card, i) => (
        <div key={i} className="sticky" style={{ top: \`\${top + i * offset}px\` }}>
          <div className="origin-top overflow-hidden rounded-[22px] shadow-[0_-12px_40px_-24px_rgba(0,0,0,0.5)] will-change-transform [filter:brightness(var(--ss-dim,1))] [transform:scale(var(--ss-scale,1))]">
            {card}
          </div>
        </div>
      ))}
    </div>
  );
}
`,Wi=`import { useEffect, useRef, useState } from 'react';

const norm = (k) => (typeof k === 'string' ? { label: k } : k);
const toggle = (s, i, on) => {
  if (s.has(i) === on) return s;
  const next = new Set(s);
  if (on) next.add(i);
  else next.delete(i);
  return next;
};
// the side wall, dished cap and pressed state live on data attributes
const STYLES = \`[data-tk-key]{box-shadow:0 var(--tk-depth) 0 var(--tk-side),0 calc(var(--tk-depth) + 4px) 14px rgba(0,0,0,.28);transition:transform 90ms cubic-bezier(.3,.7,.4,1.4),box-shadow 90ms cubic-bezier(.3,.7,.4,1.4);-webkit-tap-highlight-color:transparent}
[data-tk-key]::before{content:'';position:absolute;inset:8%;border-radius:calc(var(--tk-size)*.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -1px 0 rgba(0,0,0,.08);pointer-events:none}
[data-tk-key][data-down]{transform:translateY(calc(var(--tk-depth) - 1px));box-shadow:0 1px 0 var(--tk-side),0 2px 5px rgba(0,0,0,.25);transition-duration:40ms}
@media (prefers-reduced-motion:reduce){[data-tk-key]{transition:none}}\`;

const matches = (k, e) =>
  k.code ? k.code === e.code || k.code === e.key : k.label.toLowerCase() === e.key.toLowerCase();

/**
 * TactileKeys — chunky 3D keycaps that press down when you click them
 * or type the matching key on your keyboard. Flat colours, a solid side
 * wall and a soft drop shadow. Pass strings, or objects with a label,
 * a key code and a width in key units. Tailwind CSS (v3 or v4). Zero dependencies.
 */

export default function TactileKeys({
  keys = ['C', 'O', 'D', 'E'],
  size = 64,
  depth = 7,
  gap = 10,
  color = '#ECE8DF',
  textColor = '#121210',
  sideColor = '',
  keyboard = true,
  onPress = null,
  className = '',
}) {
  const list = keys.map(norm);
  const [down, setDown] = useState(() => new Set());
  const live = useRef({ list, onPress });
  live.current = { list, onPress };

  const press = (i, on) => setDown((s) => toggle(s, i, on));

  useEffect(() => {
    if (!keyboard) return undefined;
    const set = (i, on) => setDown((s) => toggle(s, i, on));
    const onDown = (e) => {
      if (e.repeat) return;
      const { list, onPress } = live.current;
      list.forEach((k, i) => {
        if (matches(k, e)) {
          set(i, true);
          onPress?.(k.code ?? k.label);
        }
      });
    };
    const onUp = (e) => live.current.list.forEach((k, i) => matches(k, e) && set(i, false));
    const clear = () => setDown(new Set());
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', clear);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', clear);
    };
  }, [keyboard]);

  return (
    <div
      className={\`inline-flex flex-wrap gap-[var(--tk-gap)] pb-[var(--tk-depth)] \${className}\`}
      style={{
        '--tk-size': \`\${size}px\`,
        '--tk-depth': \`\${depth}px\`,
        '--tk-gap': \`\${gap}px\`,
        '--tk-color': color,
        '--tk-text': textColor,
        '--tk-side': sideColor || \`color-mix(in srgb, \${color} 68%, #000)\`,
      }}
    >
      <style>{STYLES}</style>
      {list.map((k, i) => (
        <button
          key={i}
          type="button"
          data-tk-key=""
          className="relative h-[var(--tk-size)] cursor-pointer touch-manipulation rounded-[calc(var(--tk-size)*0.2)] border-0 bg-[var(--tk-color)] p-0 text-[length:calc(var(--tk-size)*0.34)] font-semibold text-[var(--tk-text)] [font-family:inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--tk-color)] focus-visible:outline-offset-[calc(var(--tk-depth)_+_3px)]"
          data-down={down.has(i) || undefined}
          style={{ width: \`calc(var(--tk-size) * \${k.width ?? 1} + var(--tk-gap) * \${(k.width ?? 1) - 1})\` }}
          aria-label={k.aria ?? k.label}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            press(i, true);
            onPress?.(k.code ?? k.label);
          }}
          onPointerUp={() => press(i, false)}
          onPointerCancel={() => press(i, false)}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
              press(i, true);
              onPress?.(k.code ?? k.label);
            }
          }}
          onKeyUp={(e) => (e.key === 'Enter' || e.key === ' ') && press(i, false)}
        >
          <span className="relative grid h-full select-none place-items-center">{k.label}</span>
        </button>
      ))}
    </div>
  );
}
`,Gi=`import { useEffect, useRef, useState } from 'react';

// "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output

const KEYFRAMES = \`@keyframes terminal-blink{50%{opacity:0}}
[data-term-caret]{animation:terminal-blink 1s steps(1) infinite}
@media (prefers-reduced-motion:reduce){[data-term-caret]{animation:none}}\`;

const LINE = { cmd: '', ok: 'text-[var(--term-accent)]', dim: 'opacity-[0.45]', out: 'opacity-[0.78]' };

const parse = (line) => {
  if (line.startsWith('$ ')) return { kind: 'cmd', text: line.slice(2) };
  if (line.startsWith('✓ ')) return { kind: 'ok', text: line.slice(2) };
  if (line.startsWith('# ')) return { kind: 'dim', text: line.slice(2) };
  return { kind: 'out', text: line };
};

/**
 * Terminal — a terminal window that replays a session. Commands type
 * themselves out letter by letter, output lands line by line, then it
 * loops. Starts when it scrolls into view. Space for every line is kept
 * from the start, so nothing jumps. Tailwind CSS (v3 or v4). Zero dependencies.
 */

export default function Terminal({
  lines = [
    '$ npm create vite@latest my-app',
    '# Scaffolding project in ./my-app',
    '$ cd my-app && npm install',
    'added 214 packages in 6s',
    '$ npm run dev',
    '✓ ready in 312 ms',
    '# Local: http://localhost:5173/',
  ],
  title = 'zsh',
  prompt = '$',
  typeSpeed = 42,
  lineDelay = 420,
  loop = true,
  accent = '#B3C7A6',
  className = '',
}) {
  const rows = lines.map(parse);
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const [line, setLine] = useState(0); // lines fully shown
  const [chars, setChars] = useState(0); // letters typed of the current command
  const [still, setStill] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    const id = setTimeout(() => setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches));
    return () => {
      io.disconnect();
      clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    if (!active || still) return undefined;
    let id;
    if (line >= lines.length) {
      if (loop)
        id = setTimeout(() => {
          setLine(0);
          setChars(0);
        }, 2600);
    } else {
      const row = parse(lines[line]);
      if (row.kind === 'cmd' && chars < row.text.length) {
        id = setTimeout(() => setChars((c) => c + 1), typeSpeed * (0.6 + Math.random() * 0.8));
      } else {
        id = setTimeout(
          () => {
            setLine((l) => l + 1);
            setChars(0);
          },
          row.kind === 'cmd' ? lineDelay * 1.4 : lineDelay,
        );
      }
    }
    return () => clearTimeout(id);
  }, [active, still, line, chars, lines, loop, typeSpeed, lineDelay]);

  const done = still ? rows.length : line;

  return (
    <div
      ref={ref}
      className={\`w-full max-w-[640px] overflow-hidden rounded-[14px] border border-[#ECE8DF]/[0.12] bg-[#1B1B18] text-left text-[#ECE8DF] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)] \${className}\`}
      style={{ '--term-accent': accent }}
    >
      <style>{KEYFRAMES}</style>
      <div className="relative flex h-[38px] items-center border-b border-[#ECE8DF]/[0.08] px-[14px]">
        <span className="flex gap-[7px]" aria-hidden="true">
          <i className="h-[11px] w-[11px] rounded-full bg-[#ECE8DF]/[0.16]" />
          <i className="h-[11px] w-[11px] rounded-full bg-[#ECE8DF]/[0.16]" />
          <i className="h-[11px] w-[11px] rounded-full bg-[#ECE8DF]/[0.16]" />
        </span>
        <span className="absolute left-1/2 -translate-x-1/2 font-mono text-[12px] font-medium leading-none tracking-[0.04em] opacity-50">
          {title}
        </span>
      </div>
      <pre className="sr-only">{lines.join('\\n')}</pre>
      <div className="px-5 pb-[22px] pt-[18px] font-mono text-[13.5px] leading-[1.75]" aria-hidden="true">
        {rows.map((row, i) => {
          const shown = i < done || (i === done && row.kind === 'cmd' && active);
          const text = i === done && row.kind === 'cmd' ? row.text.slice(0, chars) : row.text;
          const caret = !still && active && i === done && row.kind === 'cmd';
          return (
            <div
              key={i}
              className={\`flex min-h-[1.75em] gap-[0.7em] whitespace-pre-wrap break-words \${LINE[row.kind]} \${shown ? '' : 'invisible'}\`}
            >
              {row.kind === 'cmd' && <span className="text-[var(--term-accent)]">{prompt}</span>}
              {row.kind === 'ok' && <span className="text-[var(--term-accent)]">✓</span>}
              <span>{text}</span>
              {caret && (
                <span
                  data-term-caret=""
                  className="-ml-[0.55em] inline-block h-[1.2em] w-[0.6em] self-center bg-current opacity-[0.85]"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
`,Ki=`import { useEffect, useRef } from 'react';

/**
 * TileTrail — a quiet grid that lights up tile by tile under the
 * cursor and fades back behind it, like a trail of mosaic pieces.
 * Fast moves fill every tile on the way, so the trail never breaks.
 * Canvas based, idle when nothing moves. Tailwind CSS (v3 or v4). Zero dependencies.
 */

export default function TileTrail({
  color = 'currentColor',
  cellSize = 32,
  gap = 3,
  duration = 900,
  brush = 1,
  grid = true,
  className = '',
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const opts = useRef({ color, cellSize, gap, duration, brush, grid });
  const redraw = useRef(null);
  opts.current = { color, cellSize, gap, duration, brush, grid };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    const lit = new Map(); // "i,j" -> time lit
    let lastPt = null;

    const draw = () => {
      const { color, cellSize, gap, duration, grid } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      const now = performance.now();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      ctx.strokeStyle = ink;
      if (grid) {
        ctx.globalAlpha = 0.07;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = cellSize; x < w; x += cellSize) {
          ctx.moveTo(Math.round(x) + 0.5, 0);
          ctx.lineTo(Math.round(x) + 0.5, h);
        }
        for (let y = cellSize; y < h; y += cellSize) {
          ctx.moveTo(0, Math.round(y) + 0.5);
          ctx.lineTo(w, Math.round(y) + 0.5);
        }
        ctx.stroke();
      }
      for (const [key, t0] of lit) {
        const age = (now - t0) / duration;
        if (age >= 1) {
          lit.delete(key);
          continue;
        }
        const [i, j] = key.split(',').map(Number);
        const k = 1 - age;
        const inset = gap / 2 + age * cellSize * 0.18; // tiles shrink a little as they fade
        ctx.globalAlpha = k * k * 0.9;
        ctx.fillRect(i * cellSize + inset, j * cellSize + inset, cellSize - inset * 2, cellSize - inset * 2);
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      raf = 0;
      draw();
      if (lit.size) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const light = (x, y) => {
      const { cellSize, brush } = opts.current;
      const ci = Math.floor(x / cellSize);
      const cj = Math.floor(y / cellSize);
      const r = Math.max(0, Math.round(brush) - 1);
      const now = performance.now();
      for (let dj = -r; dj <= r; dj++)
        for (let di = -r; di <= r; di++) {
          if (di * di + dj * dj > r * r + r) continue;
          lit.set(\`\${ci + di},\${cj + dj}\`, now);
        }
    };

    const onMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      // fill in every tile between this event and the last one
      if (lastPt) {
        const steps = Math.ceil(Math.hypot(x - lastPt[0], y - lastPt[1]) / (opts.current.cellSize / 2));
        for (let s = 1; s < steps; s++)
          light(lastPt[0] + ((x - lastPt[0]) * s) / steps, lastPt[1] + ((y - lastPt[1]) * s) / steps);
      }
      light(x, y);
      lastPt = [x, y];
      start();
    };
    const onLeave = () => {
      lastPt = null;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    redraw.current = draw;
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      redraw.current = null;
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // redraw the grid when its look changes while idle
  useEffect(() => {
    const id = requestAnimationFrame(() => redraw.current?.());
    return () => cancelAnimationFrame(id);
  }, [color, cellSize, grid]);

  return (
    <div ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,qi=`import { useRef, useState } from 'react';

/**
 * TiltCard — a 3D card that tilts toward the cursor with a moving
 * glare. Children marked with className="tilt-pop" float above it.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */

const CARD =
  'group relative rounded-[20px] [will-change:transform] [transform-style:preserve-3d] [transform:rotateX(var(--tilt-x))_rotateY(var(--tilt-y))_scale(var(--tilt-scale))] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)] data-[active=true]:[transition:transform_0.12s_ease-out] [&_.tilt-pop]:[transform:translateZ(40px)] motion-reduce:[transform:none]';
const GLARE =
  'pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-overlay [transition:opacity_0.4s] group-data-[active=true]:opacity-100 [background:radial-gradient(circle_at_var(--glare-x,50%)_var(--glare-y,50%),rgba(255,255,255,var(--glare-opacity)),transparent_55%)]';

export default function TiltCard({
  children,
  maxTilt = 12,
  scale = 1.03,
  glare = true,
  glareOpacity = 0.35,
  className = '',
}) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0 → 1
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--tilt-x', \`\${(0.5 - py) * maxTilt * 2}deg\`);
    el.style.setProperty('--tilt-y', \`\${(px - 0.5) * maxTilt * 2}deg\`);
    el.style.setProperty('--glare-x', \`\${px * 100}%\`);
    el.style.setProperty('--glare-y', \`\${py * 100}%\`);
    el.style.setProperty('--tilt-scale', String(scale));
    if (!active) setActive(true);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--tilt-scale', '1');
    setActive(false);
  };

  return (
    <div className={\`inline-block [perspective:900px] \${className}\`}>
      <div
        ref={ref}
        data-active={active}
        className={CARD}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ '--tilt-x': '0deg', '--tilt-y': '0deg', '--tilt-scale': 1, '--glare-opacity': glareOpacity }}
      >
        {children}
        {glare && <span className={GLARE} aria-hidden="true" />}
      </div>
    </div>
  );
}
`,Ji=`import { useEffect, useState } from 'react';

/**
 * Typewriter — types a phrase, holds it, deletes it and types the next,
 * with a blinking caret. Screen readers get the full phrases. Inherits
 * your font and colour. Tailwind CSS (v3 or v4). Zero dependencies.
 */

const KEYFRAMES = \`@keyframes typewriter-blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-typewriter-caret]{animation:none!important}}\`;

const CARETS = {
  bar: 'h-[0.9em] w-[0.08em] translate-y-[0.1em]',
  block: 'h-[0.9em] w-[0.55em] translate-y-[0.1em] opacity-[0.85]',
  underscore: 'h-[0.08em] w-[0.55em]',
};

export default function Typewriter({
  phrases = ['Hello, world.', 'Ship something today.'],
  typeSpeed = 70,
  deleteSpeed = 35,
  pause = 1600,
  loop = true,
  caret = 'bar',
  as: Tag = 'span',
  className = '',
}) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[index % phrases.length] || '';
  const chars = Array.from(phrase);

  useEffect(() => {
    if (!phrases.length) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const last = index % phrases.length === phrases.length - 1;
    let id;
    if (still) {
      // no typing: show whole phrases and swap them
      if (length !== chars.length) id = setTimeout(() => setLength(chars.length), 0);
      else if (loop || !last)
        id = setTimeout(() => {
          setLength(0);
          setIndex((i) => (i + 1) % phrases.length);
        }, pause * 1.5);
    } else if (!deleting && length < chars.length) {
      id = setTimeout(() => setLength((n) => n + 1), typeSpeed * (0.6 + Math.random() * 0.8));
    } else if (!deleting) {
      if (loop || !last) id = setTimeout(() => setDeleting(true), pause);
    } else if (length > 0) {
      id = setTimeout(() => setLength((n) => n - 1), deleteSpeed);
    } else {
      id = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      }, typeSpeed * 3);
    }
    return () => clearTimeout(id);
  }, [length, deleting, index, chars.length, phrases.length, typeSpeed, deleteSpeed, pause, loop]);

  return (
    <Tag className={\`whitespace-pre-wrap \${className}\`}>
      <style>{KEYFRAMES}</style>
      <span className="sr-only">{phrases.join('. ')}</span>
      <span aria-hidden="true">
        {chars.slice(0, length).join('')}
        <span
          data-typewriter-caret=""
          className={\`ml-[0.06em] inline-block bg-current align-baseline \${CARETS[caret]}\`}
          // solid while letters are moving, blinking while it waits
          style={{ animation: length < chars.length || deleting ? 'none' : 'typewriter-blink 1.05s steps(1) infinite' }}
        />
      </span>
    </Tag>
  );
}
`,Yi=`import { useEffect, useRef } from 'react';

/**
 * VelocityMarquee — an endless marquee that speeds up and flips
 * direction with your scroll. Fades at the edges. Tailwind CSS. Zero dependencies.
 */

export default function VelocityMarquee({
  children,
  speed = 60,
  velocityFactor = 4,
  direction = 'left',
  pauseOnHover = true,
  gap = 40,
  className = '',
}) {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const opts = useRef({ speed, velocityFactor, direction, pauseOnHover });
  opts.current = { speed, velocityFactor, direction, pauseOnHover };

  useEffect(() => {
    const track = trackRef.current;
    const wrap = wrapRef.current;
    if (!track || !wrap) return;
    let x = 0;
    let boost = 0;
    let dir = 1;
    let hovered = false;
    let lastY = window.scrollY;
    let last = performance.now();
    let raf = 0;

    const onEnter = () => (hovered = true);
    const onLeave = () => (hovered = false);
    wrap.addEventListener('pointerenter', onEnter);
    wrap.addEventListener('pointerleave', onLeave);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = (now) => {
      const o = opts.current;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      if (dy !== 0) dir = dy > 0 ? 1 : -1;
      boost += ((Math.abs(dy) * o.velocityFactor) / 20 - boost) * 0.08;

      const base = o.direction === 'left' ? 1 : -1;
      const paused = (o.pauseOnHover && hovered) || still;
      const v = paused ? 0 : o.speed * (1 + boost) * base * dir;

      const half = track.scrollWidth / 2; // the content is rendered twice
      x -= v * dt;
      if (half > 0) {
        if (x <= -half) x += half;
        if (x > 0) x -= half;
      }
      track.style.transform = \`translate3d(\${x}px, 0, 0)\`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointerenter', onEnter);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const copy = (key) => (
    <div className="flex flex-none items-center" key={key} aria-hidden={key === 'b'} style={{ gap, paddingRight: gap }}>
      {children}
    </div>
  );

  return (
    <div
      ref={wrapRef}
      className={\`relative w-full overflow-hidden [-webkit-mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] \${className}\`}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {copy('a')}
        {copy('b')}
      </div>
    </div>
  );
}
`,Xi=`import { useEffect, useRef } from 'react';

/**
 * WaveLines — layered contour lines that roll like a slow sea and bend
 * away from the cursor. Canvas based, pauses off screen. Uses the text
 * colour by default, so it fits light and dark themes. Tailwind CSS (v3 or v4). Zero dependencies.
 */

export default function WaveLines({
  color = 'currentColor',
  lines = 22,
  amplitude = 18,
  speed = 1,
  lineWidth = 1,
  radius = 160,
  className = '',
  children,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const opts = useRef({ color, lines, amplitude, speed, lineWidth, radius });
  opts.current = { color, lines, amplitude, speed, lineWidth, radius };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const { color, lines, amplitude, speed, lineWidth, radius } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = ink;
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = 'round';
      const step = 8;
      const time = t * speed;
      for (let i = 0; i < lines; i++) {
        const base = ((i + 0.5) / lines) * h;
        const k = i / Math.max(1, lines - 1);
        // lines near the middle are a little brighter
        ctx.globalAlpha = 0.18 + 0.42 * (1 - Math.abs(k - 0.5) * 2);
        ctx.beginPath();
        for (let x = -step; x <= w + step; x += step) {
          let y =
            base +
            Math.sin(x * 0.006 + time * 0.9 + i * 0.35) * amplitude +
            Math.sin(x * 0.013 - time * 0.6 + i * 0.6) * amplitude * 0.45;
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < radius) {
              const f = (1 - d / radius) ** 2 * mouse.f;
              y += Math.tanh(dy / 24) * f * radius * 0.35; // smooth push up or down, no seam
            }
          }
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      raf = 0;
      if (!visible) return;
      if (!still) t += Math.min(64, now - last) / 1000;
      last = now;
      const target = mouse.on ? 1 : 0;
      mouse.f += (target - mouse.f) * 0.1;
      draw();
      if (!still || Math.abs(mouse.f - target) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,Zi=`import { useEffect, useRef } from 'react';

/**
 * ZoomReveal — a scroll scene. A small window sits between two words;
 * as you scroll, the words slide apart and the window opens up until
 * your content fills the screen. Clipped, not scaled, so text stays
 * sharp. Works with the page or any scrolling box. Tailwind CSS (v3 or v4). Zero dependencies.
 */

export default function ZoomReveal({
  children,
  left = 'Look',
  right = 'closer.',
  length = 2.5,
  startScale = 0.28,
  radius = 24,
  scrollContainer,
  className = '',
}) {
  const STAGE = {
    '--zr-x': '36%',
    '--zr-y': '36%',
    '--zr-r': '24px',
    '--zr-gap': '14%',
    '--zr-shift': '0px',
    '--zr-p': 0,
  };
  const outerRef = useRef(null);
  const stageRef = useRef(null);
  const opts = useRef({ length, startScale, radius });
  const refresh = useRef(null);
  opts.current = { length, startScale, radius };

  useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    if (!outer || !stage) return undefined;
    const box = scrollContainer?.current ?? null;
    const target = box ?? window;
    let raf = 0;

    const update = () => {
      raf = 0;
      const { length, startScale, radius } = opts.current;
      const vh = box ? box.clientHeight : window.innerHeight;
      const H = Math.max(1, vh * length);
      if (Math.abs(outer.offsetHeight - H) > 1) outer.style.height = \`\${H}px\`;
      stage.style.height = \`\${vh}px\`;
      const top = outer.getBoundingClientRect().top - (box ? box.getBoundingClientRect().top : 0);
      const raw = Math.min(1, Math.max(0, -top / Math.max(1, H - vh)));
      const p = raw * raw * (3 - 2 * raw); // ease in and out
      const s = startScale + (1 - startScale) * p;
      const W = stage.clientWidth;
      stage.style.setProperty('--zr-x', \`\${((1 - s) * W) / 2}px\`);
      stage.style.setProperty('--zr-y', \`\${((1 - s) * vh) / 2}px\`);
      stage.style.setProperty('--zr-r', \`\${radius * (1 - p)}px\`);
      stage.style.setProperty('--zr-gap', \`\${(startScale * W) / 2}px\`);
      stage.style.setProperty('--zr-shift', \`\${p * W * 0.35}px\`);
      stage.style.setProperty('--zr-p', p.toFixed(4));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    refresh.current = queue;
    target.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    const ro = new ResizeObserver(queue);
    ro.observe(stage);
    return () => {
      cancelAnimationFrame(raf);
      refresh.current = null;
      target.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      ro.disconnect();
    };
  }, [scrollContainer]);

  // re-measure when the scene's settings change
  useEffect(() => {
    refresh.current?.();
  }, [length, startScale, radius]);

  return (
    <div ref={outerRef} className={\`relative w-full \${className}\`}>
      <div ref={stageRef} className="sticky top-0 h-screen overflow-hidden [container-type:inline-size]" style={STAGE}>
        <div className="pointer-events-none absolute inset-0 flex items-center" aria-hidden="true">
          <span className="absolute whitespace-nowrap text-[clamp(1.5rem,9cqi,6rem)] font-semibold leading-none tracking-[-0.03em] opacity-[calc(1_-_var(--zr-p)*1.4)] right-[calc(50%_+_var(--zr-gap)_+_0.3em)] translate-x-[calc(var(--zr-shift)*-1)]">
            {left}
          </span>
          <span className="absolute whitespace-nowrap text-[clamp(1.5rem,9cqi,6rem)] font-semibold leading-none tracking-[-0.03em] opacity-[calc(1_-_var(--zr-p)*1.4)] left-[calc(50%_+_var(--zr-gap)_+_0.3em)] translate-x-[var(--zr-shift)]">
            {right}
          </span>
        </div>
        <span className="sr-only">{\`\${left} \${right}\`}</span>
        <div className="absolute inset-0 [clip-path:inset(var(--zr-y)_var(--zr-x)_round_var(--zr-r))]">{children}</div>
      </div>
    </div>
  );
}
`,Qi=`import type { CSSProperties, ReactNode } from 'react';
import './Aurora.css';

/**
 * Aurora — soft, slowly drifting colour light for hero sections.
 * Fills its parent. Pure CSS animation. Zero dependencies.
 */
export interface AuroraProps {
  /** Up to three colours. */
  colors?: string[];
  /** 1 = default, 2 = twice as fast. */
  speed?: number;
  /** Blur in px. */
  blur?: number;
  opacity?: number;
  className?: string;
  children?: ReactNode;
}

export default function Aurora({
  colors = ['#FF8A3D', '#FF3D8B', '#7C5CFF'],
  speed = 1,
  blur = 80,
  opacity = 0.65,
  className = '',
  children,
}: AuroraProps) {
  return (
    <div
      className={\`aurora \${className}\`}
      style={{ '--aurora-blur': \`\${blur}px\`, '--aurora-opacity': opacity } as CSSProperties}
    >
      <div className="aurora__layer" aria-hidden="true">
        {colors.slice(0, 3).map((color, i) => (
          <span
            key={i}
            className={\`aurora__blob aurora__blob--\${i + 1}\`}
            style={{
              background: color,
              animationDuration: \`\${(16 + i * 5) / speed}s\`,
            }}
          />
        ))}
      </div>
      {children && <div className="aurora__content">{children}</div>}
    </div>
  );
}
`,$i=`import type { CSSProperties, ReactNode } from 'react';
import './BorderBeam.css';

/**
 * BorderBeam — a card whose border carries a travelling beam of light.
 * Pure CSS, works in every modern browser. Zero dependencies.
 */
export interface BorderBeamProps {
  children?: ReactNode;
  /** One or two colours for the beam. */
  colors?: string[];
  /** Seconds per lap. */
  duration?: number;
  /** Border width in px. */
  borderWidth?: number;
  /** Corner radius in px. */
  radius?: number;
  className?: string;
}

export default function BorderBeam({
  children,
  colors = ['#FF8A3D', '#FF3D8B'],
  duration = 4,
  borderWidth = 1.5,
  radius = 20,
  className = '',
}: BorderBeamProps) {
  return (
    <div
      className={\`border-beam \${className}\`}
      style={
        {
          '--bb-c1': colors[0],
          '--bb-c2': colors[1] || colors[0],
          '--bb-duration': \`\${duration}s\`,
          '--bb-width': \`\${borderWidth}px\`,
          '--bb-radius': \`\${radius}px\`,
        } as CSSProperties
      }
    >
      <span className="border-beam__spin" aria-hidden="true" />
      <div className="border-beam__content">{children}</div>
    </div>
  );
}
`,ea=`import { Children, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import './CardStack.css';

/**
 * CardStack — a deck of cards. Drag the top card away (or click it, or
 * press Enter / arrow keys) and it flies off, then tucks in at the back.
 * Your children are the cards. Zero dependencies.
 */
export interface CardStackProps {
  children?: ReactNode;
  /** Px each card sits below the one in front. */
  offset?: number;
  /** How much smaller each card behind gets. */
  scaleStep?: number;
  /** Degrees the cards behind fan out. */
  rotate?: number;
  /** Cards shown behind each other. */
  visible?: number;
  /** Px of drag that throws a card. */
  threshold?: number;
  className?: string;
}

export default function CardStack({
  children,
  offset = 14,
  scaleStep = 0.06,
  rotate = 2,
  visible = 3,
  threshold = 90,
  className = '',
}: CardStackProps) {
  const cards = Children.toArray(children);
  const n = cards.length;
  const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i));
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [leaving, setLeaving] = useState<{ i: number; x: number; y: number } | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // a different number of cards starts the deck over
  if (order.length !== n) setOrder(Array.from({ length: n }, (_, i) => i));
  useEffect(() => () => clearTimeout(timer.current), []);

  const top = order[0];

  const fling = (dx: number, dy: number) => {
    if (leaving || n < 2) return;
    const len = Math.hypot(dx, dy) || 1;
    setDrag(null);
    setLeaving({ i: top, x: (dx / len) * 520, y: (dy / len) * 520 });
    timer.current = setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setLeaving(null);
    }, 320);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (leaving) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    setDrag({ x: 0, y: 0 });
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    const moved = Math.hypot(dx, dy);
    if (moved > threshold) fling(dx, dy);
    else if (moved < 5) fling(1, -0.15); // a tap sends it away too
    else setDrag(null);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
      e.preventDefault();
      fling(1, -0.15);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      fling(-1, -0.15);
    }
  };

  return (
    <div
      className={\`card-stack \${className}\`}
      style={{ paddingBottom: \`\${(Math.min(visible, n) - 1) * offset}px\` }}
      role="group"
      aria-roledescription="card stack"
    >
      {cards.map((card, i) => {
        const depth = (order.indexOf(i) + n) % n;
        const d = Math.min(depth, visible - 1);
        let transform = \`translate3d(0, \${d * offset}px, 0) scale(\${1 - d * scaleStep}) rotate(\${d ? (d % 2 ? rotate : -rotate) * d : 0}deg)\`;
        let opacity = depth < visible ? 1 : 0;
        let moving = false;
        if (leaving && leaving.i === i) {
          transform = \`translate3d(\${leaving.x}px, \${leaving.y}px, 0) rotate(\${leaving.x * 0.04}deg)\`;
          opacity = 0;
        } else if (i === top && drag) {
          transform = \`translate3d(\${drag.x}px, \${drag.y}px, 0) rotate(\${drag.x * 0.05}deg)\`;
          moving = true;
        }
        const isTop = i === top;
        return (
          <div
            key={i}
            className="card-stack__card"
            style={{ transform, opacity, zIndex: leaving?.i === i ? n + 1 : n - depth }}
            data-moving={moving ? '' : undefined}
            data-top={isTop ? '' : undefined}
            aria-hidden={!isTop}
            tabIndex={isTop ? 0 : -1}
            onPointerDown={isTop ? onPointerDown : undefined}
            onPointerMove={isTop ? onPointerMove : undefined}
            onPointerUp={isTop ? onPointerUp : undefined}
            onPointerCancel={isTop ? onPointerUp : undefined}
            onKeyDown={isTop ? onKeyDown : undefined}
          >
            {card}
          </div>
        );
      })}
    </div>
  );
}
`,ta=`import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import './ClickSpark.css';

/**
 * ClickSpark — bursts of sparks wherever you click inside it.
 * Canvas based, only animates while sparks are alive. Zero dependencies.
 */
export interface ClickSparkProps {
  children?: ReactNode;
  sparkColor?: string;
  /** Length of each spark line in px. */
  sparkSize?: number;
  /** How far sparks travel in px. */
  sparkRadius?: number;
  sparkCount?: number;
  /** Duration in ms. */
  duration?: number;
  className?: string;
}

interface Spark {
  x: number;
  y: number;
  start: number;
  angle: number;
}

export default function ClickSpark({
  children,
  sparkColor = '#FF8A3D',
  sparkSize = 12,
  sparkRadius = 22,
  sparkCount = 8,
  duration = 450,
  className = '',
}: ClickSparkProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparks = useRef<Spark[]>([]);
  const frame = useRef(0);
  const opts = useRef({ sparkColor, sparkSize, sparkRadius, duration });
  opts.current = { sparkColor, sparkSize, sparkRadius, duration };

  // keep the canvas the same size as the wrapper (sharp on retina)
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = \`\${width}px\`;
      canvas.style.height = \`\${height}px\`;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const draw = (now: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const { sparkColor, sparkSize, sparkRadius, duration } = opts.current;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.strokeStyle = sparkColor;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    sparks.current = sparks.current.filter((s) => {
      const t = (now - s.start) / duration;
      if (t >= 1) return false;
      const eased = t * (2 - t); // ease-out
      const dist = eased * sparkRadius;
      const len = sparkSize * (1 - eased);
      const cos = Math.cos(s.angle);
      const sin = Math.sin(s.angle);
      ctx.globalAlpha = 1 - t * 0.6;
      ctx.beginPath();
      ctx.moveTo(s.x + dist * cos, s.y + dist * sin);
      ctx.lineTo(s.x + (dist + len) * cos, s.y + (dist + len) * sin);
      ctx.stroke();
      return true;
    });
    ctx.globalAlpha = 1;

    frame.current = sparks.current.length ? requestAnimationFrame(draw) : 0;
  };

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const start = performance.now();
    for (let i = 0; i < sparkCount; i++) {
      sparks.current.push({ x, y, start, angle: (2 * Math.PI * i) / sparkCount });
    }
    if (!frame.current) frame.current = requestAnimationFrame(draw);
  };

  return (
    <div ref={wrapRef} onClick={handleClick} className={\`click-spark \${className}\`}>
      <canvas ref={canvasRef} className="click-spark__canvas" aria-hidden="true" />
      {children}
    </div>
  );
}
`,na=`import { useEffect, useRef, type ReactNode } from 'react';
import './ContourMap.css';

// marching squares: which cell edges (0 top, 1 right, 2 bottom, 3 left) each case joins
const CASES: [number, number][][] = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[3, 0], [2, 1]], [[0, 2]], [[3, 0]], [[3, 0]], [[0, 2]], [[0, 1], [3, 2]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], []];

/**
 * ContourMap — a topographic map that slowly shifts, drawn as contour
 * lines like a hiking map, with a bolder index line every few levels.
 * The cursor raises a hill under it. Canvas based, pauses off screen.
 * Uses the text colour by default. Zero dependencies.
 */
export interface ContourMapProps {
  /** Line colour. 'currentColor' follows your text colour. */
  color?: string;
  /** Number of contour lines. */
  levels?: number;
  /** Px per sample. Lower is smoother and heavier. */
  detail?: number;
  speed?: number;
  lineWidth?: number;
  /** Size of the cursor hill in px, 0 = off. */
  radius?: number;
  /** Every Nth line is drawn bolder, 0 = off. */
  indexEvery?: number;
  className?: string;
  children?: ReactNode;
}

export default function ContourMap({
  color = 'currentColor',
  levels = 14,
  detail = 12,
  speed = 1,
  lineWidth = 1,
  radius = 180,
  indexEvery = 5,
  className = '',
  children,
}: ContourMapProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, levels, detail, speed, lineWidth, radius, indexEvery });
  opts.current = { color, levels, detail, speed, lineWidth, radius, indexEvery };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();
    let field = new Float32Array(0);

    const draw = () => {
      const { color, levels, detail, speed, lineWidth, radius, indexEvery } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      const cell = Math.max(4, detail);
      const cols = Math.ceil(w / cell) + 1;
      const rows = Math.ceil(h / cell) + 1;
      if (field.length < cols * rows) field = new Float32Array(cols * rows);
      const s = t * speed;
      const sig = (radius / 2) ** 2 * 2;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * cell;
          const y = j * cell;
          let v =
            0.5 +
            0.2 * Math.sin(x * 0.0058 + s * 0.13) * Math.cos(y * 0.0069 - s * 0.1) +
            0.15 * Math.sin((x * 0.6 - y) * 0.0047 + s * 0.08) +
            0.11 * Math.cos(Math.hypot(x - w * 0.3, y - h * 0.62) * 0.0085 - s * 0.16);
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            v += 0.3 * mouse.f * Math.exp(-(dx * dx + dy * dy) / sig);
          }
          field[j * cols + i] = v;
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = ink;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      const n = Math.max(2, Math.round(levels));
      for (let l = 1; l < n; l++) {
        const th = 0.12 + (l / n) * 0.82;
        const bold = indexEvery > 0 && l % indexEvery === 0;
        ctx.globalAlpha = bold ? 0.85 : 0.38;
        ctx.lineWidth = bold ? lineWidth * 1.9 : lineWidth;
        ctx.beginPath();
        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const a = field[j * cols + i];
            const b = field[j * cols + i + 1];
            const c = field[(j + 1) * cols + i + 1];
            const d = field[(j + 1) * cols + i];
            const k = (a > th ? 8 : 0) | (b > th ? 4 : 0) | (c > th ? 2 : 0) | (d > th ? 1 : 0);
            if (k === 0 || k === 15) continue;
            const x0 = i * cell;
            const y0 = j * cell;
            const edge = (e: number) => {
              if (e === 0) return [x0 + ((th - a) / (b - a)) * cell, y0];
              if (e === 1) return [x0 + cell, y0 + ((th - b) / (c - b)) * cell];
              if (e === 2) return [x0 + ((th - d) / (c - d)) * cell, y0 + cell];
              return [x0, y0 + ((th - a) / (d - a)) * cell];
            };
            for (const [e1, e2] of CASES[k]) {
              const p = edge(e1);
              const q = edge(e2);
              ctx.moveTo(p[0], p[1]);
              ctx.lineTo(q[0], q[1]);
            }
          }
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (!still) t += Math.min(64, now - last) / 1000;
      last = now;
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.08;
      draw();
      if (!still || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`contour-map \${className}\`}>
      <canvas ref={canvasRef} className="contour-map__canvas" aria-hidden="true" />
      {children && <div className="contour-map__content">{children}</div>}
    </div>
  );
}
`,ra=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import './Dock.css';

/**
 * Dock — a macOS-style dock: icons swell smoothly as the cursor passes
 * over them, with labels on hover. Zero dependencies.
 */
export interface DockItem {
  icon: ReactNode;
  label?: string;
  href?: string;
  onClick?: () => void;
}

export interface DockProps {
  items?: DockItem[];
  /** Icon size at rest, in px. */
  baseSize?: number;
  /** Icon size at the cursor, in px. */
  magnification?: number;
  /** Px of influence around the cursor. */
  distance?: number;
  className?: string;
}

export default function Dock({
  items = [],
  baseSize = 48,
  magnification = 78,
  distance = 140,
  className = '',
}: DockProps) {
  const refs = useRef<(HTMLElement | null)[]>([]);

  const size = (d: number) => {
    if (d > distance) return baseSize;
    const t = Math.cos((d / distance) * (Math.PI / 2)); // 1 at cursor → 0 at edge
    return baseSize + (magnification - baseSize) * t;
  };

  const onMove = (e: PointerEvent<HTMLElement>) => {
    refs.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const s = size(Math.abs(e.clientX - (r.left + r.width / 2)));
      el.style.width = el.style.height = \`\${s}px\`;
    });
  };

  const onLeave = () => {
    refs.current.forEach((el) => {
      if (el) el.style.width = el.style.height = \`\${baseSize}px\`;
    });
  };

  return (
    <nav
      className={\`dock \${className}\`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ '--dock-base': \`\${baseSize}px\` } as CSSProperties}
    >
      {items.map((item, i) => {
        const content = (
          <>
            <span className="dock__icon">{item.icon}</span>
            {item.label && <span className="dock__label">{item.label}</span>}
          </>
        );
        const setRef = (el: HTMLElement | null) => {
          refs.current[i] = el;
        };
        return item.href ? (
          <a key={item.label || i} ref={setRef} className="dock__item" href={item.href} onClick={item.onClick} aria-label={item.label}>
            {content}
          </a>
        ) : (
          <button key={item.label || i} ref={setRef} type="button" className="dock__item" onClick={item.onClick} aria-label={item.label}>
            {content}
          </button>
        );
      })}
    </nav>
  );
}
`,ia=`import { useEffect, useRef, type ReactNode } from 'react';
import './DotMatrix.css';

/**
 * DotMatrix — a halftone grid of dots. A slow wave breathes through it
 * and the dots swell and part around the cursor. Canvas based, pauses
 * off screen. Uses the text colour by default, so it fits light and dark
 * themes. Zero dependencies.
 */
export interface DotMatrixProps {
  /** Dot colour. 'currentColor' follows your text colour. */
  color?: string;
  /** Px between dots. */
  gap?: number;
  /** Resting dot radius in px. */
  dotSize?: number;
  /** Cursor reach in px, 0 = off. */
  radius?: number;
  wave?: boolean;
  speed?: number;
  className?: string;
  children?: ReactNode;
}

export default function DotMatrix({
  color = 'currentColor',
  gap = 22,
  dotSize = 1.4,
  radius = 150,
  wave = true,
  speed = 1,
  className = '',
  children,
}: DotMatrixProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, gap, dotSize, radius, wave, speed });
  opts.current = { color, gap, dotSize, radius, wave, speed };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const { color, gap, dotSize, radius, wave, speed } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      const cols = Math.ceil(w / gap) + 1;
      const rows = Math.ceil(h / gap) + 1;
      const ox = (w - (cols - 1) * gap) / 2;
      const oy = (h - (rows - 1) * gap) / 2;
      const cx = w / 2;
      const cy = h / 2;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          let x = ox + i * gap;
          let y = oy + j * gap;
          let a = 0.22;
          let r = dotSize;
          if (wave && !still) {
            const d = Math.hypot(x - cx, y - cy);
            const s = (Math.sin(d * 0.018 - t * 1.6 * speed) + 1) / 2;
            a += s * 0.28;
            r += s * dotSize * 0.35;
          }
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < radius) {
              const f = (1 - d / radius) ** 2 * mouse.f;
              a += f * 0.75;
              r += f * dotSize * 1.8;
              if (d > 0) {
                x += (dx / d) * f * 7;
                y += (dy / d) * f * 7;
              }
            }
          }
          ctx.globalAlpha = Math.min(1, a);
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (!still) t += Math.min(64, now - last) / 1000;
      last = now;
      // ease the cursor influence in and out
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.12;
      draw();
      if (!still || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`dot-matrix \${className}\`}>
      <canvas ref={canvasRef} className="dot-matrix__canvas" aria-hidden="true" />
      {children && <div className="dot-matrix__content">{children}</div>}
    </div>
  );
}
`,aa=`import { useEffect, useRef, type ElementType } from 'react';
import './ElasticLetters.css';

/**
 * ElasticLetters — every letter hangs on its own spring. The cursor
 * pushes letters out of the way and they wobble back into place.
 * Inherits your font, size and colour. Respects reduced motion.
 * Zero dependencies.
 */
export interface ElasticLettersProps {
  text?: string;
  /** Element to render, like 'h1' or 'p'. */
  as?: ElementType;
  /** Cursor reach in px. */
  radius?: number;
  /** How far letters get pushed, in px. */
  strength?: number;
  /** Spring pull, 0–1. */
  stiffness?: number;
  /** 0–1. Lower wobbles longer. */
  damping?: number;
  className?: string;
}

export default function ElasticLetters({
  text = 'Push the letters around',
  as: Tag = 'h2',
  radius = 110,
  strength = 36,
  stiffness = 0.12,
  damping = 0.8,
  className = '',
}: ElasticLettersProps) {
  const wrapRef = useRef<HTMLElement>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const opts = useRef({ radius, strength, stiffness, damping });
  opts.current = { radius, strength, stiffness, damping };

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const els = letters.current.filter((el): el is HTMLSpanElement => el !== null);
    const s = els.map(() => ({ cx: 0, cy: 0, x: 0, y: 0, vx: 0, vy: 0 }));
    const mouse = { x: -9999, y: -9999, on: false };
    let raf = 0;

    // rest centres, from layout offsets (these ignore transforms)
    const measure = () => {
      els.forEach((el, i) => {
        let x = el.offsetWidth / 2;
        let y = el.offsetHeight / 2;
        let n: HTMLElement | null = el;
        while (n && n !== wrap) {
          x += n.offsetLeft;
          y += n.offsetTop;
          n = n.offsetParent as HTMLElement | null;
        }
        s[i].cx = x;
        s[i].cy = y;
      });
    };

    const tick = () => {
      raf = 0;
      const { radius, strength, stiffness, damping } = opts.current;
      let moving = false;
      els.forEach((el, i) => {
        const p = s[i];
        let tx = 0;
        let ty = 0;
        if (mouse.on) {
          const dx = p.cx - mouse.x;
          const dy = p.cy - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < radius) {
            const f = (1 - d / radius) ** 2 * strength;
            tx = (dx / d) * f;
            ty = (dy / d) * f;
          }
        }
        p.vx = (p.vx + (tx - p.x) * stiffness) * damping;
        p.vy = (p.vy + (ty - p.y) * stiffness) * damping;
        p.x += p.vx;
        p.y += p.vy;
        if (Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(tx - p.x) + Math.abs(ty - p.y) > 0.02) moving = true;
        const rot = Math.max(-18, Math.min(18, p.vx * 1.6));
        el.style.transform = \`translate(\${p.x.toFixed(2)}px, \${p.y.toFixed(2)}px) rotate(\${rot.toFixed(2)}deg)\`;
      });
      if (moving || mouse.on) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      const reach = opts.current.radius;
      const inside = e.clientX > r.left - reach && e.clientX < r.right + reach && e.clientY > r.top - reach && e.clientY < r.bottom + reach;
      if (!inside && !mouse.on) return;
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = inside;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      els.forEach((el) => {
        el.style.transform = '';
      });
    };
  }, [text]);

  let k = 0;
  letters.current = [];
  const words = text.split(' ');

  return (
    <Tag ref={wrapRef} className={\`elastic-letters \${className}\`} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden="true">
          <span className="elastic-letters__word">
            {Array.from(word).map((ch) => {
              const i = k++;
              return (
                <span key={i} ref={(el) => {
                    letters.current[i] = el;
                  }} className="elastic-letters__char">
                  {ch}
                </span>
              );
            })}
          </span>
          {wi < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}
`,oa=`import { useState, type CSSProperties, type ReactNode } from 'react';
import './ExpandingPanels.css';

/**
 * ExpandingPanels — a row of panels where the active one opens wide and
 * the others fold into slim spines with vertical titles. Opens on hover,
 * focus or click. Stacks vertically on small screens. Zero dependencies.
 */
export interface PanelItem {
  title: string;
  subtitle?: string;
  content?: ReactNode;
  /** Flat background colour. */
  color?: string;
  textColor?: string;
  /** Background image URL (gets a flat shade for readable text). */
  image?: string;
}

export interface ExpandingPanelsProps {
  items?: PanelItem[];
  defaultIndex?: number;
  trigger?: 'hover' | 'click';
  /** Height in px. */
  height?: number;
  /** Gap in px. */
  gap?: number;
  /** Ms to open. */
  duration?: number;
  className?: string;
}

export default function ExpandingPanels({
  items = [],
  defaultIndex = 0,
  trigger = 'hover',
  height = 380,
  gap = 8,
  duration = 700,
  className = '',
}: ExpandingPanelsProps) {
  const [active, setActive] = useState(defaultIndex);

  return (
    <div
      className={\`expanding-panels \${className}\`}
      style={{ '--ep-height': \`\${height}px\`, '--ep-gap': \`\${gap}px\`, '--ep-duration': \`\${duration}ms\` } as CSSProperties}
    >
      {items.map((item, i) => {
        const open = i === active;
        return (
          <div
            key={i}
            className="expanding-panels__panel"
            data-open={open ? '' : undefined}
            role="button"
            tabIndex={0}
            aria-expanded={open}
            onMouseEnter={trigger === 'hover' ? () => setActive(i) : undefined}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(i);
              }
            }}
            style={{
              background: item.image ? \`center / cover no-repeat url(\${item.image})\` : item.color || '#1B1B18',
              color: item.textColor || '#ECE8DF',
            }}
          >
            {item.image && <span className="expanding-panels__shade" aria-hidden="true" />}
            <span className="expanding-panels__index">{String(i + 1).padStart(2, '0')}</span>
            <span className="expanding-panels__spine" aria-hidden={open}>
              {item.title}
            </span>
            <div className="expanding-panels__body" aria-hidden={!open}>
              <h3 className="expanding-panels__title">{item.title}</h3>
              {item.subtitle && <p className="expanding-panels__subtitle">{item.subtitle}</p>}
              {item.content && <div className="expanding-panels__content">{item.content}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
`,sa=`import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import './FollowCursor.css';

/**
 * FollowCursor — a custom cursor for one area of your page: a dot that
 * sticks to the pointer and a ring that trails behind it. The ring grows
 * over links and buttons, and shows a label over anything with a
 * data-cursor="View" attribute. Mouse only; touch keeps the normal
 * behaviour. Zero dependencies.
 */
export interface FollowCursorProps {
  children?: ReactNode;
  color?: string;
  /** Text inside the ring when it shows a label. */
  labelColor?: string;
  /** Ring diameter in px. */
  size?: number;
  /** Dot diameter in px. */
  dotSize?: number;
  /** 0–1, lower trails further behind. */
  smoothing?: number;
  hoverScale?: number;
  /** mix-blend-mode: difference, inverts what's under it. */
  blend?: boolean;
  hideCursor?: boolean;
  className?: string;
}

const TARGETS = '[data-cursor], a, button, [role="button"], input, textarea, select, label';

export default function FollowCursor({
  children,
  color = '#ECE8DF',
  labelColor = '#121210',
  size = 34,
  dotSize = 6,
  smoothing = 0.18,
  hoverScale = 1.8,
  blend = false,
  hideCursor = true,
  className = '',
}: FollowCursorProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const opts = useRef({ smoothing, hoverScale });
  opts.current = { smoothing, hoverScale };

  useEffect(() => {
    const wrap = wrapRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!wrap || !ring || !dot || !label) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0, s: 1 };
    let scale = 1;
    let raf = 0;

    const render = () => {
      ring.style.transform = \`translate3d(\${pos.x}px, \${pos.y}px, 0) translate(-50%, -50%) scale(\${pos.s})\`;
      dot.style.transform = \`translate3d(\${target.x}px, \${target.y}px, 0) translate(-50%, -50%)\`;
    };
    const tick = () => {
      const k = still ? 1 : opts.current.smoothing;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      pos.s += (scale - pos.s) * (still ? 1 : 0.2);
      render();
      const done = Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1 && Math.abs(scale - pos.s) < 0.005;
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = wrap.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      if (!wrap.hasAttribute('data-active')) {
        // first move: jump straight to the pointer instead of flying in from a corner
        pos.x = target.x;
        pos.y = target.y;
        wrap.setAttribute('data-active', '');
      }
      const found = e.target instanceof Element ? e.target.closest(TARGETS) : null;
      const hit = found && wrap.contains(found) ? found : null;
      const text = hit ? hit.getAttribute('data-cursor') : null;
      label.textContent = text || '';
      wrap.toggleAttribute('data-hover', Boolean(hit));
      wrap.toggleAttribute('data-label', Boolean(text));
      scale = hit ? (text ? opts.current.hoverScale * 1.6 : opts.current.hoverScale) : 1;
      kick();
    };
    const onLeave = () => wrap.removeAttribute('data-active');
    const onDown = () => {
      scale *= 0.8;
      kick();
    };
    const onUp = () => {
      scale /= 0.8;
      kick();
    };

    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('pointerdown', onDown);
    wrap.addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('pointerdown', onDown);
      wrap.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={\`follow-cursor \${className}\`}
      data-blend={blend ? '' : undefined}
      data-hide={hideCursor ? '' : undefined}
      style={{ '--fc-color': color, '--fc-label': labelColor, '--fc-size': \`\${size}px\`, '--fc-dot': \`\${dotSize}px\` } as CSSProperties}
    >
      {children}
      <div ref={ringRef} className="follow-cursor__ring" aria-hidden="true">
        <span ref={labelRef} className="follow-cursor__label" />
      </div>
      <div ref={dotRef} className="follow-cursor__dot" aria-hidden="true" />
    </div>
  );
}
`,ca=`import { useEffect, useRef, type ReactNode } from 'react';
import './GlyphField.css';

/**
 * GlyphField — a living field of ASCII glyphs. Slow interference waves
 * set how dense each character is, the cursor brightens the field around
 * it and a click sends a ripple through it. Canvas based, pauses off
 * screen. Uses the text colour by default. Zero dependencies.
 */
export interface GlyphFieldProps {
  /** Glyph colour. 'currentColor' follows your text colour. */
  color?: string;
  /** Characters from light to dense. */
  chars?: string;
  /** Px per glyph. */
  cellSize?: number;
  speed?: number;
  /** Cursor reach in px, 0 = off. */
  radius?: number;
  /** Click to send a ripple. */
  ripple?: boolean;
  className?: string;
  children?: ReactNode;
}

export default function GlyphField({
  color = 'currentColor',
  chars = ' .:-=+*#%@',
  cellSize = 14,
  speed = 1,
  radius = 140,
  ripple = true,
  className = '',
  children,
}: GlyphFieldProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, chars, cellSize, speed, radius, ripple });
  opts.current = { color, chars, cellSize, speed, radius, ripple };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    const waves: { x: number; y: number; t: number }[] = []; // click ripples
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const { color, chars, cellSize, speed, radius } = opts.current;
      const set = chars.length ? chars : ' .';
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      const cell = Math.max(6, cellSize);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      ctx.font = \`\${Math.round(cell * 0.92)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace\`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      const ox = (w - cols * cell) / 2 + cell / 2;
      const oy = (h - rows * cell) / 2 + cell / 2;
      const s = t * speed;
      for (let i = waves.length - 1; i >= 0; i--) if (t - waves[i].t > 2.2) waves.splice(i, 1);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = ox + i * cell;
          const y = oy + j * cell;
          // three slow waves crossing each other
          let v =
            0.5 +
            0.22 * Math.sin(x * 0.011 + s * 0.6) * Math.cos(y * 0.013 - s * 0.45) +
            0.18 * Math.sin((x + y) * 0.006 - s * 0.8) +
            0.1 * Math.sin(Math.hypot(x - w * 0.7, y - h * 0.3) * 0.02 - s * 1.2);
          v = v * 0.75 - 0.08;
          if (radius > 0 && mouse.f > 0.001) {
            const d = Math.hypot(x - mouse.x, y - mouse.y);
            if (d < radius) v += (1 - d / radius) ** 2 * 0.85 * mouse.f;
          }
          for (const r of waves) {
            const age = t - r.t;
            const ring = age * 420;
            const d = Math.hypot(x - r.x, y - r.y) - ring;
            v += Math.exp(-(d * d) / 700) * (1 - age / 2.2) * 0.9;
          }
          if (v <= 0.02) continue;
          const k = Math.min(set.length - 1, Math.floor(Math.min(1, v) * set.length));
          const ch = set[k];
          if (ch === ' ') continue;
          ctx.globalAlpha = Math.min(1, 0.2 + v * 0.8);
          ctx.fillText(ch, x, y);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      if (!still) t += dt;
      else if (waves.length) t += dt; // ripples are user driven, so they still play
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.12;
      draw();
      if (!still || waves.length || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const local = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const onMove = (e: PointerEvent) => {
      [mouse.x, mouse.y] = local(e);
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    const onDown = (e: PointerEvent) => {
      if (!opts.current.ripple) return;
      const [x, y] = local(e);
      waves.push({ x, y, t });
      if (waves.length > 6) waves.shift();
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('pointerdown', onDown);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`glyph-field \${className}\`}>
      <canvas ref={canvasRef} className="glyph-field__canvas" aria-hidden="true" />
      {children && <div className="glyph-field__content">{children}</div>}
    </div>
  );
}
`,la=`import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import './GridBeams.css';

/**
 * GridBeams — a fine grid with beams of light racing along its lines.
 * Beams snap to the grid and stay inside it. Pure CSS animation.
 * Zero dependencies.
 */
export interface GridBeamsProps {
  /** Grid cell size in px. */
  cellSize?: number;
  beamCount?: number;
  color?: string;
  lineColor?: string;
  speed?: number;
  className?: string;
  children?: ReactNode;
}

interface Beam {
  axis: 'x' | 'y';
  line: number;
  delay: number;
  duration: number;
  reverse: boolean;
}

export default function GridBeams({
  cellSize = 48,
  beamCount = 8,
  color = '#FF8A3D',
  lineColor = 'rgba(255, 255, 255, 0.06)',
  speed = 1,
  className = '',
  children,
}: GridBeamsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ cols: 0, rows: 0 });

  // count how many grid lines fit, so every beam lands on a visible line
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setSize({ cols: Math.floor(r.width / cellSize), rows: Math.floor(r.height / cellSize) });
      el.style.setProperty('--gb-w', \`\${r.width + 160}px\`);
      el.style.setProperty('--gb-h', \`\${r.height + 160}px\`);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, [cellSize]);

  const beams = useMemo<Beam[]>(() => {
    if (!size.cols || !size.rows) return [];
    return Array.from({ length: beamCount }, (_, i) => {
      const axis = i % 2 ? 'y' : 'x';
      const max = axis === 'x' ? size.rows : size.cols;
      return {
        axis,
        line: 1 + Math.floor(Math.random() * Math.max(1, max - 1)),
        delay: Math.random() * 4,
        duration: 2.5 + Math.random() * 3,
        reverse: Math.random() > 0.5,
      };
    });
  }, [beamCount, size.cols, size.rows]);

  return (
    <div
      ref={ref}
      className={\`grid-beams \${className}\`}
      style={{ '--gb-cell': \`\${cellSize}px\`, '--gb-color': color, '--gb-line': lineColor } as CSSProperties}
    >
      <div className="grid-beams__grid" aria-hidden="true">
        {beams.map((b, i) => (
          <span
            key={i}
            className={\`grid-beams__beam grid-beams__beam--\${b.axis} \${b.reverse ? 'is-reverse' : ''}\`}
            style={{
              [b.axis === 'x' ? 'top' : 'left']: \`\${b.line * cellSize}px\`,
              animationDelay: \`\${b.delay / speed}s\`,
              animationDuration: \`\${b.duration / speed}s\`,
            }}
          />
        ))}
      </div>
      {children && <div className="grid-beams__content">{children}</div>}
    </div>
  );
}
`,ua=`import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import './LiquidGradient.css';

/**
 * LiquidGradient — a flowing, film-grain gradient rendered on the GPU
 * with a tiny WebGL shader. Reacts softly to the cursor. Zero dependencies.
 */
const VERT = \`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}\`;
const FRAG = \`precision highp float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uGrain;
uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform vec3 uBg;
void main(){
  vec2 p=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y);
  p+=(uMouse-.5)*.25;
  float t=uTime;
  for(int i=1;i<6;i++){
    float f=float(i);
    p.x+=.35/f*sin(f*2.2*p.y+t+.4*f);
    p.y+=.35/f*cos(f*1.8*p.x+t*.8+.6*f);
  }
  float a=.5+.5*sin(p.x*1.6+t*.7);
  float b=.5+.5*cos(p.y*1.4-t*.9);
  vec3 col=mix(uBg,uC1,smoothstep(.15,.95,a));
  col=mix(col,uC2,smoothstep(.35,1.,b)*.85);
  col=mix(col,uC3,smoothstep(.55,1.,a*b)*.9);
  float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  col+=(g-.5)*uGrain;
  gl_FragColor=vec4(col,1.);
}\`;

type RGB = [number, number, number];

const hexToRgb = (hex: string): RGB => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

export interface LiquidGradientProps {
  /** Three hex colours. */
  colors?: string[];
  /** Hex colour behind the gradient. */
  background?: string;
  speed?: number;
  /** 0 = clean, 0.15 = heavy film grain. */
  grain?: number;
  interactive?: boolean;
  className?: string;
  children?: ReactNode;
}

export default function LiquidGradient({
  colors = ['#FF8A3D', '#FF3D8B', '#7C5CFF'],
  background = '#0C1014',
  speed = 1,
  grain = 0.08,
  interactive = true,
  className = '',
  children,
}: LiquidGradientProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ colors, background, speed, grain, interactive });
  opts.current = { colors, background, speed, grain, interactive };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return; // very old browser: the CSS fallback background stays visible

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(prog, name);
    const U = {
      res: u('uRes'), time: u('uTime'), mouse: u('uMouse'), grain: u('uGrain'),
      c1: u('uC1'), c2: u('uC2'), c3: u('uC3'), bg: u('uBg'),
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener('pointermove', onMove);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let t = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const o = opts.current;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible) {
        t += dt * 0.35 * o.speed;
        if (o.interactive) {
          mouse.x += (mouse.tx - mouse.x) * 0.04;
          mouse.y += (mouse.ty - mouse.y) * 0.04;
        }
        const [c1, c2, c3] = o.colors.map(hexToRgb);
        gl.uniform2f(U.res, canvas.width, canvas.height);
        gl.uniform1f(U.time, t);
        gl.uniform2f(U.mouse, o.interactive ? mouse.x : 0.5, o.interactive ? mouse.y : 0.5);
        gl.uniform1f(U.grain, o.grain);
        gl.uniform3fv(U.c1, c1);
        gl.uniform3fv(U.c2, c2 || c1);
        gl.uniform3fv(U.c3, c3 || c1);
        gl.uniform3fv(U.bg, hexToRgb(o.background));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (!still) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={\`liquid-gradient \${className}\`}
      style={{ '--lg-fallback': \`linear-gradient(135deg, \${colors.join(', ')})\` } as CSSProperties}
    >
      <canvas ref={canvasRef} className="liquid-gradient__canvas" aria-hidden="true" />
      {children && <div className="liquid-gradient__content">{children}</div>}
    </div>
  );
}
`,N=`import { useEffect, useRef, type ReactNode } from 'react';
import './Magnet.css';

/**
 * Magnet — pulls its children toward the cursor when the cursor
 * comes near, then springs back. Zero dependencies.
 */
export interface MagnetProps {
  children?: ReactNode;
  /** 0 = no pull, 1 = follows the cursor. */
  strength?: number;
  /** Px around the element that activates the pull. */
  padding?: number;
  disabled?: boolean;
  className?: string;
}

export default function Magnet({
  children,
  strength = 0.35,
  padding = 80,
  disabled = false,
  className = '',
}: MagnetProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;

    const reset = () => {
      inner.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';
      inner.style.transform = 'translate3d(0, 0, 0)';
    };

    if (disabled) {
      reset();
      return;
    }

    let active = false;
    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const inside = Math.abs(dx) < rect.width / 2 + padding && Math.abs(dy) < rect.height / 2 + padding;

      if (inside) {
        active = true;
        inner.style.transition = 'transform 0.2s ease-out';
        inner.style.transform = \`translate3d(\${dx * strength}px, \${dy * strength}px, 0)\`;
      } else if (active) {
        active = false;
        reset();
      }
    };

    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
    };
  }, [strength, padding, disabled]);

  return (
    <div ref={wrapRef} className={\`magnet \${className}\`}>
      <div ref={innerRef} className="magnet__inner">
        {children}
      </div>
    </div>
  );
}
`,P=`import { useEffect, useRef, useState } from 'react';
import './NumberTicker.css';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

/** 12480.5 -> "12,480.50" with your separator and number of decimals. */
const format = (value: number, decimals: number, separator: string) => {
  const [int, frac] = Math.abs(value).toFixed(decimals).split('.');
  const grouped = int.replace(/\\B(?=(\\d{3})+$)/g, separator);
  return frac ? \`\${grouped}.\${frac}\` : grouped;
};

/**
 * NumberTicker — an odometer. Each digit rolls into place on its own
 * reel when the number scrolls into view, and rolls again whenever the
 * value changes. Inherits your font and colour. Zero dependencies.
 */
export interface NumberTickerProps {
  value?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  separator?: string;
  /** Ms per reel. */
  duration?: number;
  /** Ms between reels, starting from the right. */
  stagger?: number;
  className?: string;
}

export default function NumberTicker({
  value = 12480,
  decimals = 0,
  prefix = '',
  suffix = '',
  separator = ',',
  duration = 1600,
  stagger = 70,
  className = '',
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const text = format(value, decimals, separator);
  const sign = value < 0 ? '-' : '';
  const chars = Array.from(text);
  let digitFromEnd = chars.filter((c) => c >= '0' && c <= '9').length;

  return (
    <span ref={ref} className={\`number-ticker \${className}\`} role="img" aria-label={\`\${sign}\${prefix}\${text}\${suffix}\`}>
      <span aria-hidden="true">{sign + prefix}</span>
      {chars.map((ch, i) => {
        const key = chars.length - i; // keyed from the right, so reels survive a change in length
        if (ch < '0' || ch > '9') {
          return (
            <span key={\`s\${key}\`} aria-hidden="true">
              {ch}
            </span>
          );
        }
        digitFromEnd--;
        return (
          <span key={\`d\${key}\`} className="number-ticker__window" aria-hidden="true">
            <span
              className="number-ticker__reel"
              style={{
                transform: \`translateY(\${shown ? -Number(ch) * 10 : 0}%)\`,
                transitionDuration: \`\${duration}ms\`,
                transitionDelay: \`\${digitFromEnd * stagger}ms\`,
              }}
            >
              {DIGITS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        );
      })}
      <span aria-hidden="true">{suffix}</span>
    </span>
  );
}
`,da=`import { useEffect, useRef, type ReactNode } from 'react';
import './ParticleField.css';

/**
 * ParticleField — drifting particles that link up when close and
 * scatter away from the cursor. Canvas based. Zero dependencies.
 */
export interface ParticleFieldProps {
  count?: number;
  color?: string;
  /** Px within which particles link up. */
  linkDistance?: number;
  speed?: number;
  /** Px around the cursor, 0 = no interaction. */
  mouseRadius?: number;
  className?: string;
  children?: ReactNode;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

export default function ParticleField({
  count = 90,
  color = '#FF8A3D',
  linkDistance = 120,
  speed = 0.4,
  mouseRadius = 140,
  className = '',
  children,
}: ParticleFieldProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, linkDistance, speed, mouseRadius });
  opts.current = { color, linkDistance, speed, mouseRadius };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let parts: Particle[] = [];
    const mouse = { x: -9999, y: -9999 };

    const seed = () => {
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: Math.random() - 0.5,
        vy: Math.random() - 0.5,
        r: Math.random() * 1.6 + 0.6,
      }));
    };
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (!parts.length) seed();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap);

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const { color, linkDistance, speed, mouseRadius } = opts.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;

      for (const p of parts) {
        if (mouseRadius > 0) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < mouseRadius && d > 0) {
            const f = (1 - d / mouseRadius) * 1.6;
            p.x += (dx / d) * f;
            p.y += (dy / d) * f;
          }
        }
        p.x += p.vx * speed;
        p.y += p.vy * speed;
        if (p.x < 0) p.x += w;
        if (p.x > w) p.x -= w;
        if (p.y < 0) p.y += h;
        if (p.y > h) p.y -= h;
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < parts.length; i++) {
        const a = parts[i];
        for (let j = i + 1; j < parts.length; j++) {
          const b = parts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDistance) {
            ctx.globalAlpha = (1 - d / linkDistance) * 0.35;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 0.9;
      for (const p of parts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [count]);

  return (
    <div ref={wrapRef} className={\`particle-field \${className}\`}>
      <canvas ref={canvasRef} className="particle-field__canvas" aria-hidden="true" />
      {children && <div className="particle-field__content">{children}</div>}
    </div>
  );
}
`,fa=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './RotatingText.css';

/**
 * RotatingText — cycles through words with a staggered letter roll
 * and a smooth width change. Zero dependencies.
 */
export interface RotatingTextProps {
  words?: string[];
  /** Ms each word stays. */
  interval?: number;
  /** Ms between letters. */
  stagger?: number;
  className?: string;
}

export default function RotatingText({
  words = ['websites', 'products', 'brands'],
  interval = 2200,
  stagger = 30,
  className = '',
}: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState('auto');
  const measureRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (words.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  useLayoutEffect(() => {
    if (measureRef.current) setWidth(\`\${measureRef.current.offsetWidth}px\`);
  }, [index, words]);

  const word = words[index % words.length] || '';

  return (
    <span className={\`rotating-text \${className}\`} style={{ width }} aria-live="polite">
      <span ref={measureRef} className="rotating-text__measure" aria-hidden="true">
        {word}
      </span>
      <span key={index} className="rotating-text__word" aria-label={word}>
        {Array.from(word).map((ch, i) => (
          <span key={i} aria-hidden="true" className="rotating-text__char" style={{ animationDelay: \`\${i * stagger}ms\` }}>
            {ch === ' ' ? '\xA0' : ch}
          </span>
        ))}
      </span>
    </span>
  );
}
`,pa=`import { useCallback, useEffect, useRef, useState, type ElementType } from 'react';
import './ScrambleText.css';

/**
 * ScrambleText — text that decrypts itself, left to right, out of random
 * glyphs. Plays when it scrolls into view and/or on hover. Zero dependencies.
 */
export interface ScrambleTextProps {
  text?: string;
  trigger?: 'view' | 'hover' | 'both';
  /** Ms per frame. */
  speed?: number;
  /** Random frames before each letter settles. */
  scramble?: number;
  characters?: string;
  as?: ElementType;
  className?: string;
}

export default function ScrambleText({
  text = 'Decrypting the future',
  trigger = 'both',
  speed = 30,
  scramble = 6,
  characters = '!<>-_\\\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
  as: Tag = 'span',
  className = '',
}: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const [out, setOut] = useState(text);

  const play = useCallback(() => {
    clearInterval(timer.current);
    let frame = 0;
    const total = text.length + scramble;
    timer.current = setInterval(() => {
      const settled = Math.max(0, frame - scramble);
      setOut(
        Array.from(text)
          .map((ch, i) => {
            if (ch === ' ' || i < settled) return ch;
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join(''),
      );
      if (frame++ >= total) {
        clearInterval(timer.current);
        setOut(text);
      }
    }, speed);
  }, [text, speed, scramble, characters]);

  useEffect(() => {
    setOut(text);
    if (trigger === 'hover') return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        play();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer.current);
    };
  }, [text, trigger, play]);

  return (
    <Tag ref={ref} aria-label={text} className={\`scramble-text \${className}\`} onMouseEnter={trigger !== 'view' ? play : undefined}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
}
`,ma=`import { useEffect, useRef, type CSSProperties, type ElementType, type RefObject } from 'react';
import './ScrollHighlight.css';

/**
 * ScrollHighlight — a paragraph that lights up word by word as you
 * scroll through it. One CSS variable drives every word, so it stays
 * smooth even for long text. Zero dependencies.
 */
export interface ScrollHighlightProps {
  text?: string;
  dimOpacity?: number;
  /** Where it starts, as a fraction of viewport height. */
  start?: number;
  /** Where it finishes. */
  end?: number;
  /** Optional ref to a scrolling element (defaults to the page). */
  scrollContainer?: RefObject<HTMLElement | null>;
  as?: ElementType;
  className?: string;
}

export default function ScrollHighlight({
  text = 'Great interfaces feel inevitable. Every pixel earns its place, every motion has a reason.',
  dimOpacity = 0.15,
  start = 0.85,
  end = 0.35,
  scrollContainer,
  as: Tag = 'p',
  className = '',
}: ScrollHighlightProps) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(/\\s+/);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const scroller: HTMLElement | Window = scrollContainer?.current || window;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const box = scroller === window ? { top: 0, height: window.innerHeight } : (scroller as HTMLElement).getBoundingClientRect();
      const from = box.top + box.height * start;
      const to = box.top + box.height * end - r.height;
      const p = Math.min(1, Math.max(0, (from - r.top) / (from - to)));
      el.style.setProperty('--sh-p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollContainer, start, end]);

  return (
    <Tag ref={ref} className={\`scroll-highlight \${className}\`} style={{ '--sh-n': words.length, '--sh-dim': dimOpacity } as CSSProperties}>
      {words.map((w, i) => (
        <span key={i} className="scroll-highlight__word" style={{ '--i': i } as CSSProperties}>
          {w}{' '}
        </span>
      ))}
    </Tag>
  );
}
`,ha=`import type { CSSProperties } from 'react';
import './ShinyText.css';

/**
 * ShinyText — a light sweep that glides across text on a loop.
 * Pure CSS animation. Zero dependencies.
 */
export interface ShinyTextProps {
  text?: string;
  /** Seconds per sweep. */
  speed?: number;
  baseColor?: string;
  shineColor?: string;
  disabled?: boolean;
  className?: string;
}

export default function ShinyText({
  text = 'Shiny text',
  speed = 3,
  baseColor = '#8A93A0',
  shineColor = '#FFFFFF',
  disabled = false,
  className = '',
}: ShinyTextProps) {
  return (
    <span
      className={\`shiny-text \${disabled ? 'is-disabled' : ''} \${className}\`}
      style={{ '--shiny-speed': \`\${speed}s\`, '--shiny-base': baseColor, '--shiny-shine': shineColor } as CSSProperties}
    >
      {text}
    </span>
  );
}
`,ga=`import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './SplitFlap.css';

const CHARSET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:!?-&/';

/** One tile. It steps through the alphabet until it shows its target. */
function Flap({ target, stepMs }: { target: string; stepMs: number }) {
  const [cur, setCur] = useState(' ');
  const [prev, setPrev] = useState(' ');
  const [n, setN] = useState(0);

  useEffect(() => {
    if (cur === target) return undefined;
    const id = setTimeout(() => {
      const i = CHARSET.indexOf(cur);
      const jump = i < 0 || CHARSET.indexOf(target) < 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const next = jump ? target : CHARSET[(i + 1) % CHARSET.length];
      setPrev(cur);
      setCur(next);
      setN((x) => x + 1);
    }, stepMs);
    return () => clearTimeout(id);
  }, [cur, target, stepMs]);

  return (
    <span className="split-flap__tile">
      <span className="split-flap__half split-flap__half--top">
        <span className="split-flap__glyph">{cur}</span>
      </span>
      <span className="split-flap__half split-flap__half--bottom">
        <span className="split-flap__glyph">{prev}</span>
      </span>
      {n > 0 && (
        <>
          <span key={\`t\${n}\`} className="split-flap__half split-flap__half--top split-flap__leaf split-flap__leaf--top">
            <span className="split-flap__glyph">{prev}</span>
          </span>
          <span key={\`b\${n}\`} className="split-flap__half split-flap__half--bottom split-flap__leaf split-flap__leaf--bottom">
            <span className="split-flap__glyph">{cur}</span>
          </span>
        </>
      )}
    </span>
  );
}

/**
 * SplitFlap — an airport departure board. Each tile flips through the
 * alphabet, one leaf at a time, until it lands on its letter, then the
 * board moves on to the next word. Starts when it scrolls into view.
 * Font size sets the tile size. Zero dependencies.
 */
export interface SplitFlapProps {
  /** Words to show in turn. Letters, digits and . , : ! ? - & / flip; anything else just appears. */
  words?: string[];
  /** Ms a word stays after it lands. */
  interval?: number;
  /** Ms per flip. */
  stepMs?: number;
  /** Number of tiles. 0 fits the longest word. */
  length?: number;
  tileColor?: string;
  textColor?: string;
  className?: string;
}

export default function SplitFlap({
  words = ['DEPARTING', 'ON TIME', 'BOARDING'],
  interval = 3200,
  stepMs = 60,
  length = 0,
  tileColor = '#1B1B18',
  textColor = '#ECE8DF',
  className = '',
}: SplitFlapProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const list = words.length ? words.map((w) => String(w).toUpperCase()) : [''];
  const size = length || Math.max(...list.map((w) => w.length));
  const word = list[index % list.length];
  const shown = (active ? word : '').padEnd(size, ' ').slice(0, size);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active || list.length < 2) return undefined;
    // the longest a tile can take to land, plus the hold
    const id = setTimeout(() => setIndex((i) => (i + 1) % list.length), CHARSET.length * stepMs + interval);
    return () => clearTimeout(id);
  }, [active, index, list.length, stepMs, interval]);

  return (
    <span
      ref={ref}
      className={\`split-flap \${className}\`}
      style={{ '--sf-tile': tileColor, '--sf-text': textColor, '--sf-step': \`\${stepMs}ms\` } as CSSProperties}
    >
      <span className="split-flap__sr" aria-live="polite">
        {word}
      </span>
      <span className="split-flap__board" aria-hidden="true">
        {Array.from(shown).map((c, i) => (
          <Flap key={i} target={c} stepMs={stepMs} />
        ))}
      </span>
    </span>
  );
}
`,_a=`import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';
import './SplitText.css';

/**
 * SplitText — reveals text letter-by-letter (or word-by-word)
 * when it scrolls into view. Zero dependencies.
 */
export interface SplitTextProps {
  text?: string;
  splitBy?: 'chars' | 'words';
  /** Ms between each piece. */
  delay?: number;
  /** Ms for each piece. */
  duration?: number;
  from?: 'bottom' | 'top' | 'blur';
  threshold?: number;
  as?: ElementType;
  className?: string;
}

export default function SplitText({
  text = 'Hello, CoderGallery!',
  splitBy = 'chars',
  delay = 35,
  duration = 700,
  from = 'bottom',
  threshold = 0.2,
  as: Tag = 'p',
  className = '',
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  let index = 0;
  const piece = (content: ReactNode, key: string | number) => (
    <span
      key={key}
      className="split-text__piece"
      style={{ transitionDelay: \`\${index++ * delay}ms\`, transitionDuration: \`\${duration}ms\` }}
    >
      {content}
    </span>
  );

  const words = text.split(' ');

  return (
    <Tag ref={ref} aria-label={text} className={\`split-text split-text--\${from} \${visible ? 'is-visible' : ''} \${className}\`}>
      {words.map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="split-text__word">
            {splitBy === 'words' ? piece(word, w) : Array.from(word).map((char, c) => piece(char, \`\${w}-\${c}\`))}
          </span>
          {w < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}
`,va=`import { useRef, type CSSProperties, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';
import './SpotlightCard.css';

/**
 * SpotlightCard — a card with a soft glow that follows the cursor,
 * plus a matching border highlight. Zero dependencies.
 */
export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  spotlightColor?: string;
  /** Glow diameter in px. */
  size?: number;
  className?: string;
}

export default function SpotlightCard({
  children,
  spotlightColor = 'rgba(255, 138, 61, 0.22)',
  size = 380,
  className = '',
  style,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', \`\${e.clientX - rect.left}px\`);
    el.style.setProperty('--spot-y', \`\${e.clientY - rect.top}px\`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      className={\`spotlight-card \${className}\`}
      {...rest}
      style={{ ...style, '--spot-color': spotlightColor, '--spot-size': \`\${size}px\` } as CSSProperties}
    >
      {children}
    </div>
  );
}
`,ya=`import { Children, useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import './StackScroll.css';

/**
 * StackScroll — cards pin to the top as you scroll and pile up like a
 * deck: each new card slides over the last one, which shrinks and dims
 * a touch. Pure CSS sticky positioning, with a little JavaScript for the
 * depth. Your children are the cards. Zero dependencies.
 */
export interface StackScrollProps {
  children?: ReactNode;
  /** Px from the top where the first card pins. */
  top?: number;
  /** Px each next card pins lower, so the edges peek out. */
  offset?: number;
  /** Px of scrolling between cards. */
  gap?: number;
  /** How much a card shrinks for each card on top of it. */
  scaleStep?: number;
  /** How much a card darkens for each card on top of it. */
  dim?: number;
  /** Optional scrolling element (defaults to the page). */
  scrollContainer?: RefObject<HTMLElement | null>;
  className?: string;
}

export default function StackScroll({
  children,
  top = 80,
  offset = 14,
  gap = 120,
  scaleStep = 0.05,
  dim = 0.12,
  scrollContainer,
  className = '',
}: StackScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const cards = Children.toArray(children);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const box = scrollContainer?.current;
    const scroller: HTMLElement | Window = box || window;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const items = Array.from(list.children) as HTMLElement[];
      const boxTop = box ? box.getBoundingClientRect().top : 0;
      // how far each card has slid over the one before it (0 to 1)
      const arrive = items.map((el, j) => {
        if (j === 0) return 0;
        const prev = items[j - 1].getBoundingClientRect();
        const pin = boxTop + top + (j - 1) * offset;
        const from = pin + prev.height;
        const to = pin + offset;
        const t = el.getBoundingClientRect().top;
        return Math.min(1, Math.max(0, (from - t) / Math.max(1, from - to)));
      });
      let above = 0;
      for (let i = items.length - 1; i >= 0; i--) {
        const card = items[i].firstElementChild as HTMLElement | null;
        card?.style.setProperty('--ss-scale', String(1 - above * scaleStep));
        card?.style.setProperty('--ss-dim', String(Math.max(0, 1 - above * dim)));
        above += arrive[i];
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    if (still) return undefined;
    update();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollContainer, top, offset, scaleStep, dim, cards.length]);

  return (
    <div ref={ref} className={\`stack-scroll \${className}\`} style={{ '--ss-gap': \`\${gap}px\` } as CSSProperties}>
      {cards.map((card, i) => (
        <div key={i} className="stack-scroll__item" style={{ top: \`\${top + i * offset}px\` }}>
          <div className="stack-scroll__card">{card}</div>
        </div>
      ))}
    </div>
  );
}
`,ba=`import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './TactileKeys.css';

export interface TactileKey {
  label: string;
  /** KeyboardEvent.code or .key to match, like 'Space' or 'Enter'. Defaults to the label. */
  code?: string;
  /** Width in key units. */
  width?: number;
  /** Accessible name, if the label is a symbol. */
  aria?: string;
}

const norm = (k: string | TactileKey): TactileKey => (typeof k === 'string' ? { label: k } : k);
const toggle = (s: Set<number>, i: number, on: boolean) => {
  if (s.has(i) === on) return s;
  const next = new Set(s);
  if (on) next.add(i);
  else next.delete(i);
  return next;
};
const matches = (k: TactileKey, e: KeyboardEvent) => (k.code ? k.code === e.code || k.code === e.key : k.label.toLowerCase() === e.key.toLowerCase());

/**
 * TactileKeys — chunky 3D keycaps that press down when you click them
 * or type the matching key on your keyboard. Flat colours, a solid side
 * wall and a soft drop shadow. Pass strings, or objects with a label,
 * a key code and a width in key units. Zero dependencies.
 */
export interface TactileKeysProps {
  keys?: (string | TactileKey)[];
  /** Px for a 1-unit key. */
  size?: number;
  /** Px of side wall. */
  depth?: number;
  gap?: number;
  color?: string;
  textColor?: string;
  /** Side wall colour. Defaults to a darker shade of color. */
  sideColor?: string;
  /** Press along with the real keyboard. */
  keyboard?: boolean;
  /** Called with the key's code or label on each press. */
  onPress?: ((key: string) => void) | null;
  className?: string;
}

export default function TactileKeys({
  keys = ['C', 'O', 'D', 'E'],
  size = 64,
  depth = 7,
  gap = 10,
  color = '#ECE8DF',
  textColor = '#121210',
  sideColor = '',
  keyboard = true,
  onPress = null,
  className = '',
}: TactileKeysProps) {
  const list = keys.map(norm);
  const [down, setDown] = useState<Set<number>>(() => new Set());
  const live = useRef({ list, onPress });
  live.current = { list, onPress };

  const press = (i: number, on: boolean) => setDown((s) => toggle(s, i, on));

  useEffect(() => {
    if (!keyboard) return undefined;
    const set = (i: number, on: boolean) => setDown((s) => toggle(s, i, on));
    const onDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const { list, onPress } = live.current;
      list.forEach((k, i) => {
        if (matches(k, e)) {
          set(i, true);
          onPress?.(k.code ?? k.label);
        }
      });
    };
    const onUp = (e: KeyboardEvent) => live.current.list.forEach((k, i) => matches(k, e) && set(i, false));
    const clear = () => setDown(new Set());
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', clear);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', clear);
    };
  }, [keyboard]);

  return (
    <div
      className={\`tactile-keys \${className}\`}
      style={{
        '--tk-size': \`\${size}px\`,
        '--tk-depth': \`\${depth}px\`,
        '--tk-gap': \`\${gap}px\`,
        '--tk-color': color,
        '--tk-text': textColor,
        '--tk-side': sideColor || \`color-mix(in srgb, \${color} 68%, #000)\`,
      } as CSSProperties}
    >
      {list.map((k, i) => (
        <button
          key={i}
          type="button"
          className="tactile-keys__key"
          data-down={down.has(i) || undefined}
          style={{ width: \`calc(var(--tk-size) * \${k.width ?? 1} + var(--tk-gap) * \${(k.width ?? 1) - 1})\` }}
          aria-label={k.aria ?? k.label}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            press(i, true);
            onPress?.(k.code ?? k.label);
          }}
          onPointerUp={() => press(i, false)}
          onPointerCancel={() => press(i, false)}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
              press(i, true);
              onPress?.(k.code ?? k.label);
            }
          }}
          onKeyUp={(e) => (e.key === 'Enter' || e.key === ' ') && press(i, false)}
        >
          <span className="tactile-keys__cap">{k.label}</span>
        </button>
      ))}
    </div>
  );
}
`,xa=`import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './Terminal.css';

// "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output
type Row = { kind: 'cmd' | 'ok' | 'dim' | 'out'; text: string };

const parse = (line: string): Row => {
  if (line.startsWith('$ ')) return { kind: 'cmd', text: line.slice(2) };
  if (line.startsWith('✓ ')) return { kind: 'ok', text: line.slice(2) };
  if (line.startsWith('# ')) return { kind: 'dim', text: line.slice(2) };
  return { kind: 'out', text: line };
};

/**
 * Terminal — a terminal window that replays a session. Commands type
 * themselves out letter by letter, output lands line by line, then it
 * loops. Starts when it scrolls into view. Space for every line is kept
 * from the start, so nothing jumps. Zero dependencies.
 */
export interface TerminalProps {
  /** Session lines. "$ " starts a command, "✓ " a success line, "# " a quiet note. */
  lines?: string[];
  title?: string;
  prompt?: string;
  /** Ms per letter. */
  typeSpeed?: number;
  /** Ms between lines. */
  lineDelay?: number;
  loop?: boolean;
  /** Prompt and success colour. */
  accent?: string;
  className?: string;
}

export default function Terminal({
  lines = [
    '$ npm create vite@latest my-app',
    '# Scaffolding project in ./my-app',
    '$ cd my-app && npm install',
    'added 214 packages in 6s',
    '$ npm run dev',
    '✓ ready in 312 ms',
    '# Local: http://localhost:5173/',
  ],
  title = 'zsh',
  prompt = '$',
  typeSpeed = 42,
  lineDelay = 420,
  loop = true,
  accent = '#B3C7A6',
  className = '',
}: TerminalProps) {
  const rows = lines.map(parse);
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [line, setLine] = useState(0); // lines fully shown
  const [chars, setChars] = useState(0); // letters typed of the current command
  const [still, setStill] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    const id = setTimeout(() => setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches));
    return () => {
      io.disconnect();
      clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    if (!active || still) return undefined;
    let id: ReturnType<typeof setTimeout> | undefined;
    if (line >= lines.length) {
      if (loop)
        id = setTimeout(() => {
          setLine(0);
          setChars(0);
        }, 2600);
    } else {
      const row = parse(lines[line]);
      if (row.kind === 'cmd' && chars < row.text.length) {
        id = setTimeout(() => setChars((c) => c + 1), typeSpeed * (0.6 + Math.random() * 0.8));
      } else {
        id = setTimeout(
          () => {
            setLine((l) => l + 1);
            setChars(0);
          },
          row.kind === 'cmd' ? lineDelay * 1.4 : lineDelay,
        );
      }
    }
    return () => clearTimeout(id);
  }, [active, still, line, chars, lines, loop, typeSpeed, lineDelay]);

  const done = still ? rows.length : line;

  return (
    <div ref={ref} className={\`terminal \${className}\`} style={{ '--term-accent': accent } as CSSProperties}>
      <div className="terminal__bar">
        <span className="terminal__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="terminal__title">{title}</span>
      </div>
      <pre className="terminal__sr">{lines.join('\\n')}</pre>
      <div className="terminal__body" aria-hidden="true">
        {rows.map((row, i) => {
          const shown = i < done || (i === done && row.kind === 'cmd' && active);
          const text = i === done && row.kind === 'cmd' ? row.text.slice(0, chars) : row.text;
          const caret = !still && active && i === done && row.kind === 'cmd';
          return (
            <div key={i} className={\`terminal__line terminal__line--\${row.kind}\`} data-hidden={!shown || undefined}>
              {row.kind === 'cmd' && <span className="terminal__prompt">{prompt}</span>}
              {row.kind === 'ok' && <span className="terminal__tick">✓</span>}
              <span>{text}</span>
              {caret && <span className="terminal__caret" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
`,Sa=`import { useEffect, useRef, type ReactNode } from 'react';
import './TileTrail.css';

/**
 * TileTrail — a quiet grid that lights up tile by tile under the
 * cursor and fades back behind it, like a trail of mosaic pieces.
 * Fast moves fill every tile on the way, so the trail never breaks.
 * Canvas based, idle when nothing moves. Zero dependencies.
 */
export interface TileTrailProps {
  /** Tile colour. 'currentColor' follows your text colour. */
  color?: string;
  /** Px per tile. */
  cellSize?: number;
  /** Px between tiles. */
  gap?: number;
  /** Ms a tile takes to fade. */
  duration?: number;
  /** Tiles lit around the cursor. 1 = just the one under it. */
  brush?: number;
  /** Faint grid lines. */
  grid?: boolean;
  className?: string;
  children?: ReactNode;
}

export default function TileTrail({
  color = 'currentColor',
  cellSize = 32,
  gap = 3,
  duration = 900,
  brush = 1,
  grid = true,
  className = '',
  children,
}: TileTrailProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, cellSize, gap, duration, brush, grid });
  const redraw = useRef<(() => void) | null>(null);
  opts.current = { color, cellSize, gap, duration, brush, grid };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    const lit = new Map<string, number>(); // "i,j" -> time lit
    let lastPt: [number, number] | null = null;

    const draw = () => {
      const { color, cellSize, gap, duration, grid } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      const now = performance.now();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      ctx.strokeStyle = ink;
      if (grid) {
        ctx.globalAlpha = 0.07;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = cellSize; x < w; x += cellSize) {
          ctx.moveTo(Math.round(x) + 0.5, 0);
          ctx.lineTo(Math.round(x) + 0.5, h);
        }
        for (let y = cellSize; y < h; y += cellSize) {
          ctx.moveTo(0, Math.round(y) + 0.5);
          ctx.lineTo(w, Math.round(y) + 0.5);
        }
        ctx.stroke();
      }
      for (const [key, t0] of lit) {
        const age = (now - t0) / duration;
        if (age >= 1) {
          lit.delete(key);
          continue;
        }
        const [i, j] = key.split(',').map(Number);
        const k = 1 - age;
        const inset = gap / 2 + age * cellSize * 0.18; // tiles shrink a little as they fade
        ctx.globalAlpha = k * k * 0.9;
        ctx.fillRect(i * cellSize + inset, j * cellSize + inset, cellSize - inset * 2, cellSize - inset * 2);
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      raf = 0;
      draw();
      if (lit.size) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const light = (x: number, y: number) => {
      const { cellSize, brush } = opts.current;
      const ci = Math.floor(x / cellSize);
      const cj = Math.floor(y / cellSize);
      const r = Math.max(0, Math.round(brush) - 1);
      const now = performance.now();
      for (let dj = -r; dj <= r; dj++)
        for (let di = -r; di <= r; di++) {
          if (di * di + dj * dj > r * r + r) continue;
          lit.set(\`\${ci + di},\${cj + dj}\`, now);
        }
    };

    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      // fill in every tile between this event and the last one
      if (lastPt) {
        const steps = Math.ceil(Math.hypot(x - lastPt[0], y - lastPt[1]) / (opts.current.cellSize / 2));
        for (let s = 1; s < steps; s++) light(lastPt[0] + ((x - lastPt[0]) * s) / steps, lastPt[1] + ((y - lastPt[1]) * s) / steps);
      }
      light(x, y);
      lastPt = [x, y];
      start();
    };
    const onLeave = () => {
      lastPt = null;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    redraw.current = draw;
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      redraw.current = null;
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // redraw the grid when its look changes while idle
  useEffect(() => {
    const id = requestAnimationFrame(() => redraw.current?.());
    return () => cancelAnimationFrame(id);
  }, [color, cellSize, grid]);

  return (
    <div ref={wrapRef} className={\`tile-trail \${className}\`}>
      <canvas ref={canvasRef} className="tile-trail__canvas" aria-hidden="true" />
      {children && <div className="tile-trail__content">{children}</div>}
    </div>
  );
}
`,Ca=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import './TiltCard.css';

/**
 * TiltCard — a 3D card that tilts toward the cursor with a moving
 * glare. Children marked with className="tilt-pop" float above it.
 * Zero dependencies.
 */
export interface TiltCardProps {
  children?: ReactNode;
  /** Degrees. */
  maxTilt?: number;
  scale?: number;
  glare?: boolean;
  glareOpacity?: number;
  className?: string;
}

export default function TiltCard({
  children,
  maxTilt = 12,
  scale = 1.03,
  glare = true,
  glareOpacity = 0.35,
  className = '',
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0 → 1
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--tilt-x', \`\${(0.5 - py) * maxTilt * 2}deg\`);
    el.style.setProperty('--tilt-y', \`\${(px - 0.5) * maxTilt * 2}deg\`);
    el.style.setProperty('--glare-x', \`\${px * 100}%\`);
    el.style.setProperty('--glare-y', \`\${py * 100}%\`);
    el.style.setProperty('--tilt-scale', String(scale));
    el.classList.add('is-active');
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--tilt-scale', '1');
    el.classList.remove('is-active');
  };

  return (
    <div className={\`tilt-card-wrap \${className}\`}>
      <div ref={ref} className="tilt-card" onPointerMove={onMove} onPointerLeave={onLeave} style={{ '--glare-opacity': glareOpacity } as CSSProperties}>
        {children}
        {glare && <span className="tilt-card__glare" aria-hidden="true" />}
      </div>
    </div>
  );
}
`,wa=`import { useEffect, useState, type ElementType } from 'react';
import './Typewriter.css';

/**
 * Typewriter — types a phrase, holds it, deletes it and types the next,
 * with a blinking caret. Screen readers get the full phrases. Inherits
 * your font and colour. Zero dependencies.
 */
export interface TypewriterProps {
  phrases?: string[];
  /** Ms per letter while typing. */
  typeSpeed?: number;
  /** Ms per letter while deleting. */
  deleteSpeed?: number;
  /** Ms a finished phrase stays. */
  pause?: number;
  loop?: boolean;
  caret?: 'bar' | 'block' | 'underscore';
  as?: ElementType;
  className?: string;
}

export default function Typewriter({
  phrases = ['Hello, world.', 'Ship something today.'],
  typeSpeed = 70,
  deleteSpeed = 35,
  pause = 1600,
  loop = true,
  caret = 'bar',
  as: Tag = 'span',
  className = '',
}: TypewriterProps) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[index % phrases.length] || '';
  const chars = Array.from(phrase);

  useEffect(() => {
    if (!phrases.length) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const last = index % phrases.length === phrases.length - 1;
    let id: ReturnType<typeof setTimeout> | undefined;
    if (still) {
      // no typing: show whole phrases and swap them
      if (length !== chars.length) id = setTimeout(() => setLength(chars.length), 0);
      else if (loop || !last)
        id = setTimeout(() => {
          setLength(0);
          setIndex((i) => (i + 1) % phrases.length);
        }, pause * 1.5);
    } else if (!deleting && length < chars.length) {
      id = setTimeout(() => setLength((n) => n + 1), typeSpeed * (0.6 + Math.random() * 0.8));
    } else if (!deleting) {
      if (loop || !last) id = setTimeout(() => setDeleting(true), pause);
    } else if (length > 0) {
      id = setTimeout(() => setLength((n) => n - 1), deleteSpeed);
    } else {
      id = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      }, typeSpeed * 3);
    }
    return () => clearTimeout(id);
  }, [length, deleting, index, chars.length, phrases.length, typeSpeed, deleteSpeed, pause, loop]);

  return (
    <Tag className={\`typewriter \${className}\`}>
      <span className="typewriter__sr">{phrases.join('. ')}</span>
      <span aria-hidden="true">
        {chars.slice(0, length).join('')}
        <span className={\`typewriter__caret typewriter__caret--\${caret}\`} data-typing={length < chars.length || deleting ? '' : undefined} />
      </span>
    </Tag>
  );
}
`,Ta=`import { useEffect, useRef, type ReactNode } from 'react';
import './VelocityMarquee.css';

/**
 * VelocityMarquee — an endless marquee that speeds up and flips
 * direction with your scroll. Fades at the edges. Zero dependencies.
 */
export interface VelocityMarqueeProps {
  children?: ReactNode;
  /** Px per second at rest. */
  speed?: number;
  /** How much scrolling boosts it. */
  velocityFactor?: number;
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
  /** Px between items. */
  gap?: number;
  className?: string;
}

export default function VelocityMarquee({
  children,
  speed = 60,
  velocityFactor = 4,
  direction = 'left',
  pauseOnHover = true,
  gap = 40,
  className = '',
}: VelocityMarqueeProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const opts = useRef({ speed, velocityFactor, direction, pauseOnHover });
  opts.current = { speed, velocityFactor, direction, pauseOnHover };

  useEffect(() => {
    const track = trackRef.current;
    const wrap = wrapRef.current;
    if (!track || !wrap) return;
    let x = 0;
    let boost = 0;
    let dir = 1;
    let hovered = false;
    let lastY = window.scrollY;
    let last = performance.now();
    let raf = 0;

    const onEnter = () => (hovered = true);
    const onLeave = () => (hovered = false);
    wrap.addEventListener('pointerenter', onEnter);
    wrap.addEventListener('pointerleave', onLeave);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = (now: number) => {
      const o = opts.current;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      if (dy !== 0) dir = dy > 0 ? 1 : -1;
      boost += ((Math.abs(dy) * o.velocityFactor) / 20 - boost) * 0.08;

      const base = o.direction === 'left' ? 1 : -1;
      const paused = (o.pauseOnHover && hovered) || still;
      const v = paused ? 0 : o.speed * (1 + boost) * base * dir;

      const half = track.scrollWidth / 2; // the content is rendered twice
      x -= v * dt;
      if (half > 0) {
        if (x <= -half) x += half;
        if (x > 0) x -= half;
      }
      track.style.transform = \`translate3d(\${x}px, 0, 0)\`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointerenter', onEnter);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const copy = (key: 'a' | 'b') => (
    <div className="velocity-marquee__group" key={key} aria-hidden={key === 'b'} style={{ gap, paddingRight: gap }}>
      {children}
    </div>
  );

  return (
    <div ref={wrapRef} className={\`velocity-marquee \${className}\`}>
      <div ref={trackRef} className="velocity-marquee__track">
        {copy('a')}
        {copy('b')}
      </div>
    </div>
  );
}
`,Ea=`import { useEffect, useRef, type ReactNode } from 'react';
import './WaveLines.css';

/**
 * WaveLines — layered contour lines that roll like a slow sea and bend
 * away from the cursor. Canvas based, pauses off screen. Uses the text
 * colour by default, so it fits light and dark themes. Zero dependencies.
 */
export interface WaveLinesProps {
  /** Line colour. 'currentColor' follows your text colour. */
  color?: string;
  lines?: number;
  /** Height of the swell in px. */
  amplitude?: number;
  speed?: number;
  lineWidth?: number;
  /** Cursor reach in px, 0 = off. */
  radius?: number;
  className?: string;
  children?: ReactNode;
}

export default function WaveLines({
  color = 'currentColor',
  lines = 22,
  amplitude = 18,
  speed = 1,
  lineWidth = 1,
  radius = 160,
  className = '',
  children,
}: WaveLinesProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, lines, amplitude, speed, lineWidth, radius });
  opts.current = { color, lines, amplitude, speed, lineWidth, radius };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const { color, lines, amplitude, speed, lineWidth, radius } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = ink;
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = 'round';
      const step = 8;
      const time = t * speed;
      for (let i = 0; i < lines; i++) {
        const base = ((i + 0.5) / lines) * h;
        const k = i / Math.max(1, lines - 1);
        // lines near the middle are a little brighter
        ctx.globalAlpha = 0.18 + 0.42 * (1 - Math.abs(k - 0.5) * 2);
        ctx.beginPath();
        for (let x = -step; x <= w + step; x += step) {
          let y =
            base +
            Math.sin(x * 0.006 + time * 0.9 + i * 0.35) * amplitude +
            Math.sin(x * 0.013 - time * 0.6 + i * 0.6) * amplitude * 0.45;
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < radius) {
              const f = (1 - d / radius) ** 2 * mouse.f;
              y += Math.tanh(dy / 24) * f * radius * 0.35; // smooth push up or down, no seam
            }
          }
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (!still) t += Math.min(64, now - last) / 1000;
      last = now;
      const target = mouse.on ? 1 : 0;
      mouse.f += (target - mouse.f) * 0.1;
      draw();
      if (!still || Math.abs(mouse.f - target) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`wave-lines \${className}\`}>
      <canvas ref={canvasRef} className="wave-lines__canvas" aria-hidden="true" />
      {children && <div className="wave-lines__content">{children}</div>}
    </div>
  );
}
`,Da=`import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import './ZoomReveal.css';

/**
 * ZoomReveal — a scroll scene. A small window sits between two words;
 * as you scroll, the words slide apart and the window opens up until
 * your content fills the screen. Clipped, not scaled, so text stays
 * sharp. Works with the page or any scrolling box. Zero dependencies.
 */
export interface ZoomRevealProps {
  children?: ReactNode;
  left?: string;
  right?: string;
  /** Screens of scrolling the scene takes. */
  length?: number;
  /** Size of the window at the start, 0–1. */
  startScale?: number;
  /** Corner radius at the start, px. */
  radius?: number;
  /** Optional ref to a scrolling element. Defaults to the page. */
  scrollContainer?: RefObject<HTMLElement | null>;
  className?: string;
}

export default function ZoomReveal({
  children,
  left = 'Look',
  right = 'closer.',
  length = 2.5,
  startScale = 0.28,
  radius = 24,
  scrollContainer,
  className = '',
}: ZoomRevealProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const opts = useRef({ length, startScale, radius });
  const refresh = useRef<(() => void) | null>(null);
  opts.current = { length, startScale, radius };

  useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    if (!outer || !stage) return undefined;
    const box = scrollContainer?.current ?? null;
    const target: HTMLElement | Window = box ?? window;
    let raf = 0;

    const update = () => {
      raf = 0;
      const { length, startScale, radius } = opts.current;
      const vh = box ? box.clientHeight : window.innerHeight;
      const H = Math.max(1, vh * length);
      if (Math.abs(outer.offsetHeight - H) > 1) outer.style.height = \`\${H}px\`;
      stage.style.height = \`\${vh}px\`;
      const top = outer.getBoundingClientRect().top - (box ? box.getBoundingClientRect().top : 0);
      const raw = Math.min(1, Math.max(0, -top / Math.max(1, H - vh)));
      const p = raw * raw * (3 - 2 * raw); // ease in and out
      const s = startScale + (1 - startScale) * p;
      const W = stage.clientWidth;
      stage.style.setProperty('--zr-x', \`\${((1 - s) * W) / 2}px\`);
      stage.style.setProperty('--zr-y', \`\${((1 - s) * vh) / 2}px\`);
      stage.style.setProperty('--zr-r', \`\${radius * (1 - p)}px\`);
      stage.style.setProperty('--zr-gap', \`\${(startScale * W) / 2}px\`);
      stage.style.setProperty('--zr-shift', \`\${p * W * 0.35}px\`);
      stage.style.setProperty('--zr-p', p.toFixed(4));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    refresh.current = queue;
    target.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    const ro = new ResizeObserver(queue);
    ro.observe(stage);
    return () => {
      cancelAnimationFrame(raf);
      refresh.current = null;
      target.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      ro.disconnect();
    };
  }, [scrollContainer]);

  // re-measure when the scene's settings change
  useEffect(() => {
    refresh.current?.();
  }, [length, startScale, radius]);

  return (
    <div ref={outerRef} className={\`zoom-reveal \${className}\`}>
      <div ref={stageRef} className="zoom-reveal__stage">
        <div className="zoom-reveal__words" aria-hidden="true">
          <span className="zoom-reveal__word zoom-reveal__word--left">{left}</span>
          <span className="zoom-reveal__word zoom-reveal__word--right">{right}</span>
        </div>
        <span className="zoom-reveal__sr">{\`\${left} \${right}\`}</span>
        <div className="zoom-reveal__window">{children}</div>
      </div>
    </div>
  );
}
`,Oa=`import type { CSSProperties, ReactNode } from 'react';

/**
 * Aurora — soft, slowly drifting colour light for hero sections.
 * Fills its parent. Tailwind CSS (v3 or v4). Zero dependencies.
 */
const KEYFRAMES = \`
@keyframes aurora-drift-1{0%{transform:translate(0,0) scale(1)}50%{transform:translate(25%,15%) scale(1.15)}100%{transform:translate(10%,30%) scale(.9)}}
@keyframes aurora-drift-2{0%{transform:translate(0,0) scale(1.1)}50%{transform:translate(-30%,10%) scale(.9)}100%{transform:translate(-10%,25%) scale(1.2)}}
@keyframes aurora-drift-3{0%{transform:translate(0,0) scale(.95)}50%{transform:translate(20%,-25%) scale(1.2)}100%{transform:translate(-20%,-10%) scale(1)}}
@media (prefers-reduced-motion:reduce){[data-aurora-blob]{animation:none!important}}\`;

const BLOB_POSITION = ['left-[5%] top-[5%]', 'right-0 top-[15%]', 'bottom-0 left-[25%]'];

export interface AuroraProps {
  /** Up to three colours. */
  colors?: string[];
  /** 1 = default, 2 = twice as fast. */
  speed?: number;
  /** Blur in px. */
  blur?: number;
  opacity?: number;
  className?: string;
  children?: ReactNode;
}

export default function Aurora({
  colors = ['#FF8A3D', '#FF3D8B', '#7C5CFF'],
  speed = 1,
  blur = 80,
  opacity = 0.65,
  className = '',
  children,
}: AuroraProps) {
  return (
    <div
      className={\`relative isolate h-full w-full overflow-hidden \${className}\`}
      style={{ '--aurora-blur': \`\${blur}px\`, '--aurora-opacity': opacity } as CSSProperties}
    >
      <style>{KEYFRAMES}</style>
      <div className="pointer-events-none absolute -inset-[20%] -z-10 opacity-[var(--aurora-opacity)] [filter:blur(var(--aurora-blur))]" aria-hidden="true">
        {colors.slice(0, 3).map((color, i) => (
          <span
            key={i}
            data-aurora-blob=""
            className={\`absolute aspect-square w-[55%] rounded-full mix-blend-screen \${BLOB_POSITION[i]}\`}
            style={{ background: color, animation: \`aurora-drift-\${i + 1} \${(16 + i * 5) / speed}s ease-in-out infinite alternate\` }}
          />
        ))}
      </div>
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,ka=`import type { CSSProperties, ReactNode } from 'react';

/**
 * BorderBeam — a card whose border carries a travelling beam of light.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */
const KEYFRAMES = \`@keyframes border-beam-spin{to{rotate:360deg}}
@media (prefers-reduced-motion:reduce){[data-border-beam]{animation:none!important}}\`;

export interface BorderBeamProps {
  children?: ReactNode;
  /** One or two colours for the beam. */
  colors?: string[];
  /** Seconds per lap. */
  duration?: number;
  /** Border width in px. */
  borderWidth?: number;
  /** Corner radius in px. */
  radius?: number;
  className?: string;
}

export default function BorderBeam({
  children,
  colors = ['#FF8A3D', '#FF3D8B'],
  duration = 4,
  borderWidth = 1.5,
  radius = 20,
  className = '',
}: BorderBeamProps) {
  return (
    <div
      className={\`relative isolate overflow-hidden rounded-[var(--bb-radius)] bg-white/[0.08] p-[var(--bb-width)] \${className}\`}
      style={
        {
          '--bb-c1': colors[0],
          '--bb-c2': colors[1] || colors[0],
          '--bb-width': \`\${borderWidth}px\`,
          '--bb-radius': \`\${radius}px\`,
        } as CSSProperties
      }
    >
      <style>{KEYFRAMES}</style>
      {/* a big rotating conic gradient, clipped to the border by the content box */}
      <span
        data-border-beam=""
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[200%] [translate:-50%_-50%] [background:conic-gradient(from_0deg,transparent_0deg_250deg,var(--bb-c1)_300deg,var(--bb-c2)_345deg,transparent_360deg)]"
        style={{ animation: \`border-beam-spin \${duration}s linear infinite\` }}
      />
      <div className="relative h-full rounded-[calc(var(--bb-radius)_-_var(--bb-width))] bg-[#12171d]">{children}</div>
    </div>
  );
}
`,Aa=`import { Children, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';

/**
 * CardStack — a deck of cards. Drag the top card away (or click it, or
 * press Enter / arrow keys) and it flies off, then tucks in at the back.
 * Your children are the cards. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface CardStackProps {
  children?: ReactNode;
  /** Px each card sits below the one in front. */
  offset?: number;
  /** How much smaller each card behind gets. */
  scaleStep?: number;
  /** Degrees the cards behind fan out. */
  rotate?: number;
  /** Cards shown behind each other. */
  visible?: number;
  /** Px of drag that throws a card. */
  threshold?: number;
  className?: string;
}

export default function CardStack({
  children,
  offset = 14,
  scaleStep = 0.06,
  rotate = 2,
  visible = 3,
  threshold = 90,
  className = '',
}: CardStackProps) {
  const cards = Children.toArray(children);
  const n = cards.length;
  const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i));
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [leaving, setLeaving] = useState<{ i: number; x: number; y: number } | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // a different number of cards starts the deck over
  if (order.length !== n) setOrder(Array.from({ length: n }, (_, i) => i));
  useEffect(() => () => clearTimeout(timer.current), []);

  const top = order[0];

  const fling = (dx: number, dy: number) => {
    if (leaving || n < 2) return;
    const len = Math.hypot(dx, dy) || 1;
    setDrag(null);
    setLeaving({ i: top, x: (dx / len) * 520, y: (dy / len) * 520 });
    timer.current = setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setLeaving(null);
    }, 320);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (leaving) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    setDrag({ x: 0, y: 0 });
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    const moved = Math.hypot(dx, dy);
    if (moved > threshold) fling(dx, dy);
    else if (moved < 5) fling(1, -0.15); // a tap sends it away too
    else setDrag(null);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
      e.preventDefault();
      fling(1, -0.15);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      fling(-1, -0.15);
    }
  };

  return (
    <div
      className={\`relative isolate grid \${className}\`}
      style={{ paddingBottom: \`\${(Math.min(visible, n) - 1) * offset}px\` }}
      role="group"
      aria-roledescription="card stack"
    >
      {cards.map((card, i) => {
        const depth = (order.indexOf(i) + n) % n;
        const d = Math.min(depth, visible - 1);
        let transform = \`translate3d(0, \${d * offset}px, 0) scale(\${1 - d * scaleStep}) rotate(\${d ? (d % 2 ? rotate : -rotate) * d : 0}deg)\`;
        let opacity = depth < visible ? 1 : 0;
        let moving = false;
        if (leaving && leaving.i === i) {
          transform = \`translate3d(\${leaving.x}px, \${leaving.y}px, 0) rotate(\${leaving.x * 0.04}deg)\`;
          opacity = 0;
        } else if (i === top && drag) {
          transform = \`translate3d(\${drag.x}px, \${drag.y}px, 0) rotate(\${drag.x * 0.05}deg)\`;
          moving = true;
        }
        const isTop = i === top;
        return (
          <div
            key={i}
            className={\`origin-bottom select-none rounded-[20px] shadow-[0_24px_48px_-28px_rgba(0,0,0,0.55)] will-change-transform [grid-area:1/1] motion-reduce:[transition:opacity_0.2s_ease] \${
              moving
                ? 'cursor-grabbing touch-none'
                : \`[transition:transform_0.45s_cubic-bezier(0.22,1,0.36,1),opacity_0.35s_ease] \${isTop ? 'cursor-grab touch-none' : ''}\`
            }\`}
            style={{ transform, opacity, zIndex: leaving?.i === i ? n + 1 : n - depth }}
            aria-hidden={!isTop}
            tabIndex={isTop ? 0 : -1}
            onPointerDown={isTop ? onPointerDown : undefined}
            onPointerMove={isTop ? onPointerMove : undefined}
            onPointerUp={isTop ? onPointerUp : undefined}
            onPointerCancel={isTop ? onPointerUp : undefined}
            onKeyDown={isTop ? onKeyDown : undefined}
          >
            {card}
          </div>
        );
      })}
    </div>
  );
}
`,ja=`import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';


/**
 * ClickSpark — bursts of sparks wherever you click inside it.
 * Canvas based, only animates while sparks are alive. Tailwind CSS. Zero dependencies.
 */
export interface ClickSparkProps {
  children?: ReactNode;
  sparkColor?: string;
  /** Length of each spark line in px. */
  sparkSize?: number;
  /** How far sparks travel in px. */
  sparkRadius?: number;
  sparkCount?: number;
  /** Duration in ms. */
  duration?: number;
  className?: string;
}

interface Spark {
  x: number;
  y: number;
  start: number;
  angle: number;
}

export default function ClickSpark({
  children,
  sparkColor = '#FF8A3D',
  sparkSize = 12,
  sparkRadius = 22,
  sparkCount = 8,
  duration = 450,
  className = '',
}: ClickSparkProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparks = useRef<Spark[]>([]);
  const frame = useRef(0);
  const opts = useRef({ sparkColor, sparkSize, sparkRadius, duration });
  opts.current = { sparkColor, sparkSize, sparkRadius, duration };

  // keep the canvas the same size as the wrapper (sharp on retina)
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = \`\${width}px\`;
      canvas.style.height = \`\${height}px\`;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const draw = (now: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const { sparkColor, sparkSize, sparkRadius, duration } = opts.current;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.strokeStyle = sparkColor;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    sparks.current = sparks.current.filter((s) => {
      const t = (now - s.start) / duration;
      if (t >= 1) return false;
      const eased = t * (2 - t); // ease-out
      const dist = eased * sparkRadius;
      const len = sparkSize * (1 - eased);
      const cos = Math.cos(s.angle);
      const sin = Math.sin(s.angle);
      ctx.globalAlpha = 1 - t * 0.6;
      ctx.beginPath();
      ctx.moveTo(s.x + dist * cos, s.y + dist * sin);
      ctx.lineTo(s.x + (dist + len) * cos, s.y + (dist + len) * sin);
      ctx.stroke();
      return true;
    });
    ctx.globalAlpha = 1;

    frame.current = sparks.current.length ? requestAnimationFrame(draw) : 0;
  };

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const start = performance.now();
    for (let i = 0; i < sparkCount; i++) {
      sparks.current.push({ x, y, start, angle: (2 * Math.PI * i) / sparkCount });
    }
    if (!frame.current) frame.current = requestAnimationFrame(draw);
  };

  return (
    <div ref={wrapRef} onClick={handleClick} className={\`relative h-full w-full \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-10" aria-hidden="true" />
      {children}
    </div>
  );
}
`,Ma=`import { useEffect, useRef, type ReactNode } from 'react';

// marching squares: which cell edges (0 top, 1 right, 2 bottom, 3 left) each case joins
const CASES: [number, number][][] = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[3, 0], [2, 1]], [[0, 2]], [[3, 0]], [[3, 0]], [[0, 2]], [[0, 1], [3, 2]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], []];

/**
 * ContourMap — a topographic map that slowly shifts, drawn as contour
 * lines like a hiking map, with a bolder index line every few levels.
 * The cursor raises a hill under it. Canvas based, pauses off screen.
 * Uses the text colour by default. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface ContourMapProps {
  /** Line colour. 'currentColor' follows your text colour. */
  color?: string;
  /** Number of contour lines. */
  levels?: number;
  /** Px per sample. Lower is smoother and heavier. */
  detail?: number;
  speed?: number;
  lineWidth?: number;
  /** Size of the cursor hill in px, 0 = off. */
  radius?: number;
  /** Every Nth line is drawn bolder, 0 = off. */
  indexEvery?: number;
  className?: string;
  children?: ReactNode;
}

export default function ContourMap({
  color = 'currentColor',
  levels = 14,
  detail = 12,
  speed = 1,
  lineWidth = 1,
  radius = 180,
  indexEvery = 5,
  className = '',
  children,
}: ContourMapProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, levels, detail, speed, lineWidth, radius, indexEvery });
  opts.current = { color, levels, detail, speed, lineWidth, radius, indexEvery };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();
    let field = new Float32Array(0);

    const draw = () => {
      const { color, levels, detail, speed, lineWidth, radius, indexEvery } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      const cell = Math.max(4, detail);
      const cols = Math.ceil(w / cell) + 1;
      const rows = Math.ceil(h / cell) + 1;
      if (field.length < cols * rows) field = new Float32Array(cols * rows);
      const s = t * speed;
      const sig = (radius / 2) ** 2 * 2;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * cell;
          const y = j * cell;
          let v =
            0.5 +
            0.2 * Math.sin(x * 0.0058 + s * 0.13) * Math.cos(y * 0.0069 - s * 0.1) +
            0.15 * Math.sin((x * 0.6 - y) * 0.0047 + s * 0.08) +
            0.11 * Math.cos(Math.hypot(x - w * 0.3, y - h * 0.62) * 0.0085 - s * 0.16);
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            v += 0.3 * mouse.f * Math.exp(-(dx * dx + dy * dy) / sig);
          }
          field[j * cols + i] = v;
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = ink;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      const n = Math.max(2, Math.round(levels));
      for (let l = 1; l < n; l++) {
        const th = 0.12 + (l / n) * 0.82;
        const bold = indexEvery > 0 && l % indexEvery === 0;
        ctx.globalAlpha = bold ? 0.85 : 0.38;
        ctx.lineWidth = bold ? lineWidth * 1.9 : lineWidth;
        ctx.beginPath();
        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const a = field[j * cols + i];
            const b = field[j * cols + i + 1];
            const c = field[(j + 1) * cols + i + 1];
            const d = field[(j + 1) * cols + i];
            const k = (a > th ? 8 : 0) | (b > th ? 4 : 0) | (c > th ? 2 : 0) | (d > th ? 1 : 0);
            if (k === 0 || k === 15) continue;
            const x0 = i * cell;
            const y0 = j * cell;
            const edge = (e: number) => {
              if (e === 0) return [x0 + ((th - a) / (b - a)) * cell, y0];
              if (e === 1) return [x0 + cell, y0 + ((th - b) / (c - b)) * cell];
              if (e === 2) return [x0 + ((th - d) / (c - d)) * cell, y0 + cell];
              return [x0, y0 + ((th - a) / (d - a)) * cell];
            };
            for (const [e1, e2] of CASES[k]) {
              const p = edge(e1);
              const q = edge(e2);
              ctx.moveTo(p[0], p[1]);
              ctx.lineTo(q[0], q[1]);
            }
          }
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (!still) t += Math.min(64, now - last) / 1000;
      last = now;
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.08;
      draw();
      if (!still || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,Na=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

/**
 * Dock — a macOS-style dock: icons swell smoothly as the cursor passes
 * over them, with labels on hover. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface DockItem {
  icon: ReactNode;
  label?: string;
  href?: string;
  onClick?: () => void;
}

export interface DockProps {
  items?: DockItem[];
  /** Icon size at rest, in px. */
  baseSize?: number;
  /** Icon size at the cursor, in px. */
  magnification?: number;
  /** Px of influence around the cursor. */
  distance?: number;
  className?: string;
}

const ITEM =
  'group relative grid flex-none cursor-pointer place-items-center rounded-[28%] border border-white/10 bg-[linear-gradient(180deg,#232b34,#161b21)] p-0 text-[#edeff2] h-[var(--dock-base)] w-[var(--dock-base)] [transition:width_0.18s_ease-out,height_0.18s_ease-out]';
const LABEL =
  'pointer-events-none absolute bottom-[calc(100%_+_10px)] left-1/2 whitespace-nowrap rounded-[7px] bg-[#edeff2] px-[9px] py-1 text-xs font-semibold text-[#0c1014] opacity-0 [translate:-50%_4px] [transition:opacity_0.15s,translate_0.15s] group-hover:opacity-100 group-hover:[translate:-50%_0] group-focus-visible:opacity-100 group-focus-visible:[translate:-50%_0]';

export default function Dock({
  items = [],
  baseSize = 48,
  magnification = 78,
  distance = 140,
  className = '',
}: DockProps) {
  const refs = useRef<(HTMLElement | null)[]>([]);

  const size = (d: number) => {
    if (d > distance) return baseSize;
    const t = Math.cos((d / distance) * (Math.PI / 2)); // 1 at cursor → 0 at edge
    return baseSize + (magnification - baseSize) * t;
  };

  const onMove = (e: PointerEvent<HTMLElement>) => {
    refs.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const s = size(Math.abs(e.clientX - (r.left + r.width / 2)));
      el.style.width = el.style.height = \`\${s}px\`;
    });
  };

  const onLeave = () => {
    refs.current.forEach((el) => {
      if (el) el.style.width = el.style.height = \`\${baseSize}px\`;
    });
  };

  return (
    <nav
      className={\`inline-flex h-[calc(var(--dock-base)_+_20px)] items-end gap-2.5 rounded-[22px] border border-white/10 bg-[rgba(23,29,36,0.7)] px-3 py-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur-[16px] \${className}\`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ '--dock-base': \`\${baseSize}px\` } as CSSProperties}
    >
      {items.map((item, i) => {
        const content = (
          <>
            <span className="grid h-[46%] w-[46%] place-items-center [&_svg]:h-full [&_svg]:w-full">{item.icon}</span>
            {item.label && <span className={LABEL}>{item.label}</span>}
          </>
        );
        const setRef = (el: HTMLElement | null) => {
          refs.current[i] = el;
        };
        return item.href ? (
          <a key={item.label || i} ref={setRef} className={ITEM} href={item.href} onClick={item.onClick} aria-label={item.label}>
            {content}
          </a>
        ) : (
          <button key={item.label || i} ref={setRef} type="button" className={ITEM} onClick={item.onClick} aria-label={item.label}>
            {content}
          </button>
        );
      })}
    </nav>
  );
}
`,Pa=`import { useEffect, useRef, type ReactNode } from 'react';

/**
 * DotMatrix — a halftone grid of dots. A slow wave breathes through it
 * and the dots swell and part around the cursor. Canvas based, pauses
 * off screen. Uses the text colour by default, so it fits light and dark
 * themes. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface DotMatrixProps {
  /** Dot colour. 'currentColor' follows your text colour. */
  color?: string;
  /** Px between dots. */
  gap?: number;
  /** Resting dot radius in px. */
  dotSize?: number;
  /** Cursor reach in px, 0 = off. */
  radius?: number;
  wave?: boolean;
  speed?: number;
  className?: string;
  children?: ReactNode;
}

export default function DotMatrix({
  color = 'currentColor',
  gap = 22,
  dotSize = 1.4,
  radius = 150,
  wave = true,
  speed = 1,
  className = '',
  children,
}: DotMatrixProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, gap, dotSize, radius, wave, speed });
  opts.current = { color, gap, dotSize, radius, wave, speed };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const { color, gap, dotSize, radius, wave, speed } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      const cols = Math.ceil(w / gap) + 1;
      const rows = Math.ceil(h / gap) + 1;
      const ox = (w - (cols - 1) * gap) / 2;
      const oy = (h - (rows - 1) * gap) / 2;
      const cx = w / 2;
      const cy = h / 2;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          let x = ox + i * gap;
          let y = oy + j * gap;
          let a = 0.22;
          let r = dotSize;
          if (wave && !still) {
            const d = Math.hypot(x - cx, y - cy);
            const s = (Math.sin(d * 0.018 - t * 1.6 * speed) + 1) / 2;
            a += s * 0.28;
            r += s * dotSize * 0.35;
          }
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < radius) {
              const f = (1 - d / radius) ** 2 * mouse.f;
              a += f * 0.75;
              r += f * dotSize * 1.8;
              if (d > 0) {
                x += (dx / d) * f * 7;
                y += (dy / d) * f * 7;
              }
            }
          }
          ctx.globalAlpha = Math.min(1, a);
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (!still) t += Math.min(64, now - last) / 1000;
      last = now;
      // ease the cursor influence in and out
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.12;
      draw();
      if (!still || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,Fa=`import { useEffect, useRef, type ElementType } from 'react';

/**
 * ElasticLetters — every letter hangs on its own spring. The cursor
 * pushes letters out of the way and they wobble back into place.
 * Inherits your font, size and colour. Respects reduced motion.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface ElasticLettersProps {
  text?: string;
  /** Element to render, like 'h1' or 'p'. */
  as?: ElementType;
  /** Cursor reach in px. */
  radius?: number;
  /** How far letters get pushed, in px. */
  strength?: number;
  /** Spring pull, 0–1. */
  stiffness?: number;
  /** 0–1. Lower wobbles longer. */
  damping?: number;
  className?: string;
}

export default function ElasticLetters({
  text = 'Push the letters around',
  as: Tag = 'h2',
  radius = 110,
  strength = 36,
  stiffness = 0.12,
  damping = 0.8,
  className = '',
}: ElasticLettersProps) {
  const wrapRef = useRef<HTMLElement>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const opts = useRef({ radius, strength, stiffness, damping });
  opts.current = { radius, strength, stiffness, damping };

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const els = letters.current.filter((el): el is HTMLSpanElement => el !== null);
    const s = els.map(() => ({ cx: 0, cy: 0, x: 0, y: 0, vx: 0, vy: 0 }));
    const mouse = { x: -9999, y: -9999, on: false };
    let raf = 0;

    // rest centres, from layout offsets (these ignore transforms)
    const measure = () => {
      els.forEach((el, i) => {
        let x = el.offsetWidth / 2;
        let y = el.offsetHeight / 2;
        let n: HTMLElement | null = el;
        while (n && n !== wrap) {
          x += n.offsetLeft;
          y += n.offsetTop;
          n = n.offsetParent as HTMLElement | null;
        }
        s[i].cx = x;
        s[i].cy = y;
      });
    };

    const tick = () => {
      raf = 0;
      const { radius, strength, stiffness, damping } = opts.current;
      let moving = false;
      els.forEach((el, i) => {
        const p = s[i];
        let tx = 0;
        let ty = 0;
        if (mouse.on) {
          const dx = p.cx - mouse.x;
          const dy = p.cy - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < radius) {
            const f = (1 - d / radius) ** 2 * strength;
            tx = (dx / d) * f;
            ty = (dy / d) * f;
          }
        }
        p.vx = (p.vx + (tx - p.x) * stiffness) * damping;
        p.vy = (p.vy + (ty - p.y) * stiffness) * damping;
        p.x += p.vx;
        p.y += p.vy;
        if (Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(tx - p.x) + Math.abs(ty - p.y) > 0.02) moving = true;
        const rot = Math.max(-18, Math.min(18, p.vx * 1.6));
        el.style.transform = \`translate(\${p.x.toFixed(2)}px, \${p.y.toFixed(2)}px) rotate(\${rot.toFixed(2)}deg)\`;
      });
      if (moving || mouse.on) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      const reach = opts.current.radius;
      const inside = e.clientX > r.left - reach && e.clientX < r.right + reach && e.clientY > r.top - reach && e.clientY < r.bottom + reach;
      if (!inside && !mouse.on) return;
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = inside;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      els.forEach((el) => {
        el.style.transform = '';
      });
    };
  }, [text]);

  let k = 0;
  letters.current = [];
  const words = text.split(' ');

  return (
    <Tag ref={wrapRef} className={\`relative m-0 \${className}\`} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden="true">
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((ch) => {
              const i = k++;
              return (
                <span key={i} ref={(el) => {
                    letters.current[i] = el;
                  }} className="inline-block select-none will-change-transform">
                  {ch}
                </span>
              );
            })}
          </span>
          {wi < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}
`,Ia=`import { useState, type CSSProperties, type ReactNode } from 'react';

/**
 * ExpandingPanels — a row of panels where the active one opens wide and
 * the others fold into slim spines with vertical titles. Opens on hover,
 * focus or click. Stacks vertically on small screens. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface PanelItem {
  title: string;
  subtitle?: string;
  content?: ReactNode;
  /** Flat background colour. */
  color?: string;
  textColor?: string;
  /** Background image URL (gets a flat shade for readable text). */
  image?: string;
}

export interface ExpandingPanelsProps {
  items?: PanelItem[];
  defaultIndex?: number;
  trigger?: 'hover' | 'click';
  /** Height in px. */
  height?: number;
  /** Gap in px. */
  gap?: number;
  /** Ms to open. */
  duration?: number;
  className?: string;
}

export default function ExpandingPanels({
  items = [],
  defaultIndex = 0,
  trigger = 'hover',
  height = 380,
  gap = 8,
  duration = 700,
  className = '',
}: ExpandingPanelsProps) {
  const [active, setActive] = useState(defaultIndex);

  return (
    <div
      className={\`flex h-[var(--ep-height)] w-full gap-[var(--ep-gap)] max-sm:flex-col \${className}\`}
      style={{ '--ep-height': \`\${height}px\`, '--ep-gap': \`\${gap}px\`, '--ep-duration': \`\${duration}ms\` } as CSSProperties}
    >
      {items.map((item, i) => {
        const open = i === active;
        return (
          <div
            key={i}
            className="group relative min-w-[56px] flex-1 cursor-pointer overflow-hidden rounded-[18px] outline-offset-[3px] [transition:flex-grow_var(--ep-duration)_cubic-bezier(0.22,1,0.36,1)] data-[open]:grow-[5] data-[open]:cursor-default max-sm:min-h-[48px] max-sm:min-w-0 motion-reduce:!transition-none"
            data-open={open ? '' : undefined}
            role="button"
            tabIndex={0}
            aria-expanded={open}
            onMouseEnter={trigger === 'hover' ? () => setActive(i) : undefined}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(i);
              }
            }}
            style={{
              background: item.image ? \`center / cover no-repeat url(\${item.image})\` : item.color || '#1B1B18',
              color: item.textColor || '#ECE8DF',
            }}
          >
            {item.image && <span className="absolute inset-0 bg-[rgba(10,10,9,0.45)]" aria-hidden="true" />}
            <span className="absolute left-[18px] top-[18px] font-mono text-[12px] tracking-[0.12em] opacity-70 max-sm:top-1/2 max-sm:-translate-y-1/2 max-sm:group-data-[open]:top-[18px] max-sm:group-data-[open]:translate-y-0">{String(i + 1).padStart(2, '0')}</span>
            <span className="absolute bottom-[22px] left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap text-[15px] font-medium tracking-[-0.01em] [writing-mode:vertical-rl] [transition:opacity_calc(var(--ep-duration)*0.5)_ease] group-data-[open]:opacity-0 max-sm:bottom-auto max-sm:left-[56px] max-sm:top-1/2 max-sm:-translate-y-1/2 max-sm:translate-x-0 max-sm:rotate-0 max-sm:[writing-mode:horizontal-tb] motion-reduce:!transition-none" aria-hidden={open}>
              {item.title}
            </span>
            <div className="pointer-events-none absolute bottom-[22px] left-6 right-6 min-w-[240px] translate-y-3 opacity-0 [transition:opacity_calc(var(--ep-duration)*0.4)_ease,transform_calc(var(--ep-duration)*0.4)_ease] group-data-[open]:pointer-events-auto group-data-[open]:translate-y-0 group-data-[open]:opacity-100 group-data-[open]:[transition-delay:calc(var(--ep-duration)*0.35)] motion-reduce:!transition-none" aria-hidden={!open}>
              <h3 className="m-0 text-[clamp(22px,3vw,30px)] font-semibold leading-[1.05] tracking-[-0.03em]">{item.title}</h3>
              {item.subtitle && <p className="mb-0 mt-2 max-w-[36ch] text-[14px] leading-normal opacity-75">{item.subtitle}</p>}
              {item.content && <div className="mt-3.5">{item.content}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
`,La=`import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

/**
 * FollowCursor — a custom cursor for one area of your page: a dot that
 * sticks to the pointer and a ring that trails behind it. The ring grows
 * over links and buttons, and shows a label over anything with a
 * data-cursor="View" attribute. Mouse only; touch keeps the normal
 * behaviour. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface FollowCursorProps {
  children?: ReactNode;
  color?: string;
  /** Text inside the ring when it shows a label. */
  labelColor?: string;
  /** Ring diameter in px. */
  size?: number;
  /** Dot diameter in px. */
  dotSize?: number;
  /** 0–1, lower trails further behind. */
  smoothing?: number;
  hoverScale?: number;
  /** mix-blend-mode: difference, inverts what's under it. */
  blend?: boolean;
  hideCursor?: boolean;
  className?: string;
}

const TARGETS = '[data-cursor], a, button, [role="button"], input, textarea, select, label';

const PART = 'pointer-events-none absolute left-0 top-0 z-10 rounded-full opacity-0 [transition:opacity_0.25s_ease]';
// State styles, switched by data attributes the effect sets (no re-render on every move).
const STATES = \`[data-fc][data-active] [data-fc-part]{opacity:1}
[data-fc][data-hover] [data-fc-ring]{background:color-mix(in srgb,var(--fc-color) 12%,transparent)}
[data-fc][data-label] [data-fc-ring]{background:var(--fc-color)}
[data-fc][data-label] [data-fc-dot]{opacity:0}
[data-fc][data-label] [data-fc-text]{opacity:1}
[data-fc][data-blend] [data-fc-part]{mix-blend-mode:difference}
@media (pointer:fine){[data-fc][data-hide][data-active],[data-fc][data-hide][data-active] *{cursor:none!important}}\`;

export default function FollowCursor({
  children,
  color = '#ECE8DF',
  labelColor = '#121210',
  size = 34,
  dotSize = 6,
  smoothing = 0.18,
  hoverScale = 1.8,
  blend = false,
  hideCursor = true,
  className = '',
}: FollowCursorProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const opts = useRef({ smoothing, hoverScale });
  opts.current = { smoothing, hoverScale };

  useEffect(() => {
    const wrap = wrapRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!wrap || !ring || !dot || !label) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0, s: 1 };
    let scale = 1;
    let raf = 0;

    const render = () => {
      ring.style.transform = \`translate3d(\${pos.x}px, \${pos.y}px, 0) translate(-50%, -50%) scale(\${pos.s})\`;
      dot.style.transform = \`translate3d(\${target.x}px, \${target.y}px, 0) translate(-50%, -50%)\`;
    };
    const tick = () => {
      const k = still ? 1 : opts.current.smoothing;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      pos.s += (scale - pos.s) * (still ? 1 : 0.2);
      render();
      const done = Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1 && Math.abs(scale - pos.s) < 0.005;
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = wrap.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      if (!wrap.hasAttribute('data-active')) {
        // first move: jump straight to the pointer instead of flying in from a corner
        pos.x = target.x;
        pos.y = target.y;
        wrap.setAttribute('data-active', '');
      }
      const found = e.target instanceof Element ? e.target.closest(TARGETS) : null;
      const hit = found && wrap.contains(found) ? found : null;
      const text = hit ? hit.getAttribute('data-cursor') : null;
      label.textContent = text || '';
      wrap.toggleAttribute('data-hover', Boolean(hit));
      wrap.toggleAttribute('data-label', Boolean(text));
      scale = hit ? (text ? opts.current.hoverScale * 1.6 : opts.current.hoverScale) : 1;
      kick();
    };
    const onLeave = () => wrap.removeAttribute('data-active');
    const onDown = () => {
      scale *= 0.8;
      kick();
    };
    const onUp = () => {
      scale /= 0.8;
      kick();
    };

    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('pointerdown', onDown);
    wrap.addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('pointerdown', onDown);
      wrap.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={\`relative isolate \${className}\`}
      data-fc=""
      data-blend={blend ? '' : undefined}
      data-hide={hideCursor ? '' : undefined}
      style={{ '--fc-color': color, '--fc-label': labelColor, '--fc-size': \`\${size}px\`, '--fc-dot': \`\${dotSize}px\` } as CSSProperties}
    >
      <style>{STATES}</style>
      {children}
      <div
        ref={ringRef}
        data-fc-part=""
        data-fc-ring=""
        className={\`\${PART} grid h-[var(--fc-size)] w-[var(--fc-size)] place-items-center border border-[var(--fc-color)] [transition:opacity_0.25s_ease,background-color_0.25s_ease]\`}
        aria-hidden="true"
      >
        <span
          ref={labelRef}
          data-fc-text=""
          className="whitespace-nowrap font-mono text-[calc(var(--fc-size)*0.15)] uppercase tracking-[0.08em] text-[var(--fc-label)] opacity-0 [transition:opacity_0.2s_ease]"
        />
      </div>
      <div ref={dotRef} data-fc-part="" data-fc-dot="" className={\`\${PART} h-[var(--fc-dot)] w-[var(--fc-dot)] bg-[var(--fc-color)]\`} aria-hidden="true" />
    </div>
  );
}
`,Ra=`import { useEffect, useRef, type ReactNode } from 'react';

/**
 * GlyphField — a living field of ASCII glyphs. Slow interference waves
 * set how dense each character is, the cursor brightens the field around
 * it and a click sends a ripple through it. Canvas based, pauses off
 * screen. Uses the text colour by default. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface GlyphFieldProps {
  /** Glyph colour. 'currentColor' follows your text colour. */
  color?: string;
  /** Characters from light to dense. */
  chars?: string;
  /** Px per glyph. */
  cellSize?: number;
  speed?: number;
  /** Cursor reach in px, 0 = off. */
  radius?: number;
  /** Click to send a ripple. */
  ripple?: boolean;
  className?: string;
  children?: ReactNode;
}

export default function GlyphField({
  color = 'currentColor',
  chars = ' .:-=+*#%@',
  cellSize = 14,
  speed = 1,
  radius = 140,
  ripple = true,
  className = '',
  children,
}: GlyphFieldProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, chars, cellSize, speed, radius, ripple });
  opts.current = { color, chars, cellSize, speed, radius, ripple };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    const waves: { x: number; y: number; t: number }[] = []; // click ripples
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const { color, chars, cellSize, speed, radius } = opts.current;
      const set = chars.length ? chars : ' .';
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      const cell = Math.max(6, cellSize);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      ctx.font = \`\${Math.round(cell * 0.92)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace\`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      const ox = (w - cols * cell) / 2 + cell / 2;
      const oy = (h - rows * cell) / 2 + cell / 2;
      const s = t * speed;
      for (let i = waves.length - 1; i >= 0; i--) if (t - waves[i].t > 2.2) waves.splice(i, 1);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = ox + i * cell;
          const y = oy + j * cell;
          // three slow waves crossing each other
          let v =
            0.5 +
            0.22 * Math.sin(x * 0.011 + s * 0.6) * Math.cos(y * 0.013 - s * 0.45) +
            0.18 * Math.sin((x + y) * 0.006 - s * 0.8) +
            0.1 * Math.sin(Math.hypot(x - w * 0.7, y - h * 0.3) * 0.02 - s * 1.2);
          v = v * 0.75 - 0.08;
          if (radius > 0 && mouse.f > 0.001) {
            const d = Math.hypot(x - mouse.x, y - mouse.y);
            if (d < radius) v += (1 - d / radius) ** 2 * 0.85 * mouse.f;
          }
          for (const r of waves) {
            const age = t - r.t;
            const ring = age * 420;
            const d = Math.hypot(x - r.x, y - r.y) - ring;
            v += Math.exp(-(d * d) / 700) * (1 - age / 2.2) * 0.9;
          }
          if (v <= 0.02) continue;
          const k = Math.min(set.length - 1, Math.floor(Math.min(1, v) * set.length));
          const ch = set[k];
          if (ch === ' ') continue;
          ctx.globalAlpha = Math.min(1, 0.2 + v * 0.8);
          ctx.fillText(ch, x, y);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      if (!still) t += dt;
      else if (waves.length) t += dt; // ripples are user driven, so they still play
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.12;
      draw();
      if (!still || waves.length || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const local = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const onMove = (e: PointerEvent) => {
      [mouse.x, mouse.y] = local(e);
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    const onDown = (e: PointerEvent) => {
      if (!opts.current.ripple) return;
      const [x, y] = local(e);
      waves.push({ x, y, t });
      if (waves.length > 6) waves.shift();
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('pointerdown', onDown);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,za=`import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * GridBeams — a fine grid with beams of light racing along its lines.
 * Beams snap to the grid and stay inside it. Tailwind CSS (v3 or v4).
 * Zero dependencies.
 */
const KEYFRAMES = \`
@keyframes grid-beam-x{0%{transform:translateX(-160px);opacity:0}10%{opacity:1}70%{opacity:1}100%{transform:translateX(var(--gb-w,1600px));opacity:0}}
@keyframes grid-beam-y{0%{transform:translateY(-160px);opacity:0}10%{opacity:1}70%{opacity:1}100%{transform:translateY(var(--gb-h,1000px));opacity:0}}
@media (prefers-reduced-motion:reduce){[data-grid-beam]{display:none}}\`;

export interface GridBeamsProps {
  /** Grid cell size in px. */
  cellSize?: number;
  beamCount?: number;
  color?: string;
  lineColor?: string;
  speed?: number;
  className?: string;
  children?: ReactNode;
}

interface Beam {
  axis: 'x' | 'y';
  line: number;
  delay: number;
  duration: number;
  reverse: boolean;
}

const GRID =
  'absolute inset-0 -z-10 [background-image:linear-gradient(to_right,var(--gb-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--gb-line)_1px,transparent_1px)] [background-size:var(--gb-cell)_var(--gb-cell)] [-webkit-mask-image:radial-gradient(ellipse_at_center,#000_45%,transparent_95%)] [mask-image:radial-gradient(ellipse_at_center,#000_45%,transparent_95%)]';

export default function GridBeams({
  cellSize = 48,
  beamCount = 8,
  color = '#FF8A3D',
  lineColor = 'rgba(255, 255, 255, 0.06)',
  speed = 1,
  className = '',
  children,
}: GridBeamsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ cols: 0, rows: 0 });

  // count how many grid lines fit, so every beam lands on a visible line
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setSize({ cols: Math.floor(r.width / cellSize), rows: Math.floor(r.height / cellSize) });
      el.style.setProperty('--gb-w', \`\${r.width + 160}px\`);
      el.style.setProperty('--gb-h', \`\${r.height + 160}px\`);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, [cellSize]);

  const beams = useMemo<Beam[]>(() => {
    if (!size.cols || !size.rows) return [];
    return Array.from({ length: beamCount }, (_, i) => {
      const axis = i % 2 ? 'y' : 'x';
      const max = axis === 'x' ? size.rows : size.cols;
      return {
        axis,
        line: 1 + Math.floor(Math.random() * Math.max(1, max - 1)),
        delay: Math.random() * 4,
        duration: 2.5 + Math.random() * 3,
        reverse: Math.random() > 0.5,
      };
    });
  }, [beamCount, size.cols, size.rows]);

  return (
    <div
      ref={ref}
      className={\`relative isolate h-full w-full overflow-hidden \${className}\`}
      style={{ '--gb-cell': \`\${cellSize}px\`, '--gb-color': color, '--gb-line': lineColor } as CSSProperties}
    >
      <style>{KEYFRAMES}</style>
      <div className={GRID} aria-hidden="true">
        {beams.map((b, i) => {
          const x = b.axis === 'x';
          const angle = x ? (b.reverse ? 270 : 90) : b.reverse ? 0 : 180;
          return (
            <span
              key={i}
              data-grid-beam=""
              className="absolute opacity-0 shadow-[0_0_14px_1px_var(--gb-color)]"
              style={{
                ...(x ? { left: 0, top: b.line * cellSize, width: 160, height: 1.5 } : { top: 0, left: b.line * cellSize, width: 1.5, height: 160 }),
                background: \`linear-gradient(\${angle}deg, transparent, var(--gb-color))\`,
                animation: \`grid-beam-\${b.axis} \${b.duration / speed}s cubic-bezier(0.4, 0, 0.2, 1) \${b.delay / speed}s infinite \${b.reverse ? 'reverse' : 'normal'}\`,
              }}
            />
          );
        })}
      </div>
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,Ba=`import { useEffect, useRef, type ReactNode } from 'react';


/**
 * LiquidGradient — a flowing, film-grain gradient rendered on the GPU
 * with a tiny WebGL shader. Reacts softly to the cursor. Tailwind CSS. Zero dependencies.
 */
const VERT = \`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}\`;
const FRAG = \`precision highp float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uGrain;
uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform vec3 uBg;
void main(){
  vec2 p=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y);
  p+=(uMouse-.5)*.25;
  float t=uTime;
  for(int i=1;i<6;i++){
    float f=float(i);
    p.x+=.35/f*sin(f*2.2*p.y+t+.4*f);
    p.y+=.35/f*cos(f*1.8*p.x+t*.8+.6*f);
  }
  float a=.5+.5*sin(p.x*1.6+t*.7);
  float b=.5+.5*cos(p.y*1.4-t*.9);
  vec3 col=mix(uBg,uC1,smoothstep(.15,.95,a));
  col=mix(col,uC2,smoothstep(.35,1.,b)*.85);
  col=mix(col,uC3,smoothstep(.55,1.,a*b)*.9);
  float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  col+=(g-.5)*uGrain;
  gl_FragColor=vec4(col,1.);
}\`;

type RGB = [number, number, number];

const hexToRgb = (hex: string): RGB => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

export interface LiquidGradientProps {
  /** Three hex colours. */
  colors?: string[];
  /** Hex colour behind the gradient. */
  background?: string;
  speed?: number;
  /** 0 = clean, 0.15 = heavy film grain. */
  grain?: number;
  interactive?: boolean;
  className?: string;
  children?: ReactNode;
}

export default function LiquidGradient({
  colors = ['#FF8A3D', '#FF3D8B', '#7C5CFF'],
  background = '#0C1014',
  speed = 1,
  grain = 0.08,
  interactive = true,
  className = '',
  children,
}: LiquidGradientProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ colors, background, speed, grain, interactive });
  opts.current = { colors, background, speed, grain, interactive };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return; // very old browser: the CSS fallback background stays visible

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(prog, name);
    const U = {
      res: u('uRes'), time: u('uTime'), mouse: u('uMouse'), grain: u('uGrain'),
      c1: u('uC1'), c2: u('uC2'), c3: u('uC3'), bg: u('uBg'),
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener('pointermove', onMove);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let t = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const o = opts.current;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible) {
        t += dt * 0.35 * o.speed;
        if (o.interactive) {
          mouse.x += (mouse.tx - mouse.x) * 0.04;
          mouse.y += (mouse.ty - mouse.y) * 0.04;
        }
        const [c1, c2, c3] = o.colors.map(hexToRgb);
        gl.uniform2f(U.res, canvas.width, canvas.height);
        gl.uniform1f(U.time, t);
        gl.uniform2f(U.mouse, o.interactive ? mouse.x : 0.5, o.interactive ? mouse.y : 0.5);
        gl.uniform1f(U.grain, o.grain);
        gl.uniform3fv(U.c1, c1);
        gl.uniform3fv(U.c2, c2 || c1);
        gl.uniform3fv(U.c3, c3 || c1);
        gl.uniform3fv(U.bg, hexToRgb(o.background));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (!still) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={\`relative isolate h-full w-full overflow-hidden \${className}\`}
      style={{ background: \`linear-gradient(135deg, \${colors.join(', ')})\` }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 -z-10 block h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,Va=`import { useEffect, useRef, type ReactNode } from 'react';


/**
 * Magnet — pulls its children toward the cursor when the cursor
 * comes near, then springs back. Tailwind CSS. Zero dependencies.
 */
export interface MagnetProps {
  children?: ReactNode;
  /** 0 = no pull, 1 = follows the cursor. */
  strength?: number;
  /** Px around the element that activates the pull. */
  padding?: number;
  disabled?: boolean;
  className?: string;
}

export default function Magnet({
  children,
  strength = 0.35,
  padding = 80,
  disabled = false,
  className = '',
}: MagnetProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;

    const reset = () => {
      inner.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';
      inner.style.transform = 'translate3d(0, 0, 0)';
    };

    if (disabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reset();
      return;
    }

    let active = false;
    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const inside = Math.abs(dx) < rect.width / 2 + padding && Math.abs(dy) < rect.height / 2 + padding;

      if (inside) {
        active = true;
        inner.style.transition = 'transform 0.2s ease-out';
        inner.style.transform = \`translate3d(\${dx * strength}px, \${dy * strength}px, 0)\`;
      } else if (active) {
        active = false;
        reset();
      }
    };

    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
    };
  }, [strength, padding, disabled]);

  return (
    <div ref={wrapRef} className={\`relative inline-block \${className}\`}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
`,Ha=`import { useEffect, useRef, useState } from 'react';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

/** 12480.5 -> "12,480.50" with your separator and number of decimals. */
const format = (value: number, decimals: number, separator: string) => {
  const [int, frac] = Math.abs(value).toFixed(decimals).split('.');
  const grouped = int.replace(/\\B(?=(\\d{3})+$)/g, separator);
  return frac ? \`\${grouped}.\${frac}\` : grouped;
};

/**
 * NumberTicker — an odometer. Each digit rolls into place on its own
 * reel when the number scrolls into view, and rolls again whenever the
 * value changes. Inherits your font and colour. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface NumberTickerProps {
  value?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  separator?: string;
  /** Ms per reel. */
  duration?: number;
  /** Ms between reels, starting from the right. */
  stagger?: number;
  className?: string;
}

export default function NumberTicker({
  value = 12480,
  decimals = 0,
  prefix = '',
  suffix = '',
  separator = ',',
  duration = 1600,
  stagger = 70,
  className = '',
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const text = format(value, decimals, separator);
  const sign = value < 0 ? '-' : '';
  const chars = Array.from(text);
  let digitFromEnd = chars.filter((c) => c >= '0' && c <= '9').length;

  return (
    <span ref={ref} className={\`inline-flex items-baseline whitespace-nowrap leading-none tabular-nums \${className}\`} role="img" aria-label={\`\${sign}\${prefix}\${text}\${suffix}\`}>
      <span aria-hidden="true">{sign + prefix}</span>
      {chars.map((ch, i) => {
        const key = chars.length - i; // keyed from the right, so reels survive a change in length
        if (ch < '0' || ch > '9') {
          return (
            <span key={\`s\${key}\`} aria-hidden="true">
              {ch}
            </span>
          );
        }
        digitFromEnd--;
        return (
          <span key={\`d\${key}\`} className="inline-block h-[1em] overflow-hidden" aria-hidden="true">
            <span
              className="flex flex-col will-change-transform [transition-property:transform] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] motion-reduce:!transition-none"
              style={{
                transform: \`translateY(\${shown ? -Number(ch) * 10 : 0}%)\`,
                transitionDuration: \`\${duration}ms\`,
                transitionDelay: \`\${digitFromEnd * stagger}ms\`,
              }}
            >
              {DIGITS.map((d) => (
                <span key={d} className="block h-[1em] text-center leading-none">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      <span aria-hidden="true">{suffix}</span>
    </span>
  );
}
`,Ua=`import { useEffect, useRef, type ReactNode } from 'react';


/**
 * ParticleField — drifting particles that link up when close and
 * scatter away from the cursor. Canvas based. Tailwind CSS. Zero dependencies.
 */
export interface ParticleFieldProps {
  count?: number;
  color?: string;
  /** Px within which particles link up. */
  linkDistance?: number;
  speed?: number;
  /** Px around the cursor, 0 = no interaction. */
  mouseRadius?: number;
  className?: string;
  children?: ReactNode;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

export default function ParticleField({
  count = 90,
  color = '#FF8A3D',
  linkDistance = 120,
  speed = 0.4,
  mouseRadius = 140,
  className = '',
  children,
}: ParticleFieldProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, linkDistance, speed, mouseRadius });
  opts.current = { color, linkDistance, speed, mouseRadius };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let parts: Particle[] = [];
    const mouse = { x: -9999, y: -9999 };

    const seed = () => {
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: Math.random() - 0.5,
        vy: Math.random() - 0.5,
        r: Math.random() * 1.6 + 0.6,
      }));
    };
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (!parts.length) seed();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap);

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const { color, linkDistance, speed, mouseRadius } = opts.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;

      for (const p of parts) {
        if (mouseRadius > 0) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < mouseRadius && d > 0) {
            const f = (1 - d / mouseRadius) * 1.6;
            p.x += (dx / d) * f;
            p.y += (dy / d) * f;
          }
        }
        p.x += p.vx * speed;
        p.y += p.vy * speed;
        if (p.x < 0) p.x += w;
        if (p.x > w) p.x -= w;
        if (p.y < 0) p.y += h;
        if (p.y > h) p.y -= h;
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < parts.length; i++) {
        const a = parts[i];
        for (let j = i + 1; j < parts.length; j++) {
          const b = parts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDistance) {
            ctx.globalAlpha = (1 - d / linkDistance) * 0.35;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 0.9;
      for (const p of parts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [count]);

  return (
    <div ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,Wa=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * RotatingText — cycles through words with a staggered letter roll
 * and a smooth width change. Tailwind CSS (v3 or v4). Zero dependencies.
 */
const KEYFRAMES = \`@keyframes rotating-text-in{from{transform:translateY(110%);opacity:0;filter:blur(6px)}to{transform:none;opacity:1;filter:none}}
@media (prefers-reduced-motion:reduce){[data-rotating-char]{animation:none!important}}\`;

export interface RotatingTextProps {
  words?: string[];
  /** Ms each word stays. */
  interval?: number;
  /** Ms between letters. */
  stagger?: number;
  className?: string;
}

export default function RotatingText({
  words = ['websites', 'products', 'brands'],
  interval = 2200,
  stagger = 30,
  className = '',
}: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState('auto');
  const measureRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (words.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  useLayoutEffect(() => {
    if (measureRef.current) setWidth(\`\${measureRef.current.offsetWidth}px\`);
  }, [index, words]);

  const word = words[index % words.length] || '';

  return (
    <span
      className={\`relative inline-flex overflow-hidden pb-[0.08em] align-bottom [transition:width_0.5s_cubic-bezier(0.2,0.8,0.2,1)] \${className}\`}
      style={{ width }}
      aria-live="polite"
    >
      <style>{KEYFRAMES}</style>
      <span ref={measureRef} className="pointer-events-none invisible absolute whitespace-pre" aria-hidden="true">
        {word}
      </span>
      <span key={index} className="inline-flex whitespace-pre" aria-label={word}>
        {Array.from(word).map((ch, i) => (
          <span
            key={i}
            aria-hidden="true"
            data-rotating-char=""
            className="inline-block"
            style={{ animation: \`rotating-text-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) \${i * stagger}ms both\` }}
          >
            {ch === ' ' ? '\xA0' : ch}
          </span>
        ))}
      </span>
    </span>
  );
}
`,Ga=`import { useCallback, useEffect, useRef, useState, type ElementType } from 'react';


/**
 * ScrambleText — text that decrypts itself, left to right, out of random
 * glyphs. Plays when it scrolls into view and/or on hover. Tailwind CSS. Zero dependencies.
 */
export interface ScrambleTextProps {
  text?: string;
  trigger?: 'view' | 'hover' | 'both';
  /** Ms per frame. */
  speed?: number;
  /** Random frames before each letter settles. */
  scramble?: number;
  characters?: string;
  as?: ElementType;
  className?: string;
}

export default function ScrambleText({
  text = 'Decrypting the future',
  trigger = 'both',
  speed = 30,
  scramble = 6,
  characters = '!<>-_\\\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
  as: Tag = 'span',
  className = '',
}: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const [out, setOut] = useState(text);

  const play = useCallback(() => {
    clearInterval(timer.current);
    let frame = 0;
    const total = text.length + scramble;
    timer.current = setInterval(() => {
      const settled = Math.max(0, frame - scramble);
      setOut(
        Array.from(text)
          .map((ch, i) => {
            if (ch === ' ' || i < settled) return ch;
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join(''),
      );
      if (frame++ >= total) {
        clearInterval(timer.current);
        setOut(text);
      }
    }, speed);
  }, [text, speed, scramble, characters]);

  useEffect(() => {
    setOut(text);
    if (trigger === 'hover') return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        play();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer.current);
    };
  }, [text, trigger, play]);

  return (
    <Tag ref={ref} aria-label={text} className={\`inline-block whitespace-pre-wrap tabular-nums \${className}\`} onMouseEnter={trigger !== 'view' ? play : undefined}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
}
`,Ka=`import { useEffect, useRef, type CSSProperties, type ElementType, type RefObject } from 'react';

/**
 * ScrollHighlight — a paragraph that lights up word by word as you
 * scroll through it. One CSS variable drives every word, so it stays
 * smooth even for long text. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface ScrollHighlightProps {
  text?: string;
  dimOpacity?: number;
  /** Where it starts, as a fraction of viewport height. */
  start?: number;
  /** Where it finishes. */
  end?: number;
  /** Optional ref to a scrolling element (defaults to the page). */
  scrollContainer?: RefObject<HTMLElement | null>;
  as?: ElementType;
  className?: string;
}

const WORD = 'opacity-[clamp(var(--sh-dim),calc(var(--sh-p)*var(--sh-n)_-_var(--i)),1)] [transition:opacity_0.15s_linear] motion-reduce:opacity-100';

export default function ScrollHighlight({
  text = 'Great interfaces feel inevitable. Every pixel earns its place, every motion has a reason.',
  dimOpacity = 0.15,
  start = 0.85,
  end = 0.35,
  scrollContainer,
  as: Tag = 'p',
  className = '',
}: ScrollHighlightProps) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(/\\s+/);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const scroller: HTMLElement | Window = scrollContainer?.current || window;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const box = scroller === window ? { top: 0, height: window.innerHeight } : (scroller as HTMLElement).getBoundingClientRect();
      const from = box.top + box.height * start;
      const to = box.top + box.height * end - r.height;
      const p = Math.min(1, Math.max(0, (from - r.top) / (from - to)));
      el.style.setProperty('--sh-p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollContainer, start, end]);

  return (
    <Tag ref={ref} className={\`m-0 \${className}\`} style={{ '--sh-p': 0, '--sh-n': words.length, '--sh-dim': dimOpacity } as CSSProperties}>
      {words.map((w, i) => (
        <span key={i} className={WORD} style={{ '--i': i } as CSSProperties}>
          {w}{' '}
        </span>
      ))}
    </Tag>
  );
}
`,qa=`import type { CSSProperties } from 'react';

/**
 * ShinyText — a light sweep that glides across text on a loop.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */
const KEYFRAMES = \`@keyframes shiny-text-sweep{from{background-position:100% 0}to{background-position:0% 0}}
@media (prefers-reduced-motion:reduce){[data-shiny-text]{animation:none!important}}\`;

export interface ShinyTextProps {
  text?: string;
  /** Seconds per sweep. */
  speed?: number;
  baseColor?: string;
  shineColor?: string;
  disabled?: boolean;
  className?: string;
}

export default function ShinyText({
  text = 'Shiny text',
  speed = 3,
  baseColor = '#8A93A0',
  shineColor = '#FFFFFF',
  disabled = false,
  className = '',
}: ShinyTextProps) {
  return (
    <span
      data-shiny-text=""
      className={\`inline-block bg-clip-text bg-no-repeat text-transparent [-webkit-background-clip:text] [background-image:linear-gradient(110deg,var(--shiny-base)_0%,var(--shiny-base)_40%,var(--shiny-shine)_50%,var(--shiny-base)_60%,var(--shiny-base)_100%)] [background-size:250%_100%] \${className}\`}
      style={{
        ...({ '--shiny-base': baseColor, '--shiny-shine': shineColor } as CSSProperties),
        ...(disabled ? { backgroundPosition: '0 0' } : { animation: \`shiny-text-sweep \${speed}s linear infinite\` }),
      }}
    >
      <style>{KEYFRAMES}</style>
      {text}
    </span>
  );
}
`,Ja=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

const CHARSET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:!?-&/';

// keyframes and the hinge seam can't be written as utilities
const STYLES = \`[data-sf-tile]::after{content:'';position:absolute;left:0;right:0;top:50%;height:1px;margin-top:-.5px;background:rgba(0,0,0,.55);z-index:3}
[data-sf-leaf=top]{animation:split-flap-fall calc(var(--sf-step)/2) ease-in both}
[data-sf-leaf=bottom]{transform:rotateX(90deg);animation:split-flap-land calc(var(--sf-step)/2) ease-out calc(var(--sf-step)/2) both}
@keyframes split-flap-fall{from{transform:rotateX(0)}to{transform:rotateX(-90deg)}}
@keyframes split-flap-land{from{transform:rotateX(90deg)}to{transform:rotateX(0)}}
@media (prefers-reduced-motion:reduce){[data-sf-leaf]{display:none}}\`;

const HALF = 'absolute inset-x-0 h-1/2 overflow-hidden bg-[var(--sf-tile)] text-[var(--sf-text)] [backface-visibility:hidden]';
const TOP = \`\${HALF} top-0 origin-bottom rounded-t-[0.09em]\`;
const BOTTOM = \`\${HALF} bottom-0 origin-top rounded-b-[0.09em]\`;
const GLYPH = 'absolute inset-x-0 h-[1.22em] whitespace-pre text-center leading-[1.22em]';

/** One tile. It steps through the alphabet until it shows its target. */
function Flap({ target, stepMs }: { target: string; stepMs: number }) {
  const [cur, setCur] = useState(' ');
  const [prev, setPrev] = useState(' ');
  const [n, setN] = useState(0);

  useEffect(() => {
    if (cur === target) return undefined;
    const id = setTimeout(() => {
      const i = CHARSET.indexOf(cur);
      const jump = i < 0 || CHARSET.indexOf(target) < 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const next = jump ? target : CHARSET[(i + 1) % CHARSET.length];
      setPrev(cur);
      setCur(next);
      setN((x) => x + 1);
    }, stepMs);
    return () => clearTimeout(id);
  }, [cur, target, stepMs]);

  return (
    <span data-sf-tile="" className="relative inline-block h-[1.22em] w-[0.82em] [perspective:3em]">
      <span className={TOP}>
        <span className={GLYPH}>{cur}</span>
      </span>
      <span className={BOTTOM}>
        <span className={\`\${GLYPH} -top-[0.61em]\`}>{prev}</span>
      </span>
      {n > 0 && (
        <>
          <span key={\`t\${n}\`} data-sf-leaf="top" className={\`\${TOP} z-[2]\`}>
            <span className={GLYPH}>{prev}</span>
          </span>
          <span key={\`b\${n}\`} data-sf-leaf="bottom" className={\`\${BOTTOM} z-[2]\`}>
            <span className={\`\${GLYPH} -top-[0.61em]\`}>{cur}</span>
          </span>
        </>
      )}
    </span>
  );
}

/**
 * SplitFlap — an airport departure board. Each tile flips through the
 * alphabet, one leaf at a time, until it lands on its letter, then the
 * board moves on to the next word. Starts when it scrolls into view.
 * Font size sets the tile size. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface SplitFlapProps {
  /** Words to show in turn. Letters, digits and . , : ! ? - & / flip; anything else just appears. */
  words?: string[];
  /** Ms a word stays after it lands. */
  interval?: number;
  /** Ms per flip. */
  stepMs?: number;
  /** Number of tiles. 0 fits the longest word. */
  length?: number;
  tileColor?: string;
  textColor?: string;
  className?: string;
}

export default function SplitFlap({
  words = ['DEPARTING', 'ON TIME', 'BOARDING'],
  interval = 3200,
  stepMs = 60,
  length = 0,
  tileColor = '#1B1B18',
  textColor = '#ECE8DF',
  className = '',
}: SplitFlapProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const list = words.length ? words.map((w) => String(w).toUpperCase()) : [''];
  const size = length || Math.max(...list.map((w) => w.length));
  const word = list[index % list.length];
  const shown = (active ? word : '').padEnd(size, ' ').slice(0, size);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active || list.length < 2) return undefined;
    // the longest a tile can take to land, plus the hold
    const id = setTimeout(() => setIndex((i) => (i + 1) % list.length), CHARSET.length * stepMs + interval);
    return () => clearTimeout(id);
  }, [active, index, list.length, stepMs, interval]);

  return (
    <span
      ref={ref}
      className={\`inline-block font-mono font-semibold leading-none \${className}\`}
      style={{ '--sf-tile': tileColor, '--sf-text': textColor, '--sf-step': \`\${stepMs}ms\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <span className="sr-only" aria-live="polite">
        {word}
      </span>
      <span className="inline-flex gap-[0.08em]" aria-hidden="true">
        {Array.from(shown).map((c, i) => (
          <Flap key={i} target={c} stepMs={stepMs} />
        ))}
      </span>
    </span>
  );
}
`,Ya=`import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

/**
 * SplitText — reveals text letter-by-letter (or word-by-word)
 * when it scrolls into view. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface SplitTextProps {
  text?: string;
  splitBy?: 'chars' | 'words';
  /** Ms between each piece. */
  delay?: number;
  /** Ms for each piece. */
  duration?: number;
  from?: 'bottom' | 'top' | 'blur';
  threshold?: number;
  as?: ElementType;
  className?: string;
}

const HIDDEN = {
  bottom: 'opacity-0 [transform:translateY(0.6em)]',
  top: 'opacity-0 [transform:translateY(-0.6em)]',
  blur: 'opacity-0 [filter:blur(10px)] [transform:scale(1.15)]',
};
const SHOWN = 'opacity-100 [filter:none] [transform:none]';
const PIECE =
  'inline-block [transition-property:opacity,transform,filter] [transition-timing-function:cubic-bezier(0.2,0.65,0.3,1)] [will-change:opacity,transform] motion-reduce:opacity-100 motion-reduce:[filter:none] motion-reduce:[transform:none] motion-reduce:[transition:none]';

export default function SplitText({
  text = 'Hello, CoderGallery!',
  splitBy = 'chars',
  delay = 35,
  duration = 700,
  from = 'bottom',
  threshold = 0.2,
  as: Tag = 'p',
  className = '',
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  let index = 0;
  const piece = (content: ReactNode, key: string | number) => (
    <span
      key={key}
      className={\`\${PIECE} \${visible ? SHOWN : HIDDEN[from]}\`}
      style={{ transitionDelay: \`\${index++ * delay}ms\`, transitionDuration: \`\${duration}ms\` }}
    >
      {content}
    </span>
  );

  const words = text.split(' ');

  return (
    <Tag ref={ref} aria-label={text} className={\`m-0 \${className}\`}>
      {words.map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="inline-block whitespace-nowrap">
            {splitBy === 'words' ? piece(word, w) : Array.from(word).map((char, c) => piece(char, \`\${w}-\${c}\`))}
          </span>
          {w < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}
`,Xa=`import { useRef, type CSSProperties, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';

/**
 * SpotlightCard — a card with a soft glow that follows the cursor,
 * plus a matching border highlight. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  spotlightColor?: string;
  /** Glow diameter in px. */
  size?: number;
  className?: string;
}

const GLOW =
  'pointer-events-none absolute inset-0 -z-10 opacity-0 [transition:opacity_0.4s_ease] group-hover:opacity-100 [background:radial-gradient(calc(var(--spot-size)/2)_circle_at_var(--spot-x)_var(--spot-y),var(--spot-color),transparent_100%)]';
const EDGE =
  'pointer-events-none absolute inset-0 rounded-[inherit] p-px opacity-0 [transition:opacity_0.4s_ease] group-hover:opacity-100 [background:radial-gradient(calc(var(--spot-size)/3)_circle_at_var(--spot-x)_var(--spot-y),var(--spot-color),transparent_100%)] [filter:saturate(2)_brightness(1.6)] [-webkit-mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [-webkit-mask-composite:xor] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude]';

export default function SpotlightCard({
  children,
  spotlightColor = 'rgba(255, 138, 61, 0.22)',
  size = 380,
  className = '',
  style,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', \`\${e.clientX - rect.left}px\`);
    el.style.setProperty('--spot-y', \`\${e.clientY - rect.top}px\`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      className={\`group relative isolate overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#12171d] p-7 \${className}\`}
      {...rest}
      style={{ '--spot-x': '50%', '--spot-y': '50%', ...style, '--spot-color': spotlightColor, '--spot-size': \`\${size}px\` } as CSSProperties}
    >
      {/* soft glow */}
      <span className={GLOW} aria-hidden="true" />
      {children}
      {/* border highlight */}
      <span className={EDGE} aria-hidden="true" />
    </div>
  );
}
`,Za=`import { Children, useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';

/**
 * StackScroll — cards pin to the top as you scroll and pile up like a
 * deck: each new card slides over the last one, which shrinks and dims
 * a touch. Pure CSS sticky positioning, with a little JavaScript for the
 * depth. Your children are the cards. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface StackScrollProps {
  children?: ReactNode;
  /** Px from the top where the first card pins. */
  top?: number;
  /** Px each next card pins lower, so the edges peek out. */
  offset?: number;
  /** Px of scrolling between cards. */
  gap?: number;
  /** How much a card shrinks for each card on top of it. */
  scaleStep?: number;
  /** How much a card darkens for each card on top of it. */
  dim?: number;
  /** Optional scrolling element (defaults to the page). */
  scrollContainer?: RefObject<HTMLElement | null>;
  className?: string;
}

export default function StackScroll({
  children,
  top = 80,
  offset = 14,
  gap = 120,
  scaleStep = 0.05,
  dim = 0.12,
  scrollContainer,
  className = '',
}: StackScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const cards = Children.toArray(children);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const box = scrollContainer?.current;
    const scroller: HTMLElement | Window = box || window;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const items = Array.from(list.children) as HTMLElement[];
      const boxTop = box ? box.getBoundingClientRect().top : 0;
      // how far each card has slid over the one before it (0 to 1)
      const arrive = items.map((el, j) => {
        if (j === 0) return 0;
        const prev = items[j - 1].getBoundingClientRect();
        const pin = boxTop + top + (j - 1) * offset;
        const from = pin + prev.height;
        const to = pin + offset;
        const t = el.getBoundingClientRect().top;
        return Math.min(1, Math.max(0, (from - t) / Math.max(1, from - to)));
      });
      let above = 0;
      for (let i = items.length - 1; i >= 0; i--) {
        const card = items[i].firstElementChild as HTMLElement | null;
        card?.style.setProperty('--ss-scale', String(1 - above * scaleStep));
        card?.style.setProperty('--ss-dim', String(Math.max(0, 1 - above * dim)));
        above += arrive[i];
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    if (still) return undefined;
    update();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollContainer, top, offset, scaleStep, dim, cards.length]);

  return (
    <div ref={ref} className={\`flex flex-col gap-[var(--ss-gap)] \${className}\`} style={{ '--ss-gap': \`\${gap}px\` } as CSSProperties}>
      {cards.map((card, i) => (
        <div key={i} className="sticky" style={{ top: \`\${top + i * offset}px\` }}>
          <div className="origin-top overflow-hidden rounded-[22px] shadow-[0_-12px_40px_-24px_rgba(0,0,0,0.5)] will-change-transform [filter:brightness(var(--ss-dim,1))] [transform:scale(var(--ss-scale,1))]">{card}</div>
        </div>
      ))}
    </div>
  );
}
`,Qa=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

export interface TactileKey {
  label: string;
  /** KeyboardEvent.code or .key to match, like 'Space' or 'Enter'. Defaults to the label. */
  code?: string;
  /** Width in key units. */
  width?: number;
  /** Accessible name, if the label is a symbol. */
  aria?: string;
}

const norm = (k: string | TactileKey): TactileKey => (typeof k === 'string' ? { label: k } : k);
const toggle = (s: Set<number>, i: number, on: boolean) => {
  if (s.has(i) === on) return s;
  const next = new Set(s);
  if (on) next.add(i);
  else next.delete(i);
  return next;
};
// the side wall, dished cap and pressed state live on data attributes
const STYLES = \`[data-tk-key]{box-shadow:0 var(--tk-depth) 0 var(--tk-side),0 calc(var(--tk-depth) + 4px) 14px rgba(0,0,0,.28);transition:transform 90ms cubic-bezier(.3,.7,.4,1.4),box-shadow 90ms cubic-bezier(.3,.7,.4,1.4);-webkit-tap-highlight-color:transparent}
[data-tk-key]::before{content:'';position:absolute;inset:8%;border-radius:calc(var(--tk-size)*.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -1px 0 rgba(0,0,0,.08);pointer-events:none}
[data-tk-key][data-down]{transform:translateY(calc(var(--tk-depth) - 1px));box-shadow:0 1px 0 var(--tk-side),0 2px 5px rgba(0,0,0,.25);transition-duration:40ms}
@media (prefers-reduced-motion:reduce){[data-tk-key]{transition:none}}\`;

const matches = (k: TactileKey, e: KeyboardEvent) => (k.code ? k.code === e.code || k.code === e.key : k.label.toLowerCase() === e.key.toLowerCase());

/**
 * TactileKeys — chunky 3D keycaps that press down when you click them
 * or type the matching key on your keyboard. Flat colours, a solid side
 * wall and a soft drop shadow. Pass strings, or objects with a label,
 * a key code and a width in key units. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface TactileKeysProps {
  keys?: (string | TactileKey)[];
  /** Px for a 1-unit key. */
  size?: number;
  /** Px of side wall. */
  depth?: number;
  gap?: number;
  color?: string;
  textColor?: string;
  /** Side wall colour. Defaults to a darker shade of color. */
  sideColor?: string;
  /** Press along with the real keyboard. */
  keyboard?: boolean;
  /** Called with the key's code or label on each press. */
  onPress?: ((key: string) => void) | null;
  className?: string;
}

export default function TactileKeys({
  keys = ['C', 'O', 'D', 'E'],
  size = 64,
  depth = 7,
  gap = 10,
  color = '#ECE8DF',
  textColor = '#121210',
  sideColor = '',
  keyboard = true,
  onPress = null,
  className = '',
}: TactileKeysProps) {
  const list = keys.map(norm);
  const [down, setDown] = useState<Set<number>>(() => new Set());
  const live = useRef({ list, onPress });
  live.current = { list, onPress };

  const press = (i: number, on: boolean) => setDown((s) => toggle(s, i, on));

  useEffect(() => {
    if (!keyboard) return undefined;
    const set = (i: number, on: boolean) => setDown((s) => toggle(s, i, on));
    const onDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const { list, onPress } = live.current;
      list.forEach((k, i) => {
        if (matches(k, e)) {
          set(i, true);
          onPress?.(k.code ?? k.label);
        }
      });
    };
    const onUp = (e: KeyboardEvent) => live.current.list.forEach((k, i) => matches(k, e) && set(i, false));
    const clear = () => setDown(new Set());
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', clear);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', clear);
    };
  }, [keyboard]);

  return (
    <div
      className={\`inline-flex flex-wrap gap-[var(--tk-gap)] pb-[var(--tk-depth)] \${className}\`}
      style={{
        '--tk-size': \`\${size}px\`,
        '--tk-depth': \`\${depth}px\`,
        '--tk-gap': \`\${gap}px\`,
        '--tk-color': color,
        '--tk-text': textColor,
        '--tk-side': sideColor || \`color-mix(in srgb, \${color} 68%, #000)\`,
      } as CSSProperties}
    >
      <style>{STYLES}</style>
      {list.map((k, i) => (
        <button
          key={i}
          type="button"
          data-tk-key=""
          className="relative h-[var(--tk-size)] cursor-pointer touch-manipulation rounded-[calc(var(--tk-size)*0.2)] border-0 bg-[var(--tk-color)] p-0 text-[length:calc(var(--tk-size)*0.34)] font-semibold text-[var(--tk-text)] [font-family:inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--tk-color)] focus-visible:outline-offset-[calc(var(--tk-depth)_+_3px)]"
          data-down={down.has(i) || undefined}
          style={{ width: \`calc(var(--tk-size) * \${k.width ?? 1} + var(--tk-gap) * \${(k.width ?? 1) - 1})\` }}
          aria-label={k.aria ?? k.label}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            press(i, true);
            onPress?.(k.code ?? k.label);
          }}
          onPointerUp={() => press(i, false)}
          onPointerCancel={() => press(i, false)}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
              press(i, true);
              onPress?.(k.code ?? k.label);
            }
          }}
          onKeyUp={(e) => (e.key === 'Enter' || e.key === ' ') && press(i, false)}
        >
          <span className="relative grid h-full select-none place-items-center">{k.label}</span>
        </button>
      ))}
    </div>
  );
}
`,$a=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

// "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output
type Row = { kind: 'cmd' | 'ok' | 'dim' | 'out'; text: string };

const KEYFRAMES = \`@keyframes terminal-blink{50%{opacity:0}}
[data-term-caret]{animation:terminal-blink 1s steps(1) infinite}
@media (prefers-reduced-motion:reduce){[data-term-caret]{animation:none}}\`;

const LINE = { cmd: '', ok: 'text-[var(--term-accent)]', dim: 'opacity-[0.45]', out: 'opacity-[0.78]' };

const parse = (line: string): Row => {
  if (line.startsWith('$ ')) return { kind: 'cmd', text: line.slice(2) };
  if (line.startsWith('✓ ')) return { kind: 'ok', text: line.slice(2) };
  if (line.startsWith('# ')) return { kind: 'dim', text: line.slice(2) };
  return { kind: 'out', text: line };
};

/**
 * Terminal — a terminal window that replays a session. Commands type
 * themselves out letter by letter, output lands line by line, then it
 * loops. Starts when it scrolls into view. Space for every line is kept
 * from the start, so nothing jumps. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface TerminalProps {
  /** Session lines. "$ " starts a command, "✓ " a success line, "# " a quiet note. */
  lines?: string[];
  title?: string;
  prompt?: string;
  /** Ms per letter. */
  typeSpeed?: number;
  /** Ms between lines. */
  lineDelay?: number;
  loop?: boolean;
  /** Prompt and success colour. */
  accent?: string;
  className?: string;
}

export default function Terminal({
  lines = [
    '$ npm create vite@latest my-app',
    '# Scaffolding project in ./my-app',
    '$ cd my-app && npm install',
    'added 214 packages in 6s',
    '$ npm run dev',
    '✓ ready in 312 ms',
    '# Local: http://localhost:5173/',
  ],
  title = 'zsh',
  prompt = '$',
  typeSpeed = 42,
  lineDelay = 420,
  loop = true,
  accent = '#B3C7A6',
  className = '',
}: TerminalProps) {
  const rows = lines.map(parse);
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [line, setLine] = useState(0); // lines fully shown
  const [chars, setChars] = useState(0); // letters typed of the current command
  const [still, setStill] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    const id = setTimeout(() => setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches));
    return () => {
      io.disconnect();
      clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    if (!active || still) return undefined;
    let id: ReturnType<typeof setTimeout> | undefined;
    if (line >= lines.length) {
      if (loop)
        id = setTimeout(() => {
          setLine(0);
          setChars(0);
        }, 2600);
    } else {
      const row = parse(lines[line]);
      if (row.kind === 'cmd' && chars < row.text.length) {
        id = setTimeout(() => setChars((c) => c + 1), typeSpeed * (0.6 + Math.random() * 0.8));
      } else {
        id = setTimeout(
          () => {
            setLine((l) => l + 1);
            setChars(0);
          },
          row.kind === 'cmd' ? lineDelay * 1.4 : lineDelay,
        );
      }
    }
    return () => clearTimeout(id);
  }, [active, still, line, chars, lines, loop, typeSpeed, lineDelay]);

  const done = still ? rows.length : line;

  return (
    <div ref={ref} className={\`w-full max-w-[640px] overflow-hidden rounded-[14px] border border-[#ECE8DF]/[0.12] bg-[#1B1B18] text-left text-[#ECE8DF] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)] \${className}\`} style={{ '--term-accent': accent } as CSSProperties}>
      <style>{KEYFRAMES}</style>
      <div className="relative flex h-[38px] items-center border-b border-[#ECE8DF]/[0.08] px-[14px]">
        <span className="flex gap-[7px]" aria-hidden="true">
          <i className="h-[11px] w-[11px] rounded-full bg-[#ECE8DF]/[0.16]" />
          <i className="h-[11px] w-[11px] rounded-full bg-[#ECE8DF]/[0.16]" />
          <i className="h-[11px] w-[11px] rounded-full bg-[#ECE8DF]/[0.16]" />
        </span>
        <span className="absolute left-1/2 -translate-x-1/2 font-mono text-[12px] font-medium leading-none tracking-[0.04em] opacity-50">{title}</span>
      </div>
      <pre className="sr-only">{lines.join('\\n')}</pre>
      <div className="px-5 pb-[22px] pt-[18px] font-mono text-[13.5px] leading-[1.75]" aria-hidden="true">
        {rows.map((row, i) => {
          const shown = i < done || (i === done && row.kind === 'cmd' && active);
          const text = i === done && row.kind === 'cmd' ? row.text.slice(0, chars) : row.text;
          const caret = !still && active && i === done && row.kind === 'cmd';
          return (
            <div key={i} className={\`flex min-h-[1.75em] gap-[0.7em] whitespace-pre-wrap break-words \${LINE[row.kind]} \${shown ? '' : 'invisible'}\`}>
              {row.kind === 'cmd' && <span className="text-[var(--term-accent)]">{prompt}</span>}
              {row.kind === 'ok' && <span className="text-[var(--term-accent)]">✓</span>}
              <span>{text}</span>
              {caret && <span data-term-caret="" className="-ml-[0.55em] inline-block h-[1.2em] w-[0.6em] self-center bg-current opacity-[0.85]" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
`,eo=`import { useEffect, useRef, type ReactNode } from 'react';

/**
 * TileTrail — a quiet grid that lights up tile by tile under the
 * cursor and fades back behind it, like a trail of mosaic pieces.
 * Fast moves fill every tile on the way, so the trail never breaks.
 * Canvas based, idle when nothing moves. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface TileTrailProps {
  /** Tile colour. 'currentColor' follows your text colour. */
  color?: string;
  /** Px per tile. */
  cellSize?: number;
  /** Px between tiles. */
  gap?: number;
  /** Ms a tile takes to fade. */
  duration?: number;
  /** Tiles lit around the cursor. 1 = just the one under it. */
  brush?: number;
  /** Faint grid lines. */
  grid?: boolean;
  className?: string;
  children?: ReactNode;
}

export default function TileTrail({
  color = 'currentColor',
  cellSize = 32,
  gap = 3,
  duration = 900,
  brush = 1,
  grid = true,
  className = '',
  children,
}: TileTrailProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, cellSize, gap, duration, brush, grid });
  const redraw = useRef<(() => void) | null>(null);
  opts.current = { color, cellSize, gap, duration, brush, grid };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    const lit = new Map<string, number>(); // "i,j" -> time lit
    let lastPt: [number, number] | null = null;

    const draw = () => {
      const { color, cellSize, gap, duration, grid } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      const now = performance.now();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;
      ctx.strokeStyle = ink;
      if (grid) {
        ctx.globalAlpha = 0.07;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = cellSize; x < w; x += cellSize) {
          ctx.moveTo(Math.round(x) + 0.5, 0);
          ctx.lineTo(Math.round(x) + 0.5, h);
        }
        for (let y = cellSize; y < h; y += cellSize) {
          ctx.moveTo(0, Math.round(y) + 0.5);
          ctx.lineTo(w, Math.round(y) + 0.5);
        }
        ctx.stroke();
      }
      for (const [key, t0] of lit) {
        const age = (now - t0) / duration;
        if (age >= 1) {
          lit.delete(key);
          continue;
        }
        const [i, j] = key.split(',').map(Number);
        const k = 1 - age;
        const inset = gap / 2 + age * cellSize * 0.18; // tiles shrink a little as they fade
        ctx.globalAlpha = k * k * 0.9;
        ctx.fillRect(i * cellSize + inset, j * cellSize + inset, cellSize - inset * 2, cellSize - inset * 2);
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      raf = 0;
      draw();
      if (lit.size) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const light = (x: number, y: number) => {
      const { cellSize, brush } = opts.current;
      const ci = Math.floor(x / cellSize);
      const cj = Math.floor(y / cellSize);
      const r = Math.max(0, Math.round(brush) - 1);
      const now = performance.now();
      for (let dj = -r; dj <= r; dj++)
        for (let di = -r; di <= r; di++) {
          if (di * di + dj * dj > r * r + r) continue;
          lit.set(\`\${ci + di},\${cj + dj}\`, now);
        }
    };

    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      // fill in every tile between this event and the last one
      if (lastPt) {
        const steps = Math.ceil(Math.hypot(x - lastPt[0], y - lastPt[1]) / (opts.current.cellSize / 2));
        for (let s = 1; s < steps; s++) light(lastPt[0] + ((x - lastPt[0]) * s) / steps, lastPt[1] + ((y - lastPt[1]) * s) / steps);
      }
      light(x, y);
      lastPt = [x, y];
      start();
    };
    const onLeave = () => {
      lastPt = null;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    redraw.current = draw;
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      redraw.current = null;
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // redraw the grid when its look changes while idle
  useEffect(() => {
    const id = requestAnimationFrame(() => redraw.current?.());
    return () => cancelAnimationFrame(id);
  }, [color, cellSize, grid]);

  return (
    <div ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,to=`import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

/**
 * TiltCard — a 3D card that tilts toward the cursor with a moving
 * glare. Children marked with className="tilt-pop" float above it.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface TiltCardProps {
  children?: ReactNode;
  /** Degrees. */
  maxTilt?: number;
  scale?: number;
  glare?: boolean;
  glareOpacity?: number;
  className?: string;
}

const CARD =
  'group relative rounded-[20px] [will-change:transform] [transform-style:preserve-3d] [transform:rotateX(var(--tilt-x))_rotateY(var(--tilt-y))_scale(var(--tilt-scale))] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)] data-[active=true]:[transition:transform_0.12s_ease-out] [&_.tilt-pop]:[transform:translateZ(40px)] motion-reduce:[transform:none]';
const GLARE =
  'pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-overlay [transition:opacity_0.4s] group-data-[active=true]:opacity-100 [background:radial-gradient(circle_at_var(--glare-x,50%)_var(--glare-y,50%),rgba(255,255,255,var(--glare-opacity)),transparent_55%)]';

export default function TiltCard({
  children,
  maxTilt = 12,
  scale = 1.03,
  glare = true,
  glareOpacity = 0.35,
  className = '',
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0 → 1
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--tilt-x', \`\${(0.5 - py) * maxTilt * 2}deg\`);
    el.style.setProperty('--tilt-y', \`\${(px - 0.5) * maxTilt * 2}deg\`);
    el.style.setProperty('--glare-x', \`\${px * 100}%\`);
    el.style.setProperty('--glare-y', \`\${py * 100}%\`);
    el.style.setProperty('--tilt-scale', String(scale));
    if (!active) setActive(true);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--tilt-scale', '1');
    setActive(false);
  };

  return (
    <div className={\`inline-block [perspective:900px] \${className}\`}>
      <div
        ref={ref}
        data-active={active}
        className={CARD}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ '--tilt-x': '0deg', '--tilt-y': '0deg', '--tilt-scale': 1, '--glare-opacity': glareOpacity } as CSSProperties}
      >
        {children}
        {glare && <span className={GLARE} aria-hidden="true" />}
      </div>
    </div>
  );
}
`,no=`import { useEffect, useState, type ElementType } from 'react';

/**
 * Typewriter — types a phrase, holds it, deletes it and types the next,
 * with a blinking caret. Screen readers get the full phrases. Inherits
 * your font and colour. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface TypewriterProps {
  phrases?: string[];
  /** Ms per letter while typing. */
  typeSpeed?: number;
  /** Ms per letter while deleting. */
  deleteSpeed?: number;
  /** Ms a finished phrase stays. */
  pause?: number;
  loop?: boolean;
  caret?: 'bar' | 'block' | 'underscore';
  as?: ElementType;
  className?: string;
}

const KEYFRAMES = \`@keyframes typewriter-blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-typewriter-caret]{animation:none!important}}\`;

const CARETS = {
  bar: 'h-[0.9em] w-[0.08em] translate-y-[0.1em]',
  block: 'h-[0.9em] w-[0.55em] translate-y-[0.1em] opacity-[0.85]',
  underscore: 'h-[0.08em] w-[0.55em]',
};

export default function Typewriter({
  phrases = ['Hello, world.', 'Ship something today.'],
  typeSpeed = 70,
  deleteSpeed = 35,
  pause = 1600,
  loop = true,
  caret = 'bar',
  as: Tag = 'span',
  className = '',
}: TypewriterProps) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[index % phrases.length] || '';
  const chars = Array.from(phrase);

  useEffect(() => {
    if (!phrases.length) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const last = index % phrases.length === phrases.length - 1;
    let id: ReturnType<typeof setTimeout> | undefined;
    if (still) {
      // no typing: show whole phrases and swap them
      if (length !== chars.length) id = setTimeout(() => setLength(chars.length), 0);
      else if (loop || !last)
        id = setTimeout(() => {
          setLength(0);
          setIndex((i) => (i + 1) % phrases.length);
        }, pause * 1.5);
    } else if (!deleting && length < chars.length) {
      id = setTimeout(() => setLength((n) => n + 1), typeSpeed * (0.6 + Math.random() * 0.8));
    } else if (!deleting) {
      if (loop || !last) id = setTimeout(() => setDeleting(true), pause);
    } else if (length > 0) {
      id = setTimeout(() => setLength((n) => n - 1), deleteSpeed);
    } else {
      id = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      }, typeSpeed * 3);
    }
    return () => clearTimeout(id);
  }, [length, deleting, index, chars.length, phrases.length, typeSpeed, deleteSpeed, pause, loop]);

  return (
    <Tag className={\`whitespace-pre-wrap \${className}\`}>
      <style>{KEYFRAMES}</style>
      <span className="sr-only">{phrases.join('. ')}</span>
      <span aria-hidden="true">
        {chars.slice(0, length).join('')}
        <span
          data-typewriter-caret=""
          className={\`ml-[0.06em] inline-block bg-current align-baseline \${CARETS[caret]}\`}
          // solid while letters are moving, blinking while it waits
          style={{ animation: length < chars.length || deleting ? 'none' : 'typewriter-blink 1.05s steps(1) infinite' }}
        />
      </span>
    </Tag>
  );
}
`,ro=`import { useEffect, useRef, type ReactNode } from 'react';


/**
 * VelocityMarquee — an endless marquee that speeds up and flips
 * direction with your scroll. Fades at the edges. Tailwind CSS. Zero dependencies.
 */
export interface VelocityMarqueeProps {
  children?: ReactNode;
  /** Px per second at rest. */
  speed?: number;
  /** How much scrolling boosts it. */
  velocityFactor?: number;
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
  /** Px between items. */
  gap?: number;
  className?: string;
}

export default function VelocityMarquee({
  children,
  speed = 60,
  velocityFactor = 4,
  direction = 'left',
  pauseOnHover = true,
  gap = 40,
  className = '',
}: VelocityMarqueeProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const opts = useRef({ speed, velocityFactor, direction, pauseOnHover });
  opts.current = { speed, velocityFactor, direction, pauseOnHover };

  useEffect(() => {
    const track = trackRef.current;
    const wrap = wrapRef.current;
    if (!track || !wrap) return;
    let x = 0;
    let boost = 0;
    let dir = 1;
    let hovered = false;
    let lastY = window.scrollY;
    let last = performance.now();
    let raf = 0;

    const onEnter = () => (hovered = true);
    const onLeave = () => (hovered = false);
    wrap.addEventListener('pointerenter', onEnter);
    wrap.addEventListener('pointerleave', onLeave);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = (now: number) => {
      const o = opts.current;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      if (dy !== 0) dir = dy > 0 ? 1 : -1;
      boost += ((Math.abs(dy) * o.velocityFactor) / 20 - boost) * 0.08;

      const base = o.direction === 'left' ? 1 : -1;
      const paused = (o.pauseOnHover && hovered) || still;
      const v = paused ? 0 : o.speed * (1 + boost) * base * dir;

      const half = track.scrollWidth / 2; // the content is rendered twice
      x -= v * dt;
      if (half > 0) {
        if (x <= -half) x += half;
        if (x > 0) x -= half;
      }
      track.style.transform = \`translate3d(\${x}px, 0, 0)\`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointerenter', onEnter);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const copy = (key: 'a' | 'b') => (
    <div className="flex flex-none items-center" key={key} aria-hidden={key === 'b'} style={{ gap, paddingRight: gap }}>
      {children}
    </div>
  );

  return (
    <div ref={wrapRef} className={\`relative w-full overflow-hidden [-webkit-mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] \${className}\`}>
      <div ref={trackRef} className="flex w-max will-change-transform">
        {copy('a')}
        {copy('b')}
      </div>
    </div>
  );
}
`,io=`import { useEffect, useRef, type ReactNode } from 'react';

/**
 * WaveLines — layered contour lines that roll like a slow sea and bend
 * away from the cursor. Canvas based, pauses off screen. Uses the text
 * colour by default, so it fits light and dark themes. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface WaveLinesProps {
  /** Line colour. 'currentColor' follows your text colour. */
  color?: string;
  lines?: number;
  /** Height of the swell in px. */
  amplitude?: number;
  speed?: number;
  lineWidth?: number;
  /** Cursor reach in px, 0 = off. */
  radius?: number;
  className?: string;
  children?: ReactNode;
}

export default function WaveLines({
  color = 'currentColor',
  lines = 22,
  amplitude = 18,
  speed = 1,
  lineWidth = 1,
  radius = 160,
  className = '',
  children,
}: WaveLinesProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ color, lines, amplitude, speed, lineWidth, radius });
  opts.current = { color, lines, amplitude, speed, lineWidth, radius };

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const { color, lines, amplitude, speed, lineWidth, radius } = opts.current;
      const ink = color === 'currentColor' ? getComputedStyle(wrap).color : color;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = ink;
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = 'round';
      const step = 8;
      const time = t * speed;
      for (let i = 0; i < lines; i++) {
        const base = ((i + 0.5) / lines) * h;
        const k = i / Math.max(1, lines - 1);
        // lines near the middle are a little brighter
        ctx.globalAlpha = 0.18 + 0.42 * (1 - Math.abs(k - 0.5) * 2);
        ctx.beginPath();
        for (let x = -step; x <= w + step; x += step) {
          let y =
            base +
            Math.sin(x * 0.006 + time * 0.9 + i * 0.35) * amplitude +
            Math.sin(x * 0.013 - time * 0.6 + i * 0.6) * amplitude * 0.45;
          if (radius > 0 && mouse.f > 0.001) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < radius) {
              const f = (1 - d / radius) ** 2 * mouse.f;
              y += Math.tanh(dy / 24) * f * radius * 0.35; // smooth push up or down, no seam
            }
          }
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      if (!still) t += Math.min(64, now - last) / 1000;
      last = now;
      const target = mouse.on ? 1 : 0;
      mouse.f += (target - mouse.f) * 0.1;
      draw();
      if (!still || Math.abs(mouse.f - target) > 0.01) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(wrap);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`,ao=`import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';

/**
 * ZoomReveal — a scroll scene. A small window sits between two words;
 * as you scroll, the words slide apart and the window opens up until
 * your content fills the screen. Clipped, not scaled, so text stays
 * sharp. Works with the page or any scrolling box. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface ZoomRevealProps {
  children?: ReactNode;
  left?: string;
  right?: string;
  /** Screens of scrolling the scene takes. */
  length?: number;
  /** Size of the window at the start, 0–1. */
  startScale?: number;
  /** Corner radius at the start, px. */
  radius?: number;
  /** Optional ref to a scrolling element. Defaults to the page. */
  scrollContainer?: RefObject<HTMLElement | null>;
  className?: string;
}

export default function ZoomReveal({
  children,
  left = 'Look',
  right = 'closer.',
  length = 2.5,
  startScale = 0.28,
  radius = 24,
  scrollContainer,
  className = '',
}: ZoomRevealProps) {
  const STAGE = {
    '--zr-x': '36%',
    '--zr-y': '36%',
    '--zr-r': '24px',
    '--zr-gap': '14%',
    '--zr-shift': '0px',
    '--zr-p': 0,
  } as CSSProperties;
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const opts = useRef({ length, startScale, radius });
  const refresh = useRef<(() => void) | null>(null);
  opts.current = { length, startScale, radius };

  useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    if (!outer || !stage) return undefined;
    const box = scrollContainer?.current ?? null;
    const target: HTMLElement | Window = box ?? window;
    let raf = 0;

    const update = () => {
      raf = 0;
      const { length, startScale, radius } = opts.current;
      const vh = box ? box.clientHeight : window.innerHeight;
      const H = Math.max(1, vh * length);
      if (Math.abs(outer.offsetHeight - H) > 1) outer.style.height = \`\${H}px\`;
      stage.style.height = \`\${vh}px\`;
      const top = outer.getBoundingClientRect().top - (box ? box.getBoundingClientRect().top : 0);
      const raw = Math.min(1, Math.max(0, -top / Math.max(1, H - vh)));
      const p = raw * raw * (3 - 2 * raw); // ease in and out
      const s = startScale + (1 - startScale) * p;
      const W = stage.clientWidth;
      stage.style.setProperty('--zr-x', \`\${((1 - s) * W) / 2}px\`);
      stage.style.setProperty('--zr-y', \`\${((1 - s) * vh) / 2}px\`);
      stage.style.setProperty('--zr-r', \`\${radius * (1 - p)}px\`);
      stage.style.setProperty('--zr-gap', \`\${(startScale * W) / 2}px\`);
      stage.style.setProperty('--zr-shift', \`\${p * W * 0.35}px\`);
      stage.style.setProperty('--zr-p', p.toFixed(4));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    refresh.current = queue;
    target.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    const ro = new ResizeObserver(queue);
    ro.observe(stage);
    return () => {
      cancelAnimationFrame(raf);
      refresh.current = null;
      target.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      ro.disconnect();
    };
  }, [scrollContainer]);

  // re-measure when the scene's settings change
  useEffect(() => {
    refresh.current?.();
  }, [length, startScale, radius]);

  return (
    <div ref={outerRef} className={\`relative w-full \${className}\`}>
      <div ref={stageRef} className="sticky top-0 h-screen overflow-hidden [container-type:inline-size]" style={STAGE}>
        <div className="pointer-events-none absolute inset-0 flex items-center" aria-hidden="true">
          <span className="absolute whitespace-nowrap text-[clamp(1.5rem,9cqi,6rem)] font-semibold leading-none tracking-[-0.03em] opacity-[calc(1_-_var(--zr-p)*1.4)] right-[calc(50%_+_var(--zr-gap)_+_0.3em)] translate-x-[calc(var(--zr-shift)*-1)]">{left}</span>
          <span className="absolute whitespace-nowrap text-[clamp(1.5rem,9cqi,6rem)] font-semibold leading-none tracking-[-0.03em] opacity-[calc(1_-_var(--zr-p)*1.4)] left-[calc(50%_+_var(--zr-gap)_+_0.3em)] translate-x-[var(--zr-shift)]">{right}</span>
        </div>
        <span className="sr-only">{\`\${left} \${right}\`}</span>
        <div className="absolute inset-0 [clip-path:inset(var(--zr-y)_var(--zr-x)_round_var(--zr-r))]">{children}</div>
      </div>
    </div>
  );
}
`,oo={categories:[`Backgrounds`,`Text Animations`,`Cards & UI`,`Scroll & Cursor`],items:[{slug:`liquid-gradient`,name:`Liquid Gradient`,file:`LiquidGradient`,category:`Backgrounds`,isNew:!0,tagline:`A flowing, film-grain gradient painted on the GPU. Follows the cursor like liquid.`},{slug:`particle-field`,name:`Particle Field`,file:`ParticleField`,category:`Backgrounds`,isNew:!0,tagline:`A living constellation: particles drift, link up and scatter away from the cursor.`},{slug:`grid-beams`,name:`Grid Beams`,file:`GridBeams`,category:`Backgrounds`,isNew:!0,tagline:`A blueprint grid with beams of light racing along its lines. Pure CSS.`},{slug:`aurora`,name:`Aurora`,file:`Aurora`,category:`Backgrounds`,tagline:`Soft, slowly drifting colour light for hero sections. Pure CSS, zero JavaScript cost.`},{slug:`dot-matrix`,name:`Dot Matrix`,file:`DotMatrix`,category:`Backgrounds`,isNew:!0,tagline:`A halftone dot grid that breathes in slow waves and swells around the cursor.`},{slug:`wave-lines`,name:`Wave Lines`,file:`WaveLines`,category:`Backgrounds`,isNew:!0,tagline:`Layered contour lines that roll like a calm sea and bend away from the cursor.`},{slug:`glyph-field`,name:`Glyph Field`,file:`GlyphField`,category:`Backgrounds`,isNew:!0,tagline:`A living field of ASCII characters. Waves drift through it and a click sends a ripple.`},{slug:`contour-map`,name:`Contour Map`,file:`ContourMap`,category:`Backgrounds`,isNew:!0,tagline:`A slowly shifting topographic map in contour lines. The cursor raises a hill under it.`},{slug:`split-text`,name:`Split Text`,file:`SplitText`,category:`Text Animations`,tagline:`Letters rise into place, one by one, as the heading scrolls into view.`},{slug:`shiny-text`,name:`Shiny Text`,file:`ShinyText`,category:`Text Animations`,tagline:`A light sweep glides across your text, perfect for badges and CTAs.`},{slug:`scramble-text`,name:`Scramble Text`,file:`ScrambleText`,category:`Text Animations`,isNew:!0,tagline:`Text that decrypts itself out of random glyphs, on scroll, on hover, or both.`},{slug:`rotating-text`,name:`Rotating Text`,file:`RotatingText`,category:`Text Animations`,isNew:!0,tagline:`Cycles through words with a staggered letter roll and a smooth width change.`},{slug:`number-ticker`,name:`Number Ticker`,file:`NumberTicker`,category:`Text Animations`,isNew:!0,tagline:`An odometer: every digit rolls into place on its own reel when it comes into view.`},{slug:`typewriter`,name:`Typewriter`,file:`Typewriter`,category:`Text Animations`,isNew:!0,tagline:`Types a phrase, holds it, deletes it and types the next, with a blinking caret.`},{slug:`split-flap`,name:`Split Flap`,file:`SplitFlap`,category:`Text Animations`,isNew:!0,tagline:`An airport departure board. Each tile flips through the alphabet to land on its letter.`},{slug:`elastic-letters`,name:`Elastic Letters`,file:`ElasticLetters`,category:`Text Animations`,isNew:!0,tagline:`Every letter hangs on a spring. Push them with the cursor and they wobble back.`},{slug:`spotlight-card`,name:`Spotlight Card`,file:`SpotlightCard`,category:`Cards & UI`,tagline:`A card with a soft glow and border light that follow your cursor.`},{slug:`tilt-card`,name:`Tilt Card`,file:`TiltCard`,category:`Cards & UI`,isNew:!0,tagline:`A 3D card that tilts toward the cursor with a moving glare.`},{slug:`border-beam`,name:`Border Beam`,file:`BorderBeam`,category:`Cards & UI`,isNew:!0,tagline:`A card whose border carries a travelling beam of light.`},{slug:`dock`,name:`Dock`,file:`Dock`,category:`Cards & UI`,isNew:!0,tagline:`A macOS-style dock: icons swell as the cursor passes, with labels on hover.`},{slug:`card-stack`,name:`Card Stack`,file:`CardStack`,category:`Cards & UI`,isNew:!0,tagline:`A deck of cards. Throw the top one away and it tucks in at the back.`},{slug:`expanding-panels`,name:`Expanding Panels`,file:`ExpandingPanels`,category:`Cards & UI`,isNew:!0,tagline:`A row of panels: the active one opens wide, the rest fold into slim spines.`},{slug:`tactile-keys`,name:`Tactile Keys`,file:`TactileKeys`,category:`Cards & UI`,isNew:!0,tagline:`Chunky 3D keycaps that press down when you click them or type on your keyboard.`},{slug:`terminal`,name:`Terminal`,file:`Terminal`,category:`Cards & UI`,isNew:!0,tagline:`A terminal window that replays a session: commands type themselves, output lands line by line.`},{slug:`magnet`,name:`Magnet`,file:`Magnet`,category:`Scroll & Cursor`,tagline:`Buttons and icons that lean toward the cursor, then spring back.`},{slug:`click-spark`,name:`Click Spark`,file:`ClickSpark`,category:`Scroll & Cursor`,tagline:`Bursts of sparks wherever you click. Canvas based, idle when nothing moves.`},{slug:`velocity-marquee`,name:`Velocity Marquee`,file:`VelocityMarquee`,category:`Scroll & Cursor`,isNew:!0,tagline:`An endless marquee that speeds up and flips direction with your scroll.`},{slug:`scroll-highlight`,name:`Scroll Highlight`,file:`ScrollHighlight`,category:`Scroll & Cursor`,isNew:!0,tagline:`A paragraph that lights up word by word as you scroll through it.`},{slug:`follow-cursor`,name:`Follow Cursor`,file:`FollowCursor`,category:`Scroll & Cursor`,isNew:!0,tagline:`A custom cursor: a dot, a trailing ring that grows over links, and hover labels.`},{slug:`stack-scroll`,name:`Stack Scroll`,file:`StackScroll`,category:`Scroll & Cursor`,isNew:!0,tagline:`Cards pin as you scroll and pile up like a deck, each one sliding over the last.`},{slug:`tile-trail`,name:`Tile Trail`,file:`TileTrail`,category:`Scroll & Cursor`,isNew:!0,tagline:`A quiet grid that lights up tile by tile under the cursor and fades back behind it.`},{slug:`zoom-reveal`,name:`Zoom Reveal`,file:`ZoomReveal`,category:`Scroll & Cursor`,isNew:!0,tagline:`Two words part as you scroll and a small window opens up until it fills the screen.`}]};function so({colors:e=[`#FF8A3D`,`#FF3D8B`,`#7C5CFF`],speed:t=1,blur:n=80,opacity:r=.65,className:i=``,children:a}){return(0,M.jsxs)(`div`,{className:`aurora ${i}`,style:{"--aurora-blur":`${n}px`,"--aurora-opacity":r},children:[(0,M.jsx)(`div`,{className:`aurora__layer`,"aria-hidden":`true`,children:e.slice(0,3).map((e,n)=>(0,M.jsx)(`span`,{className:`aurora__blob aurora__blob--${n+1}`,style:{background:e,animationDuration:`${(16+n*5)/t}s`}},n))}),a&&(0,M.jsx)(`div`,{className:`aurora__content`,children:a})]})}function co({children:e,colors:t=[`#FF8A3D`,`#FF3D8B`],duration:n=4,borderWidth:r=1.5,radius:i=20,className:a=``}){return(0,M.jsxs)(`div`,{className:`border-beam ${a}`,style:{"--bb-c1":t[0],"--bb-c2":t[1]||t[0],"--bb-duration":`${n}s`,"--bb-width":`${r}px`,"--bb-radius":`${i}px`},children:[(0,M.jsx)(`span`,{className:`border-beam__spin`,"aria-hidden":`true`}),(0,M.jsx)(`div`,{className:`border-beam__content`,children:e})]})}function lo({children:e,offset:t=14,scaleStep:n=.06,rotate:r=2,visible:i=3,threshold:a=90,className:o=``}){let s=_.Children.toArray(e),c=s.length,[l,u]=(0,_.useState)(()=>s.map((e,t)=>t)),[d,f]=(0,_.useState)(null),[p,m]=(0,_.useState)(null),h=(0,_.useRef)(null),g=(0,_.useRef)(0);l.length!==c&&u(Array.from({length:c},(e,t)=>t)),(0,_.useEffect)(()=>()=>clearTimeout(g.current),[]);let v=l[0],y=(e,t)=>{if(p||c<2)return;let n=Math.hypot(e,t)||1;f(null),m({i:v,x:e/n*520,y:t/n*520}),g.current=setTimeout(()=>{u(e=>[...e.slice(1),e[0]]),m(null)},320)},b=e=>{p||(e.currentTarget.setPointerCapture(e.pointerId),h.current={x:e.clientX,y:e.clientY},f({x:0,y:0}))},x=e=>{h.current&&f({x:e.clientX-h.current.x,y:e.clientY-h.current.y})},S=e=>{if(!h.current)return;let t=e.clientX-h.current.x,n=e.clientY-h.current.y;h.current=null;let r=Math.hypot(t,n);r>a?y(t,n):r<5?y(1,-.15):f(null)},C=e=>{e.key===`Enter`||e.key===` `||e.key===`ArrowRight`?(e.preventDefault(),y(1,-.15)):e.key===`ArrowLeft`&&(e.preventDefault(),y(-1,-.15))};return(0,M.jsx)(`div`,{className:`card-stack ${o}`,style:{paddingBottom:`${(Math.min(i,c)-1)*t}px`},role:`group`,"aria-roledescription":`card stack`,children:s.map((e,a)=>{let o=(l.indexOf(a)+c)%c,s=Math.min(o,i-1),u=`translate3d(0, ${s*t}px, 0) scale(${1-s*n}) rotate(${s?(s%2?r:-r)*s:0}deg)`,f=+(o<i),m=!1;p&&p.i===a?(u=`translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.x*.04}deg)`,f=0):a===v&&d&&(u=`translate3d(${d.x}px, ${d.y}px, 0) rotate(${d.x*.05}deg)`,m=!0);let h=a===v;return(0,M.jsx)(`div`,{className:`card-stack__card`,style:{transform:u,opacity:f,zIndex:p?.i===a?c+1:c-o},"data-moving":m?``:void 0,"data-top":h?``:void 0,"aria-hidden":!h,tabIndex:h?0:-1,onPointerDown:h?b:void 0,onPointerMove:h?x:void 0,onPointerUp:h?S:void 0,onPointerCancel:h?S:void 0,onKeyDown:h?C:void 0,children:e},a)})})}function uo({children:e,sparkColor:t=`#FF8A3D`,sparkSize:n=12,sparkRadius:r=22,sparkCount:i=8,duration:a=450,className:o=``}){let s=(0,_.useRef)(null),c=(0,_.useRef)(null),l=(0,_.useRef)([]),u=(0,_.useRef)(0),d=(0,_.useRef)({});d.current={sparkColor:t,sparkSize:n,sparkRadius:r,duration:a},(0,_.useEffect)(()=>{let e=s.current,t=c.current,n=()=>{let n=window.devicePixelRatio||1,{width:r,height:i}=e.getBoundingClientRect();t.width=Math.round(r*n),t.height=Math.round(i*n),t.style.width=`${r}px`,t.style.height=`${i}px`},r=new ResizeObserver(n);return r.observe(e),n(),()=>{r.disconnect(),cancelAnimationFrame(u.current)}},[]);let f=e=>{let t=c.current;if(!t)return;let n=t.getContext(`2d`),r=window.devicePixelRatio||1,{sparkColor:i,sparkSize:a,sparkRadius:o,duration:s}=d.current;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.width,t.height),n.setTransform(r,0,0,r,0,0),n.strokeStyle=i,n.lineWidth=2,n.lineCap=`round`,l.current=l.current.filter(t=>{let r=(e-t.start)/s;if(r>=1)return!1;let i=r*(2-r),c=i*o,l=a*(1-i),u=Math.cos(t.angle),d=Math.sin(t.angle);return n.globalAlpha=1-r*.6,n.beginPath(),n.moveTo(t.x+c*u,t.y+c*d),n.lineTo(t.x+(c+l)*u,t.y+(c+l)*d),n.stroke(),!0}),n.globalAlpha=1,u.current=l.current.length?requestAnimationFrame(f):0};return(0,M.jsxs)(`div`,{ref:s,onClick:e=>{let t=s.current.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top,a=performance.now();for(let e=0;e<i;e++)l.current.push({x:n,y:r,start:a,angle:2*Math.PI*e/i});u.current||=requestAnimationFrame(f)},className:`click-spark ${o}`,children:[(0,M.jsx)(`canvas`,{ref:c,className:`click-spark__canvas`,"aria-hidden":`true`}),e]})}var fo=[[],[[3,2]],[[2,1]],[[3,1]],[[0,1]],[[3,0],[2,1]],[[0,2]],[[3,0]],[[3,0]],[[0,2]],[[0,1],[3,2]],[[0,1]],[[3,1]],[[2,1]],[[3,2]],[]];function po({color:e=`currentColor`,levels:t=14,detail:n=12,speed:r=1,lineWidth:i=1,radius:a=180,indexEvery:o=5,className:s=``,children:c}){let l=(0,_.useRef)(null),u=(0,_.useRef)(null),d=(0,_.useRef)({});return d.current={color:e,levels:t,detail:n,speed:r,lineWidth:i,radius:a,indexEvery:o},(0,_.useEffect)(()=>{let e=l.current,t=u.current,n=t.getContext(`2d`),r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=0,a=0,o=1,s={x:-9999,y:-9999,on:!1,f:0},c=0,f=!0,p=0,m=performance.now(),h=new Float32Array,g=()=>{let{color:t,levels:r,detail:c,speed:l,lineWidth:u,radius:f,indexEvery:m}=d.current,g=t===`currentColor`?getComputedStyle(e).color:t,_=Math.max(4,c),v=Math.ceil(i/_)+1,y=Math.ceil(a/_)+1;h.length<v*y&&(h=new Float32Array(v*y));let b=p*l,x=(f/2)**2*2;for(let e=0;e<y;e++)for(let t=0;t<v;t++){let n=t*_,r=e*_,o=.5+.2*Math.sin(n*.0058+b*.13)*Math.cos(r*.0069-b*.1)+.15*Math.sin((n*.6-r)*.0047+b*.08)+.11*Math.cos(Math.hypot(n-i*.3,r-a*.62)*.0085-b*.16);if(f>0&&s.f>.001){let e=n-s.x,t=r-s.y;o+=.3*s.f*Math.exp(-(e*e+t*t)/x)}h[e*v+t]=o}n.setTransform(o,0,0,o,0,0),n.clearRect(0,0,i,a),n.strokeStyle=g,n.lineJoin=`round`,n.lineCap=`round`;let S=Math.max(2,Math.round(r));for(let e=1;e<S;e++){let t=.12+e/S*.82,r=m>0&&e%m===0;n.globalAlpha=r?.85:.38,n.lineWidth=r?u*1.9:u,n.beginPath();for(let e=0;e<y-1;e++)for(let r=0;r<v-1;r++){let i=h[e*v+r],a=h[e*v+r+1],o=h[(e+1)*v+r+1],s=h[(e+1)*v+r],c=(i>t?8:0)|(a>t?4:0)|(o>t?2:0)|s>t;if(c===0||c===15)continue;let l=r*_,u=e*_,d=e=>e===0?[l+(t-i)/(a-i)*_,u]:e===1?[l+_,u+(t-a)/(o-a)*_]:e===2?[l+(t-s)/(o-s)*_,u+_]:[l,u+(t-i)/(s-i)*_];for(let[e,t]of fo[c]){let r=d(e),i=d(t);n.moveTo(r[0],r[1]),n.lineTo(i[0],i[1])}}n.stroke()}n.globalAlpha=1},_=e=>{c=0,f&&(r||(p+=Math.min(64,e-m)/1e3),m=e,s.f+=(+!!s.on-s.f)*.08,g(),(!r||Math.abs(s.f-+!!s.on)>.01)&&(c=requestAnimationFrame(_)))},v=()=>{!c&&f&&(m=performance.now(),c=requestAnimationFrame(_))},y=()=>{o=Math.min(window.devicePixelRatio||1,2);let n=e.getBoundingClientRect();i=n.width,a=n.height,t.width=Math.round(i*o),t.height=Math.round(a*o),g()},b=new ResizeObserver(y);b.observe(e),y();let x=t=>{let n=e.getBoundingClientRect();s.x=t.clientX-n.left,s.y=t.clientY-n.top,s.on=!0,v()},S=()=>{s.on=!1,v()};e.addEventListener(`pointermove`,x),e.addEventListener(`pointerleave`,S);let C=new IntersectionObserver(([e])=>{f=e.isIntersecting,f&&v()});return C.observe(e),v(),()=>{cancelAnimationFrame(c),b.disconnect(),C.disconnect(),e.removeEventListener(`pointermove`,x),e.removeEventListener(`pointerleave`,S)}},[]),(0,M.jsxs)(`div`,{ref:l,className:`contour-map ${s}`,children:[(0,M.jsx)(`canvas`,{ref:u,className:`contour-map__canvas`,"aria-hidden":`true`}),c&&(0,M.jsx)(`div`,{className:`contour-map__content`,children:c})]})}function mo({items:e=[],baseSize:t=48,magnification:n=78,distance:r=140,className:i=``}){let a=(0,_.useRef)([]),o=e=>{if(e>r)return t;let i=Math.cos(e/r*(Math.PI/2));return t+(n-t)*i};return(0,M.jsx)(`nav`,{className:`dock ${i}`,onPointerMove:e=>{a.current.forEach(t=>{if(!t)return;let n=t.getBoundingClientRect(),r=o(Math.abs(e.clientX-(n.left+n.width/2)));t.style.width=t.style.height=`${r}px`})},onPointerLeave:()=>{a.current.forEach(e=>{e&&(e.style.width=e.style.height=`${t}px`)})},style:{"--dock-base":`${t}px`},children:e.map((e,t)=>{let n=e.href?`a`:`button`;return(0,M.jsxs)(n,{ref:e=>a.current[t]=e,className:`dock__item`,href:e.href,onClick:e.onClick,"aria-label":e.label,children:[(0,M.jsx)(`span`,{className:`dock__icon`,children:e.icon}),e.label&&(0,M.jsx)(`span`,{className:`dock__label`,children:e.label})]},e.label||t)})})}function ho({color:e=`currentColor`,gap:t=22,dotSize:n=1.4,radius:r=150,wave:i=!0,speed:a=1,className:o=``,children:s}){let c=(0,_.useRef)(null),l=(0,_.useRef)(null),u=(0,_.useRef)({});return u.current={color:e,gap:t,dotSize:n,radius:r,wave:i,speed:a},(0,_.useEffect)(()=>{let e=c.current,t=l.current,n=t.getContext(`2d`),r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=0,a=0,o=1,s={x:-9999,y:-9999,on:!1,f:0},d=0,f=!0,p=0,m=performance.now(),h=()=>{let{color:t,gap:c,dotSize:l,radius:d,wave:f,speed:m}=u.current,h=t===`currentColor`?getComputedStyle(e).color:t;n.setTransform(o,0,0,o,0,0),n.clearRect(0,0,i,a),n.fillStyle=h;let g=Math.ceil(i/c)+1,_=Math.ceil(a/c)+1,v=(i-(g-1)*c)/2,y=(a-(_-1)*c)/2,b=i/2,x=a/2;for(let e=0;e<_;e++)for(let t=0;t<g;t++){let i=v+t*c,a=y+e*c,o=.22,u=l;if(f&&!r){let e=Math.hypot(i-b,a-x),t=(Math.sin(e*.018-p*1.6*m)+1)/2;o+=t*.28,u+=t*l*.35}if(d>0&&s.f>.001){let e=i-s.x,t=a-s.y,n=Math.hypot(e,t);if(n<d){let r=(1-n/d)**2*s.f;o+=r*.75,u+=r*l*1.8,n>0&&(i+=e/n*r*7,a+=t/n*r*7)}}n.globalAlpha=Math.min(1,o),n.beginPath(),n.arc(i,a,u,0,Math.PI*2),n.fill()}n.globalAlpha=1},g=e=>{d=0,f&&(r||(p+=Math.min(64,e-m)/1e3),m=e,s.f+=(+!!s.on-s.f)*.12,h(),(!r||Math.abs(s.f-+!!s.on)>.01)&&(d=requestAnimationFrame(g)))},_=()=>{!d&&f&&(m=performance.now(),d=requestAnimationFrame(g))},v=()=>{o=Math.min(window.devicePixelRatio||1,2);let n=e.getBoundingClientRect();i=n.width,a=n.height,t.width=Math.round(i*o),t.height=Math.round(a*o),h()},y=new ResizeObserver(v);y.observe(e),v();let b=t=>{let n=e.getBoundingClientRect();s.x=t.clientX-n.left,s.y=t.clientY-n.top,s.on=!0,_()},x=()=>{s.on=!1,_()};e.addEventListener(`pointermove`,b),e.addEventListener(`pointerleave`,x);let S=new IntersectionObserver(([e])=>{f=e.isIntersecting,f&&_()});return S.observe(e),_(),()=>{cancelAnimationFrame(d),y.disconnect(),S.disconnect(),e.removeEventListener(`pointermove`,b),e.removeEventListener(`pointerleave`,x)}},[]),(0,M.jsxs)(`div`,{ref:c,className:`dot-matrix ${o}`,children:[(0,M.jsx)(`canvas`,{ref:l,className:`dot-matrix__canvas`,"aria-hidden":`true`}),s&&(0,M.jsx)(`div`,{className:`dot-matrix__content`,children:s})]})}function go({text:e=`Push the letters around`,as:t=`h2`,radius:n=110,strength:r=36,stiffness:i=.12,damping:a=.8,className:o=``}){let s=(0,_.useRef)(null),c=(0,_.useRef)([]),l=(0,_.useRef)({});l.current={radius:n,strength:r,stiffness:i,damping:a},(0,_.useEffect)(()=>{let e=s.current;if(!e||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let t=c.current.filter(Boolean),n=t.map(()=>({cx:0,cy:0,x:0,y:0,vx:0,vy:0})),r={x:-9999,y:-9999,on:!1},i=0,a=()=>{t.forEach((t,r)=>{let i=t.offsetWidth/2,a=t.offsetHeight/2,o=t;for(;o&&o!==e;)i+=o.offsetLeft,a+=o.offsetTop,o=o.offsetParent;n[r].cx=i,n[r].cy=a})},o=()=>{i=0;let{radius:e,strength:a,stiffness:s,damping:c}=l.current,u=!1;t.forEach((t,i)=>{let o=n[i],l=0,d=0;if(r.on){let t=o.cx-r.x,n=o.cy-r.y,i=Math.hypot(t,n)||1;if(i<e){let r=(1-i/e)**2*a;l=t/i*r,d=n/i*r}}o.vx=(o.vx+(l-o.x)*s)*c,o.vy=(o.vy+(d-o.y)*s)*c,o.x+=o.vx,o.y+=o.vy,Math.abs(o.vx)+Math.abs(o.vy)+Math.abs(l-o.x)+Math.abs(d-o.y)>.02&&(u=!0);let f=Math.max(-18,Math.min(18,o.vx*1.6));t.style.transform=`translate(${o.x.toFixed(2)}px, ${o.y.toFixed(2)}px) rotate(${f.toFixed(2)}deg)`}),(u||r.on)&&(i=requestAnimationFrame(o))},u=()=>{i||=requestAnimationFrame(o)},d=t=>{let n=e.getBoundingClientRect(),i=l.current.radius,a=t.clientX>n.left-i&&t.clientX<n.right+i&&t.clientY>n.top-i&&t.clientY<n.bottom+i;(a||r.on)&&(r.x=t.clientX-n.left,r.y=t.clientY-n.top,r.on=a,u())},f=()=>{r.on=!1,u()};a();let p=new ResizeObserver(a);return p.observe(e),window.addEventListener(`pointermove`,d,{passive:!0}),document.addEventListener(`pointerleave`,f),()=>{cancelAnimationFrame(i),p.disconnect(),window.removeEventListener(`pointermove`,d),document.removeEventListener(`pointerleave`,f),t.forEach(e=>{e.style.transform=``})}},[e]);let u=0;c.current=[];let d=e.split(` `);return(0,M.jsx)(t,{ref:s,className:`elastic-letters ${o}`,"aria-label":e,children:d.map((e,t)=>(0,M.jsxs)(`span`,{"aria-hidden":`true`,children:[(0,M.jsx)(`span`,{className:`elastic-letters__word`,children:Array.from(e).map(e=>{let t=u++;return(0,M.jsx)(`span`,{ref:e=>{c.current[t]=e},className:`elastic-letters__char`,children:e},t)})}),t<d.length-1&&` `]},t))})}function _o({items:e=[],defaultIndex:t=0,trigger:n=`hover`,height:r=380,gap:i=8,duration:a=700,className:o=``}){let[s,c]=(0,_.useState)(t);return(0,M.jsx)(`div`,{className:`expanding-panels ${o}`,style:{"--ep-height":`${r}px`,"--ep-gap":`${i}px`,"--ep-duration":`${a}ms`},children:e.map((e,t)=>{let r=t===s;return(0,M.jsxs)(`div`,{className:`expanding-panels__panel`,"data-open":r?``:void 0,role:`button`,tabIndex:0,"aria-expanded":r,onMouseEnter:n===`hover`?()=>c(t):void 0,onFocus:()=>c(t),onClick:()=>c(t),onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),c(t))},style:{background:e.image?`center / cover no-repeat url(${e.image})`:e.color||`#1B1B18`,color:e.textColor||`#ECE8DF`},children:[e.image&&(0,M.jsx)(`span`,{className:`expanding-panels__shade`,"aria-hidden":`true`}),(0,M.jsx)(`span`,{className:`expanding-panels__index`,children:String(t+1).padStart(2,`0`)}),(0,M.jsx)(`span`,{className:`expanding-panels__spine`,"aria-hidden":r,children:e.title}),(0,M.jsxs)(`div`,{className:`expanding-panels__body`,"aria-hidden":!r,children:[(0,M.jsx)(`h3`,{className:`expanding-panels__title`,children:e.title}),e.subtitle&&(0,M.jsx)(`p`,{className:`expanding-panels__subtitle`,children:e.subtitle}),e.content&&(0,M.jsx)(`div`,{className:`expanding-panels__content`,children:e.content})]})]},t)})})}var vo=`[data-cursor], a, button, [role="button"], input, textarea, select, label`;function yo({children:e,color:t=`#ECE8DF`,labelColor:n=`#121210`,size:r=34,dotSize:i=6,smoothing:a=.18,hoverScale:o=1.8,blend:s=!1,hideCursor:c=!0,className:l=``}){let u=(0,_.useRef)(null),d=(0,_.useRef)(null),f=(0,_.useRef)(null),p=(0,_.useRef)(null),m=(0,_.useRef)({});return m.current={smoothing:a,hoverScale:o},(0,_.useEffect)(()=>{let e=u.current,t=d.current,n=f.current,r=p.current,i=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a={x:0,y:0},o={x:0,y:0,s:1},s=1,c=0,l=()=>{t.style.transform=`translate3d(${o.x}px, ${o.y}px, 0) translate(-50%, -50%) scale(${o.s})`,n.style.transform=`translate3d(${a.x}px, ${a.y}px, 0) translate(-50%, -50%)`},h=()=>{let e=i?1:m.current.smoothing;o.x+=(a.x-o.x)*e,o.y+=(a.y-o.y)*e,o.s+=(s-o.s)*(i?1:.2),l(),c=Math.abs(a.x-o.x)<.1&&Math.abs(a.y-o.y)<.1&&Math.abs(s-o.s)<.005?0:requestAnimationFrame(h)},g=()=>{c||=requestAnimationFrame(h)},_=t=>{if(t.pointerType!==`mouse`)return;let n=e.getBoundingClientRect();a.x=t.clientX-n.left,a.y=t.clientY-n.top,e.hasAttribute(`data-active`)||(o.x=a.x,o.y=a.y,e.setAttribute(`data-active`,``));let i=t.target instanceof Element?t.target.closest(vo):null,c=i&&e.contains(i)?i:null,l=c?c.getAttribute(`data-cursor`):null;r.textContent=l||``,e.toggleAttribute(`data-hover`,!!c),e.toggleAttribute(`data-label`,!!l),s=c?l?m.current.hoverScale*1.6:m.current.hoverScale:1,g()},v=()=>e.removeAttribute(`data-active`),y=()=>{s*=.8,g()},b=()=>{s/=.8,g()};return e.addEventListener(`pointermove`,_),e.addEventListener(`pointerleave`,v),e.addEventListener(`pointerdown`,y),e.addEventListener(`pointerup`,b),()=>{cancelAnimationFrame(c),e.removeEventListener(`pointermove`,_),e.removeEventListener(`pointerleave`,v),e.removeEventListener(`pointerdown`,y),e.removeEventListener(`pointerup`,b)}},[]),(0,M.jsxs)(`div`,{ref:u,className:`follow-cursor ${l}`,"data-blend":s?``:void 0,"data-hide":c?``:void 0,style:{"--fc-color":t,"--fc-label":n,"--fc-size":`${r}px`,"--fc-dot":`${i}px`},children:[e,(0,M.jsx)(`div`,{ref:d,className:`follow-cursor__ring`,"aria-hidden":`true`,children:(0,M.jsx)(`span`,{ref:p,className:`follow-cursor__label`})}),(0,M.jsx)(`div`,{ref:f,className:`follow-cursor__dot`,"aria-hidden":`true`})]})}function bo({color:e=`currentColor`,chars:t=` .:-=+*#%@`,cellSize:n=14,speed:r=1,radius:i=140,ripple:a=!0,className:o=``,children:s}){let c=(0,_.useRef)(null),l=(0,_.useRef)(null),u=(0,_.useRef)({});return u.current={color:e,chars:t,cellSize:n,speed:r,radius:i,ripple:a},(0,_.useEffect)(()=>{let e=c.current,t=l.current,n=t.getContext(`2d`),r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=0,a=0,o=1,s={x:-9999,y:-9999,on:!1,f:0},d=[],f=0,p=!0,m=0,h=performance.now(),g=()=>{let{color:t,chars:r,cellSize:c,speed:l,radius:f}=u.current,p=r.length?r:` .`,h=t===`currentColor`?getComputedStyle(e).color:t,g=Math.max(6,c);n.setTransform(o,0,0,o,0,0),n.clearRect(0,0,i,a),n.fillStyle=h,n.font=`${Math.round(g*.92)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`,n.textAlign=`center`,n.textBaseline=`middle`;let _=Math.ceil(i/g),v=Math.ceil(a/g),y=(i-_*g)/2+g/2,b=(a-v*g)/2+g/2,x=m*l;for(let e=d.length-1;e>=0;e--)m-d[e].t>2.2&&d.splice(e,1);for(let e=0;e<v;e++)for(let t=0;t<_;t++){let r=y+t*g,o=b+e*g,c=.5+.22*Math.sin(r*.011+x*.6)*Math.cos(o*.013-x*.45)+.18*Math.sin((r+o)*.006-x*.8)+.1*Math.sin(Math.hypot(r-i*.7,o-a*.3)*.02-x*1.2);if(c=c*.75-.08,f>0&&s.f>.001){let e=Math.hypot(r-s.x,o-s.y);e<f&&(c+=(1-e/f)**2*.85*s.f)}for(let e of d){let t=m-e.t,n=t*420,i=Math.hypot(r-e.x,o-e.y)-n;c+=Math.exp(-(i*i)/700)*(1-t/2.2)*.9}if(c<=.02)continue;let l=p[Math.min(p.length-1,Math.floor(Math.min(1,c)*p.length))];l!==` `&&(n.globalAlpha=Math.min(1,.2+c*.8),n.fillText(l,r,o))}n.globalAlpha=1},_=e=>{if(f=0,!p)return;let t=Math.min(64,e-h)/1e3;h=e,r?d.length&&(m+=t):m+=t,s.f+=(+!!s.on-s.f)*.12,g(),(!r||d.length||Math.abs(s.f-+!!s.on)>.01)&&(f=requestAnimationFrame(_))},v=()=>{!f&&p&&(h=performance.now(),f=requestAnimationFrame(_))},y=()=>{o=Math.min(window.devicePixelRatio||1,2);let n=e.getBoundingClientRect();i=n.width,a=n.height,t.width=Math.round(i*o),t.height=Math.round(a*o),g()},b=new ResizeObserver(y);b.observe(e),y();let x=t=>{let n=e.getBoundingClientRect();return[t.clientX-n.left,t.clientY-n.top]},S=e=>{[s.x,s.y]=x(e),s.on=!0,v()},C=()=>{s.on=!1,v()},ee=e=>{if(!u.current.ripple)return;let[t,n]=x(e);d.push({x:t,y:n,t:m}),d.length>6&&d.shift(),v()};e.addEventListener(`pointermove`,S),e.addEventListener(`pointerleave`,C),e.addEventListener(`pointerdown`,ee);let w=new IntersectionObserver(([e])=>{p=e.isIntersecting,p&&v()});return w.observe(e),v(),()=>{cancelAnimationFrame(f),b.disconnect(),w.disconnect(),e.removeEventListener(`pointermove`,S),e.removeEventListener(`pointerleave`,C),e.removeEventListener(`pointerdown`,ee)}},[]),(0,M.jsxs)(`div`,{ref:c,className:`glyph-field ${o}`,children:[(0,M.jsx)(`canvas`,{ref:l,className:`glyph-field__canvas`,"aria-hidden":`true`}),s&&(0,M.jsx)(`div`,{className:`glyph-field__content`,children:s})]})}function xo({cellSize:e=48,beamCount:t=8,color:n=`#FF8A3D`,lineColor:r=`rgba(255, 255, 255, 0.06)`,speed:i=1,className:a=``,children:o}){let s=(0,_.useRef)(null),[c,l]=(0,_.useState)({cols:0,rows:0});(0,_.useEffect)(()=>{let t=s.current,n=()=>{let n=t.getBoundingClientRect();l({cols:Math.floor(n.width/e),rows:Math.floor(n.height/e)}),t.style.setProperty(`--gb-w`,`${n.width+160}px`),t.style.setProperty(`--gb-h`,`${n.height+160}px`)},r=new ResizeObserver(n);return r.observe(t),n(),()=>r.disconnect()},[e]);let u=(0,_.useMemo)(()=>!c.cols||!c.rows?[]:Array.from({length:t},(e,t)=>{let n=t%2?`y`:`x`,r=n===`x`?c.rows:c.cols;return{axis:n,line:1+Math.floor(Math.random()*Math.max(1,r-1)),delay:Math.random()*4,duration:2.5+Math.random()*3,reverse:Math.random()>.5}}),[t,c.cols,c.rows]);return(0,M.jsxs)(`div`,{ref:s,className:`grid-beams ${a}`,style:{"--gb-cell":`${e}px`,"--gb-color":n,"--gb-line":r},children:[(0,M.jsx)(`div`,{className:`grid-beams__grid`,"aria-hidden":`true`,children:u.map((t,n)=>(0,M.jsx)(`span`,{className:`grid-beams__beam grid-beams__beam--${t.axis} ${t.reverse?`is-reverse`:``}`,style:{[t.axis===`x`?`top`:`left`]:`${t.line*e}px`,animationDelay:`${t.delay/i}s`,animationDuration:`${t.duration/i}s`}},n))}),o&&(0,M.jsx)(`div`,{className:`grid-beams__content`,children:o})]})}var So=`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`,Co=`precision highp float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uGrain;
uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform vec3 uBg;
void main(){
  vec2 p=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y);
  p+=(uMouse-.5)*.25;
  float t=uTime;
  for(int i=1;i<6;i++){
    float f=float(i);
    p.x+=.35/f*sin(f*2.2*p.y+t+.4*f);
    p.y+=.35/f*cos(f*1.8*p.x+t*.8+.6*f);
  }
  float a=.5+.5*sin(p.x*1.6+t*.7);
  float b=.5+.5*cos(p.y*1.4-t*.9);
  vec3 col=mix(uBg,uC1,smoothstep(.15,.95,a));
  col=mix(col,uC2,smoothstep(.35,1.,b)*.85);
  col=mix(col,uC3,smoothstep(.55,1.,a*b)*.9);
  float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  col+=(g-.5)*uGrain;
  gl_FragColor=vec4(col,1.);
}`,wo=e=>{let t=e.replace(`#`,``),n=parseInt(t.length===3?t.replace(/./g,`$&$&`):t,16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]};function To({colors:e=[`#FF8A3D`,`#FF3D8B`,`#7C5CFF`],background:t=`#0C1014`,speed:n=1,grain:r=.08,interactive:i=!0,className:a=``,children:o}){let s=(0,_.useRef)(null),c=(0,_.useRef)(null),l=(0,_.useRef)({});return l.current={colors:e,background:t,speed:n,grain:r,interactive:i},(0,_.useEffect)(()=>{let e=c.current,t=s.current,n=e.getContext(`webgl`,{antialias:!1,alpha:!1});if(!n)return;let r=(e,t)=>{let r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r},i=n.createProgram();n.attachShader(i,r(n.VERTEX_SHADER,So)),n.attachShader(i,r(n.FRAGMENT_SHADER,Co)),n.linkProgram(i),n.useProgram(i);let a=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,a),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let o=n.getAttribLocation(i,`p`);n.enableVertexAttribArray(o),n.vertexAttribPointer(o,2,n.FLOAT,!1,0,0);let u=e=>n.getUniformLocation(i,e),d={res:u(`uRes`),time:u(`uTime`),mouse:u(`uMouse`),grain:u(`uGrain`),c1:u(`uC1`),c2:u(`uC2`),c3:u(`uC3`),bg:u(`uBg`)},f=()=>{let r=Math.min(window.devicePixelRatio||1,1.5),{width:i,height:a}=t.getBoundingClientRect();e.width=Math.max(1,Math.round(i*r)),e.height=Math.max(1,Math.round(a*r)),n.viewport(0,0,e.width,e.height)},p=new ResizeObserver(f);p.observe(t),f();let m={x:.5,y:.5,tx:.5,ty:.5},h=e=>{let n=t.getBoundingClientRect();m.tx=(e.clientX-n.left)/n.width,m.ty=1-(e.clientY-n.top)/n.height};window.addEventListener(`pointermove`,h);let g=!0,_=new IntersectionObserver(([e])=>g=e.isIntersecting);_.observe(t);let v=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,y=0,b=0,x=performance.now(),S=t=>{let r=l.current,i=Math.min((t-x)/1e3,.05);if(x=t,g){b+=i*.35*r.speed,r.interactive&&(m.x+=(m.tx-m.x)*.04,m.y+=(m.ty-m.y)*.04);let[t,a,o]=r.colors.map(wo);n.uniform2f(d.res,e.width,e.height),n.uniform1f(d.time,b),n.uniform2f(d.mouse,r.interactive?m.x:.5,r.interactive?m.y:.5),n.uniform1f(d.grain,r.grain),n.uniform3fv(d.c1,t),n.uniform3fv(d.c2,a||t),n.uniform3fv(d.c3,o||t),n.uniform3fv(d.bg,wo(r.background)),n.drawArrays(n.TRIANGLES,0,3)}v||(y=requestAnimationFrame(S))};return y=requestAnimationFrame(S),()=>{cancelAnimationFrame(y),p.disconnect(),_.disconnect(),window.removeEventListener(`pointermove`,h),n.getExtension(`WEBGL_lose_context`)?.loseContext()}},[]),(0,M.jsxs)(`div`,{ref:s,className:`liquid-gradient ${a}`,style:{"--lg-fallback":`linear-gradient(135deg, ${e.join(`, `)})`},children:[(0,M.jsx)(`canvas`,{ref:c,className:`liquid-gradient__canvas`,"aria-hidden":`true`}),o&&(0,M.jsx)(`div`,{className:`liquid-gradient__content`,children:o})]})}function Eo({children:e,strength:t=.35,padding:n=80,disabled:r=!1,className:i=``}){let a=(0,_.useRef)(null),o=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let e=a.current,i=o.current;if(!e||!i)return;let s=()=>{i.style.transition=`transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)`,i.style.transform=`translate3d(0, 0, 0)`};if(r){s();return}let c=!1,l=r=>{let a=e.getBoundingClientRect(),o=r.clientX-(a.left+a.width/2),l=r.clientY-(a.top+a.height/2);Math.abs(o)<a.width/2+n&&Math.abs(l)<a.height/2+n?(c=!0,i.style.transition=`transform 0.2s ease-out`,i.style.transform=`translate3d(${o*t}px, ${l*t}px, 0)`):c&&(c=!1,s())};return window.addEventListener(`pointermove`,l),()=>{window.removeEventListener(`pointermove`,l)}},[t,n,r]),(0,M.jsx)(`div`,{ref:a,className:`magnet ${i}`,children:(0,M.jsx)(`div`,{ref:o,className:`magnet__inner`,children:e})})}var Do=[`0`,`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`],Oo=(e,t,n)=>{let[r,i]=Math.abs(e).toFixed(t).split(`.`),a=r.replace(/\B(?=(\d{3})+$)/g,n);return i?`${a}.${i}`:a};function ko({value:e=12480,decimals:t=0,prefix:n=``,suffix:r=``,separator:i=`,`,duration:a=1600,stagger:o=70,className:s=``}){let c=(0,_.useRef)(null),[l,u]=(0,_.useState)(!1);(0,_.useEffect)(()=>{let e=new IntersectionObserver(([t])=>{t.isIntersecting&&(u(!0),e.disconnect())},{threshold:.4});return e.observe(c.current),()=>e.disconnect()},[]);let d=Oo(e,t,i),f=e<0?`-`:``,p=Array.from(d),m=p.filter(e=>e>=`0`&&e<=`9`).length;return(0,M.jsxs)(`span`,{ref:c,className:`number-ticker ${s}`,role:`img`,"aria-label":`${f}${n}${d}${r}`,children:[(0,M.jsx)(`span`,{"aria-hidden":`true`,children:f+n}),p.map((e,t)=>{let n=p.length-t;return e<`0`||e>`9`?(0,M.jsx)(`span`,{"aria-hidden":`true`,children:e},`s${n}`):(m--,(0,M.jsx)(`span`,{className:`number-ticker__window`,"aria-hidden":`true`,children:(0,M.jsx)(`span`,{className:`number-ticker__reel`,style:{transform:`translateY(${l?-Number(e)*10:0}%)`,transitionDuration:`${a}ms`,transitionDelay:`${m*o}ms`},children:Do.map(e=>(0,M.jsx)(`span`,{children:e},e))})},`d${n}`))}),(0,M.jsx)(`span`,{"aria-hidden":`true`,children:r})]})}function Ao({count:e=90,color:t=`#FF8A3D`,linkDistance:n=120,speed:r=.4,mouseRadius:i=140,className:a=``,children:o}){let s=(0,_.useRef)(null),c=(0,_.useRef)(null),l=(0,_.useRef)({});return l.current={color:t,linkDistance:n,speed:r,mouseRadius:i},(0,_.useEffect)(()=>{let t=s.current,n=c.current,r=n.getContext(`2d`),i=0,a=0,o=1,u=[],d={x:-9999,y:-9999},f=()=>{u=Array.from({length:e},()=>({x:Math.random()*i,y:Math.random()*a,vx:Math.random()-.5,vy:Math.random()-.5,r:Math.random()*1.6+.6}))},p=()=>{o=Math.min(window.devicePixelRatio||1,2);let e=t.getBoundingClientRect();i=e.width,a=e.height,n.width=Math.round(i*o),n.height=Math.round(a*o),u.length||f()},m=new ResizeObserver(p);m.observe(t),p();let h=e=>{let n=t.getBoundingClientRect();d.x=e.clientX-n.left,d.y=e.clientY-n.top},g=()=>{d.x=d.y=-9999};window.addEventListener(`pointermove`,h),document.addEventListener(`pointerleave`,g);let _=!0,v=new IntersectionObserver(([e])=>_=e.isIntersecting);v.observe(t);let y=0,b=()=>{if(y=requestAnimationFrame(b),!_)return;let{color:e,linkDistance:t,speed:n,mouseRadius:s}=l.current;r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,i,a),r.fillStyle=e,r.strokeStyle=e;for(let e of u){if(s>0){let t=e.x-d.x,n=e.y-d.y,r=Math.hypot(t,n);if(r<s&&r>0){let i=(1-r/s)*1.6;e.x+=t/r*i,e.y+=n/r*i}}e.x+=e.vx*n,e.y+=e.vy*n,e.x<0&&(e.x+=i),e.x>i&&(e.x-=i),e.y<0&&(e.y+=a),e.y>a&&(e.y-=a)}r.lineWidth=1;for(let e=0;e<u.length;e++){let n=u[e];for(let i=e+1;i<u.length;i++){let e=u[i],a=Math.hypot(n.x-e.x,n.y-e.y);a<t&&(r.globalAlpha=(1-a/t)*.35,r.beginPath(),r.moveTo(n.x,n.y),r.lineTo(e.x,e.y),r.stroke())}}r.globalAlpha=.9;for(let e of u)r.beginPath(),r.arc(e.x,e.y,e.r,0,Math.PI*2),r.fill();r.globalAlpha=1};return y=requestAnimationFrame(b),()=>{cancelAnimationFrame(y),m.disconnect(),v.disconnect(),window.removeEventListener(`pointermove`,h),document.removeEventListener(`pointerleave`,g)}},[e]),(0,M.jsxs)(`div`,{ref:s,className:`particle-field ${a}`,children:[(0,M.jsx)(`canvas`,{ref:c,className:`particle-field__canvas`,"aria-hidden":`true`}),o&&(0,M.jsx)(`div`,{className:`particle-field__content`,children:o})]})}function jo({words:e=[`websites`,`products`,`brands`],interval:t=2200,stagger:n=30,className:r=``}){let[i,a]=(0,_.useState)(0),[o,s]=(0,_.useState)(`auto`),c=(0,_.useRef)(null);(0,_.useEffect)(()=>{if(e.length<2)return;let n=setInterval(()=>a(t=>(t+1)%e.length),t);return()=>clearInterval(n)},[e.length,t]),(0,_.useLayoutEffect)(()=>{c.current&&s(`${c.current.offsetWidth}px`)},[i,e]);let l=e[i%e.length]||``;return(0,M.jsxs)(`span`,{className:`rotating-text ${r}`,style:{width:o},"aria-live":`polite`,children:[(0,M.jsx)(`span`,{ref:c,className:`rotating-text__measure`,"aria-hidden":`true`,children:l}),(0,M.jsx)(`span`,{className:`rotating-text__word`,"aria-label":l,children:Array.from(l).map((e,t)=>(0,M.jsx)(`span`,{"aria-hidden":`true`,className:`rotating-text__char`,style:{animationDelay:`${t*n}ms`},children:e===` `?`\xA0`:e},t))},i)]})}function Mo({text:e=`Decrypting the future`,trigger:t=`both`,speed:n=30,scramble:r=6,characters:i=`!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`,as:a=`span`,className:o=``}){let s=(0,_.useRef)(null),c=(0,_.useRef)(0),[l,u]=(0,_.useState)(e),d=(0,_.useCallback)(()=>{clearInterval(c.current);let t=0,a=+e.length+r;c.current=setInterval(()=>{let n=Math.max(0,t-r);u(Array.from(e).map((e,t)=>e===` `||t<n?e:i[Math.floor(Math.random()*i.length)]).join(``)),t++>=a&&(clearInterval(c.current),u(e))},n)},[e,n,r,i]);return(0,_.useEffect)(()=>{if(u(e),t===`hover`)return;let n=s.current,r=new IntersectionObserver(([e])=>{e.isIntersecting&&(d(),r.disconnect())});return r.observe(n),()=>{r.disconnect(),clearInterval(c.current)}},[e,t,d]),(0,M.jsx)(a,{ref:s,"aria-label":e,className:`scramble-text ${o}`,onMouseEnter:t===`view`?void 0:d,children:(0,M.jsx)(`span`,{"aria-hidden":`true`,children:l})})}function No({text:e=`Great interfaces feel inevitable. Every pixel earns its place, every motion has a reason.`,dimOpacity:t=.15,start:n=.85,end:r=.35,scrollContainer:i,as:a=`p`,className:o=``}){let s=(0,_.useRef)(null),c=e.split(/\s+/);return(0,_.useEffect)(()=>{let e=s.current,t=i?.current||window,a=0,o=()=>{a=0;let i=e.getBoundingClientRect(),o=t===window?{top:0,height:window.innerHeight}:t.getBoundingClientRect(),s=o.top+o.height*n,c=o.top+o.height*r-i.height,l=Math.min(1,Math.max(0,(s-i.top)/(s-c)));e.style.setProperty(`--sh-p`,l.toFixed(4))},c=()=>{a||=requestAnimationFrame(o)};return o(),t.addEventListener(`scroll`,c,{passive:!0}),window.addEventListener(`resize`,c),()=>{cancelAnimationFrame(a),t.removeEventListener(`scroll`,c),window.removeEventListener(`resize`,c)}},[i,n,r]),(0,M.jsx)(a,{ref:s,className:`scroll-highlight ${o}`,style:{"--sh-n":c.length,"--sh-dim":t},children:c.map((e,t)=>(0,M.jsxs)(`span`,{className:`scroll-highlight__word`,style:{"--i":t},children:[e,` `]},t))})}function Po({text:e=`Shiny text`,speed:t=3,baseColor:n=`#8A93A0`,shineColor:r=`#FFFFFF`,disabled:i=!1,className:a=``}){return(0,M.jsx)(`span`,{className:`shiny-text ${i?`is-disabled`:``} ${a}`,style:{"--shiny-speed":`${t}s`,"--shiny-base":n,"--shiny-shine":r},children:e})}var Fo=` ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:!?-&/`;function Io({target:e,stepMs:t}){let[n,r]=(0,_.useState)(` `),[i,a]=(0,_.useState)(` `),[o,s]=(0,_.useState)(0);return(0,_.useEffect)(()=>{if(n===e)return;let i=setTimeout(()=>{let t=Fo.indexOf(n),i=t<0||Fo.indexOf(e)<0||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?e:Fo[(t+1)%45];a(n),r(i),s(e=>e+1)},t);return()=>clearTimeout(i)},[n,e,t]),(0,M.jsxs)(`span`,{className:`split-flap__tile`,children:[(0,M.jsx)(`span`,{className:`split-flap__half split-flap__half--top`,children:(0,M.jsx)(`span`,{className:`split-flap__glyph`,children:n})}),(0,M.jsx)(`span`,{className:`split-flap__half split-flap__half--bottom`,children:(0,M.jsx)(`span`,{className:`split-flap__glyph`,children:i})}),o>0&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`span`,{className:`split-flap__half split-flap__half--top split-flap__leaf split-flap__leaf--top`,children:(0,M.jsx)(`span`,{className:`split-flap__glyph`,children:i})},`t${o}`),(0,M.jsx)(`span`,{className:`split-flap__half split-flap__half--bottom split-flap__leaf split-flap__leaf--bottom`,children:(0,M.jsx)(`span`,{className:`split-flap__glyph`,children:n})},`b${o}`)]})]})}function Lo({words:e=[`DEPARTING`,`ON TIME`,`BOARDING`],interval:t=3200,stepMs:n=60,length:r=0,tileColor:i=`#1B1B18`,textColor:a=`#ECE8DF`,className:o=``}){let s=(0,_.useRef)(null),[c,l]=(0,_.useState)(!1),[u,d]=(0,_.useState)(0),f=e.length?e.map(e=>String(e).toUpperCase()):[``],p=r||Math.max(...f.map(e=>e.length)),m=f[u%f.length],h=(c?m:``).padEnd(p,` `).slice(0,p);return(0,_.useEffect)(()=>{let e=new IntersectionObserver(([e])=>e.isIntersecting&&l(!0),{threshold:.3});return s.current&&e.observe(s.current),()=>e.disconnect()},[]),(0,_.useEffect)(()=>{if(!c||f.length<2)return;let e=setTimeout(()=>d(e=>(e+1)%f.length),45*n+t);return()=>clearTimeout(e)},[c,u,f.length,n,t]),(0,M.jsxs)(`span`,{ref:s,className:`split-flap ${o}`,style:{"--sf-tile":i,"--sf-text":a,"--sf-step":`${n}ms`},children:[(0,M.jsx)(`span`,{className:`split-flap__sr`,"aria-live":`polite`,children:m}),(0,M.jsx)(`span`,{className:`split-flap__board`,"aria-hidden":`true`,children:Array.from(h).map((e,t)=>(0,M.jsx)(Io,{target:e,stepMs:n},t))})]})}function Ro({text:e=`Hello, CoderGallery!`,splitBy:t=`chars`,delay:n=35,duration:r=700,from:i=`bottom`,threshold:a=.2,as:o=`p`,className:s=``}){let c=(0,_.useRef)(null),[l,u]=(0,_.useState)(!1);(0,_.useEffect)(()=>{let e=c.current;if(!e)return;let t=new IntersectionObserver(([e])=>{e.isIntersecting&&(u(!0),t.disconnect())},{threshold:a});return t.observe(e),()=>t.disconnect()},[a]);let d=0,f=(e,t)=>(0,M.jsx)(`span`,{className:`split-text__piece`,style:{transitionDelay:`${d++*n}ms`,transitionDuration:`${r}ms`},children:e},t),p=e.split(` `);return(0,M.jsx)(o,{ref:c,"aria-label":e,className:`split-text split-text--${i} ${l?`is-visible`:``} ${s}`,children:p.map((e,n)=>(0,M.jsxs)(`span`,{"aria-hidden":`true`,children:[(0,M.jsx)(`span`,{className:`split-text__word`,children:t===`words`?f(e,n):Array.from(e).map((e,t)=>f(e,`${n}-${t}`))}),n<p.length-1&&` `]},n))})}function zo({children:e,spotlightColor:t=`rgba(255, 138, 61, 0.22)`,size:n=380,className:r=``,style:i={},...a}){let o=(0,_.useRef)(null);return(0,M.jsx)(`div`,{ref:o,onPointerMove:e=>{let t=o.current;if(!t)return;let n=t.getBoundingClientRect();t.style.setProperty(`--spot-x`,`${e.clientX-n.left}px`),t.style.setProperty(`--spot-y`,`${e.clientY-n.top}px`)},className:`spotlight-card ${r}`,...a,style:{...i,"--spot-color":t,"--spot-size":`${n}px`},children:e})}function Bo({children:e,top:t=80,offset:n=14,gap:r=120,scaleStep:i=.05,dim:a=.12,scrollContainer:o,className:s=``}){let c=(0,_.useRef)(null),l=_.Children.toArray(e);return(0,_.useEffect)(()=>{let e=c.current,r=o?.current||window,s=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,l=0,u=()=>{l=0;let o=Array.from(e.children),s=r===window?0:r.getBoundingClientRect().top,c=o.map((e,r)=>{if(r===0)return 0;let i=o[r-1].getBoundingClientRect(),a=s+t+(r-1)*n,c=a+i.height,l=a+n,u=e.getBoundingClientRect().top;return Math.min(1,Math.max(0,(c-u)/Math.max(1,c-l)))}),u=0;for(let e=o.length-1;e>=0;e--){let t=o[e].firstElementChild;t.style.setProperty(`--ss-scale`,String(1-u*i)),t.style.setProperty(`--ss-dim`,String(Math.max(0,1-u*a))),u+=c[e]}},d=()=>{l||=requestAnimationFrame(u)};if(!s)return u(),r.addEventListener(`scroll`,d,{passive:!0}),window.addEventListener(`resize`,d),()=>{cancelAnimationFrame(l),r.removeEventListener(`scroll`,d),window.removeEventListener(`resize`,d)}},[o,t,n,i,a,l.length]),(0,M.jsx)(`div`,{ref:c,className:`stack-scroll ${s}`,style:{"--ss-gap":`${r}px`},children:l.map((e,r)=>(0,M.jsx)(`div`,{className:`stack-scroll__item`,style:{top:`${t+r*n}px`},children:(0,M.jsx)(`div`,{className:`stack-scroll__card`,children:e})},r))})}var Vo=e=>typeof e==`string`?{label:e}:e,Ho=(e,t,n)=>{if(e.has(t)===n)return e;let r=new Set(e);return n?r.add(t):r.delete(t),r},Uo=(e,t)=>e.code?e.code===t.code||e.code===t.key:e.label.toLowerCase()===t.key.toLowerCase();function Wo({keys:e=[`C`,`O`,`D`,`E`],size:t=64,depth:n=7,gap:r=10,color:i=`#ECE8DF`,textColor:a=`#121210`,sideColor:o=``,keyboard:s=!0,onPress:c=null,className:l=``}){let u=e.map(Vo),[d,f]=(0,_.useState)(()=>new Set),p=(0,_.useRef)({});p.current={list:u,onPress:c};let m=(e,t)=>f(n=>Ho(n,e,t));return(0,_.useEffect)(()=>{if(!s)return;let e=(e,t)=>f(n=>Ho(n,e,t)),t=t=>{if(t.repeat)return;let{list:n,onPress:r}=p.current;n.forEach((n,i)=>{Uo(n,t)&&(e(i,!0),r?.(n.code??n.label))})},n=t=>p.current.list.forEach((n,r)=>Uo(n,t)&&e(r,!1)),r=()=>f(new Set);return window.addEventListener(`keydown`,t),window.addEventListener(`keyup`,n),window.addEventListener(`blur`,r),()=>{window.removeEventListener(`keydown`,t),window.removeEventListener(`keyup`,n),window.removeEventListener(`blur`,r)}},[s]),(0,M.jsx)(`div`,{className:`tactile-keys ${l}`,style:{"--tk-size":`${t}px`,"--tk-depth":`${n}px`,"--tk-gap":`${r}px`,"--tk-color":i,"--tk-text":a,"--tk-side":o||`color-mix(in srgb, ${i} 68%, #000)`},children:u.map((e,t)=>(0,M.jsx)(`button`,{type:`button`,className:`tactile-keys__key`,"data-down":d.has(t)||void 0,style:{width:`calc(var(--tk-size) * ${e.width??1} + var(--tk-gap) * ${(e.width??1)-1})`},"aria-label":e.aria??e.label,onPointerDown:n=>{n.currentTarget.setPointerCapture?.(n.pointerId),m(t,!0),c?.(e.code??e.label)},onPointerUp:()=>m(t,!1),onPointerCancel:()=>m(t,!1),onKeyDown:n=>{n.key!==`Enter`&&n.key!==` `||n.repeat||(m(t,!0),c?.(e.code??e.label))},onKeyUp:e=>(e.key===`Enter`||e.key===` `)&&m(t,!1),children:(0,M.jsx)(`span`,{className:`tactile-keys__cap`,children:e.label})},t))})}var Go=e=>e.startsWith(`$ `)?{kind:`cmd`,text:e.slice(2)}:e.startsWith(`✓ `)?{kind:`ok`,text:e.slice(2)}:e.startsWith(`# `)?{kind:`dim`,text:e.slice(2)}:{kind:`out`,text:e};function Ko({lines:e=[`$ npm create vite@latest my-app`,`# Scaffolding project in ./my-app`,`$ cd my-app && npm install`,`added 214 packages in 6s`,`$ npm run dev`,`✓ ready in 312 ms`,`# Local: http://localhost:5173/`],title:t=`zsh`,prompt:n=`$`,typeSpeed:r=42,lineDelay:i=420,loop:a=!0,accent:o=`#B3C7A6`,className:s=``}){let c=e.map(Go),l=(0,_.useRef)(null),[u,d]=(0,_.useState)(!1),[f,p]=(0,_.useState)(0),[m,h]=(0,_.useState)(0),[g,v]=(0,_.useState)(!1);(0,_.useEffect)(()=>{let e=new IntersectionObserver(([e])=>e.isIntersecting&&d(!0),{threshold:.35});l.current&&e.observe(l.current);let t=setTimeout(()=>v(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches));return()=>{e.disconnect(),clearTimeout(t)}},[]),(0,_.useEffect)(()=>{if(!u||g)return;let t;if(f>=e.length)a&&(t=setTimeout(()=>{p(0),h(0)},2600));else{let n=Go(e[f]);t=n.kind===`cmd`&&m<n.text.length?setTimeout(()=>h(e=>e+1),r*(.6+Math.random()*.8)):setTimeout(()=>{p(e=>e+1),h(0)},n.kind===`cmd`?i*1.4:i)}return()=>clearTimeout(t)},[u,g,f,m,e,a,r,i]);let y=g?c.length:f;return(0,M.jsxs)(`div`,{ref:l,className:`terminal ${s}`,style:{"--term-accent":o},children:[(0,M.jsxs)(`div`,{className:`terminal__bar`,children:[(0,M.jsxs)(`span`,{className:`terminal__dots`,"aria-hidden":`true`,children:[(0,M.jsx)(`i`,{}),(0,M.jsx)(`i`,{}),(0,M.jsx)(`i`,{})]}),(0,M.jsx)(`span`,{className:`terminal__title`,children:t})]}),(0,M.jsx)(`pre`,{className:`terminal__sr`,children:e.join(`
`)}),(0,M.jsx)(`div`,{className:`terminal__body`,"aria-hidden":`true`,children:c.map((e,t)=>{let r=t<y||t===y&&e.kind===`cmd`&&u,i=t===y&&e.kind===`cmd`?e.text.slice(0,m):e.text,a=!g&&u&&t===y&&e.kind===`cmd`;return(0,M.jsxs)(`div`,{className:`terminal__line terminal__line--${e.kind}`,"data-hidden":!r||void 0,children:[e.kind===`cmd`&&(0,M.jsx)(`span`,{className:`terminal__prompt`,children:n}),e.kind===`ok`&&(0,M.jsx)(`span`,{className:`terminal__tick`,children:`✓`}),(0,M.jsx)(`span`,{children:i}),a&&(0,M.jsx)(`span`,{className:`terminal__caret`})]},t)})})]})}function qo({color:e=`currentColor`,cellSize:t=32,gap:n=3,duration:r=900,brush:i=1,grid:a=!0,className:o=``,children:s}){let c=(0,_.useRef)(null),l=(0,_.useRef)(null),u=(0,_.useRef)({}),d=(0,_.useRef)(null);return u.current={color:e,cellSize:t,gap:n,duration:r,brush:i,grid:a},(0,_.useEffect)(()=>{let e=c.current,t=l.current,n=t.getContext(`2d`),r=0,i=0,a=1,o=0,s=new Map,f=null,p=()=>{let{color:t,cellSize:o,gap:c,duration:l,grid:d}=u.current,f=t===`currentColor`?getComputedStyle(e).color:t,p=performance.now();if(n.setTransform(a,0,0,a,0,0),n.clearRect(0,0,r,i),n.fillStyle=f,n.strokeStyle=f,d){n.globalAlpha=.07,n.lineWidth=1,n.beginPath();for(let e=o;e<r;e+=o)n.moveTo(Math.round(e)+.5,0),n.lineTo(Math.round(e)+.5,i);for(let e=o;e<i;e+=o)n.moveTo(0,Math.round(e)+.5),n.lineTo(r,Math.round(e)+.5);n.stroke()}for(let[e,t]of s){let r=(p-t)/l;if(r>=1){s.delete(e);continue}let[i,a]=e.split(`,`).map(Number),u=1-r,d=c/2+r*o*.18;n.globalAlpha=u*u*.9,n.fillRect(i*o+d,a*o+d,o-d*2,o-d*2)}n.globalAlpha=1},m=()=>{o=0,p(),s.size&&(o=requestAnimationFrame(m))},h=()=>{o||=requestAnimationFrame(m)},g=(e,t)=>{let{cellSize:n,brush:r}=u.current,i=Math.floor(e/n),a=Math.floor(t/n),o=Math.max(0,Math.round(r)-1),c=performance.now();for(let e=-o;e<=o;e++)for(let t=-o;t<=o;t++)t*t+e*e>o*o+o||s.set(`${i+t},${a+e}`,c)},_=t=>{let n=e.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;if(f){let e=Math.ceil(Math.hypot(r-f[0],i-f[1])/(u.current.cellSize/2));for(let t=1;t<e;t++)g(f[0]+(r-f[0])*t/e,f[1]+(i-f[1])*t/e)}g(r,i),f=[r,i],h()},v=()=>{f=null},y=()=>{a=Math.min(window.devicePixelRatio||1,2);let n=e.getBoundingClientRect();r=n.width,i=n.height,t.width=Math.round(r*a),t.height=Math.round(i*a),p()},b=new ResizeObserver(y);return b.observe(e),y(),d.current=p,e.addEventListener(`pointermove`,_),e.addEventListener(`pointerleave`,v),()=>{cancelAnimationFrame(o),b.disconnect(),d.current=null,e.removeEventListener(`pointermove`,_),e.removeEventListener(`pointerleave`,v)}},[]),(0,_.useEffect)(()=>{let e=requestAnimationFrame(()=>d.current?.());return()=>cancelAnimationFrame(e)},[e,t,a]),(0,M.jsxs)(`div`,{ref:c,className:`tile-trail ${o}`,children:[(0,M.jsx)(`canvas`,{ref:l,className:`tile-trail__canvas`,"aria-hidden":`true`}),s&&(0,M.jsx)(`div`,{className:`tile-trail__content`,children:s})]})}function Jo({children:e,maxTilt:t=12,scale:n=1.03,glare:r=!0,glareOpacity:i=.35,className:a=``}){let o=(0,_.useRef)(null);return(0,M.jsx)(`div`,{className:`tilt-card-wrap ${a}`,children:(0,M.jsxs)(`div`,{ref:o,className:`tilt-card`,onPointerMove:e=>{let r=o.current,i=r.getBoundingClientRect(),a=(e.clientX-i.left)/i.width,s=(e.clientY-i.top)/i.height;r.style.setProperty(`--tilt-x`,`${(.5-s)*t*2}deg`),r.style.setProperty(`--tilt-y`,`${(a-.5)*t*2}deg`),r.style.setProperty(`--glare-x`,`${a*100}%`),r.style.setProperty(`--glare-y`,`${s*100}%`),r.style.setProperty(`--tilt-scale`,n),r.classList.add(`is-active`)},onPointerLeave:()=>{let e=o.current;e.style.setProperty(`--tilt-x`,`0deg`),e.style.setProperty(`--tilt-y`,`0deg`),e.style.setProperty(`--tilt-scale`,1),e.classList.remove(`is-active`)},style:{"--glare-opacity":i},children:[e,r&&(0,M.jsx)(`span`,{className:`tilt-card__glare`,"aria-hidden":`true`})]})})}function F({phrases:e=[`Hello, world.`,`Ship something today.`],typeSpeed:t=70,deleteSpeed:n=35,pause:r=1600,loop:i=!0,caret:a=`bar`,as:o=`span`,className:s=``}){let[c,l]=(0,_.useState)(0),[u,d]=(0,_.useState)(0),[f,p]=(0,_.useState)(!1),m=e[c%e.length]||``,h=Array.from(m);return(0,_.useEffect)(()=>{if(!e.length)return;let a=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=c%e.length===e.length-1,s;return a?u===h.length?(i||!o)&&(s=setTimeout(()=>{d(0),l(t=>(t+1)%e.length)},r*1.5)):s=setTimeout(()=>d(h.length),0):!f&&u<h.length?s=setTimeout(()=>d(e=>e+1),t*(.6+Math.random()*.8)):f?s=u>0?setTimeout(()=>d(e=>e-1),n):setTimeout(()=>{p(!1),l(t=>(t+1)%e.length)},t*3):(i||!o)&&(s=setTimeout(()=>p(!0),r)),()=>clearTimeout(s)},[u,f,c,h.length,e.length,t,n,r,i]),(0,M.jsxs)(o,{className:`typewriter ${s}`,children:[(0,M.jsx)(`span`,{className:`typewriter__sr`,children:e.join(`. `)}),(0,M.jsxs)(`span`,{"aria-hidden":`true`,children:[h.slice(0,u).join(``),(0,M.jsx)(`span`,{className:`typewriter__caret typewriter__caret--${a}`,"data-typing":u<h.length||f?``:void 0})]})]})}function I({children:e,speed:t=60,velocityFactor:n=4,direction:r=`left`,pauseOnHover:i=!0,gap:a=40,className:o=``}){let s=(0,_.useRef)(null),c=(0,_.useRef)(null),l=(0,_.useRef)({});l.current={speed:t,velocityFactor:n,direction:r,pauseOnHover:i},(0,_.useEffect)(()=>{let e=c.current,t=s.current,n=0,r=0,i=1,a=!1,o=window.scrollY,u=performance.now(),d=0,f=()=>a=!0,p=()=>a=!1;t.addEventListener(`pointerenter`,f),t.addEventListener(`pointerleave`,p);let m=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,h=t=>{let s=l.current,c=Math.min((t-u)/1e3,.05);u=t;let f=window.scrollY-o;o=window.scrollY,f!==0&&(i=f>0?1:-1),r+=(Math.abs(f)*s.velocityFactor/20-r)*.08;let p=s.direction===`left`?1:-1,g=s.pauseOnHover&&a||m?0:s.speed*(1+r)*p*i,_=e.scrollWidth/2;n-=g*c,_>0&&(n<=-_&&(n+=_),n>0&&(n-=_)),e.style.transform=`translate3d(${n}px, 0, 0)`,d=requestAnimationFrame(h)};return d=requestAnimationFrame(h),()=>{cancelAnimationFrame(d),t.removeEventListener(`pointerenter`,f),t.removeEventListener(`pointerleave`,p)}},[]);let u=t=>(0,M.jsx)(`div`,{className:`velocity-marquee__group`,"aria-hidden":t===`b`,style:{gap:a,paddingRight:a},children:e},t);return(0,M.jsx)(`div`,{ref:s,className:`velocity-marquee ${o}`,children:(0,M.jsxs)(`div`,{ref:c,className:`velocity-marquee__track`,children:[u(`a`),u(`b`)]})})}function Yo({color:e=`currentColor`,lines:t=22,amplitude:n=18,speed:r=1,lineWidth:i=1,radius:a=160,className:o=``,children:s}){let c=(0,_.useRef)(null),l=(0,_.useRef)(null),u=(0,_.useRef)({});return u.current={color:e,lines:t,amplitude:n,speed:r,lineWidth:i,radius:a},(0,_.useEffect)(()=>{let e=c.current,t=l.current,n=t.getContext(`2d`),r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=0,a=0,o=1,s={x:-9999,y:-9999,on:!1,f:0},d=0,f=!0,p=0,m=performance.now(),h=()=>{let{color:t,lines:r,amplitude:c,speed:l,lineWidth:d,radius:f}=u.current,m=t===`currentColor`?getComputedStyle(e).color:t;n.setTransform(o,0,0,o,0,0),n.clearRect(0,0,i,a),n.strokeStyle=m,n.lineWidth=d,n.lineJoin=`round`;let h=p*l;for(let e=0;e<r;e++){let t=(e+.5)/r*a,o=e/Math.max(1,r-1);n.globalAlpha=.18+.42*(1-Math.abs(o-.5)*2),n.beginPath();for(let r=-8;r<=i+8;r+=8){let i=t+Math.sin(r*.006+h*.9+e*.35)*c+Math.sin(r*.013-h*.6+e*.6)*c*.45;if(f>0&&s.f>.001){let e=r-s.x,t=i-s.y,n=Math.hypot(e,t);if(n<f){let e=(1-n/f)**2*s.f;i+=Math.tanh(t/24)*e*f*.35}}r===-8?n.moveTo(r,i):n.lineTo(r,i)}n.stroke()}n.globalAlpha=1},g=e=>{if(d=0,!f)return;r||(p+=Math.min(64,e-m)/1e3),m=e;let t=+!!s.on;s.f+=(t-s.f)*.1,h(),(!r||Math.abs(s.f-t)>.01)&&(d=requestAnimationFrame(g))},_=()=>{!d&&f&&(m=performance.now(),d=requestAnimationFrame(g))},v=()=>{o=Math.min(window.devicePixelRatio||1,2);let n=e.getBoundingClientRect();i=n.width,a=n.height,t.width=Math.round(i*o),t.height=Math.round(a*o),h()},y=new ResizeObserver(v);y.observe(e),v();let b=t=>{let n=e.getBoundingClientRect();s.x=t.clientX-n.left,s.y=t.clientY-n.top,s.on=!0,_()},x=()=>{s.on=!1,_()};e.addEventListener(`pointermove`,b),e.addEventListener(`pointerleave`,x);let S=new IntersectionObserver(([e])=>{f=e.isIntersecting,f&&_()});return S.observe(e),_(),()=>{cancelAnimationFrame(d),y.disconnect(),S.disconnect(),e.removeEventListener(`pointermove`,b),e.removeEventListener(`pointerleave`,x)}},[]),(0,M.jsxs)(`div`,{ref:c,className:`wave-lines ${o}`,children:[(0,M.jsx)(`canvas`,{ref:l,className:`wave-lines__canvas`,"aria-hidden":`true`}),s&&(0,M.jsx)(`div`,{className:`wave-lines__content`,children:s})]})}function Xo({children:e,left:t=`Look`,right:n=`closer.`,length:r=2.5,startScale:i=.28,radius:a=24,scrollContainer:o,className:s=``}){let c=(0,_.useRef)(null),l=(0,_.useRef)(null),u=(0,_.useRef)({}),d=(0,_.useRef)(null);return u.current={length:r,startScale:i,radius:a},(0,_.useEffect)(()=>{let e=c.current,t=l.current;if(!e||!t)return;let n=o?.current??null,r=n??window,i=0,a=()=>{i=0;let{length:r,startScale:a,radius:o}=u.current,s=n?n.clientHeight:window.innerHeight,c=Math.max(1,s*r);Math.abs(e.offsetHeight-c)>1&&(e.style.height=`${c}px`),t.style.height=`${s}px`;let l=e.getBoundingClientRect().top-(n?n.getBoundingClientRect().top:0),d=Math.min(1,Math.max(0,-l/Math.max(1,c-s))),f=d*d*(3-2*d),p=a+(1-a)*f,m=t.clientWidth;t.style.setProperty(`--zr-x`,`${(1-p)*m/2}px`),t.style.setProperty(`--zr-y`,`${(1-p)*s/2}px`),t.style.setProperty(`--zr-r`,`${o*(1-f)}px`),t.style.setProperty(`--zr-gap`,`${a*m/2}px`),t.style.setProperty(`--zr-shift`,`${f*m*.35}px`),t.style.setProperty(`--zr-p`,f.toFixed(4))},s=()=>{i||=requestAnimationFrame(a)};a(),d.current=s,r.addEventListener(`scroll`,s,{passive:!0}),window.addEventListener(`resize`,s);let f=new ResizeObserver(s);return f.observe(t),()=>{cancelAnimationFrame(i),d.current=null,r.removeEventListener(`scroll`,s),window.removeEventListener(`resize`,s),f.disconnect()}},[o]),(0,_.useEffect)(()=>{d.current?.()},[r,i,a]),(0,M.jsx)(`div`,{ref:c,className:`zoom-reveal ${s}`,children:(0,M.jsxs)(`div`,{ref:l,className:`zoom-reveal__stage`,children:[(0,M.jsxs)(`div`,{className:`zoom-reveal__words`,"aria-hidden":`true`,children:[(0,M.jsx)(`span`,{className:`zoom-reveal__word zoom-reveal__word--left`,children:t}),(0,M.jsx)(`span`,{className:`zoom-reveal__word zoom-reveal__word--right`,children:n})]}),(0,M.jsx)(`span`,{className:`zoom-reveal__sr`,children:`${t} ${n}`}),(0,M.jsx)(`div`,{className:`zoom-reveal__window`,children:e})]})})}var Zo=Object.assign({"./components/Aurora.css":ur,"./components/Aurora.jsx":dr,"./components/BorderBeam.css":fr,"./components/BorderBeam.jsx":pr,"./components/CardStack.css":mr,"./components/CardStack.jsx":hr,"./components/ClickSpark.css":gr,"./components/ClickSpark.jsx":_r,"./components/ContourMap.css":vr,"./components/ContourMap.jsx":yr,"./components/Dock.css":br,"./components/Dock.jsx":xr,"./components/DotMatrix.css":Sr,"./components/DotMatrix.jsx":Cr,"./components/ElasticLetters.css":wr,"./components/ElasticLetters.jsx":Tr,"./components/ExpandingPanels.css":Er,"./components/ExpandingPanels.jsx":Dr,"./components/FollowCursor.css":Or,"./components/FollowCursor.jsx":kr,"./components/GlyphField.css":Ar,"./components/GlyphField.jsx":jr,"./components/GridBeams.css":Mr,"./components/GridBeams.jsx":Nr,"./components/LiquidGradient.css":Pr,"./components/LiquidGradient.jsx":Fr,"./components/Magnet.css":Ir,"./components/Magnet.jsx":Lr,"./components/NumberTicker.css":Rr,"./components/NumberTicker.jsx":zr,"./components/ParticleField.css":Br,"./components/ParticleField.jsx":Vr,"./components/RotatingText.css":Hr,"./components/RotatingText.jsx":Ur,"./components/ScrambleText.css":Wr,"./components/ScrambleText.jsx":Gr,"./components/ScrollHighlight.css":Kr,"./components/ScrollHighlight.jsx":qr,"./components/ShinyText.css":Jr,"./components/ShinyText.jsx":Yr,"./components/SplitFlap.css":Xr,"./components/SplitFlap.jsx":Zr,"./components/SplitText.css":Qr,"./components/SplitText.jsx":$r,"./components/SpotlightCard.css":ei,"./components/SpotlightCard.jsx":ti,"./components/StackScroll.css":ni,"./components/StackScroll.jsx":ri,"./components/TactileKeys.css":ii,"./components/TactileKeys.jsx":ai,"./components/Terminal.css":oi,"./components/Terminal.jsx":si,"./components/TileTrail.css":ci,"./components/TileTrail.jsx":li,"./components/TiltCard.css":ui,"./components/TiltCard.jsx":di,"./components/Typewriter.css":fi,"./components/Typewriter.jsx":pi,"./components/VelocityMarquee.css":mi,"./components/VelocityMarquee.jsx":hi,"./components/WaveLines.css":gi,"./components/WaveLines.jsx":_i,"./components/ZoomReveal.css":vi,"./components/ZoomReveal.jsx":yi}),Qo=e=>typeof e==`string`?`"${e}"`:`{${JSON.stringify(e)}}`,L=(e,t,n=[],r=`  `)=>Object.entries(e).filter(([e,r])=>!n.includes(e)&&r!==t[e]).map(([e,t])=>t===!0?`\n${r}${e}`:t===!1?`\n${r}${e}={false}`:`\n${r}${e}=${Qo(t)}`).join(``),R=[`className`,`string`,`''`,`Extra classes for size, font and colour.`],z=(e=`Content shown on top.`)=>[`children`,`ReactNode`,`—`,e],$o=e=>(0,M.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,M.jsx)(`path`,{d:e})}),es=[{icon:$o(`M3 11.5 12 4l9 7.5M5 10v10h14V10`),label:`Home`},{icon:$o(`M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4`),label:`Search`},{icon:$o(`m8 8-5 4 5 4m8-8 5 4-5 4M14 4l-4 16`),label:`Code`},{icon:$o(`M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z`),label:`Projects`},{icon:$o(`M4 6h16v12H4zm0 0 8 7 8-7`),label:`Inbox`}],ts=[`React`,`TypeScript`,`Next.js`,`Tailwind`,`Vite`,`Node.js`,`GraphQL`,`Framer`],ns=({children:e})=>(0,M.jsx)(`div`,{className:`flex h-full w-full items-center justify-center px-6 text-center`,children:(0,M.jsx)(`h2`,{className:`text-4xl font-semibold tracking-tight sm:text-6xl`,children:e})});function rs(e){let t=(0,_.useRef)(null);return(0,M.jsxs)(`div`,{ref:t,className:`h-full w-full overflow-y-auto px-8`,children:[(0,M.jsx)(`div`,{className:`flex h-[60%] items-end justify-center pb-6 font-mono text-xs uppercase tracking-widest text-white/40`,children:`Scroll inside this box ↓`}),(0,M.jsx)(No,{...e,scrollContainer:t,className:`mx-auto max-w-2xl text-2xl font-medium leading-snug sm:text-4xl`}),(0,M.jsx)(`div`,{className:`h-[80%]`})]})}var is=`#121210`,as=`#ECE8DF`,os=`#B3C7A6`,ss=`#D98E6E`,cs=`#1B1B18`,ls=[{bg:as,fg:is,tag:`No. 01`,title:`Make it move.`,text:`Motion that explains, never decorates.`},{bg:os,fg:is,tag:`No. 02`,title:`Sweat the edges.`,text:`Radius, rhythm and a hairline border.`},{bg:ss,fg:is,tag:`No. 03`,title:`Keep it light.`,text:`Zero dependencies. Copy, paste, ship.`},{bg:cs,fg:as,tag:`No. 04`,title:`Ship on Friday.`,text:`Then go and show it on Instagram.`}],us=({c:e,h:t=`h-[300px]`})=>(0,M.jsxs)(`div`,{className:`flex ${t} w-[min(300px,72vw)] flex-col justify-between rounded-[20px] p-7`,style:{background:e.bg,color:e.fg,border:`1px solid ${e.bg===cs?`rgba(236,232,223,.12)`:`transparent`}`},children:[(0,M.jsx)(`span`,{className:`font-mono text-xs uppercase tracking-widest opacity-70`,children:e.tag}),(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`h3`,{className:`text-3xl font-semibold leading-none tracking-tight`,children:e.title}),(0,M.jsx)(`p`,{className:`mt-3 text-sm opacity-75`,children:e.text})]})]}),ds=[{title:`Backgrounds`,subtitle:`Canvas and pure CSS backdrops for hero sections.`,color:as,textColor:is},{title:`Text`,subtitle:`Headlines that type, roll, split and scramble.`,color:os,textColor:is},{title:`Cards`,subtitle:`Decks, tilts, spotlights and panels like these.`,color:ss,textColor:is},{title:`Cursor`,subtitle:`Small pointer details people remember.`,color:`#2A2A26`,textColor:as},{title:`Scroll`,subtitle:`Pinning, stacking and highlighting as you scroll.`,color:cs,textColor:as}];function fs(e){let t=(0,_.useRef)(null);return(0,M.jsxs)(`div`,{ref:t,className:`h-full w-full overflow-y-auto px-6`,children:[(0,M.jsx)(`div`,{className:`flex h-[38%] items-end justify-center pb-6 font-mono text-xs uppercase tracking-widest text-white/40`,children:`Scroll inside this box ↓`}),(0,M.jsx)(Bo,{...e,scrollContainer:t,className:`mx-auto max-w-xl`,children:ls.map(e=>(0,M.jsxs)(`div`,{className:`flex h-[260px] flex-col justify-between p-8`,style:{background:e.bg,color:e.fg},children:[(0,M.jsx)(`span`,{className:`font-mono text-xs uppercase tracking-widest opacity-70`,children:e.tag}),(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`h3`,{className:`text-4xl font-semibold leading-none tracking-tight`,children:e.title}),(0,M.jsx)(`p`,{className:`mt-3 text-sm opacity-75`,children:e.text})]})]},e.tag))}),(0,M.jsx)(`div`,{className:`h-[70%]`})]})}function ps(e){let t=(0,_.useRef)(null);return(0,M.jsxs)(`div`,{ref:t,className:`h-full w-full overflow-y-auto`,children:[(0,M.jsx)(Xo,{...e,scrollContainer:t,children:(0,M.jsxs)(`div`,{className:`flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center`,style:{background:os,color:is},children:[(0,M.jsx)(`span`,{className:`font-mono text-xs uppercase tracking-widest opacity-70`,children:`Scroll inside this box`}),(0,M.jsx)(`h2`,{className:`text-4xl font-semibold tracking-tight sm:text-6xl`,children:`Your story, full screen.`})]})}),(0,M.jsx)(`div`,{className:`flex h-[60%] items-center justify-center font-mono text-xs uppercase tracking-widest text-white/40`,children:`The page carries on`})]})}var ms={"liquid-gradient":{fullBleed:!0,defaults:{color1:`#FF8A3D`,color2:`#FF3D8B`,color3:`#7C5CFF`,background:`#0C1014`,speed:1,grain:.08,interactive:!0},controls:[{prop:`color1`,type:`color`,label:`Colour 1`},{prop:`color2`,type:`color`,label:`Colour 2`},{prop:`color3`,type:`color`,label:`Colour 3`},{prop:`background`,type:`color`,label:`Base`},{prop:`speed`,type:`range`,label:`Speed`,min:.1,max:4,step:.1},{prop:`grain`,type:`range`,label:`Film grain`,min:0,max:.25,step:.01},{prop:`interactive`,type:`toggle`,label:`Follow cursor`}],props:[[`colors`,`string[]`,`['#FF8A3D','#FF3D8B','#7C5CFF']`,`Three hex colours that flow together.`],[`background`,`string`,`'#0C1014'`,`Base colour under the light.`],[`speed`,`number`,`1`,`Flow speed multiplier.`],[`grain`,`number`,`0.08`,`Film grain amount (0–0.25).`],[`interactive`,`boolean`,`true`,`Drift gently toward the cursor.`],z(),R],preview:e=>(0,M.jsx)(To,{colors:[e.color1,e.color2,e.color3],background:e.background,speed:e.speed,grain:e.grain,interactive:e.interactive,children:(0,M.jsx)(ns,{children:`Liquid light.`})}),usage:e=>`import LiquidGradient from './LiquidGradient';

<section style={{ height: '100vh' }}>
  <LiquidGradient
    colors={['${e.color1}', '${e.color2}', '${e.color3}']}
    background="${e.background}"
    speed={${e.speed}}
    grain={${e.grain}}${e.interactive?``:`
    interactive={false}`}
  >
    <h1>Your hero</h1>
  </LiquidGradient>
</section>`},"particle-field":{fullBleed:!0,defaults:{count:90,color:`#FF8A3D`,linkDistance:120,speed:.4,mouseRadius:140},controls:[{prop:`color`,type:`color`,label:`Colour`},{prop:`count`,type:`range`,label:`Particles`,min:20,max:220,step:10},{prop:`linkDistance`,type:`range`,label:`Link distance`,min:40,max:220,step:10},{prop:`speed`,type:`range`,label:`Speed`,min:0,max:2,step:.1},{prop:`mouseRadius`,type:`range`,label:`Cursor radius`,min:0,max:300,step:10}],props:[[`count`,`number`,`90`,`Number of particles.`],[`color`,`string`,`'#FF8A3D'`,`Particle and line colour.`],[`linkDistance`,`number`,`120`,`Max px between linked particles.`],[`speed`,`number`,`0.4`,`Drift speed.`],[`mouseRadius`,`number`,`140`,`Cursor push radius in px. 0 turns it off.`],z(),R],preview:e=>(0,M.jsx)(Ao,{...e,children:(0,M.jsx)(ns,{children:`Move through it.`})},e.count),usage:(e,t)=>`import ParticleField from './ParticleField';

<section style={{ height: 600 }}>
  <ParticleField${L(e,t,[],`    `)}>
    <h1>Your hero</h1>
  </ParticleField>
</section>`},"grid-beams":{fullBleed:!0,defaults:{cellSize:48,beamCount:8,color:`#FF8A3D`,speed:1},controls:[{prop:`color`,type:`color`,label:`Beam colour`},{prop:`cellSize`,type:`range`,label:`Cell size`,min:24,max:96,step:4},{prop:`beamCount`,type:`range`,label:`Beams`,min:2,max:24,step:1},{prop:`speed`,type:`range`,label:`Speed`,min:.25,max:3,step:.25}],props:[[`cellSize`,`number`,`48`,`Grid cell size in px.`],[`beamCount`,`number`,`8`,`How many beams are running.`],[`color`,`string`,`'#FF8A3D'`,`Beam colour.`],[`lineColor`,`string`,`'rgba(255,255,255,0.06)'`,`Grid line colour.`],[`speed`,`number`,`1`,`Speed multiplier.`],z(),R],preview:e=>(0,M.jsx)(xo,{...e,children:(0,M.jsx)(ns,{children:`Built on a grid.`})}),usage:(e,t)=>`import GridBeams from './GridBeams';

<section style={{ height: 600 }}>
  <GridBeams${L(e,t,[],`    `)}>
    <h1>Your hero</h1>
  </GridBeams>
</section>`},aurora:{fullBleed:!0,defaults:{color1:`#FF8A3D`,color2:`#FF3D8B`,color3:`#7C5CFF`,speed:1,blur:80,opacity:.65},controls:[{prop:`color1`,type:`color`,label:`Colour 1`},{prop:`color2`,type:`color`,label:`Colour 2`},{prop:`color3`,type:`color`,label:`Colour 3`},{prop:`speed`,type:`range`,label:`Speed`,min:.25,max:4,step:.25},{prop:`blur`,type:`range`,label:`Blur (px)`,min:20,max:160,step:5},{prop:`opacity`,type:`range`,label:`Opacity`,min:.1,max:1,step:.05}],props:[[`colors`,`string[]`,`['#FF8A3D','#FF3D8B','#7C5CFF']`,`Up to three colours.`],[`speed`,`number`,`1`,`Drift speed multiplier.`],[`blur`,`number`,`80`,`Blur radius in px.`],[`opacity`,`number`,`0.65`,`Strength of the light.`],z(),R],preview:e=>(0,M.jsx)(so,{colors:[e.color1,e.color2,e.color3],speed:e.speed,blur:e.blur,opacity:e.opacity,children:(0,M.jsx)(ns,{children:`Northern lights.`})}),usage:e=>`import Aurora from './Aurora';

<section style={{ height: 600, background: '#0C1014' }}>
  <Aurora colors={['${e.color1}', '${e.color2}', '${e.color3}']} speed={${e.speed}} blur={${e.blur}} opacity={${e.opacity}}>
    <h1>Your hero</h1>
  </Aurora>
</section>`},"dot-matrix":{fullBleed:!0,defaults:{color:as,gap:22,dotSize:1.4,radius:150,speed:1,wave:!0},controls:[{prop:`color`,type:`color`,label:`Dot colour`},{prop:`gap`,type:`range`,label:`Gap (px)`,min:10,max:48,step:1},{prop:`dotSize`,type:`range`,label:`Dot size (px)`,min:.6,max:4,step:.1},{prop:`radius`,type:`range`,label:`Cursor reach (px)`,min:0,max:320,step:10},{prop:`speed`,type:`range`,label:`Wave speed`,min:.1,max:3,step:.1},{prop:`wave`,type:`toggle`,label:`Wave`}],props:[[`color`,`string`,`'currentColor'`,`Dot colour. The default follows your text colour, so it works in light and dark mode.`],[`gap`,`number`,`22`,`Space between dots in px.`],[`dotSize`,`number`,`1.4`,`Resting dot radius in px.`],[`radius`,`number`,`150`,`Cursor reach in px. 0 turns it off.`],[`wave`,`boolean`,`true`,`A slow ripple breathing out from the centre.`],[`speed`,`number`,`1`,`Wave speed multiplier.`],z(),R],preview:e=>(0,M.jsx)(ho,{...e,children:(0,M.jsx)(ns,{children:`Every dot counts.`})}),usage:(e,t)=>`import DotMatrix from './DotMatrix';

<section style={{ height: 600 }}>
  <DotMatrix${L(e,t,[],`    `)}>
    <h1>Your hero</h1>
  </DotMatrix>
</section>`},"wave-lines":{fullBleed:!0,defaults:{color:as,lines:22,amplitude:18,speed:1,lineWidth:1,radius:160},controls:[{prop:`color`,type:`color`,label:`Line colour`},{prop:`lines`,type:`range`,label:`Lines`,min:6,max:60,step:1},{prop:`amplitude`,type:`range`,label:`Swell (px)`,min:0,max:60,step:1},{prop:`speed`,type:`range`,label:`Speed`,min:0,max:3,step:.1},{prop:`lineWidth`,type:`range`,label:`Line width`,min:.5,max:3,step:.25},{prop:`radius`,type:`range`,label:`Cursor reach (px)`,min:0,max:320,step:10}],props:[[`color`,`string`,`'currentColor'`,`Line colour. The default follows your text colour, so it works in light and dark mode.`],[`lines`,`number`,`22`,`Number of lines.`],[`amplitude`,`number`,`18`,`Height of the swell in px.`],[`speed`,`number`,`1`,`Speed multiplier.`],[`lineWidth`,`number`,`1`,`Stroke width in px.`],[`radius`,`number`,`160`,`Cursor reach in px. 0 turns it off.`],z(),R],preview:e=>(0,M.jsx)(Yo,{...e,children:(0,M.jsx)(ns,{children:`Ride the swell.`})}),usage:(e,t)=>`import WaveLines from './WaveLines';

<section style={{ height: 600 }}>
  <WaveLines${L(e,t,[],`    `)}>
    <h1>Your hero</h1>
  </WaveLines>
</section>`},"split-text":{defaults:{text:`Build things people remember.`,splitBy:`chars`,delay:35,duration:700,from:`bottom`},controls:[{prop:`text`,type:`text`,label:`Text`},{prop:`splitBy`,type:`select`,label:`Split by`,options:[`chars`,`words`]},{prop:`from`,type:`select`,label:`Animate from`,options:[`bottom`,`top`,`blur`]},{prop:`delay`,type:`range`,label:`Stagger (ms)`,min:5,max:150,step:5},{prop:`duration`,type:`range`,label:`Duration (ms)`,min:200,max:1600,step:50}],props:[[`text`,`string`,`'Hello, CoderGallery!'`,`The text to animate.`],[`splitBy`,`'chars' | 'words'`,`'chars'`,`Animate each letter or each word.`],[`from`,`'bottom' | 'top' | 'blur'`,`'bottom'`,`Where each piece animates in from.`],[`delay`,`number`,`35`,`Milliseconds between each piece.`],[`duration`,`number`,`700`,`Milliseconds each piece takes.`],[`threshold`,`number`,`0.2`,`How much must be visible before it plays (0–1).`],[`as`,`string`,`'p'`,`HTML tag to render, e.g. 'h1'.`],R],preview:e=>(0,M.jsx)(Ro,{...e,as:`h2`,className:`px-6 text-center text-4xl font-semibold tracking-tight sm:text-6xl`},JSON.stringify(e)),usage:(e,t)=>`import SplitText from './SplitText';

<SplitText
  as="h1"
  text="${e.text}"${L(e,t,[`text`])}
  className="hero-title"
/>`},"shiny-text":{defaults:{text:`New drop: 32 free components`,speed:3,baseColor:`#8A93A0`,shineColor:`#FFFFFF`,disabled:!1},controls:[{prop:`text`,type:`text`,label:`Text`},{prop:`speed`,type:`range`,label:`Speed (s)`,min:1,max:8,step:.5},{prop:`baseColor`,type:`color`,label:`Base colour`},{prop:`shineColor`,type:`color`,label:`Shine colour`},{prop:`disabled`,type:`toggle`,label:`Paused`}],props:[[`text`,`string`,`'Shiny text'`,`The text to display.`],[`speed`,`number`,`3`,`Seconds per sweep. Lower is faster.`],[`baseColor`,`string`,`'#8A93A0'`,`Resting text colour.`],[`shineColor`,`string`,`'#FFFFFF'`,`Colour of the light sweep.`],[`disabled`,`boolean`,`false`,`Pause the animation.`],R],preview:e=>(0,M.jsx)(`div`,{className:`rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium`,children:(0,M.jsx)(Po,{...e})}),usage:(e,t)=>`import ShinyText from './ShinyText';

<ShinyText
  text="${e.text}"${L(e,t,[`text`])}
/>`},"scramble-text":{defaults:{text:`ACCESS GRANTED`,trigger:`both`,speed:30,scramble:6},controls:[{prop:`text`,type:`text`,label:`Text`},{prop:`trigger`,type:`select`,label:`Trigger`,options:[`view`,`hover`,`both`]},{prop:`speed`,type:`range`,label:`Frame (ms)`,min:10,max:120,step:5},{prop:`scramble`,type:`range`,label:`Scramble frames`,min:1,max:20,step:1}],props:[[`text`,`string`,`'Decrypting the future'`,`Final text.`],[`trigger`,`'view' | 'hover' | 'both'`,`'both'`,`What starts the effect.`],[`speed`,`number`,`30`,`Milliseconds per frame.`],[`scramble`,`number`,`6`,`Random frames before each letter settles.`],[`characters`,`string`,`'!<>-_\\\\/[]{}…'`,`Glyphs used while scrambling.`],[`as`,`string`,`'span'`,`HTML tag to render.`],R],preview:e=>(0,M.jsxs)(`div`,{className:`flex flex-col items-center gap-4`,children:[(0,M.jsx)(Mo,{...e,as:`h2`,className:`font-mono text-3xl font-medium tracking-wider sm:text-5xl`},e.text),(0,M.jsx)(`p`,{className:`font-mono text-xs uppercase tracking-widest text-white/40`,children:`Hover the text to play it again`})]}),usage:(e,t)=>`import ScrambleText from './ScrambleText';

<ScrambleText
  as="h1"
  text="${e.text}"${L(e,t,[`text`])}
/>`},"rotating-text":{defaults:{words:`websites, products, brands, experiences`,interval:2200,stagger:30},controls:[{prop:`words`,type:`text`,label:`Words (comma separated)`},{prop:`interval`,type:`range`,label:`Interval (ms)`,min:800,max:5e3,step:100},{prop:`stagger`,type:`range`,label:`Letter stagger (ms)`,min:0,max:100,step:5}],props:[[`words`,`string[]`,`['websites','products','brands']`,`Words to cycle through.`],[`interval`,`number`,`2200`,`Milliseconds each word stays.`],[`stagger`,`number`,`30`,`Milliseconds between letters.`],R],preview:e=>(0,M.jsxs)(`h2`,{className:`px-6 text-center text-4xl font-semibold tracking-tight sm:text-6xl`,children:[`We build`,` `,(0,M.jsx)(jo,{words:String(e.words).split(`,`).map(e=>e.trim()).filter(Boolean),interval:e.interval,stagger:e.stagger,className:`text-[#FF8A3D]`})]}),usage:e=>`import RotatingText from './RotatingText';

<h1>
  We build{' '}
  <RotatingText
    words={${JSON.stringify(String(e.words).split(`,`).map(e=>e.trim()).filter(Boolean))}}
    interval={${e.interval}}
    stagger={${e.stagger}}
  />
</h1>`},"number-ticker":{defaults:{value:138e3,decimals:0,prefix:``,suffix:`+`,separator:`,`,duration:1600,stagger:70},controls:[{prop:`value`,type:`range`,label:`Value`,min:0,max:999999,step:1111},{prop:`decimals`,type:`range`,label:`Decimals`,min:0,max:2,step:1},{prop:`prefix`,type:`text`,label:`Prefix`},{prop:`suffix`,type:`text`,label:`Suffix`},{prop:`duration`,type:`range`,label:`Roll (ms)`,min:300,max:4e3,step:100},{prop:`stagger`,type:`range`,label:`Stagger (ms)`,min:0,max:300,step:10}],props:[[`value`,`number`,`12480`,`The number to show. Change it and the reels roll again.`],[`decimals`,`number`,`0`,`Digits after the decimal point.`],[`prefix`,`string`,`''`,`Shown before the number, e.g. '$'.`],[`suffix`,`string`,`''`,`Shown after the number, e.g. '+' or '%'.`],[`separator`,`string`,`','`,`Thousands separator.`],[`duration`,`number`,`1600`,`Milliseconds each reel rolls.`],[`stagger`,`number`,`70`,`Milliseconds between reels, from the right.`],R],preview:e=>(0,M.jsxs)(`div`,{className:`flex flex-col items-center gap-4 text-center`,children:[(0,M.jsx)(ko,{...e,className:`text-6xl font-semibold tracking-tight sm:text-8xl`}),(0,M.jsx)(`p`,{className:`font-mono text-xs uppercase tracking-widest text-white/40`,children:`Developers follow @codergallery`})]}),usage:(e,t)=>`import NumberTicker from './NumberTicker';

<NumberTicker
  value={${e.value}}${L(e,t,[`value`])}
/>`},typewriter:{defaults:{phrases:`feels alive., ships today., looks hand-made.`,typeSpeed:70,deleteSpeed:35,pause:1600,caret:`bar`},controls:[{prop:`phrases`,type:`text`,label:`Phrases (comma separated)`},{prop:`caret`,type:`select`,label:`Caret`,options:[`bar`,`block`,`underscore`]},{prop:`typeSpeed`,type:`range`,label:`Type (ms/letter)`,min:20,max:200,step:5},{prop:`deleteSpeed`,type:`range`,label:`Delete (ms/letter)`,min:10,max:150,step:5},{prop:`pause`,type:`range`,label:`Hold (ms)`,min:300,max:5e3,step:100}],props:[[`phrases`,`string[]`,`['Hello, world.', …]`,`Phrases to type, in order.`],[`typeSpeed`,`number`,`70`,`Milliseconds per letter while typing (with a little human jitter).`],[`deleteSpeed`,`number`,`35`,`Milliseconds per letter while deleting.`],[`pause`,`number`,`1600`,`Milliseconds a finished phrase stays.`],[`loop`,`boolean`,`true`,`Start again after the last phrase.`],[`caret`,`'bar' | 'block' | 'underscore'`,`'bar'`,`Caret style. It blinks only while waiting.`],[`as`,`string`,`'span'`,`HTML tag to render.`],R],preview:e=>(0,M.jsxs)(`h2`,{className:`px-6 text-center text-4xl font-semibold tracking-tight sm:text-6xl`,children:[`Code that`,` `,(0,M.jsx)(F,{phrases:String(e.phrases).split(`,`).map(e=>e.trim()).filter(Boolean),typeSpeed:e.typeSpeed,deleteSpeed:e.deleteSpeed,pause:e.pause,caret:e.caret,className:`text-[#B3C7A6]`})]}),usage:(e,t)=>`import Typewriter from './Typewriter';

<h1>
  Code that{' '}
  <Typewriter
    phrases={${JSON.stringify(String(e.phrases).split(`,`).map(e=>e.trim()).filter(Boolean))}}${L(e,t,[`phrases`],`    `)}
  />
</h1>`},"spotlight-card":{defaults:{spotlightColor:`#FF8A3D`,size:380},controls:[{prop:`spotlightColor`,type:`color`,label:`Spotlight colour`},{prop:`size`,type:`range`,label:`Glow size (px)`,min:150,max:800,step:10}],props:[z(`Card content.`),[`spotlightColor`,`string`,`'rgba(255,138,61,0.22)'`,`Any CSS colour. Use some transparency for a softer glow.`],[`size`,`number`,`380`,`Diameter of the glow in px.`],R],preview:e=>(0,M.jsxs)(zo,{spotlightColor:`${e.spotlightColor}38`,size:e.size,className:`w-[min(380px,88vw)]`,children:[(0,M.jsx)(`h3`,{className:`text-xl font-semibold`,children:`Move your cursor`}),(0,M.jsx)(`p`,{className:`mt-2 text-sm text-white/60`,children:`The glow follows your pointer and lights up the border as it passes.`})]}),usage:e=>`import SpotlightCard from './SpotlightCard';

<SpotlightCard spotlightColor="${e.spotlightColor}38" size={${e.size}}>
  <h3>Move your cursor</h3>
  <p>The glow follows your pointer.</p>
</SpotlightCard>`},"tilt-card":{defaults:{maxTilt:12,scale:1.03,glare:!0,glareOpacity:.35},controls:[{prop:`maxTilt`,type:`range`,label:`Max tilt (deg)`,min:2,max:30,step:1},{prop:`scale`,type:`range`,label:`Hover scale`,min:1,max:1.15,step:.01},{prop:`glareOpacity`,type:`range`,label:`Glare`,min:0,max:.8,step:.05},{prop:`glare`,type:`toggle`,label:`Show glare`}],props:[z(`Card content. Add className="tilt-pop" to float an element above the card.`),[`maxTilt`,`number`,`12`,`Maximum tilt in degrees.`],[`scale`,`number`,`1.03`,`Scale while hovered.`],[`glare`,`boolean`,`true`,`Show the moving glare.`],[`glareOpacity`,`number`,`0.35`,`Glare strength.`],R],preview:e=>(0,M.jsx)(Jo,{...e,children:(0,M.jsxs)(`div`,{className:`w-[min(320px,80vw)] rounded-[20px] border border-white/10 bg-gradient-to-br from-[#1a2129] to-[#0f1318] p-7`,children:[(0,M.jsx)(`div`,{className:`tilt-pop font-mono text-xs uppercase tracking-widest text-[#FF8A3D]`,children:`Pro tip`}),(0,M.jsx)(`h3`,{className:`tilt-pop mt-3 text-2xl font-semibold`,children:`Depth sells.`}),(0,M.jsx)(`p`,{className:`mt-2 text-sm text-white/60`,children:`Elements with the tilt-pop class float above the card.`})]})}),usage:(e,t)=>`import TiltCard from './TiltCard';

<TiltCard${L(e,t)}>
  <div className="card">
    <h3 className="tilt-pop">Depth sells.</h3>
  </div>
</TiltCard>`},"border-beam":{defaults:{color1:`#FF8A3D`,color2:`#FF3D8B`,duration:4,borderWidth:1.5,radius:20},controls:[{prop:`color1`,type:`color`,label:`Colour 1`},{prop:`color2`,type:`color`,label:`Colour 2`},{prop:`duration`,type:`range`,label:`Seconds per lap`,min:1,max:12,step:.5},{prop:`borderWidth`,type:`range`,label:`Border (px)`,min:1,max:4,step:.5},{prop:`radius`,type:`range`,label:`Radius (px)`,min:0,max:40,step:2}],props:[z(`Card content.`),[`colors`,`string[]`,`['#FF8A3D','#FF3D8B']`,`Beam gradient colours.`],[`duration`,`number`,`4`,`Seconds per lap.`],[`borderWidth`,`number`,`1.5`,`Border width in px.`],[`radius`,`number`,`20`,`Corner radius in px.`],R],preview:e=>(0,M.jsx)(co,{colors:[e.color1,e.color2],duration:e.duration,borderWidth:e.borderWidth,radius:e.radius,children:(0,M.jsxs)(`div`,{className:`w-[min(360px,84vw)] p-7`,children:[(0,M.jsx)(`div`,{className:`font-mono text-xs uppercase tracking-widest text-white/50`,children:`Pro plan`}),(0,M.jsx)(`div`,{className:`mt-2 text-3xl font-semibold`,children:`Coming soon`}),(0,M.jsx)(`p`,{className:`mt-2 text-sm text-white/60`,children:`A beam of light keeps travelling around the border.`})]})}),usage:e=>`import BorderBeam from './BorderBeam';

<BorderBeam colors={['${e.color1}', '${e.color2}']} duration={${e.duration}} borderWidth={${e.borderWidth}} radius={${e.radius}}>
  <div style={{ padding: 28 }}>Your content</div>
</BorderBeam>`},dock:{defaults:{baseSize:48,magnification:78,distance:140},controls:[{prop:`baseSize`,type:`range`,label:`Base size (px)`,min:32,max:72,step:2},{prop:`magnification`,type:`range`,label:`Magnified (px)`,min:48,max:120,step:2},{prop:`distance`,type:`range`,label:`Reach (px)`,min:60,max:300,step:10}],props:[[`items`,`{ icon, label, href?, onClick? }[]`,`[]`,`The dock items.`],[`baseSize`,`number`,`48`,`Resting icon size in px.`],[`magnification`,`number`,`78`,`Icon size at the cursor in px.`],[`distance`,`number`,`140`,`How far the swell reaches in px.`],R],preview:e=>(0,M.jsx)(mo,{items:es,...e}),usage:(e,t)=>`import Dock from './Dock';

const items = [
  { icon: <HomeIcon />, label: 'Home', href: '/' },
  { icon: <SearchIcon />, label: 'Search', onClick: openSearch },
];

<Dock items={items}${L(e,t,[],` `).replace(/\n /g,` `)} />`},"card-stack":{defaults:{offset:14,scaleStep:.06,rotate:2,visible:3,threshold:90},controls:[{prop:`offset`,type:`range`,label:`Offset (px)`,min:0,max:40,step:1},{prop:`scaleStep`,type:`range`,label:`Shrink per card`,min:0,max:.15,step:.01},{prop:`rotate`,type:`range`,label:`Fan (deg)`,min:0,max:10,step:.5},{prop:`visible`,type:`range`,label:`Cards behind`,min:1,max:4,step:1},{prop:`threshold`,type:`range`,label:`Throw at (px)`,min:30,max:200,step:10}],props:[z(`The cards. Each child is one card.`),[`offset`,`number`,`14`,`Px each card sits below the one in front.`],[`scaleStep`,`number`,`0.06`,`How much smaller each card behind gets.`],[`rotate`,`number`,`2`,`Degrees the cards behind fan out.`],[`visible`,`number`,`3`,`How many cards show in the stack.`],[`threshold`,`number`,`90`,`Px of drag that throws the top card. A click or Enter throws it too.`],R],preview:e=>(0,M.jsxs)(`div`,{className:`flex flex-col items-center gap-6`,children:[(0,M.jsx)(lo,{...e,children:ls.map(e=>(0,M.jsx)(us,{c:e},e.tag))}),(0,M.jsx)(`p`,{className:`font-mono text-xs uppercase tracking-widest text-white/40`,children:`Drag, click or press Enter`})]}),usage:(e,t)=>`import CardStack from './CardStack';

<CardStack${L(e,t)}>
  <div className="card">One</div>
  <div className="card">Two</div>
  <div className="card">Three</div>
</CardStack>`},"expanding-panels":{defaults:{trigger:`hover`,height:360,gap:8,duration:700},controls:[{prop:`trigger`,type:`select`,label:`Open on`,options:[`hover`,`click`]},{prop:`height`,type:`range`,label:`Height (px)`,min:220,max:440,step:10},{prop:`gap`,type:`range`,label:`Gap (px)`,min:0,max:24,step:1},{prop:`duration`,type:`range`,label:`Duration (ms)`,min:200,max:1400,step:50}],props:[[`items`,`{ title, subtitle?, content?, color?, textColor?, image? }[]`,`[]`,`The panels. Give each a flat colour or an image.`],[`defaultIndex`,`number`,`0`,`Panel open at first.`],[`trigger`,`'hover' | 'click'`,`'hover'`,`What opens a panel. Focus always does.`],[`height`,`number`,`380`,`Height in px.`],[`gap`,`number`,`8`,`Space between panels in px.`],[`duration`,`number`,`700`,`Milliseconds to open.`],R],preview:e=>(0,M.jsx)(`div`,{className:`w-[min(880px,92%)]`,children:(0,M.jsx)(_o,{items:ds,...e})}),usage:(e,t)=>`import ExpandingPanels from './ExpandingPanels';

const items = [
  { title: 'Backgrounds', subtitle: 'Canvas and CSS backdrops.', color: '#ECE8DF', textColor: '#121210' },
  { title: 'Text', subtitle: 'Headlines that move.', color: '#B3C7A6', textColor: '#121210' },
  { title: 'Cards', subtitle: 'Decks, tilts and panels.', color: '#D98E6E', textColor: '#121210' },
];

<ExpandingPanels items={items}${L(e,t,[],` `).replace(/\n /g,` `)} />`},magnet:{defaults:{strength:.35,padding:80,disabled:!1},controls:[{prop:`strength`,type:`range`,label:`Strength`,min:.05,max:1,step:.05},{prop:`padding`,type:`range`,label:`Reach (px)`,min:0,max:250,step:10},{prop:`disabled`,type:`toggle`,label:`Disabled`}],props:[z(`Anything: a button, icon, image…`),[`strength`,`number`,`0.35`,`0 = no pull, 1 = sticks to the cursor.`],[`padding`,`number`,`80`,`Extra px around the element that starts the pull.`],[`disabled`,`boolean`,`false`,`Turn the effect off.`],R],preview:e=>(0,M.jsx)(Eo,{...e,children:(0,M.jsx)(`button`,{className:`rounded-full bg-gradient-to-r from-[#FF8A3D] to-[#FF3D8B] px-7 py-3.5 font-semibold text-[#0C1014]`,children:`Hover near me`})}),usage:(e,t)=>`import Magnet from './Magnet';

<Magnet${L(e,t)}>
  <button>Hover near me</button>
</Magnet>`},"click-spark":{fullBleed:!0,defaults:{sparkColor:`#FF8A3D`,sparkSize:12,sparkRadius:22,sparkCount:8,duration:450},controls:[{prop:`sparkColor`,type:`color`,label:`Spark colour`},{prop:`sparkCount`,type:`range`,label:`Sparks`,min:3,max:20,step:1},{prop:`sparkSize`,type:`range`,label:`Spark length`,min:4,max:30,step:1},{prop:`sparkRadius`,type:`range`,label:`Travel (px)`,min:8,max:80,step:2},{prop:`duration`,type:`range`,label:`Duration (ms)`,min:150,max:1200,step:50}],props:[z(`The area that sparks when clicked.`),[`sparkColor`,`string`,`'#FF8A3D'`,`Spark colour.`],[`sparkSize`,`number`,`12`,`Length of each spark line.`],[`sparkRadius`,`number`,`22`,`How far sparks travel in px.`],[`sparkCount`,`number`,`8`,`Sparks per click.`],[`duration`,`number`,`450`,`Milliseconds per burst.`],R],preview:e=>(0,M.jsx)(uo,{...e,children:(0,M.jsx)(`div`,{className:`flex h-full w-full cursor-crosshair items-center justify-center font-mono text-xs uppercase tracking-widest text-white/40`,children:`Click anywhere`})}),usage:(e,t)=>`import ClickSpark from './ClickSpark';

<ClickSpark${L(e,t)}>
  <YourPage />
</ClickSpark>`},"velocity-marquee":{defaults:{speed:60,velocityFactor:4,direction:`left`,pauseOnHover:!0,gap:40},controls:[{prop:`speed`,type:`range`,label:`Speed (px/s)`,min:10,max:200,step:5},{prop:`velocityFactor`,type:`range`,label:`Scroll boost`,min:0,max:12,step:1},{prop:`gap`,type:`range`,label:`Gap (px)`,min:8,max:120,step:4},{prop:`direction`,type:`select`,label:`Direction`,options:[`left`,`right`]},{prop:`pauseOnHover`,type:`toggle`,label:`Pause on hover`}],props:[z(`Items to repeat.`),[`speed`,`number`,`60`,`Pixels per second at rest.`],[`velocityFactor`,`number`,`4`,`How much page scrolling boosts it.`],[`direction`,`'left' | 'right'`,`'left'`,`Resting direction.`],[`pauseOnHover`,`boolean`,`true`,`Pause while hovered.`],[`gap`,`number`,`40`,`Space between items in px.`],R],preview:e=>(0,M.jsxs)(`div`,{className:`w-full`,children:[(0,M.jsx)(I,{...e,children:ts.map(e=>(0,M.jsxs)(`span`,{className:`inline-flex items-center gap-2.5 text-3xl font-semibold tracking-tight sm:text-5xl`,children:[(0,M.jsx)(`i`,{className:`h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#FF8A3D] to-[#FF3D8B]`}),e]},e))}),(0,M.jsx)(`p`,{className:`mt-6 text-center font-mono text-xs uppercase tracking-widest text-white/40`,children:`Scroll the page to speed it up`})]}),usage:(e,t)=>`import VelocityMarquee from './VelocityMarquee';

<VelocityMarquee${L(e,t)}>
  <span>React</span>
  <span>TypeScript</span>
  <span>Tailwind</span>
</VelocityMarquee>`},"scroll-highlight":{fullBleed:!0,defaults:{text:`Great interfaces feel inevitable. Every pixel earns its place, every motion has a reason.`,dimOpacity:.15},controls:[{prop:`text`,type:`text`,label:`Text`},{prop:`dimOpacity`,type:`range`,label:`Dim opacity`,min:0,max:.6,step:.05}],props:[[`text`,`string`,`'Great interfaces…'`,`The paragraph.`],[`dimOpacity`,`number`,`0.15`,`Opacity of words not yet reached.`],[`start`,`number`,`0.85`,`Where it starts, as a fraction of the viewport.`],[`end`,`number`,`0.35`,`Where it finishes.`],[`scrollContainer`,`RefObject`,`window`,`Optional scrolling element.`],[`as`,`string`,`'p'`,`HTML tag to render.`],R],preview:e=>(0,M.jsx)(rs,{...e}),usage:(e,t)=>`import ScrollHighlight from './ScrollHighlight';

<ScrollHighlight
  text="${e.text}"${L(e,t,[`text`])}
/>`},"follow-cursor":{fullBleed:!0,defaults:{color:as,size:34,smoothing:.18,hoverScale:1.8,blend:!1},controls:[{prop:`color`,type:`color`,label:`Colour`},{prop:`size`,type:`range`,label:`Ring size (px)`,min:16,max:80,step:2},{prop:`smoothing`,type:`range`,label:`Smoothing`,min:.05,max:1,step:.01},{prop:`hoverScale`,type:`range`,label:`Hover scale`,min:1,max:3,step:.1},{prop:`blend`,type:`toggle`,label:`Invert (blend)`}],props:[z(`The area that gets the custom cursor. Add data-cursor="View" to any element to show a label.`),[`color`,`string`,`'#ECE8DF'`,`Ring and dot colour.`],[`labelColor`,`string`,`'#121210'`,`Text colour inside the ring when it shows a label.`],[`size`,`number`,`34`,`Ring diameter in px.`],[`dotSize`,`number`,`6`,`Dot diameter in px.`],[`smoothing`,`number`,`0.18`,`0–1. Lower trails further behind.`],[`hoverScale`,`number`,`1.8`,`Ring scale over links and buttons.`],[`blend`,`boolean`,`false`,`Invert what is under the cursor (mix-blend-mode: difference).`],[`hideCursor`,`boolean`,`true`,`Hide the normal cursor inside the area. Touch screens are left alone.`],R],preview:e=>(0,M.jsx)(yo,{...e,className:`h-full w-full`,children:(0,M.jsxs)(`div`,{className:`flex h-full w-full flex-col items-center justify-center gap-8 px-6 text-center`,children:[(0,M.jsx)(`h2`,{className:`text-4xl font-semibold tracking-tight sm:text-6xl`,children:`Move your mouse.`}),(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-4`,children:[(0,M.jsx)(`button`,{className:`rounded-full border border-white/20 px-6 py-3 text-sm font-medium`,children:`Hover a button`}),(0,M.jsx)(`div`,{"data-cursor":`View`,className:`rounded-[14px] px-7 py-5 text-sm font-medium text-[#121210]`,style:{background:os},children:`Hover this card`})]})]})}),usage:(e,t)=>`import FollowCursor from './FollowCursor';

<FollowCursor${L(e,t)}>
  <YourPage />
  <a href="/work" data-cursor="View">Our work</a>
</FollowCursor>`},"stack-scroll":{fullBleed:!0,defaults:{top:32,offset:14,gap:80,scaleStep:.05,dim:.12},controls:[{prop:`top`,type:`range`,label:`Pin at (px)`,min:0,max:120,step:4},{prop:`offset`,type:`range`,label:`Peek (px)`,min:0,max:40,step:1},{prop:`gap`,type:`range`,label:`Scroll gap (px)`,min:20,max:300,step:10},{prop:`scaleStep`,type:`range`,label:`Shrink per card`,min:0,max:.12,step:.01},{prop:`dim`,type:`range`,label:`Dim per card`,min:0,max:.4,step:.02}],props:[z(`The cards. Each child is one card.`),[`top`,`number`,`80`,`Px from the top where the first card pins.`],[`offset`,`number`,`14`,`Px each next card pins lower, so the edges peek out.`],[`gap`,`number`,`120`,`Px of scrolling between cards.`],[`scaleStep`,`number`,`0.05`,`How much a card shrinks for each card on top of it.`],[`dim`,`number`,`0.12`,`How much a card darkens for each card on top of it.`],[`scrollContainer`,`RefObject`,`window`,`Optional scrolling element.`],R],preview:e=>(0,M.jsx)(fs,{...e}),usage:(e,t)=>`import StackScroll from './StackScroll';

<StackScroll${L(e,t)}>
  <article className="card">One</article>
  <article className="card">Two</article>
  <article className="card">Three</article>
</StackScroll>`},"glyph-field":{fullBleed:!0,defaults:{color:as,chars:` .:-=+*#%@`,cellSize:14,speed:1,radius:140,ripple:!0},controls:[{prop:`color`,type:`color`,label:`Glyph colour`},{prop:`chars`,type:`text`,label:`Characters (light to dense)`},{prop:`cellSize`,type:`range`,label:`Cell size (px)`,min:8,max:32,step:1},{prop:`speed`,type:`range`,label:`Speed`,min:0,max:3,step:.1},{prop:`radius`,type:`range`,label:`Cursor reach (px)`,min:0,max:320,step:10},{prop:`ripple`,type:`toggle`,label:`Ripple on click`}],props:[[`color`,`string`,`'currentColor'`,`Glyph colour. The default follows your text colour, so it works in light and dark mode.`],[`chars`,`string`,`' .:-=+*#%@'`,`The characters, from lightest to densest. A space leaves the cell empty.`],[`cellSize`,`number`,`14`,`Size of each character cell in px.`],[`speed`,`number`,`1`,`Wave speed multiplier. 0 holds still.`],[`radius`,`number`,`140`,`Cursor reach in px. 0 turns it off.`],[`ripple`,`boolean`,`true`,`A click sends a ring rippling through the field.`],z(),R],preview:e=>(0,M.jsx)(bo,{...e,children:(0,M.jsx)(ns,{children:`Click anywhere.`})}),usage:(e,t)=>`import GlyphField from './GlyphField';

<section style={{ height: 600 }}>
  <GlyphField${L(e,t,[],`    `)}>
    <h1>Your hero</h1>
  </GlyphField>
</section>`},"contour-map":{fullBleed:!0,defaults:{color:as,levels:14,detail:12,speed:1,lineWidth:1,radius:180,indexEvery:5},controls:[{prop:`color`,type:`color`,label:`Line colour`},{prop:`levels`,type:`range`,label:`Lines`,min:4,max:30,step:1},{prop:`detail`,type:`range`,label:`Detail (px, lower is finer)`,min:6,max:24,step:1},{prop:`speed`,type:`range`,label:`Speed`,min:0,max:4,step:.1},{prop:`lineWidth`,type:`range`,label:`Line width`,min:.5,max:3,step:.25},{prop:`radius`,type:`range`,label:`Hill size (px)`,min:0,max:400,step:10},{prop:`indexEvery`,type:`range`,label:`Bold every Nth line`,min:0,max:8,step:1}],props:[[`color`,`string`,`'currentColor'`,`Line colour. The default follows your text colour, so it works in light and dark mode.`],[`levels`,`number`,`14`,`How many contour lines.`],[`detail`,`number`,`12`,`Px between samples. Lower is smoother but costs more.`],[`speed`,`number`,`1`,`How fast the land shifts. 0 holds still.`],[`lineWidth`,`number`,`1`,`Line width in px.`],[`radius`,`number`,`180`,`Size of the hill the cursor raises, in px. 0 turns it off.`],[`indexEvery`,`number`,`5`,`Every Nth line is drawn bolder, like the index lines on a map. 0 turns it off.`],z(),R],preview:e=>(0,M.jsx)(po,{...e,children:(0,M.jsx)(ns,{children:`Find your way.`})}),usage:(e,t)=>`import ContourMap from './ContourMap';

<section style={{ height: 600 }}>
  <ContourMap${L(e,t,[],`    `)}>
    <h1>Your hero</h1>
  </ContourMap>
</section>`},"split-flap":{defaults:{words:[`DEPARTING`,`ON TIME`,`BOARDING`],interval:3200,stepMs:60,tileColor:cs,textColor:as},controls:[{prop:`interval`,type:`range`,label:`Hold (ms)`,min:800,max:8e3,step:100},{prop:`stepMs`,type:`range`,label:`Ms per flip`,min:20,max:160,step:5},{prop:`tileColor`,type:`color`,label:`Tile colour`},{prop:`textColor`,type:`color`,label:`Letter colour`}],props:[[`words`,`string[]`,`['DEPARTING', 'ON TIME', 'BOARDING']`,`The words to show, in turn. Letters, digits and . , : ! ? - & / flip; anything else snaps.`],[`interval`,`number`,`3200`,`Ms a word stays after its tiles land.`],[`stepMs`,`number`,`60`,`Ms per flip of a tile.`],[`length`,`number`,`0`,`Number of tiles. 0 fits the longest word.`],[`tileColor`,`string`,`'#1B1B18'`,`Tile colour.`],[`textColor`,`string`,`'#ECE8DF'`,`Letter colour.`],R],preview:e=>(0,M.jsx)(Lo,{...e,className:`text-[34px] sm:text-[56px]`}),usage:(e,t)=>`import SplitFlap from './SplitFlap';

<div style={{ fontSize: 56 }}>
  <SplitFlap
    words={${JSON.stringify(e.words)}}${L(e,t,[`words`],`    `)}
  />
</div>`},"elastic-letters":{defaults:{text:`Push the letters around`,radius:110,strength:36,stiffness:.12,damping:.8},controls:[{prop:`text`,type:`text`,label:`Text`},{prop:`radius`,type:`range`,label:`Cursor reach (px)`,min:40,max:300,step:10},{prop:`strength`,type:`range`,label:`Push (px)`,min:4,max:100,step:2},{prop:`stiffness`,type:`range`,label:`Spring stiffness`,min:.02,max:.4,step:.01},{prop:`damping`,type:`range`,label:`Damping`,min:.5,max:.95,step:.01}],props:[[`text`,`string`,`'Push the letters around'`,`The text.`],[`as`,`ElementType`,`'h2'`,`The element to render.`],[`radius`,`number`,`110`,`Cursor reach in px.`],[`strength`,`number`,`36`,`How far letters get pushed, in px.`],[`stiffness`,`number`,`0.12`,`0–1. How hard each spring pulls its letter home.`],[`damping`,`number`,`0.8`,`0–1. Lower wobbles longer.`],R],preview:e=>(0,M.jsx)(go,{...e,className:`max-w-3xl px-6 text-center text-5xl font-semibold tracking-tight sm:text-7xl`}),usage:(e,t)=>`import ElasticLetters from './ElasticLetters';

<ElasticLetters
  text="${e.text}"${L(e,t,[`text`])}
/>`},"tactile-keys":{defaults:{keys:[`C`,`O`,`D`,`E`],size:72,depth:8,gap:12,color:as,textColor:is,keyboard:!0},controls:[{prop:`size`,type:`range`,label:`Key size (px)`,min:36,max:120,step:2},{prop:`depth`,type:`range`,label:`Depth (px)`,min:2,max:16,step:1},{prop:`gap`,type:`range`,label:`Gap (px)`,min:2,max:30,step:1},{prop:`color`,type:`color`,label:`Key colour`},{prop:`textColor`,type:`color`,label:`Label colour`},{prop:`keyboard`,type:`toggle`,label:`Press along with my keyboard`}],props:[[`keys`,`(string | { label, code?, width?, aria? })[]`,`['C', 'O', 'D', 'E']`,`The keys. A string is its own label; code matches KeyboardEvent.code or key; width is in key units.`],[`size`,`number`,`64`,`Size of a 1-unit key in px.`],[`depth`,`number`,`7`,`Height of the side wall in px.`],[`gap`,`number`,`10`,`Space between keys in px.`],[`color`,`string`,`'#ECE8DF'`,`Key colour.`],[`textColor`,`string`,`'#121210'`,`Label colour.`],[`sideColor`,`string`,`darker color`,`Side wall colour.`],[`keyboard`,`boolean`,`true`,`Press the matching key when it is typed on the keyboard.`],[`onPress`,`(key: string) => void`,`—`,`Called with the label or code of each key pressed.`],R],preview:e=>(0,M.jsxs)(`div`,{className:`flex flex-col items-center gap-8`,children:[(0,M.jsx)(Wo,{...e}),(0,M.jsx)(`span`,{className:`font-mono text-xs uppercase tracking-widest text-white/40`,children:`Click them or type C, O, D, E`})]}),usage:(e,t)=>`import TactileKeys from './TactileKeys';

<TactileKeys
  keys={${JSON.stringify(e.keys)}}${L(e,t,[`keys`])}
  onPress={(key) => console.log(key)}
/>`},terminal:{defaults:{lines:[`$ npm create vite@latest my-app`,`# Scaffolding project in ./my-app`,`$ cd my-app && npm install`,`added 214 packages in 6s`,`$ npm run dev`,`✓ ready in 312 ms`,`# Local: http://localhost:5173/`],title:`zsh`,prompt:`$`,typeSpeed:42,lineDelay:420,loop:!0,accent:os},controls:[{prop:`title`,type:`text`,label:`Window title`},{prop:`prompt`,type:`text`,label:`Prompt`},{prop:`typeSpeed`,type:`range`,label:`Ms per letter`,min:10,max:150,step:2},{prop:`lineDelay`,type:`range`,label:`Ms between lines`,min:80,max:1500,step:20},{prop:`accent`,type:`color`,label:`Accent`},{prop:`loop`,type:`toggle`,label:`Loop`}],props:[[`lines`,`string[]`,`a Vite setup`,`The session. "$ " starts a command, "✓ " a success line, "# " a quiet note; anything else is output.`],[`title`,`string`,`'zsh'`,`Window title.`],[`prompt`,`string`,`'$'`,`Prompt shown before commands.`],[`typeSpeed`,`number`,`42`,`Ms per letter while typing.`],[`lineDelay`,`number`,`420`,`Ms between lines.`],[`loop`,`boolean`,`true`,`Start over after the last line.`],[`accent`,`string`,`'#B3C7A6'`,`Prompt and success colour.`],R],preview:e=>(0,M.jsx)(`div`,{className:`w-full px-6`,children:(0,M.jsx)(Ko,{...e,className:`mx-auto`})}),usage:(e,t)=>`import Terminal from './Terminal';

<Terminal
  lines={[
${e.lines.map(e=>`    ${JSON.stringify(e)},`).join(`
`)}
  ]}${L(e,t,[`lines`])}
/>`},"tile-trail":{fullBleed:!0,defaults:{color:os,cellSize:32,gap:3,duration:900,brush:1,grid:!0},controls:[{prop:`color`,type:`color`,label:`Tile colour`},{prop:`cellSize`,type:`range`,label:`Tile size (px)`,min:12,max:80,step:2},{prop:`gap`,type:`range`,label:`Gap (px)`,min:0,max:12,step:1},{prop:`duration`,type:`range`,label:`Fade (ms)`,min:200,max:3e3,step:50},{prop:`brush`,type:`range`,label:`Brush (tiles)`,min:1,max:4,step:1},{prop:`grid`,type:`toggle`,label:`Grid lines`}],props:[[`color`,`string`,`'currentColor'`,`Tile colour. The default follows your text colour.`],[`cellSize`,`number`,`32`,`Tile size in px.`],[`gap`,`number`,`3`,`Px between lit tiles.`],[`duration`,`number`,`900`,`Ms a tile takes to fade out.`],[`brush`,`number`,`1`,`Tiles lit around the cursor. 1 is just the tile under it.`],[`grid`,`boolean`,`true`,`Draw faint grid lines.`],z(),R],preview:e=>(0,M.jsx)(qo,{...e,children:(0,M.jsx)(ns,{children:`Draw with your cursor.`})}),usage:(e,t)=>`import TileTrail from './TileTrail';

<section style={{ height: 600 }}>
  <TileTrail${L(e,t,[],`    `)}>
    <h1>Your hero</h1>
  </TileTrail>
</section>`},"zoom-reveal":{fullBleed:!0,defaults:{left:`Look`,right:`closer.`,length:2.5,startScale:.28,radius:24},controls:[{prop:`left`,type:`text`,label:`Left word`},{prop:`right`,type:`text`,label:`Right word`},{prop:`length`,type:`range`,label:`Scroll length (screens)`,min:1.5,max:5,step:.25},{prop:`startScale`,type:`range`,label:`Start size`,min:.1,max:.7,step:.02},{prop:`radius`,type:`range`,label:`Start radius (px)`,min:0,max:60,step:2}],props:[z(`What the window reveals. It fills the screen at the end.`),[`left`,`string`,`'Look'`,`Word to the left of the window.`],[`right`,`string`,`'closer.'`,`Word to the right of the window.`],[`length`,`number`,`2.5`,`Screens of scrolling the scene takes.`],[`startScale`,`number`,`0.28`,`0–1. Size of the window at the start.`],[`radius`,`number`,`24`,`Corner radius at the start, in px.`],[`scrollContainer`,`RefObject`,`window`,`Optional scrolling element.`],R],preview:e=>(0,M.jsx)(ps,{...e}),usage:(e,t)=>`import ZoomReveal from './ZoomReveal';

<ZoomReveal${L(e,t)}>
  <img src="/hero.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
</ZoomReveal>`}},hs=oo.categories,B=oo.items.map(e=>({...e,...ms[e.slug],files:[`${e.file}.jsx`,`${e.file}.css`].map(e=>({name:e,code:Zo[`./components/${e}`]??``}))})),gs=e=>B.find(t=>t.slug===e),_s=`https://codergallery.com`,vs={lang:`js`,styling:`css`},ys=Object.assign({"/flavors/js-tw/Aurora.jsx":bi,"/flavors/js-tw/BorderBeam.jsx":xi,"/flavors/js-tw/CardStack.jsx":Si,"/flavors/js-tw/ClickSpark.jsx":Ci,"/flavors/js-tw/ContourMap.jsx":wi,"/flavors/js-tw/Dock.jsx":Ti,"/flavors/js-tw/DotMatrix.jsx":Ei,"/flavors/js-tw/ElasticLetters.jsx":Di,"/flavors/js-tw/ExpandingPanels.jsx":Oi,"/flavors/js-tw/FollowCursor.jsx":ki,"/flavors/js-tw/GlyphField.jsx":Ai,"/flavors/js-tw/GridBeams.jsx":ji,"/flavors/js-tw/LiquidGradient.jsx":Mi,"/flavors/js-tw/Magnet.jsx":Ni,"/flavors/js-tw/NumberTicker.jsx":Pi,"/flavors/js-tw/ParticleField.jsx":Fi,"/flavors/js-tw/RotatingText.jsx":Ii,"/flavors/js-tw/ScrambleText.jsx":Li,"/flavors/js-tw/ScrollHighlight.jsx":Ri,"/flavors/js-tw/ShinyText.jsx":zi,"/flavors/js-tw/SplitFlap.jsx":Bi,"/flavors/js-tw/SplitText.jsx":Vi,"/flavors/js-tw/SpotlightCard.jsx":Hi,"/flavors/js-tw/StackScroll.jsx":Ui,"/flavors/js-tw/TactileKeys.jsx":Wi,"/flavors/js-tw/Terminal.jsx":Gi,"/flavors/js-tw/TileTrail.jsx":Ki,"/flavors/js-tw/TiltCard.jsx":qi,"/flavors/js-tw/Typewriter.jsx":Ji,"/flavors/js-tw/VelocityMarquee.jsx":Yi,"/flavors/js-tw/WaveLines.jsx":Xi,"/flavors/js-tw/ZoomReveal.jsx":Zi,"/flavors/ts-css/Aurora.tsx":Qi,"/flavors/ts-css/BorderBeam.tsx":$i,"/flavors/ts-css/CardStack.tsx":ea,"/flavors/ts-css/ClickSpark.tsx":ta,"/flavors/ts-css/ContourMap.tsx":na,"/flavors/ts-css/Dock.tsx":ra,"/flavors/ts-css/DotMatrix.tsx":ia,"/flavors/ts-css/ElasticLetters.tsx":aa,"/flavors/ts-css/ExpandingPanels.tsx":oa,"/flavors/ts-css/FollowCursor.tsx":sa,"/flavors/ts-css/GlyphField.tsx":ca,"/flavors/ts-css/GridBeams.tsx":la,"/flavors/ts-css/LiquidGradient.tsx":ua,"/flavors/ts-css/Magnet.tsx":N,"/flavors/ts-css/NumberTicker.tsx":P,"/flavors/ts-css/ParticleField.tsx":da,"/flavors/ts-css/RotatingText.tsx":fa,"/flavors/ts-css/ScrambleText.tsx":pa,"/flavors/ts-css/ScrollHighlight.tsx":ma,"/flavors/ts-css/ShinyText.tsx":ha,"/flavors/ts-css/SplitFlap.tsx":ga,"/flavors/ts-css/SplitText.tsx":_a,"/flavors/ts-css/SpotlightCard.tsx":va,"/flavors/ts-css/StackScroll.tsx":ya,"/flavors/ts-css/TactileKeys.tsx":ba,"/flavors/ts-css/Terminal.tsx":xa,"/flavors/ts-css/TileTrail.tsx":Sa,"/flavors/ts-css/TiltCard.tsx":Ca,"/flavors/ts-css/Typewriter.tsx":wa,"/flavors/ts-css/VelocityMarquee.tsx":Ta,"/flavors/ts-css/WaveLines.tsx":Ea,"/flavors/ts-css/ZoomReveal.tsx":Da,"/flavors/ts-tw/Aurora.tsx":Oa,"/flavors/ts-tw/BorderBeam.tsx":ka,"/flavors/ts-tw/CardStack.tsx":Aa,"/flavors/ts-tw/ClickSpark.tsx":ja,"/flavors/ts-tw/ContourMap.tsx":Ma,"/flavors/ts-tw/Dock.tsx":Na,"/flavors/ts-tw/DotMatrix.tsx":Pa,"/flavors/ts-tw/ElasticLetters.tsx":Fa,"/flavors/ts-tw/ExpandingPanels.tsx":Ia,"/flavors/ts-tw/FollowCursor.tsx":La,"/flavors/ts-tw/GlyphField.tsx":Ra,"/flavors/ts-tw/GridBeams.tsx":za,"/flavors/ts-tw/LiquidGradient.tsx":Ba,"/flavors/ts-tw/Magnet.tsx":Va,"/flavors/ts-tw/NumberTicker.tsx":Ha,"/flavors/ts-tw/ParticleField.tsx":Ua,"/flavors/ts-tw/RotatingText.tsx":Wa,"/flavors/ts-tw/ScrambleText.tsx":Ga,"/flavors/ts-tw/ScrollHighlight.tsx":Ka,"/flavors/ts-tw/ShinyText.tsx":qa,"/flavors/ts-tw/SplitFlap.tsx":Ja,"/flavors/ts-tw/SplitText.tsx":Ya,"/flavors/ts-tw/SpotlightCard.tsx":Xa,"/flavors/ts-tw/StackScroll.tsx":Za,"/flavors/ts-tw/TactileKeys.tsx":Qa,"/flavors/ts-tw/Terminal.tsx":$a,"/flavors/ts-tw/TileTrail.tsx":eo,"/flavors/ts-tw/TiltCard.tsx":to,"/flavors/ts-tw/Typewriter.tsx":no,"/flavors/ts-tw/VelocityMarquee.tsx":ro,"/flavors/ts-tw/WaveLines.tsx":io,"/flavors/ts-tw/ZoomReveal.tsx":ao}),bs=e=>`${e.lang===`ts`?`-ts`:``}${e.styling===`tw`?`-tw`:``}`;function xs(e,t=vs){if(t.lang===`js`&&t.styling===`css`)return e.files;let n=t.lang===`ts`?`tsx`:`jsx`,r=`${t.lang}-${t.styling}`,i={name:`${e.file}.${n}`,code:ys[`/flavors/${r}/${e.file}.${n}`]??``};return t.styling===`css`?[i,e.files[1]]:[i]}var Ss=(e,t=vs)=>`npx shadcn@latest add ${_s}/r/${e}${bs(t)}.json`;function Cs(e,t=vs){let n=xs(e,t),r=n.map(e=>`--- ${e.name} ---\n${e.code.trim()}`).join(`

`),i=n.length>1?`these ${n.length} files exactly as written, next to each other`:`this file exactly as written`,a=[`- It has zero dependencies besides React, and it respects prefers-reduced-motion.`,t.styling===`tw`?`- It is styled with Tailwind CSS (works with v3 and v4). My project must have Tailwind set up; keep the class names as they are. The small <style> block inside holds keyframes Tailwind cannot express.`:`- Keep the CSS file next to the component and don't change the CSS class names.`,t.lang===`ts`?`- It is written in TypeScript with typed props; keep the types.`:`- If my project uses TypeScript, ask for the TypeScript version instead of converting it.`,`- Don't change the animation logic.`].join(`
`);return`Add the "${e.name}" React component from CoderGallery (${_s}/components/${e.slug}) to my project.

What it does: ${e.tagline}

1. Create ${i} (for example in src/components/${e.file}/):

${r}

2. Use it like this (adapt the content and props to my page):

${e.usage(e.defaults,e.defaults)}

Notes:
${a}`}function ws(){let e=[{title:`Components`,links:hs.map(e=>({label:e,to:`/components?category=${encodeURIComponent(e)}`}))},{title:`Learn`,links:[{label:`JavaScript`,to:`/learn/javascript`},{label:`React`,to:`/learn/react`},{label:`TypeScript`,to:`/learn/typescript`},{label:`Playground`,to:`/playground`}]},{title:`CoderGallery`,links:[{label:`Blog`,to:`/blog/`,external:!0},{label:`Instagram`,to:sr,external:!0}]}];return(0,M.jsxs)(`footer`,{className:`relative mt-24 overflow-hidden border-t border-[color:var(--h-line-2)]`,children:[(0,M.jsxs)(`div`,{className:`container grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]`,children:[(0,M.jsxs)(`div`,{children:[(0,M.jsx)(Kn,{}),(0,M.jsxs)(`p`,{className:`muted mt-4 max-w-xs text-sm`,children:[B.length,` free animated React components, beginner lessons and a playground. Copy, paste, ship.`]})]}),e.map(e=>(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`div`,{className:`meta`,children:e.title}),(0,M.jsx)(`ul`,{className:`mt-4 space-y-2.5 text-sm`,children:e.links.map(e=>(0,M.jsx)(`li`,{children:`external`in e&&e.external?(0,M.jsx)(`a`,{href:e.to,className:`text-fg-2 transition hover:text-foreground`,...e.to.startsWith(`http`)?{target:`_blank`,rel:`noreferrer`}:{},children:e.label}):(0,M.jsx)(k,{to:e.to,className:`text-fg-2 transition hover:text-foreground`,children:e.label})},e.label))})]},e.title))]}),(0,M.jsxs)(`div`,{className:`container flex flex-col items-start justify-between gap-2 pb-6 text-xs text-fg-3 sm:flex-row`,children:[(0,M.jsxs)(`span`,{children:[`© `,new Date().getFullYear(),` CoderGallery. Components are free to use in personal and commercial projects.`]}),(0,M.jsx)(`span`,{children:`Built by Saifullah Khan`})]}),(0,M.jsx)(`div`,{className:`pointer-events-none select-none overflow-hidden px-4 pb-2`,"aria-hidden":`true`,children:(0,M.jsx)(`div`,{className:`wordmark-outline`,children:`CoderGallery`})})]})}function Ts({children:e,className:t=``}){let n=(0,_.useRef)(null),[r,i]=(0,_.useState)(!1);return(0,_.useEffect)(()=>{let e=n.current;if(!e)return;let t=new IntersectionObserver(([e])=>i(e.isIntersecting),{rootMargin:`150px`});return t.observe(e),()=>t.disconnect()},[]),(0,M.jsx)(`div`,{ref:n,className:t,children:r?e:null})}var Es=`#B3C7A6`,Ds={color:Es,spotlightColor:Es,sparkColor:Es,color1:Es,color2:`#D98E6E`},Os=e=>{let t={...e.defaults};for(let e of Object.keys(Ds))e in t&&(t[e]=Ds[e]);return t},ks=e=>String(e).padStart(2,`0`);function As({item:e,n:t}){return(0,M.jsxs)(k,{to:`/components/${e.slug}`,className:`work group block`,children:[(0,M.jsx)(`div`,{className:`frame`,children:(0,M.jsx)(Ts,{className:`frame-stage pointer-events-none h-56 sm:h-60`,children:(0,M.jsx)(`div`,{className:`absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 ${e.fullBleed?``:`flex items-center justify-center`}`,children:e.preview(Os(e))})})}),(0,M.jsxs)(`div`,{className:`mt-4 flex items-baseline justify-between gap-4`,children:[(0,M.jsxs)(`div`,{className:`flex items-baseline gap-3`,children:[(0,M.jsxs)(`span`,{className:`meta`,children:[`No. `,ks(t)]}),(0,M.jsx)(`h3`,{className:`work-title text-[17px] font-medium tracking-tight`,children:e.name})]}),(0,M.jsx)(`span`,{className:`meta`,children:e.category})]}),(0,M.jsx)(`p`,{className:`muted mt-1.5 line-clamp-1 text-sm`,children:e.tagline})]})}function js({text:e,label:t,icon:n,className:r=``}){let[i,a]=(0,_.useState)(!1);return(0,M.jsxs)(`button`,{onClick:async()=>{try{await navigator.clipboard.writeText(e)}catch{let t=Object.assign(document.createElement(`textarea`),{value:e});document.body.appendChild(t),t.select(),document.execCommand(`copy`),t.remove()}a(!0),setTimeout(()=>a(!1),1600)},className:r||`btn-secondary !min-h-[38px] !px-3.5 !py-1.5 !text-[13.5px]`,"aria-live":`polite`,children:[i?(0,M.jsx)(gn,{size:15}):n??(0,M.jsx)(bn,{size:15}),t&&(0,M.jsx)(`span`,{children:i?`Copied`:t})]})}var Ms=[`particle-field`,`grid-beams`,`scramble-text`,`aurora`],Ns=6e3;function Ps(){let e=Ms.map(e=>B.find(t=>t.slug===e)).filter(Boolean),[t,n]=(0,_.useState)(0),[r,i]=(0,_.useState)(!1),[a,o]=(0,_.useState)(!0),s=(0,_.useRef)(null),c=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,l=(0,_.useCallback)(t=>n(n=>(n+t+e.length)%e.length),[e.length]);(0,_.useEffect)(()=>{let e=s.current;if(!e)return;let t=new IntersectionObserver(([e])=>o(e.isIntersecting),{threshold:.2});return t.observe(e),()=>t.disconnect()},[]);let u=!r&&a&&!c;(0,_.useEffect)(()=>{if(!u)return;let e=setTimeout(()=>l(1),Ns);return()=>clearTimeout(e)},[u,t,l]);let d=e[t],f=B.findIndex(e=>e.slug===d.slug)+1;return(0,M.jsxs)(`div`,{ref:s,onMouseEnter:()=>i(!0),onMouseLeave:()=>i(!1),onFocus:()=>i(!0),onBlur:()=>i(!1),children:[(0,M.jsx)(k,{to:`/components/${d.slug}`,className:`work group block`,"aria-label":`${d.name}: open the component`,children:(0,M.jsx)(`div`,{className:`frame`,children:(0,M.jsxs)(`div`,{className:`frame-stage h-[320px] sm:h-[420px]`,children:[(0,M.jsx)(`div`,{className:`exh-slide absolute inset-0 ${d.fullBleed?``:`flex items-center justify-center`}`,children:d.preview(Os(d))},d.slug),(0,M.jsxs)(`div`,{className:`pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5`,children:[(0,M.jsxs)(`span`,{className:`font-mono text-[11px] uppercase tracking-[0.14em] text-white/45`,children:[`Live · `,d.category]}),(0,M.jsxs)(`span`,{className:`font-mono text-[11px] tabular-nums tracking-[0.14em] text-white/45`,children:[ks(t+1),` / `,ks(e.length)]})]})]})})}),(0,M.jsx)(`div`,{className:`mt-4 grid gap-2`,style:{gridTemplateColumns:`repeat(${e.length}, 1fr)`},"aria-hidden":`true`,children:e.map((e,n)=>(0,M.jsx)(`span`,{className:`exh-track`,children:(0,M.jsx)(`span`,{className:`exh-fill ${n<t?`is-done`:``} ${n===t?u?`is-run`:`is-hold`:``}`,style:{"--d":`${Ns}ms`}},`${e.slug}-${t}-${u}`)},e.slug))}),(0,M.jsxs)(`div`,{className:`mt-4 flex items-center justify-between gap-4`,children:[(0,M.jsxs)(k,{to:`/components/${d.slug}`,className:`work group flex items-baseline gap-3`,children:[(0,M.jsxs)(`span`,{className:`meta`,children:[`No. `,ks(f)]}),(0,M.jsx)(`span`,{className:`work-title text-[17px] font-medium tracking-tight`,children:d.name}),(0,M.jsx)(on,{size:14,className:`muted hidden sm:block`})]}),(0,M.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,M.jsx)(`button`,{type:`button`,onClick:()=>l(-1),className:`exh-btn`,"aria-label":`Previous component`,children:(0,M.jsx)(nn,{size:15})}),(0,M.jsx)(`button`,{type:`button`,onClick:()=>l(1),className:`exh-btn`,"aria-label":`Next component`,children:(0,M.jsx)(j,{size:15})})]})]})]})}function Fs({children:e,i:t=0,className:n=``}){let r=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let e=r.current;if(!e)return;let t=new IntersectionObserver(([n])=>{n.isIntersecting&&(e.classList.add(`is-in`),t.disconnect())},{threshold:.12});return t.observe(e),()=>t.disconnect()},[]),(0,M.jsx)(`div`,{ref:r,className:`reveal ${n}`,style:{"--i":t},children:e})}function Is(){let[e,t]=(0,_.useState)([]);if((0,_.useEffect)(()=>{fetch(`/blog/wp-json/wp/v2/posts?per_page=3&_fields=id,link,date,title`,{cache:`no-cache`}).then(e=>e.ok?e.json():[]).then(e=>Array.isArray(e)&&t(e)).catch(()=>{})},[]),!e.length)return null;let n=e=>{let t=document.createElement(`textarea`);return t.innerHTML=e,t.value};return(0,M.jsxs)(`section`,{className:`container pb-24`,children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-6`,children:[(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`span`,{className:`meta`,children:`From the journal`}),(0,M.jsxs)(`h2`,{className:`h-title mt-4`,children:[`Fresh `,(0,M.jsx)(`em`,{children:`reads.`})]})]}),(0,M.jsxs)(`a`,{href:`/blog/`,className:`h-link`,children:[`All posts `,(0,M.jsx)(j,{size:15,className:`h-arrow`})]})]}),(0,M.jsx)(`ul`,{className:`mt-12`,children:e.map(e=>(0,M.jsx)(`li`,{className:`rule`,children:(0,M.jsxs)(`a`,{href:e.link,className:`work group grid items-baseline gap-2 py-6 sm:grid-cols-[10rem_1fr_auto] sm:gap-8`,children:[(0,M.jsx)(`span`,{className:`meta`,children:new Date(e.date).toLocaleDateString(`en`,{month:`short`,day:`numeric`,year:`numeric`})}),(0,M.jsx)(`h3`,{className:`work-title text-xl font-medium leading-snug tracking-tight`,children:n(e.title.rendered)}),(0,M.jsx)(on,{size:18,className:`muted hidden sm:block`})]})},e.id))})]})}var Ls={_readme:`Real Instagram comments shown on the homepage. Add only genuine comments, copied word for word, from people happy to be quoted. Leave the list empty to hide the quotes.`,comments:[]}.comments.filter(e=>e.text&&e.handle);function Rs(){return(0,M.jsx)(`section`,{className:`container pb-8 pt-8`,children:(0,M.jsxs)(`div`,{className:`rule-2 grid grid-cols-1 gap-12 pt-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16`,children:[(0,M.jsxs)(Fs,{children:[(0,M.jsxs)(`span`,{className:`meta inline-flex items-center gap-2`,children:[(0,M.jsx)(cn,{size:13}),` codergallery on Instagram`]}),(0,M.jsx)(`div`,{className:`serif mt-5 text-[clamp(5rem,13vw,10rem)] leading-[0.85] tracking-tight`,children:`138K`}),(0,M.jsxs)(`h2`,{className:`h-title mt-5`,children:[`developers, `,(0,M.jsx)(`em`,{children:`one feed.`})]}),(0,M.jsx)(`p`,{className:`muted mt-5 max-w-md leading-relaxed`,children:`CoderGallery started on Instagram in 2016. Every new piece goes out there first, with the code waiting here.`}),(0,M.jsxs)(`a`,{href:sr,target:`_blank`,rel:`noreferrer`,className:`h-btn mt-8`,children:[`Follow @codergallery `,(0,M.jsx)(on,{size:16,className:`h-arrow`})]})]}),Ls.length?(0,M.jsx)(`div`,{className:`columns-1 gap-4 sm:columns-2 [&>*]:mb-4`,children:Ls.slice(0,6).map((e,t)=>(0,M.jsx)(Fs,{i:t%2,children:(0,M.jsxs)(`figure`,{className:`panel-h break-inside-avoid p-6`,children:[(0,M.jsxs)(`blockquote`,{className:`text-[15.5px] leading-relaxed`,children:[`“`,e.text,`”`]}),(0,M.jsxs)(`figcaption`,{className:`meta mt-4 flex items-center justify-between gap-3`,children:[(0,M.jsxs)(`span`,{children:[`@`,e.handle]}),e.url&&(0,M.jsxs)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,className:`h-link !text-[11px]`,"aria-label":`See @${e.handle}'s comment on Instagram`,children:[`On Instagram `,(0,M.jsx)(on,{size:12})]})]})]})},t))}):(0,M.jsx)(Fs,{i:1,className:`self-end`,children:(0,M.jsx)(`dl`,{className:`grid grid-cols-2 gap-px overflow-hidden rounded-md border border-[color:var(--h-line)] bg-[color:var(--h-line)]`,children:[[`Since`,`2016`,`Ten years of posts for developers`],[`Rhythm`,`Weekly`,`A new piece every week`],[`Format`,`Carousels`,`Code you can read on your phone`],[`Then`,`Here`,`The full code, free, on this site`]].map(([e,t,n])=>(0,M.jsxs)(`div`,{className:`bg-[color:var(--h-bg)] p-6`,children:[(0,M.jsx)(`dt`,{className:`meta`,children:e}),(0,M.jsx)(`dd`,{className:`serif mt-3 text-4xl leading-none`,children:t}),(0,M.jsx)(`dd`,{className:`muted mt-3 text-sm`,children:n})]},e))})})]})})}var zs=`https://codergallery.com`;function Bs(e,t,n,r=!1){(0,_.useEffect)(()=>{document.title=e;let r=(e,t,n,r)=>{let i=document.head.querySelector(e);i||(i=r(),document.head.appendChild(i)),i.setAttribute(t,n)};r(`meta[name="description"]`,`content`,t,()=>Object.assign(document.createElement(`meta`),{name:`description`})),r(`link[rel="canonical"]`,`href`,zs+n,()=>Object.assign(document.createElement(`link`),{rel:`canonical`}))},[e,t,n])}var Vs=JSON.parse(`[{"slug":"javascript","title":"JavaScript","tagline":"Logic & interactivity","description":"Build interactive web apps with the world's most popular programming language.","lang":"js","color":"#f7df1e","modules":[{"id":"m1","title":"JavaScript Fundamentals","lessons":[{"slug":"what-is-javascript","title":"What is JavaScript?"},{"slug":"how-javascript-works-in-the-browser","title":"How JavaScript Works in the Browser"},{"slug":"setting-up-your-environment","title":"Setting Up Your Environment"},{"slug":"writing-your-first-script","title":"Writing Your First Script"},{"slug":"console-log-deep-dive","title":"Console.log Deep Dive"}]},{"id":"m2","title":"Variables & Data Types","lessons":[{"slug":"variables-var-let-const","title":"Variables: var, let, const"},{"slug":"naming-rules-conventions","title":"Naming Rules & Conventions"},{"slug":"data-types-strings-numbers-booleans","title":"Data Types: Strings, Numbers, Booleans"},{"slug":"null-undefined-special-values","title":"Null, Undefined & Special Values"},{"slug":"type-conversion-coercion","title":"Type Conversion & Coercion"}]},{"id":"m3","title":"Operators","lessons":[{"slug":"arithmetic-operators","title":"Arithmetic Operators"},{"slug":"assignment-operators","title":"Assignment Operators"},{"slug":"comparison-operators","title":"Comparison Operators"},{"slug":"logical-operators","title":"Logical Operators"},{"slug":"ternary-operator","title":"Ternary Operator"}]},{"id":"m4","title":"Control Flow","lessons":[{"slug":"if-else-if-else","title":"If, Else If, Else"},{"slug":"switch-statements","title":"Switch Statements"},{"slug":"truthy-falsy-values","title":"Truthy & Falsy Values"}]},{"id":"m5","title":"Loops","lessons":[{"slug":"for-loop","title":"For Loop"},{"slug":"while-loop","title":"While Loop"},{"slug":"do-while-loop","title":"Do...While Loop"},{"slug":"break-continue","title":"Break & Continue"}]},{"id":"m6","title":"Functions","lessons":[{"slug":"function-declarations","title":"Function Declarations"},{"slug":"function-expressions-arrow-functions","title":"Function Expressions & Arrow Functions"},{"slug":"parameters-return-values-defaults","title":"Parameters, Return Values & Defaults"},{"slug":"rest-parameters-spread","title":"Rest Parameters & Spread"},{"slug":"callback-functions","title":"Callback Functions"}]},{"id":"m7","title":"Arrays","lessons":[{"slug":"creating-accessing-arrays","title":"Creating & Accessing Arrays"},{"slug":"array-methods-push-pop-shift-unshift","title":"Array Methods: push, pop, shift, unshift"},{"slug":"map-filter-reduce","title":"map, filter, reduce"},{"slug":"more-array-iteration-methods","title":"More Array Iteration Methods"}]},{"id":"m8","title":"Objects","lessons":[{"slug":"creating-objects-properties","title":"Creating Objects & Properties"},{"slug":"object-methods","title":"Object Methods"},{"slug":"object-keys-values-entries-destructuring","title":"Object.keys, values, entries & Destructuring"}]},{"id":"m9","title":"DOM Manipulation","lessons":[{"slug":"selecting-elements","title":"Selecting Elements"},{"slug":"changing-content-styles","title":"Changing Content & Styles"},{"slug":"adding-removing-elements","title":"Adding & Removing Elements"},{"slug":"event-listeners","title":"Event Listeners"},{"slug":"forms-handling","title":"Forms Handling"}]},{"id":"m10","title":"Events","lessons":[{"slug":"click-mouse-events","title":"Click & Mouse Events"},{"slug":"keyboard-events","title":"Keyboard Events"},{"slug":"event-bubbling-delegation","title":"Event Bubbling & Delegation"}]},{"id":"m11","title":"ES6+ Features","lessons":[{"slug":"template-literals-enhanced-objects","title":"Template Literals & Enhanced Objects"},{"slug":"destructuring-deep-dive","title":"Destructuring Deep Dive"},{"slug":"modules-import-export","title":"Modules: import & export"}]},{"id":"m12","title":"Asynchronous JavaScript","lessons":[{"slug":"callbacks-the-event-loop","title":"Callbacks & The Event Loop"},{"slug":"promises","title":"Promises"},{"slug":"async-await","title":"Async/Await"},{"slug":"fetch-api","title":"Fetch API"}]},{"id":"m13","title":"Error Handling","lessons":[{"slug":"try-catch-finally","title":"Try, Catch, Finally"},{"slug":"throwing-custom-errors-debugging","title":"Throwing Custom Errors & Debugging"}]},{"id":"m14","title":"Advanced JavaScript","lessons":[{"slug":"closures-scope","title":"Closures & Scope"},{"slug":"the-this-keyword-prototypes","title":"The 'this' Keyword & Prototypes"},{"slug":"classes-inheritance","title":"Classes & Inheritance"}]},{"id":"m15","title":"Browser APIs","lessons":[{"slug":"localstorage-sessionstorage","title":"LocalStorage & SessionStorage"},{"slug":"geolocation-other-browser-apis","title":"Geolocation & Other Browser APIs"}]},{"id":"m16","title":"Projects","lessons":[{"slug":"project-counter-app","title":"Project: Counter App"},{"slug":"project-to-do-list","title":"Project: To-Do List"},{"slug":"project-calculator","title":"Project: Calculator"},{"slug":"project-weather-app","title":"Project: Weather App"}]},{"id":"m17","title":"JavaScript Engine Internals","lessons":[{"slug":"execution-context-call-stack","title":"Execution Context & Call Stack"},{"slug":"event-loop-microtasks-macrotasks","title":"Event Loop, Microtasks & Macrotasks"},{"slug":"memory-management-garbage-collection","title":"Memory Management & Garbage Collection"}]},{"id":"m18","title":"Functional Programming","lessons":[{"slug":"pure-functions-side-effects","title":"Pure Functions & Side Effects"},{"slug":"immutability-data-transformation","title":"Immutability & Data Transformation"},{"slug":"function-composition-higher-order-functions","title":"Function Composition & Higher-Order Functions"}]},{"id":"m19","title":"OOP & Design Patterns","lessons":[{"slug":"oop-principles-in-javascript","title":"OOP Principles in JavaScript"},{"slug":"design-patterns-singleton-factory-observer","title":"Design Patterns: Singleton, Factory, Observer"}]},{"id":"m20","title":"Performance Optimization","lessons":[{"slug":"debouncing-throttling","title":"Debouncing & Throttling"},{"slug":"code-rendering-performance","title":"Code & Rendering Performance"}]},{"id":"m21","title":"Security & Testing","lessons":[{"slug":"web-security-basics-xss-csrf-more","title":"Web Security Basics: XSS, CSRF & More"},{"slug":"testing-basics-unit-testing","title":"Testing Basics: Unit Testing"}]},{"id":"m22","title":"Build Tools & Ecosystem","lessons":[{"slug":"npm-the-package-manager","title":"npm: The Package Manager"},{"slug":"bundlers-vite-webpack-the-build-pipeline","title":"Bundlers: Vite, Webpack & the Build Pipeline"}]}]},{"slug":"react","title":"React","tagline":"Modern UI development","description":"Build fast, component-based user interfaces with hooks, state, and routing.","lang":"jsx","color":"#61DAFB","modules":[{"id":"r1","title":"React Foundations","lessons":[{"slug":"what-is-react","title":"What is React?"},{"slug":"jsx-html-in-javascript","title":"JSX — HTML in JavaScript"},{"slug":"components-props","title":"Components & Props"},{"slug":"state-with-usestate","title":"State with useState"}]},{"id":"r2","title":"Effects, Events & Lists","lessons":[{"slug":"handling-events","title":"Handling Events"},{"slug":"conditional-rendering-lists","title":"Conditional Rendering & Lists"},{"slug":"useeffect-side-effects","title":"useEffect — Side Effects"},{"slug":"fetching-data","title":"Fetching Data"}]},{"id":"r3","title":"Hooks & State Management","lessons":[{"slug":"rules-of-hooks","title":"Rules of Hooks"},{"slug":"useref-usememo","title":"useRef & useMemo"},{"slug":"custom-hooks","title":"Custom Hooks"},{"slug":"context-api","title":"Context API"}]},{"id":"r4","title":"Routing, Forms & Real Apps","lessons":[{"slug":"react-router","title":"React Router"},{"slug":"forms-with-react-hook-form","title":"Forms with React Hook Form"},{"slug":"performance-keys-memo-lazy","title":"Performance: keys, memo, lazy"},{"slug":"building-shipping-a-react-app","title":"Building & Shipping a React App"}]},{"id":"r5","title":"Advanced Hooks","lessons":[{"slug":"usereducer-predictable-state","title":"useReducer — Predictable State"},{"slug":"usecallback-usememo-deep-dive","title":"useCallback & useMemo (deep dive)"},{"slug":"uselayouteffect-useimperativehandle","title":"useLayoutEffect & useImperativeHandle"},{"slug":"suspense-error-boundaries","title":"Suspense & Error Boundaries"}]},{"id":"r6","title":"State Management at Scale","lessons":[{"slug":"choosing-the-right-state-tool","title":"Choosing the Right State Tool"},{"slug":"zustand-tiny-global-store","title":"Zustand — Tiny Global Store"},{"slug":"redux-toolkit-modern-redux","title":"Redux Toolkit — Modern Redux"},{"slug":"context-pitfalls","title":"Context Pitfalls"}]},{"id":"r7","title":"Data Fetching with React Query","lessons":[{"slug":"why-react-query","title":"Why React Query?"},{"slug":"mutations-cache-invalidation","title":"Mutations & Cache Invalidation"},{"slug":"pagination-infinite-queries","title":"Pagination & Infinite Queries"},{"slug":"stale-time-cache-time-devtools","title":"Stale Time, Cache Time & Devtools"}]},{"id":"r8","title":"Testing & Accessibility","lessons":[{"slug":"vitest-testing-library-setup","title":"Vitest + Testing Library Setup"},{"slug":"mocking-apis-with-msw","title":"Mocking APIs with MSW"},{"slug":"accessibility-a11y-essentials","title":"Accessibility (a11y) Essentials"},{"slug":"end-to-end-tests-with-playwright","title":"End-to-End Tests with Playwright"}]},{"id":"r9","title":"Performance & Patterns","lessons":[{"slug":"profiling-with-react-devtools","title":"Profiling with React DevTools"},{"slug":"virtualization-for-long-lists","title":"Virtualization for Long Lists"},{"slug":"code-splitting-lazy-loading","title":"Code Splitting & Lazy Loading"},{"slug":"component-patterns-compound-render-props-slots","title":"Component Patterns: Compound, Render Props, Slots"}]},{"id":"r10","title":"Ecosystem & Beyond","lessons":[{"slug":"ssr-ssg-next-js-intro","title":"SSR, SSG & Next.js Intro"},{"slug":"react-server-components-rsc","title":"React Server Components (RSC)"},{"slug":"animations-with-framer-motion","title":"Animations with Framer Motion"},{"slug":"shipping-a-production-react-app","title":"Shipping a Production React App"}]},{"id":"r11","title":"Mini Project — Task Manager","lessons":[{"slug":"architecture-component-tree","title":"Architecture & Component Tree"},{"slug":"state-persistence-reducers","title":"State, Persistence & Reducers"},{"slug":"ship-it-accessibility-deploy","title":"Ship It — Accessibility & Deploy"}]},{"id":"r12","title":"Capstone — Production Notes App","lessons":[{"slug":"brief-architecture-decisions","title":"Brief & Architecture Decisions"},{"slug":"build-test-submit","title":"Build, Test & Submit"}]}]},{"slug":"typescript","title":"TypeScript","tagline":"JavaScript with types","description":"Catch bugs early and write safer JavaScript with static types and generics.","lang":"ts","color":"#3178C6","modules":[{"id":"t1","title":"TypeScript Basics","lessons":[{"slug":"why-typescript","title":"Why TypeScript?"},{"slug":"primitive-types-inference","title":"Primitive Types & Inference"},{"slug":"arrays-tuples-objects","title":"Arrays, Tuples & Objects"},{"slug":"union-literal-types","title":"Union & Literal Types"}]},{"id":"t2","title":"Functions, Interfaces & Types","lessons":[{"slug":"functions-overloads","title":"Functions & Overloads"},{"slug":"interfaces-vs-type-aliases","title":"Interfaces vs Type Aliases"},{"slug":"generics-in-depth","title":"Generics in Depth"},{"slug":"enums-const-assertions","title":"Enums & const assertions"}]},{"id":"t3","title":"Advanced Types","lessons":[{"slug":"utility-types","title":"Utility Types"},{"slug":"mapped-conditional-types","title":"Mapped & Conditional Types"},{"slug":"type-guards-narrowing","title":"Type Guards & Narrowing"},{"slug":"modules-declarations","title":"Modules & Declarations"}]},{"id":"t4","title":"TypeScript in Practice","lessons":[{"slug":"typescript-with-react","title":"TypeScript with React"},{"slug":"validating-external-data-with-zod","title":"Validating External Data with Zod"},{"slug":"tsconfig-strictness","title":"tsconfig & Strictness"},{"slug":"migrating-js-ts","title":"Migrating JS → TS"}]},{"id":"t5","title":"Advanced Generics & Inference","lessons":[{"slug":"generic-constraints","title":"Generic Constraints"},{"slug":"infer-conditional-types","title":"infer & Conditional Types"},{"slug":"template-literal-types","title":"Template Literal Types"},{"slug":"satisfies-operator","title":"satisfies Operator"}]},{"id":"t6","title":"Async, Errors & Branded Types","lessons":[{"slug":"typing-async-await-promises","title":"Typing async/await & Promises"},{"slug":"result-types-vs-throwing","title":"Result Types vs Throwing"},{"slug":"branded-nominal-types","title":"Branded / Nominal Types"},{"slug":"discriminated-unions-in-practice","title":"Discriminated Unions in Practice"}]},{"id":"t7","title":"TypeScript on the Backend (Node)","lessons":[{"slug":"setting-up-node-ts-tsx-esbuild","title":"Setting up Node + TS (tsx, esbuild)"},{"slug":"typing-express-handlers","title":"Typing Express Handlers"},{"slug":"end-to-end-type-safety-with-trpc","title":"End-to-End Type Safety with tRPC"},{"slug":"working-with-databases-prisma","title":"Working with Databases (Prisma)"}]},{"id":"t8","title":"Tooling, Testing & Best Practices","lessons":[{"slug":"eslint-typescript-eslint","title":"ESLint + typescript-eslint"},{"slug":"vitest-type-testing","title":"Vitest + Type Testing"},{"slug":"publishing-a-typed-library","title":"Publishing a Typed Library"},{"slug":"architecting-a-large-ts-codebase","title":"Architecting a Large TS Codebase"}]},{"id":"t9","title":"Mini Project — Typed Task Manager","lessons":[{"slug":"model-tasks-with-unions-literal-types","title":"Model Tasks with Unions & Literal Types"},{"slug":"a-typed-reducer-app-state","title":"A Typed Reducer & App State"},{"slug":"validate-saved-data-with-zod","title":"Validate Saved Data with Zod"}]},{"id":"t10","title":"Capstone — Type-Safe Notes App","lessons":[{"slug":"a-typed-api-layer","title":"A Typed API Layer"},{"slug":"a-typed-react-client-strict-tsconfig","title":"A Typed React Client & Strict tsconfig"}]}]}]`),Hs=`modulepreload`,Us=function(e){return`/`+e},Ws={},Gs={},Ks=function(e){return e.pathname.endsWith(`.css`)},qs=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Js=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Us(t,n);let r=s(t),i=Ks(r);return qs(Ws,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Gs[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Hs,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Gs[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Gs[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Ys=Vs,Xs=e=>Ys.find(t=>t.slug===e),Zs=e=>e.modules.reduce((e,t)=>e+t.lessons.length,0),Qs=e=>e.modules.flatMap(e=>e.lessons.map(t=>({...t,module:e.title}))),$s=Object.assign({"/src/content/learn/javascript.json":()=>Js(()=>import(`./javascript-CziVCFHH.js`),[]),"/src/content/learn/react.json":()=>Js(()=>import(`./react-Rp5qw2x-.js`),[]),"/src/content/learn/typescript.json":()=>Js(()=>import(`./typescript-BIMIoUrJ.js`),[])}),ec={},tc=e=>Object.entries($s).find(([t])=>t.endsWith(`/${e}.json`))?.[1];async function nc(e){if(ec[e])return ec[e];let t=tc(e);if(t)return ec[e]=(await t()).default,ec[e]}function rc(e){let[,t]=(0,_.useState)(0);return(0,_.useEffect)(()=>{if(!e||ec[e])return;let n=!0;return nc(e).then(()=>n&&t(e=>e+1)),()=>{n=!1}},[e]),e?ec[e]:void 0}var ic=e=>e.replace(/```[\s\S]*?```/g,` `).replace(/[*_`#>|]/g,``).replace(/\[([^\]]+)\]\([^)]+\)/g,`$1`).replace(/\s+/g,` `).trim(),ac=e=>{let t=ic(e);return t.length>155?`${t.slice(0,152).replace(/\s+\S*$/,``)}…`:t},oc=`cg-learn-progress`,sc={},cc=new Set;function lc(){try{sc=JSON.parse(localStorage.getItem(oc)||`{}`)||{}}catch{sc={}}}typeof window<`u`&&(lc(),window.addEventListener(`storage`,e=>{e.key===oc&&(lc(),cc.forEach(e=>e()))}));var uc=[];function dc(e){return(0,_.useSyncExternalStore)(e=>(cc.add(e),()=>cc.delete(e)),()=>sc[e]??uc,()=>uc)}function fc(e,t,n){let r=new Set(sc[e]??[]);n?r.add(t):r.delete(t),sc={...sc,[e]:[...r]};try{localStorage.setItem(oc,JSON.stringify(sc))}catch{}cc.forEach(e=>e())}var pc=e=>btoa(unescape(encodeURIComponent(e))),mc=e=>e.play?`/playground?lang=${e.play.lang}&code=${encodeURIComponent(pc(e.play.code))}`:null,hc=[`split-text`,`border-beam`,`grid-beams`,`scramble-text`,`spotlight-card`,`dock`],gc=[`All`,...oo.categories],_c={"Text Animations":`Text`,"Scroll & Cursor":`Scroll & cursor`,"Cards & UI":`Cards & UI`},vc=`aurora`;function yc(){Bs(`CoderGallery: free animated React components, lessons and a playground`,`${B.length} free, copy-paste animated React components, beginner JavaScript, React and TypeScript lessons, and an in-browser playground. From @codergallery.`,`/`);let[e,t]=(0,_.useState)(`All`),n=e=>B.findIndex(t=>t.slug===e)+1,r=Ys.reduce((e,t)=>e+Zs(t),0),i=e===`All`?hc.map(e=>B.find(t=>t.slug===e)).filter(Boolean):B.filter(t=>t.category===e).slice(0,6),a=e=>e===`All`?B.length:B.filter(t=>t.category===e).length,o=B.find(e=>e.slug===vc);return(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(`section`,{className:`container pb-16 pt-32 sm:pt-40`,children:[(0,M.jsxs)(`div`,{className:`enter rule flex items-center justify-between pt-4`,children:[(0,M.jsx)(`span`,{className:`meta`,children:`CoderGallery · Since 2016`}),(0,M.jsxs)(`span`,{className:`meta hidden sm:inline`,children:[`Collection 01 · `,B.length,` works`]})]}),(0,M.jsxs)(`div`,{className:`mt-14 grid grid-cols-1 items-end gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16`,children:[(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(`h1`,{className:`enter h-display`,style:{"--i":1},children:[`Motion, `,(0,M.jsx)(`em`,{children:`hand-tuned`}),` for React.`]}),(0,M.jsx)(`p`,{className:`enter muted mt-7 max-w-[34rem] text-[1.0625rem] leading-relaxed`,style:{"--i":2},children:`A small, curated collection of animated components. One file each, free to copy. Tweak them live, install with one command, or hand them to your AI editor.`}),(0,M.jsxs)(`div`,{className:`enter mt-9 flex flex-wrap items-center gap-x-7 gap-y-4`,style:{"--i":3},children:[(0,M.jsxs)(k,{to:`/components`,className:`h-btn`,children:[`Browse the collection `,(0,M.jsx)(j,{size:16,className:`h-arrow`})]}),(0,M.jsxs)(k,{to:`/playground`,className:`h-link`,children:[`Open the playground `,(0,M.jsx)(j,{size:15,className:`h-arrow`})]})]}),(0,M.jsxs)(`a`,{href:`https://instagram.com/codergallery`,target:`_blank`,rel:`noreferrer`,className:`enter work group mt-10 inline-flex items-center gap-3`,style:{"--i":4},children:[(0,M.jsx)(`span`,{className:`grid h-9 w-9 place-items-center rounded-full border border-[color:var(--h-line-2)]`,children:(0,M.jsx)(cn,{size:16})}),(0,M.jsxs)(`span`,{className:`text-[15px]`,children:[(0,M.jsx)(`span`,{className:`work-title font-medium`,children:`138K developers`}),` `,(0,M.jsx)(`span`,{className:`muted`,children:`follow @codergallery`})]})]}),(0,M.jsxs)(`p`,{className:`enter meta mt-6 flex flex-wrap items-center gap-x-3 gap-y-2`,style:{"--i":5},children:[(0,M.jsx)(`span`,{children:`Works with`}),(0,M.jsx)(`span`,{className:`chip-h`,children:`Cursor`}),(0,M.jsx)(`span`,{className:`chip-h`,children:`Claude`}),(0,M.jsx)(`span`,{className:`chip-h`,children:`Lovable`}),(0,M.jsx)(`span`,{className:`chip-h`,children:`shadcn CLI`})]})]}),(0,M.jsx)(`div`,{className:`enter`,style:{"--i":2},children:(0,M.jsx)(Ps,{})})]})]}),(0,M.jsx)(`section`,{className:`container`,children:(0,M.jsx)(Fs,{children:(0,M.jsx)(`dl`,{className:`rule-2 grid grid-cols-2 md:grid-cols-4`,children:[[String(B.length),`Components`],[String(r),`Free lessons`],[`4`,`Code versions each`],[`$0`,`Price, forever`]].map(([e,t],n)=>(0,M.jsxs)(`div`,{className:`py-7 ${n?`md:border-l md:border-[color:var(--h-line)] md:pl-7`:``} ${n%2?`border-l border-[color:var(--h-line)] pl-6 md:pl-7`:``}`,children:[(0,M.jsx)(`dt`,{className:`meta`,children:t}),(0,M.jsx)(`dd`,{className:`serif mt-2 text-5xl leading-none`,children:e})]},t))})})}),(0,M.jsxs)(`section`,{className:`container py-24`,children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-6`,children:[(0,M.jsxs)(Fs,{children:[(0,M.jsx)(`span`,{className:`meta`,children:`The collection`}),(0,M.jsxs)(`h2`,{className:`h-title mt-4 max-w-xl`,children:[`Small pieces, `,(0,M.jsx)(`em`,{children:`made with care.`})]})]}),(0,M.jsx)(Fs,{i:1,children:(0,M.jsxs)(k,{to:`/components`,className:`h-link`,children:[`See all `,B.length,` `,(0,M.jsx)(j,{size:15,className:`h-arrow`})]})})]}),(0,M.jsx)(Fs,{i:1,children:(0,M.jsx)(`div`,{className:`-mx-1 mt-10 flex gap-2 overflow-x-auto px-1 pb-1`,role:`tablist`,"aria-label":`Filter by category`,children:gc.map(n=>(0,M.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":e===n,onClick:()=>t(n),className:`tab-h inline-flex shrink-0 items-center gap-2`,children:[_c[n]??n,(0,M.jsx)(`span`,{className:`font-mono text-[11px] opacity-60`,children:a(n)})]},n))})}),(0,M.jsx)(`div`,{className:`mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3`,role:`tabpanel`,children:i.map((t,r)=>(0,M.jsx)(`div`,{className:`enter`,style:{"--i":r%3},children:(0,M.jsx)(As,{item:t,n:n(t.slug)})},`${e}-${t.slug}`))})]}),(0,M.jsxs)(`section`,{className:`container pb-24`,children:[(0,M.jsx)(Fs,{children:(0,M.jsxs)(`div`,{className:`rule-2 flex flex-wrap items-end justify-between gap-6 pt-12`,children:[(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`span`,{className:`meta`,children:`How it works`}),(0,M.jsxs)(`h2`,{className:`h-title mt-4`,children:[`From gallery `,(0,M.jsx)(`em`,{children:`to your app.`})]})]}),(0,M.jsx)(`p`,{className:`muted max-w-sm`,children:`No package to add and nothing to configure. Pick JavaScript or TypeScript, plain CSS or Tailwind; the code is yours to keep.`})]})}),(0,M.jsxs)(`div`,{className:`mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3`,children:[(0,M.jsx)(Fs,{children:(0,M.jsxs)(k,{to:`/components/${o.slug}`,className:`panel-h work group flex h-full flex-col p-7`,children:[(0,M.jsxs)(`span`,{className:`flex items-center justify-between`,children:[(0,M.jsx)(`span`,{className:`serif-num text-3xl`,children:`01`}),(0,M.jsx)(In,{size:18,className:`muted`})]}),(0,M.jsx)(`h3`,{className:`work-title mt-6 text-xl font-medium tracking-tight`,children:`Tweak it live`}),(0,M.jsx)(`p`,{className:`muted mt-2 text-[15px] leading-relaxed`,children:`Colours, speed and text have controls. The code updates as you change them.`}),(0,M.jsxs)(`span`,{className:`h-link mt-auto self-start pt-7`,children:[`Try it on `,o.name,` `,(0,M.jsx)(j,{size:15,className:`h-arrow`})]})]})}),(0,M.jsx)(Fs,{i:1,children:(0,M.jsxs)(`div`,{className:`panel-h flex h-full flex-col p-7`,children:[(0,M.jsxs)(`span`,{className:`flex items-center justify-between`,children:[(0,M.jsx)(`span`,{className:`serif-num text-3xl`,children:`02`}),(0,M.jsx)(Bn,{size:18,className:`muted`})]}),(0,M.jsx)(`h3`,{className:`mt-6 text-xl font-medium tracking-tight`,children:`Install in one line`}),(0,M.jsx)(`p`,{className:`muted mt-2 text-[15px] leading-relaxed`,children:`The shadcn CLI drops the files straight into your project.`}),(0,M.jsxs)(`div`,{className:`code-h mt-auto flex items-center justify-between gap-3 px-4 py-3`,children:[(0,M.jsxs)(`code`,{className:`truncate`,children:[(0,M.jsx)(`span`,{className:`c`,children:`$`}),` `,Ss(o.slug)]}),(0,M.jsx)(js,{text:Ss(o.slug),className:`copy-h`})]})]})}),(0,M.jsx)(Fs,{i:2,children:(0,M.jsxs)(`div`,{className:`panel-h flex h-full flex-col p-7`,children:[(0,M.jsxs)(`span`,{className:`flex items-center justify-between`,children:[(0,M.jsx)(`span`,{className:`serif-num text-3xl`,children:`03`}),(0,M.jsx)(fn,{size:18,className:`muted`})]}),(0,M.jsx)(`h3`,{className:`mt-6 text-xl font-medium tracking-tight`,children:`Or hand it to your AI`}),(0,M.jsx)(`p`,{className:`muted mt-2 text-[15px] leading-relaxed`,children:`Copy a ready-made prompt with the full source. Paste it into Cursor, Claude or Lovable.`}),(0,M.jsx)(`div`,{className:`mt-auto pt-7`,children:(0,M.jsx)(js,{text:Cs(o),label:`Copy the ${o.name} prompt`,icon:(0,M.jsx)(fn,{size:15}),className:`h-btn !min-h-[42px] !text-[14px]`})})]})})]})]}),(0,M.jsx)(`section`,{className:`container pb-24`,children:(0,M.jsxs)(`div`,{className:`grid grid-cols-1 gap-6 lg:grid-cols-2`,children:[(0,M.jsx)(Fs,{children:(0,M.jsxs)(`div`,{className:`panel-h flex h-full flex-col p-8 sm:p-10`,children:[(0,M.jsx)(`span`,{className:`meta`,children:`The reading room`}),(0,M.jsxs)(`h2`,{className:`mt-4 text-3xl font-medium tracking-tight sm:text-4xl`,children:[`Learn the `,(0,M.jsx)(`span`,{className:`serif italic`,style:{color:`var(--h-accent)`},children:`fundamentals.`})]}),(0,M.jsx)(`p`,{className:`muted mt-3 max-w-md`,children:`Short lessons with code you can run. No account, no sign-up.`}),(0,M.jsx)(`ul`,{className:`mt-8 flex-1`,children:Ys.map(e=>(0,M.jsx)(`li`,{className:`rule`,children:(0,M.jsxs)(k,{to:`/learn/${e.slug}`,className:`work group flex items-center justify-between py-4`,children:[(0,M.jsx)(`span`,{className:`work-title font-medium`,children:e.title}),(0,M.jsxs)(`span`,{className:`flex items-center gap-4`,children:[(0,M.jsxs)(`span`,{className:`meta`,children:[Zs(e),` lessons`]}),(0,M.jsx)(j,{size:15,className:`h-arrow muted`})]})]})},e.slug))})]})}),(0,M.jsx)(Fs,{i:1,children:(0,M.jsxs)(k,{to:`/playground`,className:`panel-h work group flex h-full flex-col p-8 sm:p-10`,children:[(0,M.jsx)(`span`,{className:`meta`,children:`The studio`}),(0,M.jsxs)(`h2`,{className:`mt-4 text-3xl font-medium tracking-tight sm:text-4xl`,children:[`Try it in the `,(0,M.jsx)(`span`,{className:`serif italic`,style:{color:`var(--h-accent)`},children:`browser.`})]}),(0,M.jsx)(`p`,{className:`muted mt-3 max-w-md`,children:`Write JavaScript, React or TypeScript and see the result instantly.`}),(0,M.jsxs)(`pre`,{className:`code-h mt-8 flex-1 overflow-hidden p-5`,"aria-hidden":`true`,children:[(0,M.jsx)(`span`,{className:`c`,children:`// counter.jsx`}),`
`,(0,M.jsx)(`span`,{className:`k`,children:`function`}),` `,(0,M.jsx)(`span`,{className:`t`,children:`Counter`}),`() `,`{`,`
  `,(0,M.jsx)(`span`,{className:`k`,children:`const`}),` [n, setN] = useState(`,(0,M.jsx)(`span`,{className:`t`,children:`0`}),`);`,`
  `,(0,M.jsx)(`span`,{className:`k`,children:`return`}),` `,`<`,`button onClick=`,`{`,`() => setN(n + `,(0,M.jsx)(`span`,{className:`t`,children:`1`}),`)`,`}`,`>`,`
    `,`clicked `,`{`,`n`,`}`,` times`,`
  `,`</`,`button`,`>`,`;`,`
}`]}),(0,M.jsxs)(`span`,{className:`h-link mt-7 self-start`,children:[`Open the playground `,(0,M.jsx)(j,{size:15,className:`h-arrow`})]})]})})]})}),(0,M.jsx)(Is,{}),(0,M.jsx)(Rs,{})]})}function bc({eyebrow:e,aside:t,title:n,lede:r,children:i}){return(0,M.jsxs)(`header`,{children:[(0,M.jsx)(Fs,{children:(0,M.jsxs)(`div`,{className:`rule flex items-center justify-between gap-4 pt-4`,children:[(0,M.jsx)(`span`,{className:`meta`,children:e}),t&&(0,M.jsx)(`span`,{className:`meta hidden sm:inline`,children:t})]})}),(0,M.jsx)(Fs,{i:1,children:(0,M.jsx)(`h1`,{className:`h-page mt-12 max-w-4xl`,children:n})}),r&&(0,M.jsx)(Fs,{i:2,children:(0,M.jsx)(`p`,{className:`muted mt-6 max-w-[38rem] text-[1.0625rem] leading-relaxed`,children:r})}),i]})}function xc(){let[e,t]=Bt(),n=e.get(`category`)??`All`,r=e.get(`q`)??``;Bs(`${B.length} free animated React components | CoderGallery`,`Copy-paste animated React components: backgrounds, text animations, cards and cursor effects. Zero dependencies, live controls, one-command install.`,`/components`);let i=(0,_.useMemo)(()=>B.filter(e=>(n===`All`||e.category===n)&&(!r||`${e.name} ${e.tagline} ${e.category}`.toLowerCase().includes(r.toLowerCase()))),[n,r]),a=(n,r)=>{let i=new URLSearchParams(e);!r||r===`All`?i.delete(n):i.set(n,r),t(i,{replace:!0})};return(0,M.jsxs)(`div`,{className:`container pb-16 pt-32 sm:pt-40`,children:[(0,M.jsx)(bc,{eyebrow:`The collection`,aside:`${B.length} works · ${hs.length} rooms`,title:(0,M.jsxs)(M.Fragment,{children:[`Copy. Paste. `,(0,M.jsx)(`em`,{children:`Move.`})]}),lede:`${B.length} animated React components with zero dependencies. Open one to tweak it live, then copy the code, run the install command, or copy a prompt for your AI editor.`}),(0,M.jsxs)(`div`,{className:`rule-2 mt-14 flex flex-col gap-4 pt-6 lg:flex-row lg:items-center lg:justify-between`,children:[(0,M.jsx)(`div`,{className:`flex flex-wrap gap-2`,role:`tablist`,"aria-label":`Categories`,children:[`All`,...hs].map(e=>(0,M.jsxs)(`button`,{role:`tab`,"aria-selected":n===e,onClick:()=>a(`category`,e),className:`tab-h`,children:[e,(0,M.jsx)(`span`,{className:`ml-1.5 opacity-60`,children:e===`All`?B.length:B.filter(t=>t.category===e).length})]},e))}),(0,M.jsxs)(`label`,{className:`relative block lg:w-72`,children:[(0,M.jsx)(Pn,{size:16,className:`muted pointer-events-none absolute left-4 top-1/2 -translate-y-1/2`}),(0,M.jsx)(`input`,{value:r,onChange:e=>a(`q`,e.target.value),placeholder:`Search components`,"aria-label":`Search components`,className:`field-h py-2.5 pl-10 pr-4 text-sm`})]})]}),(0,M.jsx)(`div`,{className:`mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3`,children:i.map(e=>(0,M.jsx)(As,{item:e,n:B.indexOf(e)+1},e.slug))}),!i.length&&(0,M.jsxs)(`p`,{className:`muted mt-16 text-center`,children:[`No components match “`,r,`”.`]})]})}var Sc=`cg-favorites`,Cc=`cg-favorites`;function wc(){try{let e=JSON.parse(localStorage.getItem(Sc)||`[]`);return Array.isArray(e)?e.filter(e=>typeof e==`string`):[]}catch{return[]}}function Tc(){let[e,t]=(0,_.useState)([]);return(0,_.useEffect)(()=>{t(wc());let e=()=>t(wc());return window.addEventListener(Cc,e),window.addEventListener(`storage`,e),()=>{window.removeEventListener(Cc,e),window.removeEventListener(`storage`,e)}},[]),{favs:e,isFav:t=>e.includes(t),toggle:e=>{let n=wc().includes(e)?wc().filter(t=>t!==e):[...wc(),e];try{localStorage.setItem(Sc,JSON.stringify(n))}catch{}t(n),window.dispatchEvent(new Event(Cc))}}}function Ec({current:e,onNavigate:t,autoFocus:n=!1}){let[r,i]=(0,_.useState)(``),a=(0,_.useRef)(null),{favs:o}=Tc();(0,_.useEffect)(()=>{n&&a.current?.focus();let e=e=>{let t=e.target;e.key===`/`&&!/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)&&!t.isContentEditable&&(e.preventDefault(),a.current?.focus())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[n]);let s=(0,_.useMemo)(()=>{let e=r.trim().toLowerCase();return t=>{if(!e)return!0;let n=B.find(e=>e.slug===t);return`${n.name} ${n.tagline} ${n.category}`.toLowerCase().includes(e)}},[r]),c=[...o.length?[{title:`Favourites`,items:o.filter(e=>B.some(t=>t.slug===e))}]:[],...hs.map(e=>({title:e,items:B.filter(t=>t.category===e).map(e=>e.slug)}))].map(e=>({...e,items:e.items.filter(s)})).filter(e=>e.items.length);return(0,M.jsxs)(`nav`,{"aria-label":`All components`,className:`text-[14px]`,children:[(0,M.jsxs)(`label`,{className:`relative block`,children:[(0,M.jsx)(Pn,{size:15,className:`muted pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2`}),(0,M.jsx)(`input`,{ref:a,value:r,onChange:e=>i(e.target.value),onKeyDown:e=>e.key===`Escape`&&(i(``),e.currentTarget.blur()),placeholder:`Search`,"aria-label":`Search components`,className:`field-h py-2 pl-9 pr-9 text-[13.5px]`}),r?(0,M.jsx)(`button`,{type:`button`,onClick:()=>i(``),"aria-label":`Clear search`,className:`muted absolute right-3 top-1/2 -translate-y-1/2 hover:text-[color:var(--h-ink)]`,children:(0,M.jsx)(Hn,{size:14})}):(0,M.jsx)(`kbd`,{className:`kbd-h pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 lg:inline-grid`,"aria-hidden":`true`,children:`/`})]}),(0,M.jsxs)(`div`,{className:`mt-6 space-y-6`,children:[c.map(n=>(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(`div`,{className:`meta mb-2 flex items-center gap-1.5`,children:[n.title===`Favourites`&&(0,M.jsx)(wn,{size:11,className:`fill-current`}),n.title]}),(0,M.jsx)(`ul`,{children:n.items.map(r=>{let i=B.find(e=>e.slug===r),a=r===e;return(0,M.jsx)(`li`,{children:(0,M.jsx)(k,{to:`/components/${r}`,onClick:t,"aria-current":a?`page`:void 0,className:`side-link flex items-center justify-between gap-2 py-1.5 pl-3 ${a?`is-on`:``}`,children:(0,M.jsx)(`span`,{className:`truncate`,children:i.name})})},`${n.title}-${r}`)})})]},n.title)),!c.length&&(0,M.jsxs)(`p`,{className:`muted text-[13px]`,children:[`Nothing matches “`,r,`”.`]})]})]})}function Dc({value:e,onChange:t,className:n=``}){let r=(e,t,n)=>(0,M.jsx)(`button`,{type:`button`,onClick:n,"aria-pressed":t,className:`seg-h ${t?`is-on`:``}`,children:e},e);return(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 ${n}`,children:[(0,M.jsxs)(`div`,{className:`seg-group-h`,role:`group`,"aria-label":`Language`,children:[r(`JS`,e.lang===`js`,()=>t({...e,lang:`js`})),r(`TS`,e.lang===`ts`,()=>t({...e,lang:`ts`}))]}),(0,M.jsxs)(`div`,{className:`seg-group-h`,role:`group`,"aria-label":`Styling`,children:[r(`CSS`,e.styling===`css`,()=>t({...e,styling:`css`})),r(`Tailwind`,e.styling===`tw`,()=>t({...e,styling:`tw`}))]})]})}var Oc=`cg-flavor`,kc=`cg-flavor`;function Ac(){try{let e=JSON.parse(localStorage.getItem(Oc)||`null`);if(e&&(e.lang===`js`||e.lang===`ts`)&&(e.styling===`css`||e.styling===`tw`))return e}catch{}return vs}function jc(){let[e,t]=(0,_.useState)(vs);return(0,_.useEffect)(()=>{t(Ac());let e=()=>t(Ac());return window.addEventListener(kc,e),()=>window.removeEventListener(kc,e)},[]),[e,e=>{try{localStorage.setItem(Oc,JSON.stringify(e))}catch{}t(e),window.dispatchEvent(new Event(kc))}]}var Mc=[`#B3C7A6`,`#D98E6E`,`#E3C98A`,`#ECE8DF`,`#7C9CB8`,`#9B8FD1`,`#E07A9B`,`#5FB3A1`,`#FF8A3D`,`#FF3D8B`,`#7C5CFF`,`#FFFFFF`],Nc=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Pc(e){let t=e.trim(),n=t.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);if(n){let e=n[1].length===3?n[1].replace(/./g,`$&$&`):n[1],t=parseInt(e,16);return[t>>16&255,t>>8&255,t&255]}return(n=t.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i))?[Number(n[1]),Number(n[2]),Number(n[3])]:null}var Fc=(e,t,n)=>`#`+[e,t,n].map(e=>Math.round(e).toString(16).padStart(2,`0`)).join(``).toUpperCase();function V(e,t,n){e/=255,t/=255,n/=255;let r=Math.max(e,t,n),i=r-Math.min(e,t,n),a=0;return i&&(a=r===e?(t-n)/i%6:r===t?(n-e)/i+2:(e-t)/i+4,a*=60,a<0&&(a+=360)),{h:a,s:r?i/r:0,v:r}}function Ic({h:e,s:t,v:n}){let r=n*t,i=r*(1-Math.abs(e/60%2-1)),a=n-r,[o,s,c]=e<60?[r,i,0]:e<120?[i,r,0]:e<180?[0,r,i]:e<240?[0,i,r]:e<300?[i,0,r]:[r,0,i];return[(o+a)*255,(s+a)*255,(c+a)*255]}function Lc(e,t){let n=e.match(/^rgba\([^)]*,\s*([\d.]+)\s*\)$/i);if(!n)return t;let[r,i,a]=Pc(t);return`rgba(${r}, ${i}, ${a}, ${n[1]})`}function Rc({value:e,onChange:t,label:n}){let[r,i]=(0,_.useState)(!1),a=Pc(e)??[255,255,255],[o,s]=(0,_.useState)(()=>V(...a)),[c,l]=(0,_.useState)(Fc(...a)),u=(0,_.useRef)(null);(0,_.useEffect)(()=>{let t=Pc(e);if(!t)return;let n=Fc(...t);l(n),s(e=>Fc(...Ic(e))===n?e:V(...t))},[e]),(0,_.useEffect)(()=>{if(!r)return;let e=e=>{u.current&&!u.current.contains(e.target)&&i(!1)},t=e=>e.key===`Escape`&&i(!1);return document.addEventListener(`pointerdown`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`pointerdown`,e),document.removeEventListener(`keydown`,t)}},[r]);let d=n=>{s(n);let r=Fc(...Ic(n));l(r),t(Lc(e,r))},f=(e,t)=>{let n=e.currentTarget;n.setPointerCapture(e.pointerId);let r=e=>{let r=n.getBoundingClientRect();t(Nc((e.clientX-r.left)/r.width),Nc((e.clientY-r.top)/r.height))};r(e);let i=()=>{n.removeEventListener(`pointermove`,r),n.removeEventListener(`pointerup`,i)};n.addEventListener(`pointermove`,r),n.addEventListener(`pointerup`,i)},p=Fc(...Ic(o)),m=Fc(...Ic({h:o.h,s:1,v:1}));return(0,M.jsxs)(`div`,{ref:u,className:`relative`,children:[(0,M.jsxs)(`button`,{type:`button`,onClick:()=>i(e=>!e),"aria-expanded":r,"aria-label":`${n}: ${p}. Change colour`,className:`flex items-center gap-2 rounded-full border border-[color:var(--h-line-2)] py-1 pl-1 pr-3 transition hover:border-[color:var(--h-ink)]`,children:[(0,M.jsx)(`span`,{className:`h-6 w-6 rounded-full border border-black/10`,style:{background:e}}),(0,M.jsx)(`span`,{className:`font-mono text-xs text-fg-2`,children:p})]}),r&&(0,M.jsxs)(`div`,{className:`cp-pop absolute right-0 top-[calc(100%+8px)] z-30 w-[248px] p-3`,role:`dialog`,"aria-label":`${n} colour`,children:[(0,M.jsx)(`div`,{className:`relative h-36 cursor-crosshair touch-none rounded-[4px]`,style:{background:`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${m})`},onPointerDown:e=>f(e,(e,t)=>d({...o,s:e,v:1-t})),children:(0,M.jsx)(`span`,{className:`pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,.35)]`,style:{left:`${o.s*100}%`,top:`${(1-o.v)*100}%`,background:p}})}),(0,M.jsx)(`div`,{className:`relative mt-3 h-3 cursor-pointer touch-none rounded-full`,style:{background:`linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)`},onPointerDown:e=>f(e,e=>d({...o,h:Math.min(359.9,e*360)})),role:`slider`,"aria-label":`Hue`,"aria-valuemin":0,"aria-valuemax":360,"aria-valuenow":Math.round(o.h),tabIndex:0,onKeyDown:e=>{(e.key===`ArrowRight`||e.key===`ArrowLeft`)&&(e.preventDefault(),d({...o,h:(o.h+(e.key===`ArrowRight`?5:-5)+360)%360}))},children:(0,M.jsx)(`span`,{className:`pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,.35)]`,style:{left:`${o.h/360*100}%`,background:m}})}),(0,M.jsx)(`div`,{className:`mt-3 grid grid-cols-6 gap-1.5`,children:Mc.map(e=>(0,M.jsx)(`button`,{type:`button`,"aria-label":e,onClick:()=>{let t=Pc(e);d(V(...t))},className:`h-7 rounded-[4px] border transition hover:scale-105 ${p===e?`border-[color:var(--h-ink)]`:`border-black/10`}`,style:{background:e}},e))}),(0,M.jsxs)(`label`,{className:`mt-3 flex items-center gap-2`,children:[(0,M.jsx)(`span`,{className:`meta`,children:`Hex`}),(0,M.jsx)(`input`,{value:c,spellCheck:!1,onChange:n=>{l(n.target.value);let r=Pc(n.target.value);r&&/^#?[0-9a-f]{6}$/i.test(n.target.value.trim())&&(s(V(...r)),t(Lc(e,Fc(...r))))},onBlur:()=>l(p),className:`field-h !rounded-md px-2.5 py-1.5 font-mono text-[13px] uppercase`})]})]})]})}function zc(){return Bs(`Page not found | CoderGallery`,`This page does not exist.`,`/404`,!0),(0,M.jsxs)(`div`,{className:`container flex min-h-[72vh] flex-col justify-center pb-10 pt-32`,children:[(0,M.jsxs)(`div`,{className:`rule flex items-center justify-between pt-4`,children:[(0,M.jsx)(`span`,{className:`meta`,children:`Error 404`}),(0,M.jsx)(`span`,{className:`meta hidden sm:inline`,children:`Room not found`})]}),(0,M.jsxs)(`h1`,{className:`h-page mt-12 max-w-3xl`,children:[`This piece moved, or `,(0,M.jsx)(`em`,{children:`never existed.`})]}),(0,M.jsx)(`p`,{className:`muted mt-6 max-w-md text-[1.0625rem]`,children:`Try the collection or the lessons instead.`}),(0,M.jsxs)(`div`,{className:`mt-9 flex flex-wrap items-center gap-x-7 gap-y-4`,children:[(0,M.jsxs)(k,{to:`/components`,className:`h-btn`,children:[`Browse the collection `,(0,M.jsx)(j,{size:16,className:`h-arrow`})]}),(0,M.jsxs)(k,{to:`/learn`,className:`h-link`,children:[`Go to Learn `,(0,M.jsx)(j,{size:15,className:`h-arrow`})]})]})]})}function Bc({c:e,value:t,onChange:n}){let r=(0,M.jsx)(`span`,{className:`text-[13px] text-fg-2`,children:e.label});switch(e.type){case`text`:return(0,M.jsxs)(`label`,{className:`block space-y-1.5`,children:[r,(0,M.jsx)(`input`,{value:String(t),onChange:e=>n(e.target.value),className:`field-h !rounded-md px-3 py-2 text-sm`})]});case`color`:return(0,M.jsxs)(`div`,{className:`flex items-center justify-between gap-3`,children:[r,(0,M.jsx)(Rc,{value:String(t),onChange:n,label:e.label})]});case`toggle`:return(0,M.jsxs)(`label`,{className:`flex cursor-pointer items-center justify-between gap-3`,children:[r,(0,M.jsx)(`button`,{role:`switch`,"aria-checked":!!t,onClick:()=>n(!t),className:`relative h-6 w-11 rounded-full transition ${t?`bg-[color:var(--h-accent)]`:`bg-overlay`}`,children:(0,M.jsx)(`span`,{className:`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${t?`left-[22px]`:`left-0.5`}`})})]});case`select`:return(0,M.jsxs)(`label`,{className:`block space-y-1.5`,children:[r,(0,M.jsx)(`div`,{className:`flex flex-wrap gap-1.5`,children:e.options.map(e=>(0,M.jsx)(`button`,{onClick:()=>n(e),"aria-pressed":t===e,className:`tab-h !px-3 !py-1 !text-[13px] ${t===e?`is-on`:``}`,children:e},e))})]});case`range`:return(0,M.jsxs)(`label`,{className:`block space-y-1.5`,children:[(0,M.jsxs)(`span`,{className:`flex justify-between`,children:[r,(0,M.jsx)(`span`,{className:`font-mono text-xs text-fg-3`,children:String(t)})]}),(0,M.jsx)(`input`,{type:`range`,min:e.min,max:e.max,step:e.step,value:Number(t),onChange:e=>n(Number(e.target.value)),className:`w-full accent-[color:var(--h-accent)]`})]})}}function Vc({code:e}){return(0,M.jsxs)(`div`,{className:`relative`,children:[(0,M.jsx)(`pre`,{className:`code-block hl max-h-[520px] overflow-auto rounded p-5`,children:(0,M.jsx)(`code`,{children:e})}),(0,M.jsx)(`div`,{className:`absolute right-3 top-3`,children:(0,M.jsx)(js,{text:e,className:`grid h-8 w-8 place-items-center rounded-md bg-white/10 text-white/80 transition hover:bg-white/20`})})]})}function Hc(){let{slug:e=``}=Ye(),t=gs(e),[n,r]=(0,_.useState)(t?Os(t):{}),[i,a]=(0,_.useState)(`preview`),[o,s]=(0,_.useState)(0),[c,l]=jc(),{isFav:u,toggle:d}=Tc(),[f,p]=(0,_.useState)(!1),m=qe();(0,_.useEffect)(()=>{r(t?Os(t):{}),a(`preview`),s(0),p(!1)},[t]),(0,_.useEffect)(()=>s(0),[c.lang,c.styling]),Bs(t?`${t.name}: free animated React component | CoderGallery`:`Component not found | CoderGallery`,t?`${t.tagline} Copy-paste React code, live controls and one-command install.`:``,`/components/${e}`);let h=B.findIndex(t=>t.slug===e),g=B[(h+1)%B.length],v=B[(h-1+B.length)%B.length],y=(0,_.useMemo)(()=>t?t.usage(n,t.defaults):``,[t,n]),b=t?xs(t,c):[];if((0,_.useEffect)(()=>{let e=e=>{let t=e.target;e.metaKey||e.ctrlKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable||t.getAttribute(`role`)===`slider`||(e.key===`ArrowRight`&&m(`/components/${g.slug}`),e.key===`ArrowLeft`&&m(`/components/${v.slug}`))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[m,g.slug,v.slug]),(0,_.useEffect)(()=>{if(!f)return;let e=e=>e.key===`Escape`&&p(!1);return window.addEventListener(`keydown`,e),document.body.style.overflow=`hidden`,()=>{window.removeEventListener(`keydown`,e),document.body.style.overflow=``}},[f]),!t)return(0,M.jsx)(zc,{});let x=u(t.slug);return(0,M.jsx)(`div`,{className:`container pb-16 pt-32 sm:pt-36`,children:(0,M.jsxs)(`div`,{className:`grid gap-12 lg:grid-cols-[208px_minmax(0,1fr)]`,children:[(0,M.jsx)(`aside`,{className:`hidden lg:block`,children:(0,M.jsx)(`div`,{className:`side-scroll sticky top-28 max-h-[calc(100vh-8.5rem)] overflow-y-auto pb-8 pr-2`,children:(0,M.jsx)(Ec,{current:t.slug})})}),f&&(0,M.jsxs)(`div`,{className:`fixed inset-0 z-[60] lg:hidden`,role:`dialog`,"aria-modal":`true`,"aria-label":`All components`,children:[(0,M.jsx)(`button`,{type:`button`,className:`absolute inset-0 bg-black/50`,"aria-label":`Close`,onClick:()=>p(!1)}),(0,M.jsxs)(`div`,{className:`sheet-h absolute inset-y-0 left-0 w-[86%] max-w-[340px] overflow-y-auto p-5 pt-6`,children:[(0,M.jsxs)(`div`,{className:`mb-5 flex items-center justify-between`,children:[(0,M.jsx)(`span`,{className:`meta`,children:`The collection`}),(0,M.jsx)(`button`,{type:`button`,onClick:()=>p(!1),className:`exh-btn`,"aria-label":`Close`,children:(0,M.jsx)(Hn,{size:15})})]}),(0,M.jsx)(Ec,{current:t.slug,onNavigate:()=>p(!1)})]})]}),(0,M.jsxs)(`div`,{className:`min-w-0`,children:[(0,M.jsx)(Fs,{children:(0,M.jsxs)(`div`,{className:`rule flex items-center justify-between gap-4 pt-4`,children:[(0,M.jsxs)(k,{to:`/components`,className:`h-link meta !text-[11.5px]`,children:[(0,M.jsx)(nn,{size:13,className:`h-arrow`}),` The collection`]}),(0,M.jsxs)(`span`,{className:`flex items-center gap-4`,children:[(0,M.jsxs)(`button`,{type:`button`,onClick:()=>p(!0),className:`h-link meta !text-[11.5px] lg:!hidden`,children:[(0,M.jsx)(En,{size:13}),` All `,B.length]}),(0,M.jsxs)(`span`,{className:`meta hidden sm:inline`,children:[`No. `,ks(h+1),` · `,t.category]})]})]})}),(0,M.jsxs)(`div`,{className:`mt-10 flex flex-wrap items-end justify-between gap-6`,children:[(0,M.jsxs)(Fs,{i:1,children:[(0,M.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,M.jsx)(`h1`,{className:`h-page`,children:t.name}),(0,M.jsx)(`button`,{type:`button`,onClick:()=>d(t.slug),"aria-pressed":x,"aria-label":x?`Remove from favourites`:`Add to favourites`,title:x?`Remove from favourites`:`Add to favourites`,className:`fav-h ${x?`is-on`:``}`,children:(0,M.jsx)(wn,{size:18,className:x?`fill-current`:``})})]}),(0,M.jsx)(`p`,{className:`muted mt-4 max-w-2xl text-[1.0625rem] leading-relaxed`,children:t.tagline})]}),(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,M.jsx)(Dc,{value:c,onChange:l,className:`mr-1`}),(0,M.jsx)(js,{text:Cs(t,c),label:`Copy prompt for AI`,icon:(0,M.jsx)(fn,{size:15})}),(0,M.jsx)(js,{text:Ss(t.slug,c),label:`Copy install command`,icon:(0,M.jsx)(Bn,{size:15})})]})]}),(0,M.jsx)(`div`,{className:`mt-10 flex gap-2 sm:inline-flex`,role:`tablist`,children:[[`preview`,`Preview`,Sn],[`code`,`Code`,vn]].map(([e,t,n])=>(0,M.jsxs)(`button`,{role:`tab`,"aria-selected":i===e,onClick:()=>a(e),className:`tab-h inline-flex flex-1 items-center justify-center gap-2 !px-5`,children:[(0,M.jsx)(n,{size:15}),` `,t]},e))}),i===`preview`?(0,M.jsxs)(`div`,{className:`mt-4 grid gap-4 lg:grid-cols-[1fr_300px]`,children:[(0,M.jsx)(`div`,{className:`frame`,children:(0,M.jsx)(`div`,{className:`frame-stage relative h-[460px] sm:h-[540px]`,children:(0,M.jsx)(`div`,{className:`absolute inset-0 ${t.fullBleed?``:`flex items-center justify-center p-6`}`,children:t.preview(n)})})}),(0,M.jsxs)(`aside`,{className:`panel space-y-5 p-5`,children:[(0,M.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,M.jsx)(`span`,{className:`meta`,children:`Customise`}),(0,M.jsxs)(`button`,{onClick:()=>r(Os(t)),className:`inline-flex items-center gap-1.5 text-xs text-fg-2 hover:text-foreground`,children:[(0,M.jsx)(Mn,{size:13}),` Reset`]})]}),t.controls.map(e=>(0,M.jsx)(Bc,{c:e,value:n[e.prop],onChange:t=>r(n=>({...n,[e.prop]:t}))},e.prop))]})]}):(0,M.jsxs)(`div`,{className:`mt-4 space-y-8`,children:[(0,M.jsxs)(`section`,{children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-4`,children:[(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(`h2`,{className:`text-2xl font-medium tracking-tight`,children:[(0,M.jsx)(`span`,{className:`serif-num mr-2`,children:`I.`}),`Install`]}),(0,M.jsxs)(`p`,{className:`mt-1 text-sm text-fg-2`,children:[`With the shadcn CLI in any React project`,c.styling===`tw`?` that uses Tailwind CSS (v3 or v4)`:``,`:`]})]}),(0,M.jsx)(Dc,{value:c,onChange:l})]}),(0,M.jsx)(`div`,{className:`mt-3`,children:(0,M.jsx)(Vc,{code:Ss(t.slug,c)})}),(0,M.jsxs)(`p`,{className:`mt-3 text-sm text-fg-2`,children:[`Or copy `,b.length>1?`the ${b.length} files`:`the file`,` below into your project. No other dependencies.`]})]}),(0,M.jsxs)(`section`,{children:[(0,M.jsxs)(`h2`,{className:`text-2xl font-medium tracking-tight`,children:[(0,M.jsx)(`span`,{className:`serif-num mr-2`,children:`II.`}),`Source`]}),(0,M.jsx)(`div`,{className:`mt-3 flex gap-2`,children:b.map((e,t)=>(0,M.jsx)(`button`,{onClick:()=>s(t),"aria-pressed":o===t,className:`tab-h !py-1.5 font-mono !text-[13px] ${o===t?`is-on`:``}`,children:e.name},e.name))}),(0,M.jsx)(`div`,{className:`mt-3`,children:(0,M.jsx)(Vc,{code:(b[o]??b[0]).code})})]})]}),(0,M.jsxs)(`section`,{className:`rule mt-14 pt-10`,children:[(0,M.jsx)(`h2`,{className:`text-2xl font-medium tracking-tight`,children:`Usage`}),(0,M.jsx)(`p`,{className:`mt-1 text-sm text-fg-2`,children:`Updates as you change the controls in Preview.`}),(0,M.jsx)(`div`,{className:`mt-3`,children:(0,M.jsx)(Vc,{code:y})})]}),(0,M.jsxs)(`section`,{className:`mt-14`,children:[(0,M.jsx)(`h2`,{className:`text-2xl font-medium tracking-tight`,children:`Props`}),(0,M.jsx)(`div`,{className:`panel-h mt-4 overflow-x-auto`,children:(0,M.jsxs)(`table`,{className:`w-full min-w-[620px] text-left text-sm`,children:[(0,M.jsx)(`thead`,{children:(0,M.jsx)(`tr`,{children:[`Prop`,`Type`,`Default`,`Description`].map(e=>(0,M.jsx)(`th`,{className:`meta px-4 py-3 font-normal`,children:e},e))})}),(0,M.jsx)(`tbody`,{children:t.props.map(([e,t,n,r])=>(0,M.jsxs)(`tr`,{className:`border-t border-line-subtle`,children:[(0,M.jsx)(`td`,{className:`px-4 py-3 font-mono text-[13px]`,style:{color:`var(--h-accent)`},children:e}),(0,M.jsx)(`td`,{className:`px-4 py-3 font-mono text-[13px] text-fg-2`,children:t}),(0,M.jsx)(`td`,{className:`px-4 py-3 font-mono text-[13px] text-fg-2`,children:n}),(0,M.jsx)(`td`,{className:`px-4 py-3 text-fg-2`,children:r})]},e))})]})})]}),(0,M.jsxs)(`div`,{className:`rule-2 mt-16 grid gap-8 pt-8 sm:grid-cols-2`,children:[(0,M.jsxs)(k,{to:`/components/${v.slug}`,className:`work group flex items-center gap-5`,children:[(0,M.jsx)(nn,{size:24,className:`muted shrink-0`}),(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(`div`,{className:`meta`,children:[`Previous · No. `,ks(B.indexOf(v)+1)]}),(0,M.jsx)(`div`,{className:`work-title mt-2 text-2xl font-medium tracking-tight sm:text-3xl`,children:v.name})]})]}),(0,M.jsxs)(k,{to:`/components/${g.slug}`,className:`work group flex items-center justify-end gap-5 text-right`,children:[(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(`div`,{className:`meta`,children:[`Next · No. `,ks(B.indexOf(g)+1)]}),(0,M.jsx)(`div`,{className:`work-title mt-2 text-2xl font-medium tracking-tight sm:text-3xl`,children:g.name})]}),(0,M.jsx)(j,{size:24,className:`h-arrow muted shrink-0`})]})]}),(0,M.jsxs)(`p`,{className:`meta mt-6 hidden text-center lg:block`,children:[`Tip: `,(0,M.jsx)(`kbd`,{className:`kbd-h inline-grid`,children:`←`}),` `,(0,M.jsx)(`kbd`,{className:`kbd-h inline-grid`,children:`→`}),` to move between works · `,(0,M.jsx)(`kbd`,{className:`kbd-h inline-grid`,children:`/`}),` to search`]})]})]})})}var Uc=Ys.reduce((e,t)=>e+Zs(t),0),Wc=[`I`,`II`,`III`,`IV`,`V`,`VI`];function Gc({course:e,n:t}){let n=dc(e.slug),r=Qs(e),i=r.length,a=Math.round(n.length/i*100),o=r.find(e=>!n.includes(e.slug))??r[0];return(0,M.jsxs)(`div`,{className:`panel-h work group relative flex h-full flex-col p-7 sm:p-8`,children:[(0,M.jsxs)(`div`,{className:`flex items-baseline justify-between gap-4`,children:[(0,M.jsxs)(`span`,{className:`serif-num text-3xl`,children:[Wc[t]??t+1,`.`]}),(0,M.jsxs)(`span`,{className:`meta`,children:[e.modules.length,` modules · `,i,` lessons`]})]}),(0,M.jsx)(`h2`,{className:`mt-6 text-3xl font-medium tracking-tight`,children:(0,M.jsx)(k,{to:`/learn/${e.slug}`,className:`work-title after:absolute after:inset-0`,children:e.title})}),(0,M.jsx)(`p`,{className:`meta mt-2`,children:e.tagline}),(0,M.jsx)(`p`,{className:`muted mt-4 flex-1 text-[15px] leading-relaxed`,children:e.description}),(0,M.jsxs)(`div`,{className:`mt-8`,children:[(0,M.jsx)(`div`,{className:`h-px overflow-hidden bg-[color:var(--h-line-2)]`,children:(0,M.jsx)(`div`,{className:`h-full bg-[color:var(--h-accent)] transition-[width]`,style:{width:`${a}%`}})}),(0,M.jsxs)(`div`,{className:`mt-3 flex items-center justify-between text-sm`,children:[(0,M.jsx)(`span`,{className:`meta`,children:n.length?`${n.length} of ${i} done`:`Not started`}),(0,M.jsxs)(k,{to:`/learn/${e.slug}/${o.slug}`,className:`h-link relative z-10`,children:[n.length?`Continue`:`Start`,` `,(0,M.jsx)(j,{size:14,className:`h-arrow`})]})]})]})]})}function Kc(){return Bs(`Learn JavaScript, React and TypeScript free | CoderGallery`,`${Uc} free, beginner-friendly lessons on JavaScript, React and TypeScript. Read, copy the code, run it in the playground. No account needed.`,`/learn`),(0,M.jsxs)(`div`,{className:`container pb-16 pt-32 sm:pt-40`,children:[(0,M.jsx)(bc,{eyebrow:`The reading room`,aside:`${Ys.length} courses · ${Uc} lessons`,title:(0,M.jsxs)(M.Fragment,{children:[`Read it. Run it. `,(0,M.jsx)(`em`,{children:`Get it.`})]}),lede:`${Uc} short lessons, from your first console.log to typed React apps. No account and no paywall. Your progress is saved on this device.`}),(0,M.jsx)(`dl`,{className:`rule-2 mt-14 grid grid-cols-1 sm:grid-cols-3`,children:[[`Plain English`,`Explanations without jargon`],[`Runnable code`,`Open any example in the playground`],[`Quick check`,`A short quiz after each lesson`]].map(([e,t],n)=>(0,M.jsxs)(`div`,{className:`py-6 ${n?`sm:border-l sm:border-[color:var(--h-line)] sm:pl-7`:``}`,children:[(0,M.jsx)(`dt`,{className:`meta`,children:e}),(0,M.jsx)(`dd`,{className:`muted mt-2 text-[15px]`,children:t})]},e))}),(0,M.jsx)(`div`,{className:`mt-10 grid gap-6 md:grid-cols-3`,children:Ys.map((e,t)=>(0,M.jsx)(Fs,{i:t,className:`h-full`,children:(0,M.jsx)(Gc,{course:e,n:t})},e.slug))}),(0,M.jsx)(`p`,{className:`meta mt-10`,children:`Suggested order: JavaScript, then React, then TypeScript.`})]})}function qc(){let{course:e}=Ye(),t=Xs(e),n=dc(e??``);if(Bs(t?`Learn ${t.title}: ${Zs(t)} free lessons | CoderGallery`:`Not found | CoderGallery`,t?`${t.description} ${Zs(t)} free lessons with runnable code. No sign-up.`:``,`/learn/${e}`),!t)return(0,M.jsx)(zc,{});let r=Qs(t),i=r.find(e=>!n.includes(e.slug))??r[0],a=t.modules.map((e,n)=>t.modules.slice(0,n).reduce((e,t)=>e+t.lessons.length,0));return(0,M.jsxs)(`div`,{className:`container max-w-4xl pb-16 pt-32 sm:pt-40`,children:[(0,M.jsx)(bc,{eyebrow:(0,M.jsxs)(k,{to:`/learn`,className:`h-link !text-[11.5px]`,children:[(0,M.jsx)(nn,{size:13,className:`h-arrow`}),` The reading room`]}),aside:t.tagline,title:t.title,lede:t.description,children:(0,M.jsx)(Fs,{i:3,children:(0,M.jsxs)(`div`,{className:`mt-9 flex flex-wrap items-center gap-x-7 gap-y-4`,children:[(0,M.jsxs)(k,{to:`/learn/${t.slug}/${i.slug}`,className:`h-btn`,children:[n.length?`Continue`:`Start the course`,` `,(0,M.jsx)(j,{size:16,className:`h-arrow`})]}),(0,M.jsxs)(`span`,{className:`meta`,children:[t.modules.length,` modules · `,r.length,` lessons · `,n.length,` done`]})]})})}),(0,M.jsx)(`ol`,{className:`mt-16`,children:t.modules.map((e,r)=>(0,M.jsxs)(`li`,{className:`rule-2 grid gap-4 pb-10 pt-8 sm:grid-cols-[9rem_1fr] sm:gap-8`,children:[(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(`span`,{className:`meta`,children:[`Module `,String(r+1).padStart(2,`0`)]}),(0,M.jsx)(`h2`,{className:`mt-2 text-xl font-medium tracking-tight`,children:e.title})]}),(0,M.jsx)(`ul`,{children:e.lessons.map((e,i)=>{let o=a[r]+i+1,s=n.includes(e.slug);return(0,M.jsx)(`li`,{className:i?`rule`:``,children:(0,M.jsxs)(k,{to:`/learn/${t.slug}/${e.slug}`,className:`work group flex items-center gap-4 py-3.5 text-[15px]`,children:[(0,M.jsx)(`span`,{className:`meta w-6 shrink-0 ${s?`!text-[color:var(--h-accent)]`:``}`,children:s?(0,M.jsx)(gn,{size:14}):String(o).padStart(2,`0`)}),(0,M.jsx)(`span`,{className:`work-title flex-1`,children:e.title}),(0,M.jsx)(j,{size:15,className:`h-arrow muted opacity-0 transition group-hover:opacity-100`})]})},e.slug)})})]},e.id))})]})}function Jc(){Bs(`CoderGallery links: free components, lessons and posts`,`Everything from @codergallery in one place: free animated React components, JavaScript, React and TypeScript lessons, the playground and the latest blog posts.`,`/links`);let[e,t]=(0,_.useState)([]);(0,_.useEffect)(()=>{fetch(`/blog/wp-json/wp/v2/posts?per_page=3&_fields=id,link,title`).then(e=>e.ok?e.json():[]).then(e=>Array.isArray(e)&&t(e)).catch(()=>{})},[]);let n=e=>Object.assign(document.createElement(`textarea`),{innerHTML:e}).value,r=`rule py-5`;return(0,M.jsxs)(`div`,{className:`container max-w-lg pb-16 pt-28 sm:pt-36`,children:[(0,M.jsxs)(`div`,{className:`rule flex items-center justify-between pt-4`,children:[(0,M.jsx)(`span`,{className:`meta`,children:`@codergallery`}),(0,M.jsx)(`span`,{className:`meta`,children:`Since 2016`})]}),(0,M.jsxs)(`h1`,{className:`h-page mt-10 !text-5xl`,children:[`Learn it. `,(0,M.jsx)(`em`,{children:`Ship it.`})]}),(0,M.jsx)(`p`,{className:`muted mt-4`,children:`Everything from the page in one place. Built by Saifullah Khan.`}),(0,M.jsxs)(`ul`,{className:`mt-10 [&>li:last-child]:border-b [&>li:last-child]:border-[color:var(--h-line)]`,children:[(0,M.jsx)(`li`,{className:r,children:(0,M.jsxs)(k,{to:`/components`,className:`work group flex w-full items-center gap-5`,children:[(0,M.jsx)(`span`,{className:`grid h-11 w-11 shrink-0 place-items-center rounded-md border border-[color:var(--h-line-2)]`,children:(0,M.jsx)(mn,{size:19})}),(0,M.jsxs)(`span`,{className:`flex-1`,children:[(0,M.jsx)(`span`,{className:`work-title block font-medium`,children:`Free React components`}),(0,M.jsxs)(`span`,{className:`muted text-sm`,children:[B.length,` animated, copy-paste, zero dependencies`]})]}),(0,M.jsx)(j,{size:17,className:`h-arrow muted`})]})}),Ys.map(e=>(0,M.jsx)(`li`,{className:r,children:(0,M.jsxs)(k,{to:`/learn/${e.slug}`,className:`work group flex w-full items-center gap-5`,children:[(0,M.jsx)(`span`,{className:`meta grid h-11 w-11 shrink-0 place-items-center rounded-md border border-[color:var(--h-line-2)] !text-[11px] !text-[color:var(--h-ink)]`,children:e.lang.toUpperCase()}),(0,M.jsxs)(`span`,{className:`flex-1`,children:[(0,M.jsxs)(`span`,{className:`work-title block font-medium`,children:[e.title,` course`]}),(0,M.jsxs)(`span`,{className:`muted text-sm`,children:[Zs(e),` free lessons · no sign-up`]})]}),(0,M.jsx)(j,{size:17,className:`h-arrow muted`})]})},e.slug)),(0,M.jsx)(`li`,{className:r,children:(0,M.jsxs)(k,{to:`/playground`,className:`work group flex w-full items-center gap-5`,children:[(0,M.jsx)(`span`,{className:`grid h-11 w-11 shrink-0 place-items-center rounded-md border border-[color:var(--h-line-2)]`,children:(0,M.jsx)(Bn,{size:19})}),(0,M.jsxs)(`span`,{className:`flex-1`,children:[(0,M.jsx)(`span`,{className:`work-title block font-medium`,children:`Playground`}),(0,M.jsx)(`span`,{className:`muted text-sm`,children:`Run JS, React and TypeScript in your browser`})]}),(0,M.jsx)(j,{size:17,className:`h-arrow muted`})]})})]}),e.length>0&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(`div`,{className:`meta mt-12 flex items-center gap-2`,children:[(0,M.jsx)(un,{size:13}),` From the journal`]}),(0,M.jsx)(`ul`,{className:`mt-3`,children:e.map(e=>(0,M.jsx)(`li`,{className:`rule`,children:(0,M.jsxs)(`a`,{href:e.link,className:`work group flex items-center justify-between gap-3 py-4 text-[15px]`,children:[(0,M.jsx)(`span`,{className:`work-title`,children:n(e.title.rendered)}),(0,M.jsx)(j,{size:16,className:`h-arrow muted shrink-0`})]})},e.id))}),(0,M.jsxs)(`a`,{href:`/blog/`,className:`h-link mt-3 text-sm`,children:[`All posts `,(0,M.jsx)(j,{size:14,className:`h-arrow`})]})]}),(0,M.jsxs)(`a`,{href:sr,target:`_blank`,rel:`noreferrer`,className:`h-btn mt-12 w-full justify-center`,children:[`Follow @codergallery on Instagram `,(0,M.jsx)(on,{size:16,className:`h-arrow`})]})]})}var Yc=(0,_.lazy)(()=>Js(()=>import(`./LearnLesson-BnCZd7H_.js`),__vite__mapDeps([0,1,2]))),Xc=(0,_.lazy)(()=>Js(()=>import(`./Playground-CfgEhHrZ.js`),__vite__mapDeps([3,1])));function Zc(){let{hash:e}=Ge(),t=qe();return(0,_.useEffect)(()=>{let n=e.match(/^#\/components(?:\/([a-z0-9-]+))?/);n?t(n[1]?`/components/${n[1]}`:`/components`,{replace:!0}):(e===`#/`||e===`#/pro`)&&t(`/components`,{replace:!0})},[e,t]),null}function Qc(){let{pathname:e}=Ge();return(0,_.useEffect)(()=>{window.scrollTo(0,0)},[e]),null}function $c(){return(0,M.jsxs)(`div`,{className:`cg-home min-h-screen`,children:[(0,M.jsx)(Qc,{}),(0,M.jsx)(Zc,{}),(0,M.jsx)(`div`,{className:`site-grain`,"aria-hidden":`true`}),(0,M.jsx)(lr,{}),(0,M.jsx)(`main`,{children:(0,M.jsxs)(vt,{children:[(0,M.jsx)(gt,{path:`/`,element:(0,M.jsx)(yc,{})}),(0,M.jsx)(gt,{path:`/components`,element:(0,M.jsx)(xc,{})}),(0,M.jsx)(gt,{path:`/components/:slug`,element:(0,M.jsx)(Hc,{})}),(0,M.jsx)(gt,{path:`/learn`,element:(0,M.jsx)(Kc,{})}),(0,M.jsx)(gt,{path:`/learn/:course`,element:(0,M.jsx)(qc,{})}),(0,M.jsx)(gt,{path:`/learn/:course/:lesson`,element:(0,M.jsx)(_.Suspense,{fallback:(0,M.jsx)(`div`,{className:`min-h-screen`}),children:(0,M.jsx)(Yc,{})})}),(0,M.jsx)(gt,{path:`/playground`,element:(0,M.jsx)(_.Suspense,{fallback:(0,M.jsx)(`div`,{className:`min-h-screen`}),children:(0,M.jsx)(Xc,{})})}),(0,M.jsx)(gt,{path:`/links`,element:(0,M.jsx)(Jc,{})}),(0,M.jsx)(gt,{path:`*`,element:(0,M.jsx)(zc,{})})]})}),(0,M.jsx)(ws,{})]})}var el=document.getElementById(`root`),tl=(0,M.jsx)(_.StrictMode,{children:(0,M.jsx)(Mt,{future:{v7_startTransition:!0,v7_relativeSplatPath:!0},children:(0,M.jsx)($c,{})})}),nl=location.pathname.replace(/\/+$/,``)||`/`,rl=el.hasChildNodes()&&!location.search&&el.dataset.path===nl;async function il(){if(!rl){el.textContent=``,(0,v.createRoot)(el).render(tl);return}let e=location.pathname.match(/^\/learn\/([^/]+)\/[^/]+/);e&&await nc(e[1]),(0,v.hydrateRoot)(el,tl)}il();export{u as C,Ye as S,c as T,j as _,ac as a,k as b,rc as c,Bs as d,js as f,gn as g,Mn as h,Xs as i,dc as l,Hn as m,bc as n,mc as o,Wn as p,Qs as r,fc as s,zc as t,Js as u,nn as v,o as w,Bt as x,A as y};