const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/LearnLesson-BhJjp8dy.js","assets/play-OhTPu6AH.js","assets/dist-BQIP7mbL.js","assets/Playground-BjXJ5Evi.js"])))=>i.map(i=>d[i]);
var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var ee=x.prototype=new b;ee.constructor=x,_(ee,y.prototype),ee.isPureReactComponent=!0;var S=Array.isArray;function te(){}var C={H:null,A:null,T:null,S:null},ne=Object.prototype.hasOwnProperty;function w(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function re(e,t){return w(e.type,t,e.props)}function ie(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ae(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var oe=/\/+/g;function se(e,t){return typeof e==`object`&&e&&e.key!=null?ae(``+e.key):t.toString(36)}function ce(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(te,te):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function le(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,le(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+se(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(oe,`$&/`)+`/`),le(o,r,i,``,function(e){return e})):o!=null&&(ie(o)&&(o=re(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(oe,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+se(a,u),c+=le(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+se(a,u++),c+=le(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return le(ce(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ue(e,t,n){if(e==null)return e;var r=[],i=0;return le(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function de(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var fe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function pe(e){var t=C.T,n={};n.types=t===null?null:t.types,C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(te,fe)}catch(e){fe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}}function me(e){var t=C.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else pe(me.bind(null,e))}var he={map:ue,forEach:function(e,t,n){ue(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ue(e,function(){t++}),t},toArray:function(e){return ue(e,function(e){return e})||[]},only:function(e){if(!ie(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=he,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.addTransitionType=me,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ne.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return w(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ne.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return w(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ie,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:de}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=pe,e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,ee||(ee=!0,re());else{var t=n(l);t!==null&&oe(x,t.startTime-e)}}}var ee=!1,S=-1,te=5,C=-1;function ne(){return g?!0:!(e.unstable_now()-C<te)}function w(){if(g=!1,ee){var t=e.unstable_now();C=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(S),S=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ne());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&oe(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?re():ee=!1}}}var re;if(typeof y==`function`)re=function(){y(w)};else if(typeof MessageChannel<`u`){var ie=new MessageChannel,ae=ie.port2;ie.port1.onmessage=w,re=function(){ae.postMessage(null)}}else re=function(){_(w,0)};function oe(t,n){S=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):te=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(S),S=-1):h=!0,oe(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,re()))),r},e.unstable_shouldYield=ne,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,ee=null;function S(e,t,n){return e===n||e===t&&(x=e,!0)}function te(e,t,n){return e===n?(ee=e,!1):e===t&&(ee!==null&&(x=e),!0)}function C(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ne(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var w=Object.assign,re=Symbol.for(`react.element`),ie=Symbol.for(`react.transitional.element`),ae=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),se=Symbol.for(`react.strict_mode`),ce=Symbol.for(`react.profiler`),le=Symbol.for(`react.consumer`),ue=Symbol.for(`react.context`),de=Symbol.for(`react.forward_ref`),fe=Symbol.for(`react.suspense`),pe=Symbol.for(`react.suspense_list`),me=Symbol.for(`react.memo`),he=Symbol.for(`react.lazy`),ge=Symbol.for(`react.activity`),_e=Symbol.for(`react.legacy_hidden`),ve=Symbol.for(`react.memo_cache_sentinel`),ye=Symbol.for(`react.view_transition`),be=Symbol.for(`react.recoverable`),xe=Symbol.iterator;function Se(e){return typeof e!=`object`||!e?null:(e=xe&&e[xe]||e[`@@iterator`],typeof e==`function`?e:null)}var Ce=Symbol.for(`react.client.reference`);function we(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case ce:return`Profiler`;case se:return`StrictMode`;case fe:return`Suspense`;case pe:return`SuspenseList`;case ge:return`Activity`;case ye:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ae:return`Portal`;case ue:return e.displayName||`Context`;case le:return(e._context.displayName||`Context`)+`.Consumer`;case de:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case me:return t=e.displayName||null,t===null?we(e.type)||`Memo`:t;case he:t=e._payload,e=e._init;try{return we(e(t))}catch{}}return null}var Te=Array.isArray,T=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee={pending:!1,data:null,method:null,action:null},De=[],Oe=-1;function ke(e){return{current:e}}function Ae(e){0>Oe||(e.current=De[Oe],De[Oe]=null,Oe--)}function D(e,t){Oe++,De[Oe]=e.current,e.current=t}var je=ke(null),Me=ke(null),Ne=ke(null),Pe=ke(null);function Fe(e,t){switch(D(Ne,t),D(Me,e),D(je,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Ae(je),D(je,e)}function Ie(){Ae(je),Ae(Me),Ae(Ne)}function Le(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,D(Pe,e)),t=je.current;var n=dp(t,e.type);t!==n&&(D(Me,e),D(je,n))}function Re(e){Me.current===e&&(Ae(je),Ae(Me)),Pe.current===e&&(Ae(Pe),sh._currentValue=Ee)}var ze,Be;function Ve(e){if(ze===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ze=t&&t[1]||``,Be=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ze+e+Be}var He=!1;function Ue(e,t){if(!e||He)return``;He=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{He=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ve(n):``}function We(e,t){switch(e.tag){case 26:case 27:case 5:return Ve(e.type);case 16:return Ve(`Lazy`);case 13:return e.child!==t&&t!==null?Ve(`Suspense Fallback`):Ve(`Suspense`);case 19:return Ve(`SuspenseList`);case 0:case 15:return Ue(e.type,!1);case 11:return Ue(e.type.render,!1);case 1:return Ue(e.type,!0);case 31:return Ve(`Activity`);case 30:return Ve(`ViewTransition`);default:return``}}function Ge(e){try{var t=``,n=null;do t+=We(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ke=Object.prototype.hasOwnProperty,qe=t.unstable_scheduleCallback,Je=t.unstable_cancelCallback,Ye=t.unstable_shouldYield,Xe=t.unstable_requestPaint,Ze=t.unstable_now,Qe=t.unstable_getCurrentPriorityLevel,$e=t.unstable_ImmediatePriority,et=t.unstable_UserBlockingPriority,tt=t.unstable_NormalPriority,nt=t.unstable_LowPriority,rt=t.unstable_IdlePriority,it=t.log,at=t.unstable_setDisableYieldValue,ot=null,st=null;function ct(e){if(typeof it==`function`&&at(e),st&&typeof st.setStrictMode==`function`)try{st.setStrictMode(ot,e)}catch{}}var lt=Math.clz32?Math.clz32:ft,ut=Math.log,dt=Math.LN2;function ft(e){return e>>>=0,e===0?32:31-(ut(e)/dt|0)|0}var pt=256,mt=262144,ht=4194304;function gt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function _t(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=gt(n))):i=gt(o):i=gt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=gt(n))):i=gt(o)):i=gt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function vt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function yt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-lt(n),i=1<<r;t|=e[r],n&=~i}return t}function bt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function xt(){var e=ht;return ht<<=1,!(ht&62914560)&&(ht=4194304),e}function St(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ct(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function wt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-lt(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Tt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Tt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-lt(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Et(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-lt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Dt(e,t){var n=t&-t;return n=n&42?1:Ot(n),(n&(e.suspendedLanes|t))===0?n:0}function Ot(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function kt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function At(){var e=E.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function jt(e,t){var n=E.p;try{return E.p=e,t()}finally{E.p=n}}var Mt=Math.random().toString(36).slice(2),Nt=`__reactFiber$`+Mt,Pt=`__reactProps$`+Mt,Ft=`__reactContainer$`+Mt,O=`__reactEvents$`+Mt,It=`__reactListeners$`+Mt,Lt=`__reactHandles$`+Mt,Rt=`__reactResources$`+Mt,zt=`__reactMarker$`+Mt,Bt=`__reactLoad$`+Mt;function Vt(e){delete e[Nt],delete e[Pt],delete e[It],delete e[Lt]}function Ht(e){var t;if(t=e[Nt])return t;for(var n=e.parentNode;n;){if(t=n[Ft]||n[Nt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Nt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ut(e){if(e=e[Nt]||e[Ft]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Wt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Gt(e){var t=e[Rt];return t||=e[Rt]={hoistableStyles:new Map,hoistableScripts:new Map}}function Kt(e){e[zt]=!0}function qt(e){e[Bt]=void 0}var Jt=new Set,Yt={};function Xt(e,t){Zt(e,t),Zt(e+`Capture`,t)}function Zt(e,t){for(Yt[e]=t,e=0;e<t.length;e++)Jt.add(t[e])}var Qt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),$t={},en={};function tn(e){return Ke.call(en,e)?!0:Ke.call($t,e)?!1:Qt.test(e)?en[e]=!0:($t[e]=!0,!1)}var k=!1;function nn(){var e=k;return k=!1,e}function rn(e,t,n){if(tn(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function an(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function A(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function on(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function sn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function cn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ln(e){if(!e._valueTracker){var t=sn(e)?`checked`:`value`;e._valueTracker=cn(e,t,``+e[t])}}function un(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=sn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var dn=/[\n"\\]/g;function fn(e){return e.replace(dn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function pn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+on(t)):e.value!==``+on(t)&&(e.value=``+on(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):hn(e,on(n)):o===`number`&&e.value==t?hn(e,on(e.value)):hn(e,on(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+on(s):e.removeAttribute(`name`)}function mn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ln(e);return}n=n==null?``:``+on(n),t=t==null?n:``+on(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ln(e)}function hn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function gn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+on(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function _n(e,t,n){t!=null&&(t=``+on(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+on(n)}function vn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Te(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=on(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),ln(e)}function yn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function xn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||bn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Sn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,k=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(xn(e,a,r),k=!0)}else for(var o in t)t.hasOwnProperty(o)&&xn(e,o,t[o])}function Cn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var wn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Tn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function En(e){return Tn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Dn(){}var On=null;function kn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var An=null,jn=null;function Mn(e){var t=Ut(e);if(t&&(e=t.stateNode)){var n=e[Pt]||null;switch(e=t.stateNode,t.type){case`input`:if(pn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+fn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Pt]||null;if(!a)throw Error(i(90));pn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&un(r)}break;case`textarea`:_n(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&gn(e,!!n.multiple,t,!1)}}}var Nn=!1;function Pn(e,t,n){if(Nn)return e(t,n);Nn=!0;try{return e(t)}finally{if(Nn=!1,(An!==null||jn!==null)&&(zd(),An&&(t=An,e=jn,jn=An=null,Mn(t),e)))for(t=0;t<e.length;t++)Mn(e[t])}}function Fn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Pt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var In=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Ln=!1;if(In)try{var Rn={};Object.defineProperty(Rn,"passive",{get:function(){Ln=!0}}),window.addEventListener(`test`,Rn,Rn),window.removeEventListener(`test`,Rn,Rn)}catch{Ln=!1}var zn=null,Bn=null,Vn=null;function Hn(){if(Vn)return Vn;var e,t=Bn,n=t.length,r,i=`value`in zn?zn.value:zn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Vn=i.slice(e,1<r?1-r:void 0)}function Un(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Wn(){return!0}function Gn(){return!1}function j(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Wn:Gn,this.isPropagationStopped=Gn,this}return w(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Wn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Wn)},persist:function(){},isPersistent:Wn}),t}var Kn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qn=j(Kn),Jn=w({},Kn,{view:0,detail:0}),Yn=j(Jn),Xn,Zn,Qn,$n=w({},Jn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ur,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Qn&&(Qn&&e.type===`mousemove`?(Xn=e.screenX-Qn.screenX,Zn=e.screenY-Qn.screenY):Zn=Xn=0,Qn=e),Xn)},movementY:function(e){return`movementY`in e?e.movementY:Zn}}),er=j($n),tr=j(w({},$n,{dataTransfer:0})),nr=j(w({},Jn,{relatedTarget:0})),rr=j(w({},Kn,{animationName:0,elapsedTime:0,pseudoElement:0})),ir=j(w({},Kn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ar=j(w({},Kn,{data:0})),or={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},sr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},cr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function lr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=cr[e])?!!t[e]:!1}function ur(){return lr}var dr=j(w({},Jn,{key:function(e){if(e.key){var t=or[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Un(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?sr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ur,charCode:function(e){return e.type===`keypress`?Un(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Un(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),fr=j(w({},$n,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),pr=j(w({},Kn,{submitter:0})),mr=j(w({},Jn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ur})),hr=j(w({},Kn,{propertyName:0,elapsedTime:0,pseudoElement:0})),gr=j(w({},$n,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),_r=j(w({},Kn,{newState:0,oldState:0,source:0})),vr=[9,13,27,32],yr=In&&`CompositionEvent`in window,br=null;In&&`documentMode`in document&&(br=document.documentMode);var xr=In&&`TextEvent`in window&&!br,Sr=In&&(!yr||br&&8<br&&11>=br),Cr=` `,wr=!1;function Tr(e,t){switch(e){case`keyup`:return vr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Er(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Dr=!1;function Or(e,t){switch(e){case`compositionend`:return Er(t);case`keypress`:return t.which===32?(wr=!0,Cr):null;case`textInput`:return e=t.data,e===Cr&&wr?null:e;default:return null}}function kr(e,t){if(Dr)return e===`compositionend`||!yr&&Tr(e,t)?(e=Hn(),Vn=Bn=zn=null,Dr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Sr&&t.locale!==`ko`?null:t.data;default:return null}}var Ar={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Ar[e.type]:t===`textarea`}function Mr(e,t,n,r){An?jn?jn.push(r):jn=[r]:An=r,t=Jf(t,`onChange`),0<t.length&&(n=new qn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Nr=null,Pr=null;function Fr(e){Vf(e,0)}function Ir(e){if(un(Wt(e)))return e}function Lr(e,t){if(e===`change`)return t}var Rr=!1;if(In){var zr;if(In){var Br=`oninput`in document;if(!Br){var Vr=document.createElement(`div`);Vr.setAttribute(`oninput`,`return;`),Br=typeof Vr.oninput==`function`}zr=Br}else zr=!1;Rr=zr&&(!document.documentMode||9<document.documentMode)}function Hr(){Nr&&(Nr.detachEvent(`onpropertychange`,Ur),Pr=Nr=null)}function Ur(e){if(e.propertyName===`value`&&Ir(Pr)){var t=[];Mr(t,Pr,e,kn(e)),Pn(Fr,t)}}function Wr(e,t,n){e===`focusin`?(Hr(),Nr=t,Pr=n,Nr.attachEvent(`onpropertychange`,Ur)):e===`focusout`&&Hr()}function Gr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Ir(Pr)}function Kr(e,t){if(e===`click`)return Ir(t)}function qr(e,t){if(e===`input`||e===`change`)return Ir(t)}function Jr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Yr=typeof Object.is==`function`?Object.is:Jr;function Xr(e,t){if(Yr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ke.call(t,i)||!Yr(e[i],t[i]))return!1}return!0}function Zr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Qr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $r(e,t){var n=Qr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Qr(n)}}function ei(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ei(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ti(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Zr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Zr(e.document)}return t}function ni(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ri=In&&`documentMode`in document&&11>=document.documentMode,ii=null,ai=null,oi=null,si=!1;function ci(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;si||ii==null||ii!==Zr(r)||(r=ii,`selectionStart`in r&&ni(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),oi&&Xr(oi,r)||(oi=r,r=Jf(ai,`onSelect`),0<r.length&&(t=new qn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ii)))}function li(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ui={animationend:li(`Animation`,`AnimationEnd`),animationiteration:li(`Animation`,`AnimationIteration`),animationstart:li(`Animation`,`AnimationStart`),transitionrun:li(`Transition`,`TransitionRun`),transitionstart:li(`Transition`,`TransitionStart`),transitioncancel:li(`Transition`,`TransitionCancel`),transitionend:li(`Transition`,`TransitionEnd`)},di={},fi={};In&&(fi=document.createElement(`div`).style,`AnimationEvent`in window||(delete ui.animationend.animation,delete ui.animationiteration.animation,delete ui.animationstart.animation),`TransitionEvent`in window||delete ui.transitionend.transition);function pi(e){if(di[e])return di[e];if(!ui[e])return e;var t=ui[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in fi)return di[e]=t[n];return e}var mi=pi(`animationend`),hi=pi(`animationiteration`),gi=pi(`animationstart`),_i=pi(`transitionrun`),vi=pi(`transitionstart`),yi=pi(`transitioncancel`),bi=pi(`transitionend`),xi=new Map,Si=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Si.push(`scrollEnd`);function Ci(e,t){xi.set(e,t),Xt(t,[e])}var wi=0;function Ti(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=wi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Ei(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Di(e,t){return e=Ei(e),t=Ei(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Oi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ki=[],Ai=0,ji=0;function Mi(){for(var e=Ai,t=ji=Ai=0;t<e;){var n=ki[t];ki[t++]=null;var r=ki[t];ki[t++]=null;var i=ki[t];ki[t++]=null;var a=ki[t];if(ki[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ii(n,i,a)}}function Ni(e,t,n,r){ki[Ai++]=e,ki[Ai++]=t,ki[Ai++]=n,ki[Ai++]=r,ji|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Pi(e,t,n,r){return Ni(e,t,n,r),Li(e)}function Fi(e,t){return Ni(e,null,null,t),Li(e)}function Ii(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-lt(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Li(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ri={};function zi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bi(e,t,n,r){return new zi(e,t,n,r)}function Vi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hi(e,t){var n=e.alternate;return n===null?(n=Bi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ui(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Wi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Vi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,je.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ge:return e=Bi(31,n,t,a),e.elementType=ge,e.lanes=o,e;case oe:return Gi(n.children,a,o,t);case se:s=8,a|=24;break;case ce:return e=Bi(12,n,t,a|2),e.elementType=ce,e.lanes=o,e;case fe:return e=Bi(13,n,t,a),e.elementType=fe,e.lanes=o,e;case pe:return e=Bi(19,n,t,a),e.elementType=pe,e.lanes=o,e;case _e:case ye:return e=a|32,e=Bi(30,n,t,e),e.elementType=ye,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ue:s=10;break e;case le:s=9;break e;case de:s=11;break e;case me:s=14;break e;case he:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Bi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Gi(e,t,n,r){return e=Bi(7,e,r,t),e.lanes=n,e}function Ki(e,t,n){return e=Bi(6,e,null,t),e.lanes=n,e}function qi(e){var t=Bi(18,null,null,0);return t.stateNode=e,t}function Ji(e,t,n){return t=Bi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yi=new WeakMap;function Xi(e,t){if(typeof e==`object`&&e){var n=Yi.get(e);return n===void 0?(t={value:e,source:t,stack:Ge(t)},Yi.set(e,t),t):n}return{value:e,source:t,stack:Ge(t)}}var Zi=[],Qi=0,$i=null,ea=0,ta=[],na=0,ra=null,ia=1,aa=``;function M(e,t){Zi[Qi++]=ea,Zi[Qi++]=$i,$i=e,ea=t}function oa(e,t,n){ta[na++]=ia,ta[na++]=aa,ta[na++]=ra,ra=e;var r=ia;e=aa;var i=32-lt(r)-1;r&=~(1<<i),n+=1;var a=32-lt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ia=1<<32-lt(t)+i|n<<i|r,aa=a+e}else ia=1<<a|n<<i|r,aa=e}function sa(e){e.return!==null&&(M(e,1),oa(e,1,0))}function ca(e){for(;e===$i;)$i=Zi[--Qi],Zi[Qi]=null,ea=Zi[--Qi],Zi[Qi]=null;for(;e===ra;)ra=ta[--na],ta[na]=null,aa=ta[--na],ta[na]=null,ia=ta[--na],ta[na]=null}function la(e,t){ta[na++]=ia,ta[na++]=aa,ta[na++]=ra,ia=t.id,aa=t.overflow,ra=e}var N=null,P=null,F=!1,ua=null,I=!1,da=Error(i(519));function fa(e){throw va(Xi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),da}function pa(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Nt]=e,t[Pt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),mn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),vn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Dn),t=!0):t=!1,t||fa(e,!0)}function ma(e){for(N=e.return;N;)switch(N.tag){case 5:case 31:case 13:I=!1;return;case 27:case 3:I=!0;return;default:N=N.return}}function ha(e){if(e!==N)return!1;if(!F)return ma(e),F=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&P&&fa(e),ma(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));P=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));P=dm(e)}else t===27?(t=P,Sp(e.type)?(e=um,um=null,P=e):P=t):P=N?lm(e.stateNode.nextSibling):null;return!0}function ga(){P=N=null,F=!1}function _a(){var e=ua;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),ua=null),e}function va(e){ua===null?ua=[e]:ua.push(e)}var ya=ke(null),ba=null,xa=null;function Sa(e,t,n){D(ya,t._currentValue),t._currentValue=n}function Ca(e){e._currentValue=ya.current,Ae(ya)}function wa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Ta(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),wa(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),wa(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),wa(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Ea(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Yr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Pe.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Ta(t,e,n,r),t.flags|=262144,e!==null}function Da(e){for(e=e.firstContext;e!==null;){if(!Yr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Oa(e){ba=e,xa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ka(e){return Aa(ba,e)}function L(e,t){return ba===null&&Oa(e),Aa(e,t)}function Aa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},xa===null){if(e===null)throw Error(i(308));xa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else xa=xa.next=t;return n}var ja=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ma=t.unstable_scheduleCallback,Na=t.unstable_NormalPriority,R={$$typeof:ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Pa(){return{controller:new ja,data:new Map,refCount:0}}function Fa(e){e.refCount--,e.refCount===0&&Ma(Na,function(){e.controller.abort()})}function Ia(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var La=null;function Ra(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var za=null,Ba=0,Va=0,Ha=null;function Ua(e,t){if(za===null){var n=za=[];Ba=0,Va=Pf(),Ha={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ba++,t.then(Wa,Wa),t}function Wa(){if(--Ba===0&&(La=null,za!==null)){Ha!==null&&(Ha.status=`fulfilled`);var e=za;za=null,Va=0,Ha=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ga(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ka=T.S;T.S=function(e,t){if(gd=Ze(),typeof t==`object`&&t&&typeof t.then==`function`&&Ua(e,t),La!==null)for(var n=bf;n!==null;)Ia(n,La),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ia(r,n),r=r.next;if(Va!==0){r=La,r===null&&(r=La=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ka!==null&&Ka(e,t)};var qa=ke(null);function Ja(){var e=qa.current;return e===null?K.pooledCache:e}function Ya(e,t){t===null?D(qa,qa.current):D(qa,t.pool)}function Xa(){var e=Ja();return e===null?null:{parent:R._currentValue,pool:e}}var Za=Error(i(460)),Qa=Error(i(474)),$a=Error(i(542)),eo={then:function(){}};function to(e){return e=e.status,e===`fulfilled`||e===`rejected`}function no(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Dn,Dn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,oo(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(Dn,Dn);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,oo(e),e}throw io=t,Za}}function ro(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(io=e,Za):e}}var io=null;function ao(){if(io===null)throw Error(i(459));var e=io;return io=null,e}function oo(e){if(e===Za||e===$a)throw Error(i(483))}var so=null,co=0;function lo(e){var t=co;return co+=1,so===null&&(so=[]),no(so,e,t)}function uo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function fo(e,t){throw t.$$typeof===re?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function po(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Hi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ki(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===oe?(e=d(e,t,n.props.children,r,n.key),uo(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===he&&ro(i)===t.type)?(t=a(t,n.props),uo(t,n),t.return=e,t):(t=Wi(n.type,n.key,n.props,null,e.mode,r),uo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ji(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Gi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ki(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ie:return n=Wi(t.type,t.key,t.props,null,e.mode,n),uo(n,t),n.return=e,n;case ae:return t=Ji(t,e.mode,n),t.return=e,t;case he:return t=ro(t),f(e,t,n)}if(Te(t)||Se(t))return t=Gi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,lo(t),n);if(t.$$typeof===ue)return f(e,L(e,t),n);fo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ie:return n.key===i?l(e,t,n,r):null;case ae:return n.key===i?u(e,t,n,r):null;case he:return n=ro(n),p(e,t,n,r)}if(Te(n)||Se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,lo(n),r);if(n.$$typeof===ue)return p(e,t,L(e,n),r);fo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ie:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ae:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case he:return r=ro(r),m(e,t,n,r,i)}if(Te(r)||Se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,lo(r),i);if(r.$$typeof===ue)return m(e,t,n,L(t,r),i);fo(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),F&&M(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return F&&M(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),F&&M(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),F&&M(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return F&&M(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),F&&M(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===oe&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ie:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===oe){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),uo(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===he&&ro(l)===r.type){n(e,r.sibling),c=a(r,o.props),uo(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===oe?(c=Gi(o.props.children,e.mode,c,o.key),uo(c,o),c.return=e,e=c):(c=Wi(o.type,o.key,o.props,null,e.mode,c),uo(c,o),c.return=e,e=c)}return s(e);case ae:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Ji(o,e.mode,c),c.return=e,e=c}return s(e);case he:return o=ro(o),_(e,r,o,c)}if(Te(o))return h(e,r,o,c);if(Se(o)){if(l=Se(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,lo(o),c);if(o.$$typeof===ue)return _(e,r,L(e,o),c);fo(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Ki(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{co=0;var i=_(e,t,n,r);return so=null,i}catch(t){if(t===Za||t===$a)throw t;var a=Bi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var mo=po(!0),ho=po(!1),go=!1;function _o(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function yo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function bo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Li(e),Ii(e,null,n),t}return Ni(e,r,t,n),Li(e)}function xo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Et(e,n)}}function So(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Co=!1;function wo(){if(Co){var e=Ha;if(e!==null)throw e}}function To(e,t,n,r){Co=!1;var i=e.updateQueue;go=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===Va&&(Co=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=w({},d,f);break e;case 2:go=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Eo(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Do(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Eo(n[e],t)}var Oo=ke(null),ko=ke(0);function Ao(e,t){e=ad,D(ko,e),D(Oo,t),ad=e|t.baseLanes}function jo(){D(ko,ad),D(Oo,Oo.current)}function Mo(){ad=ko.current,Ae(Oo),Ae(ko)}var No=ke(null),Po=null;function Fo(e){var t=e.alternate;D(Bo,Bo.current&1),D(No,e),Po===null&&(t===null||Oo.current!==null||t.memoizedState!==null)&&(Po=e)}function Io(e){D(Bo,Bo.current),D(No,e),Po===null&&(Po=e)}function Lo(e){e.tag===22?(D(Bo,Bo.current),D(No,e),Po===null&&(Po=e)):Ro()}function Ro(){D(Bo,Bo.current),D(No,No.current)}function zo(e){Ae(No),Po===e&&(Po=null),Ae(Bo)}var Bo=ke(0);function Vo(e,t){D(No,No.current),D(Bo,t)}function Ho(e){Ae(Bo),Ae(No),Po===e&&(Po=null)}function Uo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Wo=0,z=null,B=null,Go=null,Ko=!1,qo=!1,Jo=!1,Yo=0,Xo=0,Zo=null,Qo=0;function V(){throw Error(i(321))}function $o(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Yr(e[n],t[n]))return!1;return!0}function es(e,t,n,r,i,a){return Wo=a,z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=e===null||e.memoizedState===null?_c:vc,Jo=!1,a=n(r,i),Jo=!1,qo&&(a=ns(t,n,r,i)),ts(e),a}function ts(e){T.H=gc;var t=B!==null&&B.next!==null;if(Wo=0,Go=B=z=null,Ko=!1,Xo=0,Zo=null,t)throw Error(i(300));e===null||Fc||(e=e.dependencies,e!==null&&Da(e)&&(Fc=!0))}function ns(e,t,n,r){z=e;var a=0;do{if(qo&&(Zo=null),Xo=0,qo=!1,25<=a)throw Error(i(301));if(a+=1,Go=B=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}T.H=yc,o=t(n,r)}while(qo);return o}function rs(){var e=T.H,t=e.useState()[0];return t=typeof t.then==`function`?us(t):t,e=e.useState()[0],(B===null?null:B.memoizedState)!==e&&(z.flags|=1024),t}function is(){var e=Yo!==0;return Yo=0,e}function as(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function os(e){if(Ko){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ko=!1}Wo=0,Go=B=z=null,qo=!1,Xo=Yo=0,Zo=null}function ss(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Go===null?z.memoizedState=Go=e:Go=Go.next=e,Go}function cs(){if(B===null){var e=z.alternate;e=e===null?null:e.memoizedState}else e=B.next;var t=Go===null?z.memoizedState:Go.next;if(t!==null)Go=t,B=e;else{if(e===null)throw z.alternate===null?Error(i(467)):Error(i(310));B=e,e={memoizedState:B.memoizedState,baseState:B.baseState,baseQueue:B.baseQueue,queue:B.queue,next:null},Go===null?z.memoizedState=Go=e:Go=Go.next=e}return Go}function ls(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function us(e){var t=Xo;return Xo+=1,Zo===null&&(Zo=[]),e=no(Zo,e,t),t=z,(Go===null?t.memoizedState:Go.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?_c:vc),e}function ds(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return us(e);if(e.$$typeof===be)return;if(e.$$typeof===ue)return ka(e)}throw Error(i(438,String(e)))}function fs(e){var t=null,n=z.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=z.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ls(),z.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ve;return t.index++,n}function ps(e,t){return typeof t==`function`?t(e):t}function ms(e){return hs(cs(),B,e)}function hs(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Wo&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Va&&(d=!0);else if((Wo&p)===p){u=u.next,p===Va&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,z.lanes|=p,sd|=p;f=u.action,Jo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,z.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Yr(o,e.memoizedState)&&(Fc=!0,d&&(n=Ha,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function gs(e){var t=cs(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Yr(o,t.memoizedState)||(Fc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function _s(e,t,n){var r=z,a=cs(),o=F;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Yr((B||a).memoizedState,n);if(s&&(a.memoizedState=n,Fc=!0),a=a.queue,Hs(bs.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Go!==null&&!!(Go.memoizedState.tag&1),Ls(e?9:8,{destroy:void 0},ys.bind(null,r,a,n,t),null),e){if(r.flags|=2048,K===null)throw Error(i(349));o||Wo&127||vs(r,t,n)}return n}function vs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=z.updateQueue,t===null?(t=ls(),z.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ys(e,t,n,r){t.value=n,t.getSnapshot=r,xs(t)&&Ss(e)}function bs(e,t,n){return n(function(){xs(t)&&Ss(e)})}function xs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Yr(e,n)}catch{return!0}}function Ss(e){var t=Fi(e,2);t!==null&&Pd(t,e,2)}function Cs(e){var t=ss();if(typeof e==`function`){var n=e;if(e=n(),Jo){ct(!0);try{n()}finally{ct(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:e},t}function ws(e,t,n,r){return e.baseState=n,hs(e,B,typeof r==`function`?r:ps)}function Ts(e,t,n,r,a){if(pc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};T.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Es(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Es(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=T.T,o={};o.types=a===null?null:a.types,T.T=o;try{var s=n(i,r),c=T.S;c!==null&&c(o,s),Ds(e,t,s)}catch(n){ks(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),T.T=a}}else try{a=n(i,r),Ds(e,t,a)}catch(n){ks(e,t,n)}}function Ds(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Os(e,t,n)},function(n){return ks(e,t,n)}):Os(e,t,n)}function Os(e,t,n){t.status=`fulfilled`,t.value=n,As(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Es(e,n)))}function ks(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,As(t),t=t.next;while(t!==r)}e.action=null}function As(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function js(e,t){return t}function Ms(e,t){if(F){var n=K.formState;if(n!==null){e:{var r=z;if(F){if(P){t:{for(var i=P,a=I;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){P=lm(i.nextSibling),r=i.data===`F!`;break e}}fa(r)}r=!1}r&&(t=n[0])}}return n=ss(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:js,lastRenderedState:t},n.queue=r,n=uc.bind(null,z,r),r.dispatch=n,r=Cs(!1),a=fc.bind(null,z,!1,r.queue),r=ss(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ts.bind(null,z,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ns(e){return Ps(cs(),B,e)}function Ps(e,t,n){if(t=hs(e,t,js)[0],e=ms(ps)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=us(t)}catch(e){throw e===Za?$a:e}else r=t;t=cs();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(z.flags|=2048,Ls(9,{destroy:void 0},Fs.bind(null,i,n),null)),[r,a,e]}function Fs(e,t){e.action=t}function Is(e){var t=cs(),n=B;if(n!==null)return Ps(t,n,e);cs(),t=t.memoizedState,n=cs();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ls(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=z.updateQueue,t===null&&(t=ls(),z.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Rs(){return cs().memoizedState}function zs(e,t,n,r){var i=ss();z.flags|=e,i.memoizedState=Ls(1|t,{destroy:void 0},n,r===void 0?null:r)}function Bs(e,t,n,r){var i=cs();r=r===void 0?null:r;var a=i.memoizedState.inst;B!==null&&r!==null&&$o(r,B.memoizedState.deps)?i.memoizedState=Ls(t,a,n,r):(z.flags|=e,i.memoizedState=Ls(1|t,a,n,r))}function Vs(e,t){zs(8390656,8,e,t)}function Hs(e,t){Bs(2048,8,e,t)}function Us(e){z.flags|=4;var t=z.updateQueue;if(t===null)t=ls(),z.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ws(e){var t=cs().memoizedState;return Us({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Gs(e,t){return Bs(4,2,e,t)}function Ks(e,t){return Bs(4,4,e,t)}function qs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Js(e,t,n){n=n==null?null:n.concat([e]),Bs(4,4,qs.bind(null,t,e),n)}function Ys(){}function Xs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&$o(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Zs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&$o(t,r[1]))return r[0];if(r=e(),Jo){ct(!0);try{e()}finally{ct(!1)}}return n.memoizedState=[r,t],r}function Qs(e,t,n){return n===void 0||Wo&0x40000000&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),z.lanes|=e,sd|=e,n)}function $s(e,t,n,r){return Yr(n,t)?n:Oo.current===null?!(Wo&106)||Wo&0x40000000&&!(J&261930)?(Fc=!0,e.memoizedState=n):(e=Md(),z.lanes|=e,sd|=e,t):(e=Qs(e,n,r),Yr(e,t)||(Fc=!0),e)}function ec(e,t,n,r,i){var a=E.p;E.p=a!==0&&8>a?a:8;var o=T.T,s={};s.types=o===null?null:o.types,T.T=s,fc(e,!1,t,n);try{var c=i(),l=T.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?dc(e,t,Ga(c,r),jd(e)):dc(e,t,r,jd(e))}catch(n){dc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{E.p=a,o!==null&&s.types!==null&&(o.types=s.types),T.T=o}}function tc(){}function nc(e,t,n,r){if(e.tag!==5)throw Error(i(476));ec(e,rc(e).queue,t,Ee,n===null?tc:function(){return ic(e),n(r)})}function rc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ee,baseState:Ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:Ee},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ic(e){var t=rc(e);t.next===null&&(t=e.alternate.memoizedState),dc(e,t.next.queue,{},jd())}function ac(){return ka(sh)}function oc(){return cs().memoizedState}function sc(){return cs().memoizedState}function cc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=yo(n);var r=bo(t,e,n);r!==null&&(Pd(r,t,n),xo(r,t,n)),t={cache:Pa()},e.payload=t;return}t=t.return}}function lc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},pc(e)?mc(t,n):(n=Pi(e,t,n,r),n!==null&&(Pd(n,e,r),hc(n,t,r)))}function uc(e,t,n){dc(e,t,n,jd())}function dc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(pc(e))mc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Yr(s,o))return Ni(e,t,i,0),K===null&&Mi(),!1}catch{}if(n=Pi(e,t,i,r),n!==null)return Pd(n,e,r),hc(n,t,r),!0}return!1}function fc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},pc(e)){if(t)throw Error(i(479))}else t=Pi(e,n,r,2),t!==null&&Pd(t,e,2)}function pc(e){var t=e.alternate;return e===z||t!==null&&t===z}function mc(e,t){qo=Ko=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function hc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Et(e,n)}}var gc={readContext:ka,use:ds,useCallback:V,useContext:V,useEffect:V,useImperativeHandle:V,useLayoutEffect:V,useInsertionEffect:V,useMemo:V,useReducer:V,useRef:V,useState:V,useDebugValue:V,useDeferredValue:V,useTransition:V,useSyncExternalStore:V,useId:V,useHostTransitionStatus:V,useFormState:V,useActionState:V,useOptimistic:V,useMemoCache:V,useCacheRefresh:V,useEffectEvent:V},_c={readContext:ka,use:ds,useCallback:function(e,t){return ss().memoizedState=[e,t===void 0?null:t],e},useContext:ka,useEffect:Vs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),zs(4194308,4,qs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return zs(4194308,4,e,t)},useInsertionEffect:function(e,t){zs(4,2,e,t)},useMemo:function(e,t){var n=ss();t=t===void 0?null:t;var r=e();if(Jo){ct(!0);try{e()}finally{ct(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ss();if(n!==void 0){var i=n(t);if(Jo){ct(!0);try{n(t)}finally{ct(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=lc.bind(null,z,e),[r.memoizedState,e]},useRef:function(e){var t=ss();return e={current:e},t.memoizedState=e},useState:function(e){e=Cs(e);var t=e.queue,n=uc.bind(null,z,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ys,useDeferredValue:function(e,t){return Qs(ss(),e,t)},useTransition:function(){var e=Cs(!1);return e=ec.bind(null,z,e.queue,!0,!1),ss().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=z,a=ss();if(F){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||vs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Vs(bs.bind(null,r,o,e),[e]),r.flags|=2048,Ls(9,{destroy:void 0},ys.bind(null,r,o,n,t),null),n},useId:function(){var e=ss(),t=K.identifierPrefix;if(F){var n=aa,r=ia;n=(r&~(1<<32-lt(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Yo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Qo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ac,useFormState:Ms,useActionState:Ms,useOptimistic:function(e){var t=ss();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=fc.bind(null,z,!0,n),n.dispatch=t,[e,t]},useMemoCache:fs,useCacheRefresh:function(){return ss().memoizedState=cc.bind(null,z)},useEffectEvent:function(e){var t=ss(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},vc={readContext:ka,use:ds,useCallback:Xs,useContext:ka,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:ms,useRef:Rs,useState:function(){return ms(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){return $s(cs(),B.memoizedState,e,t)},useTransition:function(){var e=ms(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Ns,useActionState:Ns,useOptimistic:function(e,t){return ws(cs(),B,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws},yc={readContext:ka,use:ds,useCallback:Xs,useContext:ka,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:gs,useRef:Rs,useState:function(){return gs(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){var n=cs();return B===null?Qs(n,e,t):$s(n,B.memoizedState,e,t)},useTransition:function(){var e=gs(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Is,useActionState:Is,useOptimistic:function(e,t){var n=cs();return B===null?(n.baseState=e,[e,n.queue.dispatch]):ws(n,B,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws};function bc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:w({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=yo(r);i.payload=t,n!=null&&(i.callback=n),t=bo(e,i,r),t!==null&&(Pd(t,e,r),xo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=yo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=bo(e,i,r),t!==null&&(Pd(t,e,r),xo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=yo(n);r.tag=2,t!=null&&(r.callback=t),t=bo(e,r,n),t!==null&&(Pd(t,e,n),xo(t,e,n))}};function Sc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Xr(n,r)||!Xr(i,a):!0}function Cc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&xc.enqueueReplaceState(t,t.state,null)}function wc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=w({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Tc(e){Oi(e)}function Ec(e){console.error(e)}function Dc(e){Oi(e)}function Oc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function kc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){return n=yo(n),n.tag=3,n.payload={element:null},n.callback=function(){Oc(e,t)},n}function jc(e){return e=yo(e),e.tag=3,e}function Mc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){kc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){kc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Nc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Ea(t,n,a,!0),n=No.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Po===null?Kd():n.alternate===null&&od===0&&(od=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===eo?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===eo?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(F)return t=No.current,t===null?(r!==da&&(t=Error(i(423),{cause:r}),va(Xi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Xi(r,n),a=Ac(e.stateNode,r,a),So(e,a),od!==4&&(od=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==da&&(e=Error(i(422),{cause:r}),va(Xi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Xi(o,n),fd===null?fd=[o]:fd.push(o),od!==4&&(od=2),t===null)return!0;r=Xi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Ac(n.stateNode,r,e),So(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=jc(a),Mc(a,e,n,r),So(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Pc=Error(i(461)),Fc=!1;function Ic(e,t,n,r){t.child=e===null?ho(t,null,n,r):mo(t,e.child,n,r)}function Lc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Oa(t),r=es(e,t,n,o,a,i),s=is(),e!==null&&!Fc?(as(e,t,i),dl(e,t,i)):(F&&s&&sa(t),t.flags|=1,Ic(e,t,r,i),t.child)}function Rc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Vi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,zc(e,t,a,r,i)):(e=Wi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!fl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Xr:n,n(o,r)&&e.ref===t.ref)return dl(e,t,i)}return t.flags|=1,e=Hi(a,r),e.ref=t.ref,e.return=t,t.child=e}function zc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Xr(a,r)&&e.ref===t.ref){if(Fc=!1,t.pendingProps=r=a,fl(e,i))e.flags&131072&&(Fc=!0);else return t.lanes=e.lanes,dl(e,t,i)}}return qc(e,t,n,r,i)}function Bc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Hc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ya(t,a===null?null:a.cachePool),a===null?jo():Ao(t,a),Lo(t);else return r=t.lanes=536870912,Hc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ya(t,null),jo(),Ro()):(Ya(t,a.cachePool),Ao(t,a),Ro(),t.memoizedState=null);return Ic(e,t,i,n),t.child}function Vc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Hc(e,t,n,r,i){var a=Ja();return a=a===null?null:{parent:R._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ya(t,null),jo(),Lo(t),e!==null&&Ea(e,t,r,!0),t.childLanes=i,null}function Uc(e,t){return t=nl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Wc(e,t,n){return mo(t,e.child,null,n),e=Uc(t,t.pendingProps),e.flags|=2,zo(t),t.memoizedState=null,e}function Gc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(F){if(r.mode===`hidden`)return e=Uc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Vc(null,e);if(Io(t),(e=P)?(e=am(e,I),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra===null?null:{id:ia,overflow:aa},retryLane:536870912,hydrationErrors:null},n=qi(e),n.return=t,t.child=n,N=t,P=null)):e=null,e===null)throw fa(t);return t.lanes=536870912,null}return Uc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Io(t),a){if(t.flags&256)t.flags&=-257,t=Wc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Fc||Ea(e,t,n,!1),a=(n&e.childLanes)!==0,Fc||a){if(Oo.current===null){if(r=K,r!==null&&(s=Dt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Fi(e,s),Pd(r,e,s),Pc;Kd()}t=Wc(e,t,n)}else e=o.treeContext,P=lm(s.nextSibling),N=t,F=!0,ua=null,I=!1,e!==null&&la(t,e),t=Uc(t,r),t.flags|=0x8001000;return t}return e=Hi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Kc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function qc(e,t,n,r,i){return Oa(t),n=es(e,t,n,r,void 0,i),r=is(),e!==null&&!Fc?(as(e,t,i),dl(e,t,i)):(F&&r&&sa(t),t.flags|=1,Ic(e,t,n,i),t.child)}function Jc(e,t,n,r,i,a){return Oa(t),t.updateQueue=null,n=ns(t,r,n,i),ts(e),r=is(),e!==null&&!Fc?(as(e,t,a),dl(e,t,a)):(F&&r&&sa(t),t.flags|=1,Ic(e,t,n,a),t.child)}function Yc(e,t,n,r,i){if(Oa(t),t.stateNode===null){var a=Ri,o=n.contextType;typeof o==`object`&&o&&(a=ka(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=xc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},_o(t),o=n.contextType,a.context=typeof o==`object`&&o?ka(o):Ri,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(bc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&xc.enqueueReplaceState(a,a.state,null),To(t,r,a,i),wo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=wc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ri,typeof u==`object`&&u&&(o=ka(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Cc(t,a,r,o),go=!1;var f=t.memoizedState;a.state=f,To(t,r,a,i),wo(),l=t.memoizedState,s||f!==l||go?(typeof d==`function`&&(bc(t,n,d,r),l=t.memoizedState),(c=go||Sc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,vo(e,t),o=t.memoizedProps,u=wc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ri,typeof l==`object`&&l&&(c=ka(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Cc(t,a,r,c),go=!1,f=t.memoizedState,a.state=f,To(t,r,a,i),wo();var p=t.memoizedState;o!==d||f!==p||go||e!==null&&e.dependencies!==null&&Da(e.dependencies)?(typeof s==`function`&&(bc(t,n,s,r),p=t.memoizedState),(u=go||Sc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Da(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Kc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=mo(t,e.child,null,i),t.child=mo(t,null,n,i)):Ic(e,t,n,i),t.memoizedState=a.state,e=t.child):e=dl(e,t,i),e}function Xc(e,t,n,r){return ga(),t.flags|=256,Ic(e,t,n,r),t.child}var Zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qc(e){return{baseLanes:e,cachePool:Xa()}}function $c(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function el(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Bo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(F){if(i?Fo(t):Ro(),(e=P)?(e=am(e,I),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra===null?null:{id:ia,overflow:aa},retryLane:536870912,hydrationErrors:null},n=qi(e),n.return=t,t.child=n,N=t,P=null)):e=null,e===null)throw fa(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Ro(),i=t.mode,a=nl({mode:`hidden`,children:a},i),r=Gi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Qc(n),r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(null,r)):(Fo(t),tl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return il(e,t,a,o,r,c,s,n)}return i?(Ro(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Hi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Gi(i,a,n,null),i.flags|=2):i=Hi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Vc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Qc(n):(a=i.cachePool,a===null?a=Xa():(s=R._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(e.child,r)):(Fo(t),n=e.child,e=n.sibling,n=Hi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function tl(e,t){return t=nl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function nl(e,t){return e=Bi(22,e,null,t),e.lanes=0,e}function rl(e,t,n){return mo(t,e.child,null,n),e=tl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function il(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Fo(t),t.flags&=-257,rl(e,t,c)):t.memoizedState===null?(Ro(),o=a.fallback,s=t.mode,a=nl({mode:`visible`,children:a.children},s),o=Gi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,mo(t,e.child,null,c),a=t.child,a.memoizedState=Qc(c),a.childLanes=$c(e,r,c),t.memoizedState=Zc,Vc(null,a)):(Ro(),t.child=e.child,t.flags|=128,null);if(Fo(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,va({value:a,source:null,stack:null})),rl(e,t,c)}if(Fc||Ea(e,t,c,!1),r=(c&e.childLanes)!==0,Fc||r){if(Oo.current!==null)return rl(e,t,c);if(r=K,r!==null&&(a=Dt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Fi(e,a),Pd(r,e,a),Pc;return om(o)||Kd(),rl(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,P=lm(o.nextSibling),N=t,F=!0,ua=null,I=!1,e!==null&&la(t,e),t=tl(t,a.children),t.flags|=0x8001000,t)}function al(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),wa(e.return,t,n)}function ol(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Uo(n)===null&&(t=e),e=e.sibling}return t}function sl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function cl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ll(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Bo.current;if(t.flags&128)return Vo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Vo(t,o),i===`backwards`&&e!==null?(cl(e),Ic(e,t,r,n),cl(e)):Ic(e,t,r,n),r=F?ea:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&al(e,n,t);else if(e.tag===19)al(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,cl(t)),sl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Uo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}sl(t,!0,n,null,a,r);break;case`together`:sl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),sl(t,!1,i,n,a,r)}return t.child}function ul(e,t,n){var r=t.pendingProps;return Sa(t,t.type,r.value),Ic(e,t,r.children,n),t.child}function dl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Ea(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Hi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Hi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function fl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Da(e)))}function pl(e,t,n){switch(t.tag){case 3:Fe(t,t.stateNode.containerInfo),Sa(t,R,e.memoizedState.cache),ga();break;case 27:case 5:Le(t);break;case 4:Fe(t,t.stateNode.containerInfo);break;case 10:Sa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Io(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Fo(t),t.flags|=128,null;r=Ea(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?el(e,t,n):(Fo(t),e=dl(e,t,n),e===null?null:e.sibling)}Fo(t);break;case 19:if(t.flags&128)return ll(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Ea(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ll(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Vo(t,Bo.current),r)break;return null;case 22:return t.lanes=0,Bc(e,t,n,t.pendingProps);case 24:Sa(t,R,e.memoizedState.cache)}return dl(e,t,n)}function ml(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Fc=!0;else{if(!fl(e,n)&&!(t.flags&128))return Fc=!1,pl(e,t,n);Fc=!!(e.flags&131072)}}else Fc=!1,F&&t.flags&1048576&&oa(t,ea,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=ro(t.elementType),t.type=e,typeof e==`function`)Vi(e)?(r=wc(e,r),t.tag=1,t=Yc(null,t,e,r,n)):(t.tag=0,t=qc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===de){t.tag=11,t=Lc(null,t,e,r,n);break e}if(a===me){t.tag=14,t=Rc(null,t,e,r,n);break e}if(a===ue){t.tag=10,t.type=e,t=ul(null,t,n);break e}}throw t=we(e)||e,Error(i(306,t,``))}}return t;case 0:return qc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=wc(r,t.pendingProps),Yc(e,t,r,a,n);case 3:e:{if(Fe(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,vo(e,t),To(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Sa(t,R,r),r!==o.cache&&Ta(t,[R],n,!0),wo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Xc(e,t,r,n);break e}if(r!==a){a=Xi(Error(i(424)),t),va(a),t=Xc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,P=lm(e.firstChild),N=t,F=!0,ua=null,I=!0,n=ho(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ga(),r===a){t=dl(e,t,n);break e}Ic(e,t,r,n)}t=t.child}return t;case 26:return Kc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:F||(t.stateNode=fp(t.type,t.pendingProps,Ne.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Le(t),e===null&&F&&(r=t.stateNode=hm(t.type,t.pendingProps,Ne.current),N=t,I=!0,a=P,Sp(t.type)?(um=a,P=lm(r.firstChild)):P=a),Ic(e,t,t.pendingProps.children,n),Kc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&F&&((a=r=P)&&(r=rm(r,t.type,t.pendingProps,I),r===null?a=!1:(t.stateNode=r,N=t,P=lm(r.firstChild),I=!1,a=!0)),a||fa(t)),Le(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=es(e,t,rs,null,null,n),sh._currentValue=a),Kc(e,t),Ic(e,t,r,n),t.child;case 6:return e===null&&F&&((e=n=P)&&(n=im(n,t.pendingProps,I),n===null?e=!1:(t.stateNode=n,N=t,P=null,e=!0)),e||fa(t)),null;case 13:return el(e,t,n);case 4:return Fe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=mo(t,null,r,n):Ic(e,t,r,n),t.child;case 11:return Lc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Kc(e,t),Ic(e,t,r,n),t.child;case 8:case 12:return Ic(e,t,t.pendingProps.children,n),t.child;case 10:return ul(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Oa(t),a=ka(a),r=r(a),t.flags|=1,Ic(e,t,r,n),t.child;case 14:return Rc(e,t,t.type,t.pendingProps,n);case 15:return zc(e,t,t.type,t.pendingProps,n);case 19:return ll(e,t,n);case 31:return Gc(e,t,n);case 22:return Bc(e,t,n,t.pendingProps);case 24:return Oa(t),r=ka(R),e===null?(a=Ja(),a===null&&(a=K,o=Pa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},_o(t),Sa(t,R,a)):((e.lanes&n)!==0&&(vo(e,t),To(t,null,null,n),wo()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Sa(t,R,r),r!==a.cache&&Ta(t,[R],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Sa(t,R,r))),Ic(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:F&&sa(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Kc(e,t),Ic(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function hl(e){e.flags|=4}function gl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw io=eo,Qa}}else e.flags&=-16777217}function _l(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw io=eo,Qa}}function vl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:xt(),e.lanes|=t,dd|=t)}function yl(e,t){if(!F)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function bl(e,t,n){var r=t.pendingProps;switch(ca(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ca(R),Ie(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ha(t)?hl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,_a())),H(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(hl(t),o===null?(H(t),gl(t,a,null,r,n)):(H(t),_l(t,o))):o?o===e.memoizedState?(H(t),t.flags&=-16777217):(hl(t),H(t),_l(t,o)):(e=e.memoizedProps,e!==r&&hl(t),H(t),gl(t,a,e,r,n)),null;case 27:if(Re(t),n=Ne.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),t.subtreeFlags&=-33554433,null}e=je.current,ha(t)?pa(t,e):(e=hm(a,r,n),t.stateNode=e,hl(t))}return H(t),t.subtreeFlags&=-33554433,null;case 5:if(Re(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),t.subtreeFlags&=-33554433,null}if(o=je.current,ha(t))pa(t,o);else{var s=lp(Ne.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Nt]=t,o[Pt]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&hl(t)}}return H(t),t.subtreeFlags&=-33554433,gl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Ne.current,ha(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=N,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Nt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||fa(t,!0)}else e=lp(e).createTextNode(r),e[Nt]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ha(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Nt]=t}else ga(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=_a(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(zo(t),t):(zo(t),null);if(t.flags&128)throw Error(i(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ha(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Nt]=t}else ga(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),a=!1}else a=_a(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(zo(t),t):(zo(t),null)}return zo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),vl(t,t.updateQueue),H(t),null);case 4:return Ie(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,H(t),null;case 10:return Ca(t.type),H(t),null;case 19:if(Ho(t),r=t.memoizedState,r===null)return H(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)yl(r,!1);else{if(od!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Uo(e),o!==null){for(t.flags|=128,yl(r,!1),e=o.updateQueue,t.updateQueue=e,vl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ui(n,e),n=n.sibling;return Vo(t,Bo.current&1|2),F&&M(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ze()>_d&&(t.flags|=128,a=!0,yl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Uo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,vl(t,e),yl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!F)return H(t),null}else 2*Ze()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,a=!0,yl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ze(),e.sibling=null,o=Bo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||F?Vo(t,o):(n=o,D(No,t),D(Bo,n),Po===null&&(Po=t)),F&&M(t,r.treeForkCount),e}return H(t),null;case 22:case 23:return zo(t),Mo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),n=t.updateQueue,n!==null&&vl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Ae(qa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ca(R),H(t),null;case 25:return null;case 30:return t.flags|=33554432,H(t),null}throw Error(i(156,t.tag))}function xl(e,t){switch(ca(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ca(R),Ie(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Re(t),null;case 31:if(t.memoizedState!==null){if(zo(t),t.alternate===null)throw Error(i(340));ga()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(zo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ga()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ho(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ie(),null;case 10:return Ca(t.type),null;case 22:case 23:return zo(t),Mo(),e!==null&&Ae(qa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ca(R),null;default:return null}}function Sl(e,t){switch(ca(t),t.tag){case 3:Ca(R),Ie();break;case 26:case 27:case 5:Re(t);break;case 4:Ie();break;case 31:t.memoizedState!==null&&zo(t);break;case 13:zo(t);break;case 19:Ho(t);break;case 10:Ca(t.type);break;case 22:case 23:zo(t),Mo(),e!==null&&Ae(qa);break;case 24:Ca(R)}}function Cl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function wl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Tl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Do(t,n)}catch(t){Z(e,e.return,t)}}}function El(e,t,n){n.props=wc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Dl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Ti(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Ol(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function kl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Al(e){for(var t=e.return;t!==null&&(Nl(t)&&em(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function jl(e){for(var t=e.return;t!==null&&(Nl(t)&&tm(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function Ml(e){return e.tag===5||e.tag===3||e.tag===27}function Nl(e){return e&&e.tag===7&&e.stateNode!==null}function Pl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Fl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Pt]=t}catch(t){Z(e,e.return,t)}}function Il(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Ll(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Il(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Rl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Dn)),kl(e,r),k=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Rl(e,t,n,r),e=e.sibling;e!==null;)Rl(e,t,n,r),e=e.sibling}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),kl(e,r),k=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Nt]=e,t[Pt]=n}catch(t){Z(e,e.return,t)}}var Vl=!1,Hl=null;function Ul(e){(e.tag===30||e.subtreeFlags&33554432)&&(Vl=!0)}var Wl=null;function Gl(){var e=Wl;return Wl=null,e}var Kl=0;function ql(e,t,n,r,i){return Kl=0,Jl(e.child,t,n,r,i)}function Jl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Vl=!0,Tp(o,Kl===0?t:t+`_`+Kl,n),Kl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Jl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Yl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Yl(e.child,t),e=e.sibling}function Xl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Xl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Di(t.default,t.share),t!==`none`&&(ql(e,n,t,null,!1)||Yl(e.child,!1))}e=e.sibling}}function Zl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Ti(r,n),a=Di(r.default,n.paired?r.share:r.enter);a===`none`?Xl(e):ql(e,i,a,null,!1)?(Xl(e),n.paired||t||Nd(e,r.onEnter)):Yl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e,t),e=e.sibling;else Xl(e)}function Ql(e){if(Hl!==null&&Hl.size!==0){var t=Hl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Di(n.default,n.share);if(a!==`none`&&(ql(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Yl(e.child,!1)),t.delete(r),t.size===0)break}}}Ql(e)}e=e.sibling}}}function $l(e){if(e.tag===30){var t=e.memoizedProps,n=Ti(t,e.stateNode),r=Hl===null?void 0:Hl.get(n),i=Di(t.default,r===void 0?t.exit:t.share);i!==`none`&&(ql(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Hl.delete(n),Nd(e,t.onShare)):Yl(e.child,!1)),Hl!==null&&Ql(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)$l(e),e=e.sibling;else Hl!==null&&Ql(e)}function eu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ti(t,e.stateNode);t=Di(t.default,t.update),e.flags&=-5,t!==`none`&&ql(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&eu(e);e=e.sibling}}function tu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Yl(e.child,!1))}tu(e)}e=e.sibling}}function nu(e){if(e.tag===30)e.stateNode.paired=null,Yl(e.child,!1),tu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)nu(e),e=e.sibling;else tu(e)}function ru(e){for(e=e.child;e!==null;)e.tag===30?Yl(e.child,!1):e.subtreeFlags&33554432&&ru(e),e=e.sibling}function iu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Kl<a.length){var l=a[Kl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Kl===0?n:n+`_`+Kl,i),s&&e.flags&4||(Wl===null&&(Wl=[]),Wl.push(c,Kl===0?r:r+`_`+Kl,t.memoizedProps)),Kl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:iu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function au(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Ti(n,r),a=Di(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Kl=0,i=iu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&au(e,t);e=e.sibling}}var ou=!1,U=!1,su=!1,cu=!1,lu=typeof WeakSet==`function`?WeakSet:Set,uu=null,du=!1,fu=!1,pu=!1,mu=!1;function hu(e,t,n){if(e=e.containerInfo,sp=gh,e=ti(e),ni(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,uu=t,t=n?9270:1024;uu!==null;){if(e=uu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&$l(r[a]);if(e.alternate===null&&e.flags&2)n&&Ul(e),gu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&$l(r),gu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Ul(e),gu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,uu=r):(n&&eu(e),gu(n))}}Hl=null}function gu(e){for(;uu!==null;){var t=uu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=wc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Ti(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Di(a.default,a.update),a!==`none`&&ql(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,uu=r;break}uu=t.return}}function _u(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Iu(e,n),r&4&&Cl(5,n);break;case 1:if(Iu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=wc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Tl(n),r&512&&Dl(n,n.return);break;case 3:if(Iu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Do(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Bl(n);case 26:case 5:Iu(e,n),t===null&&r&4&&Pl(n),r&512&&Dl(n,n.return);break;case 12:Iu(e,n);break;case 31:Iu(e,n),r&4&&Tu(e,n);break;case 13:Iu(e,n),r&4&&Eu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||ou,!r){var a=t!==null&&t.memoizedState!==null||U;t=ou,i=U,ou=r,(U=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Ru(e,n,r)):Iu(e,n),ou=t,U=i}break;case 30:Iu(e,n),r&512&&Dl(n,n.return);break;case 7:r&512&&Dl(n,n.return);default:Iu(e,n)}}function vu(e,t){for(e=e.child;e!==null;)yu(e,t),e=e.sibling}function yu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}bu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,k=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&vu(e,t);break;default:vu(e,t)}}function bu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:yu(n,r);break e;case 22:n.memoizedState===null&&bu(n,r);break e;default:bu(n,r)}}e=e.sibling}}function xu(e){var t=e.alternate;t!==null&&(e.alternate=null,xu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Vt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,Su=!1;function Cu(e,t,n){for(n=n.child;n!==null;)wu(e,t,n),n=n.sibling}function wu(e,t,n){if(st&&typeof st.onCommitFiberUnmount==`function`)try{st.onCommitFiberUnmount(ot,n)}catch{}switch(n.tag){case 26:U||Ol(n,t),Cu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!U&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:U||Ol(n,t),jl(n);var r=W,i=Su;Sp(n.type)&&(W=n.stateNode,Su=!1),Cu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),W=r,Su=i;break;case 5:U||Ol(n,t),jl(n);case 6:if(n.tag===6&&jl(n),r=W,i=Su,W=null,Cu(e,t,n),W=r,Su=i,W!==null){if(Su)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode),k=!0}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode),k=!0}catch(e){Z(n,t,e)}}break;case 18:W!==null&&(Su?(e=W,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(W,n.stateNode));break;case 4:r=W,i=Su,W=n.stateNode.containerInfo,Su=!0,Cu(e,t,n),W=r,Su=i;break;case 0:case 11:case 14:case 15:wl(2,n,t),U||wl(4,n,t),Cu(e,t,n);break;case 1:U||(Ol(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&El(n,t,r)),Cu(e,t,n);break;case 21:Cu(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,Cu(e,t,n),U=r;break;case 30:Ol(n,t),Cu(e,t,n);break;case 7:U||Ol(n,t),Cu(e,t,n);break;default:Cu(e,t,n)}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Du(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new lu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new lu),t;default:throw Error(i(435,e.tag))}}function Ou(e,t){var n=Du(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function ku(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){W=l.stateNode,Su=!1;break e}break;case 5:W=l.stateNode,Su=!1;break e;case 3:case 4:W=l.stateNode.containerInfo,Su=!0;break e}l=l.return}if(W===null)throw Error(i(160));wu(s,c,o),W=null,Su=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ju(t,e,n),t=t.sibling}var Au=null;function ju(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}ku(t,e,n),Mu(e),a&4&&(wl(3,e,e.return),Cl(3,e),wl(5,e,e.return));break;case 1:ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),a&64&&ou&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Au,ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(ou)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[zt]||r[Nt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[Nt]=e,Kt(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Nt]=e,Kt(r),t=r}e.stateNode=t}}else ou||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Fl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||U||t.parentNode.removeChild(t)):a.count--,n===null?ou||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),r!==null&&a&4&&Fl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=su,su=!1,ku(t,e,n),su=o,Mu(e),a&512&&(U||r===null||Ol(r,r.return)),e.flags&32){t=e.stateNode;try{yn(t,``),k=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Fl(e,t,r===null?t:r.memoizedProps)),a&1024&&(cu=!0);break;case 6:if(ku(t,e,n),Mu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,k=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(k=!1,Wm=null,o=Au,Au=bm(t.containerInfo),ku(t,e,n),Au=o,Mu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}cu&&(cu=!1,Nu(e)),k=!1;break;case 4:a=su,su=ou,r=nn(),o=Au,Au=bm(e.stateNode.containerInfo),ku(t,e,n),Mu(e),Au=o,k&&fu&&(pu=!0),k=r,su=a;break;case 12:ku(t,e,n),Mu(e);break;case 31:ku(t,e,n),Mu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 13:ku(t,e,n),Mu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Ze()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=ou,l=U,u=su;ou=c||o,su=u||o,U=l||s,ku(t,e,n),U=l,su=u,ou=c,Mu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||ou||U||(t=s||U,n=ou,r=U,ou=o||ou,U=t,Lu(e,2),ou=n,U=r),!o&&su||vu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ou(e,n))));break;case 19:ku(t,e,n),Mu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 30:a&512&&(U||r===null||Ol(r,r.return)),a=nn(),o=fu,s=(n&335544064)===n,c=e.memoizedProps,fu=s&&Di(c.default,c.update)!==`none`,ku(t,e,n),Mu(e),s&&r!==null&&k&&(e.flags|=4),fu=o,k=a;break;case 21:break;case 7:a&512&&(U||r===null||Ol(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:ku(t,e,n),Mu(e)}}function Mu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Il(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Nl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Ml(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;zl(e,Ll(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(yn(l,``),n.flags&=-33),zl(e,Ll(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Rl(e,Ll(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Nu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Nu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Pu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Fu(t,e),t=t.sibling;else au(t,!1)}function Fu(e,t){var n=e.alternate;if(n===null)Zl(e,!1);else switch(e.tag){case 3:if(mu=du=!1,Gl(),Pu(t,e),!du&&!pu){if(e=Wl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),mu=!0}Wl=null;break;case 5:Pu(t,e);break;case 4:r=du,du=!1,Pu(t,e),du&&(pu=!0),du=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Pu(t,e):Zl(e,!1));break;case 30:r=du,i=Gl(),du=!1,Pu(t,e),du&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Ti(a,o),o=Ti(n.memoizedProps,o);var s=Di(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Kl=0,t=iu(e,n,t,o,s,a,!0),Kl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Wl=i):i!==null&&(i.push.apply(i,Wl),Wl=i),du=e.flags&32?!0:r;break;default:Pu(t,e)}}function Iu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_u(e,t.alternate,t),t=t.sibling}function Lu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:wl(4,n,n.return),Lu(n,r);break;case 1:Ol(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&El(n,n.return,i),Lu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Ol(n,n.return),n.tag!==5&&n.tag!==27||jl(n),Lu(n,r);break;case 6:jl(n);break;case 26:Ol(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||U||i.parentNode.removeChild(i),Lu(n,r);break;case 22:n.memoizedState===null&&Lu(n,r);break;case 30:Ol(n,n.return),Lu(n,r);break;case 7:Ol(n,n.return);default:Lu(n,r)}e=e.sibling}}function Ru(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Ru(i,a,n),Cl(4,a);break;case 1:if(Ru(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Eo(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Tl(a),Dl(a,a.return);break;case 27:n&2&&Bl(a);case 5:a.tag!==5&&a.tag!==27||Al(a),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 6:Al(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||ou||Km(bm(c.ownerDocument),a.type,c),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 12:Ru(i,a,n);break;case 31:Ru(i,a,n),s&&o&4&&Tu(i,a);break;case 13:Ru(i,a,n),s&&o&4&&Eu(i,a);break;case 22:a.memoizedState===null&&Ru(i,a,n),Dl(a,a.return);break;case 30:Ru(i,a,n),Dl(a,a.return);break;case 7:Dl(a,a.return);default:Ru(i,a,n)}t=t.sibling}}function zu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Fa(n))}function Bu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Fa(e))}function Vu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Hu(e,t,n,r),t=t.sibling;else i&&ru(t)}function Hu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&nu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Vu(e,t,n,r),a&2048&&Cl(9,t);break;case 1:Vu(e,t,n,r);break;case 3:Vu(e,t,n,r),i&&mu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Fa(a)));break;case 12:if(a&2048){Vu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Vu(e,t,n,r);break;case 31:case 13:Vu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&nu(t),o._visibility&2?Vu(e,t,n,r):(o._visibility|=2,Uu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&nu(s),o._visibility&2?Vu(e,t,n,r):Wu(e,t)),a&2048&&zu(s,t);break;case 24:Vu(e,t,n,r),a&2048&&Bu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Yl(a.child,!0),Yl(t.child,!0))),Vu(e,t,n,r);break;default:Vu(e,t,n,r)}}function Uu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Uu(a,o,s,c,i),Cl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Uu(a,o,s,c,i)):u._visibility&2?Uu(a,o,s,c,i):Wu(a,o),i&&l&2048&&zu(o.alternate,o);break;case 24:Uu(a,o,s,c,i),i&&l&2048&&Bu(o.alternate,o);break;default:Uu(a,o,s,c,i)}t=t.sibling}}function Wu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Wu(n,r),i&2048&&zu(r.alternate,r);break;case 24:Wu(n,r),i&2048&&Bu(r.alternate,r);break;default:Wu(n,r)}t=t.sibling}}var Gu=8192;function Ku(e,t,n){if(e.subtreeFlags&Gu)for(e=e.child;e!==null;)qu(e,t,n),e=e.sibling}function qu(e,t,n){switch(e.tag){case 26:Ku(e,t,n),e.flags&Gu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Au,e.memoizedState,e.memoizedProps));break;case 5:Ku(e,t,n),e.flags&Gu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Au;Au=bm(e.stateNode.containerInfo),Ku(e,t,n),Au=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Gu,Gu=16777216,Ku(e,t,n),Gu=r):Ku(e,t,n));break;case 30:if((e.flags&Gu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Hl===null&&(Hl=new Map),Hl.set(r,i)}Ku(e,t,n);break;default:Ku(e,t,n)}}function Ju(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Yu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Xu(e),e=e.sibling}function Xu(e){switch(e.tag){case 0:case 11:case 15:Yu(e),e.flags&2048&&wl(9,e,e.return);break;case 3:case 12:Yu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Zu(e)):Yu(e);break;default:Yu(e)}}function Zu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:wl(8,t,t.return),Zu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Zu(t));break;default:Zu(t)}e=e.sibling}}function Qu(e,t){for(;uu!==null;){var n=uu;switch(n.tag){case 0:case 11:case 15:wl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Fa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,uu=r;else for(n=e;uu!==null;){r=uu;var i=r.sibling,a=r.return;if(xu(r),r===n){uu=null;break}if(i!==null){i.return=a,uu=i;break}uu=a}}}var $u={getCacheForType:function(e){var t=ka(R),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ka(R).controller.signal}},ed=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,td=null,nd=!1,rd=!1,id=!1,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return G&2&&J!==0?J&-J:T.T===null?At():Pf()}function Md(){if(ud===0){if(!(J&536870912)||F){var e=mt;mt<<=1,!(mt&3932160)&&(mt=262144),ud=e}else ud=536870912}return e=No.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Ti(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,J,ud,!1)),Ct(e,n),G&2&&e===K||(e===K&&(!(G&2)&&(cd|=n),od===4&&Rd(e,J,ud,!1)),Ef(e))}function Fd(e,t,n){if(G&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||vt(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){rd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(id&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,a=4;break e}o=pd,pd=a,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!nd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=hd+300-Ze(),10<a)){if(Rd(r,t,ud,!nd),_t(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,nd,o,`Throttled`,-0,0),a);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,nd,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Dn},Hl=null,qu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Ze():(a&4194048)===a?gd-Ze():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Yr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=yt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-lt(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Tt(e,n,t)}function zd(){return G&6?!0:(Df(0,!1),!1)}function Bd(){if(q!==null){if(Y===0)var e=q.return;else e=q,xa=ba=null,os(e),so=null,co=0,e=q;for(;e!==null;)Sl(e.alternate,e),e=e.return;q=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),K=e,q=n=Hi(e.current,null),J=t,Y=0,td=null,nd=!1,rd=vt(e,t),id=!1,dd=ud=ld=cd=sd=od=0,pd=fd=null,md=!1,ad=yt(e,t),Mi(),n}function Hd(e,t){z=null,T.H=gc,t===Za||t===$a?(t=ao(),Y=3):t===Qa?(t=ao(),Y=4):Y=t===Pc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,td=t,q===null&&(od=1,Oc(e,Xi(t,e.current)))}function Ud(){var e=No.current;return e===null?!0:(J&4194048)===J?Po===null:(J&62914560)===J||J&536870912?e===Po:!1}function Wd(){var e=T.H;return T.H=gc,e===null?gc:e}function Gd(){var e=T.A;return T.A=$u,e}function Kd(){od=4,nd||(J&4194048)!==J&&No.current!==null||(rd=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||K===null||Rd(K,J,ud,!1)}function qd(e,t,n){var r=G;G|=2;var i=Wd(),a=Gd();(K!==e||J!==t)&&(vd=null,Vd(e,t)),t=!1;var o=od;e:do try{if(Y!==0&&q!==null){var s=q,c=td;switch(Y){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:No.current===null&&(t=!0);var l=Y;if(Y=0,td=null,$d(e,s,c,l),n&&rd){o=0;break e}break;default:l=Y,Y=0,td=null,$d(e,s,c,l)}}Jd(),o=od;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,xa=ba=null,G=r,T.H=i,T.A=a,q===null&&(K=null,J=0,Mi()),o}function Jd(){for(;q!==null;)Zd(q)}function Yd(e,t){var n=G;G|=2;var r=Wd(),a=Gd();K!==e||J!==t?(vd=null,_d=Ze()+500,Vd(e,t)):rd=vt(e,t);e:do try{if(Y!==0&&q!==null){t=q;var o=td;t:switch(Y){case 1:Y=0,td=null,$d(e,t,o,1);break;case 2:case 9:if(to(o)){Y=0,td=null,Qd(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),Ef(e)},o.then(t,t);break e;case 3:Y=7;break e;case 4:Y=5;break e;case 7:to(o)?(Y=0,td=null,Qd(t)):(Y=0,td=null,$d(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Ym(s):c.stateNode.complete){Y=0,td=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,ef(u))}break t}}Y=0,td=null,$d(e,t,o,5);break;case 6:Y=0,td=null,$d(e,t,o,6);break;case 8:Bd(),od=6;break e;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return xa=ba=null,T.H=r,T.A=a,G=n,q===null?(K=null,J=0,Mi(),od):0}function Xd(){for(;q!==null&&!Ye();)Zd(q)}function Zd(e){var t=ml(e.alternate,e,ad);e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Jc(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=Jc(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:os(t);var r=t;r===N&&(F?(ma(r),r.tag===5&&r.stateNode!=null&&(P=r.stateNode)):(ma(r),F=!0));default:Sl(n,t),t=q=Ui(t,ad),t=ml(n,t,ad)}e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function $d(e,t,n,r){xa=ba=null,os(t),so=null,co=0;var i=t.return;try{if(Nc(e,i,t,n,J)){od=1,Oc(e,Xi(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;od=1,Oc(e,Xi(n,e.current)),q=null;return}t.flags&32768?(F||r===1?e=!0:rd||J&536870912?e=!1:(nd=e=!0,(r===2||r===9||r===3||r===6)&&(r=No.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,nd);return}e=t.return;var n=bl(t.alternate,t,ad);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);od===0&&(od=5)}function tf(e,t){do{var n=xl(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);od=6,q=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===K&&(q=K=null,J=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=ji,wt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ra(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(tt,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Vl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=T.T,T.T=null,i=E.p,E.p=2,a=G,G|=4;try{hu(e,t,n)}finally{G=a,E.p=i,T.T=r}}X=1,Vl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Fu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=T.T,T.T=null;var i=E.p;E.p=2;var a=G;G|=4;try{fu=pu=!1,ju(t,e,n),n=cp;var o=ti(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ei(s.ownerDocument.documentElement,s)){if(c!==null&&ni(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=$r(s,h),v=$r(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{G=a,E.p=i,T.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=T.T,T.T=null;var r=E.p;E.p=2;var i=G;G|=4;try{_u(e,t.alternate,t)}finally{G=i,E.p=r,T.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Xe();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),kt(r),n=n.stateNode,st&&typeof st.onCommitFiberRoot==`function`)try{st.onCommitFiberRoot(ot,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=T.T,a=E.p,E.p=2,T.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{T.T=n,E.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Fa(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=kt(Sd),r=T.T,a=E.p;try{E.p=32>n?32:n,T.T=null,n=wd,wd=null;var o=bd,s=Sd;if(X=0,xd=bd=null,Sd=0,G&6)throw Error(i(331));var c=G;if(G|=4,Xu(o.current),Hu(o,o.current,s,n),G=c,Df(0,!1),st&&typeof st.onPostCommitFiberRoot==`function`)try{st.onPostCommitFiberRoot(ot,o)}catch{}return!0}finally{E.p=a,T.T=r,uf(e,t)}}function pf(e,t,n){t=Xi(n,t),t=Ac(e.stateNode,t,2),e=bo(e,t,2),e!==null&&(Ct(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Xi(n,e),n=jc(2),r=bo(t,n,2),r!==null&&(Mc(n,r,t,e),Ct(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new ed;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(id=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(od===4||od===3&&(J&62914560)===J&&300>Ze()-hd?G&2?ld|=n:Vd(e,0):ld|=n,dd===J&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=xt()),e=Fi(e,t),e!==null&&(Ct(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return qe(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-lt(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=J,a=_t(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||vt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ze(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-lt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=bt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=_t(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Je(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||vt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Je(r),kt(n)){case 2:case 8:n=et;break;case 32:n=tt;break;case 268435456:n=rt;break;default:n=tt}return r=jf.bind(null,e),n=qe(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Je(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=J;return r=_t(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ze()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){G&6?qe($e,Of):kf()})}function Pf(){if(Tf===0){var e=Va;e===0&&(e=pt,pt<<=1,!(pt&261888)&&(pt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:En(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Pt]||null).action),o=r.submitter;o&&(t=(t=o[Pt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new qn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);nc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),nc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<Si.length;Lf++){var Rf=Si[Lf];Ci(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Ci(mi,`onAnimationEnd`),Ci(hi,`onAnimationIteration`),Ci(gi,`onAnimationStart`),Ci(`dblclick`,`onDoubleClick`),Ci(`focusin`,`onFocus`),Ci(`focusout`,`onBlur`),Ci(_i,`onTransitionRun`),Ci(vi,`onTransitionStart`),Ci(yi,`onTransitionCancel`),Ci(bi,`onTransitionEnd`),Zt(`onMouseEnter`,[`mouseout`,`mouseover`]),Zt(`onMouseLeave`,[`mouseout`,`mouseover`]),Zt(`onPointerEnter`,[`pointerout`,`pointerover`]),Zt(`onPointerLeave`,[`pointerout`,`pointerover`]),Xt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Xt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Xt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Xt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Xt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Xt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Oi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Oi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[O];n===void 0&&(n=t[O]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Jt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Ln||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Ht(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}Pn(function(){var r=a,i=kn(n),s=[];e:{var c=xi.get(e);if(c!==void 0){var l=qn,u=e;switch(e){case`keypress`:if(Un(n)===0)break e;case`keydown`:case`keyup`:l=dr;break;case`focusin`:u=`focus`,l=nr;break;case`focusout`:u=`blur`,l=nr;break;case`beforeblur`:case`afterblur`:l=nr;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=er;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=tr;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=mr;break;case mi:case hi:case gi:l=rr;break;case bi:l=hr;break;case`scroll`:case`scrollend`:l=Yn;break;case`wheel`:l=gr;break;case`copy`:case`cut`:case`paste`:l=ir;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=fr;break;case`submit`:l=pr;break;case`toggle`:case`beforetoggle`:l=_r}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Fn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==On&&(u=n.relatedTarget||n.fromElement)&&(Ht(u)||u[Ft]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Ht(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=er,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=fr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Wt(c),h=l==null?u:Wt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Ht(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?ne(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?Wt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Lr;else if(jr(c)){if(Rr)_=qr;else{_=Gr;var v=Wr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Cn(r.elementType)&&(_=Lr):_=Kr;if(_&&=_(e,r)){Mr(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?Wt(r):window,e){case`focusin`:(jr(v)||v.contentEditable===`true`)&&(ii=v,ai=r,oi=null);break;case`focusout`:oi=ai=ii=null;break;case`mousedown`:si=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:si=!1,ci(s,n,i);break;case`selectionchange`:if(ri)break;case`keydown`:case`keyup`:ci(s,n,i)}var y;if(yr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Dr?Tr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(Sr&&n.locale!==`ko`&&(Dr||b!==`onCompositionStart`?b===`onCompositionEnd`&&Dr&&(y=Hn()):(zn=i,Bn=`value`in zn?zn.value:zn.textContent,Dr=!0)),v=Jf(r,b),0<v.length&&(b=new ar(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=Er(n),y!==null&&(b.data=y)))),(y=xr?Or(e,n):kr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new ar(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Fn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Fn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Fn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Fn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||yn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&yn(e,``+r);else return;break;case`className`:an(e,`class`,r);break;case`tabIndex`:an(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:an(e,n,r);break;case`style`:Sn(e,r,o);return;case`data`:if(t!==`object`){an(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=En(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=En(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Dn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=En(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),rn(e,`popover`,r);break;case`xlinkActuate`:A(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:A(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:A(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:A(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:A(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:A(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:A(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:A(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:A(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:rn(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=wn.get(n)||n,rn(e,n,r);else return}k=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:Sn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)yn(e,r);else if(typeof r==`number`||typeof r==`bigint`)yn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Dn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Yt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Pt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}k=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):rn(e,n,r)}return}k=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}mn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&gn(e,!!r,n,!0):gn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}vn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(Cn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(k=!0),o=m;break;case`name`:m!==f&&(k=!0),a=m;break;case`checked`:m!==f&&(k=!0),u=m;break;case`defaultChecked`:m!==f&&(k=!0),d=m;break;case`value`:m!==f&&(k=!0),s=m;break;case`defaultValue`:m!==f&&(k=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}pn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(k=!0),p=o;break;case`defaultValue`:o!==l&&(k=!0),c=o;break;case`multiple`:o!==l&&(k=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?gn(e,!!n,n?[]:``,!1):gn(e,!!n,t,!0)):gn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(k=!0),p=a;break;case`defaultValue`:a!==o&&(k=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}_n(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(k=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Cn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Nt]=r,n[Pt]=t,np(n,e,t),Kt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[zt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:w({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Ht(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ne(n,a,C),t===null?t=!1:(h(t,!0,S,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ne(r,a,C),t===null?t=!1:(h(t,!0,te,a,r),a=x,ee=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Vt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[zt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Dn&&(e.onclick=null),Vt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Vt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=E.d;E.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Ut(e);t!==null&&t.tag===5&&t.type===`form`?ic(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=fn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Kt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+fn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+fn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+fn(n.imageSizes)+`"]`)):i+=`[href="`+fn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=w({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Bt]=!0,o.onload=o.onerror=function(){qt(o)}),Kt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+fn(r)+`"][href="`+fn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=w({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Kt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Gt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=w({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Kt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Gt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=w({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Kt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Gt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=w({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Kt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Ne.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Gt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Gt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Gt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+fn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return w({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Bt]){r.loading=1;return}}else t=e.createElement(`link`),t[Bt]=!0,t.onload=t.onerror=qt.bind(null,t),np(t,`link`,n),Kt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+fn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+fn(n.href)+`"]`);if(r)return t.instance=r,Kt(r),r;var a=w({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Kt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Kt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Kt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Kt(a),a):(r=n,(a=vm.get(o))&&(r=w({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Kt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[zt]||a[Nt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Kt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Kt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:ue,Provider:null,Consumer:null,_currentValue:Ee,_currentValue2:Ee,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=St(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=St(0),this.hiddenUpdates=St(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Bi(3,null,null,t),e.current=a,a.stateNode=e,t=Pa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},_o(a),e}function uh(e){return e?e=Ri:Ri}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=yo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=bo(e,r,t),n!==null&&(Pd(n,e,t),xo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Fi(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Ot(t);var n=Fi(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=2,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function vh(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=8,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ut(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=gt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-lt(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(G&6)&&(_d=Ze()+500,Df(0,!1))}}break;case 31:case 13:s=Fi(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=kn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Ht(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Qe()){case $e:return 2;case et:return 8;case tt:case nt:return 32;case rt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ut(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Ht(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,jt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,jt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);On=r,n.target.dispatchEvent(r),On=null}else return t=Ut(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ut(n);a!==null&&(e.splice(t,3),t-=3,nc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Pt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Pt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Ft]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=At();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));E.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:T,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{ot=Jh.inject(qh),st=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Tc,s=Ec,c=Dc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Ft]=t.current,Wf(e),new Wh(t)},e.hydrateRoot=function(e,t,n){if(!a(e))throw Error(i(299));var r=!1,o=``,s=Tc,c=Ec,l=Dc,u=null;return n!=null&&(!0===n.unstable_strictMode&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(u=n.formState)),t=lh(e,1,!0,t,n??null,r,o,u,s,c,l,Uh),t.context=uh(null),n=t.current,r=jd(),r=Ot(r),o=yo(r),o.callback=null,bo(n,o,r),n=r,t.current.lanes=n,Ct(t,n),Ef(t),e[Ft]=t.current,Wf(e),new Gh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u());m();var v=g();function y(){return y=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},y.apply(null,arguments)}var b;(function(e){e.Pop=`POP`,e.Push=`PUSH`,e.Replace=`REPLACE`})(b||={});var x=`popstate`;function ee(e){e===void 0&&(e={});function t(e,t){let{pathname:n,search:r,hash:i}=e.location;return w(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)}function n(e,t){return typeof t==`string`?t:re(t)}return ae(t,n,null,e)}function S(e,t){if(e===!1||e==null)throw Error(t)}function te(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function C(){return Math.random().toString(36).substr(2,8)}function ne(e,t){return{usr:e.state,key:e.key,idx:t}}function w(e,t,n,r){return n===void 0&&(n=null),y({pathname:typeof e==`string`?e:e.pathname,search:``,hash:``},typeof t==`string`?ie(t):t,{state:n,key:t&&t.key||r||C()})}function re(e){let{pathname:t=`/`,search:n=``,hash:r=``}=e;return n&&n!==`?`&&(t+=n.charAt(0)===`?`?n:`?`+n),r&&r!==`#`&&(t+=r.charAt(0)===`#`?r:`#`+r),t}function ie(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function ae(e,t,n,r){r===void 0&&(r={});let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=b.Pop,c=null,l=u();l??(l=0,o.replaceState(y({},o.state,{idx:l}),``));function u(){return(o.state||{idx:null}).idx}function d(){s=b.Pop;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=b.Push;let r=w(h.location,e,t);n&&n(r,e),l=u()+1;let d=ne(r,l),f=h.createHref(r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=b.Replace;let r=w(h.location,e,t);n&&n(r,e),l=u();let i=ne(r,l),d=h.createHref(r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){let t=i.location.origin===`null`?i.location.href:i.location.origin,n=typeof e==`string`?e:re(e);return n=n.replace(/ $/,`%20`),S(t,`No window.location.(origin|href) available to create URL for href: `+n),new URL(n,t)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(x,d),c=e,()=>{i.removeEventListener(x,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}var oe;(function(e){e.data=`data`,e.deferred=`deferred`,e.redirect=`redirect`,e.error=`error`})(oe||={});function se(e,t,n){return n===void 0&&(n=`/`),ce(e,t,n,!1)}function ce(e,t,n,r){let i=Te((typeof t==`string`?ie(t):t).pathname||`/`,n);if(i==null)return null;let a=le(e);de(a);let o=null,s=we(i);for(let e=0;o==null&&e<a.length;++e)o=xe(a[e],s,r);return o}function le(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r=``);let i=(e,i,a)=>{let o={relativePath:a===void 0?e.path||``:a,caseSensitive:e.caseSensitive===!0,childrenIndex:i,route:e};o.relativePath.startsWith(`/`)&&(S(o.relativePath.startsWith(r),`Absolute route path "`+o.relativePath+`" nested under path "`+r+`" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),o.relativePath=o.relativePath.slice(r.length));let s=D([r,o.relativePath]),c=n.concat(o);e.children&&e.children.length>0&&(S(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "`+s+`".`),le(e.children,t,c,s)),(e.path!=null||e.index)&&t.push({path:s,score:ye(s,e.index),routesMeta:c})};return e.forEach((e,t)=>{var n;if(e.path===``||!((n=e.path)!=null&&n.includes(`?`)))i(e,t);else for(let n of ue(e.path))i(e,t,n)}),t}function ue(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=ue(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function de(e){e.sort((e,t)=>e.score===t.score?be(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var fe=/^:[\w-]+$/,pe=3,me=2,he=1,ge=10,_e=-2,ve=e=>e===`*`;function ye(e,t){let n=e.split(`/`),r=n.length;return n.some(ve)&&(r+=_e),t&&(r+=me),n.filter(e=>!ve(e)).reduce((e,t)=>e+(fe.test(t)?pe:t===``?he:ge),r)}function be(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function xe(e,t,n){n===void 0&&(n=!1);let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u=Se({path:s.relativePath,caseSensitive:s.caseSensitive,end:c},l),d=s.route;if(!u&&c&&n&&!r[r.length-1].route.index&&(u=Se({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!u)return null;Object.assign(i,u.params),o.push({params:i,pathname:D([a,u.pathname]),pathnameBase:je(D([a,u.pathnameBase])),route:d}),u.pathnameBase!==`/`&&(a=D([a,u.pathnameBase]))}return o}function Se(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=Ce(e.path,e.caseSensitive,e.end),i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,t,n)=>{let{paramName:r,isOptional:i}=t;if(r===`*`){let e=s[n]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let c=s[n];return e[r]=i&&!c?void 0:(c||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Ce(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),te(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "`+e+`" will be treated as if it were "`+e.replace(/\*$/,`/*`)+'" because the `*` character must always follow a `/` in the pattern. To get rid of this warning, please change the route path to "'+e.replace(/\*$/,`/*`)+`".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n)=>(r.push({paramName:t,isOptional:n!=null}),n?`/?([^\\/]+)?`:`/([^\\/]+)`));return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function we(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return te(!1,`The URL path "`+e+`" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent encoding (`+t+`).`),e}}function Te(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function T(e,t){t===void 0&&(t=`/`);let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?ie(e):e,a;return n?(n=Ae(n),a=n.startsWith(`/`)?E(n.substring(1),`/`):E(n,t)):a=t,{pathname:a,search:Me(r),hash:Ne(i)}}function E(e,t){let n=t.replace(/\/+$/,``).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Ee(e,t,n,r){return`Cannot include a '`+e+"' character in a manually specified `to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the `to."+n+'` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.'}function De(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Oe(e,t){let n=De(e);return t?n.map((e,t)=>t===n.length-1?e.pathname:e.pathnameBase):n.map(e=>e.pathnameBase)}function ke(e,t,n,r){r===void 0&&(r=!1);let i;typeof e==`string`?i=ie(e):(i=y({},e),S(!i.pathname||!i.pathname.includes(`?`),Ee(`?`,`pathname`,`search`,i)),S(!i.pathname||!i.pathname.includes(`#`),Ee(`#`,`pathname`,`hash`,i)),S(!i.search||!i.search.includes(`#`),Ee(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=T(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Ae=e=>e.replace(/\/\/+/g,`/`),D=e=>Ae(e.join(`/`)),je=e=>e.replace(/\/+$/,``).replace(/^\/*/,`/`),Me=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Ne=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e;function Pe(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}var Fe=[`post`,`put`,`patch`,`delete`];new Set(Fe);var Ie=[`get`,...Fe];new Set(Ie);function Le(){return Le=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Le.apply(null,arguments)}var Re=_.createContext(null),ze=_.createContext(null),Be=_.createContext(null),Ve=_.createContext(null),He=_.createContext({outlet:null,matches:[],isDataRoute:!1}),Ue=_.createContext(null);function We(e,t){let{relative:n}=t===void 0?{}:t;!Ge()&&S(!1);let{basename:r,navigator:i}=_.useContext(Be),{hash:a,pathname:o,search:s}=Ze(e,{relative:n}),c=o;return r!==`/`&&(c=o===`/`?r:D([r,o])),i.createHref({pathname:c,search:s,hash:a})}function Ge(){return _.useContext(Ve)!=null}function Ke(){return!Ge()&&S(!1),_.useContext(Ve).location}function qe(e){_.useContext(Be).static||_.useLayoutEffect(e)}function Je(){let{isDataRoute:e}=_.useContext(He);return e?ft():Ye()}function Ye(){!Ge()&&S(!1);let e=_.useContext(Re),{basename:t,future:n,navigator:r}=_.useContext(Be),{matches:i}=_.useContext(He),{pathname:a}=Ke(),o=JSON.stringify(Oe(i,n.v7_relativeSplatPath)),s=_.useRef(!1);return qe(()=>{s.current=!0}),_.useCallback(function(n,i){if(i===void 0&&(i={}),!s.current)return;if(typeof n==`number`){r.go(n);return}let c=ke(n,JSON.parse(o),a,i.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:D([t,c.pathname])),(i.replace?r.replace:r.push)(c,i.state,i)},[t,r,o,a,e])}function Xe(){let{matches:e}=_.useContext(He),t=e[e.length-1];return t?t.params:{}}function Ze(e,t){let{relative:n}=t===void 0?{}:t,{future:r}=_.useContext(Be),{matches:i}=_.useContext(He),{pathname:a}=Ke(),o=JSON.stringify(Oe(i,r.v7_relativeSplatPath));return _.useMemo(()=>ke(e,JSON.parse(o),a,n===`path`),[e,o,a,n])}function Qe(e,t){return $e(e,t)}function $e(e,t,n,r){!Ge()&&S(!1);let{navigator:i}=_.useContext(Be),{matches:a}=_.useContext(He),o=a[a.length-1],s=o?o.params:{};o&&o.pathname;let c=o?o.pathnameBase:`/`;o&&o.route;let l=Ke(),u;if(t){var d;let e=typeof t==`string`?ie(t):t;!(c===`/`||(d=e.pathname)!=null&&d.startsWith(c))&&S(!1),u=e}else u=l;let f=u.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=se(e,{pathname:p}),h=it(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},s,e.params),pathname:D([c,i.encodeLocation?i.encodeLocation(e.pathname).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:D([c,i.encodeLocation?i.encodeLocation(e.pathnameBase).pathname:e.pathnameBase])})),a,n,r);return t&&h?_.createElement(Ve.Provider,{value:{location:Le({pathname:`/`,search:``,hash:``,state:null,key:`default`},u),navigationType:b.Pop}},h):h}function et(){let e=dt(),t=Pe(e)?e.status+` `+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null;return _.createElement(_.Fragment,null,_.createElement(`h2`,null,`Unexpected Application Error!`),_.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?_.createElement(`pre`,{style:{padding:`0.5rem`,backgroundColor:`rgba(200,200,200, 0.5)`}},n):null,null)}var tt=_.createElement(et,null),nt=class extends _.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error(`React Router caught the following error during render`,e,t)}render(){return this.state.error===void 0?this.props.children:_.createElement(He.Provider,{value:this.props.routeContext},_.createElement(Ue.Provider,{value:this.state.error,children:this.props.component}))}};function rt(e){let{routeContext:t,match:n,children:r}=e,i=_.useContext(Re);return i&&i.static&&i.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=n.route.id),_.createElement(He.Provider,{value:t},r)}function it(e,t,n,r){if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var i;if(!n)return null;if(n.errors)e=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let a=e,o=n?.errors;if(o!=null){let e=a.findIndex(e=>e.route.id&&o?.[e.route.id]!==void 0);!(e>=0)&&S(!1),a=a.slice(0,Math.min(a.length,e+1))}let s=!1,c=-1;if(n&&r&&r.v7_partialHydration)for(let e=0;e<a.length;e++){let t=a[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(c=e),t.route.id){let{loaderData:e,errors:r}=n,i=t.route.loader&&e[t.route.id]===void 0&&(!r||r[t.route.id]===void 0);if(t.route.lazy||i){s=!0,a=c>=0?a.slice(0,c+1):[a[0]];break}}}return a.reduceRight((e,r,i)=>{let l,u=!1,d=null,f=null;n&&(l=o&&r.route.id?o[r.route.id]:void 0,d=r.route.errorElement||tt,s&&(c<0&&i===0?(mt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),u=!0,f=null):c===i&&(u=!0,f=r.route.hydrateFallbackElement||null)));let p=t.concat(a.slice(0,i+1)),m=()=>{let t;return t=l?d:u?f:r.route.Component?_.createElement(r.route.Component,null):r.route.element?r.route.element:e,_.createElement(rt,{match:r,routeContext:{outlet:e,matches:p,isDataRoute:n!=null},children:t})};return n&&(r.route.ErrorBoundary||r.route.errorElement||i===0)?_.createElement(nt,{location:n.location,revalidation:n.revalidation,component:d,error:l,children:m(),routeContext:{outlet:null,matches:p,isDataRoute:!0}}):m()},null)}var at=function(e){return e.UseBlocker=`useBlocker`,e.UseRevalidator=`useRevalidator`,e.UseNavigateStable=`useNavigate`,e}(at||{}),ot=function(e){return e.UseBlocker=`useBlocker`,e.UseLoaderData=`useLoaderData`,e.UseActionData=`useActionData`,e.UseRouteError=`useRouteError`,e.UseNavigation=`useNavigation`,e.UseRouteLoaderData=`useRouteLoaderData`,e.UseMatches=`useMatches`,e.UseRevalidator=`useRevalidator`,e.UseNavigateStable=`useNavigate`,e.UseRouteId=`useRouteId`,e}(ot||{});function st(e){let t=_.useContext(Re);return!t&&S(!1),t}function ct(e){let t=_.useContext(ze);return!t&&S(!1),t}function lt(e){let t=_.useContext(He);return!t&&S(!1),t}function ut(e){let t=lt(e),n=t.matches[t.matches.length-1];return!n.route.id&&S(!1),n.route.id}function dt(){let e=_.useContext(Ue),t=ct(ot.UseRouteError),n=ut(ot.UseRouteError);return e===void 0?t.errors?.[n]:e}function ft(){let{router:e}=st(at.UseNavigateStable),t=ut(ot.UseNavigateStable),n=_.useRef(!1);return qe(()=>{n.current=!0}),_.useCallback(function(r,i){i===void 0&&(i={}),n.current&&(typeof r==`number`?e.navigate(r):e.navigate(r,Le({fromRouteId:t},i)))},[e,t])}var pt={};function mt(e,t,n){!t&&!pt[e]&&(pt[e]=!0)}var ht=(e,t,n)=>(``+t+e+n,void 0);function gt(e,t){e?.v7_startTransition===void 0&&ht(`v7_startTransition`,"React Router will begin wrapping state updates in `React.startTransition` in v7",`https://reactrouter.com/v6/upgrading/future#v7_starttransition`),e?.v7_relativeSplatPath!==void 0||t&&t.v7_relativeSplatPath!==void 0||ht(`v7_relativeSplatPath`,`Relative route resolution within Splat routes is changing in v7`,`https://reactrouter.com/v6/upgrading/future#v7_relativesplatpath`),t&&(t.v7_fetcherPersist===void 0&&ht(`v7_fetcherPersist`,`The persistence behavior of fetchers is changing in v7`,`https://reactrouter.com/v6/upgrading/future#v7_fetcherpersist`),t.v7_normalizeFormMethod===void 0&&ht(`v7_normalizeFormMethod`,"Casing of `formMethod` fields is being normalized to uppercase in v7",`https://reactrouter.com/v6/upgrading/future#v7_normalizeformmethod`),t.v7_partialHydration===void 0&&ht(`v7_partialHydration`,"`RouterProvider` hydration behavior is changing in v7",`https://reactrouter.com/v6/upgrading/future#v7_partialhydration`),t.v7_skipActionErrorRevalidation===void 0&&ht(`v7_skipActionErrorRevalidation`,"The revalidation behavior after 4xx/5xx `action` responses is changing in v7",`https://reactrouter.com/v6/upgrading/future#v7_skipactionerrorrevalidation`))}function _t(e){S(!1)}function vt(e){let{basename:t=`/`,children:n=null,location:r,navigationType:i=b.Pop,navigator:a,static:o=!1,future:s}=e;Ge()&&S(!1);let c=t.replace(/^\/*/,`/`),l=_.useMemo(()=>({basename:c,navigator:a,static:o,future:Le({v7_relativeSplatPath:!1},s)}),[c,s,a,o]);typeof r==`string`&&(r=ie(r));let{pathname:u=`/`,search:d=``,hash:f=``,state:p=null,key:m=`default`}=r,h=_.useMemo(()=>{let e=Te(u,c);return e==null?null:{location:{pathname:e,search:d,hash:f,state:p,key:m},navigationType:i}},[c,u,d,f,p,m,i]);return h==null?null:_.createElement(Be.Provider,{value:l},_.createElement(Ve.Provider,{children:n,value:h}))}function yt(e){let{children:t,location:n}=e;return Qe(xt(t),n)}var bt=function(e){return e[e.pending=0]=`pending`,e[e.success=1]=`success`,e[e.error=2]=`error`,e}(bt||{});new Promise(()=>{}),_.Component;function xt(e,t){t===void 0&&(t=[]);let n=[];return _.Children.forEach(e,(e,r)=>{if(!_.isValidElement(e))return;let i=[...t,r];if(e.type===_.Fragment){n.push.apply(n,xt(e.props.children,i));return}e.type!==_t&&S(!1),e.props.index&&e.props.children&&S(!1);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,loader:e.props.loader,action:e.props.action,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=xt(e.props.children,i)),n.push(a)}),n}function St(){return St=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},St.apply(null,arguments)}function Ct(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function wt(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Tt(e,t){return e.button===0&&(!t||t===`_self`)&&!wt(e)}function Et(e){return e===void 0&&(e=``),new URLSearchParams(typeof e==`string`||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(e=>[n,e]):[[n,r]])},[]))}function Dt(e,t){let n=Et(e);return t&&t.forEach((e,r)=>{n.has(r)||t.getAll(r).forEach(e=>{n.append(r,e)})}),n}var Ot=[`onClick`,`relative`,`reloadDocument`,`replace`,`state`,`target`,`to`,`preventScrollReset`,`viewTransition`],kt=[`aria-current`,`caseSensitive`,`className`,`end`,`style`,`to`,`viewTransition`,`children`],At=`6`;try{window.__reactRouterVersion=At}catch{}var jt=_.createContext({isTransitioning:!1}),Mt=_.startTransition;function Nt(e){let{basename:t,children:n,future:r,window:i}=e,a=_.useRef();a.current??=ee({window:i,v5Compat:!0});let o=a.current,[s,c]=_.useState({action:o.action,location:o.location}),{v7_startTransition:l}=r||{},u=_.useCallback(e=>{l&&Mt?Mt(()=>c(e)):c(e)},[c,l]);return _.useLayoutEffect(()=>o.listen(u),[o,u]),_.useEffect(()=>gt(r),[r]),_.createElement(vt,{basename:t,children:n,location:s.location,navigationType:s.action,navigator:o,future:r})}var Pt=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Ft=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,O=_.forwardRef(function(e,t){let{onClick:n,relative:r,reloadDocument:i,replace:a,state:o,target:s,to:c,preventScrollReset:l,viewTransition:u}=e,d=Ct(e,Ot),{basename:f}=_.useContext(Be),p,m=!1;if(typeof c==`string`&&Ft.test(c)&&(p=c,Pt))try{let e=new URL(window.location.href),t=c.startsWith(`//`)?new URL(e.protocol+c):new URL(c),n=Te(t.pathname,f);t.origin===e.origin&&n!=null?c=n+t.search+t.hash:m=!0}catch{}let h=We(c,{relative:r}),g=Bt(c,{replace:a,state:o,target:s,preventScrollReset:l,relative:r,viewTransition:u});function v(e){n&&n(e),e.defaultPrevented||g(e)}return _.createElement(`a`,St({},d,{href:p||h,onClick:m||i?n:v,ref:t,target:s}))}),It=_.forwardRef(function(e,t){let{"aria-current":n=`page`,caseSensitive:r=!1,className:i=``,end:a=!1,style:o,to:s,viewTransition:c,children:l}=e,u=Ct(e,kt),d=Ze(s,{relative:u.relative}),f=Ke(),p=_.useContext(ze),{navigator:m,basename:h}=_.useContext(Be),g=p!=null&&Ht(d)&&c===!0,v=m.encodeLocation?m.encodeLocation(d).pathname:d.pathname,y=f.pathname,b=p&&p.navigation&&p.navigation.location?p.navigation.location.pathname:null;r||(y=y.toLowerCase(),b=b?b.toLowerCase():null,v=v.toLowerCase()),b&&h&&(b=Te(b,h)||b);let x=v!==`/`&&v.endsWith(`/`)?v.length-1:v.length,ee=y===v||!a&&y.startsWith(v)&&y.charAt(x)===`/`,S=b!=null&&(b===v||!a&&b.startsWith(v)&&b.charAt(v.length)===`/`),te={isActive:ee,isPending:S,isTransitioning:g},C=ee?n:void 0,ne;ne=typeof i==`function`?i(te):[i,ee?`active`:null,S?`pending`:null,g?`transitioning`:null].filter(Boolean).join(` `);let w=typeof o==`function`?o(te):o;return _.createElement(O,St({},u,{"aria-current":C,className:ne,ref:t,style:w,to:s,viewTransition:c}),typeof l==`function`?l(te):l)}),Lt;(function(e){e.UseScrollRestoration=`useScrollRestoration`,e.UseSubmit=`useSubmit`,e.UseSubmitFetcher=`useSubmitFetcher`,e.UseFetcher=`useFetcher`,e.useViewTransitionState=`useViewTransitionState`})(Lt||={});var Rt;(function(e){e.UseFetcher=`useFetcher`,e.UseFetchers=`useFetchers`,e.UseScrollRestoration=`useScrollRestoration`})(Rt||={});function zt(e){let t=_.useContext(Re);return!t&&S(!1),t}function Bt(e,t){let{target:n,replace:r,state:i,preventScrollReset:a,relative:o,viewTransition:s}=t===void 0?{}:t,c=Je(),l=Ke(),u=Ze(e,{relative:o});return _.useCallback(t=>{if(Tt(t,n)){t.preventDefault();let n=r===void 0?re(l)===re(u):r;c(e,{replace:n,state:i,preventScrollReset:a,relative:o,viewTransition:s})}},[l,c,u,r,i,n,e,a,o,s])}function Vt(e){let t=_.useRef(Et(e)),n=_.useRef(!1),r=Ke(),i=_.useMemo(()=>Dt(r.search,n.current?null:t.current),[r.search]),a=Je();return[i,_.useCallback((e,t)=>{let r=Et(typeof e==`function`?e(i):e);n.current=!0,a(`?`+r,t)},[a,i])]}function Ht(e,t){t===void 0&&(t={});let n=_.useContext(jt);n??S(!1);let{basename:r}=zt(Lt.useViewTransitionState),i=Ze(e,{relative:t.relative});if(!n.isTransitioning)return!1;let a=Te(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Te(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Se(i.pathname,o)!=null||Se(i.pathname,a)!=null}var Ut=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function Wt(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:Ut(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var Gt=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},Kt=e=>{let t=Gt(e);return t.charAt(0).toUpperCase()+t.slice(1)},qt=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},Jt={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function Yt(e){return e!=null}function Xt(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??Jt.width,a=e.size??e.height??Jt.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?qt(...c):qt(`lucide`,...s,...c),u=t.strokeWidth??Jt[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??Jt.width)/Number(t.size??t.width??Jt.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(Jt).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&Yt(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&Yt(t.width)&&{[r(`width`)]:t.width},...`height`in t&&Yt(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function Zt(e,t={}){return Xt(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var Qt=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},$t=(0,_.createContext)({}),en=()=>(0,_.useContext)($t),tn=(0,_.forwardRef)(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:v=`currentColor`,className:y=``}=en()??{},b=Qt(d),[x,ee,S=[]]=Zt(u,{color:e??v,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:qt(y,s),hasA11yProp:b,attributes:d});return(0,_.createElement)(x,{ref:f,...ee},[...S.map(([e,t])=>(0,_.createElement)(e,t)),...Array.isArray(c)?c:[c]])});function k(e,t=[],n=[]){let r=typeof e==`string`?Wt(e,t,n):e,i=(0,_.forwardRef)(({className:e,...t},n)=>(0,_.createElement)(tn,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=Kt(r.name)),i}var nn={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};nn.node;var rn=k(nn),an={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};an.node;var A=k(an),on={name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]};on.node;var sn=k(on),cn={name:`at-sign`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8`,key:`7n84p3`}]]};cn.node;var ln=k(cn),un={name:`book-open`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`,key:`1hjely`}]]};un.node;var dn=k(un),fn={name:`bot`,size:24,node:[[`path`,{d:`M12 8V4H8`,key:`hb8ula`}],[`rect`,{width:`16`,height:`12`,x:`4`,y:`8`,rx:`2`,key:`enze0r`}],[`path`,{d:`M2 14h2`,key:`vft8re`}],[`path`,{d:`M20 14h2`,key:`4cs60a`}],[`path`,{d:`M15 13v2`,key:`1xurst`}],[`path`,{d:`M9 13v2`,key:`rq6x2g`}]]};fn.node;var pn=k(fn),mn={name:`boxes`,size:24,node:[[`path`,{d:`M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z`,key:`1qlbk4`}],[`path`,{d:`m7 16.5-4.74-2.85`,key:`1o9zyk`}],[`path`,{d:`m7 16.5 5-3`,key:`va8pkn`}],[`path`,{d:`M7 16.5v5.17`,key:`jnp8gn`}],[`path`,{d:`M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z`,key:`5rf302`}],[`path`,{d:`m17 16.5-5-3`,key:`8arw3v`}],[`path`,{d:`m17 16.5 4.74-2.85`,key:`8rfmw`}],[`path`,{d:`M17 16.5v5.17`,key:`k6z78m`}],[`path`,{d:`M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z`,key:`l0qva1`}],[`path`,{d:`M12 8 7.26 5.15`,key:`1vbdud`}],[`path`,{d:`m12 8 4.74-2.85`,key:`3rx089`}],[`path`,{d:`M12 13.5V8`,key:`1io7kd`}]]};mn.node;var hn=k(mn),gn={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};gn.node;var _n=k(gn),vn={name:`code-xml`,size:24,node:[[`path`,{d:`m18 16 4-4-4-4`,key:`1inbqp`}],[`path`,{d:`m6 8-4 4 4 4`,key:`15zrgr`}],[`path`,{d:`m14.5 4-5 16`,key:`e7oirm`}]],aliases:[`code-2`]};vn.node;var yn=k(vn),bn={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]};bn.node;var xn=k(bn),Sn={name:`eye`,size:24,node:[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,key:`1nclc0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};Sn.node;var Cn=k(Sn),wn={name:`heart`,size:24,node:[[`path`,{d:`M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`,key:`mvr1a0`}]]};wn.node;var Tn=k(wn),En={name:`layout-list`,size:24,node:[[`rect`,{width:`7`,height:`7`,x:`3`,y:`3`,rx:`1`,key:`1g98yp`}],[`rect`,{width:`7`,height:`7`,x:`3`,y:`14`,rx:`1`,key:`1bb6yr`}],[`path`,{d:`M14 4h7`,key:`3xa0d5`}],[`path`,{d:`M14 9h7`,key:`1icrd9`}],[`path`,{d:`M14 15h7`,key:`1mj8o2`}],[`path`,{d:`M14 20h7`,key:`11slyb`}]]};En.node;var Dn=k(En),On={name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]};On.node;var kn=k(On),An={name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]};An.node;var jn=k(An),Mn={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};Mn.node;var Nn=k(Mn),Pn={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};Pn.node;var Fn=k(Pn),In={name:`sliders-horizontal`,size:24,node:[[`path`,{d:`M10 5H3`,key:`1qgfaw`}],[`path`,{d:`M12 19H3`,key:`yhmn1j`}],[`path`,{d:`M14 3v4`,key:`1sua03`}],[`path`,{d:`M16 17v4`,key:`1q0r14`}],[`path`,{d:`M21 12h-9`,key:`1o4lsq`}],[`path`,{d:`M21 19h-5`,key:`1rlt1p`}],[`path`,{d:`M21 5h-7`,key:`1oszz2`}],[`path`,{d:`M8 10v4`,key:`tgpxqk`}],[`path`,{d:`M8 12H3`,key:`a7s4jb`}]]};In.node;var Ln=k(In),Rn={name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]};Rn.node;var zn=k(Rn),Bn={name:`terminal`,size:24,node:[[`path`,{d:`M12 19h8`,key:`baeox8`}],[`path`,{d:`m4 17 6-6-6-6`,key:`1yngyt`}]]};Bn.node;var Vn=k(Bn),Hn={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};Hn.node;var Un=k(Hn),Wn=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),Gn=o(((e,t)=>{t.exports=Wn()})),j=Gn();function Kn({className:e=`h-7 w-7`}){return(0,j.jsxs)(`svg`,{viewBox:`0 0 32 32`,className:e,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`M16 2.5 28 9.25v13.5L16 29.5 4 22.75V9.25Z`,fill:`hsl(var(--foreground))`}),(0,j.jsx)(`path`,{d:`m11 12 4 4-4 4M17 20.5h5`,fill:`none`,stroke:`hsl(var(--background))`,strokeWidth:`2.4`,strokeLinecap:`round`,strokeLinejoin:`round`})]})}function qn(){return(0,j.jsxs)(O,{to:`/`,className:`flex items-center gap-2.5 font-semibold tracking-tight`,"aria-label":`CoderGallery home`,children:[(0,j.jsx)(Kn,{}),(0,j.jsx)(`span`,{className:`text-[17px]`,children:`CoderGallery`})]})}var Jn=new Set,Yn=()=>document.documentElement.classList.contains(`dark`);function Xn(){return{dark:(0,_.useSyncExternalStore)(e=>(Jn.add(e),()=>Jn.delete(e)),Yn,()=>!0),toggle:()=>{let e=!Yn();document.documentElement.classList.toggle(`dark`,e);try{localStorage.setItem(`cg-theme`,e?`dark`:`light`)}catch{}Jn.forEach(e=>e())}}}var Zn=`thecodergallery/web`,Qn=`https://github.com/${Zn}`,$n=`cg-gh-stars`,er=36e5;function tr(e){if(e<1e3)return String(e);let t=e/1e3;return`${t>=10?Math.round(t):t.toFixed(1).replace(/\.0$/,``)}K`}function nr(){try{let e=JSON.parse(localStorage.getItem($n)||`null`);if(e&&e.repo===`thecodergallery/web`&&Date.now()-e.t<er)return e.n}catch{}return null}function rr(){let[e,t]=(0,_.useState)(null);return(0,_.useEffect)(()=>{let e=nr();if(e!==null)return t(e);let n=!0;return fetch(`https://api.github.com/repos/${Zn}`,{headers:{Accept:`application/vnd.github+json`}}).then(e=>e.ok?e.json():Promise.reject()).then(e=>{let r=Number(e.stargazers_count);if(Number.isFinite(r)){try{localStorage.setItem($n,JSON.stringify({repo:Zn,n:r,t:Date.now()}))}catch{}n&&t(r)}}).catch(()=>{}),()=>{n=!1}},[]),e}function ir({size:e=16}){return(0,j.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 16 16`,fill:`currentColor`,"aria-hidden":`true`,children:(0,j.jsx)(`path`,{d:`M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z`})})}function ar(){return(0,j.jsx)(`svg`,{width:`13`,height:`13`,viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,children:(0,j.jsx)(`path`,{d:`M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5z`})})}function or({className:e=``}){let t=rr(),n=t&&t>=50?tr(t):`Star`;return(0,j.jsxs)(`a`,{href:Qn,target:`_blank`,rel:`noreferrer`,className:`group inline-flex h-9 items-center gap-2 rounded-full border border-line-subtle px-3 text-[13.5px] font-medium text-fg-2 transition hover:border-line-strong hover:bg-raised hover:text-foreground ${e}`,"aria-label":t?`Star CoderGallery on GitHub (${t} stars)`:`Star CoderGallery on GitHub`,children:[(0,j.jsx)(ir,{}),(0,j.jsx)(`span`,{className:`h-3.5 w-px bg-[hsl(var(--line-subtle))]`,"aria-hidden":`true`}),(0,j.jsxs)(`span`,{className:`inline-flex items-center gap-1 tabular-nums`,children:[(0,j.jsx)(`span`,{className:`text-fg-3 transition group-hover:text-[#e3b341]`,children:(0,j.jsx)(ar,{})}),n]})]})}var sr=[{label:`Components`,to:`/components`},{label:`Learn`,to:`/learn`},{label:`Playground`,to:`/playground`},{label:`Blog`,to:`/blog/`,external:!0}],cr=`https://instagram.com/codergallery`;function lr(){let{dark:e,toggle:t}=Xn();return(0,j.jsx)(`button`,{onClick:t,className:`grid h-9 w-9 place-items-center rounded-full text-fg-2 transition hover:bg-raised hover:text-foreground`,"aria-label":e?`Switch to light mode`:`Switch to dark mode`,children:e?(0,j.jsx)(zn,{size:17}):(0,j.jsx)(jn,{size:17})})}function ur(){let[e,t]=(0,_.useState)(!1),{pathname:n}=Ke();(0,_.useEffect)(()=>{t(!1)},[n]);let r=({isActive:e})=>`rounded-full px-3.5 py-2 text-[14.5px] transition ${e?`bg-[color:var(--h-sunk)] text-foreground`:`text-fg-2 hover:text-foreground`}`;return(0,j.jsxs)(`header`,{className:`fixed inset-x-0 top-3 z-50 px-3 sm:top-4`,children:[(0,j.jsxs)(`nav`,{className:`glass-nav mx-auto flex h-14 max-w-[1160px] items-center justify-between rounded-full pl-5 pr-2`,"aria-label":`Main`,children:[(0,j.jsx)(qn,{}),(0,j.jsx)(`div`,{className:`hidden items-center gap-1 md:flex`,children:sr.map(e=>e.external?(0,j.jsx)(`a`,{href:e.to,className:`rounded-full px-3.5 py-2 text-[14.5px] text-fg-2 transition hover:text-foreground`,children:e.label},e.to):(0,j.jsx)(It,{to:e.to,className:r,children:e.label},e.to))}),(0,j.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[(0,j.jsx)(or,{}),(0,j.jsx)(lr,{}),(0,j.jsx)(`a`,{href:cr,target:`_blank`,rel:`noreferrer`,className:`btn-primary hidden !min-h-[40px] !px-4 !py-2 !text-[14px] sm:inline-flex`,children:`Follow @codergallery`}),(0,j.jsx)(`button`,{className:`grid h-10 w-10 place-items-center rounded-full md:hidden`,onClick:()=>t(e=>!e),"aria-label":`Open menu`,"aria-expanded":e,children:e?(0,j.jsx)(Un,{size:20}):(0,j.jsx)(kn,{size:20})})]})]}),e&&(0,j.jsxs)(`div`,{className:`glass-nav mx-auto mt-2 max-w-[1160px] rounded-3xl p-3 md:hidden`,children:[sr.map(e=>e.external?(0,j.jsx)(`a`,{href:e.to,className:`block rounded-2xl px-4 py-3 text-lg`,children:e.label},e.to):(0,j.jsx)(It,{to:e.to,className:`block rounded-2xl px-4 py-3 text-lg`,children:e.label},e.to)),(0,j.jsx)(`a`,{href:`https://instagram.com/codergallery`,target:`_blank`,rel:`noreferrer`,className:`btn-primary mt-2 w-full`,children:`Follow @codergallery`})]})]})}var dr=`.aurora {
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
`,fr=`import './Aurora.css';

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
`,pr=`.border-beam {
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
`,mr=`import './BorderBeam.css';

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
`,hr=`.click-spark {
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
`,gr=`import { useEffect, useRef } from 'react';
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
`,_r=`.dock {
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
`,vr=`import { useRef } from 'react';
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
`,yr=`.grid-beams {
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
`,br=`import { useEffect, useMemo, useRef, useState } from 'react';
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
`,xr=`.liquid-gradient {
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
`,Sr=`import { useEffect, useRef } from 'react';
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
`,Cr=`.magnet {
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
`,wr=`import { useEffect, useRef } from 'react';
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
`,Tr=`.particle-field {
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
`,Er=`import { useEffect, useRef } from 'react';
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
`,Dr=`.rotating-text {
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
`,Or=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';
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
`,kr=`.scramble-text {
  display: inline-block;
  font-variant-numeric: tabular-nums;
  white-space: pre-wrap;
}
`,Ar=`import { useCallback, useEffect, useRef, useState } from 'react';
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
`,jr=`.scroll-highlight {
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
`,Mr=`import { useEffect, useRef } from 'react';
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
`,Nr=`.shiny-text {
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
`,Pr=`import './ShinyText.css';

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
`,Fr=`.split-text {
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
`,Ir=`import { useEffect, useRef, useState } from 'react';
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
`,Lr=`.spotlight-card {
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
`,Rr=`import { useRef } from 'react';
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
`,zr=`.tilt-card-wrap {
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
`,Br=`import { useRef } from 'react';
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
`,Vr=`.velocity-marquee {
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
`,Hr=`import { useEffect, useRef } from 'react';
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
`,Ur=`/**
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
`,Wr=`/**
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
`,Gr=`import { useEffect, useRef } from 'react';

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
`,Kr=`import { useRef } from 'react';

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
`,qr=`import { useEffect, useMemo, useRef, useState } from 'react';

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
`,Jr=`import { useEffect, useRef } from 'react';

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
`,Yr=`import { useEffect, useRef } from 'react';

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
`,Xr=`import { useEffect, useRef } from 'react';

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
`,Zr=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';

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
`,Qr=`import { useCallback, useEffect, useRef, useState } from 'react';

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
`,$r=`import { useEffect, useRef } from 'react';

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
`,ei=`/**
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
`,ti=`import { useEffect, useRef, useState } from 'react';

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
`,ni=`import { useRef } from 'react';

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
`,ri=`import { useRef, useState } from 'react';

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
`,ii=`import { useEffect, useRef } from 'react';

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
`,ai=`import type { CSSProperties, ReactNode } from 'react';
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
`,oi=`import type { CSSProperties, ReactNode } from 'react';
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
`,si=`import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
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
`,ci=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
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
`,li=`import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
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
`,ui=`import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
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
`,di=`import { useEffect, useRef, type ReactNode } from 'react';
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
`,fi=`import { useEffect, useRef, type ReactNode } from 'react';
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
`,pi=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';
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
`,mi=`import { useCallback, useEffect, useRef, useState, type ElementType } from 'react';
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
`,hi=`import { useEffect, useRef, type CSSProperties, type ElementType, type RefObject } from 'react';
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
`,gi=`import type { CSSProperties } from 'react';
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
`,_i=`import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';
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
`,vi=`import { useRef, type CSSProperties, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';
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
`,yi=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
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
`,bi=`import { useEffect, useRef, type ReactNode } from 'react';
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
`,xi=`import type { CSSProperties, ReactNode } from 'react';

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
`,Si=`import type { CSSProperties, ReactNode } from 'react';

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
`,Ci=`import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';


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
`,wi=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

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
`,Ti=`import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';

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
`,Ei=`import { useEffect, useRef, type ReactNode } from 'react';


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
`,Di=`import { useEffect, useRef, type ReactNode } from 'react';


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
`,Oi=`import { useEffect, useRef, type ReactNode } from 'react';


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
`,ki=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';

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
`,Ai=`import { useCallback, useEffect, useRef, useState, type ElementType } from 'react';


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
`,ji=`import { useEffect, useRef, type CSSProperties, type ElementType, type RefObject } from 'react';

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
`,Mi=`import type { CSSProperties } from 'react';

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
`,Ni=`import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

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
`,Pi=`import { useRef, type CSSProperties, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';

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
`,Fi=`import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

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
`,Ii=`import { useEffect, useRef, type ReactNode } from 'react';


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
`,Li={categories:[`Backgrounds`,`Text Animations`,`Cards & UI`,`Scroll & Cursor`],items:[{slug:`liquid-gradient`,name:`Liquid Gradient`,file:`LiquidGradient`,category:`Backgrounds`,isNew:!0,tagline:`A flowing, film-grain gradient painted on the GPU. Follows the cursor like liquid.`},{slug:`particle-field`,name:`Particle Field`,file:`ParticleField`,category:`Backgrounds`,isNew:!0,tagline:`A living constellation: particles drift, link up and scatter away from the cursor.`},{slug:`grid-beams`,name:`Grid Beams`,file:`GridBeams`,category:`Backgrounds`,isNew:!0,tagline:`A blueprint grid with beams of light racing along its lines. Pure CSS.`},{slug:`aurora`,name:`Aurora`,file:`Aurora`,category:`Backgrounds`,tagline:`Soft, slowly drifting colour light for hero sections. Pure CSS, zero JavaScript cost.`},{slug:`split-text`,name:`Split Text`,file:`SplitText`,category:`Text Animations`,tagline:`Letters rise into place, one by one, as the heading scrolls into view.`},{slug:`shiny-text`,name:`Shiny Text`,file:`ShinyText`,category:`Text Animations`,tagline:`A light sweep glides across your text, perfect for badges and CTAs.`},{slug:`scramble-text`,name:`Scramble Text`,file:`ScrambleText`,category:`Text Animations`,isNew:!0,tagline:`Text that decrypts itself out of random glyphs, on scroll, on hover, or both.`},{slug:`rotating-text`,name:`Rotating Text`,file:`RotatingText`,category:`Text Animations`,isNew:!0,tagline:`Cycles through words with a staggered letter roll and a smooth width change.`},{slug:`spotlight-card`,name:`Spotlight Card`,file:`SpotlightCard`,category:`Cards & UI`,tagline:`A card with a soft glow and border light that follow your cursor.`},{slug:`tilt-card`,name:`Tilt Card`,file:`TiltCard`,category:`Cards & UI`,isNew:!0,tagline:`A 3D card that tilts toward the cursor with a moving glare.`},{slug:`border-beam`,name:`Border Beam`,file:`BorderBeam`,category:`Cards & UI`,isNew:!0,tagline:`A card whose border carries a travelling beam of light.`},{slug:`dock`,name:`Dock`,file:`Dock`,category:`Cards & UI`,isNew:!0,tagline:`A macOS-style dock: icons swell as the cursor passes, with labels on hover.`},{slug:`magnet`,name:`Magnet`,file:`Magnet`,category:`Scroll & Cursor`,tagline:`Buttons and icons that lean toward the cursor, then spring back.`},{slug:`click-spark`,name:`Click Spark`,file:`ClickSpark`,category:`Scroll & Cursor`,tagline:`Bursts of sparks wherever you click. Canvas based, idle when nothing moves.`},{slug:`velocity-marquee`,name:`Velocity Marquee`,file:`VelocityMarquee`,category:`Scroll & Cursor`,isNew:!0,tagline:`An endless marquee that speeds up and flips direction with your scroll.`},{slug:`scroll-highlight`,name:`Scroll Highlight`,file:`ScrollHighlight`,category:`Scroll & Cursor`,isNew:!0,tagline:`A paragraph that lights up word by word as you scroll through it.`}]};function Ri({colors:e=[`#FF8A3D`,`#FF3D8B`,`#7C5CFF`],speed:t=1,blur:n=80,opacity:r=.65,className:i=``,children:a}){return(0,j.jsxs)(`div`,{className:`aurora ${i}`,style:{"--aurora-blur":`${n}px`,"--aurora-opacity":r},children:[(0,j.jsx)(`div`,{className:`aurora__layer`,"aria-hidden":`true`,children:e.slice(0,3).map((e,n)=>(0,j.jsx)(`span`,{className:`aurora__blob aurora__blob--${n+1}`,style:{background:e,animationDuration:`${(16+n*5)/t}s`}},n))}),a&&(0,j.jsx)(`div`,{className:`aurora__content`,children:a})]})}function zi({children:e,colors:t=[`#FF8A3D`,`#FF3D8B`],duration:n=4,borderWidth:r=1.5,radius:i=20,className:a=``}){return(0,j.jsxs)(`div`,{className:`border-beam ${a}`,style:{"--bb-c1":t[0],"--bb-c2":t[1]||t[0],"--bb-duration":`${n}s`,"--bb-width":`${r}px`,"--bb-radius":`${i}px`},children:[(0,j.jsx)(`span`,{className:`border-beam__spin`,"aria-hidden":`true`}),(0,j.jsx)(`div`,{className:`border-beam__content`,children:e})]})}function Bi({children:e,sparkColor:t=`#FF8A3D`,sparkSize:n=12,sparkRadius:r=22,sparkCount:i=8,duration:a=450,className:o=``}){let s=(0,_.useRef)(null),c=(0,_.useRef)(null),l=(0,_.useRef)([]),u=(0,_.useRef)(0),d=(0,_.useRef)({});d.current={sparkColor:t,sparkSize:n,sparkRadius:r,duration:a},(0,_.useEffect)(()=>{let e=s.current,t=c.current,n=()=>{let n=window.devicePixelRatio||1,{width:r,height:i}=e.getBoundingClientRect();t.width=Math.round(r*n),t.height=Math.round(i*n),t.style.width=`${r}px`,t.style.height=`${i}px`},r=new ResizeObserver(n);return r.observe(e),n(),()=>{r.disconnect(),cancelAnimationFrame(u.current)}},[]);let f=e=>{let t=c.current;if(!t)return;let n=t.getContext(`2d`),r=window.devicePixelRatio||1,{sparkColor:i,sparkSize:a,sparkRadius:o,duration:s}=d.current;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,t.width,t.height),n.setTransform(r,0,0,r,0,0),n.strokeStyle=i,n.lineWidth=2,n.lineCap=`round`,l.current=l.current.filter(t=>{let r=(e-t.start)/s;if(r>=1)return!1;let i=r*(2-r),c=i*o,l=a*(1-i),u=Math.cos(t.angle),d=Math.sin(t.angle);return n.globalAlpha=1-r*.6,n.beginPath(),n.moveTo(t.x+c*u,t.y+c*d),n.lineTo(t.x+(c+l)*u,t.y+(c+l)*d),n.stroke(),!0}),n.globalAlpha=1,u.current=l.current.length?requestAnimationFrame(f):0};return(0,j.jsxs)(`div`,{ref:s,onClick:e=>{let t=s.current.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top,a=performance.now();for(let e=0;e<i;e++)l.current.push({x:n,y:r,start:a,angle:2*Math.PI*e/i});u.current||=requestAnimationFrame(f)},className:`click-spark ${o}`,children:[(0,j.jsx)(`canvas`,{ref:c,className:`click-spark__canvas`,"aria-hidden":`true`}),e]})}function Vi({items:e=[],baseSize:t=48,magnification:n=78,distance:r=140,className:i=``}){let a=(0,_.useRef)([]),o=e=>{if(e>r)return t;let i=Math.cos(e/r*(Math.PI/2));return t+(n-t)*i};return(0,j.jsx)(`nav`,{className:`dock ${i}`,onPointerMove:e=>{a.current.forEach(t=>{if(!t)return;let n=t.getBoundingClientRect(),r=o(Math.abs(e.clientX-(n.left+n.width/2)));t.style.width=t.style.height=`${r}px`})},onPointerLeave:()=>{a.current.forEach(e=>{e&&(e.style.width=e.style.height=`${t}px`)})},style:{"--dock-base":`${t}px`},children:e.map((e,t)=>{let n=e.href?`a`:`button`;return(0,j.jsxs)(n,{ref:e=>a.current[t]=e,className:`dock__item`,href:e.href,onClick:e.onClick,"aria-label":e.label,children:[(0,j.jsx)(`span`,{className:`dock__icon`,children:e.icon}),e.label&&(0,j.jsx)(`span`,{className:`dock__label`,children:e.label})]},e.label||t)})})}function Hi({cellSize:e=48,beamCount:t=8,color:n=`#FF8A3D`,lineColor:r=`rgba(255, 255, 255, 0.06)`,speed:i=1,className:a=``,children:o}){let s=(0,_.useRef)(null),[c,l]=(0,_.useState)({cols:0,rows:0});(0,_.useEffect)(()=>{let t=s.current,n=()=>{let n=t.getBoundingClientRect();l({cols:Math.floor(n.width/e),rows:Math.floor(n.height/e)}),t.style.setProperty(`--gb-w`,`${n.width+160}px`),t.style.setProperty(`--gb-h`,`${n.height+160}px`)},r=new ResizeObserver(n);return r.observe(t),n(),()=>r.disconnect()},[e]);let u=(0,_.useMemo)(()=>!c.cols||!c.rows?[]:Array.from({length:t},(e,t)=>{let n=t%2?`y`:`x`,r=n===`x`?c.rows:c.cols;return{axis:n,line:1+Math.floor(Math.random()*Math.max(1,r-1)),delay:Math.random()*4,duration:2.5+Math.random()*3,reverse:Math.random()>.5}}),[t,c.cols,c.rows]);return(0,j.jsxs)(`div`,{ref:s,className:`grid-beams ${a}`,style:{"--gb-cell":`${e}px`,"--gb-color":n,"--gb-line":r},children:[(0,j.jsx)(`div`,{className:`grid-beams__grid`,"aria-hidden":`true`,children:u.map((t,n)=>(0,j.jsx)(`span`,{className:`grid-beams__beam grid-beams__beam--${t.axis} ${t.reverse?`is-reverse`:``}`,style:{[t.axis===`x`?`top`:`left`]:`${t.line*e}px`,animationDelay:`${t.delay/i}s`,animationDuration:`${t.duration/i}s`}},n))}),o&&(0,j.jsx)(`div`,{className:`grid-beams__content`,children:o})]})}var Ui=`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`,Wi=`precision highp float;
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
}`,Gi=e=>{let t=e.replace(`#`,``),n=parseInt(t.length===3?t.replace(/./g,`$&$&`):t,16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]};function Ki({colors:e=[`#FF8A3D`,`#FF3D8B`,`#7C5CFF`],background:t=`#0C1014`,speed:n=1,grain:r=.08,interactive:i=!0,className:a=``,children:o}){let s=(0,_.useRef)(null),c=(0,_.useRef)(null),l=(0,_.useRef)({});return l.current={colors:e,background:t,speed:n,grain:r,interactive:i},(0,_.useEffect)(()=>{let e=c.current,t=s.current,n=e.getContext(`webgl`,{antialias:!1,alpha:!1});if(!n)return;let r=(e,t)=>{let r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r},i=n.createProgram();n.attachShader(i,r(n.VERTEX_SHADER,Ui)),n.attachShader(i,r(n.FRAGMENT_SHADER,Wi)),n.linkProgram(i),n.useProgram(i);let a=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,a),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let o=n.getAttribLocation(i,`p`);n.enableVertexAttribArray(o),n.vertexAttribPointer(o,2,n.FLOAT,!1,0,0);let u=e=>n.getUniformLocation(i,e),d={res:u(`uRes`),time:u(`uTime`),mouse:u(`uMouse`),grain:u(`uGrain`),c1:u(`uC1`),c2:u(`uC2`),c3:u(`uC3`),bg:u(`uBg`)},f=()=>{let r=Math.min(window.devicePixelRatio||1,1.5),{width:i,height:a}=t.getBoundingClientRect();e.width=Math.max(1,Math.round(i*r)),e.height=Math.max(1,Math.round(a*r)),n.viewport(0,0,e.width,e.height)},p=new ResizeObserver(f);p.observe(t),f();let m={x:.5,y:.5,tx:.5,ty:.5},h=e=>{let n=t.getBoundingClientRect();m.tx=(e.clientX-n.left)/n.width,m.ty=1-(e.clientY-n.top)/n.height};window.addEventListener(`pointermove`,h);let g=!0,_=new IntersectionObserver(([e])=>g=e.isIntersecting);_.observe(t);let v=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,y=0,b=0,x=performance.now(),ee=t=>{let r=l.current,i=Math.min((t-x)/1e3,.05);if(x=t,g){b+=i*.35*r.speed,r.interactive&&(m.x+=(m.tx-m.x)*.04,m.y+=(m.ty-m.y)*.04);let[t,a,o]=r.colors.map(Gi);n.uniform2f(d.res,e.width,e.height),n.uniform1f(d.time,b),n.uniform2f(d.mouse,r.interactive?m.x:.5,r.interactive?m.y:.5),n.uniform1f(d.grain,r.grain),n.uniform3fv(d.c1,t),n.uniform3fv(d.c2,a||t),n.uniform3fv(d.c3,o||t),n.uniform3fv(d.bg,Gi(r.background)),n.drawArrays(n.TRIANGLES,0,3)}v||(y=requestAnimationFrame(ee))};return y=requestAnimationFrame(ee),()=>{cancelAnimationFrame(y),p.disconnect(),_.disconnect(),window.removeEventListener(`pointermove`,h),n.getExtension(`WEBGL_lose_context`)?.loseContext()}},[]),(0,j.jsxs)(`div`,{ref:s,className:`liquid-gradient ${a}`,style:{"--lg-fallback":`linear-gradient(135deg, ${e.join(`, `)})`},children:[(0,j.jsx)(`canvas`,{ref:c,className:`liquid-gradient__canvas`,"aria-hidden":`true`}),o&&(0,j.jsx)(`div`,{className:`liquid-gradient__content`,children:o})]})}function qi({children:e,strength:t=.35,padding:n=80,disabled:r=!1,className:i=``}){let a=(0,_.useRef)(null),o=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let e=a.current,i=o.current;if(!e||!i)return;let s=()=>{i.style.transition=`transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)`,i.style.transform=`translate3d(0, 0, 0)`};if(r){s();return}let c=!1,l=r=>{let a=e.getBoundingClientRect(),o=r.clientX-(a.left+a.width/2),l=r.clientY-(a.top+a.height/2);Math.abs(o)<a.width/2+n&&Math.abs(l)<a.height/2+n?(c=!0,i.style.transition=`transform 0.2s ease-out`,i.style.transform=`translate3d(${o*t}px, ${l*t}px, 0)`):c&&(c=!1,s())};return window.addEventListener(`pointermove`,l),()=>{window.removeEventListener(`pointermove`,l)}},[t,n,r]),(0,j.jsx)(`div`,{ref:a,className:`magnet ${i}`,children:(0,j.jsx)(`div`,{ref:o,className:`magnet__inner`,children:e})})}function Ji({count:e=90,color:t=`#FF8A3D`,linkDistance:n=120,speed:r=.4,mouseRadius:i=140,className:a=``,children:o}){let s=(0,_.useRef)(null),c=(0,_.useRef)(null),l=(0,_.useRef)({});return l.current={color:t,linkDistance:n,speed:r,mouseRadius:i},(0,_.useEffect)(()=>{let t=s.current,n=c.current,r=n.getContext(`2d`),i=0,a=0,o=1,u=[],d={x:-9999,y:-9999},f=()=>{u=Array.from({length:e},()=>({x:Math.random()*i,y:Math.random()*a,vx:Math.random()-.5,vy:Math.random()-.5,r:Math.random()*1.6+.6}))},p=()=>{o=Math.min(window.devicePixelRatio||1,2);let e=t.getBoundingClientRect();i=e.width,a=e.height,n.width=Math.round(i*o),n.height=Math.round(a*o),u.length||f()},m=new ResizeObserver(p);m.observe(t),p();let h=e=>{let n=t.getBoundingClientRect();d.x=e.clientX-n.left,d.y=e.clientY-n.top},g=()=>{d.x=d.y=-9999};window.addEventListener(`pointermove`,h),document.addEventListener(`pointerleave`,g);let _=!0,v=new IntersectionObserver(([e])=>_=e.isIntersecting);v.observe(t);let y=0,b=()=>{if(y=requestAnimationFrame(b),!_)return;let{color:e,linkDistance:t,speed:n,mouseRadius:s}=l.current;r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,i,a),r.fillStyle=e,r.strokeStyle=e;for(let e of u){if(s>0){let t=e.x-d.x,n=e.y-d.y,r=Math.hypot(t,n);if(r<s&&r>0){let i=(1-r/s)*1.6;e.x+=t/r*i,e.y+=n/r*i}}e.x+=e.vx*n,e.y+=e.vy*n,e.x<0&&(e.x+=i),e.x>i&&(e.x-=i),e.y<0&&(e.y+=a),e.y>a&&(e.y-=a)}r.lineWidth=1;for(let e=0;e<u.length;e++){let n=u[e];for(let i=e+1;i<u.length;i++){let e=u[i],a=Math.hypot(n.x-e.x,n.y-e.y);a<t&&(r.globalAlpha=(1-a/t)*.35,r.beginPath(),r.moveTo(n.x,n.y),r.lineTo(e.x,e.y),r.stroke())}}r.globalAlpha=.9;for(let e of u)r.beginPath(),r.arc(e.x,e.y,e.r,0,Math.PI*2),r.fill();r.globalAlpha=1};return y=requestAnimationFrame(b),()=>{cancelAnimationFrame(y),m.disconnect(),v.disconnect(),window.removeEventListener(`pointermove`,h),document.removeEventListener(`pointerleave`,g)}},[e]),(0,j.jsxs)(`div`,{ref:s,className:`particle-field ${a}`,children:[(0,j.jsx)(`canvas`,{ref:c,className:`particle-field__canvas`,"aria-hidden":`true`}),o&&(0,j.jsx)(`div`,{className:`particle-field__content`,children:o})]})}function Yi({words:e=[`websites`,`products`,`brands`],interval:t=2200,stagger:n=30,className:r=``}){let[i,a]=(0,_.useState)(0),[o,s]=(0,_.useState)(`auto`),c=(0,_.useRef)(null);(0,_.useEffect)(()=>{if(e.length<2)return;let n=setInterval(()=>a(t=>(t+1)%e.length),t);return()=>clearInterval(n)},[e.length,t]),(0,_.useLayoutEffect)(()=>{c.current&&s(`${c.current.offsetWidth}px`)},[i,e]);let l=e[i%e.length]||``;return(0,j.jsxs)(`span`,{className:`rotating-text ${r}`,style:{width:o},"aria-live":`polite`,children:[(0,j.jsx)(`span`,{ref:c,className:`rotating-text__measure`,"aria-hidden":`true`,children:l}),(0,j.jsx)(`span`,{className:`rotating-text__word`,"aria-label":l,children:Array.from(l).map((e,t)=>(0,j.jsx)(`span`,{"aria-hidden":`true`,className:`rotating-text__char`,style:{animationDelay:`${t*n}ms`},children:e===` `?`\xA0`:e},t))},i)]})}function Xi({text:e=`Decrypting the future`,trigger:t=`both`,speed:n=30,scramble:r=6,characters:i=`!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`,as:a=`span`,className:o=``}){let s=(0,_.useRef)(null),c=(0,_.useRef)(0),[l,u]=(0,_.useState)(e),d=(0,_.useCallback)(()=>{clearInterval(c.current);let t=0,a=+e.length+r;c.current=setInterval(()=>{let n=Math.max(0,t-r);u(Array.from(e).map((e,t)=>e===` `||t<n?e:i[Math.floor(Math.random()*i.length)]).join(``)),t++>=a&&(clearInterval(c.current),u(e))},n)},[e,n,r,i]);return(0,_.useEffect)(()=>{if(u(e),t===`hover`)return;let n=s.current,r=new IntersectionObserver(([e])=>{e.isIntersecting&&(d(),r.disconnect())});return r.observe(n),()=>{r.disconnect(),clearInterval(c.current)}},[e,t,d]),(0,j.jsx)(a,{ref:s,"aria-label":e,className:`scramble-text ${o}`,onMouseEnter:t===`view`?void 0:d,children:(0,j.jsx)(`span`,{"aria-hidden":`true`,children:l})})}function Zi({text:e=`Great interfaces feel inevitable. Every pixel earns its place, every motion has a reason.`,dimOpacity:t=.15,start:n=.85,end:r=.35,scrollContainer:i,as:a=`p`,className:o=``}){let s=(0,_.useRef)(null),c=e.split(/\s+/);return(0,_.useEffect)(()=>{let e=s.current,t=i?.current||window,a=0,o=()=>{a=0;let i=e.getBoundingClientRect(),o=t===window?{top:0,height:window.innerHeight}:t.getBoundingClientRect(),s=o.top+o.height*n,c=o.top+o.height*r-i.height,l=Math.min(1,Math.max(0,(s-i.top)/(s-c)));e.style.setProperty(`--sh-p`,l.toFixed(4))},c=()=>{a||=requestAnimationFrame(o)};return o(),t.addEventListener(`scroll`,c,{passive:!0}),window.addEventListener(`resize`,c),()=>{cancelAnimationFrame(a),t.removeEventListener(`scroll`,c),window.removeEventListener(`resize`,c)}},[i,n,r]),(0,j.jsx)(a,{ref:s,className:`scroll-highlight ${o}`,style:{"--sh-n":c.length,"--sh-dim":t},children:c.map((e,t)=>(0,j.jsxs)(`span`,{className:`scroll-highlight__word`,style:{"--i":t},children:[e,` `]},t))})}function Qi({text:e=`Shiny text`,speed:t=3,baseColor:n=`#8A93A0`,shineColor:r=`#FFFFFF`,disabled:i=!1,className:a=``}){return(0,j.jsx)(`span`,{className:`shiny-text ${i?`is-disabled`:``} ${a}`,style:{"--shiny-speed":`${t}s`,"--shiny-base":n,"--shiny-shine":r},children:e})}function $i({text:e=`Hello, CoderGallery!`,splitBy:t=`chars`,delay:n=35,duration:r=700,from:i=`bottom`,threshold:a=.2,as:o=`p`,className:s=``}){let c=(0,_.useRef)(null),[l,u]=(0,_.useState)(!1);(0,_.useEffect)(()=>{let e=c.current;if(!e)return;let t=new IntersectionObserver(([e])=>{e.isIntersecting&&(u(!0),t.disconnect())},{threshold:a});return t.observe(e),()=>t.disconnect()},[a]);let d=0,f=(e,t)=>(0,j.jsx)(`span`,{className:`split-text__piece`,style:{transitionDelay:`${d++*n}ms`,transitionDuration:`${r}ms`},children:e},t),p=e.split(` `);return(0,j.jsx)(o,{ref:c,"aria-label":e,className:`split-text split-text--${i} ${l?`is-visible`:``} ${s}`,children:p.map((e,n)=>(0,j.jsxs)(`span`,{"aria-hidden":`true`,children:[(0,j.jsx)(`span`,{className:`split-text__word`,children:t===`words`?f(e,n):Array.from(e).map((e,t)=>f(e,`${n}-${t}`))}),n<p.length-1&&` `]},n))})}function ea({children:e,spotlightColor:t=`rgba(255, 138, 61, 0.22)`,size:n=380,className:r=``,style:i={},...a}){let o=(0,_.useRef)(null);return(0,j.jsx)(`div`,{ref:o,onPointerMove:e=>{let t=o.current;if(!t)return;let n=t.getBoundingClientRect();t.style.setProperty(`--spot-x`,`${e.clientX-n.left}px`),t.style.setProperty(`--spot-y`,`${e.clientY-n.top}px`)},className:`spotlight-card ${r}`,...a,style:{...i,"--spot-color":t,"--spot-size":`${n}px`},children:e})}function ta({children:e,maxTilt:t=12,scale:n=1.03,glare:r=!0,glareOpacity:i=.35,className:a=``}){let o=(0,_.useRef)(null);return(0,j.jsx)(`div`,{className:`tilt-card-wrap ${a}`,children:(0,j.jsxs)(`div`,{ref:o,className:`tilt-card`,onPointerMove:e=>{let r=o.current,i=r.getBoundingClientRect(),a=(e.clientX-i.left)/i.width,s=(e.clientY-i.top)/i.height;r.style.setProperty(`--tilt-x`,`${(.5-s)*t*2}deg`),r.style.setProperty(`--tilt-y`,`${(a-.5)*t*2}deg`),r.style.setProperty(`--glare-x`,`${a*100}%`),r.style.setProperty(`--glare-y`,`${s*100}%`),r.style.setProperty(`--tilt-scale`,n),r.classList.add(`is-active`)},onPointerLeave:()=>{let e=o.current;e.style.setProperty(`--tilt-x`,`0deg`),e.style.setProperty(`--tilt-y`,`0deg`),e.style.setProperty(`--tilt-scale`,1),e.classList.remove(`is-active`)},style:{"--glare-opacity":i},children:[e,r&&(0,j.jsx)(`span`,{className:`tilt-card__glare`,"aria-hidden":`true`})]})})}function na({children:e,speed:t=60,velocityFactor:n=4,direction:r=`left`,pauseOnHover:i=!0,gap:a=40,className:o=``}){let s=(0,_.useRef)(null),c=(0,_.useRef)(null),l=(0,_.useRef)({});l.current={speed:t,velocityFactor:n,direction:r,pauseOnHover:i},(0,_.useEffect)(()=>{let e=c.current,t=s.current,n=0,r=0,i=1,a=!1,o=window.scrollY,u=performance.now(),d=0,f=()=>a=!0,p=()=>a=!1;t.addEventListener(`pointerenter`,f),t.addEventListener(`pointerleave`,p);let m=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,h=t=>{let s=l.current,c=Math.min((t-u)/1e3,.05);u=t;let f=window.scrollY-o;o=window.scrollY,f!==0&&(i=f>0?1:-1),r+=(Math.abs(f)*s.velocityFactor/20-r)*.08;let p=s.direction===`left`?1:-1,g=s.pauseOnHover&&a||m?0:s.speed*(1+r)*p*i,_=e.scrollWidth/2;n-=g*c,_>0&&(n<=-_&&(n+=_),n>0&&(n-=_)),e.style.transform=`translate3d(${n}px, 0, 0)`,d=requestAnimationFrame(h)};return d=requestAnimationFrame(h),()=>{cancelAnimationFrame(d),t.removeEventListener(`pointerenter`,f),t.removeEventListener(`pointerleave`,p)}},[]);let u=t=>(0,j.jsx)(`div`,{className:`velocity-marquee__group`,"aria-hidden":t===`b`,style:{gap:a,paddingRight:a},children:e},t);return(0,j.jsx)(`div`,{ref:s,className:`velocity-marquee ${o}`,children:(0,j.jsxs)(`div`,{ref:c,className:`velocity-marquee__track`,children:[u(`a`),u(`b`)]})})}var ra=Object.assign({"./components/Aurora.css":dr,"./components/Aurora.jsx":fr,"./components/BorderBeam.css":pr,"./components/BorderBeam.jsx":mr,"./components/ClickSpark.css":hr,"./components/ClickSpark.jsx":gr,"./components/Dock.css":_r,"./components/Dock.jsx":vr,"./components/GridBeams.css":yr,"./components/GridBeams.jsx":br,"./components/LiquidGradient.css":xr,"./components/LiquidGradient.jsx":Sr,"./components/Magnet.css":Cr,"./components/Magnet.jsx":wr,"./components/ParticleField.css":Tr,"./components/ParticleField.jsx":Er,"./components/RotatingText.css":Dr,"./components/RotatingText.jsx":Or,"./components/ScrambleText.css":kr,"./components/ScrambleText.jsx":Ar,"./components/ScrollHighlight.css":jr,"./components/ScrollHighlight.jsx":Mr,"./components/ShinyText.css":Nr,"./components/ShinyText.jsx":Pr,"./components/SplitText.css":Fr,"./components/SplitText.jsx":Ir,"./components/SpotlightCard.css":Lr,"./components/SpotlightCard.jsx":Rr,"./components/TiltCard.css":zr,"./components/TiltCard.jsx":Br,"./components/VelocityMarquee.css":Vr,"./components/VelocityMarquee.jsx":Hr}),ia=e=>typeof e==`string`?`"${e}"`:`{${JSON.stringify(e)}}`,aa=(e,t,n=[],r=`  `)=>Object.entries(e).filter(([e,r])=>!n.includes(e)&&r!==t[e]).map(([e,t])=>t===!0?`\n${r}${e}`:t===!1?`\n${r}${e}={false}`:`\n${r}${e}=${ia(t)}`).join(``),M=[`className`,`string`,`''`,`Extra classes for size, font and colour.`],oa=(e=`Content shown on top.`)=>[`children`,`ReactNode`,`—`,e],sa=e=>(0,j.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,j.jsx)(`path`,{d:e})}),ca=[{icon:sa(`M3 11.5 12 4l9 7.5M5 10v10h14V10`),label:`Home`},{icon:sa(`M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4`),label:`Search`},{icon:sa(`m8 8-5 4 5 4m8-8 5 4-5 4M14 4l-4 16`),label:`Code`},{icon:sa(`M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z`),label:`Projects`},{icon:sa(`M4 6h16v12H4zm0 0 8 7 8-7`),label:`Inbox`}],la=[`React`,`TypeScript`,`Next.js`,`Tailwind`,`Vite`,`Node.js`,`GraphQL`,`Framer`],N=({children:e})=>(0,j.jsx)(`div`,{className:`flex h-full w-full items-center justify-center px-6 text-center`,children:(0,j.jsx)(`h2`,{className:`text-4xl font-semibold tracking-tight sm:text-6xl`,children:e})});function P(e){let t=(0,_.useRef)(null);return(0,j.jsxs)(`div`,{ref:t,className:`h-full w-full overflow-y-auto px-8`,children:[(0,j.jsx)(`div`,{className:`flex h-[60%] items-end justify-center pb-6 font-mono text-xs uppercase tracking-widest text-white/40`,children:`Scroll inside this box ↓`}),(0,j.jsx)(Zi,{...e,scrollContainer:t,className:`mx-auto max-w-2xl text-2xl font-medium leading-snug sm:text-4xl`}),(0,j.jsx)(`div`,{className:`h-[80%]`})]})}var F={"liquid-gradient":{fullBleed:!0,defaults:{color1:`#FF8A3D`,color2:`#FF3D8B`,color3:`#7C5CFF`,background:`#0C1014`,speed:1,grain:.08,interactive:!0},controls:[{prop:`color1`,type:`color`,label:`Colour 1`},{prop:`color2`,type:`color`,label:`Colour 2`},{prop:`color3`,type:`color`,label:`Colour 3`},{prop:`background`,type:`color`,label:`Base`},{prop:`speed`,type:`range`,label:`Speed`,min:.1,max:4,step:.1},{prop:`grain`,type:`range`,label:`Film grain`,min:0,max:.25,step:.01},{prop:`interactive`,type:`toggle`,label:`Follow cursor`}],props:[[`colors`,`string[]`,`['#FF8A3D','#FF3D8B','#7C5CFF']`,`Three hex colours that flow together.`],[`background`,`string`,`'#0C1014'`,`Base colour under the light.`],[`speed`,`number`,`1`,`Flow speed multiplier.`],[`grain`,`number`,`0.08`,`Film grain amount (0–0.25).`],[`interactive`,`boolean`,`true`,`Drift gently toward the cursor.`],oa(),M],preview:e=>(0,j.jsx)(Ki,{colors:[e.color1,e.color2,e.color3],background:e.background,speed:e.speed,grain:e.grain,interactive:e.interactive,children:(0,j.jsx)(N,{children:`Liquid light.`})}),usage:e=>`import LiquidGradient from './LiquidGradient';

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
</section>`},"particle-field":{fullBleed:!0,defaults:{count:90,color:`#FF8A3D`,linkDistance:120,speed:.4,mouseRadius:140},controls:[{prop:`color`,type:`color`,label:`Colour`},{prop:`count`,type:`range`,label:`Particles`,min:20,max:220,step:10},{prop:`linkDistance`,type:`range`,label:`Link distance`,min:40,max:220,step:10},{prop:`speed`,type:`range`,label:`Speed`,min:0,max:2,step:.1},{prop:`mouseRadius`,type:`range`,label:`Cursor radius`,min:0,max:300,step:10}],props:[[`count`,`number`,`90`,`Number of particles.`],[`color`,`string`,`'#FF8A3D'`,`Particle and line colour.`],[`linkDistance`,`number`,`120`,`Max px between linked particles.`],[`speed`,`number`,`0.4`,`Drift speed.`],[`mouseRadius`,`number`,`140`,`Cursor push radius in px. 0 turns it off.`],oa(),M],preview:e=>(0,j.jsx)(Ji,{...e,children:(0,j.jsx)(N,{children:`Move through it.`})},e.count),usage:(e,t)=>`import ParticleField from './ParticleField';

<section style={{ height: 600 }}>
  <ParticleField${aa(e,t,[],`    `)}>
    <h1>Your hero</h1>
  </ParticleField>
</section>`},"grid-beams":{fullBleed:!0,defaults:{cellSize:48,beamCount:8,color:`#FF8A3D`,speed:1},controls:[{prop:`color`,type:`color`,label:`Beam colour`},{prop:`cellSize`,type:`range`,label:`Cell size`,min:24,max:96,step:4},{prop:`beamCount`,type:`range`,label:`Beams`,min:2,max:24,step:1},{prop:`speed`,type:`range`,label:`Speed`,min:.25,max:3,step:.25}],props:[[`cellSize`,`number`,`48`,`Grid cell size in px.`],[`beamCount`,`number`,`8`,`How many beams are running.`],[`color`,`string`,`'#FF8A3D'`,`Beam colour.`],[`lineColor`,`string`,`'rgba(255,255,255,0.06)'`,`Grid line colour.`],[`speed`,`number`,`1`,`Speed multiplier.`],oa(),M],preview:e=>(0,j.jsx)(Hi,{...e,children:(0,j.jsx)(N,{children:`Built on a grid.`})}),usage:(e,t)=>`import GridBeams from './GridBeams';

<section style={{ height: 600 }}>
  <GridBeams${aa(e,t,[],`    `)}>
    <h1>Your hero</h1>
  </GridBeams>
</section>`},aurora:{fullBleed:!0,defaults:{color1:`#FF8A3D`,color2:`#FF3D8B`,color3:`#7C5CFF`,speed:1,blur:80,opacity:.65},controls:[{prop:`color1`,type:`color`,label:`Colour 1`},{prop:`color2`,type:`color`,label:`Colour 2`},{prop:`color3`,type:`color`,label:`Colour 3`},{prop:`speed`,type:`range`,label:`Speed`,min:.25,max:4,step:.25},{prop:`blur`,type:`range`,label:`Blur (px)`,min:20,max:160,step:5},{prop:`opacity`,type:`range`,label:`Opacity`,min:.1,max:1,step:.05}],props:[[`colors`,`string[]`,`['#FF8A3D','#FF3D8B','#7C5CFF']`,`Up to three colours.`],[`speed`,`number`,`1`,`Drift speed multiplier.`],[`blur`,`number`,`80`,`Blur radius in px.`],[`opacity`,`number`,`0.65`,`Strength of the light.`],oa(),M],preview:e=>(0,j.jsx)(Ri,{colors:[e.color1,e.color2,e.color3],speed:e.speed,blur:e.blur,opacity:e.opacity,children:(0,j.jsx)(N,{children:`Northern lights.`})}),usage:e=>`import Aurora from './Aurora';

<section style={{ height: 600, background: '#0C1014' }}>
  <Aurora colors={['${e.color1}', '${e.color2}', '${e.color3}']} speed={${e.speed}} blur={${e.blur}} opacity={${e.opacity}}>
    <h1>Your hero</h1>
  </Aurora>
</section>`},"split-text":{defaults:{text:`Build things people remember.`,splitBy:`chars`,delay:35,duration:700,from:`bottom`},controls:[{prop:`text`,type:`text`,label:`Text`},{prop:`splitBy`,type:`select`,label:`Split by`,options:[`chars`,`words`]},{prop:`from`,type:`select`,label:`Animate from`,options:[`bottom`,`top`,`blur`]},{prop:`delay`,type:`range`,label:`Stagger (ms)`,min:5,max:150,step:5},{prop:`duration`,type:`range`,label:`Duration (ms)`,min:200,max:1600,step:50}],props:[[`text`,`string`,`'Hello, CoderGallery!'`,`The text to animate.`],[`splitBy`,`'chars' | 'words'`,`'chars'`,`Animate each letter or each word.`],[`from`,`'bottom' | 'top' | 'blur'`,`'bottom'`,`Where each piece animates in from.`],[`delay`,`number`,`35`,`Milliseconds between each piece.`],[`duration`,`number`,`700`,`Milliseconds each piece takes.`],[`threshold`,`number`,`0.2`,`How much must be visible before it plays (0–1).`],[`as`,`string`,`'p'`,`HTML tag to render, e.g. 'h1'.`],M],preview:e=>(0,j.jsx)($i,{...e,as:`h2`,className:`px-6 text-center text-4xl font-semibold tracking-tight sm:text-6xl`},JSON.stringify(e)),usage:(e,t)=>`import SplitText from './SplitText';

<SplitText
  as="h1"
  text="${e.text}"${aa(e,t,[`text`])}
  className="hero-title"
/>`},"shiny-text":{defaults:{text:`New drop: 16 free components`,speed:3,baseColor:`#8A93A0`,shineColor:`#FFFFFF`,disabled:!1},controls:[{prop:`text`,type:`text`,label:`Text`},{prop:`speed`,type:`range`,label:`Speed (s)`,min:1,max:8,step:.5},{prop:`baseColor`,type:`color`,label:`Base colour`},{prop:`shineColor`,type:`color`,label:`Shine colour`},{prop:`disabled`,type:`toggle`,label:`Paused`}],props:[[`text`,`string`,`'Shiny text'`,`The text to display.`],[`speed`,`number`,`3`,`Seconds per sweep. Lower is faster.`],[`baseColor`,`string`,`'#8A93A0'`,`Resting text colour.`],[`shineColor`,`string`,`'#FFFFFF'`,`Colour of the light sweep.`],[`disabled`,`boolean`,`false`,`Pause the animation.`],M],preview:e=>(0,j.jsx)(`div`,{className:`rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium`,children:(0,j.jsx)(Qi,{...e})}),usage:(e,t)=>`import ShinyText from './ShinyText';

<ShinyText
  text="${e.text}"${aa(e,t,[`text`])}
/>`},"scramble-text":{defaults:{text:`ACCESS GRANTED`,trigger:`both`,speed:30,scramble:6},controls:[{prop:`text`,type:`text`,label:`Text`},{prop:`trigger`,type:`select`,label:`Trigger`,options:[`view`,`hover`,`both`]},{prop:`speed`,type:`range`,label:`Frame (ms)`,min:10,max:120,step:5},{prop:`scramble`,type:`range`,label:`Scramble frames`,min:1,max:20,step:1}],props:[[`text`,`string`,`'Decrypting the future'`,`Final text.`],[`trigger`,`'view' | 'hover' | 'both'`,`'both'`,`What starts the effect.`],[`speed`,`number`,`30`,`Milliseconds per frame.`],[`scramble`,`number`,`6`,`Random frames before each letter settles.`],[`characters`,`string`,`'!<>-_\\\\/[]{}…'`,`Glyphs used while scrambling.`],[`as`,`string`,`'span'`,`HTML tag to render.`],M],preview:e=>(0,j.jsxs)(`div`,{className:`flex flex-col items-center gap-4`,children:[(0,j.jsx)(Xi,{...e,as:`h2`,className:`font-mono text-3xl font-medium tracking-wider sm:text-5xl`},e.text),(0,j.jsx)(`p`,{className:`font-mono text-xs uppercase tracking-widest text-white/40`,children:`Hover the text to play it again`})]}),usage:(e,t)=>`import ScrambleText from './ScrambleText';

<ScrambleText
  as="h1"
  text="${e.text}"${aa(e,t,[`text`])}
/>`},"rotating-text":{defaults:{words:`websites, products, brands, experiences`,interval:2200,stagger:30},controls:[{prop:`words`,type:`text`,label:`Words (comma separated)`},{prop:`interval`,type:`range`,label:`Interval (ms)`,min:800,max:5e3,step:100},{prop:`stagger`,type:`range`,label:`Letter stagger (ms)`,min:0,max:100,step:5}],props:[[`words`,`string[]`,`['websites','products','brands']`,`Words to cycle through.`],[`interval`,`number`,`2200`,`Milliseconds each word stays.`],[`stagger`,`number`,`30`,`Milliseconds between letters.`],M],preview:e=>(0,j.jsxs)(`h2`,{className:`px-6 text-center text-4xl font-semibold tracking-tight sm:text-6xl`,children:[`We build`,` `,(0,j.jsx)(Yi,{words:String(e.words).split(`,`).map(e=>e.trim()).filter(Boolean),interval:e.interval,stagger:e.stagger,className:`text-[#FF8A3D]`})]}),usage:e=>`import RotatingText from './RotatingText';

<h1>
  We build{' '}
  <RotatingText
    words={${JSON.stringify(String(e.words).split(`,`).map(e=>e.trim()).filter(Boolean))}}
    interval={${e.interval}}
    stagger={${e.stagger}}
  />
</h1>`},"spotlight-card":{defaults:{spotlightColor:`#FF8A3D`,size:380},controls:[{prop:`spotlightColor`,type:`color`,label:`Spotlight colour`},{prop:`size`,type:`range`,label:`Glow size (px)`,min:150,max:800,step:10}],props:[oa(`Card content.`),[`spotlightColor`,`string`,`'rgba(255,138,61,0.22)'`,`Any CSS colour. Use some transparency for a softer glow.`],[`size`,`number`,`380`,`Diameter of the glow in px.`],M],preview:e=>(0,j.jsxs)(ea,{spotlightColor:`${e.spotlightColor}38`,size:e.size,className:`w-[min(380px,88vw)]`,children:[(0,j.jsx)(`h3`,{className:`text-xl font-semibold`,children:`Move your cursor`}),(0,j.jsx)(`p`,{className:`mt-2 text-sm text-white/60`,children:`The glow follows your pointer and lights up the border as it passes.`})]}),usage:e=>`import SpotlightCard from './SpotlightCard';

<SpotlightCard spotlightColor="${e.spotlightColor}38" size={${e.size}}>
  <h3>Move your cursor</h3>
  <p>The glow follows your pointer.</p>
</SpotlightCard>`},"tilt-card":{defaults:{maxTilt:12,scale:1.03,glare:!0,glareOpacity:.35},controls:[{prop:`maxTilt`,type:`range`,label:`Max tilt (deg)`,min:2,max:30,step:1},{prop:`scale`,type:`range`,label:`Hover scale`,min:1,max:1.15,step:.01},{prop:`glareOpacity`,type:`range`,label:`Glare`,min:0,max:.8,step:.05},{prop:`glare`,type:`toggle`,label:`Show glare`}],props:[oa(`Card content. Add className="tilt-pop" to float an element above the card.`),[`maxTilt`,`number`,`12`,`Maximum tilt in degrees.`],[`scale`,`number`,`1.03`,`Scale while hovered.`],[`glare`,`boolean`,`true`,`Show the moving glare.`],[`glareOpacity`,`number`,`0.35`,`Glare strength.`],M],preview:e=>(0,j.jsx)(ta,{...e,children:(0,j.jsxs)(`div`,{className:`w-[min(320px,80vw)] rounded-[20px] border border-white/10 bg-gradient-to-br from-[#1a2129] to-[#0f1318] p-7`,children:[(0,j.jsx)(`div`,{className:`tilt-pop font-mono text-xs uppercase tracking-widest text-[#FF8A3D]`,children:`Pro tip`}),(0,j.jsx)(`h3`,{className:`tilt-pop mt-3 text-2xl font-semibold`,children:`Depth sells.`}),(0,j.jsx)(`p`,{className:`mt-2 text-sm text-white/60`,children:`Elements with the tilt-pop class float above the card.`})]})}),usage:(e,t)=>`import TiltCard from './TiltCard';

<TiltCard${aa(e,t)}>
  <div className="card">
    <h3 className="tilt-pop">Depth sells.</h3>
  </div>
</TiltCard>`},"border-beam":{defaults:{color1:`#FF8A3D`,color2:`#FF3D8B`,duration:4,borderWidth:1.5,radius:20},controls:[{prop:`color1`,type:`color`,label:`Colour 1`},{prop:`color2`,type:`color`,label:`Colour 2`},{prop:`duration`,type:`range`,label:`Seconds per lap`,min:1,max:12,step:.5},{prop:`borderWidth`,type:`range`,label:`Border (px)`,min:1,max:4,step:.5},{prop:`radius`,type:`range`,label:`Radius (px)`,min:0,max:40,step:2}],props:[oa(`Card content.`),[`colors`,`string[]`,`['#FF8A3D','#FF3D8B']`,`Beam gradient colours.`],[`duration`,`number`,`4`,`Seconds per lap.`],[`borderWidth`,`number`,`1.5`,`Border width in px.`],[`radius`,`number`,`20`,`Corner radius in px.`],M],preview:e=>(0,j.jsx)(zi,{colors:[e.color1,e.color2],duration:e.duration,borderWidth:e.borderWidth,radius:e.radius,children:(0,j.jsxs)(`div`,{className:`w-[min(360px,84vw)] p-7`,children:[(0,j.jsx)(`div`,{className:`font-mono text-xs uppercase tracking-widest text-white/50`,children:`Pro plan`}),(0,j.jsx)(`div`,{className:`mt-2 text-3xl font-semibold`,children:`Coming soon`}),(0,j.jsx)(`p`,{className:`mt-2 text-sm text-white/60`,children:`A beam of light keeps travelling around the border.`})]})}),usage:e=>`import BorderBeam from './BorderBeam';

<BorderBeam colors={['${e.color1}', '${e.color2}']} duration={${e.duration}} borderWidth={${e.borderWidth}} radius={${e.radius}}>
  <div style={{ padding: 28 }}>Your content</div>
</BorderBeam>`},dock:{defaults:{baseSize:48,magnification:78,distance:140},controls:[{prop:`baseSize`,type:`range`,label:`Base size (px)`,min:32,max:72,step:2},{prop:`magnification`,type:`range`,label:`Magnified (px)`,min:48,max:120,step:2},{prop:`distance`,type:`range`,label:`Reach (px)`,min:60,max:300,step:10}],props:[[`items`,`{ icon, label, href?, onClick? }[]`,`[]`,`The dock items.`],[`baseSize`,`number`,`48`,`Resting icon size in px.`],[`magnification`,`number`,`78`,`Icon size at the cursor in px.`],[`distance`,`number`,`140`,`How far the swell reaches in px.`],M],preview:e=>(0,j.jsx)(Vi,{items:ca,...e}),usage:(e,t)=>`import Dock from './Dock';

const items = [
  { icon: <HomeIcon />, label: 'Home', href: '/' },
  { icon: <SearchIcon />, label: 'Search', onClick: openSearch },
];

<Dock items={items}${aa(e,t,[],` `).replace(/\n /g,` `)} />`},magnet:{defaults:{strength:.35,padding:80,disabled:!1},controls:[{prop:`strength`,type:`range`,label:`Strength`,min:.05,max:1,step:.05},{prop:`padding`,type:`range`,label:`Reach (px)`,min:0,max:250,step:10},{prop:`disabled`,type:`toggle`,label:`Disabled`}],props:[oa(`Anything: a button, icon, image…`),[`strength`,`number`,`0.35`,`0 = no pull, 1 = sticks to the cursor.`],[`padding`,`number`,`80`,`Extra px around the element that starts the pull.`],[`disabled`,`boolean`,`false`,`Turn the effect off.`],M],preview:e=>(0,j.jsx)(qi,{...e,children:(0,j.jsx)(`button`,{className:`rounded-full bg-gradient-to-r from-[#FF8A3D] to-[#FF3D8B] px-7 py-3.5 font-semibold text-[#0C1014]`,children:`Hover near me`})}),usage:(e,t)=>`import Magnet from './Magnet';

<Magnet${aa(e,t)}>
  <button>Hover near me</button>
</Magnet>`},"click-spark":{fullBleed:!0,defaults:{sparkColor:`#FF8A3D`,sparkSize:12,sparkRadius:22,sparkCount:8,duration:450},controls:[{prop:`sparkColor`,type:`color`,label:`Spark colour`},{prop:`sparkCount`,type:`range`,label:`Sparks`,min:3,max:20,step:1},{prop:`sparkSize`,type:`range`,label:`Spark length`,min:4,max:30,step:1},{prop:`sparkRadius`,type:`range`,label:`Travel (px)`,min:8,max:80,step:2},{prop:`duration`,type:`range`,label:`Duration (ms)`,min:150,max:1200,step:50}],props:[oa(`The area that sparks when clicked.`),[`sparkColor`,`string`,`'#FF8A3D'`,`Spark colour.`],[`sparkSize`,`number`,`12`,`Length of each spark line.`],[`sparkRadius`,`number`,`22`,`How far sparks travel in px.`],[`sparkCount`,`number`,`8`,`Sparks per click.`],[`duration`,`number`,`450`,`Milliseconds per burst.`],M],preview:e=>(0,j.jsx)(Bi,{...e,children:(0,j.jsx)(`div`,{className:`flex h-full w-full cursor-crosshair items-center justify-center font-mono text-xs uppercase tracking-widest text-white/40`,children:`Click anywhere`})}),usage:(e,t)=>`import ClickSpark from './ClickSpark';

<ClickSpark${aa(e,t)}>
  <YourPage />
</ClickSpark>`},"velocity-marquee":{defaults:{speed:60,velocityFactor:4,direction:`left`,pauseOnHover:!0,gap:40},controls:[{prop:`speed`,type:`range`,label:`Speed (px/s)`,min:10,max:200,step:5},{prop:`velocityFactor`,type:`range`,label:`Scroll boost`,min:0,max:12,step:1},{prop:`gap`,type:`range`,label:`Gap (px)`,min:8,max:120,step:4},{prop:`direction`,type:`select`,label:`Direction`,options:[`left`,`right`]},{prop:`pauseOnHover`,type:`toggle`,label:`Pause on hover`}],props:[oa(`Items to repeat.`),[`speed`,`number`,`60`,`Pixels per second at rest.`],[`velocityFactor`,`number`,`4`,`How much page scrolling boosts it.`],[`direction`,`'left' | 'right'`,`'left'`,`Resting direction.`],[`pauseOnHover`,`boolean`,`true`,`Pause while hovered.`],[`gap`,`number`,`40`,`Space between items in px.`],M],preview:e=>(0,j.jsxs)(`div`,{className:`w-full`,children:[(0,j.jsx)(na,{...e,children:la.map(e=>(0,j.jsxs)(`span`,{className:`inline-flex items-center gap-2.5 text-3xl font-semibold tracking-tight sm:text-5xl`,children:[(0,j.jsx)(`i`,{className:`h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#FF8A3D] to-[#FF3D8B]`}),e]},e))}),(0,j.jsx)(`p`,{className:`mt-6 text-center font-mono text-xs uppercase tracking-widest text-white/40`,children:`Scroll the page to speed it up`})]}),usage:(e,t)=>`import VelocityMarquee from './VelocityMarquee';

<VelocityMarquee${aa(e,t)}>
  <span>React</span>
  <span>TypeScript</span>
  <span>Tailwind</span>
</VelocityMarquee>`},"scroll-highlight":{fullBleed:!0,defaults:{text:`Great interfaces feel inevitable. Every pixel earns its place, every motion has a reason.`,dimOpacity:.15},controls:[{prop:`text`,type:`text`,label:`Text`},{prop:`dimOpacity`,type:`range`,label:`Dim opacity`,min:0,max:.6,step:.05}],props:[[`text`,`string`,`'Great interfaces…'`,`The paragraph.`],[`dimOpacity`,`number`,`0.15`,`Opacity of words not yet reached.`],[`start`,`number`,`0.85`,`Where it starts, as a fraction of the viewport.`],[`end`,`number`,`0.35`,`Where it finishes.`],[`scrollContainer`,`RefObject`,`window`,`Optional scrolling element.`],[`as`,`string`,`'p'`,`HTML tag to render.`],M],preview:e=>(0,j.jsx)(P,{...e}),usage:(e,t)=>`import ScrollHighlight from './ScrollHighlight';

<ScrollHighlight
  text="${e.text}"${aa(e,t,[`text`])}
/>`}},ua=Li.categories,I=Li.items.map(e=>({...e,...F[e.slug],files:[`${e.file}.jsx`,`${e.file}.css`].map(e=>({name:e,code:ra[`./components/${e}`]??``}))})),da=e=>I.find(t=>t.slug===e),fa=`https://codergallery.com`,pa={lang:`js`,styling:`css`},ma=Object.assign({"/flavors/js-tw/Aurora.jsx":Ur,"/flavors/js-tw/BorderBeam.jsx":Wr,"/flavors/js-tw/ClickSpark.jsx":Gr,"/flavors/js-tw/Dock.jsx":Kr,"/flavors/js-tw/GridBeams.jsx":qr,"/flavors/js-tw/LiquidGradient.jsx":Jr,"/flavors/js-tw/Magnet.jsx":Yr,"/flavors/js-tw/ParticleField.jsx":Xr,"/flavors/js-tw/RotatingText.jsx":Zr,"/flavors/js-tw/ScrambleText.jsx":Qr,"/flavors/js-tw/ScrollHighlight.jsx":$r,"/flavors/js-tw/ShinyText.jsx":ei,"/flavors/js-tw/SplitText.jsx":ti,"/flavors/js-tw/SpotlightCard.jsx":ni,"/flavors/js-tw/TiltCard.jsx":ri,"/flavors/js-tw/VelocityMarquee.jsx":ii,"/flavors/ts-css/Aurora.tsx":ai,"/flavors/ts-css/BorderBeam.tsx":oi,"/flavors/ts-css/ClickSpark.tsx":si,"/flavors/ts-css/Dock.tsx":ci,"/flavors/ts-css/GridBeams.tsx":li,"/flavors/ts-css/LiquidGradient.tsx":ui,"/flavors/ts-css/Magnet.tsx":di,"/flavors/ts-css/ParticleField.tsx":fi,"/flavors/ts-css/RotatingText.tsx":pi,"/flavors/ts-css/ScrambleText.tsx":mi,"/flavors/ts-css/ScrollHighlight.tsx":hi,"/flavors/ts-css/ShinyText.tsx":gi,"/flavors/ts-css/SplitText.tsx":_i,"/flavors/ts-css/SpotlightCard.tsx":vi,"/flavors/ts-css/TiltCard.tsx":yi,"/flavors/ts-css/VelocityMarquee.tsx":bi,"/flavors/ts-tw/Aurora.tsx":xi,"/flavors/ts-tw/BorderBeam.tsx":Si,"/flavors/ts-tw/ClickSpark.tsx":Ci,"/flavors/ts-tw/Dock.tsx":wi,"/flavors/ts-tw/GridBeams.tsx":Ti,"/flavors/ts-tw/LiquidGradient.tsx":Ei,"/flavors/ts-tw/Magnet.tsx":Di,"/flavors/ts-tw/ParticleField.tsx":Oi,"/flavors/ts-tw/RotatingText.tsx":ki,"/flavors/ts-tw/ScrambleText.tsx":Ai,"/flavors/ts-tw/ScrollHighlight.tsx":ji,"/flavors/ts-tw/ShinyText.tsx":Mi,"/flavors/ts-tw/SplitText.tsx":Ni,"/flavors/ts-tw/SpotlightCard.tsx":Pi,"/flavors/ts-tw/TiltCard.tsx":Fi,"/flavors/ts-tw/VelocityMarquee.tsx":Ii}),ha=e=>`${e.lang===`ts`?`-ts`:``}${e.styling===`tw`?`-tw`:``}`;function ga(e,t=pa){if(t.lang===`js`&&t.styling===`css`)return e.files;let n=t.lang===`ts`?`tsx`:`jsx`,r=`${t.lang}-${t.styling}`,i={name:`${e.file}.${n}`,code:ma[`/flavors/${r}/${e.file}.${n}`]??``};return t.styling===`css`?[i,e.files[1]]:[i]}var _a=(e,t=pa)=>`npx shadcn@latest add ${fa}/r/${e}${ha(t)}.json`;function va(e,t=pa){let n=ga(e,t),r=n.map(e=>`--- ${e.name} ---\n${e.code.trim()}`).join(`

`),i=n.length>1?`these ${n.length} files exactly as written, next to each other`:`this file exactly as written`,a=[`- It has zero dependencies besides React, and it respects prefers-reduced-motion.`,t.styling===`tw`?`- It is styled with Tailwind CSS (works with v3 and v4). My project must have Tailwind set up; keep the class names as they are. The small <style> block inside holds keyframes Tailwind cannot express.`:`- Keep the CSS file next to the component and don't change the CSS class names.`,t.lang===`ts`?`- It is written in TypeScript with typed props; keep the types.`:`- If my project uses TypeScript, ask for the TypeScript version instead of converting it.`,`- Don't change the animation logic.`].join(`
`);return`Add the "${e.name}" React component from CoderGallery (${fa}/components/${e.slug}) to my project.

What it does: ${e.tagline}

1. Create ${i} (for example in src/components/${e.file}/):

${r}

2. Use it like this (adapt the content and props to my page):

${e.usage(e.defaults,e.defaults)}

Notes:
${a}`}function ya(){let e=[{title:`Components`,links:ua.map(e=>({label:e,to:`/components?category=${encodeURIComponent(e)}`}))},{title:`Learn`,links:[{label:`JavaScript`,to:`/learn/javascript`},{label:`React`,to:`/learn/react`},{label:`TypeScript`,to:`/learn/typescript`},{label:`Playground`,to:`/playground`}]},{title:`CoderGallery`,links:[{label:`Blog`,to:`/blog/`,external:!0},{label:`Instagram`,to:cr,external:!0}]}];return(0,j.jsxs)(`footer`,{className:`relative mt-24 overflow-hidden border-t border-[color:var(--h-line-2)]`,children:[(0,j.jsxs)(`div`,{className:`container grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(qn,{}),(0,j.jsxs)(`p`,{className:`muted mt-4 max-w-xs text-sm`,children:[I.length,` free animated React components, beginner lessons and a playground. Copy, paste, ship.`]})]}),e.map(e=>(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`div`,{className:`meta`,children:e.title}),(0,j.jsx)(`ul`,{className:`mt-4 space-y-2.5 text-sm`,children:e.links.map(e=>(0,j.jsx)(`li`,{children:`external`in e&&e.external?(0,j.jsx)(`a`,{href:e.to,className:`text-fg-2 transition hover:text-foreground`,...e.to.startsWith(`http`)?{target:`_blank`,rel:`noreferrer`}:{},children:e.label}):(0,j.jsx)(O,{to:e.to,className:`text-fg-2 transition hover:text-foreground`,children:e.label})},e.label))})]},e.title))]}),(0,j.jsxs)(`div`,{className:`container flex flex-col items-start justify-between gap-2 pb-6 text-xs text-fg-3 sm:flex-row`,children:[(0,j.jsxs)(`span`,{children:[`© `,new Date().getFullYear(),` CoderGallery. Components are free to use in personal and commercial projects.`]}),(0,j.jsx)(`span`,{children:`Built by Saifullah Khan`})]}),(0,j.jsx)(`div`,{className:`pointer-events-none select-none overflow-hidden px-4 pb-2`,"aria-hidden":`true`,children:(0,j.jsx)(`div`,{className:`wordmark-outline`,children:`CoderGallery`})})]})}function ba({children:e,className:t=``}){let n=(0,_.useRef)(null),[r,i]=(0,_.useState)(!1);return(0,_.useEffect)(()=>{let e=n.current;if(!e)return;let t=new IntersectionObserver(([e])=>i(e.isIntersecting),{rootMargin:`150px`});return t.observe(e),()=>t.disconnect()},[]),(0,j.jsx)(`div`,{ref:n,className:t,children:r?e:null})}var xa=`#B3C7A6`,Sa={color:xa,spotlightColor:xa,sparkColor:xa,color1:xa,color2:`#D98E6E`},Ca=e=>{let t={...e.defaults};for(let e of Object.keys(Sa))e in t&&(t[e]=Sa[e]);return t},wa=e=>String(e).padStart(2,`0`);function Ta({item:e,n:t}){return(0,j.jsxs)(O,{to:`/components/${e.slug}`,className:`work group block`,children:[(0,j.jsx)(`div`,{className:`frame`,children:(0,j.jsx)(ba,{className:`frame-stage pointer-events-none h-56 sm:h-60`,children:(0,j.jsx)(`div`,{className:`absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 ${e.fullBleed?``:`flex items-center justify-center`}`,children:e.preview(Ca(e))})})}),(0,j.jsxs)(`div`,{className:`mt-4 flex items-baseline justify-between gap-4`,children:[(0,j.jsxs)(`div`,{className:`flex items-baseline gap-3`,children:[(0,j.jsxs)(`span`,{className:`meta`,children:[`No. `,wa(t)]}),(0,j.jsx)(`h3`,{className:`work-title text-[17px] font-medium tracking-tight`,children:e.name})]}),(0,j.jsx)(`span`,{className:`meta`,children:e.category})]}),(0,j.jsx)(`p`,{className:`muted mt-1.5 line-clamp-1 text-sm`,children:e.tagline})]})}function Ea({text:e,label:t,icon:n,className:r=``}){let[i,a]=(0,_.useState)(!1);return(0,j.jsxs)(`button`,{onClick:async()=>{try{await navigator.clipboard.writeText(e)}catch{let t=Object.assign(document.createElement(`textarea`),{value:e});document.body.appendChild(t),t.select(),document.execCommand(`copy`),t.remove()}a(!0),setTimeout(()=>a(!1),1600)},className:r||`btn-secondary !min-h-[38px] !px-3.5 !py-1.5 !text-[13.5px]`,"aria-live":`polite`,children:[i?(0,j.jsx)(_n,{size:15}):n??(0,j.jsx)(xn,{size:15}),t&&(0,j.jsx)(`span`,{children:i?`Copied`:t})]})}var Da=[`particle-field`,`grid-beams`,`scramble-text`,`aurora`],Oa=6e3;function ka(){let e=Da.map(e=>I.find(t=>t.slug===e)).filter(Boolean),[t,n]=(0,_.useState)(0),[r,i]=(0,_.useState)(!1),[a,o]=(0,_.useState)(!0),s=(0,_.useRef)(null),c=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,l=(0,_.useCallback)(t=>n(n=>(n+t+e.length)%e.length),[e.length]);(0,_.useEffect)(()=>{let e=s.current;if(!e)return;let t=new IntersectionObserver(([e])=>o(e.isIntersecting),{threshold:.2});return t.observe(e),()=>t.disconnect()},[]);let u=!r&&a&&!c;(0,_.useEffect)(()=>{if(!u)return;let e=setTimeout(()=>l(1),Oa);return()=>clearTimeout(e)},[u,t,l]);let d=e[t],f=I.findIndex(e=>e.slug===d.slug)+1;return(0,j.jsxs)(`div`,{ref:s,onMouseEnter:()=>i(!0),onMouseLeave:()=>i(!1),onFocus:()=>i(!0),onBlur:()=>i(!1),children:[(0,j.jsx)(O,{to:`/components/${d.slug}`,className:`work group block`,"aria-label":`${d.name}: open the component`,children:(0,j.jsx)(`div`,{className:`frame`,children:(0,j.jsxs)(`div`,{className:`frame-stage h-[320px] sm:h-[420px]`,children:[(0,j.jsx)(`div`,{className:`exh-slide absolute inset-0 ${d.fullBleed?``:`flex items-center justify-center`}`,children:d.preview(Ca(d))},d.slug),(0,j.jsxs)(`div`,{className:`pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5`,children:[(0,j.jsxs)(`span`,{className:`font-mono text-[11px] uppercase tracking-[0.14em] text-white/45`,children:[`Live · `,d.category]}),(0,j.jsxs)(`span`,{className:`font-mono text-[11px] tabular-nums tracking-[0.14em] text-white/45`,children:[wa(t+1),` / `,wa(e.length)]})]})]})})}),(0,j.jsx)(`div`,{className:`mt-4 grid gap-2`,style:{gridTemplateColumns:`repeat(${e.length}, 1fr)`},"aria-hidden":`true`,children:e.map((e,n)=>(0,j.jsx)(`span`,{className:`exh-track`,children:(0,j.jsx)(`span`,{className:`exh-fill ${n<t?`is-done`:``} ${n===t?u?`is-run`:`is-hold`:``}`,style:{"--d":`${Oa}ms`}},`${e.slug}-${t}-${u}`)},e.slug))}),(0,j.jsxs)(`div`,{className:`mt-4 flex items-center justify-between gap-4`,children:[(0,j.jsxs)(O,{to:`/components/${d.slug}`,className:`work group flex items-baseline gap-3`,children:[(0,j.jsxs)(`span`,{className:`meta`,children:[`No. `,wa(f)]}),(0,j.jsx)(`span`,{className:`work-title text-[17px] font-medium tracking-tight`,children:d.name}),(0,j.jsx)(sn,{size:14,className:`muted hidden sm:block`})]}),(0,j.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,j.jsx)(`button`,{type:`button`,onClick:()=>l(-1),className:`exh-btn`,"aria-label":`Previous component`,children:(0,j.jsx)(rn,{size:15})}),(0,j.jsx)(`button`,{type:`button`,onClick:()=>l(1),className:`exh-btn`,"aria-label":`Next component`,children:(0,j.jsx)(A,{size:15})})]})]})]})}function L({children:e,i:t=0,className:n=``}){let r=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let e=r.current;if(!e)return;let t=new IntersectionObserver(([n])=>{n.isIntersecting&&(e.classList.add(`is-in`),t.disconnect())},{threshold:.12});return t.observe(e),()=>t.disconnect()},[]),(0,j.jsx)(`div`,{ref:r,className:`reveal ${n}`,style:{"--i":t},children:e})}function Aa(){let[e,t]=(0,_.useState)([]);if((0,_.useEffect)(()=>{fetch(`/blog/wp-json/wp/v2/posts?per_page=3&_fields=id,link,date,title`,{cache:`no-cache`}).then(e=>e.ok?e.json():[]).then(e=>Array.isArray(e)&&t(e)).catch(()=>{})},[]),!e.length)return null;let n=e=>{let t=document.createElement(`textarea`);return t.innerHTML=e,t.value};return(0,j.jsxs)(`section`,{className:`container pb-24`,children:[(0,j.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-6`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`span`,{className:`meta`,children:`From the journal`}),(0,j.jsxs)(`h2`,{className:`h-title mt-4`,children:[`Fresh `,(0,j.jsx)(`em`,{children:`reads.`})]})]}),(0,j.jsxs)(`a`,{href:`/blog/`,className:`h-link`,children:[`All posts `,(0,j.jsx)(A,{size:15,className:`h-arrow`})]})]}),(0,j.jsx)(`ul`,{className:`mt-12`,children:e.map(e=>(0,j.jsx)(`li`,{className:`rule`,children:(0,j.jsxs)(`a`,{href:e.link,className:`work group grid items-baseline gap-2 py-6 sm:grid-cols-[10rem_1fr_auto] sm:gap-8`,children:[(0,j.jsx)(`span`,{className:`meta`,children:new Date(e.date).toLocaleDateString(`en`,{month:`short`,day:`numeric`,year:`numeric`})}),(0,j.jsx)(`h3`,{className:`work-title text-xl font-medium leading-snug tracking-tight`,children:n(e.title.rendered)}),(0,j.jsx)(sn,{size:18,className:`muted hidden sm:block`})]})},e.id))})]})}var ja={_readme:`Real Instagram comments shown on the homepage. Add only genuine comments, copied word for word, from people happy to be quoted. Leave the list empty to hide the quotes.`,comments:[]}.comments.filter(e=>e.text&&e.handle);function Ma(){return(0,j.jsx)(`section`,{className:`container pb-8 pt-8`,children:(0,j.jsxs)(`div`,{className:`rule-2 grid grid-cols-1 gap-12 pt-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16`,children:[(0,j.jsxs)(L,{children:[(0,j.jsxs)(`span`,{className:`meta inline-flex items-center gap-2`,children:[(0,j.jsx)(ln,{size:13}),` codergallery on Instagram`]}),(0,j.jsx)(`div`,{className:`serif mt-5 text-[clamp(5rem,13vw,10rem)] leading-[0.85] tracking-tight`,children:`138K`}),(0,j.jsxs)(`h2`,{className:`h-title mt-5`,children:[`developers, `,(0,j.jsx)(`em`,{children:`one feed.`})]}),(0,j.jsx)(`p`,{className:`muted mt-5 max-w-md leading-relaxed`,children:`CoderGallery started on Instagram in 2016. Every new piece goes out there first, with the code waiting here.`}),(0,j.jsxs)(`a`,{href:cr,target:`_blank`,rel:`noreferrer`,className:`h-btn mt-8`,children:[`Follow @codergallery `,(0,j.jsx)(sn,{size:16,className:`h-arrow`})]})]}),ja.length?(0,j.jsx)(`div`,{className:`columns-1 gap-4 sm:columns-2 [&>*]:mb-4`,children:ja.slice(0,6).map((e,t)=>(0,j.jsx)(L,{i:t%2,children:(0,j.jsxs)(`figure`,{className:`panel-h break-inside-avoid p-6`,children:[(0,j.jsxs)(`blockquote`,{className:`text-[15.5px] leading-relaxed`,children:[`“`,e.text,`”`]}),(0,j.jsxs)(`figcaption`,{className:`meta mt-4 flex items-center justify-between gap-3`,children:[(0,j.jsxs)(`span`,{children:[`@`,e.handle]}),e.url&&(0,j.jsxs)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,className:`h-link !text-[11px]`,"aria-label":`See @${e.handle}'s comment on Instagram`,children:[`On Instagram `,(0,j.jsx)(sn,{size:12})]})]})]})},t))}):(0,j.jsx)(L,{i:1,className:`self-end`,children:(0,j.jsx)(`dl`,{className:`grid grid-cols-2 gap-px overflow-hidden rounded-md border border-[color:var(--h-line)] bg-[color:var(--h-line)]`,children:[[`Since`,`2016`,`Ten years of posts for developers`],[`Rhythm`,`Weekly`,`A new piece every week`],[`Format`,`Carousels`,`Code you can read on your phone`],[`Then`,`Here`,`The full code, free, on this site`]].map(([e,t,n])=>(0,j.jsxs)(`div`,{className:`bg-[color:var(--h-bg)] p-6`,children:[(0,j.jsx)(`dt`,{className:`meta`,children:e}),(0,j.jsx)(`dd`,{className:`serif mt-3 text-4xl leading-none`,children:t}),(0,j.jsx)(`dd`,{className:`muted mt-3 text-sm`,children:n})]},e))})})]})})}var Na=`https://codergallery.com`;function R(e,t,n,r=!1){(0,_.useEffect)(()=>{document.title=e;let r=(e,t,n,r)=>{let i=document.head.querySelector(e);i||(i=r(),document.head.appendChild(i)),i.setAttribute(t,n)};r(`meta[name="description"]`,`content`,t,()=>Object.assign(document.createElement(`meta`),{name:`description`})),r(`link[rel="canonical"]`,`href`,Na+n,()=>Object.assign(document.createElement(`link`),{rel:`canonical`}))},[e,t,n])}var Pa=JSON.parse(`[{"slug":"javascript","title":"JavaScript","tagline":"Logic & interactivity","description":"Build interactive web apps with the world's most popular programming language.","lang":"js","color":"#f7df1e","modules":[{"id":"m1","title":"JavaScript Fundamentals","lessons":[{"slug":"what-is-javascript","title":"What is JavaScript?"},{"slug":"how-javascript-works-in-the-browser","title":"How JavaScript Works in the Browser"},{"slug":"setting-up-your-environment","title":"Setting Up Your Environment"},{"slug":"writing-your-first-script","title":"Writing Your First Script"},{"slug":"console-log-deep-dive","title":"Console.log Deep Dive"}]},{"id":"m2","title":"Variables & Data Types","lessons":[{"slug":"variables-var-let-const","title":"Variables: var, let, const"},{"slug":"naming-rules-conventions","title":"Naming Rules & Conventions"},{"slug":"data-types-strings-numbers-booleans","title":"Data Types: Strings, Numbers, Booleans"},{"slug":"null-undefined-special-values","title":"Null, Undefined & Special Values"},{"slug":"type-conversion-coercion","title":"Type Conversion & Coercion"}]},{"id":"m3","title":"Operators","lessons":[{"slug":"arithmetic-operators","title":"Arithmetic Operators"},{"slug":"assignment-operators","title":"Assignment Operators"},{"slug":"comparison-operators","title":"Comparison Operators"},{"slug":"logical-operators","title":"Logical Operators"},{"slug":"ternary-operator","title":"Ternary Operator"}]},{"id":"m4","title":"Control Flow","lessons":[{"slug":"if-else-if-else","title":"If, Else If, Else"},{"slug":"switch-statements","title":"Switch Statements"},{"slug":"truthy-falsy-values","title":"Truthy & Falsy Values"}]},{"id":"m5","title":"Loops","lessons":[{"slug":"for-loop","title":"For Loop"},{"slug":"while-loop","title":"While Loop"},{"slug":"do-while-loop","title":"Do...While Loop"},{"slug":"break-continue","title":"Break & Continue"}]},{"id":"m6","title":"Functions","lessons":[{"slug":"function-declarations","title":"Function Declarations"},{"slug":"function-expressions-arrow-functions","title":"Function Expressions & Arrow Functions"},{"slug":"parameters-return-values-defaults","title":"Parameters, Return Values & Defaults"},{"slug":"rest-parameters-spread","title":"Rest Parameters & Spread"},{"slug":"callback-functions","title":"Callback Functions"}]},{"id":"m7","title":"Arrays","lessons":[{"slug":"creating-accessing-arrays","title":"Creating & Accessing Arrays"},{"slug":"array-methods-push-pop-shift-unshift","title":"Array Methods: push, pop, shift, unshift"},{"slug":"map-filter-reduce","title":"map, filter, reduce"},{"slug":"more-array-iteration-methods","title":"More Array Iteration Methods"}]},{"id":"m8","title":"Objects","lessons":[{"slug":"creating-objects-properties","title":"Creating Objects & Properties"},{"slug":"object-methods","title":"Object Methods"},{"slug":"object-keys-values-entries-destructuring","title":"Object.keys, values, entries & Destructuring"}]},{"id":"m9","title":"DOM Manipulation","lessons":[{"slug":"selecting-elements","title":"Selecting Elements"},{"slug":"changing-content-styles","title":"Changing Content & Styles"},{"slug":"adding-removing-elements","title":"Adding & Removing Elements"},{"slug":"event-listeners","title":"Event Listeners"},{"slug":"forms-handling","title":"Forms Handling"}]},{"id":"m10","title":"Events","lessons":[{"slug":"click-mouse-events","title":"Click & Mouse Events"},{"slug":"keyboard-events","title":"Keyboard Events"},{"slug":"event-bubbling-delegation","title":"Event Bubbling & Delegation"}]},{"id":"m11","title":"ES6+ Features","lessons":[{"slug":"template-literals-enhanced-objects","title":"Template Literals & Enhanced Objects"},{"slug":"destructuring-deep-dive","title":"Destructuring Deep Dive"},{"slug":"modules-import-export","title":"Modules: import & export"}]},{"id":"m12","title":"Asynchronous JavaScript","lessons":[{"slug":"callbacks-the-event-loop","title":"Callbacks & The Event Loop"},{"slug":"promises","title":"Promises"},{"slug":"async-await","title":"Async/Await"},{"slug":"fetch-api","title":"Fetch API"}]},{"id":"m13","title":"Error Handling","lessons":[{"slug":"try-catch-finally","title":"Try, Catch, Finally"},{"slug":"throwing-custom-errors-debugging","title":"Throwing Custom Errors & Debugging"}]},{"id":"m14","title":"Advanced JavaScript","lessons":[{"slug":"closures-scope","title":"Closures & Scope"},{"slug":"the-this-keyword-prototypes","title":"The 'this' Keyword & Prototypes"},{"slug":"classes-inheritance","title":"Classes & Inheritance"}]},{"id":"m15","title":"Browser APIs","lessons":[{"slug":"localstorage-sessionstorage","title":"LocalStorage & SessionStorage"},{"slug":"geolocation-other-browser-apis","title":"Geolocation & Other Browser APIs"}]},{"id":"m16","title":"Projects","lessons":[{"slug":"project-counter-app","title":"Project: Counter App"},{"slug":"project-to-do-list","title":"Project: To-Do List"},{"slug":"project-calculator","title":"Project: Calculator"},{"slug":"project-weather-app","title":"Project: Weather App"}]},{"id":"m17","title":"JavaScript Engine Internals","lessons":[{"slug":"execution-context-call-stack","title":"Execution Context & Call Stack"},{"slug":"event-loop-microtasks-macrotasks","title":"Event Loop, Microtasks & Macrotasks"},{"slug":"memory-management-garbage-collection","title":"Memory Management & Garbage Collection"}]},{"id":"m18","title":"Functional Programming","lessons":[{"slug":"pure-functions-side-effects","title":"Pure Functions & Side Effects"},{"slug":"immutability-data-transformation","title":"Immutability & Data Transformation"},{"slug":"function-composition-higher-order-functions","title":"Function Composition & Higher-Order Functions"}]},{"id":"m19","title":"OOP & Design Patterns","lessons":[{"slug":"oop-principles-in-javascript","title":"OOP Principles in JavaScript"},{"slug":"design-patterns-singleton-factory-observer","title":"Design Patterns: Singleton, Factory, Observer"}]},{"id":"m20","title":"Performance Optimization","lessons":[{"slug":"debouncing-throttling","title":"Debouncing & Throttling"},{"slug":"code-rendering-performance","title":"Code & Rendering Performance"}]},{"id":"m21","title":"Security & Testing","lessons":[{"slug":"web-security-basics-xss-csrf-more","title":"Web Security Basics: XSS, CSRF & More"},{"slug":"testing-basics-unit-testing","title":"Testing Basics: Unit Testing"}]},{"id":"m22","title":"Build Tools & Ecosystem","lessons":[{"slug":"npm-the-package-manager","title":"npm: The Package Manager"},{"slug":"bundlers-vite-webpack-the-build-pipeline","title":"Bundlers: Vite, Webpack & the Build Pipeline"}]}]},{"slug":"react","title":"React","tagline":"Modern UI development","description":"Build fast, component-based user interfaces with hooks, state, and routing.","lang":"jsx","color":"#61DAFB","modules":[{"id":"r1","title":"React Foundations","lessons":[{"slug":"what-is-react","title":"What is React?"},{"slug":"jsx-html-in-javascript","title":"JSX — HTML in JavaScript"},{"slug":"components-props","title":"Components & Props"},{"slug":"state-with-usestate","title":"State with useState"}]},{"id":"r2","title":"Effects, Events & Lists","lessons":[{"slug":"handling-events","title":"Handling Events"},{"slug":"conditional-rendering-lists","title":"Conditional Rendering & Lists"},{"slug":"useeffect-side-effects","title":"useEffect — Side Effects"},{"slug":"fetching-data","title":"Fetching Data"}]},{"id":"r3","title":"Hooks & State Management","lessons":[{"slug":"rules-of-hooks","title":"Rules of Hooks"},{"slug":"useref-usememo","title":"useRef & useMemo"},{"slug":"custom-hooks","title":"Custom Hooks"},{"slug":"context-api","title":"Context API"}]},{"id":"r4","title":"Routing, Forms & Real Apps","lessons":[{"slug":"react-router","title":"React Router"},{"slug":"forms-with-react-hook-form","title":"Forms with React Hook Form"},{"slug":"performance-keys-memo-lazy","title":"Performance: keys, memo, lazy"},{"slug":"building-shipping-a-react-app","title":"Building & Shipping a React App"}]},{"id":"r5","title":"Advanced Hooks","lessons":[{"slug":"usereducer-predictable-state","title":"useReducer — Predictable State"},{"slug":"usecallback-usememo-deep-dive","title":"useCallback & useMemo (deep dive)"},{"slug":"uselayouteffect-useimperativehandle","title":"useLayoutEffect & useImperativeHandle"},{"slug":"suspense-error-boundaries","title":"Suspense & Error Boundaries"}]},{"id":"r6","title":"State Management at Scale","lessons":[{"slug":"choosing-the-right-state-tool","title":"Choosing the Right State Tool"},{"slug":"zustand-tiny-global-store","title":"Zustand — Tiny Global Store"},{"slug":"redux-toolkit-modern-redux","title":"Redux Toolkit — Modern Redux"},{"slug":"context-pitfalls","title":"Context Pitfalls"}]},{"id":"r7","title":"Data Fetching with React Query","lessons":[{"slug":"why-react-query","title":"Why React Query?"},{"slug":"mutations-cache-invalidation","title":"Mutations & Cache Invalidation"},{"slug":"pagination-infinite-queries","title":"Pagination & Infinite Queries"},{"slug":"stale-time-cache-time-devtools","title":"Stale Time, Cache Time & Devtools"}]},{"id":"r8","title":"Testing & Accessibility","lessons":[{"slug":"vitest-testing-library-setup","title":"Vitest + Testing Library Setup"},{"slug":"mocking-apis-with-msw","title":"Mocking APIs with MSW"},{"slug":"accessibility-a11y-essentials","title":"Accessibility (a11y) Essentials"},{"slug":"end-to-end-tests-with-playwright","title":"End-to-End Tests with Playwright"}]},{"id":"r9","title":"Performance & Patterns","lessons":[{"slug":"profiling-with-react-devtools","title":"Profiling with React DevTools"},{"slug":"virtualization-for-long-lists","title":"Virtualization for Long Lists"},{"slug":"code-splitting-lazy-loading","title":"Code Splitting & Lazy Loading"},{"slug":"component-patterns-compound-render-props-slots","title":"Component Patterns: Compound, Render Props, Slots"}]},{"id":"r10","title":"Ecosystem & Beyond","lessons":[{"slug":"ssr-ssg-next-js-intro","title":"SSR, SSG & Next.js Intro"},{"slug":"react-server-components-rsc","title":"React Server Components (RSC)"},{"slug":"animations-with-framer-motion","title":"Animations with Framer Motion"},{"slug":"shipping-a-production-react-app","title":"Shipping a Production React App"}]},{"id":"r11","title":"Mini Project — Task Manager","lessons":[{"slug":"architecture-component-tree","title":"Architecture & Component Tree"},{"slug":"state-persistence-reducers","title":"State, Persistence & Reducers"},{"slug":"ship-it-accessibility-deploy","title":"Ship It — Accessibility & Deploy"}]},{"id":"r12","title":"Capstone — Production Notes App","lessons":[{"slug":"brief-architecture-decisions","title":"Brief & Architecture Decisions"},{"slug":"build-test-submit","title":"Build, Test & Submit"}]}]},{"slug":"typescript","title":"TypeScript","tagline":"JavaScript with types","description":"Catch bugs early and write safer JavaScript with static types and generics.","lang":"ts","color":"#3178C6","modules":[{"id":"t1","title":"TypeScript Basics","lessons":[{"slug":"why-typescript","title":"Why TypeScript?"},{"slug":"primitive-types-inference","title":"Primitive Types & Inference"},{"slug":"arrays-tuples-objects","title":"Arrays, Tuples & Objects"},{"slug":"union-literal-types","title":"Union & Literal Types"}]},{"id":"t2","title":"Functions, Interfaces & Types","lessons":[{"slug":"functions-overloads","title":"Functions & Overloads"},{"slug":"interfaces-vs-type-aliases","title":"Interfaces vs Type Aliases"},{"slug":"generics-in-depth","title":"Generics in Depth"},{"slug":"enums-const-assertions","title":"Enums & const assertions"}]},{"id":"t3","title":"Advanced Types","lessons":[{"slug":"utility-types","title":"Utility Types"},{"slug":"mapped-conditional-types","title":"Mapped & Conditional Types"},{"slug":"type-guards-narrowing","title":"Type Guards & Narrowing"},{"slug":"modules-declarations","title":"Modules & Declarations"}]},{"id":"t4","title":"TypeScript in Practice","lessons":[{"slug":"typescript-with-react","title":"TypeScript with React"},{"slug":"validating-external-data-with-zod","title":"Validating External Data with Zod"},{"slug":"tsconfig-strictness","title":"tsconfig & Strictness"},{"slug":"migrating-js-ts","title":"Migrating JS → TS"}]},{"id":"t5","title":"Advanced Generics & Inference","lessons":[{"slug":"generic-constraints","title":"Generic Constraints"},{"slug":"infer-conditional-types","title":"infer & Conditional Types"},{"slug":"template-literal-types","title":"Template Literal Types"},{"slug":"satisfies-operator","title":"satisfies Operator"}]},{"id":"t6","title":"Async, Errors & Branded Types","lessons":[{"slug":"typing-async-await-promises","title":"Typing async/await & Promises"},{"slug":"result-types-vs-throwing","title":"Result Types vs Throwing"},{"slug":"branded-nominal-types","title":"Branded / Nominal Types"},{"slug":"discriminated-unions-in-practice","title":"Discriminated Unions in Practice"}]},{"id":"t7","title":"TypeScript on the Backend (Node)","lessons":[{"slug":"setting-up-node-ts-tsx-esbuild","title":"Setting up Node + TS (tsx, esbuild)"},{"slug":"typing-express-handlers","title":"Typing Express Handlers"},{"slug":"end-to-end-type-safety-with-trpc","title":"End-to-End Type Safety with tRPC"},{"slug":"working-with-databases-prisma","title":"Working with Databases (Prisma)"}]},{"id":"t8","title":"Tooling, Testing & Best Practices","lessons":[{"slug":"eslint-typescript-eslint","title":"ESLint + typescript-eslint"},{"slug":"vitest-type-testing","title":"Vitest + Type Testing"},{"slug":"publishing-a-typed-library","title":"Publishing a Typed Library"},{"slug":"architecting-a-large-ts-codebase","title":"Architecting a Large TS Codebase"}]},{"id":"t9","title":"Mini Project — Typed Task Manager","lessons":[{"slug":"model-tasks-with-unions-literal-types","title":"Model Tasks with Unions & Literal Types"},{"slug":"a-typed-reducer-app-state","title":"A Typed Reducer & App State"},{"slug":"validate-saved-data-with-zod","title":"Validate Saved Data with Zod"}]},{"id":"t10","title":"Capstone — Type-Safe Notes App","lessons":[{"slug":"a-typed-api-layer","title":"A Typed API Layer"},{"slug":"a-typed-react-client-strict-tsconfig","title":"A Typed React Client & Strict tsconfig"}]}]}]`),Fa=`modulepreload`,Ia=function(e){return`/`+e},La={},Ra={},za=function(e){return e.pathname.endsWith(`.css`)},Ba=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Va=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Ia(t,n);let r=s(t),i=za(r);return Ba(La,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Ra[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Fa,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Ra[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Ra[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Ha=Pa,Ua=e=>Ha.find(t=>t.slug===e),Wa=e=>e.modules.reduce((e,t)=>e+t.lessons.length,0),Ga=e=>e.modules.flatMap(e=>e.lessons.map(t=>({...t,module:e.title}))),Ka=Object.assign({"/src/content/learn/javascript.json":()=>Va(()=>import(`./javascript-CziVCFHH.js`),[]),"/src/content/learn/react.json":()=>Va(()=>import(`./react-Rp5qw2x-.js`),[]),"/src/content/learn/typescript.json":()=>Va(()=>import(`./typescript-BIMIoUrJ.js`),[])}),qa={},Ja=e=>Object.entries(Ka).find(([t])=>t.endsWith(`/${e}.json`))?.[1];async function Ya(e){if(qa[e])return qa[e];let t=Ja(e);if(t)return qa[e]=(await t()).default,qa[e]}function Xa(e){let[,t]=(0,_.useState)(0);return(0,_.useEffect)(()=>{if(!e||qa[e])return;let n=!0;return Ya(e).then(()=>n&&t(e=>e+1)),()=>{n=!1}},[e]),e?qa[e]:void 0}var Za=e=>e.replace(/```[\s\S]*?```/g,` `).replace(/[*_`#>|]/g,``).replace(/\[([^\]]+)\]\([^)]+\)/g,`$1`).replace(/\s+/g,` `).trim(),Qa=e=>{let t=Za(e);return t.length>155?`${t.slice(0,152).replace(/\s+\S*$/,``)}…`:t},$a=`cg-learn-progress`,eo={},to=new Set;function no(){try{eo=JSON.parse(localStorage.getItem($a)||`{}`)||{}}catch{eo={}}}typeof window<`u`&&(no(),window.addEventListener(`storage`,e=>{e.key===$a&&(no(),to.forEach(e=>e()))}));var ro=[];function io(e){return(0,_.useSyncExternalStore)(e=>(to.add(e),()=>to.delete(e)),()=>eo[e]??ro,()=>ro)}function ao(e,t,n){let r=new Set(eo[e]??[]);n?r.add(t):r.delete(t),eo={...eo,[e]:[...r]};try{localStorage.setItem($a,JSON.stringify(eo))}catch{}to.forEach(e=>e())}var oo=e=>btoa(unescape(encodeURIComponent(e))),so=e=>e.play?`/playground?lang=${e.play.lang}&code=${encodeURIComponent(oo(e.play.code))}`:null,co=[`split-text`,`border-beam`,`grid-beams`,`scramble-text`,`spotlight-card`,`dock`],lo=[`All`,...Li.categories],uo={"Text Animations":`Text`,"Scroll & Cursor":`Scroll & cursor`,"Cards & UI":`Cards & UI`},fo=`aurora`;function po(){R(`CoderGallery: free animated React components, lessons and a playground`,`${I.length} free, copy-paste animated React components, beginner JavaScript, React and TypeScript lessons, and an in-browser playground. From @codergallery.`,`/`);let[e,t]=(0,_.useState)(`All`),n=e=>I.findIndex(t=>t.slug===e)+1,r=Ha.reduce((e,t)=>e+Wa(t),0),i=e===`All`?co.map(e=>I.find(t=>t.slug===e)).filter(Boolean):I.filter(t=>t.category===e).slice(0,6),a=e=>e===`All`?I.length:I.filter(t=>t.category===e).length,o=I.find(e=>e.slug===fo);return(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(`section`,{className:`container pb-16 pt-32 sm:pt-40`,children:[(0,j.jsxs)(`div`,{className:`enter rule flex items-center justify-between pt-4`,children:[(0,j.jsx)(`span`,{className:`meta`,children:`CoderGallery · Since 2016`}),(0,j.jsxs)(`span`,{className:`meta hidden sm:inline`,children:[`Collection 01 · `,I.length,` works`]})]}),(0,j.jsxs)(`div`,{className:`mt-14 grid grid-cols-1 items-end gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(`h1`,{className:`enter h-display`,style:{"--i":1},children:[`Motion, `,(0,j.jsx)(`em`,{children:`hand-tuned`}),` for React.`]}),(0,j.jsx)(`p`,{className:`enter muted mt-7 max-w-[34rem] text-[1.0625rem] leading-relaxed`,style:{"--i":2},children:`A small, curated collection of animated components. One file each, free to copy. Tweak them live, install with one command, or hand them to your AI editor.`}),(0,j.jsxs)(`div`,{className:`enter mt-9 flex flex-wrap items-center gap-x-7 gap-y-4`,style:{"--i":3},children:[(0,j.jsxs)(O,{to:`/components`,className:`h-btn`,children:[`Browse the collection `,(0,j.jsx)(A,{size:16,className:`h-arrow`})]}),(0,j.jsxs)(O,{to:`/playground`,className:`h-link`,children:[`Open the playground `,(0,j.jsx)(A,{size:15,className:`h-arrow`})]})]}),(0,j.jsxs)(`a`,{href:`https://instagram.com/codergallery`,target:`_blank`,rel:`noreferrer`,className:`enter work group mt-10 inline-flex items-center gap-3`,style:{"--i":4},children:[(0,j.jsx)(`span`,{className:`grid h-9 w-9 place-items-center rounded-full border border-[color:var(--h-line-2)]`,children:(0,j.jsx)(ln,{size:16})}),(0,j.jsxs)(`span`,{className:`text-[15px]`,children:[(0,j.jsx)(`span`,{className:`work-title font-medium`,children:`138K developers`}),` `,(0,j.jsx)(`span`,{className:`muted`,children:`follow @codergallery`})]})]}),(0,j.jsxs)(`p`,{className:`enter meta mt-6 flex flex-wrap items-center gap-x-3 gap-y-2`,style:{"--i":5},children:[(0,j.jsx)(`span`,{children:`Works with`}),(0,j.jsx)(`span`,{className:`chip-h`,children:`Cursor`}),(0,j.jsx)(`span`,{className:`chip-h`,children:`Claude`}),(0,j.jsx)(`span`,{className:`chip-h`,children:`Lovable`}),(0,j.jsx)(`span`,{className:`chip-h`,children:`shadcn CLI`})]})]}),(0,j.jsx)(`div`,{className:`enter`,style:{"--i":2},children:(0,j.jsx)(ka,{})})]})]}),(0,j.jsx)(`section`,{className:`container`,children:(0,j.jsx)(L,{children:(0,j.jsx)(`dl`,{className:`rule-2 grid grid-cols-2 md:grid-cols-4`,children:[[String(I.length),`Components`],[String(r),`Free lessons`],[`4`,`Code versions each`],[`$0`,`Price, forever`]].map(([e,t],n)=>(0,j.jsxs)(`div`,{className:`py-7 ${n?`md:border-l md:border-[color:var(--h-line)] md:pl-7`:``} ${n%2?`border-l border-[color:var(--h-line)] pl-6 md:pl-7`:``}`,children:[(0,j.jsx)(`dt`,{className:`meta`,children:t}),(0,j.jsx)(`dd`,{className:`serif mt-2 text-5xl leading-none`,children:e})]},t))})})}),(0,j.jsxs)(`section`,{className:`container py-24`,children:[(0,j.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-6`,children:[(0,j.jsxs)(L,{children:[(0,j.jsx)(`span`,{className:`meta`,children:`The collection`}),(0,j.jsxs)(`h2`,{className:`h-title mt-4 max-w-xl`,children:[`Small pieces, `,(0,j.jsx)(`em`,{children:`made with care.`})]})]}),(0,j.jsx)(L,{i:1,children:(0,j.jsxs)(O,{to:`/components`,className:`h-link`,children:[`See all `,I.length,` `,(0,j.jsx)(A,{size:15,className:`h-arrow`})]})})]}),(0,j.jsx)(L,{i:1,children:(0,j.jsx)(`div`,{className:`-mx-1 mt-10 flex gap-2 overflow-x-auto px-1 pb-1`,role:`tablist`,"aria-label":`Filter by category`,children:lo.map(n=>(0,j.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":e===n,onClick:()=>t(n),className:`tab-h inline-flex shrink-0 items-center gap-2`,children:[uo[n]??n,(0,j.jsx)(`span`,{className:`font-mono text-[11px] opacity-60`,children:a(n)})]},n))})}),(0,j.jsx)(`div`,{className:`mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3`,role:`tabpanel`,children:i.map((t,r)=>(0,j.jsx)(`div`,{className:`enter`,style:{"--i":r%3},children:(0,j.jsx)(Ta,{item:t,n:n(t.slug)})},`${e}-${t.slug}`))})]}),(0,j.jsxs)(`section`,{className:`container pb-24`,children:[(0,j.jsx)(L,{children:(0,j.jsxs)(`div`,{className:`rule-2 flex flex-wrap items-end justify-between gap-6 pt-12`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`span`,{className:`meta`,children:`How it works`}),(0,j.jsxs)(`h2`,{className:`h-title mt-4`,children:[`From gallery `,(0,j.jsx)(`em`,{children:`to your app.`})]})]}),(0,j.jsx)(`p`,{className:`muted max-w-sm`,children:`No package to add and nothing to configure. Pick JavaScript or TypeScript, plain CSS or Tailwind; the code is yours to keep.`})]})}),(0,j.jsxs)(`div`,{className:`mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3`,children:[(0,j.jsx)(L,{children:(0,j.jsxs)(O,{to:`/components/${o.slug}`,className:`panel-h work group flex h-full flex-col p-7`,children:[(0,j.jsxs)(`span`,{className:`flex items-center justify-between`,children:[(0,j.jsx)(`span`,{className:`serif-num text-3xl`,children:`01`}),(0,j.jsx)(Ln,{size:18,className:`muted`})]}),(0,j.jsx)(`h3`,{className:`work-title mt-6 text-xl font-medium tracking-tight`,children:`Tweak it live`}),(0,j.jsx)(`p`,{className:`muted mt-2 text-[15px] leading-relaxed`,children:`Colours, speed and text have controls. The code updates as you change them.`}),(0,j.jsxs)(`span`,{className:`h-link mt-auto self-start pt-7`,children:[`Try it on `,o.name,` `,(0,j.jsx)(A,{size:15,className:`h-arrow`})]})]})}),(0,j.jsx)(L,{i:1,children:(0,j.jsxs)(`div`,{className:`panel-h flex h-full flex-col p-7`,children:[(0,j.jsxs)(`span`,{className:`flex items-center justify-between`,children:[(0,j.jsx)(`span`,{className:`serif-num text-3xl`,children:`02`}),(0,j.jsx)(Vn,{size:18,className:`muted`})]}),(0,j.jsx)(`h3`,{className:`mt-6 text-xl font-medium tracking-tight`,children:`Install in one line`}),(0,j.jsx)(`p`,{className:`muted mt-2 text-[15px] leading-relaxed`,children:`The shadcn CLI drops the files straight into your project.`}),(0,j.jsxs)(`div`,{className:`code-h mt-auto flex items-center justify-between gap-3 px-4 py-3`,children:[(0,j.jsxs)(`code`,{className:`truncate`,children:[(0,j.jsx)(`span`,{className:`c`,children:`$`}),` `,_a(o.slug)]}),(0,j.jsx)(Ea,{text:_a(o.slug),className:`copy-h`})]})]})}),(0,j.jsx)(L,{i:2,children:(0,j.jsxs)(`div`,{className:`panel-h flex h-full flex-col p-7`,children:[(0,j.jsxs)(`span`,{className:`flex items-center justify-between`,children:[(0,j.jsx)(`span`,{className:`serif-num text-3xl`,children:`03`}),(0,j.jsx)(pn,{size:18,className:`muted`})]}),(0,j.jsx)(`h3`,{className:`mt-6 text-xl font-medium tracking-tight`,children:`Or hand it to your AI`}),(0,j.jsx)(`p`,{className:`muted mt-2 text-[15px] leading-relaxed`,children:`Copy a ready-made prompt with the full source. Paste it into Cursor, Claude or Lovable.`}),(0,j.jsx)(`div`,{className:`mt-auto pt-7`,children:(0,j.jsx)(Ea,{text:va(o),label:`Copy the ${o.name} prompt`,icon:(0,j.jsx)(pn,{size:15}),className:`h-btn !min-h-[42px] !text-[14px]`})})]})})]})]}),(0,j.jsx)(`section`,{className:`container pb-24`,children:(0,j.jsxs)(`div`,{className:`grid grid-cols-1 gap-6 lg:grid-cols-2`,children:[(0,j.jsx)(L,{children:(0,j.jsxs)(`div`,{className:`panel-h flex h-full flex-col p-8 sm:p-10`,children:[(0,j.jsx)(`span`,{className:`meta`,children:`The reading room`}),(0,j.jsxs)(`h2`,{className:`mt-4 text-3xl font-medium tracking-tight sm:text-4xl`,children:[`Learn the `,(0,j.jsx)(`span`,{className:`serif italic`,style:{color:`var(--h-accent)`},children:`fundamentals.`})]}),(0,j.jsx)(`p`,{className:`muted mt-3 max-w-md`,children:`Short lessons with code you can run. No account, no sign-up.`}),(0,j.jsx)(`ul`,{className:`mt-8 flex-1`,children:Ha.map(e=>(0,j.jsx)(`li`,{className:`rule`,children:(0,j.jsxs)(O,{to:`/learn/${e.slug}`,className:`work group flex items-center justify-between py-4`,children:[(0,j.jsx)(`span`,{className:`work-title font-medium`,children:e.title}),(0,j.jsxs)(`span`,{className:`flex items-center gap-4`,children:[(0,j.jsxs)(`span`,{className:`meta`,children:[Wa(e),` lessons`]}),(0,j.jsx)(A,{size:15,className:`h-arrow muted`})]})]})},e.slug))})]})}),(0,j.jsx)(L,{i:1,children:(0,j.jsxs)(O,{to:`/playground`,className:`panel-h work group flex h-full flex-col p-8 sm:p-10`,children:[(0,j.jsx)(`span`,{className:`meta`,children:`The studio`}),(0,j.jsxs)(`h2`,{className:`mt-4 text-3xl font-medium tracking-tight sm:text-4xl`,children:[`Try it in the `,(0,j.jsx)(`span`,{className:`serif italic`,style:{color:`var(--h-accent)`},children:`browser.`})]}),(0,j.jsx)(`p`,{className:`muted mt-3 max-w-md`,children:`Write JavaScript, React or TypeScript and see the result instantly.`}),(0,j.jsxs)(`pre`,{className:`code-h mt-8 flex-1 overflow-hidden p-5`,"aria-hidden":`true`,children:[(0,j.jsx)(`span`,{className:`c`,children:`// counter.jsx`}),`
`,(0,j.jsx)(`span`,{className:`k`,children:`function`}),` `,(0,j.jsx)(`span`,{className:`t`,children:`Counter`}),`() `,`{`,`
  `,(0,j.jsx)(`span`,{className:`k`,children:`const`}),` [n, setN] = useState(`,(0,j.jsx)(`span`,{className:`t`,children:`0`}),`);`,`
  `,(0,j.jsx)(`span`,{className:`k`,children:`return`}),` `,`<`,`button onClick=`,`{`,`() => setN(n + `,(0,j.jsx)(`span`,{className:`t`,children:`1`}),`)`,`}`,`>`,`
    `,`clicked `,`{`,`n`,`}`,` times`,`
  `,`</`,`button`,`>`,`;`,`
}`]}),(0,j.jsxs)(`span`,{className:`h-link mt-7 self-start`,children:[`Open the playground `,(0,j.jsx)(A,{size:15,className:`h-arrow`})]})]})})]})}),(0,j.jsx)(Aa,{}),(0,j.jsx)(Ma,{})]})}function mo({eyebrow:e,aside:t,title:n,lede:r,children:i}){return(0,j.jsxs)(`header`,{children:[(0,j.jsx)(L,{children:(0,j.jsxs)(`div`,{className:`rule flex items-center justify-between gap-4 pt-4`,children:[(0,j.jsx)(`span`,{className:`meta`,children:e}),t&&(0,j.jsx)(`span`,{className:`meta hidden sm:inline`,children:t})]})}),(0,j.jsx)(L,{i:1,children:(0,j.jsx)(`h1`,{className:`h-page mt-12 max-w-4xl`,children:n})}),r&&(0,j.jsx)(L,{i:2,children:(0,j.jsx)(`p`,{className:`muted mt-6 max-w-[38rem] text-[1.0625rem] leading-relaxed`,children:r})}),i]})}function ho(){let[e,t]=Vt(),n=e.get(`category`)??`All`,r=e.get(`q`)??``;R(`${I.length} free animated React components | CoderGallery`,`Copy-paste animated React components: backgrounds, text animations, cards and cursor effects. Zero dependencies, live controls, one-command install.`,`/components`);let i=(0,_.useMemo)(()=>I.filter(e=>(n===`All`||e.category===n)&&(!r||`${e.name} ${e.tagline} ${e.category}`.toLowerCase().includes(r.toLowerCase()))),[n,r]),a=(n,r)=>{let i=new URLSearchParams(e);!r||r===`All`?i.delete(n):i.set(n,r),t(i,{replace:!0})};return(0,j.jsxs)(`div`,{className:`container pb-16 pt-32 sm:pt-40`,children:[(0,j.jsx)(mo,{eyebrow:`The collection`,aside:`${I.length} works · ${ua.length} rooms`,title:(0,j.jsxs)(j.Fragment,{children:[`Copy. Paste. `,(0,j.jsx)(`em`,{children:`Move.`})]}),lede:`${I.length} animated React components with zero dependencies. Open one to tweak it live, then copy the code, run the install command, or copy a prompt for your AI editor.`}),(0,j.jsxs)(`div`,{className:`rule-2 mt-14 flex flex-col gap-4 pt-6 lg:flex-row lg:items-center lg:justify-between`,children:[(0,j.jsx)(`div`,{className:`flex flex-wrap gap-2`,role:`tablist`,"aria-label":`Categories`,children:[`All`,...ua].map(e=>(0,j.jsxs)(`button`,{role:`tab`,"aria-selected":n===e,onClick:()=>a(`category`,e),className:`tab-h`,children:[e,(0,j.jsx)(`span`,{className:`ml-1.5 opacity-60`,children:e===`All`?I.length:I.filter(t=>t.category===e).length})]},e))}),(0,j.jsxs)(`label`,{className:`relative block lg:w-72`,children:[(0,j.jsx)(Fn,{size:16,className:`muted pointer-events-none absolute left-4 top-1/2 -translate-y-1/2`}),(0,j.jsx)(`input`,{value:r,onChange:e=>a(`q`,e.target.value),placeholder:`Search components`,"aria-label":`Search components`,className:`field-h py-2.5 pl-10 pr-4 text-sm`})]})]}),(0,j.jsx)(`div`,{className:`mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3`,children:i.map(e=>(0,j.jsx)(Ta,{item:e,n:I.indexOf(e)+1},e.slug))}),!i.length&&(0,j.jsxs)(`p`,{className:`muted mt-16 text-center`,children:[`No components match “`,r,`”.`]})]})}var go=`cg-favorites`,_o=`cg-favorites`;function vo(){try{let e=JSON.parse(localStorage.getItem(go)||`[]`);return Array.isArray(e)?e.filter(e=>typeof e==`string`):[]}catch{return[]}}function yo(){let[e,t]=(0,_.useState)([]);return(0,_.useEffect)(()=>{t(vo());let e=()=>t(vo());return window.addEventListener(_o,e),window.addEventListener(`storage`,e),()=>{window.removeEventListener(_o,e),window.removeEventListener(`storage`,e)}},[]),{favs:e,isFav:t=>e.includes(t),toggle:e=>{let n=vo().includes(e)?vo().filter(t=>t!==e):[...vo(),e];try{localStorage.setItem(go,JSON.stringify(n))}catch{}t(n),window.dispatchEvent(new Event(_o))}}}function bo({current:e,onNavigate:t,autoFocus:n=!1}){let[r,i]=(0,_.useState)(``),a=(0,_.useRef)(null),{favs:o}=yo();(0,_.useEffect)(()=>{n&&a.current?.focus();let e=e=>{let t=e.target;e.key===`/`&&!/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)&&!t.isContentEditable&&(e.preventDefault(),a.current?.focus())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[n]);let s=(0,_.useMemo)(()=>{let e=r.trim().toLowerCase();return t=>{if(!e)return!0;let n=I.find(e=>e.slug===t);return`${n.name} ${n.tagline} ${n.category}`.toLowerCase().includes(e)}},[r]),c=[...o.length?[{title:`Favourites`,items:o.filter(e=>I.some(t=>t.slug===e))}]:[],...ua.map(e=>({title:e,items:I.filter(t=>t.category===e).map(e=>e.slug)}))].map(e=>({...e,items:e.items.filter(s)})).filter(e=>e.items.length);return(0,j.jsxs)(`nav`,{"aria-label":`All components`,className:`text-[14px]`,children:[(0,j.jsxs)(`label`,{className:`relative block`,children:[(0,j.jsx)(Fn,{size:15,className:`muted pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2`}),(0,j.jsx)(`input`,{ref:a,value:r,onChange:e=>i(e.target.value),onKeyDown:e=>e.key===`Escape`&&(i(``),e.currentTarget.blur()),placeholder:`Search`,"aria-label":`Search components`,className:`field-h py-2 pl-9 pr-9 text-[13.5px]`}),r?(0,j.jsx)(`button`,{type:`button`,onClick:()=>i(``),"aria-label":`Clear search`,className:`muted absolute right-3 top-1/2 -translate-y-1/2 hover:text-[color:var(--h-ink)]`,children:(0,j.jsx)(Un,{size:14})}):(0,j.jsx)(`kbd`,{className:`kbd-h pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 lg:inline-grid`,"aria-hidden":`true`,children:`/`})]}),(0,j.jsxs)(`div`,{className:`mt-6 space-y-6`,children:[c.map(n=>(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(`div`,{className:`meta mb-2 flex items-center gap-1.5`,children:[n.title===`Favourites`&&(0,j.jsx)(Tn,{size:11,className:`fill-current`}),n.title]}),(0,j.jsx)(`ul`,{children:n.items.map(r=>{let i=I.find(e=>e.slug===r),a=r===e;return(0,j.jsx)(`li`,{children:(0,j.jsx)(O,{to:`/components/${r}`,onClick:t,"aria-current":a?`page`:void 0,className:`side-link flex items-center justify-between gap-2 py-1.5 pl-3 ${a?`is-on`:``}`,children:(0,j.jsx)(`span`,{className:`truncate`,children:i.name})})},`${n.title}-${r}`)})})]},n.title)),!c.length&&(0,j.jsxs)(`p`,{className:`muted text-[13px]`,children:[`Nothing matches “`,r,`”.`]})]})]})}function xo({value:e,onChange:t,className:n=``}){let r=(e,t,n)=>(0,j.jsx)(`button`,{type:`button`,onClick:n,"aria-pressed":t,className:`seg-h ${t?`is-on`:``}`,children:e},e);return(0,j.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 ${n}`,children:[(0,j.jsxs)(`div`,{className:`seg-group-h`,role:`group`,"aria-label":`Language`,children:[r(`JS`,e.lang===`js`,()=>t({...e,lang:`js`})),r(`TS`,e.lang===`ts`,()=>t({...e,lang:`ts`}))]}),(0,j.jsxs)(`div`,{className:`seg-group-h`,role:`group`,"aria-label":`Styling`,children:[r(`CSS`,e.styling===`css`,()=>t({...e,styling:`css`})),r(`Tailwind`,e.styling===`tw`,()=>t({...e,styling:`tw`}))]})]})}var So=`cg-flavor`,Co=`cg-flavor`;function wo(){try{let e=JSON.parse(localStorage.getItem(So)||`null`);if(e&&(e.lang===`js`||e.lang===`ts`)&&(e.styling===`css`||e.styling===`tw`))return e}catch{}return pa}function To(){let[e,t]=(0,_.useState)(pa);return(0,_.useEffect)(()=>{t(wo());let e=()=>t(wo());return window.addEventListener(Co,e),()=>window.removeEventListener(Co,e)},[]),[e,e=>{try{localStorage.setItem(So,JSON.stringify(e))}catch{}t(e),window.dispatchEvent(new Event(Co))}]}var Eo=[`#B3C7A6`,`#D98E6E`,`#E3C98A`,`#ECE8DF`,`#7C9CB8`,`#9B8FD1`,`#E07A9B`,`#5FB3A1`,`#FF8A3D`,`#FF3D8B`,`#7C5CFF`,`#FFFFFF`],Do=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function Oo(e){let t=e.trim(),n=t.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);if(n){let e=n[1].length===3?n[1].replace(/./g,`$&$&`):n[1],t=parseInt(e,16);return[t>>16&255,t>>8&255,t&255]}return(n=t.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i))?[Number(n[1]),Number(n[2]),Number(n[3])]:null}var ko=(e,t,n)=>`#`+[e,t,n].map(e=>Math.round(e).toString(16).padStart(2,`0`)).join(``).toUpperCase();function Ao(e,t,n){e/=255,t/=255,n/=255;let r=Math.max(e,t,n),i=r-Math.min(e,t,n),a=0;return i&&(a=r===e?(t-n)/i%6:r===t?(n-e)/i+2:(e-t)/i+4,a*=60,a<0&&(a+=360)),{h:a,s:r?i/r:0,v:r}}function jo({h:e,s:t,v:n}){let r=n*t,i=r*(1-Math.abs(e/60%2-1)),a=n-r,[o,s,c]=e<60?[r,i,0]:e<120?[i,r,0]:e<180?[0,r,i]:e<240?[0,i,r]:e<300?[i,0,r]:[r,0,i];return[(o+a)*255,(s+a)*255,(c+a)*255]}function Mo(e,t){let n=e.match(/^rgba\([^)]*,\s*([\d.]+)\s*\)$/i);if(!n)return t;let[r,i,a]=Oo(t);return`rgba(${r}, ${i}, ${a}, ${n[1]})`}function No({value:e,onChange:t,label:n}){let[r,i]=(0,_.useState)(!1),a=Oo(e)??[255,255,255],[o,s]=(0,_.useState)(()=>Ao(...a)),[c,l]=(0,_.useState)(ko(...a)),u=(0,_.useRef)(null);(0,_.useEffect)(()=>{let t=Oo(e);if(!t)return;let n=ko(...t);l(n),s(e=>ko(...jo(e))===n?e:Ao(...t))},[e]),(0,_.useEffect)(()=>{if(!r)return;let e=e=>{u.current&&!u.current.contains(e.target)&&i(!1)},t=e=>e.key===`Escape`&&i(!1);return document.addEventListener(`pointerdown`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`pointerdown`,e),document.removeEventListener(`keydown`,t)}},[r]);let d=n=>{s(n);let r=ko(...jo(n));l(r),t(Mo(e,r))},f=(e,t)=>{let n=e.currentTarget;n.setPointerCapture(e.pointerId);let r=e=>{let r=n.getBoundingClientRect();t(Do((e.clientX-r.left)/r.width),Do((e.clientY-r.top)/r.height))};r(e);let i=()=>{n.removeEventListener(`pointermove`,r),n.removeEventListener(`pointerup`,i)};n.addEventListener(`pointermove`,r),n.addEventListener(`pointerup`,i)},p=ko(...jo(o)),m=ko(...jo({h:o.h,s:1,v:1}));return(0,j.jsxs)(`div`,{ref:u,className:`relative`,children:[(0,j.jsxs)(`button`,{type:`button`,onClick:()=>i(e=>!e),"aria-expanded":r,"aria-label":`${n}: ${p}. Change colour`,className:`flex items-center gap-2 rounded-full border border-[color:var(--h-line-2)] py-1 pl-1 pr-3 transition hover:border-[color:var(--h-ink)]`,children:[(0,j.jsx)(`span`,{className:`h-6 w-6 rounded-full border border-black/10`,style:{background:e}}),(0,j.jsx)(`span`,{className:`font-mono text-xs text-fg-2`,children:p})]}),r&&(0,j.jsxs)(`div`,{className:`cp-pop absolute right-0 top-[calc(100%+8px)] z-30 w-[248px] p-3`,role:`dialog`,"aria-label":`${n} colour`,children:[(0,j.jsx)(`div`,{className:`relative h-36 cursor-crosshair touch-none rounded-[4px]`,style:{background:`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${m})`},onPointerDown:e=>f(e,(e,t)=>d({...o,s:e,v:1-t})),children:(0,j.jsx)(`span`,{className:`pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,.35)]`,style:{left:`${o.s*100}%`,top:`${(1-o.v)*100}%`,background:p}})}),(0,j.jsx)(`div`,{className:`relative mt-3 h-3 cursor-pointer touch-none rounded-full`,style:{background:`linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)`},onPointerDown:e=>f(e,e=>d({...o,h:Math.min(359.9,e*360)})),role:`slider`,"aria-label":`Hue`,"aria-valuemin":0,"aria-valuemax":360,"aria-valuenow":Math.round(o.h),tabIndex:0,onKeyDown:e=>{(e.key===`ArrowRight`||e.key===`ArrowLeft`)&&(e.preventDefault(),d({...o,h:(o.h+(e.key===`ArrowRight`?5:-5)+360)%360}))},children:(0,j.jsx)(`span`,{className:`pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,.35)]`,style:{left:`${o.h/360*100}%`,background:m}})}),(0,j.jsx)(`div`,{className:`mt-3 grid grid-cols-6 gap-1.5`,children:Eo.map(e=>(0,j.jsx)(`button`,{type:`button`,"aria-label":e,onClick:()=>{let t=Oo(e);d(Ao(...t))},className:`h-7 rounded-[4px] border transition hover:scale-105 ${p===e?`border-[color:var(--h-ink)]`:`border-black/10`}`,style:{background:e}},e))}),(0,j.jsxs)(`label`,{className:`mt-3 flex items-center gap-2`,children:[(0,j.jsx)(`span`,{className:`meta`,children:`Hex`}),(0,j.jsx)(`input`,{value:c,spellCheck:!1,onChange:n=>{l(n.target.value);let r=Oo(n.target.value);r&&/^#?[0-9a-f]{6}$/i.test(n.target.value.trim())&&(s(Ao(...r)),t(Mo(e,ko(...r))))},onBlur:()=>l(p),className:`field-h !rounded-md px-2.5 py-1.5 font-mono text-[13px] uppercase`})]})]})]})}function Po(){return R(`Page not found | CoderGallery`,`This page does not exist.`,`/404`,!0),(0,j.jsxs)(`div`,{className:`container flex min-h-[72vh] flex-col justify-center pb-10 pt-32`,children:[(0,j.jsxs)(`div`,{className:`rule flex items-center justify-between pt-4`,children:[(0,j.jsx)(`span`,{className:`meta`,children:`Error 404`}),(0,j.jsx)(`span`,{className:`meta hidden sm:inline`,children:`Room not found`})]}),(0,j.jsxs)(`h1`,{className:`h-page mt-12 max-w-3xl`,children:[`This piece moved, or `,(0,j.jsx)(`em`,{children:`never existed.`})]}),(0,j.jsx)(`p`,{className:`muted mt-6 max-w-md text-[1.0625rem]`,children:`Try the collection or the lessons instead.`}),(0,j.jsxs)(`div`,{className:`mt-9 flex flex-wrap items-center gap-x-7 gap-y-4`,children:[(0,j.jsxs)(O,{to:`/components`,className:`h-btn`,children:[`Browse the collection `,(0,j.jsx)(A,{size:16,className:`h-arrow`})]}),(0,j.jsxs)(O,{to:`/learn`,className:`h-link`,children:[`Go to Learn `,(0,j.jsx)(A,{size:15,className:`h-arrow`})]})]})]})}function Fo({c:e,value:t,onChange:n}){let r=(0,j.jsx)(`span`,{className:`text-[13px] text-fg-2`,children:e.label});switch(e.type){case`text`:return(0,j.jsxs)(`label`,{className:`block space-y-1.5`,children:[r,(0,j.jsx)(`input`,{value:String(t),onChange:e=>n(e.target.value),className:`field-h !rounded-md px-3 py-2 text-sm`})]});case`color`:return(0,j.jsxs)(`div`,{className:`flex items-center justify-between gap-3`,children:[r,(0,j.jsx)(No,{value:String(t),onChange:n,label:e.label})]});case`toggle`:return(0,j.jsxs)(`label`,{className:`flex cursor-pointer items-center justify-between gap-3`,children:[r,(0,j.jsx)(`button`,{role:`switch`,"aria-checked":!!t,onClick:()=>n(!t),className:`relative h-6 w-11 rounded-full transition ${t?`bg-[color:var(--h-accent)]`:`bg-overlay`}`,children:(0,j.jsx)(`span`,{className:`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${t?`left-[22px]`:`left-0.5`}`})})]});case`select`:return(0,j.jsxs)(`label`,{className:`block space-y-1.5`,children:[r,(0,j.jsx)(`div`,{className:`flex flex-wrap gap-1.5`,children:e.options.map(e=>(0,j.jsx)(`button`,{onClick:()=>n(e),"aria-pressed":t===e,className:`tab-h !px-3 !py-1 !text-[13px] ${t===e?`is-on`:``}`,children:e},e))})]});case`range`:return(0,j.jsxs)(`label`,{className:`block space-y-1.5`,children:[(0,j.jsxs)(`span`,{className:`flex justify-between`,children:[r,(0,j.jsx)(`span`,{className:`font-mono text-xs text-fg-3`,children:String(t)})]}),(0,j.jsx)(`input`,{type:`range`,min:e.min,max:e.max,step:e.step,value:Number(t),onChange:e=>n(Number(e.target.value)),className:`w-full accent-[color:var(--h-accent)]`})]})}}function Io({code:e}){return(0,j.jsxs)(`div`,{className:`relative`,children:[(0,j.jsx)(`pre`,{className:`code-block hl max-h-[520px] overflow-auto rounded p-5`,children:(0,j.jsx)(`code`,{children:e})}),(0,j.jsx)(`div`,{className:`absolute right-3 top-3`,children:(0,j.jsx)(Ea,{text:e,className:`grid h-8 w-8 place-items-center rounded-md bg-white/10 text-white/80 transition hover:bg-white/20`})})]})}function Lo(){let{slug:e=``}=Xe(),t=da(e),[n,r]=(0,_.useState)(t?Ca(t):{}),[i,a]=(0,_.useState)(`preview`),[o,s]=(0,_.useState)(0),[c,l]=To(),{isFav:u,toggle:d}=yo(),[f,p]=(0,_.useState)(!1),m=Je();(0,_.useEffect)(()=>{r(t?Ca(t):{}),a(`preview`),s(0),p(!1)},[t]),(0,_.useEffect)(()=>s(0),[c.lang,c.styling]),R(t?`${t.name}: free animated React component | CoderGallery`:`Component not found | CoderGallery`,t?`${t.tagline} Copy-paste React code, live controls and one-command install.`:``,`/components/${e}`);let h=I.findIndex(t=>t.slug===e),g=I[(h+1)%I.length],v=I[(h-1+I.length)%I.length],y=(0,_.useMemo)(()=>t?t.usage(n,t.defaults):``,[t,n]),b=t?ga(t,c):[];if((0,_.useEffect)(()=>{let e=e=>{let t=e.target;e.metaKey||e.ctrlKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable||t.getAttribute(`role`)===`slider`||(e.key===`ArrowRight`&&m(`/components/${g.slug}`),e.key===`ArrowLeft`&&m(`/components/${v.slug}`))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[m,g.slug,v.slug]),(0,_.useEffect)(()=>{if(!f)return;let e=e=>e.key===`Escape`&&p(!1);return window.addEventListener(`keydown`,e),document.body.style.overflow=`hidden`,()=>{window.removeEventListener(`keydown`,e),document.body.style.overflow=``}},[f]),!t)return(0,j.jsx)(Po,{});let x=u(t.slug);return(0,j.jsx)(`div`,{className:`container pb-16 pt-32 sm:pt-36`,children:(0,j.jsxs)(`div`,{className:`grid gap-12 lg:grid-cols-[208px_minmax(0,1fr)]`,children:[(0,j.jsx)(`aside`,{className:`hidden lg:block`,children:(0,j.jsx)(`div`,{className:`side-scroll sticky top-28 max-h-[calc(100vh-8.5rem)] overflow-y-auto pb-8 pr-2`,children:(0,j.jsx)(bo,{current:t.slug})})}),f&&(0,j.jsxs)(`div`,{className:`fixed inset-0 z-[60] lg:hidden`,role:`dialog`,"aria-modal":`true`,"aria-label":`All components`,children:[(0,j.jsx)(`button`,{type:`button`,className:`absolute inset-0 bg-black/50`,"aria-label":`Close`,onClick:()=>p(!1)}),(0,j.jsxs)(`div`,{className:`sheet-h absolute inset-y-0 left-0 w-[86%] max-w-[340px] overflow-y-auto p-5 pt-6`,children:[(0,j.jsxs)(`div`,{className:`mb-5 flex items-center justify-between`,children:[(0,j.jsx)(`span`,{className:`meta`,children:`The collection`}),(0,j.jsx)(`button`,{type:`button`,onClick:()=>p(!1),className:`exh-btn`,"aria-label":`Close`,children:(0,j.jsx)(Un,{size:15})})]}),(0,j.jsx)(bo,{current:t.slug,onNavigate:()=>p(!1)})]})]}),(0,j.jsxs)(`div`,{className:`min-w-0`,children:[(0,j.jsx)(L,{children:(0,j.jsxs)(`div`,{className:`rule flex items-center justify-between gap-4 pt-4`,children:[(0,j.jsxs)(O,{to:`/components`,className:`h-link meta !text-[11.5px]`,children:[(0,j.jsx)(rn,{size:13,className:`h-arrow`}),` The collection`]}),(0,j.jsxs)(`span`,{className:`flex items-center gap-4`,children:[(0,j.jsxs)(`button`,{type:`button`,onClick:()=>p(!0),className:`h-link meta !text-[11.5px] lg:!hidden`,children:[(0,j.jsx)(Dn,{size:13}),` All `,I.length]}),(0,j.jsxs)(`span`,{className:`meta hidden sm:inline`,children:[`No. `,wa(h+1),` · `,t.category]})]})]})}),(0,j.jsxs)(`div`,{className:`mt-10 flex flex-wrap items-end justify-between gap-6`,children:[(0,j.jsxs)(L,{i:1,children:[(0,j.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,j.jsx)(`h1`,{className:`h-page`,children:t.name}),(0,j.jsx)(`button`,{type:`button`,onClick:()=>d(t.slug),"aria-pressed":x,"aria-label":x?`Remove from favourites`:`Add to favourites`,title:x?`Remove from favourites`:`Add to favourites`,className:`fav-h ${x?`is-on`:``}`,children:(0,j.jsx)(Tn,{size:18,className:x?`fill-current`:``})})]}),(0,j.jsx)(`p`,{className:`muted mt-4 max-w-2xl text-[1.0625rem] leading-relaxed`,children:t.tagline})]}),(0,j.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,j.jsx)(xo,{value:c,onChange:l,className:`mr-1`}),(0,j.jsx)(Ea,{text:va(t,c),label:`Copy prompt for AI`,icon:(0,j.jsx)(pn,{size:15})}),(0,j.jsx)(Ea,{text:_a(t.slug,c),label:`Copy install command`,icon:(0,j.jsx)(Vn,{size:15})})]})]}),(0,j.jsx)(`div`,{className:`mt-10 flex gap-2 sm:inline-flex`,role:`tablist`,children:[[`preview`,`Preview`,Cn],[`code`,`Code`,yn]].map(([e,t,n])=>(0,j.jsxs)(`button`,{role:`tab`,"aria-selected":i===e,onClick:()=>a(e),className:`tab-h inline-flex flex-1 items-center justify-center gap-2 !px-5`,children:[(0,j.jsx)(n,{size:15}),` `,t]},e))}),i===`preview`?(0,j.jsxs)(`div`,{className:`mt-4 grid gap-4 lg:grid-cols-[1fr_300px]`,children:[(0,j.jsx)(`div`,{className:`frame`,children:(0,j.jsx)(`div`,{className:`frame-stage relative h-[460px] sm:h-[540px]`,children:(0,j.jsx)(`div`,{className:`absolute inset-0 ${t.fullBleed?``:`flex items-center justify-center p-6`}`,children:t.preview(n)})})}),(0,j.jsxs)(`aside`,{className:`panel space-y-5 p-5`,children:[(0,j.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,j.jsx)(`span`,{className:`meta`,children:`Customise`}),(0,j.jsxs)(`button`,{onClick:()=>r(Ca(t)),className:`inline-flex items-center gap-1.5 text-xs text-fg-2 hover:text-foreground`,children:[(0,j.jsx)(Nn,{size:13}),` Reset`]})]}),t.controls.map(e=>(0,j.jsx)(Fo,{c:e,value:n[e.prop],onChange:t=>r(n=>({...n,[e.prop]:t}))},e.prop))]})]}):(0,j.jsxs)(`div`,{className:`mt-4 space-y-8`,children:[(0,j.jsxs)(`section`,{children:[(0,j.jsxs)(`div`,{className:`flex flex-wrap items-end justify-between gap-4`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(`h2`,{className:`text-2xl font-medium tracking-tight`,children:[(0,j.jsx)(`span`,{className:`serif-num mr-2`,children:`I.`}),`Install`]}),(0,j.jsxs)(`p`,{className:`mt-1 text-sm text-fg-2`,children:[`With the shadcn CLI in any React project`,c.styling===`tw`?` that uses Tailwind CSS (v3 or v4)`:``,`:`]})]}),(0,j.jsx)(xo,{value:c,onChange:l})]}),(0,j.jsx)(`div`,{className:`mt-3`,children:(0,j.jsx)(Io,{code:_a(t.slug,c)})}),(0,j.jsxs)(`p`,{className:`mt-3 text-sm text-fg-2`,children:[`Or copy `,b.length>1?`the ${b.length} files`:`the file`,` below into your project. No other dependencies.`]})]}),(0,j.jsxs)(`section`,{children:[(0,j.jsxs)(`h2`,{className:`text-2xl font-medium tracking-tight`,children:[(0,j.jsx)(`span`,{className:`serif-num mr-2`,children:`II.`}),`Source`]}),(0,j.jsx)(`div`,{className:`mt-3 flex gap-2`,children:b.map((e,t)=>(0,j.jsx)(`button`,{onClick:()=>s(t),"aria-pressed":o===t,className:`tab-h !py-1.5 font-mono !text-[13px] ${o===t?`is-on`:``}`,children:e.name},e.name))}),(0,j.jsx)(`div`,{className:`mt-3`,children:(0,j.jsx)(Io,{code:(b[o]??b[0]).code})})]})]}),(0,j.jsxs)(`section`,{className:`rule mt-14 pt-10`,children:[(0,j.jsx)(`h2`,{className:`text-2xl font-medium tracking-tight`,children:`Usage`}),(0,j.jsx)(`p`,{className:`mt-1 text-sm text-fg-2`,children:`Updates as you change the controls in Preview.`}),(0,j.jsx)(`div`,{className:`mt-3`,children:(0,j.jsx)(Io,{code:y})})]}),(0,j.jsxs)(`section`,{className:`mt-14`,children:[(0,j.jsx)(`h2`,{className:`text-2xl font-medium tracking-tight`,children:`Props`}),(0,j.jsx)(`div`,{className:`panel-h mt-4 overflow-x-auto`,children:(0,j.jsxs)(`table`,{className:`w-full min-w-[620px] text-left text-sm`,children:[(0,j.jsx)(`thead`,{children:(0,j.jsx)(`tr`,{children:[`Prop`,`Type`,`Default`,`Description`].map(e=>(0,j.jsx)(`th`,{className:`meta px-4 py-3 font-normal`,children:e},e))})}),(0,j.jsx)(`tbody`,{children:t.props.map(([e,t,n,r])=>(0,j.jsxs)(`tr`,{className:`border-t border-line-subtle`,children:[(0,j.jsx)(`td`,{className:`px-4 py-3 font-mono text-[13px]`,style:{color:`var(--h-accent)`},children:e}),(0,j.jsx)(`td`,{className:`px-4 py-3 font-mono text-[13px] text-fg-2`,children:t}),(0,j.jsx)(`td`,{className:`px-4 py-3 font-mono text-[13px] text-fg-2`,children:n}),(0,j.jsx)(`td`,{className:`px-4 py-3 text-fg-2`,children:r})]},e))})]})})]}),(0,j.jsxs)(`div`,{className:`rule-2 mt-16 grid gap-8 pt-8 sm:grid-cols-2`,children:[(0,j.jsxs)(O,{to:`/components/${v.slug}`,className:`work group flex items-center gap-5`,children:[(0,j.jsx)(rn,{size:24,className:`muted shrink-0`}),(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(`div`,{className:`meta`,children:[`Previous · No. `,wa(I.indexOf(v)+1)]}),(0,j.jsx)(`div`,{className:`work-title mt-2 text-2xl font-medium tracking-tight sm:text-3xl`,children:v.name})]})]}),(0,j.jsxs)(O,{to:`/components/${g.slug}`,className:`work group flex items-center justify-end gap-5 text-right`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(`div`,{className:`meta`,children:[`Next · No. `,wa(I.indexOf(g)+1)]}),(0,j.jsx)(`div`,{className:`work-title mt-2 text-2xl font-medium tracking-tight sm:text-3xl`,children:g.name})]}),(0,j.jsx)(A,{size:24,className:`h-arrow muted shrink-0`})]})]}),(0,j.jsxs)(`p`,{className:`meta mt-6 hidden text-center lg:block`,children:[`Tip: `,(0,j.jsx)(`kbd`,{className:`kbd-h inline-grid`,children:`←`}),` `,(0,j.jsx)(`kbd`,{className:`kbd-h inline-grid`,children:`→`}),` to move between works · `,(0,j.jsx)(`kbd`,{className:`kbd-h inline-grid`,children:`/`}),` to search`]})]})]})})}var Ro=Ha.reduce((e,t)=>e+Wa(t),0),zo=[`I`,`II`,`III`,`IV`,`V`,`VI`];function Bo({course:e,n:t}){let n=io(e.slug),r=Ga(e),i=r.length,a=Math.round(n.length/i*100),o=r.find(e=>!n.includes(e.slug))??r[0];return(0,j.jsxs)(`div`,{className:`panel-h work group relative flex h-full flex-col p-7 sm:p-8`,children:[(0,j.jsxs)(`div`,{className:`flex items-baseline justify-between gap-4`,children:[(0,j.jsxs)(`span`,{className:`serif-num text-3xl`,children:[zo[t]??t+1,`.`]}),(0,j.jsxs)(`span`,{className:`meta`,children:[e.modules.length,` modules · `,i,` lessons`]})]}),(0,j.jsx)(`h2`,{className:`mt-6 text-3xl font-medium tracking-tight`,children:(0,j.jsx)(O,{to:`/learn/${e.slug}`,className:`work-title after:absolute after:inset-0`,children:e.title})}),(0,j.jsx)(`p`,{className:`meta mt-2`,children:e.tagline}),(0,j.jsx)(`p`,{className:`muted mt-4 flex-1 text-[15px] leading-relaxed`,children:e.description}),(0,j.jsxs)(`div`,{className:`mt-8`,children:[(0,j.jsx)(`div`,{className:`h-px overflow-hidden bg-[color:var(--h-line-2)]`,children:(0,j.jsx)(`div`,{className:`h-full bg-[color:var(--h-accent)] transition-[width]`,style:{width:`${a}%`}})}),(0,j.jsxs)(`div`,{className:`mt-3 flex items-center justify-between text-sm`,children:[(0,j.jsx)(`span`,{className:`meta`,children:n.length?`${n.length} of ${i} done`:`Not started`}),(0,j.jsxs)(O,{to:`/learn/${e.slug}/${o.slug}`,className:`h-link relative z-10`,children:[n.length?`Continue`:`Start`,` `,(0,j.jsx)(A,{size:14,className:`h-arrow`})]})]})]})]})}function Vo(){return R(`Learn JavaScript, React and TypeScript free | CoderGallery`,`${Ro} free, beginner-friendly lessons on JavaScript, React and TypeScript. Read, copy the code, run it in the playground. No account needed.`,`/learn`),(0,j.jsxs)(`div`,{className:`container pb-16 pt-32 sm:pt-40`,children:[(0,j.jsx)(mo,{eyebrow:`The reading room`,aside:`${Ha.length} courses · ${Ro} lessons`,title:(0,j.jsxs)(j.Fragment,{children:[`Read it. Run it. `,(0,j.jsx)(`em`,{children:`Get it.`})]}),lede:`${Ro} short lessons, from your first console.log to typed React apps. No account and no paywall. Your progress is saved on this device.`}),(0,j.jsx)(`dl`,{className:`rule-2 mt-14 grid grid-cols-1 sm:grid-cols-3`,children:[[`Plain English`,`Explanations without jargon`],[`Runnable code`,`Open any example in the playground`],[`Quick check`,`A short quiz after each lesson`]].map(([e,t],n)=>(0,j.jsxs)(`div`,{className:`py-6 ${n?`sm:border-l sm:border-[color:var(--h-line)] sm:pl-7`:``}`,children:[(0,j.jsx)(`dt`,{className:`meta`,children:e}),(0,j.jsx)(`dd`,{className:`muted mt-2 text-[15px]`,children:t})]},e))}),(0,j.jsx)(`div`,{className:`mt-10 grid gap-6 md:grid-cols-3`,children:Ha.map((e,t)=>(0,j.jsx)(L,{i:t,className:`h-full`,children:(0,j.jsx)(Bo,{course:e,n:t})},e.slug))}),(0,j.jsx)(`p`,{className:`meta mt-10`,children:`Suggested order: JavaScript, then React, then TypeScript.`})]})}function Ho(){let{course:e}=Xe(),t=Ua(e),n=io(e??``);if(R(t?`Learn ${t.title}: ${Wa(t)} free lessons | CoderGallery`:`Not found | CoderGallery`,t?`${t.description} ${Wa(t)} free lessons with runnable code. No sign-up.`:``,`/learn/${e}`),!t)return(0,j.jsx)(Po,{});let r=Ga(t),i=r.find(e=>!n.includes(e.slug))??r[0],a=t.modules.map((e,n)=>t.modules.slice(0,n).reduce((e,t)=>e+t.lessons.length,0));return(0,j.jsxs)(`div`,{className:`container max-w-4xl pb-16 pt-32 sm:pt-40`,children:[(0,j.jsx)(mo,{eyebrow:(0,j.jsxs)(O,{to:`/learn`,className:`h-link !text-[11.5px]`,children:[(0,j.jsx)(rn,{size:13,className:`h-arrow`}),` The reading room`]}),aside:t.tagline,title:t.title,lede:t.description,children:(0,j.jsx)(L,{i:3,children:(0,j.jsxs)(`div`,{className:`mt-9 flex flex-wrap items-center gap-x-7 gap-y-4`,children:[(0,j.jsxs)(O,{to:`/learn/${t.slug}/${i.slug}`,className:`h-btn`,children:[n.length?`Continue`:`Start the course`,` `,(0,j.jsx)(A,{size:16,className:`h-arrow`})]}),(0,j.jsxs)(`span`,{className:`meta`,children:[t.modules.length,` modules · `,r.length,` lessons · `,n.length,` done`]})]})})}),(0,j.jsx)(`ol`,{className:`mt-16`,children:t.modules.map((e,r)=>(0,j.jsxs)(`li`,{className:`rule-2 grid gap-4 pb-10 pt-8 sm:grid-cols-[9rem_1fr] sm:gap-8`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(`span`,{className:`meta`,children:[`Module `,String(r+1).padStart(2,`0`)]}),(0,j.jsx)(`h2`,{className:`mt-2 text-xl font-medium tracking-tight`,children:e.title})]}),(0,j.jsx)(`ul`,{children:e.lessons.map((e,i)=>{let o=a[r]+i+1,s=n.includes(e.slug);return(0,j.jsx)(`li`,{className:i?`rule`:``,children:(0,j.jsxs)(O,{to:`/learn/${t.slug}/${e.slug}`,className:`work group flex items-center gap-4 py-3.5 text-[15px]`,children:[(0,j.jsx)(`span`,{className:`meta w-6 shrink-0 ${s?`!text-[color:var(--h-accent)]`:``}`,children:s?(0,j.jsx)(_n,{size:14}):String(o).padStart(2,`0`)}),(0,j.jsx)(`span`,{className:`work-title flex-1`,children:e.title}),(0,j.jsx)(A,{size:15,className:`h-arrow muted opacity-0 transition group-hover:opacity-100`})]})},e.slug)})})]},e.id))})]})}function Uo(){R(`CoderGallery links: free components, lessons and posts`,`Everything from @codergallery in one place: free animated React components, JavaScript, React and TypeScript lessons, the playground and the latest blog posts.`,`/links`);let[e,t]=(0,_.useState)([]);(0,_.useEffect)(()=>{fetch(`/blog/wp-json/wp/v2/posts?per_page=3&_fields=id,link,title`).then(e=>e.ok?e.json():[]).then(e=>Array.isArray(e)&&t(e)).catch(()=>{})},[]);let n=e=>Object.assign(document.createElement(`textarea`),{innerHTML:e}).value,r=`rule py-5`;return(0,j.jsxs)(`div`,{className:`container max-w-lg pb-16 pt-28 sm:pt-36`,children:[(0,j.jsxs)(`div`,{className:`rule flex items-center justify-between pt-4`,children:[(0,j.jsx)(`span`,{className:`meta`,children:`@codergallery`}),(0,j.jsx)(`span`,{className:`meta`,children:`Since 2016`})]}),(0,j.jsxs)(`h1`,{className:`h-page mt-10 !text-5xl`,children:[`Learn it. `,(0,j.jsx)(`em`,{children:`Ship it.`})]}),(0,j.jsx)(`p`,{className:`muted mt-4`,children:`Everything from the page in one place. Built by Saifullah Khan.`}),(0,j.jsxs)(`ul`,{className:`mt-10 [&>li:last-child]:border-b [&>li:last-child]:border-[color:var(--h-line)]`,children:[(0,j.jsx)(`li`,{className:r,children:(0,j.jsxs)(O,{to:`/components`,className:`work group flex w-full items-center gap-5`,children:[(0,j.jsx)(`span`,{className:`grid h-11 w-11 shrink-0 place-items-center rounded-md border border-[color:var(--h-line-2)]`,children:(0,j.jsx)(hn,{size:19})}),(0,j.jsxs)(`span`,{className:`flex-1`,children:[(0,j.jsx)(`span`,{className:`work-title block font-medium`,children:`Free React components`}),(0,j.jsxs)(`span`,{className:`muted text-sm`,children:[I.length,` animated, copy-paste, zero dependencies`]})]}),(0,j.jsx)(A,{size:17,className:`h-arrow muted`})]})}),Ha.map(e=>(0,j.jsx)(`li`,{className:r,children:(0,j.jsxs)(O,{to:`/learn/${e.slug}`,className:`work group flex w-full items-center gap-5`,children:[(0,j.jsx)(`span`,{className:`meta grid h-11 w-11 shrink-0 place-items-center rounded-md border border-[color:var(--h-line-2)] !text-[11px] !text-[color:var(--h-ink)]`,children:e.lang.toUpperCase()}),(0,j.jsxs)(`span`,{className:`flex-1`,children:[(0,j.jsxs)(`span`,{className:`work-title block font-medium`,children:[e.title,` course`]}),(0,j.jsxs)(`span`,{className:`muted text-sm`,children:[Wa(e),` free lessons · no sign-up`]})]}),(0,j.jsx)(A,{size:17,className:`h-arrow muted`})]})},e.slug)),(0,j.jsx)(`li`,{className:r,children:(0,j.jsxs)(O,{to:`/playground`,className:`work group flex w-full items-center gap-5`,children:[(0,j.jsx)(`span`,{className:`grid h-11 w-11 shrink-0 place-items-center rounded-md border border-[color:var(--h-line-2)]`,children:(0,j.jsx)(Vn,{size:19})}),(0,j.jsxs)(`span`,{className:`flex-1`,children:[(0,j.jsx)(`span`,{className:`work-title block font-medium`,children:`Playground`}),(0,j.jsx)(`span`,{className:`muted text-sm`,children:`Run JS, React and TypeScript in your browser`})]}),(0,j.jsx)(A,{size:17,className:`h-arrow muted`})]})})]}),e.length>0&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(`div`,{className:`meta mt-12 flex items-center gap-2`,children:[(0,j.jsx)(dn,{size:13}),` From the journal`]}),(0,j.jsx)(`ul`,{className:`mt-3`,children:e.map(e=>(0,j.jsx)(`li`,{className:`rule`,children:(0,j.jsxs)(`a`,{href:e.link,className:`work group flex items-center justify-between gap-3 py-4 text-[15px]`,children:[(0,j.jsx)(`span`,{className:`work-title`,children:n(e.title.rendered)}),(0,j.jsx)(A,{size:16,className:`h-arrow muted shrink-0`})]})},e.id))}),(0,j.jsxs)(`a`,{href:`/blog/`,className:`h-link mt-3 text-sm`,children:[`All posts `,(0,j.jsx)(A,{size:14,className:`h-arrow`})]})]}),(0,j.jsxs)(`a`,{href:cr,target:`_blank`,rel:`noreferrer`,className:`h-btn mt-12 w-full justify-center`,children:[`Follow @codergallery on Instagram `,(0,j.jsx)(sn,{size:16,className:`h-arrow`})]})]})}var Wo=(0,_.lazy)(()=>Va(()=>import(`./LearnLesson-BhJjp8dy.js`),__vite__mapDeps([0,1,2]))),z=(0,_.lazy)(()=>Va(()=>import(`./Playground-BjXJ5Evi.js`),__vite__mapDeps([3,1])));function B(){let{hash:e}=Ke(),t=Je();return(0,_.useEffect)(()=>{let n=e.match(/^#\/components(?:\/([a-z0-9-]+))?/);n?t(n[1]?`/components/${n[1]}`:`/components`,{replace:!0}):(e===`#/`||e===`#/pro`)&&t(`/components`,{replace:!0})},[e,t]),null}function Go(){let{pathname:e}=Ke();return(0,_.useEffect)(()=>{window.scrollTo(0,0)},[e]),null}function Ko(){return(0,j.jsxs)(`div`,{className:`cg-home min-h-screen`,children:[(0,j.jsx)(Go,{}),(0,j.jsx)(B,{}),(0,j.jsx)(`div`,{className:`site-grain`,"aria-hidden":`true`}),(0,j.jsx)(ur,{}),(0,j.jsx)(`main`,{children:(0,j.jsxs)(yt,{children:[(0,j.jsx)(_t,{path:`/`,element:(0,j.jsx)(po,{})}),(0,j.jsx)(_t,{path:`/components`,element:(0,j.jsx)(ho,{})}),(0,j.jsx)(_t,{path:`/components/:slug`,element:(0,j.jsx)(Lo,{})}),(0,j.jsx)(_t,{path:`/learn`,element:(0,j.jsx)(Vo,{})}),(0,j.jsx)(_t,{path:`/learn/:course`,element:(0,j.jsx)(Ho,{})}),(0,j.jsx)(_t,{path:`/learn/:course/:lesson`,element:(0,j.jsx)(_.Suspense,{fallback:(0,j.jsx)(`div`,{className:`min-h-screen`}),children:(0,j.jsx)(Wo,{})})}),(0,j.jsx)(_t,{path:`/playground`,element:(0,j.jsx)(_.Suspense,{fallback:(0,j.jsx)(`div`,{className:`min-h-screen`}),children:(0,j.jsx)(z,{})})}),(0,j.jsx)(_t,{path:`/links`,element:(0,j.jsx)(Uo,{})}),(0,j.jsx)(_t,{path:`*`,element:(0,j.jsx)(Po,{})})]})}),(0,j.jsx)(ya,{})]})}var qo=document.getElementById(`root`),Jo=(0,j.jsx)(_.StrictMode,{children:(0,j.jsx)(Nt,{future:{v7_startTransition:!0,v7_relativeSplatPath:!0},children:(0,j.jsx)(Ko,{})})}),Yo=location.pathname.replace(/\/+$/,``)||`/`,Xo=qo.hasChildNodes()&&!location.search&&qo.dataset.path===Yo;async function Zo(){if(!Xo){qo.textContent=``,(0,v.createRoot)(qo).render(Jo);return}let e=location.pathname.match(/^\/learn\/([^/]+)\/[^/]+/);e&&await Ya(e[1]),(0,v.hydrateRoot)(qo,Jo)}Zo();export{u as C,Xe as S,c as T,A as _,Qa as a,O as b,Xa as c,R as d,Ea as f,_n as g,Nn as h,Ua as i,io as l,Un as m,mo as n,so as o,Gn as p,Ga as r,ao as s,Po as t,Va as u,rn as v,o as w,Vt as x,k as y};