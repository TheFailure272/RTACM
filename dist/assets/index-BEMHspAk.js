function eN(e,t){for(var r=0;r<t.length;r++){const n=t[r];if(typeof n!="string"&&!Array.isArray(n)){for(const a in n)if(a!=="default"&&!(a in e)){const s=Object.getOwnPropertyDescriptor(n,a);s&&Object.defineProperty(e,a,s.get?s:{enumerable:!0,get:()=>n[a]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function r(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=r(a);fetch(a.href,s)}})();var nn=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function He(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Td={exports:{}},Ao={},Pd={exports:{}},Ee={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lx;function tN(){if(Lx)return Ee;Lx=1;var e=Symbol.for("react.element"),t=Symbol.for("react.portal"),r=Symbol.for("react.fragment"),n=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),s=Symbol.for("react.provider"),l=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),u=Symbol.iterator;function h(I){return I===null||typeof I!="object"?null:(I=u&&I[u]||I["@@iterator"],typeof I=="function"?I:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,x={};function b(I,z,se){this.props=I,this.context=z,this.refs=x,this.updater=se||g}b.prototype.isReactComponent={},b.prototype.setState=function(I,z){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,z,"setState")},b.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function O(){}O.prototype=b.prototype;function A(I,z,se){this.props=I,this.context=z,this.refs=x,this.updater=se||g}var E=A.prototype=new O;E.constructor=A,w(E,b.prototype),E.isPureReactComponent=!0;var k=Array.isArray,T=Object.prototype.hasOwnProperty,P={current:null},N={key:!0,ref:!0,__self:!0,__source:!0};function M(I,z,se){var ue,he={},Se=null,je=null;if(z!=null)for(ue in z.ref!==void 0&&(je=z.ref),z.key!==void 0&&(Se=""+z.key),z)T.call(z,ue)&&!N.hasOwnProperty(ue)&&(he[ue]=z[ue]);var Oe=arguments.length-2;if(Oe===1)he.children=se;else if(1<Oe){for(var ae=Array(Oe),be=0;be<Oe;be++)ae[be]=arguments[be+2];he.children=ae}if(I&&I.defaultProps)for(ue in Oe=I.defaultProps,Oe)he[ue]===void 0&&(he[ue]=Oe[ue]);return{$$typeof:e,type:I,key:Se,ref:je,props:he,_owner:P.current}}function R(I,z){return{$$typeof:e,type:I.type,key:z,ref:I.ref,props:I.props,_owner:I._owner}}function Q(I){return typeof I=="object"&&I!==null&&I.$$typeof===e}function F(I){var z={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(se){return z[se]})}var B=/\/+/g;function V(I,z){return typeof I=="object"&&I!==null&&I.key!=null?F(""+I.key):z.toString(36)}function U(I,z,se,ue,he){var Se=typeof I;(Se==="undefined"||Se==="boolean")&&(I=null);var je=!1;if(I===null)je=!0;else switch(Se){case"string":case"number":je=!0;break;case"object":switch(I.$$typeof){case e:case t:je=!0}}if(je)return je=I,he=he(je),I=ue===""?"."+V(je,0):ue,k(he)?(se="",I!=null&&(se=I.replace(B,"$&/")+"/"),U(he,z,se,"",function(be){return be})):he!=null&&(Q(he)&&(he=R(he,se+(!he.key||je&&je.key===he.key?"":(""+he.key).replace(B,"$&/")+"/")+I)),z.push(he)),1;if(je=0,ue=ue===""?".":ue+":",k(I))for(var Oe=0;Oe<I.length;Oe++){Se=I[Oe];var ae=ue+V(Se,Oe);je+=U(Se,z,se,ae,he)}else if(ae=h(I),typeof ae=="function")for(I=ae.call(I),Oe=0;!(Se=I.next()).done;)Se=Se.value,ae=ue+V(Se,Oe++),je+=U(Se,z,se,ae,he);else if(Se==="object")throw z=String(I),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.");return je}function Y(I,z,se){if(I==null)return I;var ue=[],he=0;return U(I,ue,"","",function(Se){return z.call(se,Se,he++)}),ue}function J(I){if(I._status===-1){var z=I._result;z=z(),z.then(function(se){(I._status===0||I._status===-1)&&(I._status=1,I._result=se)},function(se){(I._status===0||I._status===-1)&&(I._status=2,I._result=se)}),I._status===-1&&(I._status=0,I._result=z)}if(I._status===1)return I._result.default;throw I._result}var ee={current:null},W={transition:null},q={ReactCurrentDispatcher:ee,ReactCurrentBatchConfig:W,ReactCurrentOwner:P};function G(){throw Error("act(...) is not supported in production builds of React.")}return Ee.Children={map:Y,forEach:function(I,z,se){Y(I,function(){z.apply(this,arguments)},se)},count:function(I){var z=0;return Y(I,function(){z++}),z},toArray:function(I){return Y(I,function(z){return z})||[]},only:function(I){if(!Q(I))throw Error("React.Children.only expected to receive a single React element child.");return I}},Ee.Component=b,Ee.Fragment=r,Ee.Profiler=a,Ee.PureComponent=A,Ee.StrictMode=n,Ee.Suspense=d,Ee.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=q,Ee.act=G,Ee.cloneElement=function(I,z,se){if(I==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+I+".");var ue=w({},I.props),he=I.key,Se=I.ref,je=I._owner;if(z!=null){if(z.ref!==void 0&&(Se=z.ref,je=P.current),z.key!==void 0&&(he=""+z.key),I.type&&I.type.defaultProps)var Oe=I.type.defaultProps;for(ae in z)T.call(z,ae)&&!N.hasOwnProperty(ae)&&(ue[ae]=z[ae]===void 0&&Oe!==void 0?Oe[ae]:z[ae])}var ae=arguments.length-2;if(ae===1)ue.children=se;else if(1<ae){Oe=Array(ae);for(var be=0;be<ae;be++)Oe[be]=arguments[be+2];ue.children=Oe}return{$$typeof:e,type:I.type,key:he,ref:Se,props:ue,_owner:je}},Ee.createContext=function(I){return I={$$typeof:l,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},I.Provider={$$typeof:s,_context:I},I.Consumer=I},Ee.createElement=M,Ee.createFactory=function(I){var z=M.bind(null,I);return z.type=I,z},Ee.createRef=function(){return{current:null}},Ee.forwardRef=function(I){return{$$typeof:f,render:I}},Ee.isValidElement=Q,Ee.lazy=function(I){return{$$typeof:v,_payload:{_status:-1,_result:I},_init:J}},Ee.memo=function(I,z){return{$$typeof:p,type:I,compare:z===void 0?null:z}},Ee.startTransition=function(I){var z=W.transition;W.transition={};try{I()}finally{W.transition=z}},Ee.unstable_act=G,Ee.useCallback=function(I,z){return ee.current.useCallback(I,z)},Ee.useContext=function(I){return ee.current.useContext(I)},Ee.useDebugValue=function(){},Ee.useDeferredValue=function(I){return ee.current.useDeferredValue(I)},Ee.useEffect=function(I,z){return ee.current.useEffect(I,z)},Ee.useId=function(){return ee.current.useId()},Ee.useImperativeHandle=function(I,z,se){return ee.current.useImperativeHandle(I,z,se)},Ee.useInsertionEffect=function(I,z){return ee.current.useInsertionEffect(I,z)},Ee.useLayoutEffect=function(I,z){return ee.current.useLayoutEffect(I,z)},Ee.useMemo=function(I,z){return ee.current.useMemo(I,z)},Ee.useReducer=function(I,z,se){return ee.current.useReducer(I,z,se)},Ee.useRef=function(I){return ee.current.useRef(I)},Ee.useState=function(I){return ee.current.useState(I)},Ee.useSyncExternalStore=function(I,z,se){return ee.current.useSyncExternalStore(I,z,se)},Ee.useTransition=function(){return ee.current.useTransition()},Ee.version="18.3.1",Ee}var Bx;function Xg(){return Bx||(Bx=1,Pd.exports=tN()),Pd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qx;function rN(){if(qx)return Ao;qx=1;var e=Xg(),t=Symbol.for("react.element"),r=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,a=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,s={key:!0,ref:!0,__self:!0,__source:!0};function l(f,d,p){var v,u={},h=null,g=null;p!==void 0&&(h=""+p),d.key!==void 0&&(h=""+d.key),d.ref!==void 0&&(g=d.ref);for(v in d)n.call(d,v)&&!s.hasOwnProperty(v)&&(u[v]=d[v]);if(f&&f.defaultProps)for(v in d=f.defaultProps,d)u[v]===void 0&&(u[v]=d[v]);return{$$typeof:t,type:f,key:h,ref:g,props:u,_owner:a.current}}return Ao.Fragment=r,Ao.jsx=l,Ao.jsxs=l,Ao}var zx;function nN(){return zx||(zx=1,Td.exports=rN()),Td.exports}var S=nN(),$=Xg();const X=He($),iN=eN({__proto__:null,default:X},[$]);var zl={},Ed={exports:{}},Xt={},jd={exports:{}},kd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fx;function aN(){return Fx||(Fx=1,(function(e){function t(W,q){var G=W.length;W.push(q);e:for(;0<G;){var I=G-1>>>1,z=W[I];if(0<a(z,q))W[I]=q,W[G]=z,G=I;else break e}}function r(W){return W.length===0?null:W[0]}function n(W){if(W.length===0)return null;var q=W[0],G=W.pop();if(G!==q){W[0]=G;e:for(var I=0,z=W.length,se=z>>>1;I<se;){var ue=2*(I+1)-1,he=W[ue],Se=ue+1,je=W[Se];if(0>a(he,G))Se<z&&0>a(je,he)?(W[I]=je,W[Se]=G,I=Se):(W[I]=he,W[ue]=G,I=ue);else if(Se<z&&0>a(je,G))W[I]=je,W[Se]=G,I=Se;else break e}}return q}function a(W,q){var G=W.sortIndex-q.sortIndex;return G!==0?G:W.id-q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;e.unstable_now=function(){return s.now()}}else{var l=Date,f=l.now();e.unstable_now=function(){return l.now()-f}}var d=[],p=[],v=1,u=null,h=3,g=!1,w=!1,x=!1,b=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,A=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function E(W){for(var q=r(p);q!==null;){if(q.callback===null)n(p);else if(q.startTime<=W)n(p),q.sortIndex=q.expirationTime,t(d,q);else break;q=r(p)}}function k(W){if(x=!1,E(W),!w)if(r(d)!==null)w=!0,J(T);else{var q=r(p);q!==null&&ee(k,q.startTime-W)}}function T(W,q){w=!1,x&&(x=!1,O(M),M=-1),g=!0;var G=h;try{for(E(q),u=r(d);u!==null&&(!(u.expirationTime>q)||W&&!F());){var I=u.callback;if(typeof I=="function"){u.callback=null,h=u.priorityLevel;var z=I(u.expirationTime<=q);q=e.unstable_now(),typeof z=="function"?u.callback=z:u===r(d)&&n(d),E(q)}else n(d);u=r(d)}if(u!==null)var se=!0;else{var ue=r(p);ue!==null&&ee(k,ue.startTime-q),se=!1}return se}finally{u=null,h=G,g=!1}}var P=!1,N=null,M=-1,R=5,Q=-1;function F(){return!(e.unstable_now()-Q<R)}function B(){if(N!==null){var W=e.unstable_now();Q=W;var q=!0;try{q=N(!0,W)}finally{q?V():(P=!1,N=null)}}else P=!1}var V;if(typeof A=="function")V=function(){A(B)};else if(typeof MessageChannel<"u"){var U=new MessageChannel,Y=U.port2;U.port1.onmessage=B,V=function(){Y.postMessage(null)}}else V=function(){b(B,0)};function J(W){N=W,P||(P=!0,V())}function ee(W,q){M=b(function(){W(e.unstable_now())},q)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(W){W.callback=null},e.unstable_continueExecution=function(){w||g||(w=!0,J(T))},e.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<W?Math.floor(1e3/W):5},e.unstable_getCurrentPriorityLevel=function(){return h},e.unstable_getFirstCallbackNode=function(){return r(d)},e.unstable_next=function(W){switch(h){case 1:case 2:case 3:var q=3;break;default:q=h}var G=h;h=q;try{return W()}finally{h=G}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(W,q){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var G=h;h=W;try{return q()}finally{h=G}},e.unstable_scheduleCallback=function(W,q,G){var I=e.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?I+G:I):G=I,W){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=G+z,W={id:v++,callback:q,priorityLevel:W,startTime:G,expirationTime:z,sortIndex:-1},G>I?(W.sortIndex=G,t(p,W),r(d)===null&&W===r(p)&&(x?(O(M),M=-1):x=!0,ee(k,G-I))):(W.sortIndex=z,t(d,W),w||g||(w=!0,J(T))),W},e.unstable_shouldYield=F,e.unstable_wrapCallback=function(W){var q=h;return function(){var G=h;h=q;try{return W.apply(this,arguments)}finally{h=G}}}})(kd)),kd}var Ux;function oN(){return Ux||(Ux=1,jd.exports=aN()),jd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wx;function sN(){if(Wx)return Xt;Wx=1;var e=Xg(),t=oN();function r(i){for(var o="https://reactjs.org/docs/error-decoder.html?invariant="+i,c=1;c<arguments.length;c++)o+="&args[]="+encodeURIComponent(arguments[c]);return"Minified React error #"+i+"; visit "+o+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var n=new Set,a={};function s(i,o){l(i,o),l(i+"Capture",o)}function l(i,o){for(a[i]=o,i=0;i<o.length;i++)n.add(o[i])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},u={};function h(i){return d.call(u,i)?!0:d.call(v,i)?!1:p.test(i)?u[i]=!0:(v[i]=!0,!1)}function g(i,o,c,m){if(c!==null&&c.type===0)return!1;switch(typeof o){case"function":case"symbol":return!0;case"boolean":return m?!1:c!==null?!c.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function w(i,o,c,m){if(o===null||typeof o>"u"||g(i,o,c,m))return!0;if(m)return!1;if(c!==null)switch(c.type){case 3:return!o;case 4:return o===!1;case 5:return isNaN(o);case 6:return isNaN(o)||1>o}return!1}function x(i,o,c,m,y,_,j){this.acceptsBooleans=o===2||o===3||o===4,this.attributeName=m,this.attributeNamespace=y,this.mustUseProperty=c,this.propertyName=i,this.type=o,this.sanitizeURL=_,this.removeEmptyString=j}var b={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){b[i]=new x(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var o=i[0];b[o]=new x(o,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){b[i]=new x(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){b[i]=new x(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){b[i]=new x(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){b[i]=new x(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){b[i]=new x(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){b[i]=new x(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){b[i]=new x(i,5,!1,i.toLowerCase(),null,!1,!1)});var O=/[\-:]([a-z])/g;function A(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var o=i.replace(O,A);b[o]=new x(o,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var o=i.replace(O,A);b[o]=new x(o,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var o=i.replace(O,A);b[o]=new x(o,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){b[i]=new x(i,1,!1,i.toLowerCase(),null,!1,!1)}),b.xlinkHref=new x("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){b[i]=new x(i,1,!1,i.toLowerCase(),null,!0,!0)});function E(i,o,c,m){var y=b.hasOwnProperty(o)?b[o]:null;(y!==null?y.type!==0:m||!(2<o.length)||o[0]!=="o"&&o[0]!=="O"||o[1]!=="n"&&o[1]!=="N")&&(w(o,c,y,m)&&(c=null),m||y===null?h(o)&&(c===null?i.removeAttribute(o):i.setAttribute(o,""+c)):y.mustUseProperty?i[y.propertyName]=c===null?y.type===3?!1:"":c:(o=y.attributeName,m=y.attributeNamespace,c===null?i.removeAttribute(o):(y=y.type,c=y===3||y===4&&c===!0?"":""+c,m?i.setAttributeNS(m,o,c):i.setAttribute(o,c))))}var k=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,T=Symbol.for("react.element"),P=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),Q=Symbol.for("react.provider"),F=Symbol.for("react.context"),B=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),U=Symbol.for("react.suspense_list"),Y=Symbol.for("react.memo"),J=Symbol.for("react.lazy"),ee=Symbol.for("react.offscreen"),W=Symbol.iterator;function q(i){return i===null||typeof i!="object"?null:(i=W&&i[W]||i["@@iterator"],typeof i=="function"?i:null)}var G=Object.assign,I;function z(i){if(I===void 0)try{throw Error()}catch(c){var o=c.stack.trim().match(/\n( *(at )?)/);I=o&&o[1]||""}return`
`+I+i}var se=!1;function ue(i,o){if(!i||se)return"";se=!0;var c=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(o)if(o=function(){throw Error()},Object.defineProperty(o.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(o,[])}catch(Z){var m=Z}Reflect.construct(i,[],o)}else{try{o.call()}catch(Z){m=Z}i.call(o.prototype)}else{try{throw Error()}catch(Z){m=Z}i()}}catch(Z){if(Z&&m&&typeof Z.stack=="string"){for(var y=Z.stack.split(`
`),_=m.stack.split(`
`),j=y.length-1,C=_.length-1;1<=j&&0<=C&&y[j]!==_[C];)C--;for(;1<=j&&0<=C;j--,C--)if(y[j]!==_[C]){if(j!==1||C!==1)do if(j--,C--,0>C||y[j]!==_[C]){var D=`
`+y[j].replace(" at new "," at ");return i.displayName&&D.includes("<anonymous>")&&(D=D.replace("<anonymous>",i.displayName)),D}while(1<=j&&0<=C);break}}}finally{se=!1,Error.prepareStackTrace=c}return(i=i?i.displayName||i.name:"")?z(i):""}function he(i){switch(i.tag){case 5:return z(i.type);case 16:return z("Lazy");case 13:return z("Suspense");case 19:return z("SuspenseList");case 0:case 2:case 15:return i=ue(i.type,!1),i;case 11:return i=ue(i.type.render,!1),i;case 1:return i=ue(i.type,!0),i;default:return""}}function Se(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case N:return"Fragment";case P:return"Portal";case R:return"Profiler";case M:return"StrictMode";case V:return"Suspense";case U:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case F:return(i.displayName||"Context")+".Consumer";case Q:return(i._context.displayName||"Context")+".Provider";case B:var o=i.render;return i=i.displayName,i||(i=o.displayName||o.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case Y:return o=i.displayName||null,o!==null?o:Se(i.type)||"Memo";case J:o=i._payload,i=i._init;try{return Se(i(o))}catch{}}return null}function je(i){var o=i.type;switch(i.tag){case 24:return"Cache";case 9:return(o.displayName||"Context")+".Consumer";case 10:return(o._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=o.render,i=i.displayName||i.name||"",o.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return o;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(o);case 8:return o===M?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof o=="function")return o.displayName||o.name||null;if(typeof o=="string")return o}return null}function Oe(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function ae(i){var o=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(o==="checkbox"||o==="radio")}function be(i){var o=ae(i)?"checked":"value",c=Object.getOwnPropertyDescriptor(i.constructor.prototype,o),m=""+i[o];if(!i.hasOwnProperty(o)&&typeof c<"u"&&typeof c.get=="function"&&typeof c.set=="function"){var y=c.get,_=c.set;return Object.defineProperty(i,o,{configurable:!0,get:function(){return y.call(this)},set:function(j){m=""+j,_.call(this,j)}}),Object.defineProperty(i,o,{enumerable:c.enumerable}),{getValue:function(){return m},setValue:function(j){m=""+j},stopTracking:function(){i._valueTracker=null,delete i[o]}}}}function Te(i){i._valueTracker||(i._valueTracker=be(i))}function ne(i){if(!i)return!1;var o=i._valueTracker;if(!o)return!0;var c=o.getValue(),m="";return i&&(m=ae(i)?i.checked?"true":"false":i.value),i=m,i!==c?(o.setValue(i),!0):!1}function qe(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function Pe(i,o){var c=o.checked;return G({},o,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:c??i._wrapperState.initialChecked})}function Ze(i,o){var c=o.defaultValue==null?"":o.defaultValue,m=o.checked!=null?o.checked:o.defaultChecked;c=Oe(o.value!=null?o.value:c),i._wrapperState={initialChecked:m,initialValue:c,controlled:o.type==="checkbox"||o.type==="radio"?o.checked!=null:o.value!=null}}function Je(i,o){o=o.checked,o!=null&&E(i,"checked",o,!1)}function ct(i,o){Je(i,o);var c=Oe(o.value),m=o.type;if(c!=null)m==="number"?(c===0&&i.value===""||i.value!=c)&&(i.value=""+c):i.value!==""+c&&(i.value=""+c);else if(m==="submit"||m==="reset"){i.removeAttribute("value");return}o.hasOwnProperty("value")?sr(i,o.type,c):o.hasOwnProperty("defaultValue")&&sr(i,o.type,Oe(o.defaultValue)),o.checked==null&&o.defaultChecked!=null&&(i.defaultChecked=!!o.defaultChecked)}function wt(i,o,c){if(o.hasOwnProperty("value")||o.hasOwnProperty("defaultValue")){var m=o.type;if(!(m!=="submit"&&m!=="reset"||o.value!==void 0&&o.value!==null))return;o=""+i._wrapperState.initialValue,c||o===i.value||(i.value=o),i.defaultValue=o}c=i.name,c!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,c!==""&&(i.name=c)}function sr(i,o,c){(o!=="number"||qe(i.ownerDocument)!==i)&&(c==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+c&&(i.defaultValue=""+c))}var Jt=Array.isArray;function Et(i,o,c,m){if(i=i.options,o){o={};for(var y=0;y<c.length;y++)o["$"+c[y]]=!0;for(c=0;c<i.length;c++)y=o.hasOwnProperty("$"+i[c].value),i[c].selected!==y&&(i[c].selected=y),y&&m&&(i[c].defaultSelected=!0)}else{for(c=""+Oe(c),o=null,y=0;y<i.length;y++){if(i[y].value===c){i[y].selected=!0,m&&(i[y].defaultSelected=!0);return}o!==null||i[y].disabled||(o=i[y])}o!==null&&(o.selected=!0)}}function Ft(i,o){if(o.dangerouslySetInnerHTML!=null)throw Error(r(91));return G({},o,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function Gr(i,o){var c=o.value;if(c==null){if(c=o.children,o=o.defaultValue,c!=null){if(o!=null)throw Error(r(92));if(Jt(c)){if(1<c.length)throw Error(r(93));c=c[0]}o=c}o==null&&(o=""),c=o}i._wrapperState={initialValue:Oe(c)}}function mn(i,o){var c=Oe(o.value),m=Oe(o.defaultValue);c!=null&&(c=""+c,c!==i.value&&(i.value=c),o.defaultValue==null&&i.defaultValue!==c&&(i.defaultValue=c)),m!=null&&(i.defaultValue=""+m)}function vn(i){var o=i.textContent;o===i._wrapperState.initialValue&&o!==""&&o!==null&&(i.value=o)}function qa(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ge(i,o){return i==null||i==="http://www.w3.org/1999/xhtml"?qa(o):i==="http://www.w3.org/2000/svg"&&o==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var ke,rt=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(o,c,m,y){MSApp.execUnsafeLocalFunction(function(){return i(o,c,m,y)})}:i})(function(i,o){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=o;else{for(ke=ke||document.createElement("div"),ke.innerHTML="<svg>"+o.valueOf().toString()+"</svg>",o=ke.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;o.firstChild;)i.appendChild(o.firstChild)}});function Ut(i,o){if(o){var c=i.firstChild;if(c&&c===i.lastChild&&c.nodeType===3){c.nodeValue=o;return}}i.textContent=o}var Wt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},za=["Webkit","ms","Moz","O"];Object.keys(Wt).forEach(function(i){za.forEach(function(o){o=o+i.charAt(0).toUpperCase()+i.substring(1),Wt[o]=Wt[i]})});function Gn(i,o,c){return o==null||typeof o=="boolean"||o===""?"":c||typeof o!="number"||o===0||Wt.hasOwnProperty(i)&&Wt[i]?(""+o).trim():o+"px"}function ki(i,o){i=i.style;for(var c in o)if(o.hasOwnProperty(c)){var m=c.indexOf("--")===0,y=Gn(c,o[c],m);c==="float"&&(c="cssFloat"),m?i.setProperty(c,y):i[c]=y}}var $c=G({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Dc(i,o){if(o){if($c[i]&&(o.children!=null||o.dangerouslySetInnerHTML!=null))throw Error(r(137,i));if(o.dangerouslySetInnerHTML!=null){if(o.children!=null)throw Error(r(60));if(typeof o.dangerouslySetInnerHTML!="object"||!("__html"in o.dangerouslySetInnerHTML))throw Error(r(61))}if(o.style!=null&&typeof o.style!="object")throw Error(r(62))}}function Lc(i,o){if(i.indexOf("-")===-1)return typeof o.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Bc=null;function qc(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var zc=null,Ni=null,Ci=null;function t0(i){if(i=uo(i)){if(typeof zc!="function")throw Error(r(280));var o=i.stateNode;o&&(o=rl(o),zc(i.stateNode,i.type,o))}}function r0(i){Ni?Ci?Ci.push(i):Ci=[i]:Ni=i}function n0(){if(Ni){var i=Ni,o=Ci;if(Ci=Ni=null,t0(i),o)for(i=0;i<o.length;i++)t0(o[i])}}function i0(i,o){return i(o)}function a0(){}var Fc=!1;function o0(i,o,c){if(Fc)return i(o,c);Fc=!0;try{return i0(i,o,c)}finally{Fc=!1,(Ni!==null||Ci!==null)&&(a0(),n0())}}function Fa(i,o){var c=i.stateNode;if(c===null)return null;var m=rl(c);if(m===null)return null;c=m[o];e:switch(o){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(m=!m.disabled)||(i=i.type,m=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!m;break e;default:i=!1}if(i)return null;if(c&&typeof c!="function")throw Error(r(231,o,typeof c));return c}var Uc=!1;if(f)try{var Ua={};Object.defineProperty(Ua,"passive",{get:function(){Uc=!0}}),window.addEventListener("test",Ua,Ua),window.removeEventListener("test",Ua,Ua)}catch{Uc=!1}function ok(i,o,c,m,y,_,j,C,D){var Z=Array.prototype.slice.call(arguments,3);try{o.apply(c,Z)}catch(ie){this.onError(ie)}}var Wa=!1,Ms=null,Rs=!1,Wc=null,sk={onError:function(i){Wa=!0,Ms=i}};function lk(i,o,c,m,y,_,j,C,D){Wa=!1,Ms=null,ok.apply(sk,arguments)}function uk(i,o,c,m,y,_,j,C,D){if(lk.apply(this,arguments),Wa){if(Wa){var Z=Ms;Wa=!1,Ms=null}else throw Error(r(198));Rs||(Rs=!0,Wc=Z)}}function Vn(i){var o=i,c=i;if(i.alternate)for(;o.return;)o=o.return;else{i=o;do o=i,(o.flags&4098)!==0&&(c=o.return),i=o.return;while(i)}return o.tag===3?c:null}function s0(i){if(i.tag===13){var o=i.memoizedState;if(o===null&&(i=i.alternate,i!==null&&(o=i.memoizedState)),o!==null)return o.dehydrated}return null}function l0(i){if(Vn(i)!==i)throw Error(r(188))}function ck(i){var o=i.alternate;if(!o){if(o=Vn(i),o===null)throw Error(r(188));return o!==i?null:i}for(var c=i,m=o;;){var y=c.return;if(y===null)break;var _=y.alternate;if(_===null){if(m=y.return,m!==null){c=m;continue}break}if(y.child===_.child){for(_=y.child;_;){if(_===c)return l0(y),i;if(_===m)return l0(y),o;_=_.sibling}throw Error(r(188))}if(c.return!==m.return)c=y,m=_;else{for(var j=!1,C=y.child;C;){if(C===c){j=!0,c=y,m=_;break}if(C===m){j=!0,m=y,c=_;break}C=C.sibling}if(!j){for(C=_.child;C;){if(C===c){j=!0,c=_,m=y;break}if(C===m){j=!0,m=_,c=y;break}C=C.sibling}if(!j)throw Error(r(189))}}if(c.alternate!==m)throw Error(r(190))}if(c.tag!==3)throw Error(r(188));return c.stateNode.current===c?i:o}function u0(i){return i=ck(i),i!==null?c0(i):null}function c0(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var o=c0(i);if(o!==null)return o;i=i.sibling}return null}var f0=t.unstable_scheduleCallback,d0=t.unstable_cancelCallback,fk=t.unstable_shouldYield,dk=t.unstable_requestPaint,lt=t.unstable_now,pk=t.unstable_getCurrentPriorityLevel,Hc=t.unstable_ImmediatePriority,p0=t.unstable_UserBlockingPriority,$s=t.unstable_NormalPriority,hk=t.unstable_LowPriority,h0=t.unstable_IdlePriority,Ds=null,Rr=null;function mk(i){if(Rr&&typeof Rr.onCommitFiberRoot=="function")try{Rr.onCommitFiberRoot(Ds,i,void 0,(i.current.flags&128)===128)}catch{}}var wr=Math.clz32?Math.clz32:yk,vk=Math.log,gk=Math.LN2;function yk(i){return i>>>=0,i===0?32:31-(vk(i)/gk|0)|0}var Ls=64,Bs=4194304;function Ha(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function qs(i,o){var c=i.pendingLanes;if(c===0)return 0;var m=0,y=i.suspendedLanes,_=i.pingedLanes,j=c&268435455;if(j!==0){var C=j&~y;C!==0?m=Ha(C):(_&=j,_!==0&&(m=Ha(_)))}else j=c&~y,j!==0?m=Ha(j):_!==0&&(m=Ha(_));if(m===0)return 0;if(o!==0&&o!==m&&(o&y)===0&&(y=m&-m,_=o&-o,y>=_||y===16&&(_&4194240)!==0))return o;if((m&4)!==0&&(m|=c&16),o=i.entangledLanes,o!==0)for(i=i.entanglements,o&=m;0<o;)c=31-wr(o),y=1<<c,m|=i[c],o&=~y;return m}function bk(i,o){switch(i){case 1:case 2:case 4:return o+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return o+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xk(i,o){for(var c=i.suspendedLanes,m=i.pingedLanes,y=i.expirationTimes,_=i.pendingLanes;0<_;){var j=31-wr(_),C=1<<j,D=y[j];D===-1?((C&c)===0||(C&m)!==0)&&(y[j]=bk(C,o)):D<=o&&(i.expiredLanes|=C),_&=~C}}function Gc(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function m0(){var i=Ls;return Ls<<=1,(Ls&4194240)===0&&(Ls=64),i}function Vc(i){for(var o=[],c=0;31>c;c++)o.push(i);return o}function Ga(i,o,c){i.pendingLanes|=o,o!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,o=31-wr(o),i[o]=c}function wk(i,o){var c=i.pendingLanes&~o;i.pendingLanes=o,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=o,i.mutableReadLanes&=o,i.entangledLanes&=o,o=i.entanglements;var m=i.eventTimes;for(i=i.expirationTimes;0<c;){var y=31-wr(c),_=1<<y;o[y]=0,m[y]=-1,i[y]=-1,c&=~_}}function Yc(i,o){var c=i.entangledLanes|=o;for(i=i.entanglements;c;){var m=31-wr(c),y=1<<m;y&o|i[m]&o&&(i[m]|=o),c&=~y}}var ze=0;function v0(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var g0,Kc,y0,b0,x0,Xc=!1,zs=[],gn=null,yn=null,bn=null,Va=new Map,Ya=new Map,xn=[],_k="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function w0(i,o){switch(i){case"focusin":case"focusout":gn=null;break;case"dragenter":case"dragleave":yn=null;break;case"mouseover":case"mouseout":bn=null;break;case"pointerover":case"pointerout":Va.delete(o.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ya.delete(o.pointerId)}}function Ka(i,o,c,m,y,_){return i===null||i.nativeEvent!==_?(i={blockedOn:o,domEventName:c,eventSystemFlags:m,nativeEvent:_,targetContainers:[y]},o!==null&&(o=uo(o),o!==null&&Kc(o)),i):(i.eventSystemFlags|=m,o=i.targetContainers,y!==null&&o.indexOf(y)===-1&&o.push(y),i)}function Sk(i,o,c,m,y){switch(o){case"focusin":return gn=Ka(gn,i,o,c,m,y),!0;case"dragenter":return yn=Ka(yn,i,o,c,m,y),!0;case"mouseover":return bn=Ka(bn,i,o,c,m,y),!0;case"pointerover":var _=y.pointerId;return Va.set(_,Ka(Va.get(_)||null,i,o,c,m,y)),!0;case"gotpointercapture":return _=y.pointerId,Ya.set(_,Ka(Ya.get(_)||null,i,o,c,m,y)),!0}return!1}function _0(i){var o=Yn(i.target);if(o!==null){var c=Vn(o);if(c!==null){if(o=c.tag,o===13){if(o=s0(c),o!==null){i.blockedOn=o,x0(i.priority,function(){y0(c)});return}}else if(o===3&&c.stateNode.current.memoizedState.isDehydrated){i.blockedOn=c.tag===3?c.stateNode.containerInfo:null;return}}}i.blockedOn=null}function Fs(i){if(i.blockedOn!==null)return!1;for(var o=i.targetContainers;0<o.length;){var c=Zc(i.domEventName,i.eventSystemFlags,o[0],i.nativeEvent);if(c===null){c=i.nativeEvent;var m=new c.constructor(c.type,c);Bc=m,c.target.dispatchEvent(m),Bc=null}else return o=uo(c),o!==null&&Kc(o),i.blockedOn=c,!1;o.shift()}return!0}function S0(i,o,c){Fs(i)&&c.delete(o)}function Ok(){Xc=!1,gn!==null&&Fs(gn)&&(gn=null),yn!==null&&Fs(yn)&&(yn=null),bn!==null&&Fs(bn)&&(bn=null),Va.forEach(S0),Ya.forEach(S0)}function Xa(i,o){i.blockedOn===o&&(i.blockedOn=null,Xc||(Xc=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Ok)))}function Qa(i){function o(y){return Xa(y,i)}if(0<zs.length){Xa(zs[0],i);for(var c=1;c<zs.length;c++){var m=zs[c];m.blockedOn===i&&(m.blockedOn=null)}}for(gn!==null&&Xa(gn,i),yn!==null&&Xa(yn,i),bn!==null&&Xa(bn,i),Va.forEach(o),Ya.forEach(o),c=0;c<xn.length;c++)m=xn[c],m.blockedOn===i&&(m.blockedOn=null);for(;0<xn.length&&(c=xn[0],c.blockedOn===null);)_0(c),c.blockedOn===null&&xn.shift()}var Ii=k.ReactCurrentBatchConfig,Us=!0;function Ak(i,o,c,m){var y=ze,_=Ii.transition;Ii.transition=null;try{ze=1,Qc(i,o,c,m)}finally{ze=y,Ii.transition=_}}function Tk(i,o,c,m){var y=ze,_=Ii.transition;Ii.transition=null;try{ze=4,Qc(i,o,c,m)}finally{ze=y,Ii.transition=_}}function Qc(i,o,c,m){if(Us){var y=Zc(i,o,c,m);if(y===null)vf(i,o,m,Ws,c),w0(i,m);else if(Sk(y,i,o,c,m))m.stopPropagation();else if(w0(i,m),o&4&&-1<_k.indexOf(i)){for(;y!==null;){var _=uo(y);if(_!==null&&g0(_),_=Zc(i,o,c,m),_===null&&vf(i,o,m,Ws,c),_===y)break;y=_}y!==null&&m.stopPropagation()}else vf(i,o,m,null,c)}}var Ws=null;function Zc(i,o,c,m){if(Ws=null,i=qc(m),i=Yn(i),i!==null)if(o=Vn(i),o===null)i=null;else if(c=o.tag,c===13){if(i=s0(o),i!==null)return i;i=null}else if(c===3){if(o.stateNode.current.memoizedState.isDehydrated)return o.tag===3?o.stateNode.containerInfo:null;i=null}else o!==i&&(i=null);return Ws=i,null}function O0(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(pk()){case Hc:return 1;case p0:return 4;case $s:case hk:return 16;case h0:return 536870912;default:return 16}default:return 16}}var wn=null,Jc=null,Hs=null;function A0(){if(Hs)return Hs;var i,o=Jc,c=o.length,m,y="value"in wn?wn.value:wn.textContent,_=y.length;for(i=0;i<c&&o[i]===y[i];i++);var j=c-i;for(m=1;m<=j&&o[c-m]===y[_-m];m++);return Hs=y.slice(i,1<m?1-m:void 0)}function Gs(i){var o=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&o===13&&(i=13)):i=o,i===10&&(i=13),32<=i||i===13?i:0}function Vs(){return!0}function T0(){return!1}function er(i){function o(c,m,y,_,j){this._reactName=c,this._targetInst=y,this.type=m,this.nativeEvent=_,this.target=j,this.currentTarget=null;for(var C in i)i.hasOwnProperty(C)&&(c=i[C],this[C]=c?c(_):_[C]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?Vs:T0,this.isPropagationStopped=T0,this}return G(o.prototype,{preventDefault:function(){this.defaultPrevented=!0;var c=this.nativeEvent;c&&(c.preventDefault?c.preventDefault():typeof c.returnValue!="unknown"&&(c.returnValue=!1),this.isDefaultPrevented=Vs)},stopPropagation:function(){var c=this.nativeEvent;c&&(c.stopPropagation?c.stopPropagation():typeof c.cancelBubble!="unknown"&&(c.cancelBubble=!0),this.isPropagationStopped=Vs)},persist:function(){},isPersistent:Vs}),o}var Mi={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ef=er(Mi),Za=G({},Mi,{view:0,detail:0}),Pk=er(Za),tf,rf,Ja,Ys=G({},Za,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:af,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Ja&&(Ja&&i.type==="mousemove"?(tf=i.screenX-Ja.screenX,rf=i.screenY-Ja.screenY):rf=tf=0,Ja=i),tf)},movementY:function(i){return"movementY"in i?i.movementY:rf}}),P0=er(Ys),Ek=G({},Ys,{dataTransfer:0}),jk=er(Ek),kk=G({},Za,{relatedTarget:0}),nf=er(kk),Nk=G({},Mi,{animationName:0,elapsedTime:0,pseudoElement:0}),Ck=er(Nk),Ik=G({},Mi,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),Mk=er(Ik),Rk=G({},Mi,{data:0}),E0=er(Rk),$k={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dk={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lk={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bk(i){var o=this.nativeEvent;return o.getModifierState?o.getModifierState(i):(i=Lk[i])?!!o[i]:!1}function af(){return Bk}var qk=G({},Za,{key:function(i){if(i.key){var o=$k[i.key]||i.key;if(o!=="Unidentified")return o}return i.type==="keypress"?(i=Gs(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?Dk[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:af,charCode:function(i){return i.type==="keypress"?Gs(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?Gs(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),zk=er(qk),Fk=G({},Ys,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),j0=er(Fk),Uk=G({},Za,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:af}),Wk=er(Uk),Hk=G({},Mi,{propertyName:0,elapsedTime:0,pseudoElement:0}),Gk=er(Hk),Vk=G({},Ys,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),Yk=er(Vk),Kk=[9,13,27,32],of=f&&"CompositionEvent"in window,eo=null;f&&"documentMode"in document&&(eo=document.documentMode);var Xk=f&&"TextEvent"in window&&!eo,k0=f&&(!of||eo&&8<eo&&11>=eo),N0=" ",C0=!1;function I0(i,o){switch(i){case"keyup":return Kk.indexOf(o.keyCode)!==-1;case"keydown":return o.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function M0(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var Ri=!1;function Qk(i,o){switch(i){case"compositionend":return M0(o);case"keypress":return o.which!==32?null:(C0=!0,N0);case"textInput":return i=o.data,i===N0&&C0?null:i;default:return null}}function Zk(i,o){if(Ri)return i==="compositionend"||!of&&I0(i,o)?(i=A0(),Hs=Jc=wn=null,Ri=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(o.ctrlKey||o.altKey||o.metaKey)||o.ctrlKey&&o.altKey){if(o.char&&1<o.char.length)return o.char;if(o.which)return String.fromCharCode(o.which)}return null;case"compositionend":return k0&&o.locale!=="ko"?null:o.data;default:return null}}var Jk={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function R0(i){var o=i&&i.nodeName&&i.nodeName.toLowerCase();return o==="input"?!!Jk[i.type]:o==="textarea"}function $0(i,o,c,m){r0(m),o=Js(o,"onChange"),0<o.length&&(c=new ef("onChange","change",null,c,m),i.push({event:c,listeners:o}))}var to=null,ro=null;function e2(i){eb(i,0)}function Ks(i){var o=qi(i);if(ne(o))return i}function t2(i,o){if(i==="change")return o}var D0=!1;if(f){var sf;if(f){var lf="oninput"in document;if(!lf){var L0=document.createElement("div");L0.setAttribute("oninput","return;"),lf=typeof L0.oninput=="function"}sf=lf}else sf=!1;D0=sf&&(!document.documentMode||9<document.documentMode)}function B0(){to&&(to.detachEvent("onpropertychange",q0),ro=to=null)}function q0(i){if(i.propertyName==="value"&&Ks(ro)){var o=[];$0(o,ro,i,qc(i)),o0(e2,o)}}function r2(i,o,c){i==="focusin"?(B0(),to=o,ro=c,to.attachEvent("onpropertychange",q0)):i==="focusout"&&B0()}function n2(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return Ks(ro)}function i2(i,o){if(i==="click")return Ks(o)}function a2(i,o){if(i==="input"||i==="change")return Ks(o)}function o2(i,o){return i===o&&(i!==0||1/i===1/o)||i!==i&&o!==o}var _r=typeof Object.is=="function"?Object.is:o2;function no(i,o){if(_r(i,o))return!0;if(typeof i!="object"||i===null||typeof o!="object"||o===null)return!1;var c=Object.keys(i),m=Object.keys(o);if(c.length!==m.length)return!1;for(m=0;m<c.length;m++){var y=c[m];if(!d.call(o,y)||!_r(i[y],o[y]))return!1}return!0}function z0(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function F0(i,o){var c=z0(i);i=0;for(var m;c;){if(c.nodeType===3){if(m=i+c.textContent.length,i<=o&&m>=o)return{node:c,offset:o-i};i=m}e:{for(;c;){if(c.nextSibling){c=c.nextSibling;break e}c=c.parentNode}c=void 0}c=z0(c)}}function U0(i,o){return i&&o?i===o?!0:i&&i.nodeType===3?!1:o&&o.nodeType===3?U0(i,o.parentNode):"contains"in i?i.contains(o):i.compareDocumentPosition?!!(i.compareDocumentPosition(o)&16):!1:!1}function W0(){for(var i=window,o=qe();o instanceof i.HTMLIFrameElement;){try{var c=typeof o.contentWindow.location.href=="string"}catch{c=!1}if(c)i=o.contentWindow;else break;o=qe(i.document)}return o}function uf(i){var o=i&&i.nodeName&&i.nodeName.toLowerCase();return o&&(o==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||o==="textarea"||i.contentEditable==="true")}function s2(i){var o=W0(),c=i.focusedElem,m=i.selectionRange;if(o!==c&&c&&c.ownerDocument&&U0(c.ownerDocument.documentElement,c)){if(m!==null&&uf(c)){if(o=m.start,i=m.end,i===void 0&&(i=o),"selectionStart"in c)c.selectionStart=o,c.selectionEnd=Math.min(i,c.value.length);else if(i=(o=c.ownerDocument||document)&&o.defaultView||window,i.getSelection){i=i.getSelection();var y=c.textContent.length,_=Math.min(m.start,y);m=m.end===void 0?_:Math.min(m.end,y),!i.extend&&_>m&&(y=m,m=_,_=y),y=F0(c,_);var j=F0(c,m);y&&j&&(i.rangeCount!==1||i.anchorNode!==y.node||i.anchorOffset!==y.offset||i.focusNode!==j.node||i.focusOffset!==j.offset)&&(o=o.createRange(),o.setStart(y.node,y.offset),i.removeAllRanges(),_>m?(i.addRange(o),i.extend(j.node,j.offset)):(o.setEnd(j.node,j.offset),i.addRange(o)))}}for(o=[],i=c;i=i.parentNode;)i.nodeType===1&&o.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<o.length;c++)i=o[c],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var l2=f&&"documentMode"in document&&11>=document.documentMode,$i=null,cf=null,io=null,ff=!1;function H0(i,o,c){var m=c.window===c?c.document:c.nodeType===9?c:c.ownerDocument;ff||$i==null||$i!==qe(m)||(m=$i,"selectionStart"in m&&uf(m)?m={start:m.selectionStart,end:m.selectionEnd}:(m=(m.ownerDocument&&m.ownerDocument.defaultView||window).getSelection(),m={anchorNode:m.anchorNode,anchorOffset:m.anchorOffset,focusNode:m.focusNode,focusOffset:m.focusOffset}),io&&no(io,m)||(io=m,m=Js(cf,"onSelect"),0<m.length&&(o=new ef("onSelect","select",null,o,c),i.push({event:o,listeners:m}),o.target=$i)))}function Xs(i,o){var c={};return c[i.toLowerCase()]=o.toLowerCase(),c["Webkit"+i]="webkit"+o,c["Moz"+i]="moz"+o,c}var Di={animationend:Xs("Animation","AnimationEnd"),animationiteration:Xs("Animation","AnimationIteration"),animationstart:Xs("Animation","AnimationStart"),transitionend:Xs("Transition","TransitionEnd")},df={},G0={};f&&(G0=document.createElement("div").style,"AnimationEvent"in window||(delete Di.animationend.animation,delete Di.animationiteration.animation,delete Di.animationstart.animation),"TransitionEvent"in window||delete Di.transitionend.transition);function Qs(i){if(df[i])return df[i];if(!Di[i])return i;var o=Di[i],c;for(c in o)if(o.hasOwnProperty(c)&&c in G0)return df[i]=o[c];return i}var V0=Qs("animationend"),Y0=Qs("animationiteration"),K0=Qs("animationstart"),X0=Qs("transitionend"),Q0=new Map,Z0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function _n(i,o){Q0.set(i,o),s(o,[i])}for(var pf=0;pf<Z0.length;pf++){var hf=Z0[pf],u2=hf.toLowerCase(),c2=hf[0].toUpperCase()+hf.slice(1);_n(u2,"on"+c2)}_n(V0,"onAnimationEnd"),_n(Y0,"onAnimationIteration"),_n(K0,"onAnimationStart"),_n("dblclick","onDoubleClick"),_n("focusin","onFocus"),_n("focusout","onBlur"),_n(X0,"onTransitionEnd"),l("onMouseEnter",["mouseout","mouseover"]),l("onMouseLeave",["mouseout","mouseover"]),l("onPointerEnter",["pointerout","pointerover"]),l("onPointerLeave",["pointerout","pointerover"]),s("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),s("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),s("onBeforeInput",["compositionend","keypress","textInput","paste"]),s("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),s("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),s("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ao="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),f2=new Set("cancel close invalid load scroll toggle".split(" ").concat(ao));function J0(i,o,c){var m=i.type||"unknown-event";i.currentTarget=c,uk(m,o,void 0,i),i.currentTarget=null}function eb(i,o){o=(o&4)!==0;for(var c=0;c<i.length;c++){var m=i[c],y=m.event;m=m.listeners;e:{var _=void 0;if(o)for(var j=m.length-1;0<=j;j--){var C=m[j],D=C.instance,Z=C.currentTarget;if(C=C.listener,D!==_&&y.isPropagationStopped())break e;J0(y,C,Z),_=D}else for(j=0;j<m.length;j++){if(C=m[j],D=C.instance,Z=C.currentTarget,C=C.listener,D!==_&&y.isPropagationStopped())break e;J0(y,C,Z),_=D}}}if(Rs)throw i=Wc,Rs=!1,Wc=null,i}function Ke(i,o){var c=o[_f];c===void 0&&(c=o[_f]=new Set);var m=i+"__bubble";c.has(m)||(tb(o,i,2,!1),c.add(m))}function mf(i,o,c){var m=0;o&&(m|=4),tb(c,i,m,o)}var Zs="_reactListening"+Math.random().toString(36).slice(2);function oo(i){if(!i[Zs]){i[Zs]=!0,n.forEach(function(c){c!=="selectionchange"&&(f2.has(c)||mf(c,!1,i),mf(c,!0,i))});var o=i.nodeType===9?i:i.ownerDocument;o===null||o[Zs]||(o[Zs]=!0,mf("selectionchange",!1,o))}}function tb(i,o,c,m){switch(O0(o)){case 1:var y=Ak;break;case 4:y=Tk;break;default:y=Qc}c=y.bind(null,o,c,i),y=void 0,!Uc||o!=="touchstart"&&o!=="touchmove"&&o!=="wheel"||(y=!0),m?y!==void 0?i.addEventListener(o,c,{capture:!0,passive:y}):i.addEventListener(o,c,!0):y!==void 0?i.addEventListener(o,c,{passive:y}):i.addEventListener(o,c,!1)}function vf(i,o,c,m,y){var _=m;if((o&1)===0&&(o&2)===0&&m!==null)e:for(;;){if(m===null)return;var j=m.tag;if(j===3||j===4){var C=m.stateNode.containerInfo;if(C===y||C.nodeType===8&&C.parentNode===y)break;if(j===4)for(j=m.return;j!==null;){var D=j.tag;if((D===3||D===4)&&(D=j.stateNode.containerInfo,D===y||D.nodeType===8&&D.parentNode===y))return;j=j.return}for(;C!==null;){if(j=Yn(C),j===null)return;if(D=j.tag,D===5||D===6){m=_=j;continue e}C=C.parentNode}}m=m.return}o0(function(){var Z=_,ie=qc(c),oe=[];e:{var re=Q0.get(i);if(re!==void 0){var fe=ef,me=i;switch(i){case"keypress":if(Gs(c)===0)break e;case"keydown":case"keyup":fe=zk;break;case"focusin":me="focus",fe=nf;break;case"focusout":me="blur",fe=nf;break;case"beforeblur":case"afterblur":fe=nf;break;case"click":if(c.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":fe=P0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":fe=jk;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":fe=Wk;break;case V0:case Y0:case K0:fe=Ck;break;case X0:fe=Gk;break;case"scroll":fe=Pk;break;case"wheel":fe=Yk;break;case"copy":case"cut":case"paste":fe=Mk;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":fe=j0}var ve=(o&4)!==0,ut=!ve&&i==="scroll",H=ve?re!==null?re+"Capture":null:re;ve=[];for(var L=Z,K;L!==null;){K=L;var le=K.stateNode;if(K.tag===5&&le!==null&&(K=le,H!==null&&(le=Fa(L,H),le!=null&&ve.push(so(L,le,K)))),ut)break;L=L.return}0<ve.length&&(re=new fe(re,me,null,c,ie),oe.push({event:re,listeners:ve}))}}if((o&7)===0){e:{if(re=i==="mouseover"||i==="pointerover",fe=i==="mouseout"||i==="pointerout",re&&c!==Bc&&(me=c.relatedTarget||c.fromElement)&&(Yn(me)||me[Vr]))break e;if((fe||re)&&(re=ie.window===ie?ie:(re=ie.ownerDocument)?re.defaultView||re.parentWindow:window,fe?(me=c.relatedTarget||c.toElement,fe=Z,me=me?Yn(me):null,me!==null&&(ut=Vn(me),me!==ut||me.tag!==5&&me.tag!==6)&&(me=null)):(fe=null,me=Z),fe!==me)){if(ve=P0,le="onMouseLeave",H="onMouseEnter",L="mouse",(i==="pointerout"||i==="pointerover")&&(ve=j0,le="onPointerLeave",H="onPointerEnter",L="pointer"),ut=fe==null?re:qi(fe),K=me==null?re:qi(me),re=new ve(le,L+"leave",fe,c,ie),re.target=ut,re.relatedTarget=K,le=null,Yn(ie)===Z&&(ve=new ve(H,L+"enter",me,c,ie),ve.target=K,ve.relatedTarget=ut,le=ve),ut=le,fe&&me)t:{for(ve=fe,H=me,L=0,K=ve;K;K=Li(K))L++;for(K=0,le=H;le;le=Li(le))K++;for(;0<L-K;)ve=Li(ve),L--;for(;0<K-L;)H=Li(H),K--;for(;L--;){if(ve===H||H!==null&&ve===H.alternate)break t;ve=Li(ve),H=Li(H)}ve=null}else ve=null;fe!==null&&rb(oe,re,fe,ve,!1),me!==null&&ut!==null&&rb(oe,ut,me,ve,!0)}}e:{if(re=Z?qi(Z):window,fe=re.nodeName&&re.nodeName.toLowerCase(),fe==="select"||fe==="input"&&re.type==="file")var ye=t2;else if(R0(re))if(D0)ye=a2;else{ye=n2;var xe=r2}else(fe=re.nodeName)&&fe.toLowerCase()==="input"&&(re.type==="checkbox"||re.type==="radio")&&(ye=i2);if(ye&&(ye=ye(i,Z))){$0(oe,ye,c,ie);break e}xe&&xe(i,re,Z),i==="focusout"&&(xe=re._wrapperState)&&xe.controlled&&re.type==="number"&&sr(re,"number",re.value)}switch(xe=Z?qi(Z):window,i){case"focusin":(R0(xe)||xe.contentEditable==="true")&&($i=xe,cf=Z,io=null);break;case"focusout":io=cf=$i=null;break;case"mousedown":ff=!0;break;case"contextmenu":case"mouseup":case"dragend":ff=!1,H0(oe,c,ie);break;case"selectionchange":if(l2)break;case"keydown":case"keyup":H0(oe,c,ie)}var we;if(of)e:{switch(i){case"compositionstart":var Ae="onCompositionStart";break e;case"compositionend":Ae="onCompositionEnd";break e;case"compositionupdate":Ae="onCompositionUpdate";break e}Ae=void 0}else Ri?I0(i,c)&&(Ae="onCompositionEnd"):i==="keydown"&&c.keyCode===229&&(Ae="onCompositionStart");Ae&&(k0&&c.locale!=="ko"&&(Ri||Ae!=="onCompositionStart"?Ae==="onCompositionEnd"&&Ri&&(we=A0()):(wn=ie,Jc="value"in wn?wn.value:wn.textContent,Ri=!0)),xe=Js(Z,Ae),0<xe.length&&(Ae=new E0(Ae,i,null,c,ie),oe.push({event:Ae,listeners:xe}),we?Ae.data=we:(we=M0(c),we!==null&&(Ae.data=we)))),(we=Xk?Qk(i,c):Zk(i,c))&&(Z=Js(Z,"onBeforeInput"),0<Z.length&&(ie=new E0("onBeforeInput","beforeinput",null,c,ie),oe.push({event:ie,listeners:Z}),ie.data=we))}eb(oe,o)})}function so(i,o,c){return{instance:i,listener:o,currentTarget:c}}function Js(i,o){for(var c=o+"Capture",m=[];i!==null;){var y=i,_=y.stateNode;y.tag===5&&_!==null&&(y=_,_=Fa(i,c),_!=null&&m.unshift(so(i,_,y)),_=Fa(i,o),_!=null&&m.push(so(i,_,y))),i=i.return}return m}function Li(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function rb(i,o,c,m,y){for(var _=o._reactName,j=[];c!==null&&c!==m;){var C=c,D=C.alternate,Z=C.stateNode;if(D!==null&&D===m)break;C.tag===5&&Z!==null&&(C=Z,y?(D=Fa(c,_),D!=null&&j.unshift(so(c,D,C))):y||(D=Fa(c,_),D!=null&&j.push(so(c,D,C)))),c=c.return}j.length!==0&&i.push({event:o,listeners:j})}var d2=/\r\n?/g,p2=/\u0000|\uFFFD/g;function nb(i){return(typeof i=="string"?i:""+i).replace(d2,`
`).replace(p2,"")}function el(i,o,c){if(o=nb(o),nb(i)!==o&&c)throw Error(r(425))}function tl(){}var gf=null,yf=null;function bf(i,o){return i==="textarea"||i==="noscript"||typeof o.children=="string"||typeof o.children=="number"||typeof o.dangerouslySetInnerHTML=="object"&&o.dangerouslySetInnerHTML!==null&&o.dangerouslySetInnerHTML.__html!=null}var xf=typeof setTimeout=="function"?setTimeout:void 0,h2=typeof clearTimeout=="function"?clearTimeout:void 0,ib=typeof Promise=="function"?Promise:void 0,m2=typeof queueMicrotask=="function"?queueMicrotask:typeof ib<"u"?function(i){return ib.resolve(null).then(i).catch(v2)}:xf;function v2(i){setTimeout(function(){throw i})}function wf(i,o){var c=o,m=0;do{var y=c.nextSibling;if(i.removeChild(c),y&&y.nodeType===8)if(c=y.data,c==="/$"){if(m===0){i.removeChild(y),Qa(o);return}m--}else c!=="$"&&c!=="$?"&&c!=="$!"||m++;c=y}while(c);Qa(o)}function Sn(i){for(;i!=null;i=i.nextSibling){var o=i.nodeType;if(o===1||o===3)break;if(o===8){if(o=i.data,o==="$"||o==="$!"||o==="$?")break;if(o==="/$")return null}}return i}function ab(i){i=i.previousSibling;for(var o=0;i;){if(i.nodeType===8){var c=i.data;if(c==="$"||c==="$!"||c==="$?"){if(o===0)return i;o--}else c==="/$"&&o++}i=i.previousSibling}return null}var Bi=Math.random().toString(36).slice(2),$r="__reactFiber$"+Bi,lo="__reactProps$"+Bi,Vr="__reactContainer$"+Bi,_f="__reactEvents$"+Bi,g2="__reactListeners$"+Bi,y2="__reactHandles$"+Bi;function Yn(i){var o=i[$r];if(o)return o;for(var c=i.parentNode;c;){if(o=c[Vr]||c[$r]){if(c=o.alternate,o.child!==null||c!==null&&c.child!==null)for(i=ab(i);i!==null;){if(c=i[$r])return c;i=ab(i)}return o}i=c,c=i.parentNode}return null}function uo(i){return i=i[$r]||i[Vr],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function qi(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(r(33))}function rl(i){return i[lo]||null}var Sf=[],zi=-1;function On(i){return{current:i}}function Xe(i){0>zi||(i.current=Sf[zi],Sf[zi]=null,zi--)}function Ge(i,o){zi++,Sf[zi]=i.current,i.current=o}var An={},It=On(An),Ht=On(!1),Kn=An;function Fi(i,o){var c=i.type.contextTypes;if(!c)return An;var m=i.stateNode;if(m&&m.__reactInternalMemoizedUnmaskedChildContext===o)return m.__reactInternalMemoizedMaskedChildContext;var y={},_;for(_ in c)y[_]=o[_];return m&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=o,i.__reactInternalMemoizedMaskedChildContext=y),y}function Gt(i){return i=i.childContextTypes,i!=null}function nl(){Xe(Ht),Xe(It)}function ob(i,o,c){if(It.current!==An)throw Error(r(168));Ge(It,o),Ge(Ht,c)}function sb(i,o,c){var m=i.stateNode;if(o=o.childContextTypes,typeof m.getChildContext!="function")return c;m=m.getChildContext();for(var y in m)if(!(y in o))throw Error(r(108,je(i)||"Unknown",y));return G({},c,m)}function il(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||An,Kn=It.current,Ge(It,i),Ge(Ht,Ht.current),!0}function lb(i,o,c){var m=i.stateNode;if(!m)throw Error(r(169));c?(i=sb(i,o,Kn),m.__reactInternalMemoizedMergedChildContext=i,Xe(Ht),Xe(It),Ge(It,i)):Xe(Ht),Ge(Ht,c)}var Yr=null,al=!1,Of=!1;function ub(i){Yr===null?Yr=[i]:Yr.push(i)}function b2(i){al=!0,ub(i)}function Tn(){if(!Of&&Yr!==null){Of=!0;var i=0,o=ze;try{var c=Yr;for(ze=1;i<c.length;i++){var m=c[i];do m=m(!0);while(m!==null)}Yr=null,al=!1}catch(y){throw Yr!==null&&(Yr=Yr.slice(i+1)),f0(Hc,Tn),y}finally{ze=o,Of=!1}}return null}var Ui=[],Wi=0,ol=null,sl=0,lr=[],ur=0,Xn=null,Kr=1,Xr="";function Qn(i,o){Ui[Wi++]=sl,Ui[Wi++]=ol,ol=i,sl=o}function cb(i,o,c){lr[ur++]=Kr,lr[ur++]=Xr,lr[ur++]=Xn,Xn=i;var m=Kr;i=Xr;var y=32-wr(m)-1;m&=~(1<<y),c+=1;var _=32-wr(o)+y;if(30<_){var j=y-y%5;_=(m&(1<<j)-1).toString(32),m>>=j,y-=j,Kr=1<<32-wr(o)+y|c<<y|m,Xr=_+i}else Kr=1<<_|c<<y|m,Xr=i}function Af(i){i.return!==null&&(Qn(i,1),cb(i,1,0))}function Tf(i){for(;i===ol;)ol=Ui[--Wi],Ui[Wi]=null,sl=Ui[--Wi],Ui[Wi]=null;for(;i===Xn;)Xn=lr[--ur],lr[ur]=null,Xr=lr[--ur],lr[ur]=null,Kr=lr[--ur],lr[ur]=null}var tr=null,rr=null,et=!1,Sr=null;function fb(i,o){var c=pr(5,null,null,0);c.elementType="DELETED",c.stateNode=o,c.return=i,o=i.deletions,o===null?(i.deletions=[c],i.flags|=16):o.push(c)}function db(i,o){switch(i.tag){case 5:var c=i.type;return o=o.nodeType!==1||c.toLowerCase()!==o.nodeName.toLowerCase()?null:o,o!==null?(i.stateNode=o,tr=i,rr=Sn(o.firstChild),!0):!1;case 6:return o=i.pendingProps===""||o.nodeType!==3?null:o,o!==null?(i.stateNode=o,tr=i,rr=null,!0):!1;case 13:return o=o.nodeType!==8?null:o,o!==null?(c=Xn!==null?{id:Kr,overflow:Xr}:null,i.memoizedState={dehydrated:o,treeContext:c,retryLane:1073741824},c=pr(18,null,null,0),c.stateNode=o,c.return=i,i.child=c,tr=i,rr=null,!0):!1;default:return!1}}function Pf(i){return(i.mode&1)!==0&&(i.flags&128)===0}function Ef(i){if(et){var o=rr;if(o){var c=o;if(!db(i,o)){if(Pf(i))throw Error(r(418));o=Sn(c.nextSibling);var m=tr;o&&db(i,o)?fb(m,c):(i.flags=i.flags&-4097|2,et=!1,tr=i)}}else{if(Pf(i))throw Error(r(418));i.flags=i.flags&-4097|2,et=!1,tr=i}}}function pb(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;tr=i}function ll(i){if(i!==tr)return!1;if(!et)return pb(i),et=!0,!1;var o;if((o=i.tag!==3)&&!(o=i.tag!==5)&&(o=i.type,o=o!=="head"&&o!=="body"&&!bf(i.type,i.memoizedProps)),o&&(o=rr)){if(Pf(i))throw hb(),Error(r(418));for(;o;)fb(i,o),o=Sn(o.nextSibling)}if(pb(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(r(317));e:{for(i=i.nextSibling,o=0;i;){if(i.nodeType===8){var c=i.data;if(c==="/$"){if(o===0){rr=Sn(i.nextSibling);break e}o--}else c!=="$"&&c!=="$!"&&c!=="$?"||o++}i=i.nextSibling}rr=null}}else rr=tr?Sn(i.stateNode.nextSibling):null;return!0}function hb(){for(var i=rr;i;)i=Sn(i.nextSibling)}function Hi(){rr=tr=null,et=!1}function jf(i){Sr===null?Sr=[i]:Sr.push(i)}var x2=k.ReactCurrentBatchConfig;function co(i,o,c){if(i=c.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(c._owner){if(c=c._owner,c){if(c.tag!==1)throw Error(r(309));var m=c.stateNode}if(!m)throw Error(r(147,i));var y=m,_=""+i;return o!==null&&o.ref!==null&&typeof o.ref=="function"&&o.ref._stringRef===_?o.ref:(o=function(j){var C=y.refs;j===null?delete C[_]:C[_]=j},o._stringRef=_,o)}if(typeof i!="string")throw Error(r(284));if(!c._owner)throw Error(r(290,i))}return i}function ul(i,o){throw i=Object.prototype.toString.call(o),Error(r(31,i==="[object Object]"?"object with keys {"+Object.keys(o).join(", ")+"}":i))}function mb(i){var o=i._init;return o(i._payload)}function vb(i){function o(H,L){if(i){var K=H.deletions;K===null?(H.deletions=[L],H.flags|=16):K.push(L)}}function c(H,L){if(!i)return null;for(;L!==null;)o(H,L),L=L.sibling;return null}function m(H,L){for(H=new Map;L!==null;)L.key!==null?H.set(L.key,L):H.set(L.index,L),L=L.sibling;return H}function y(H,L){return H=Mn(H,L),H.index=0,H.sibling=null,H}function _(H,L,K){return H.index=K,i?(K=H.alternate,K!==null?(K=K.index,K<L?(H.flags|=2,L):K):(H.flags|=2,L)):(H.flags|=1048576,L)}function j(H){return i&&H.alternate===null&&(H.flags|=2),H}function C(H,L,K,le){return L===null||L.tag!==6?(L=xd(K,H.mode,le),L.return=H,L):(L=y(L,K),L.return=H,L)}function D(H,L,K,le){var ye=K.type;return ye===N?ie(H,L,K.props.children,le,K.key):L!==null&&(L.elementType===ye||typeof ye=="object"&&ye!==null&&ye.$$typeof===J&&mb(ye)===L.type)?(le=y(L,K.props),le.ref=co(H,L,K),le.return=H,le):(le=Il(K.type,K.key,K.props,null,H.mode,le),le.ref=co(H,L,K),le.return=H,le)}function Z(H,L,K,le){return L===null||L.tag!==4||L.stateNode.containerInfo!==K.containerInfo||L.stateNode.implementation!==K.implementation?(L=wd(K,H.mode,le),L.return=H,L):(L=y(L,K.children||[]),L.return=H,L)}function ie(H,L,K,le,ye){return L===null||L.tag!==7?(L=ai(K,H.mode,le,ye),L.return=H,L):(L=y(L,K),L.return=H,L)}function oe(H,L,K){if(typeof L=="string"&&L!==""||typeof L=="number")return L=xd(""+L,H.mode,K),L.return=H,L;if(typeof L=="object"&&L!==null){switch(L.$$typeof){case T:return K=Il(L.type,L.key,L.props,null,H.mode,K),K.ref=co(H,null,L),K.return=H,K;case P:return L=wd(L,H.mode,K),L.return=H,L;case J:var le=L._init;return oe(H,le(L._payload),K)}if(Jt(L)||q(L))return L=ai(L,H.mode,K,null),L.return=H,L;ul(H,L)}return null}function re(H,L,K,le){var ye=L!==null?L.key:null;if(typeof K=="string"&&K!==""||typeof K=="number")return ye!==null?null:C(H,L,""+K,le);if(typeof K=="object"&&K!==null){switch(K.$$typeof){case T:return K.key===ye?D(H,L,K,le):null;case P:return K.key===ye?Z(H,L,K,le):null;case J:return ye=K._init,re(H,L,ye(K._payload),le)}if(Jt(K)||q(K))return ye!==null?null:ie(H,L,K,le,null);ul(H,K)}return null}function fe(H,L,K,le,ye){if(typeof le=="string"&&le!==""||typeof le=="number")return H=H.get(K)||null,C(L,H,""+le,ye);if(typeof le=="object"&&le!==null){switch(le.$$typeof){case T:return H=H.get(le.key===null?K:le.key)||null,D(L,H,le,ye);case P:return H=H.get(le.key===null?K:le.key)||null,Z(L,H,le,ye);case J:var xe=le._init;return fe(H,L,K,xe(le._payload),ye)}if(Jt(le)||q(le))return H=H.get(K)||null,ie(L,H,le,ye,null);ul(L,le)}return null}function me(H,L,K,le){for(var ye=null,xe=null,we=L,Ae=L=0,Ot=null;we!==null&&Ae<K.length;Ae++){we.index>Ae?(Ot=we,we=null):Ot=we.sibling;var Ie=re(H,we,K[Ae],le);if(Ie===null){we===null&&(we=Ot);break}i&&we&&Ie.alternate===null&&o(H,we),L=_(Ie,L,Ae),xe===null?ye=Ie:xe.sibling=Ie,xe=Ie,we=Ot}if(Ae===K.length)return c(H,we),et&&Qn(H,Ae),ye;if(we===null){for(;Ae<K.length;Ae++)we=oe(H,K[Ae],le),we!==null&&(L=_(we,L,Ae),xe===null?ye=we:xe.sibling=we,xe=we);return et&&Qn(H,Ae),ye}for(we=m(H,we);Ae<K.length;Ae++)Ot=fe(we,H,Ae,K[Ae],le),Ot!==null&&(i&&Ot.alternate!==null&&we.delete(Ot.key===null?Ae:Ot.key),L=_(Ot,L,Ae),xe===null?ye=Ot:xe.sibling=Ot,xe=Ot);return i&&we.forEach(function(Rn){return o(H,Rn)}),et&&Qn(H,Ae),ye}function ve(H,L,K,le){var ye=q(K);if(typeof ye!="function")throw Error(r(150));if(K=ye.call(K),K==null)throw Error(r(151));for(var xe=ye=null,we=L,Ae=L=0,Ot=null,Ie=K.next();we!==null&&!Ie.done;Ae++,Ie=K.next()){we.index>Ae?(Ot=we,we=null):Ot=we.sibling;var Rn=re(H,we,Ie.value,le);if(Rn===null){we===null&&(we=Ot);break}i&&we&&Rn.alternate===null&&o(H,we),L=_(Rn,L,Ae),xe===null?ye=Rn:xe.sibling=Rn,xe=Rn,we=Ot}if(Ie.done)return c(H,we),et&&Qn(H,Ae),ye;if(we===null){for(;!Ie.done;Ae++,Ie=K.next())Ie=oe(H,Ie.value,le),Ie!==null&&(L=_(Ie,L,Ae),xe===null?ye=Ie:xe.sibling=Ie,xe=Ie);return et&&Qn(H,Ae),ye}for(we=m(H,we);!Ie.done;Ae++,Ie=K.next())Ie=fe(we,H,Ae,Ie.value,le),Ie!==null&&(i&&Ie.alternate!==null&&we.delete(Ie.key===null?Ae:Ie.key),L=_(Ie,L,Ae),xe===null?ye=Ie:xe.sibling=Ie,xe=Ie);return i&&we.forEach(function(J2){return o(H,J2)}),et&&Qn(H,Ae),ye}function ut(H,L,K,le){if(typeof K=="object"&&K!==null&&K.type===N&&K.key===null&&(K=K.props.children),typeof K=="object"&&K!==null){switch(K.$$typeof){case T:e:{for(var ye=K.key,xe=L;xe!==null;){if(xe.key===ye){if(ye=K.type,ye===N){if(xe.tag===7){c(H,xe.sibling),L=y(xe,K.props.children),L.return=H,H=L;break e}}else if(xe.elementType===ye||typeof ye=="object"&&ye!==null&&ye.$$typeof===J&&mb(ye)===xe.type){c(H,xe.sibling),L=y(xe,K.props),L.ref=co(H,xe,K),L.return=H,H=L;break e}c(H,xe);break}else o(H,xe);xe=xe.sibling}K.type===N?(L=ai(K.props.children,H.mode,le,K.key),L.return=H,H=L):(le=Il(K.type,K.key,K.props,null,H.mode,le),le.ref=co(H,L,K),le.return=H,H=le)}return j(H);case P:e:{for(xe=K.key;L!==null;){if(L.key===xe)if(L.tag===4&&L.stateNode.containerInfo===K.containerInfo&&L.stateNode.implementation===K.implementation){c(H,L.sibling),L=y(L,K.children||[]),L.return=H,H=L;break e}else{c(H,L);break}else o(H,L);L=L.sibling}L=wd(K,H.mode,le),L.return=H,H=L}return j(H);case J:return xe=K._init,ut(H,L,xe(K._payload),le)}if(Jt(K))return me(H,L,K,le);if(q(K))return ve(H,L,K,le);ul(H,K)}return typeof K=="string"&&K!==""||typeof K=="number"?(K=""+K,L!==null&&L.tag===6?(c(H,L.sibling),L=y(L,K),L.return=H,H=L):(c(H,L),L=xd(K,H.mode,le),L.return=H,H=L),j(H)):c(H,L)}return ut}var Gi=vb(!0),gb=vb(!1),cl=On(null),fl=null,Vi=null,kf=null;function Nf(){kf=Vi=fl=null}function Cf(i){var o=cl.current;Xe(cl),i._currentValue=o}function If(i,o,c){for(;i!==null;){var m=i.alternate;if((i.childLanes&o)!==o?(i.childLanes|=o,m!==null&&(m.childLanes|=o)):m!==null&&(m.childLanes&o)!==o&&(m.childLanes|=o),i===c)break;i=i.return}}function Yi(i,o){fl=i,kf=Vi=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&o)!==0&&(Vt=!0),i.firstContext=null)}function cr(i){var o=i._currentValue;if(kf!==i)if(i={context:i,memoizedValue:o,next:null},Vi===null){if(fl===null)throw Error(r(308));Vi=i,fl.dependencies={lanes:0,firstContext:i}}else Vi=Vi.next=i;return o}var Zn=null;function Mf(i){Zn===null?Zn=[i]:Zn.push(i)}function yb(i,o,c,m){var y=o.interleaved;return y===null?(c.next=c,Mf(o)):(c.next=y.next,y.next=c),o.interleaved=c,Qr(i,m)}function Qr(i,o){i.lanes|=o;var c=i.alternate;for(c!==null&&(c.lanes|=o),c=i,i=i.return;i!==null;)i.childLanes|=o,c=i.alternate,c!==null&&(c.childLanes|=o),c=i,i=i.return;return c.tag===3?c.stateNode:null}var Pn=!1;function Rf(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function bb(i,o){i=i.updateQueue,o.updateQueue===i&&(o.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function Zr(i,o){return{eventTime:i,lane:o,tag:0,payload:null,callback:null,next:null}}function En(i,o,c){var m=i.updateQueue;if(m===null)return null;if(m=m.shared,(Ce&2)!==0){var y=m.pending;return y===null?o.next=o:(o.next=y.next,y.next=o),m.pending=o,Qr(i,c)}return y=m.interleaved,y===null?(o.next=o,Mf(m)):(o.next=y.next,y.next=o),m.interleaved=o,Qr(i,c)}function dl(i,o,c){if(o=o.updateQueue,o!==null&&(o=o.shared,(c&4194240)!==0)){var m=o.lanes;m&=i.pendingLanes,c|=m,o.lanes=c,Yc(i,c)}}function xb(i,o){var c=i.updateQueue,m=i.alternate;if(m!==null&&(m=m.updateQueue,c===m)){var y=null,_=null;if(c=c.firstBaseUpdate,c!==null){do{var j={eventTime:c.eventTime,lane:c.lane,tag:c.tag,payload:c.payload,callback:c.callback,next:null};_===null?y=_=j:_=_.next=j,c=c.next}while(c!==null);_===null?y=_=o:_=_.next=o}else y=_=o;c={baseState:m.baseState,firstBaseUpdate:y,lastBaseUpdate:_,shared:m.shared,effects:m.effects},i.updateQueue=c;return}i=c.lastBaseUpdate,i===null?c.firstBaseUpdate=o:i.next=o,c.lastBaseUpdate=o}function pl(i,o,c,m){var y=i.updateQueue;Pn=!1;var _=y.firstBaseUpdate,j=y.lastBaseUpdate,C=y.shared.pending;if(C!==null){y.shared.pending=null;var D=C,Z=D.next;D.next=null,j===null?_=Z:j.next=Z,j=D;var ie=i.alternate;ie!==null&&(ie=ie.updateQueue,C=ie.lastBaseUpdate,C!==j&&(C===null?ie.firstBaseUpdate=Z:C.next=Z,ie.lastBaseUpdate=D))}if(_!==null){var oe=y.baseState;j=0,ie=Z=D=null,C=_;do{var re=C.lane,fe=C.eventTime;if((m&re)===re){ie!==null&&(ie=ie.next={eventTime:fe,lane:0,tag:C.tag,payload:C.payload,callback:C.callback,next:null});e:{var me=i,ve=C;switch(re=o,fe=c,ve.tag){case 1:if(me=ve.payload,typeof me=="function"){oe=me.call(fe,oe,re);break e}oe=me;break e;case 3:me.flags=me.flags&-65537|128;case 0:if(me=ve.payload,re=typeof me=="function"?me.call(fe,oe,re):me,re==null)break e;oe=G({},oe,re);break e;case 2:Pn=!0}}C.callback!==null&&C.lane!==0&&(i.flags|=64,re=y.effects,re===null?y.effects=[C]:re.push(C))}else fe={eventTime:fe,lane:re,tag:C.tag,payload:C.payload,callback:C.callback,next:null},ie===null?(Z=ie=fe,D=oe):ie=ie.next=fe,j|=re;if(C=C.next,C===null){if(C=y.shared.pending,C===null)break;re=C,C=re.next,re.next=null,y.lastBaseUpdate=re,y.shared.pending=null}}while(!0);if(ie===null&&(D=oe),y.baseState=D,y.firstBaseUpdate=Z,y.lastBaseUpdate=ie,o=y.shared.interleaved,o!==null){y=o;do j|=y.lane,y=y.next;while(y!==o)}else _===null&&(y.shared.lanes=0);ti|=j,i.lanes=j,i.memoizedState=oe}}function wb(i,o,c){if(i=o.effects,o.effects=null,i!==null)for(o=0;o<i.length;o++){var m=i[o],y=m.callback;if(y!==null){if(m.callback=null,m=c,typeof y!="function")throw Error(r(191,y));y.call(m)}}}var fo={},Dr=On(fo),po=On(fo),ho=On(fo);function Jn(i){if(i===fo)throw Error(r(174));return i}function $f(i,o){switch(Ge(ho,o),Ge(po,i),Ge(Dr,fo),i=o.nodeType,i){case 9:case 11:o=(o=o.documentElement)?o.namespaceURI:ge(null,"");break;default:i=i===8?o.parentNode:o,o=i.namespaceURI||null,i=i.tagName,o=ge(o,i)}Xe(Dr),Ge(Dr,o)}function Ki(){Xe(Dr),Xe(po),Xe(ho)}function _b(i){Jn(ho.current);var o=Jn(Dr.current),c=ge(o,i.type);o!==c&&(Ge(po,i),Ge(Dr,c))}function Df(i){po.current===i&&(Xe(Dr),Xe(po))}var nt=On(0);function hl(i){for(var o=i;o!==null;){if(o.tag===13){var c=o.memoizedState;if(c!==null&&(c=c.dehydrated,c===null||c.data==="$?"||c.data==="$!"))return o}else if(o.tag===19&&o.memoizedProps.revealOrder!==void 0){if((o.flags&128)!==0)return o}else if(o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return null;o=o.return}o.sibling.return=o.return,o=o.sibling}return null}var Lf=[];function Bf(){for(var i=0;i<Lf.length;i++)Lf[i]._workInProgressVersionPrimary=null;Lf.length=0}var ml=k.ReactCurrentDispatcher,qf=k.ReactCurrentBatchConfig,ei=0,it=null,ht=null,_t=null,vl=!1,mo=!1,vo=0,w2=0;function Mt(){throw Error(r(321))}function zf(i,o){if(o===null)return!1;for(var c=0;c<o.length&&c<i.length;c++)if(!_r(i[c],o[c]))return!1;return!0}function Ff(i,o,c,m,y,_){if(ei=_,it=o,o.memoizedState=null,o.updateQueue=null,o.lanes=0,ml.current=i===null||i.memoizedState===null?A2:T2,i=c(m,y),mo){_=0;do{if(mo=!1,vo=0,25<=_)throw Error(r(301));_+=1,_t=ht=null,o.updateQueue=null,ml.current=P2,i=c(m,y)}while(mo)}if(ml.current=bl,o=ht!==null&&ht.next!==null,ei=0,_t=ht=it=null,vl=!1,o)throw Error(r(300));return i}function Uf(){var i=vo!==0;return vo=0,i}function Lr(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _t===null?it.memoizedState=_t=i:_t=_t.next=i,_t}function fr(){if(ht===null){var i=it.alternate;i=i!==null?i.memoizedState:null}else i=ht.next;var o=_t===null?it.memoizedState:_t.next;if(o!==null)_t=o,ht=i;else{if(i===null)throw Error(r(310));ht=i,i={memoizedState:ht.memoizedState,baseState:ht.baseState,baseQueue:ht.baseQueue,queue:ht.queue,next:null},_t===null?it.memoizedState=_t=i:_t=_t.next=i}return _t}function go(i,o){return typeof o=="function"?o(i):o}function Wf(i){var o=fr(),c=o.queue;if(c===null)throw Error(r(311));c.lastRenderedReducer=i;var m=ht,y=m.baseQueue,_=c.pending;if(_!==null){if(y!==null){var j=y.next;y.next=_.next,_.next=j}m.baseQueue=y=_,c.pending=null}if(y!==null){_=y.next,m=m.baseState;var C=j=null,D=null,Z=_;do{var ie=Z.lane;if((ei&ie)===ie)D!==null&&(D=D.next={lane:0,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),m=Z.hasEagerState?Z.eagerState:i(m,Z.action);else{var oe={lane:ie,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null};D===null?(C=D=oe,j=m):D=D.next=oe,it.lanes|=ie,ti|=ie}Z=Z.next}while(Z!==null&&Z!==_);D===null?j=m:D.next=C,_r(m,o.memoizedState)||(Vt=!0),o.memoizedState=m,o.baseState=j,o.baseQueue=D,c.lastRenderedState=m}if(i=c.interleaved,i!==null){y=i;do _=y.lane,it.lanes|=_,ti|=_,y=y.next;while(y!==i)}else y===null&&(c.lanes=0);return[o.memoizedState,c.dispatch]}function Hf(i){var o=fr(),c=o.queue;if(c===null)throw Error(r(311));c.lastRenderedReducer=i;var m=c.dispatch,y=c.pending,_=o.memoizedState;if(y!==null){c.pending=null;var j=y=y.next;do _=i(_,j.action),j=j.next;while(j!==y);_r(_,o.memoizedState)||(Vt=!0),o.memoizedState=_,o.baseQueue===null&&(o.baseState=_),c.lastRenderedState=_}return[_,m]}function Sb(){}function Ob(i,o){var c=it,m=fr(),y=o(),_=!_r(m.memoizedState,y);if(_&&(m.memoizedState=y,Vt=!0),m=m.queue,Gf(Pb.bind(null,c,m,i),[i]),m.getSnapshot!==o||_||_t!==null&&_t.memoizedState.tag&1){if(c.flags|=2048,yo(9,Tb.bind(null,c,m,y,o),void 0,null),St===null)throw Error(r(349));(ei&30)!==0||Ab(c,o,y)}return y}function Ab(i,o,c){i.flags|=16384,i={getSnapshot:o,value:c},o=it.updateQueue,o===null?(o={lastEffect:null,stores:null},it.updateQueue=o,o.stores=[i]):(c=o.stores,c===null?o.stores=[i]:c.push(i))}function Tb(i,o,c,m){o.value=c,o.getSnapshot=m,Eb(o)&&jb(i)}function Pb(i,o,c){return c(function(){Eb(o)&&jb(i)})}function Eb(i){var o=i.getSnapshot;i=i.value;try{var c=o();return!_r(i,c)}catch{return!0}}function jb(i){var o=Qr(i,1);o!==null&&Pr(o,i,1,-1)}function kb(i){var o=Lr();return typeof i=="function"&&(i=i()),o.memoizedState=o.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:go,lastRenderedState:i},o.queue=i,i=i.dispatch=O2.bind(null,it,i),[o.memoizedState,i]}function yo(i,o,c,m){return i={tag:i,create:o,destroy:c,deps:m,next:null},o=it.updateQueue,o===null?(o={lastEffect:null,stores:null},it.updateQueue=o,o.lastEffect=i.next=i):(c=o.lastEffect,c===null?o.lastEffect=i.next=i:(m=c.next,c.next=i,i.next=m,o.lastEffect=i)),i}function Nb(){return fr().memoizedState}function gl(i,o,c,m){var y=Lr();it.flags|=i,y.memoizedState=yo(1|o,c,void 0,m===void 0?null:m)}function yl(i,o,c,m){var y=fr();m=m===void 0?null:m;var _=void 0;if(ht!==null){var j=ht.memoizedState;if(_=j.destroy,m!==null&&zf(m,j.deps)){y.memoizedState=yo(o,c,_,m);return}}it.flags|=i,y.memoizedState=yo(1|o,c,_,m)}function Cb(i,o){return gl(8390656,8,i,o)}function Gf(i,o){return yl(2048,8,i,o)}function Ib(i,o){return yl(4,2,i,o)}function Mb(i,o){return yl(4,4,i,o)}function Rb(i,o){if(typeof o=="function")return i=i(),o(i),function(){o(null)};if(o!=null)return i=i(),o.current=i,function(){o.current=null}}function $b(i,o,c){return c=c!=null?c.concat([i]):null,yl(4,4,Rb.bind(null,o,i),c)}function Vf(){}function Db(i,o){var c=fr();o=o===void 0?null:o;var m=c.memoizedState;return m!==null&&o!==null&&zf(o,m[1])?m[0]:(c.memoizedState=[i,o],i)}function Lb(i,o){var c=fr();o=o===void 0?null:o;var m=c.memoizedState;return m!==null&&o!==null&&zf(o,m[1])?m[0]:(i=i(),c.memoizedState=[i,o],i)}function Bb(i,o,c){return(ei&21)===0?(i.baseState&&(i.baseState=!1,Vt=!0),i.memoizedState=c):(_r(c,o)||(c=m0(),it.lanes|=c,ti|=c,i.baseState=!0),o)}function _2(i,o){var c=ze;ze=c!==0&&4>c?c:4,i(!0);var m=qf.transition;qf.transition={};try{i(!1),o()}finally{ze=c,qf.transition=m}}function qb(){return fr().memoizedState}function S2(i,o,c){var m=Cn(i);if(c={lane:m,action:c,hasEagerState:!1,eagerState:null,next:null},zb(i))Fb(o,c);else if(c=yb(i,o,c,m),c!==null){var y=qt();Pr(c,i,m,y),Ub(c,o,m)}}function O2(i,o,c){var m=Cn(i),y={lane:m,action:c,hasEagerState:!1,eagerState:null,next:null};if(zb(i))Fb(o,y);else{var _=i.alternate;if(i.lanes===0&&(_===null||_.lanes===0)&&(_=o.lastRenderedReducer,_!==null))try{var j=o.lastRenderedState,C=_(j,c);if(y.hasEagerState=!0,y.eagerState=C,_r(C,j)){var D=o.interleaved;D===null?(y.next=y,Mf(o)):(y.next=D.next,D.next=y),o.interleaved=y;return}}catch{}finally{}c=yb(i,o,y,m),c!==null&&(y=qt(),Pr(c,i,m,y),Ub(c,o,m))}}function zb(i){var o=i.alternate;return i===it||o!==null&&o===it}function Fb(i,o){mo=vl=!0;var c=i.pending;c===null?o.next=o:(o.next=c.next,c.next=o),i.pending=o}function Ub(i,o,c){if((c&4194240)!==0){var m=o.lanes;m&=i.pendingLanes,c|=m,o.lanes=c,Yc(i,c)}}var bl={readContext:cr,useCallback:Mt,useContext:Mt,useEffect:Mt,useImperativeHandle:Mt,useInsertionEffect:Mt,useLayoutEffect:Mt,useMemo:Mt,useReducer:Mt,useRef:Mt,useState:Mt,useDebugValue:Mt,useDeferredValue:Mt,useTransition:Mt,useMutableSource:Mt,useSyncExternalStore:Mt,useId:Mt,unstable_isNewReconciler:!1},A2={readContext:cr,useCallback:function(i,o){return Lr().memoizedState=[i,o===void 0?null:o],i},useContext:cr,useEffect:Cb,useImperativeHandle:function(i,o,c){return c=c!=null?c.concat([i]):null,gl(4194308,4,Rb.bind(null,o,i),c)},useLayoutEffect:function(i,o){return gl(4194308,4,i,o)},useInsertionEffect:function(i,o){return gl(4,2,i,o)},useMemo:function(i,o){var c=Lr();return o=o===void 0?null:o,i=i(),c.memoizedState=[i,o],i},useReducer:function(i,o,c){var m=Lr();return o=c!==void 0?c(o):o,m.memoizedState=m.baseState=o,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:o},m.queue=i,i=i.dispatch=S2.bind(null,it,i),[m.memoizedState,i]},useRef:function(i){var o=Lr();return i={current:i},o.memoizedState=i},useState:kb,useDebugValue:Vf,useDeferredValue:function(i){return Lr().memoizedState=i},useTransition:function(){var i=kb(!1),o=i[0];return i=_2.bind(null,i[1]),Lr().memoizedState=i,[o,i]},useMutableSource:function(){},useSyncExternalStore:function(i,o,c){var m=it,y=Lr();if(et){if(c===void 0)throw Error(r(407));c=c()}else{if(c=o(),St===null)throw Error(r(349));(ei&30)!==0||Ab(m,o,c)}y.memoizedState=c;var _={value:c,getSnapshot:o};return y.queue=_,Cb(Pb.bind(null,m,_,i),[i]),m.flags|=2048,yo(9,Tb.bind(null,m,_,c,o),void 0,null),c},useId:function(){var i=Lr(),o=St.identifierPrefix;if(et){var c=Xr,m=Kr;c=(m&~(1<<32-wr(m)-1)).toString(32)+c,o=":"+o+"R"+c,c=vo++,0<c&&(o+="H"+c.toString(32)),o+=":"}else c=w2++,o=":"+o+"r"+c.toString(32)+":";return i.memoizedState=o},unstable_isNewReconciler:!1},T2={readContext:cr,useCallback:Db,useContext:cr,useEffect:Gf,useImperativeHandle:$b,useInsertionEffect:Ib,useLayoutEffect:Mb,useMemo:Lb,useReducer:Wf,useRef:Nb,useState:function(){return Wf(go)},useDebugValue:Vf,useDeferredValue:function(i){var o=fr();return Bb(o,ht.memoizedState,i)},useTransition:function(){var i=Wf(go)[0],o=fr().memoizedState;return[i,o]},useMutableSource:Sb,useSyncExternalStore:Ob,useId:qb,unstable_isNewReconciler:!1},P2={readContext:cr,useCallback:Db,useContext:cr,useEffect:Gf,useImperativeHandle:$b,useInsertionEffect:Ib,useLayoutEffect:Mb,useMemo:Lb,useReducer:Hf,useRef:Nb,useState:function(){return Hf(go)},useDebugValue:Vf,useDeferredValue:function(i){var o=fr();return ht===null?o.memoizedState=i:Bb(o,ht.memoizedState,i)},useTransition:function(){var i=Hf(go)[0],o=fr().memoizedState;return[i,o]},useMutableSource:Sb,useSyncExternalStore:Ob,useId:qb,unstable_isNewReconciler:!1};function Or(i,o){if(i&&i.defaultProps){o=G({},o),i=i.defaultProps;for(var c in i)o[c]===void 0&&(o[c]=i[c]);return o}return o}function Yf(i,o,c,m){o=i.memoizedState,c=c(m,o),c=c==null?o:G({},o,c),i.memoizedState=c,i.lanes===0&&(i.updateQueue.baseState=c)}var xl={isMounted:function(i){return(i=i._reactInternals)?Vn(i)===i:!1},enqueueSetState:function(i,o,c){i=i._reactInternals;var m=qt(),y=Cn(i),_=Zr(m,y);_.payload=o,c!=null&&(_.callback=c),o=En(i,_,y),o!==null&&(Pr(o,i,y,m),dl(o,i,y))},enqueueReplaceState:function(i,o,c){i=i._reactInternals;var m=qt(),y=Cn(i),_=Zr(m,y);_.tag=1,_.payload=o,c!=null&&(_.callback=c),o=En(i,_,y),o!==null&&(Pr(o,i,y,m),dl(o,i,y))},enqueueForceUpdate:function(i,o){i=i._reactInternals;var c=qt(),m=Cn(i),y=Zr(c,m);y.tag=2,o!=null&&(y.callback=o),o=En(i,y,m),o!==null&&(Pr(o,i,m,c),dl(o,i,m))}};function Wb(i,o,c,m,y,_,j){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(m,_,j):o.prototype&&o.prototype.isPureReactComponent?!no(c,m)||!no(y,_):!0}function Hb(i,o,c){var m=!1,y=An,_=o.contextType;return typeof _=="object"&&_!==null?_=cr(_):(y=Gt(o)?Kn:It.current,m=o.contextTypes,_=(m=m!=null)?Fi(i,y):An),o=new o(c,_),i.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=xl,i.stateNode=o,o._reactInternals=i,m&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=y,i.__reactInternalMemoizedMaskedChildContext=_),o}function Gb(i,o,c,m){i=o.state,typeof o.componentWillReceiveProps=="function"&&o.componentWillReceiveProps(c,m),typeof o.UNSAFE_componentWillReceiveProps=="function"&&o.UNSAFE_componentWillReceiveProps(c,m),o.state!==i&&xl.enqueueReplaceState(o,o.state,null)}function Kf(i,o,c,m){var y=i.stateNode;y.props=c,y.state=i.memoizedState,y.refs={},Rf(i);var _=o.contextType;typeof _=="object"&&_!==null?y.context=cr(_):(_=Gt(o)?Kn:It.current,y.context=Fi(i,_)),y.state=i.memoizedState,_=o.getDerivedStateFromProps,typeof _=="function"&&(Yf(i,o,_,c),y.state=i.memoizedState),typeof o.getDerivedStateFromProps=="function"||typeof y.getSnapshotBeforeUpdate=="function"||typeof y.UNSAFE_componentWillMount!="function"&&typeof y.componentWillMount!="function"||(o=y.state,typeof y.componentWillMount=="function"&&y.componentWillMount(),typeof y.UNSAFE_componentWillMount=="function"&&y.UNSAFE_componentWillMount(),o!==y.state&&xl.enqueueReplaceState(y,y.state,null),pl(i,c,y,m),y.state=i.memoizedState),typeof y.componentDidMount=="function"&&(i.flags|=4194308)}function Xi(i,o){try{var c="",m=o;do c+=he(m),m=m.return;while(m);var y=c}catch(_){y=`
Error generating stack: `+_.message+`
`+_.stack}return{value:i,source:o,stack:y,digest:null}}function Xf(i,o,c){return{value:i,source:null,stack:c??null,digest:o??null}}function Qf(i,o){try{console.error(o.value)}catch(c){setTimeout(function(){throw c})}}var E2=typeof WeakMap=="function"?WeakMap:Map;function Vb(i,o,c){c=Zr(-1,c),c.tag=3,c.payload={element:null};var m=o.value;return c.callback=function(){Pl||(Pl=!0,dd=m),Qf(i,o)},c}function Yb(i,o,c){c=Zr(-1,c),c.tag=3;var m=i.type.getDerivedStateFromError;if(typeof m=="function"){var y=o.value;c.payload=function(){return m(y)},c.callback=function(){Qf(i,o)}}var _=i.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(c.callback=function(){Qf(i,o),typeof m!="function"&&(kn===null?kn=new Set([this]):kn.add(this));var j=o.stack;this.componentDidCatch(o.value,{componentStack:j!==null?j:""})}),c}function Kb(i,o,c){var m=i.pingCache;if(m===null){m=i.pingCache=new E2;var y=new Set;m.set(o,y)}else y=m.get(o),y===void 0&&(y=new Set,m.set(o,y));y.has(c)||(y.add(c),i=F2.bind(null,i,o,c),o.then(i,i))}function Xb(i){do{var o;if((o=i.tag===13)&&(o=i.memoizedState,o=o!==null?o.dehydrated!==null:!0),o)return i;i=i.return}while(i!==null);return null}function Qb(i,o,c,m,y){return(i.mode&1)===0?(i===o?i.flags|=65536:(i.flags|=128,c.flags|=131072,c.flags&=-52805,c.tag===1&&(c.alternate===null?c.tag=17:(o=Zr(-1,1),o.tag=2,En(c,o,1))),c.lanes|=1),i):(i.flags|=65536,i.lanes=y,i)}var j2=k.ReactCurrentOwner,Vt=!1;function Bt(i,o,c,m){o.child=i===null?gb(o,null,c,m):Gi(o,i.child,c,m)}function Zb(i,o,c,m,y){c=c.render;var _=o.ref;return Yi(o,y),m=Ff(i,o,c,m,_,y),c=Uf(),i!==null&&!Vt?(o.updateQueue=i.updateQueue,o.flags&=-2053,i.lanes&=~y,Jr(i,o,y)):(et&&c&&Af(o),o.flags|=1,Bt(i,o,m,y),o.child)}function Jb(i,o,c,m,y){if(i===null){var _=c.type;return typeof _=="function"&&!bd(_)&&_.defaultProps===void 0&&c.compare===null&&c.defaultProps===void 0?(o.tag=15,o.type=_,ex(i,o,_,m,y)):(i=Il(c.type,null,m,o,o.mode,y),i.ref=o.ref,i.return=o,o.child=i)}if(_=i.child,(i.lanes&y)===0){var j=_.memoizedProps;if(c=c.compare,c=c!==null?c:no,c(j,m)&&i.ref===o.ref)return Jr(i,o,y)}return o.flags|=1,i=Mn(_,m),i.ref=o.ref,i.return=o,o.child=i}function ex(i,o,c,m,y){if(i!==null){var _=i.memoizedProps;if(no(_,m)&&i.ref===o.ref)if(Vt=!1,o.pendingProps=m=_,(i.lanes&y)!==0)(i.flags&131072)!==0&&(Vt=!0);else return o.lanes=i.lanes,Jr(i,o,y)}return Zf(i,o,c,m,y)}function tx(i,o,c){var m=o.pendingProps,y=m.children,_=i!==null?i.memoizedState:null;if(m.mode==="hidden")if((o.mode&1)===0)o.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ge(Zi,nr),nr|=c;else{if((c&1073741824)===0)return i=_!==null?_.baseLanes|c:c,o.lanes=o.childLanes=1073741824,o.memoizedState={baseLanes:i,cachePool:null,transitions:null},o.updateQueue=null,Ge(Zi,nr),nr|=i,null;o.memoizedState={baseLanes:0,cachePool:null,transitions:null},m=_!==null?_.baseLanes:c,Ge(Zi,nr),nr|=m}else _!==null?(m=_.baseLanes|c,o.memoizedState=null):m=c,Ge(Zi,nr),nr|=m;return Bt(i,o,y,c),o.child}function rx(i,o){var c=o.ref;(i===null&&c!==null||i!==null&&i.ref!==c)&&(o.flags|=512,o.flags|=2097152)}function Zf(i,o,c,m,y){var _=Gt(c)?Kn:It.current;return _=Fi(o,_),Yi(o,y),c=Ff(i,o,c,m,_,y),m=Uf(),i!==null&&!Vt?(o.updateQueue=i.updateQueue,o.flags&=-2053,i.lanes&=~y,Jr(i,o,y)):(et&&m&&Af(o),o.flags|=1,Bt(i,o,c,y),o.child)}function nx(i,o,c,m,y){if(Gt(c)){var _=!0;il(o)}else _=!1;if(Yi(o,y),o.stateNode===null)_l(i,o),Hb(o,c,m),Kf(o,c,m,y),m=!0;else if(i===null){var j=o.stateNode,C=o.memoizedProps;j.props=C;var D=j.context,Z=c.contextType;typeof Z=="object"&&Z!==null?Z=cr(Z):(Z=Gt(c)?Kn:It.current,Z=Fi(o,Z));var ie=c.getDerivedStateFromProps,oe=typeof ie=="function"||typeof j.getSnapshotBeforeUpdate=="function";oe||typeof j.UNSAFE_componentWillReceiveProps!="function"&&typeof j.componentWillReceiveProps!="function"||(C!==m||D!==Z)&&Gb(o,j,m,Z),Pn=!1;var re=o.memoizedState;j.state=re,pl(o,m,j,y),D=o.memoizedState,C!==m||re!==D||Ht.current||Pn?(typeof ie=="function"&&(Yf(o,c,ie,m),D=o.memoizedState),(C=Pn||Wb(o,c,C,m,re,D,Z))?(oe||typeof j.UNSAFE_componentWillMount!="function"&&typeof j.componentWillMount!="function"||(typeof j.componentWillMount=="function"&&j.componentWillMount(),typeof j.UNSAFE_componentWillMount=="function"&&j.UNSAFE_componentWillMount()),typeof j.componentDidMount=="function"&&(o.flags|=4194308)):(typeof j.componentDidMount=="function"&&(o.flags|=4194308),o.memoizedProps=m,o.memoizedState=D),j.props=m,j.state=D,j.context=Z,m=C):(typeof j.componentDidMount=="function"&&(o.flags|=4194308),m=!1)}else{j=o.stateNode,bb(i,o),C=o.memoizedProps,Z=o.type===o.elementType?C:Or(o.type,C),j.props=Z,oe=o.pendingProps,re=j.context,D=c.contextType,typeof D=="object"&&D!==null?D=cr(D):(D=Gt(c)?Kn:It.current,D=Fi(o,D));var fe=c.getDerivedStateFromProps;(ie=typeof fe=="function"||typeof j.getSnapshotBeforeUpdate=="function")||typeof j.UNSAFE_componentWillReceiveProps!="function"&&typeof j.componentWillReceiveProps!="function"||(C!==oe||re!==D)&&Gb(o,j,m,D),Pn=!1,re=o.memoizedState,j.state=re,pl(o,m,j,y);var me=o.memoizedState;C!==oe||re!==me||Ht.current||Pn?(typeof fe=="function"&&(Yf(o,c,fe,m),me=o.memoizedState),(Z=Pn||Wb(o,c,Z,m,re,me,D)||!1)?(ie||typeof j.UNSAFE_componentWillUpdate!="function"&&typeof j.componentWillUpdate!="function"||(typeof j.componentWillUpdate=="function"&&j.componentWillUpdate(m,me,D),typeof j.UNSAFE_componentWillUpdate=="function"&&j.UNSAFE_componentWillUpdate(m,me,D)),typeof j.componentDidUpdate=="function"&&(o.flags|=4),typeof j.getSnapshotBeforeUpdate=="function"&&(o.flags|=1024)):(typeof j.componentDidUpdate!="function"||C===i.memoizedProps&&re===i.memoizedState||(o.flags|=4),typeof j.getSnapshotBeforeUpdate!="function"||C===i.memoizedProps&&re===i.memoizedState||(o.flags|=1024),o.memoizedProps=m,o.memoizedState=me),j.props=m,j.state=me,j.context=D,m=Z):(typeof j.componentDidUpdate!="function"||C===i.memoizedProps&&re===i.memoizedState||(o.flags|=4),typeof j.getSnapshotBeforeUpdate!="function"||C===i.memoizedProps&&re===i.memoizedState||(o.flags|=1024),m=!1)}return Jf(i,o,c,m,_,y)}function Jf(i,o,c,m,y,_){rx(i,o);var j=(o.flags&128)!==0;if(!m&&!j)return y&&lb(o,c,!1),Jr(i,o,_);m=o.stateNode,j2.current=o;var C=j&&typeof c.getDerivedStateFromError!="function"?null:m.render();return o.flags|=1,i!==null&&j?(o.child=Gi(o,i.child,null,_),o.child=Gi(o,null,C,_)):Bt(i,o,C,_),o.memoizedState=m.state,y&&lb(o,c,!0),o.child}function ix(i){var o=i.stateNode;o.pendingContext?ob(i,o.pendingContext,o.pendingContext!==o.context):o.context&&ob(i,o.context,!1),$f(i,o.containerInfo)}function ax(i,o,c,m,y){return Hi(),jf(y),o.flags|=256,Bt(i,o,c,m),o.child}var ed={dehydrated:null,treeContext:null,retryLane:0};function td(i){return{baseLanes:i,cachePool:null,transitions:null}}function ox(i,o,c){var m=o.pendingProps,y=nt.current,_=!1,j=(o.flags&128)!==0,C;if((C=j)||(C=i!==null&&i.memoizedState===null?!1:(y&2)!==0),C?(_=!0,o.flags&=-129):(i===null||i.memoizedState!==null)&&(y|=1),Ge(nt,y&1),i===null)return Ef(o),i=o.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((o.mode&1)===0?o.lanes=1:i.data==="$!"?o.lanes=8:o.lanes=1073741824,null):(j=m.children,i=m.fallback,_?(m=o.mode,_=o.child,j={mode:"hidden",children:j},(m&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=j):_=Ml(j,m,0,null),i=ai(i,m,c,null),_.return=o,i.return=o,_.sibling=i,o.child=_,o.child.memoizedState=td(c),o.memoizedState=ed,i):rd(o,j));if(y=i.memoizedState,y!==null&&(C=y.dehydrated,C!==null))return k2(i,o,j,m,C,y,c);if(_){_=m.fallback,j=o.mode,y=i.child,C=y.sibling;var D={mode:"hidden",children:m.children};return(j&1)===0&&o.child!==y?(m=o.child,m.childLanes=0,m.pendingProps=D,o.deletions=null):(m=Mn(y,D),m.subtreeFlags=y.subtreeFlags&14680064),C!==null?_=Mn(C,_):(_=ai(_,j,c,null),_.flags|=2),_.return=o,m.return=o,m.sibling=_,o.child=m,m=_,_=o.child,j=i.child.memoizedState,j=j===null?td(c):{baseLanes:j.baseLanes|c,cachePool:null,transitions:j.transitions},_.memoizedState=j,_.childLanes=i.childLanes&~c,o.memoizedState=ed,m}return _=i.child,i=_.sibling,m=Mn(_,{mode:"visible",children:m.children}),(o.mode&1)===0&&(m.lanes=c),m.return=o,m.sibling=null,i!==null&&(c=o.deletions,c===null?(o.deletions=[i],o.flags|=16):c.push(i)),o.child=m,o.memoizedState=null,m}function rd(i,o){return o=Ml({mode:"visible",children:o},i.mode,0,null),o.return=i,i.child=o}function wl(i,o,c,m){return m!==null&&jf(m),Gi(o,i.child,null,c),i=rd(o,o.pendingProps.children),i.flags|=2,o.memoizedState=null,i}function k2(i,o,c,m,y,_,j){if(c)return o.flags&256?(o.flags&=-257,m=Xf(Error(r(422))),wl(i,o,j,m)):o.memoizedState!==null?(o.child=i.child,o.flags|=128,null):(_=m.fallback,y=o.mode,m=Ml({mode:"visible",children:m.children},y,0,null),_=ai(_,y,j,null),_.flags|=2,m.return=o,_.return=o,m.sibling=_,o.child=m,(o.mode&1)!==0&&Gi(o,i.child,null,j),o.child.memoizedState=td(j),o.memoizedState=ed,_);if((o.mode&1)===0)return wl(i,o,j,null);if(y.data==="$!"){if(m=y.nextSibling&&y.nextSibling.dataset,m)var C=m.dgst;return m=C,_=Error(r(419)),m=Xf(_,m,void 0),wl(i,o,j,m)}if(C=(j&i.childLanes)!==0,Vt||C){if(m=St,m!==null){switch(j&-j){case 4:y=2;break;case 16:y=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:y=32;break;case 536870912:y=268435456;break;default:y=0}y=(y&(m.suspendedLanes|j))!==0?0:y,y!==0&&y!==_.retryLane&&(_.retryLane=y,Qr(i,y),Pr(m,i,y,-1))}return yd(),m=Xf(Error(r(421))),wl(i,o,j,m)}return y.data==="$?"?(o.flags|=128,o.child=i.child,o=U2.bind(null,i),y._reactRetry=o,null):(i=_.treeContext,rr=Sn(y.nextSibling),tr=o,et=!0,Sr=null,i!==null&&(lr[ur++]=Kr,lr[ur++]=Xr,lr[ur++]=Xn,Kr=i.id,Xr=i.overflow,Xn=o),o=rd(o,m.children),o.flags|=4096,o)}function sx(i,o,c){i.lanes|=o;var m=i.alternate;m!==null&&(m.lanes|=o),If(i.return,o,c)}function nd(i,o,c,m,y){var _=i.memoizedState;_===null?i.memoizedState={isBackwards:o,rendering:null,renderingStartTime:0,last:m,tail:c,tailMode:y}:(_.isBackwards=o,_.rendering=null,_.renderingStartTime=0,_.last=m,_.tail=c,_.tailMode=y)}function lx(i,o,c){var m=o.pendingProps,y=m.revealOrder,_=m.tail;if(Bt(i,o,m.children,c),m=nt.current,(m&2)!==0)m=m&1|2,o.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=o.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&sx(i,c,o);else if(i.tag===19)sx(i,c,o);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===o)break e;for(;i.sibling===null;){if(i.return===null||i.return===o)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}m&=1}if(Ge(nt,m),(o.mode&1)===0)o.memoizedState=null;else switch(y){case"forwards":for(c=o.child,y=null;c!==null;)i=c.alternate,i!==null&&hl(i)===null&&(y=c),c=c.sibling;c=y,c===null?(y=o.child,o.child=null):(y=c.sibling,c.sibling=null),nd(o,!1,y,c,_);break;case"backwards":for(c=null,y=o.child,o.child=null;y!==null;){if(i=y.alternate,i!==null&&hl(i)===null){o.child=y;break}i=y.sibling,y.sibling=c,c=y,y=i}nd(o,!0,c,null,_);break;case"together":nd(o,!1,null,null,void 0);break;default:o.memoizedState=null}return o.child}function _l(i,o){(o.mode&1)===0&&i!==null&&(i.alternate=null,o.alternate=null,o.flags|=2)}function Jr(i,o,c){if(i!==null&&(o.dependencies=i.dependencies),ti|=o.lanes,(c&o.childLanes)===0)return null;if(i!==null&&o.child!==i.child)throw Error(r(153));if(o.child!==null){for(i=o.child,c=Mn(i,i.pendingProps),o.child=c,c.return=o;i.sibling!==null;)i=i.sibling,c=c.sibling=Mn(i,i.pendingProps),c.return=o;c.sibling=null}return o.child}function N2(i,o,c){switch(o.tag){case 3:ix(o),Hi();break;case 5:_b(o);break;case 1:Gt(o.type)&&il(o);break;case 4:$f(o,o.stateNode.containerInfo);break;case 10:var m=o.type._context,y=o.memoizedProps.value;Ge(cl,m._currentValue),m._currentValue=y;break;case 13:if(m=o.memoizedState,m!==null)return m.dehydrated!==null?(Ge(nt,nt.current&1),o.flags|=128,null):(c&o.child.childLanes)!==0?ox(i,o,c):(Ge(nt,nt.current&1),i=Jr(i,o,c),i!==null?i.sibling:null);Ge(nt,nt.current&1);break;case 19:if(m=(c&o.childLanes)!==0,(i.flags&128)!==0){if(m)return lx(i,o,c);o.flags|=128}if(y=o.memoizedState,y!==null&&(y.rendering=null,y.tail=null,y.lastEffect=null),Ge(nt,nt.current),m)break;return null;case 22:case 23:return o.lanes=0,tx(i,o,c)}return Jr(i,o,c)}var ux,id,cx,fx;ux=function(i,o){for(var c=o.child;c!==null;){if(c.tag===5||c.tag===6)i.appendChild(c.stateNode);else if(c.tag!==4&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===o)break;for(;c.sibling===null;){if(c.return===null||c.return===o)return;c=c.return}c.sibling.return=c.return,c=c.sibling}},id=function(){},cx=function(i,o,c,m){var y=i.memoizedProps;if(y!==m){i=o.stateNode,Jn(Dr.current);var _=null;switch(c){case"input":y=Pe(i,y),m=Pe(i,m),_=[];break;case"select":y=G({},y,{value:void 0}),m=G({},m,{value:void 0}),_=[];break;case"textarea":y=Ft(i,y),m=Ft(i,m),_=[];break;default:typeof y.onClick!="function"&&typeof m.onClick=="function"&&(i.onclick=tl)}Dc(c,m);var j;c=null;for(Z in y)if(!m.hasOwnProperty(Z)&&y.hasOwnProperty(Z)&&y[Z]!=null)if(Z==="style"){var C=y[Z];for(j in C)C.hasOwnProperty(j)&&(c||(c={}),c[j]="")}else Z!=="dangerouslySetInnerHTML"&&Z!=="children"&&Z!=="suppressContentEditableWarning"&&Z!=="suppressHydrationWarning"&&Z!=="autoFocus"&&(a.hasOwnProperty(Z)?_||(_=[]):(_=_||[]).push(Z,null));for(Z in m){var D=m[Z];if(C=y!=null?y[Z]:void 0,m.hasOwnProperty(Z)&&D!==C&&(D!=null||C!=null))if(Z==="style")if(C){for(j in C)!C.hasOwnProperty(j)||D&&D.hasOwnProperty(j)||(c||(c={}),c[j]="");for(j in D)D.hasOwnProperty(j)&&C[j]!==D[j]&&(c||(c={}),c[j]=D[j])}else c||(_||(_=[]),_.push(Z,c)),c=D;else Z==="dangerouslySetInnerHTML"?(D=D?D.__html:void 0,C=C?C.__html:void 0,D!=null&&C!==D&&(_=_||[]).push(Z,D)):Z==="children"?typeof D!="string"&&typeof D!="number"||(_=_||[]).push(Z,""+D):Z!=="suppressContentEditableWarning"&&Z!=="suppressHydrationWarning"&&(a.hasOwnProperty(Z)?(D!=null&&Z==="onScroll"&&Ke("scroll",i),_||C===D||(_=[])):(_=_||[]).push(Z,D))}c&&(_=_||[]).push("style",c);var Z=_;(o.updateQueue=Z)&&(o.flags|=4)}},fx=function(i,o,c,m){c!==m&&(o.flags|=4)};function bo(i,o){if(!et)switch(i.tailMode){case"hidden":o=i.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i.tail=null:c.sibling=null;break;case"collapsed":c=i.tail;for(var m=null;c!==null;)c.alternate!==null&&(m=c),c=c.sibling;m===null?o||i.tail===null?i.tail=null:i.tail.sibling=null:m.sibling=null}}function Rt(i){var o=i.alternate!==null&&i.alternate.child===i.child,c=0,m=0;if(o)for(var y=i.child;y!==null;)c|=y.lanes|y.childLanes,m|=y.subtreeFlags&14680064,m|=y.flags&14680064,y.return=i,y=y.sibling;else for(y=i.child;y!==null;)c|=y.lanes|y.childLanes,m|=y.subtreeFlags,m|=y.flags,y.return=i,y=y.sibling;return i.subtreeFlags|=m,i.childLanes=c,o}function C2(i,o,c){var m=o.pendingProps;switch(Tf(o),o.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rt(o),null;case 1:return Gt(o.type)&&nl(),Rt(o),null;case 3:return m=o.stateNode,Ki(),Xe(Ht),Xe(It),Bf(),m.pendingContext&&(m.context=m.pendingContext,m.pendingContext=null),(i===null||i.child===null)&&(ll(o)?o.flags|=4:i===null||i.memoizedState.isDehydrated&&(o.flags&256)===0||(o.flags|=1024,Sr!==null&&(md(Sr),Sr=null))),id(i,o),Rt(o),null;case 5:Df(o);var y=Jn(ho.current);if(c=o.type,i!==null&&o.stateNode!=null)cx(i,o,c,m,y),i.ref!==o.ref&&(o.flags|=512,o.flags|=2097152);else{if(!m){if(o.stateNode===null)throw Error(r(166));return Rt(o),null}if(i=Jn(Dr.current),ll(o)){m=o.stateNode,c=o.type;var _=o.memoizedProps;switch(m[$r]=o,m[lo]=_,i=(o.mode&1)!==0,c){case"dialog":Ke("cancel",m),Ke("close",m);break;case"iframe":case"object":case"embed":Ke("load",m);break;case"video":case"audio":for(y=0;y<ao.length;y++)Ke(ao[y],m);break;case"source":Ke("error",m);break;case"img":case"image":case"link":Ke("error",m),Ke("load",m);break;case"details":Ke("toggle",m);break;case"input":Ze(m,_),Ke("invalid",m);break;case"select":m._wrapperState={wasMultiple:!!_.multiple},Ke("invalid",m);break;case"textarea":Gr(m,_),Ke("invalid",m)}Dc(c,_),y=null;for(var j in _)if(_.hasOwnProperty(j)){var C=_[j];j==="children"?typeof C=="string"?m.textContent!==C&&(_.suppressHydrationWarning!==!0&&el(m.textContent,C,i),y=["children",C]):typeof C=="number"&&m.textContent!==""+C&&(_.suppressHydrationWarning!==!0&&el(m.textContent,C,i),y=["children",""+C]):a.hasOwnProperty(j)&&C!=null&&j==="onScroll"&&Ke("scroll",m)}switch(c){case"input":Te(m),wt(m,_,!0);break;case"textarea":Te(m),vn(m);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(m.onclick=tl)}m=y,o.updateQueue=m,m!==null&&(o.flags|=4)}else{j=y.nodeType===9?y:y.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=qa(c)),i==="http://www.w3.org/1999/xhtml"?c==="script"?(i=j.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof m.is=="string"?i=j.createElement(c,{is:m.is}):(i=j.createElement(c),c==="select"&&(j=i,m.multiple?j.multiple=!0:m.size&&(j.size=m.size))):i=j.createElementNS(i,c),i[$r]=o,i[lo]=m,ux(i,o,!1,!1),o.stateNode=i;e:{switch(j=Lc(c,m),c){case"dialog":Ke("cancel",i),Ke("close",i),y=m;break;case"iframe":case"object":case"embed":Ke("load",i),y=m;break;case"video":case"audio":for(y=0;y<ao.length;y++)Ke(ao[y],i);y=m;break;case"source":Ke("error",i),y=m;break;case"img":case"image":case"link":Ke("error",i),Ke("load",i),y=m;break;case"details":Ke("toggle",i),y=m;break;case"input":Ze(i,m),y=Pe(i,m),Ke("invalid",i);break;case"option":y=m;break;case"select":i._wrapperState={wasMultiple:!!m.multiple},y=G({},m,{value:void 0}),Ke("invalid",i);break;case"textarea":Gr(i,m),y=Ft(i,m),Ke("invalid",i);break;default:y=m}Dc(c,y),C=y;for(_ in C)if(C.hasOwnProperty(_)){var D=C[_];_==="style"?ki(i,D):_==="dangerouslySetInnerHTML"?(D=D?D.__html:void 0,D!=null&&rt(i,D)):_==="children"?typeof D=="string"?(c!=="textarea"||D!=="")&&Ut(i,D):typeof D=="number"&&Ut(i,""+D):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(a.hasOwnProperty(_)?D!=null&&_==="onScroll"&&Ke("scroll",i):D!=null&&E(i,_,D,j))}switch(c){case"input":Te(i),wt(i,m,!1);break;case"textarea":Te(i),vn(i);break;case"option":m.value!=null&&i.setAttribute("value",""+Oe(m.value));break;case"select":i.multiple=!!m.multiple,_=m.value,_!=null?Et(i,!!m.multiple,_,!1):m.defaultValue!=null&&Et(i,!!m.multiple,m.defaultValue,!0);break;default:typeof y.onClick=="function"&&(i.onclick=tl)}switch(c){case"button":case"input":case"select":case"textarea":m=!!m.autoFocus;break e;case"img":m=!0;break e;default:m=!1}}m&&(o.flags|=4)}o.ref!==null&&(o.flags|=512,o.flags|=2097152)}return Rt(o),null;case 6:if(i&&o.stateNode!=null)fx(i,o,i.memoizedProps,m);else{if(typeof m!="string"&&o.stateNode===null)throw Error(r(166));if(c=Jn(ho.current),Jn(Dr.current),ll(o)){if(m=o.stateNode,c=o.memoizedProps,m[$r]=o,(_=m.nodeValue!==c)&&(i=tr,i!==null))switch(i.tag){case 3:el(m.nodeValue,c,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&el(m.nodeValue,c,(i.mode&1)!==0)}_&&(o.flags|=4)}else m=(c.nodeType===9?c:c.ownerDocument).createTextNode(m),m[$r]=o,o.stateNode=m}return Rt(o),null;case 13:if(Xe(nt),m=o.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(et&&rr!==null&&(o.mode&1)!==0&&(o.flags&128)===0)hb(),Hi(),o.flags|=98560,_=!1;else if(_=ll(o),m!==null&&m.dehydrated!==null){if(i===null){if(!_)throw Error(r(318));if(_=o.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(r(317));_[$r]=o}else Hi(),(o.flags&128)===0&&(o.memoizedState=null),o.flags|=4;Rt(o),_=!1}else Sr!==null&&(md(Sr),Sr=null),_=!0;if(!_)return o.flags&65536?o:null}return(o.flags&128)!==0?(o.lanes=c,o):(m=m!==null,m!==(i!==null&&i.memoizedState!==null)&&m&&(o.child.flags|=8192,(o.mode&1)!==0&&(i===null||(nt.current&1)!==0?mt===0&&(mt=3):yd())),o.updateQueue!==null&&(o.flags|=4),Rt(o),null);case 4:return Ki(),id(i,o),i===null&&oo(o.stateNode.containerInfo),Rt(o),null;case 10:return Cf(o.type._context),Rt(o),null;case 17:return Gt(o.type)&&nl(),Rt(o),null;case 19:if(Xe(nt),_=o.memoizedState,_===null)return Rt(o),null;if(m=(o.flags&128)!==0,j=_.rendering,j===null)if(m)bo(_,!1);else{if(mt!==0||i!==null&&(i.flags&128)!==0)for(i=o.child;i!==null;){if(j=hl(i),j!==null){for(o.flags|=128,bo(_,!1),m=j.updateQueue,m!==null&&(o.updateQueue=m,o.flags|=4),o.subtreeFlags=0,m=c,c=o.child;c!==null;)_=c,i=m,_.flags&=14680066,j=_.alternate,j===null?(_.childLanes=0,_.lanes=i,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=j.childLanes,_.lanes=j.lanes,_.child=j.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=j.memoizedProps,_.memoizedState=j.memoizedState,_.updateQueue=j.updateQueue,_.type=j.type,i=j.dependencies,_.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),c=c.sibling;return Ge(nt,nt.current&1|2),o.child}i=i.sibling}_.tail!==null&&lt()>Ji&&(o.flags|=128,m=!0,bo(_,!1),o.lanes=4194304)}else{if(!m)if(i=hl(j),i!==null){if(o.flags|=128,m=!0,c=i.updateQueue,c!==null&&(o.updateQueue=c,o.flags|=4),bo(_,!0),_.tail===null&&_.tailMode==="hidden"&&!j.alternate&&!et)return Rt(o),null}else 2*lt()-_.renderingStartTime>Ji&&c!==1073741824&&(o.flags|=128,m=!0,bo(_,!1),o.lanes=4194304);_.isBackwards?(j.sibling=o.child,o.child=j):(c=_.last,c!==null?c.sibling=j:o.child=j,_.last=j)}return _.tail!==null?(o=_.tail,_.rendering=o,_.tail=o.sibling,_.renderingStartTime=lt(),o.sibling=null,c=nt.current,Ge(nt,m?c&1|2:c&1),o):(Rt(o),null);case 22:case 23:return gd(),m=o.memoizedState!==null,i!==null&&i.memoizedState!==null!==m&&(o.flags|=8192),m&&(o.mode&1)!==0?(nr&1073741824)!==0&&(Rt(o),o.subtreeFlags&6&&(o.flags|=8192)):Rt(o),null;case 24:return null;case 25:return null}throw Error(r(156,o.tag))}function I2(i,o){switch(Tf(o),o.tag){case 1:return Gt(o.type)&&nl(),i=o.flags,i&65536?(o.flags=i&-65537|128,o):null;case 3:return Ki(),Xe(Ht),Xe(It),Bf(),i=o.flags,(i&65536)!==0&&(i&128)===0?(o.flags=i&-65537|128,o):null;case 5:return Df(o),null;case 13:if(Xe(nt),i=o.memoizedState,i!==null&&i.dehydrated!==null){if(o.alternate===null)throw Error(r(340));Hi()}return i=o.flags,i&65536?(o.flags=i&-65537|128,o):null;case 19:return Xe(nt),null;case 4:return Ki(),null;case 10:return Cf(o.type._context),null;case 22:case 23:return gd(),null;case 24:return null;default:return null}}var Sl=!1,$t=!1,M2=typeof WeakSet=="function"?WeakSet:Set,de=null;function Qi(i,o){var c=i.ref;if(c!==null)if(typeof c=="function")try{c(null)}catch(m){at(i,o,m)}else c.current=null}function ad(i,o,c){try{c()}catch(m){at(i,o,m)}}var dx=!1;function R2(i,o){if(gf=Us,i=W0(),uf(i)){if("selectionStart"in i)var c={start:i.selectionStart,end:i.selectionEnd};else e:{c=(c=i.ownerDocument)&&c.defaultView||window;var m=c.getSelection&&c.getSelection();if(m&&m.rangeCount!==0){c=m.anchorNode;var y=m.anchorOffset,_=m.focusNode;m=m.focusOffset;try{c.nodeType,_.nodeType}catch{c=null;break e}var j=0,C=-1,D=-1,Z=0,ie=0,oe=i,re=null;t:for(;;){for(var fe;oe!==c||y!==0&&oe.nodeType!==3||(C=j+y),oe!==_||m!==0&&oe.nodeType!==3||(D=j+m),oe.nodeType===3&&(j+=oe.nodeValue.length),(fe=oe.firstChild)!==null;)re=oe,oe=fe;for(;;){if(oe===i)break t;if(re===c&&++Z===y&&(C=j),re===_&&++ie===m&&(D=j),(fe=oe.nextSibling)!==null)break;oe=re,re=oe.parentNode}oe=fe}c=C===-1||D===-1?null:{start:C,end:D}}else c=null}c=c||{start:0,end:0}}else c=null;for(yf={focusedElem:i,selectionRange:c},Us=!1,de=o;de!==null;)if(o=de,i=o.child,(o.subtreeFlags&1028)!==0&&i!==null)i.return=o,de=i;else for(;de!==null;){o=de;try{var me=o.alternate;if((o.flags&1024)!==0)switch(o.tag){case 0:case 11:case 15:break;case 1:if(me!==null){var ve=me.memoizedProps,ut=me.memoizedState,H=o.stateNode,L=H.getSnapshotBeforeUpdate(o.elementType===o.type?ve:Or(o.type,ve),ut);H.__reactInternalSnapshotBeforeUpdate=L}break;case 3:var K=o.stateNode.containerInfo;K.nodeType===1?K.textContent="":K.nodeType===9&&K.documentElement&&K.removeChild(K.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(r(163))}}catch(le){at(o,o.return,le)}if(i=o.sibling,i!==null){i.return=o.return,de=i;break}de=o.return}return me=dx,dx=!1,me}function xo(i,o,c){var m=o.updateQueue;if(m=m!==null?m.lastEffect:null,m!==null){var y=m=m.next;do{if((y.tag&i)===i){var _=y.destroy;y.destroy=void 0,_!==void 0&&ad(o,c,_)}y=y.next}while(y!==m)}}function Ol(i,o){if(o=o.updateQueue,o=o!==null?o.lastEffect:null,o!==null){var c=o=o.next;do{if((c.tag&i)===i){var m=c.create;c.destroy=m()}c=c.next}while(c!==o)}}function od(i){var o=i.ref;if(o!==null){var c=i.stateNode;switch(i.tag){case 5:i=c;break;default:i=c}typeof o=="function"?o(i):o.current=i}}function px(i){var o=i.alternate;o!==null&&(i.alternate=null,px(o)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(o=i.stateNode,o!==null&&(delete o[$r],delete o[lo],delete o[_f],delete o[g2],delete o[y2])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function hx(i){return i.tag===5||i.tag===3||i.tag===4}function mx(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||hx(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function sd(i,o,c){var m=i.tag;if(m===5||m===6)i=i.stateNode,o?c.nodeType===8?c.parentNode.insertBefore(i,o):c.insertBefore(i,o):(c.nodeType===8?(o=c.parentNode,o.insertBefore(i,c)):(o=c,o.appendChild(i)),c=c._reactRootContainer,c!=null||o.onclick!==null||(o.onclick=tl));else if(m!==4&&(i=i.child,i!==null))for(sd(i,o,c),i=i.sibling;i!==null;)sd(i,o,c),i=i.sibling}function ld(i,o,c){var m=i.tag;if(m===5||m===6)i=i.stateNode,o?c.insertBefore(i,o):c.appendChild(i);else if(m!==4&&(i=i.child,i!==null))for(ld(i,o,c),i=i.sibling;i!==null;)ld(i,o,c),i=i.sibling}var jt=null,Ar=!1;function jn(i,o,c){for(c=c.child;c!==null;)vx(i,o,c),c=c.sibling}function vx(i,o,c){if(Rr&&typeof Rr.onCommitFiberUnmount=="function")try{Rr.onCommitFiberUnmount(Ds,c)}catch{}switch(c.tag){case 5:$t||Qi(c,o);case 6:var m=jt,y=Ar;jt=null,jn(i,o,c),jt=m,Ar=y,jt!==null&&(Ar?(i=jt,c=c.stateNode,i.nodeType===8?i.parentNode.removeChild(c):i.removeChild(c)):jt.removeChild(c.stateNode));break;case 18:jt!==null&&(Ar?(i=jt,c=c.stateNode,i.nodeType===8?wf(i.parentNode,c):i.nodeType===1&&wf(i,c),Qa(i)):wf(jt,c.stateNode));break;case 4:m=jt,y=Ar,jt=c.stateNode.containerInfo,Ar=!0,jn(i,o,c),jt=m,Ar=y;break;case 0:case 11:case 14:case 15:if(!$t&&(m=c.updateQueue,m!==null&&(m=m.lastEffect,m!==null))){y=m=m.next;do{var _=y,j=_.destroy;_=_.tag,j!==void 0&&((_&2)!==0||(_&4)!==0)&&ad(c,o,j),y=y.next}while(y!==m)}jn(i,o,c);break;case 1:if(!$t&&(Qi(c,o),m=c.stateNode,typeof m.componentWillUnmount=="function"))try{m.props=c.memoizedProps,m.state=c.memoizedState,m.componentWillUnmount()}catch(C){at(c,o,C)}jn(i,o,c);break;case 21:jn(i,o,c);break;case 22:c.mode&1?($t=(m=$t)||c.memoizedState!==null,jn(i,o,c),$t=m):jn(i,o,c);break;default:jn(i,o,c)}}function gx(i){var o=i.updateQueue;if(o!==null){i.updateQueue=null;var c=i.stateNode;c===null&&(c=i.stateNode=new M2),o.forEach(function(m){var y=W2.bind(null,i,m);c.has(m)||(c.add(m),m.then(y,y))})}}function Tr(i,o){var c=o.deletions;if(c!==null)for(var m=0;m<c.length;m++){var y=c[m];try{var _=i,j=o,C=j;e:for(;C!==null;){switch(C.tag){case 5:jt=C.stateNode,Ar=!1;break e;case 3:jt=C.stateNode.containerInfo,Ar=!0;break e;case 4:jt=C.stateNode.containerInfo,Ar=!0;break e}C=C.return}if(jt===null)throw Error(r(160));vx(_,j,y),jt=null,Ar=!1;var D=y.alternate;D!==null&&(D.return=null),y.return=null}catch(Z){at(y,o,Z)}}if(o.subtreeFlags&12854)for(o=o.child;o!==null;)yx(o,i),o=o.sibling}function yx(i,o){var c=i.alternate,m=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(Tr(o,i),Br(i),m&4){try{xo(3,i,i.return),Ol(3,i)}catch(ve){at(i,i.return,ve)}try{xo(5,i,i.return)}catch(ve){at(i,i.return,ve)}}break;case 1:Tr(o,i),Br(i),m&512&&c!==null&&Qi(c,c.return);break;case 5:if(Tr(o,i),Br(i),m&512&&c!==null&&Qi(c,c.return),i.flags&32){var y=i.stateNode;try{Ut(y,"")}catch(ve){at(i,i.return,ve)}}if(m&4&&(y=i.stateNode,y!=null)){var _=i.memoizedProps,j=c!==null?c.memoizedProps:_,C=i.type,D=i.updateQueue;if(i.updateQueue=null,D!==null)try{C==="input"&&_.type==="radio"&&_.name!=null&&Je(y,_),Lc(C,j);var Z=Lc(C,_);for(j=0;j<D.length;j+=2){var ie=D[j],oe=D[j+1];ie==="style"?ki(y,oe):ie==="dangerouslySetInnerHTML"?rt(y,oe):ie==="children"?Ut(y,oe):E(y,ie,oe,Z)}switch(C){case"input":ct(y,_);break;case"textarea":mn(y,_);break;case"select":var re=y._wrapperState.wasMultiple;y._wrapperState.wasMultiple=!!_.multiple;var fe=_.value;fe!=null?Et(y,!!_.multiple,fe,!1):re!==!!_.multiple&&(_.defaultValue!=null?Et(y,!!_.multiple,_.defaultValue,!0):Et(y,!!_.multiple,_.multiple?[]:"",!1))}y[lo]=_}catch(ve){at(i,i.return,ve)}}break;case 6:if(Tr(o,i),Br(i),m&4){if(i.stateNode===null)throw Error(r(162));y=i.stateNode,_=i.memoizedProps;try{y.nodeValue=_}catch(ve){at(i,i.return,ve)}}break;case 3:if(Tr(o,i),Br(i),m&4&&c!==null&&c.memoizedState.isDehydrated)try{Qa(o.containerInfo)}catch(ve){at(i,i.return,ve)}break;case 4:Tr(o,i),Br(i);break;case 13:Tr(o,i),Br(i),y=i.child,y.flags&8192&&(_=y.memoizedState!==null,y.stateNode.isHidden=_,!_||y.alternate!==null&&y.alternate.memoizedState!==null||(fd=lt())),m&4&&gx(i);break;case 22:if(ie=c!==null&&c.memoizedState!==null,i.mode&1?($t=(Z=$t)||ie,Tr(o,i),$t=Z):Tr(o,i),Br(i),m&8192){if(Z=i.memoizedState!==null,(i.stateNode.isHidden=Z)&&!ie&&(i.mode&1)!==0)for(de=i,ie=i.child;ie!==null;){for(oe=de=ie;de!==null;){switch(re=de,fe=re.child,re.tag){case 0:case 11:case 14:case 15:xo(4,re,re.return);break;case 1:Qi(re,re.return);var me=re.stateNode;if(typeof me.componentWillUnmount=="function"){m=re,c=re.return;try{o=m,me.props=o.memoizedProps,me.state=o.memoizedState,me.componentWillUnmount()}catch(ve){at(m,c,ve)}}break;case 5:Qi(re,re.return);break;case 22:if(re.memoizedState!==null){wx(oe);continue}}fe!==null?(fe.return=re,de=fe):wx(oe)}ie=ie.sibling}e:for(ie=null,oe=i;;){if(oe.tag===5){if(ie===null){ie=oe;try{y=oe.stateNode,Z?(_=y.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(C=oe.stateNode,D=oe.memoizedProps.style,j=D!=null&&D.hasOwnProperty("display")?D.display:null,C.style.display=Gn("display",j))}catch(ve){at(i,i.return,ve)}}}else if(oe.tag===6){if(ie===null)try{oe.stateNode.nodeValue=Z?"":oe.memoizedProps}catch(ve){at(i,i.return,ve)}}else if((oe.tag!==22&&oe.tag!==23||oe.memoizedState===null||oe===i)&&oe.child!==null){oe.child.return=oe,oe=oe.child;continue}if(oe===i)break e;for(;oe.sibling===null;){if(oe.return===null||oe.return===i)break e;ie===oe&&(ie=null),oe=oe.return}ie===oe&&(ie=null),oe.sibling.return=oe.return,oe=oe.sibling}}break;case 19:Tr(o,i),Br(i),m&4&&gx(i);break;case 21:break;default:Tr(o,i),Br(i)}}function Br(i){var o=i.flags;if(o&2){try{e:{for(var c=i.return;c!==null;){if(hx(c)){var m=c;break e}c=c.return}throw Error(r(160))}switch(m.tag){case 5:var y=m.stateNode;m.flags&32&&(Ut(y,""),m.flags&=-33);var _=mx(i);ld(i,_,y);break;case 3:case 4:var j=m.stateNode.containerInfo,C=mx(i);sd(i,C,j);break;default:throw Error(r(161))}}catch(D){at(i,i.return,D)}i.flags&=-3}o&4096&&(i.flags&=-4097)}function $2(i,o,c){de=i,bx(i)}function bx(i,o,c){for(var m=(i.mode&1)!==0;de!==null;){var y=de,_=y.child;if(y.tag===22&&m){var j=y.memoizedState!==null||Sl;if(!j){var C=y.alternate,D=C!==null&&C.memoizedState!==null||$t;C=Sl;var Z=$t;if(Sl=j,($t=D)&&!Z)for(de=y;de!==null;)j=de,D=j.child,j.tag===22&&j.memoizedState!==null?_x(y):D!==null?(D.return=j,de=D):_x(y);for(;_!==null;)de=_,bx(_),_=_.sibling;de=y,Sl=C,$t=Z}xx(i)}else(y.subtreeFlags&8772)!==0&&_!==null?(_.return=y,de=_):xx(i)}}function xx(i){for(;de!==null;){var o=de;if((o.flags&8772)!==0){var c=o.alternate;try{if((o.flags&8772)!==0)switch(o.tag){case 0:case 11:case 15:$t||Ol(5,o);break;case 1:var m=o.stateNode;if(o.flags&4&&!$t)if(c===null)m.componentDidMount();else{var y=o.elementType===o.type?c.memoizedProps:Or(o.type,c.memoizedProps);m.componentDidUpdate(y,c.memoizedState,m.__reactInternalSnapshotBeforeUpdate)}var _=o.updateQueue;_!==null&&wb(o,_,m);break;case 3:var j=o.updateQueue;if(j!==null){if(c=null,o.child!==null)switch(o.child.tag){case 5:c=o.child.stateNode;break;case 1:c=o.child.stateNode}wb(o,j,c)}break;case 5:var C=o.stateNode;if(c===null&&o.flags&4){c=C;var D=o.memoizedProps;switch(o.type){case"button":case"input":case"select":case"textarea":D.autoFocus&&c.focus();break;case"img":D.src&&(c.src=D.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(o.memoizedState===null){var Z=o.alternate;if(Z!==null){var ie=Z.memoizedState;if(ie!==null){var oe=ie.dehydrated;oe!==null&&Qa(oe)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(r(163))}$t||o.flags&512&&od(o)}catch(re){at(o,o.return,re)}}if(o===i){de=null;break}if(c=o.sibling,c!==null){c.return=o.return,de=c;break}de=o.return}}function wx(i){for(;de!==null;){var o=de;if(o===i){de=null;break}var c=o.sibling;if(c!==null){c.return=o.return,de=c;break}de=o.return}}function _x(i){for(;de!==null;){var o=de;try{switch(o.tag){case 0:case 11:case 15:var c=o.return;try{Ol(4,o)}catch(D){at(o,c,D)}break;case 1:var m=o.stateNode;if(typeof m.componentDidMount=="function"){var y=o.return;try{m.componentDidMount()}catch(D){at(o,y,D)}}var _=o.return;try{od(o)}catch(D){at(o,_,D)}break;case 5:var j=o.return;try{od(o)}catch(D){at(o,j,D)}}}catch(D){at(o,o.return,D)}if(o===i){de=null;break}var C=o.sibling;if(C!==null){C.return=o.return,de=C;break}de=o.return}}var D2=Math.ceil,Al=k.ReactCurrentDispatcher,ud=k.ReactCurrentOwner,dr=k.ReactCurrentBatchConfig,Ce=0,St=null,ft=null,kt=0,nr=0,Zi=On(0),mt=0,wo=null,ti=0,Tl=0,cd=0,_o=null,Yt=null,fd=0,Ji=1/0,en=null,Pl=!1,dd=null,kn=null,El=!1,Nn=null,jl=0,So=0,pd=null,kl=-1,Nl=0;function qt(){return(Ce&6)!==0?lt():kl!==-1?kl:kl=lt()}function Cn(i){return(i.mode&1)===0?1:(Ce&2)!==0&&kt!==0?kt&-kt:x2.transition!==null?(Nl===0&&(Nl=m0()),Nl):(i=ze,i!==0||(i=window.event,i=i===void 0?16:O0(i.type)),i)}function Pr(i,o,c,m){if(50<So)throw So=0,pd=null,Error(r(185));Ga(i,c,m),((Ce&2)===0||i!==St)&&(i===St&&((Ce&2)===0&&(Tl|=c),mt===4&&In(i,kt)),Kt(i,m),c===1&&Ce===0&&(o.mode&1)===0&&(Ji=lt()+500,al&&Tn()))}function Kt(i,o){var c=i.callbackNode;xk(i,o);var m=qs(i,i===St?kt:0);if(m===0)c!==null&&d0(c),i.callbackNode=null,i.callbackPriority=0;else if(o=m&-m,i.callbackPriority!==o){if(c!=null&&d0(c),o===1)i.tag===0?b2(Ox.bind(null,i)):ub(Ox.bind(null,i)),m2(function(){(Ce&6)===0&&Tn()}),c=null;else{switch(v0(m)){case 1:c=Hc;break;case 4:c=p0;break;case 16:c=$s;break;case 536870912:c=h0;break;default:c=$s}c=Cx(c,Sx.bind(null,i))}i.callbackPriority=o,i.callbackNode=c}}function Sx(i,o){if(kl=-1,Nl=0,(Ce&6)!==0)throw Error(r(327));var c=i.callbackNode;if(ea()&&i.callbackNode!==c)return null;var m=qs(i,i===St?kt:0);if(m===0)return null;if((m&30)!==0||(m&i.expiredLanes)!==0||o)o=Cl(i,m);else{o=m;var y=Ce;Ce|=2;var _=Tx();(St!==i||kt!==o)&&(en=null,Ji=lt()+500,ni(i,o));do try{q2();break}catch(C){Ax(i,C)}while(!0);Nf(),Al.current=_,Ce=y,ft!==null?o=0:(St=null,kt=0,o=mt)}if(o!==0){if(o===2&&(y=Gc(i),y!==0&&(m=y,o=hd(i,y))),o===1)throw c=wo,ni(i,0),In(i,m),Kt(i,lt()),c;if(o===6)In(i,m);else{if(y=i.current.alternate,(m&30)===0&&!L2(y)&&(o=Cl(i,m),o===2&&(_=Gc(i),_!==0&&(m=_,o=hd(i,_))),o===1))throw c=wo,ni(i,0),In(i,m),Kt(i,lt()),c;switch(i.finishedWork=y,i.finishedLanes=m,o){case 0:case 1:throw Error(r(345));case 2:ii(i,Yt,en);break;case 3:if(In(i,m),(m&130023424)===m&&(o=fd+500-lt(),10<o)){if(qs(i,0)!==0)break;if(y=i.suspendedLanes,(y&m)!==m){qt(),i.pingedLanes|=i.suspendedLanes&y;break}i.timeoutHandle=xf(ii.bind(null,i,Yt,en),o);break}ii(i,Yt,en);break;case 4:if(In(i,m),(m&4194240)===m)break;for(o=i.eventTimes,y=-1;0<m;){var j=31-wr(m);_=1<<j,j=o[j],j>y&&(y=j),m&=~_}if(m=y,m=lt()-m,m=(120>m?120:480>m?480:1080>m?1080:1920>m?1920:3e3>m?3e3:4320>m?4320:1960*D2(m/1960))-m,10<m){i.timeoutHandle=xf(ii.bind(null,i,Yt,en),m);break}ii(i,Yt,en);break;case 5:ii(i,Yt,en);break;default:throw Error(r(329))}}}return Kt(i,lt()),i.callbackNode===c?Sx.bind(null,i):null}function hd(i,o){var c=_o;return i.current.memoizedState.isDehydrated&&(ni(i,o).flags|=256),i=Cl(i,o),i!==2&&(o=Yt,Yt=c,o!==null&&md(o)),i}function md(i){Yt===null?Yt=i:Yt.push.apply(Yt,i)}function L2(i){for(var o=i;;){if(o.flags&16384){var c=o.updateQueue;if(c!==null&&(c=c.stores,c!==null))for(var m=0;m<c.length;m++){var y=c[m],_=y.getSnapshot;y=y.value;try{if(!_r(_(),y))return!1}catch{return!1}}}if(c=o.child,o.subtreeFlags&16384&&c!==null)c.return=o,o=c;else{if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return!0;o=o.return}o.sibling.return=o.return,o=o.sibling}}return!0}function In(i,o){for(o&=~cd,o&=~Tl,i.suspendedLanes|=o,i.pingedLanes&=~o,i=i.expirationTimes;0<o;){var c=31-wr(o),m=1<<c;i[c]=-1,o&=~m}}function Ox(i){if((Ce&6)!==0)throw Error(r(327));ea();var o=qs(i,0);if((o&1)===0)return Kt(i,lt()),null;var c=Cl(i,o);if(i.tag!==0&&c===2){var m=Gc(i);m!==0&&(o=m,c=hd(i,m))}if(c===1)throw c=wo,ni(i,0),In(i,o),Kt(i,lt()),c;if(c===6)throw Error(r(345));return i.finishedWork=i.current.alternate,i.finishedLanes=o,ii(i,Yt,en),Kt(i,lt()),null}function vd(i,o){var c=Ce;Ce|=1;try{return i(o)}finally{Ce=c,Ce===0&&(Ji=lt()+500,al&&Tn())}}function ri(i){Nn!==null&&Nn.tag===0&&(Ce&6)===0&&ea();var o=Ce;Ce|=1;var c=dr.transition,m=ze;try{if(dr.transition=null,ze=1,i)return i()}finally{ze=m,dr.transition=c,Ce=o,(Ce&6)===0&&Tn()}}function gd(){nr=Zi.current,Xe(Zi)}function ni(i,o){i.finishedWork=null,i.finishedLanes=0;var c=i.timeoutHandle;if(c!==-1&&(i.timeoutHandle=-1,h2(c)),ft!==null)for(c=ft.return;c!==null;){var m=c;switch(Tf(m),m.tag){case 1:m=m.type.childContextTypes,m!=null&&nl();break;case 3:Ki(),Xe(Ht),Xe(It),Bf();break;case 5:Df(m);break;case 4:Ki();break;case 13:Xe(nt);break;case 19:Xe(nt);break;case 10:Cf(m.type._context);break;case 22:case 23:gd()}c=c.return}if(St=i,ft=i=Mn(i.current,null),kt=nr=o,mt=0,wo=null,cd=Tl=ti=0,Yt=_o=null,Zn!==null){for(o=0;o<Zn.length;o++)if(c=Zn[o],m=c.interleaved,m!==null){c.interleaved=null;var y=m.next,_=c.pending;if(_!==null){var j=_.next;_.next=y,m.next=j}c.pending=m}Zn=null}return i}function Ax(i,o){do{var c=ft;try{if(Nf(),ml.current=bl,vl){for(var m=it.memoizedState;m!==null;){var y=m.queue;y!==null&&(y.pending=null),m=m.next}vl=!1}if(ei=0,_t=ht=it=null,mo=!1,vo=0,ud.current=null,c===null||c.return===null){mt=1,wo=o,ft=null;break}e:{var _=i,j=c.return,C=c,D=o;if(o=kt,C.flags|=32768,D!==null&&typeof D=="object"&&typeof D.then=="function"){var Z=D,ie=C,oe=ie.tag;if((ie.mode&1)===0&&(oe===0||oe===11||oe===15)){var re=ie.alternate;re?(ie.updateQueue=re.updateQueue,ie.memoizedState=re.memoizedState,ie.lanes=re.lanes):(ie.updateQueue=null,ie.memoizedState=null)}var fe=Xb(j);if(fe!==null){fe.flags&=-257,Qb(fe,j,C,_,o),fe.mode&1&&Kb(_,Z,o),o=fe,D=Z;var me=o.updateQueue;if(me===null){var ve=new Set;ve.add(D),o.updateQueue=ve}else me.add(D);break e}else{if((o&1)===0){Kb(_,Z,o),yd();break e}D=Error(r(426))}}else if(et&&C.mode&1){var ut=Xb(j);if(ut!==null){(ut.flags&65536)===0&&(ut.flags|=256),Qb(ut,j,C,_,o),jf(Xi(D,C));break e}}_=D=Xi(D,C),mt!==4&&(mt=2),_o===null?_o=[_]:_o.push(_),_=j;do{switch(_.tag){case 3:_.flags|=65536,o&=-o,_.lanes|=o;var H=Vb(_,D,o);xb(_,H);break e;case 1:C=D;var L=_.type,K=_.stateNode;if((_.flags&128)===0&&(typeof L.getDerivedStateFromError=="function"||K!==null&&typeof K.componentDidCatch=="function"&&(kn===null||!kn.has(K)))){_.flags|=65536,o&=-o,_.lanes|=o;var le=Yb(_,C,o);xb(_,le);break e}}_=_.return}while(_!==null)}Ex(c)}catch(ye){o=ye,ft===c&&c!==null&&(ft=c=c.return);continue}break}while(!0)}function Tx(){var i=Al.current;return Al.current=bl,i===null?bl:i}function yd(){(mt===0||mt===3||mt===2)&&(mt=4),St===null||(ti&268435455)===0&&(Tl&268435455)===0||In(St,kt)}function Cl(i,o){var c=Ce;Ce|=2;var m=Tx();(St!==i||kt!==o)&&(en=null,ni(i,o));do try{B2();break}catch(y){Ax(i,y)}while(!0);if(Nf(),Ce=c,Al.current=m,ft!==null)throw Error(r(261));return St=null,kt=0,mt}function B2(){for(;ft!==null;)Px(ft)}function q2(){for(;ft!==null&&!fk();)Px(ft)}function Px(i){var o=Nx(i.alternate,i,nr);i.memoizedProps=i.pendingProps,o===null?Ex(i):ft=o,ud.current=null}function Ex(i){var o=i;do{var c=o.alternate;if(i=o.return,(o.flags&32768)===0){if(c=C2(c,o,nr),c!==null){ft=c;return}}else{if(c=I2(c,o),c!==null){c.flags&=32767,ft=c;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{mt=6,ft=null;return}}if(o=o.sibling,o!==null){ft=o;return}ft=o=i}while(o!==null);mt===0&&(mt=5)}function ii(i,o,c){var m=ze,y=dr.transition;try{dr.transition=null,ze=1,z2(i,o,c,m)}finally{dr.transition=y,ze=m}return null}function z2(i,o,c,m){do ea();while(Nn!==null);if((Ce&6)!==0)throw Error(r(327));c=i.finishedWork;var y=i.finishedLanes;if(c===null)return null;if(i.finishedWork=null,i.finishedLanes=0,c===i.current)throw Error(r(177));i.callbackNode=null,i.callbackPriority=0;var _=c.lanes|c.childLanes;if(wk(i,_),i===St&&(ft=St=null,kt=0),(c.subtreeFlags&2064)===0&&(c.flags&2064)===0||El||(El=!0,Cx($s,function(){return ea(),null})),_=(c.flags&15990)!==0,(c.subtreeFlags&15990)!==0||_){_=dr.transition,dr.transition=null;var j=ze;ze=1;var C=Ce;Ce|=4,ud.current=null,R2(i,c),yx(c,i),s2(yf),Us=!!gf,yf=gf=null,i.current=c,$2(c),dk(),Ce=C,ze=j,dr.transition=_}else i.current=c;if(El&&(El=!1,Nn=i,jl=y),_=i.pendingLanes,_===0&&(kn=null),mk(c.stateNode),Kt(i,lt()),o!==null)for(m=i.onRecoverableError,c=0;c<o.length;c++)y=o[c],m(y.value,{componentStack:y.stack,digest:y.digest});if(Pl)throw Pl=!1,i=dd,dd=null,i;return(jl&1)!==0&&i.tag!==0&&ea(),_=i.pendingLanes,(_&1)!==0?i===pd?So++:(So=0,pd=i):So=0,Tn(),null}function ea(){if(Nn!==null){var i=v0(jl),o=dr.transition,c=ze;try{if(dr.transition=null,ze=16>i?16:i,Nn===null)var m=!1;else{if(i=Nn,Nn=null,jl=0,(Ce&6)!==0)throw Error(r(331));var y=Ce;for(Ce|=4,de=i.current;de!==null;){var _=de,j=_.child;if((de.flags&16)!==0){var C=_.deletions;if(C!==null){for(var D=0;D<C.length;D++){var Z=C[D];for(de=Z;de!==null;){var ie=de;switch(ie.tag){case 0:case 11:case 15:xo(8,ie,_)}var oe=ie.child;if(oe!==null)oe.return=ie,de=oe;else for(;de!==null;){ie=de;var re=ie.sibling,fe=ie.return;if(px(ie),ie===Z){de=null;break}if(re!==null){re.return=fe,de=re;break}de=fe}}}var me=_.alternate;if(me!==null){var ve=me.child;if(ve!==null){me.child=null;do{var ut=ve.sibling;ve.sibling=null,ve=ut}while(ve!==null)}}de=_}}if((_.subtreeFlags&2064)!==0&&j!==null)j.return=_,de=j;else e:for(;de!==null;){if(_=de,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:xo(9,_,_.return)}var H=_.sibling;if(H!==null){H.return=_.return,de=H;break e}de=_.return}}var L=i.current;for(de=L;de!==null;){j=de;var K=j.child;if((j.subtreeFlags&2064)!==0&&K!==null)K.return=j,de=K;else e:for(j=L;de!==null;){if(C=de,(C.flags&2048)!==0)try{switch(C.tag){case 0:case 11:case 15:Ol(9,C)}}catch(ye){at(C,C.return,ye)}if(C===j){de=null;break e}var le=C.sibling;if(le!==null){le.return=C.return,de=le;break e}de=C.return}}if(Ce=y,Tn(),Rr&&typeof Rr.onPostCommitFiberRoot=="function")try{Rr.onPostCommitFiberRoot(Ds,i)}catch{}m=!0}return m}finally{ze=c,dr.transition=o}}return!1}function jx(i,o,c){o=Xi(c,o),o=Vb(i,o,1),i=En(i,o,1),o=qt(),i!==null&&(Ga(i,1,o),Kt(i,o))}function at(i,o,c){if(i.tag===3)jx(i,i,c);else for(;o!==null;){if(o.tag===3){jx(o,i,c);break}else if(o.tag===1){var m=o.stateNode;if(typeof o.type.getDerivedStateFromError=="function"||typeof m.componentDidCatch=="function"&&(kn===null||!kn.has(m))){i=Xi(c,i),i=Yb(o,i,1),o=En(o,i,1),i=qt(),o!==null&&(Ga(o,1,i),Kt(o,i));break}}o=o.return}}function F2(i,o,c){var m=i.pingCache;m!==null&&m.delete(o),o=qt(),i.pingedLanes|=i.suspendedLanes&c,St===i&&(kt&c)===c&&(mt===4||mt===3&&(kt&130023424)===kt&&500>lt()-fd?ni(i,0):cd|=c),Kt(i,o)}function kx(i,o){o===0&&((i.mode&1)===0?o=1:(o=Bs,Bs<<=1,(Bs&130023424)===0&&(Bs=4194304)));var c=qt();i=Qr(i,o),i!==null&&(Ga(i,o,c),Kt(i,c))}function U2(i){var o=i.memoizedState,c=0;o!==null&&(c=o.retryLane),kx(i,c)}function W2(i,o){var c=0;switch(i.tag){case 13:var m=i.stateNode,y=i.memoizedState;y!==null&&(c=y.retryLane);break;case 19:m=i.stateNode;break;default:throw Error(r(314))}m!==null&&m.delete(o),kx(i,c)}var Nx;Nx=function(i,o,c){if(i!==null)if(i.memoizedProps!==o.pendingProps||Ht.current)Vt=!0;else{if((i.lanes&c)===0&&(o.flags&128)===0)return Vt=!1,N2(i,o,c);Vt=(i.flags&131072)!==0}else Vt=!1,et&&(o.flags&1048576)!==0&&cb(o,sl,o.index);switch(o.lanes=0,o.tag){case 2:var m=o.type;_l(i,o),i=o.pendingProps;var y=Fi(o,It.current);Yi(o,c),y=Ff(null,o,m,i,y,c);var _=Uf();return o.flags|=1,typeof y=="object"&&y!==null&&typeof y.render=="function"&&y.$$typeof===void 0?(o.tag=1,o.memoizedState=null,o.updateQueue=null,Gt(m)?(_=!0,il(o)):_=!1,o.memoizedState=y.state!==null&&y.state!==void 0?y.state:null,Rf(o),y.updater=xl,o.stateNode=y,y._reactInternals=o,Kf(o,m,i,c),o=Jf(null,o,m,!0,_,c)):(o.tag=0,et&&_&&Af(o),Bt(null,o,y,c),o=o.child),o;case 16:m=o.elementType;e:{switch(_l(i,o),i=o.pendingProps,y=m._init,m=y(m._payload),o.type=m,y=o.tag=G2(m),i=Or(m,i),y){case 0:o=Zf(null,o,m,i,c);break e;case 1:o=nx(null,o,m,i,c);break e;case 11:o=Zb(null,o,m,i,c);break e;case 14:o=Jb(null,o,m,Or(m.type,i),c);break e}throw Error(r(306,m,""))}return o;case 0:return m=o.type,y=o.pendingProps,y=o.elementType===m?y:Or(m,y),Zf(i,o,m,y,c);case 1:return m=o.type,y=o.pendingProps,y=o.elementType===m?y:Or(m,y),nx(i,o,m,y,c);case 3:e:{if(ix(o),i===null)throw Error(r(387));m=o.pendingProps,_=o.memoizedState,y=_.element,bb(i,o),pl(o,m,null,c);var j=o.memoizedState;if(m=j.element,_.isDehydrated)if(_={element:m,isDehydrated:!1,cache:j.cache,pendingSuspenseBoundaries:j.pendingSuspenseBoundaries,transitions:j.transitions},o.updateQueue.baseState=_,o.memoizedState=_,o.flags&256){y=Xi(Error(r(423)),o),o=ax(i,o,m,c,y);break e}else if(m!==y){y=Xi(Error(r(424)),o),o=ax(i,o,m,c,y);break e}else for(rr=Sn(o.stateNode.containerInfo.firstChild),tr=o,et=!0,Sr=null,c=gb(o,null,m,c),o.child=c;c;)c.flags=c.flags&-3|4096,c=c.sibling;else{if(Hi(),m===y){o=Jr(i,o,c);break e}Bt(i,o,m,c)}o=o.child}return o;case 5:return _b(o),i===null&&Ef(o),m=o.type,y=o.pendingProps,_=i!==null?i.memoizedProps:null,j=y.children,bf(m,y)?j=null:_!==null&&bf(m,_)&&(o.flags|=32),rx(i,o),Bt(i,o,j,c),o.child;case 6:return i===null&&Ef(o),null;case 13:return ox(i,o,c);case 4:return $f(o,o.stateNode.containerInfo),m=o.pendingProps,i===null?o.child=Gi(o,null,m,c):Bt(i,o,m,c),o.child;case 11:return m=o.type,y=o.pendingProps,y=o.elementType===m?y:Or(m,y),Zb(i,o,m,y,c);case 7:return Bt(i,o,o.pendingProps,c),o.child;case 8:return Bt(i,o,o.pendingProps.children,c),o.child;case 12:return Bt(i,o,o.pendingProps.children,c),o.child;case 10:e:{if(m=o.type._context,y=o.pendingProps,_=o.memoizedProps,j=y.value,Ge(cl,m._currentValue),m._currentValue=j,_!==null)if(_r(_.value,j)){if(_.children===y.children&&!Ht.current){o=Jr(i,o,c);break e}}else for(_=o.child,_!==null&&(_.return=o);_!==null;){var C=_.dependencies;if(C!==null){j=_.child;for(var D=C.firstContext;D!==null;){if(D.context===m){if(_.tag===1){D=Zr(-1,c&-c),D.tag=2;var Z=_.updateQueue;if(Z!==null){Z=Z.shared;var ie=Z.pending;ie===null?D.next=D:(D.next=ie.next,ie.next=D),Z.pending=D}}_.lanes|=c,D=_.alternate,D!==null&&(D.lanes|=c),If(_.return,c,o),C.lanes|=c;break}D=D.next}}else if(_.tag===10)j=_.type===o.type?null:_.child;else if(_.tag===18){if(j=_.return,j===null)throw Error(r(341));j.lanes|=c,C=j.alternate,C!==null&&(C.lanes|=c),If(j,c,o),j=_.sibling}else j=_.child;if(j!==null)j.return=_;else for(j=_;j!==null;){if(j===o){j=null;break}if(_=j.sibling,_!==null){_.return=j.return,j=_;break}j=j.return}_=j}Bt(i,o,y.children,c),o=o.child}return o;case 9:return y=o.type,m=o.pendingProps.children,Yi(o,c),y=cr(y),m=m(y),o.flags|=1,Bt(i,o,m,c),o.child;case 14:return m=o.type,y=Or(m,o.pendingProps),y=Or(m.type,y),Jb(i,o,m,y,c);case 15:return ex(i,o,o.type,o.pendingProps,c);case 17:return m=o.type,y=o.pendingProps,y=o.elementType===m?y:Or(m,y),_l(i,o),o.tag=1,Gt(m)?(i=!0,il(o)):i=!1,Yi(o,c),Hb(o,m,y),Kf(o,m,y,c),Jf(null,o,m,!0,i,c);case 19:return lx(i,o,c);case 22:return tx(i,o,c)}throw Error(r(156,o.tag))};function Cx(i,o){return f0(i,o)}function H2(i,o,c,m){this.tag=i,this.key=c,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=o,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=m,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pr(i,o,c,m){return new H2(i,o,c,m)}function bd(i){return i=i.prototype,!(!i||!i.isReactComponent)}function G2(i){if(typeof i=="function")return bd(i)?1:0;if(i!=null){if(i=i.$$typeof,i===B)return 11;if(i===Y)return 14}return 2}function Mn(i,o){var c=i.alternate;return c===null?(c=pr(i.tag,o,i.key,i.mode),c.elementType=i.elementType,c.type=i.type,c.stateNode=i.stateNode,c.alternate=i,i.alternate=c):(c.pendingProps=o,c.type=i.type,c.flags=0,c.subtreeFlags=0,c.deletions=null),c.flags=i.flags&14680064,c.childLanes=i.childLanes,c.lanes=i.lanes,c.child=i.child,c.memoizedProps=i.memoizedProps,c.memoizedState=i.memoizedState,c.updateQueue=i.updateQueue,o=i.dependencies,c.dependencies=o===null?null:{lanes:o.lanes,firstContext:o.firstContext},c.sibling=i.sibling,c.index=i.index,c.ref=i.ref,c}function Il(i,o,c,m,y,_){var j=2;if(m=i,typeof i=="function")bd(i)&&(j=1);else if(typeof i=="string")j=5;else e:switch(i){case N:return ai(c.children,y,_,o);case M:j=8,y|=8;break;case R:return i=pr(12,c,o,y|2),i.elementType=R,i.lanes=_,i;case V:return i=pr(13,c,o,y),i.elementType=V,i.lanes=_,i;case U:return i=pr(19,c,o,y),i.elementType=U,i.lanes=_,i;case ee:return Ml(c,y,_,o);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Q:j=10;break e;case F:j=9;break e;case B:j=11;break e;case Y:j=14;break e;case J:j=16,m=null;break e}throw Error(r(130,i==null?i:typeof i,""))}return o=pr(j,c,o,y),o.elementType=i,o.type=m,o.lanes=_,o}function ai(i,o,c,m){return i=pr(7,i,m,o),i.lanes=c,i}function Ml(i,o,c,m){return i=pr(22,i,m,o),i.elementType=ee,i.lanes=c,i.stateNode={isHidden:!1},i}function xd(i,o,c){return i=pr(6,i,null,o),i.lanes=c,i}function wd(i,o,c){return o=pr(4,i.children!==null?i.children:[],i.key,o),o.lanes=c,o.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},o}function V2(i,o,c,m,y){this.tag=o,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Vc(0),this.expirationTimes=Vc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Vc(0),this.identifierPrefix=m,this.onRecoverableError=y,this.mutableSourceEagerHydrationData=null}function _d(i,o,c,m,y,_,j,C,D){return i=new V2(i,o,c,C,D),o===1?(o=1,_===!0&&(o|=8)):o=0,_=pr(3,null,null,o),i.current=_,_.stateNode=i,_.memoizedState={element:m,isDehydrated:c,cache:null,transitions:null,pendingSuspenseBoundaries:null},Rf(_),i}function Y2(i,o,c){var m=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:P,key:m==null?null:""+m,children:i,containerInfo:o,implementation:c}}function Ix(i){if(!i)return An;i=i._reactInternals;e:{if(Vn(i)!==i||i.tag!==1)throw Error(r(170));var o=i;do{switch(o.tag){case 3:o=o.stateNode.context;break e;case 1:if(Gt(o.type)){o=o.stateNode.__reactInternalMemoizedMergedChildContext;break e}}o=o.return}while(o!==null);throw Error(r(171))}if(i.tag===1){var c=i.type;if(Gt(c))return sb(i,c,o)}return o}function Mx(i,o,c,m,y,_,j,C,D){return i=_d(c,m,!0,i,y,_,j,C,D),i.context=Ix(null),c=i.current,m=qt(),y=Cn(c),_=Zr(m,y),_.callback=o??null,En(c,_,y),i.current.lanes=y,Ga(i,y,m),Kt(i,m),i}function Rl(i,o,c,m){var y=o.current,_=qt(),j=Cn(y);return c=Ix(c),o.context===null?o.context=c:o.pendingContext=c,o=Zr(_,j),o.payload={element:i},m=m===void 0?null:m,m!==null&&(o.callback=m),i=En(y,o,j),i!==null&&(Pr(i,y,j,_),dl(i,y,j)),j}function $l(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function Rx(i,o){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var c=i.retryLane;i.retryLane=c!==0&&c<o?c:o}}function Sd(i,o){Rx(i,o),(i=i.alternate)&&Rx(i,o)}function K2(){return null}var $x=typeof reportError=="function"?reportError:function(i){console.error(i)};function Od(i){this._internalRoot=i}Dl.prototype.render=Od.prototype.render=function(i){var o=this._internalRoot;if(o===null)throw Error(r(409));Rl(i,o,null,null)},Dl.prototype.unmount=Od.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var o=i.containerInfo;ri(function(){Rl(null,i,null,null)}),o[Vr]=null}};function Dl(i){this._internalRoot=i}Dl.prototype.unstable_scheduleHydration=function(i){if(i){var o=b0();i={blockedOn:null,target:i,priority:o};for(var c=0;c<xn.length&&o!==0&&o<xn[c].priority;c++);xn.splice(c,0,i),c===0&&_0(i)}};function Ad(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function Ll(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function Dx(){}function X2(i,o,c,m,y){if(y){if(typeof m=="function"){var _=m;m=function(){var Z=$l(j);_.call(Z)}}var j=Mx(o,m,i,0,null,!1,!1,"",Dx);return i._reactRootContainer=j,i[Vr]=j.current,oo(i.nodeType===8?i.parentNode:i),ri(),j}for(;y=i.lastChild;)i.removeChild(y);if(typeof m=="function"){var C=m;m=function(){var Z=$l(D);C.call(Z)}}var D=_d(i,0,!1,null,null,!1,!1,"",Dx);return i._reactRootContainer=D,i[Vr]=D.current,oo(i.nodeType===8?i.parentNode:i),ri(function(){Rl(o,D,c,m)}),D}function Bl(i,o,c,m,y){var _=c._reactRootContainer;if(_){var j=_;if(typeof y=="function"){var C=y;y=function(){var D=$l(j);C.call(D)}}Rl(o,j,i,y)}else j=X2(c,o,i,y,m);return $l(j)}g0=function(i){switch(i.tag){case 3:var o=i.stateNode;if(o.current.memoizedState.isDehydrated){var c=Ha(o.pendingLanes);c!==0&&(Yc(o,c|1),Kt(o,lt()),(Ce&6)===0&&(Ji=lt()+500,Tn()))}break;case 13:ri(function(){var m=Qr(i,1);if(m!==null){var y=qt();Pr(m,i,1,y)}}),Sd(i,1)}},Kc=function(i){if(i.tag===13){var o=Qr(i,134217728);if(o!==null){var c=qt();Pr(o,i,134217728,c)}Sd(i,134217728)}},y0=function(i){if(i.tag===13){var o=Cn(i),c=Qr(i,o);if(c!==null){var m=qt();Pr(c,i,o,m)}Sd(i,o)}},b0=function(){return ze},x0=function(i,o){var c=ze;try{return ze=i,o()}finally{ze=c}},zc=function(i,o,c){switch(o){case"input":if(ct(i,c),o=c.name,c.type==="radio"&&o!=null){for(c=i;c.parentNode;)c=c.parentNode;for(c=c.querySelectorAll("input[name="+JSON.stringify(""+o)+'][type="radio"]'),o=0;o<c.length;o++){var m=c[o];if(m!==i&&m.form===i.form){var y=rl(m);if(!y)throw Error(r(90));ne(m),ct(m,y)}}}break;case"textarea":mn(i,c);break;case"select":o=c.value,o!=null&&Et(i,!!c.multiple,o,!1)}},i0=vd,a0=ri;var Q2={usingClientEntryPoint:!1,Events:[uo,qi,rl,r0,n0,vd]},Oo={findFiberByHostInstance:Yn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Z2={bundleType:Oo.bundleType,version:Oo.version,rendererPackageName:Oo.rendererPackageName,rendererConfig:Oo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:k.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=u0(i),i===null?null:i.stateNode},findFiberByHostInstance:Oo.findFiberByHostInstance||K2,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ql.isDisabled&&ql.supportsFiber)try{Ds=ql.inject(Z2),Rr=ql}catch{}}return Xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Q2,Xt.createPortal=function(i,o){var c=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ad(o))throw Error(r(200));return Y2(i,o,null,c)},Xt.createRoot=function(i,o){if(!Ad(i))throw Error(r(299));var c=!1,m="",y=$x;return o!=null&&(o.unstable_strictMode===!0&&(c=!0),o.identifierPrefix!==void 0&&(m=o.identifierPrefix),o.onRecoverableError!==void 0&&(y=o.onRecoverableError)),o=_d(i,1,!1,null,null,c,!1,m,y),i[Vr]=o.current,oo(i.nodeType===8?i.parentNode:i),new Od(o)},Xt.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var o=i._reactInternals;if(o===void 0)throw typeof i.render=="function"?Error(r(188)):(i=Object.keys(i).join(","),Error(r(268,i)));return i=u0(o),i=i===null?null:i.stateNode,i},Xt.flushSync=function(i){return ri(i)},Xt.hydrate=function(i,o,c){if(!Ll(o))throw Error(r(200));return Bl(null,i,o,!0,c)},Xt.hydrateRoot=function(i,o,c){if(!Ad(i))throw Error(r(405));var m=c!=null&&c.hydratedSources||null,y=!1,_="",j=$x;if(c!=null&&(c.unstable_strictMode===!0&&(y=!0),c.identifierPrefix!==void 0&&(_=c.identifierPrefix),c.onRecoverableError!==void 0&&(j=c.onRecoverableError)),o=Mx(o,null,i,1,c??null,y,!1,_,j),i[Vr]=o.current,oo(i),m)for(i=0;i<m.length;i++)c=m[i],y=c._getVersion,y=y(c._source),o.mutableSourceEagerHydrationData==null?o.mutableSourceEagerHydrationData=[c,y]:o.mutableSourceEagerHydrationData.push(c,y);return new Dl(o)},Xt.render=function(i,o,c){if(!Ll(o))throw Error(r(200));return Bl(null,i,o,!1,c)},Xt.unmountComponentAtNode=function(i){if(!Ll(i))throw Error(r(40));return i._reactRootContainer?(ri(function(){Bl(null,null,i,!1,function(){i._reactRootContainer=null,i[Vr]=null})}),!0):!1},Xt.unstable_batchedUpdates=vd,Xt.unstable_renderSubtreeIntoContainer=function(i,o,c,m){if(!Ll(c))throw Error(r(200));if(i==null||i._reactInternals===void 0)throw Error(r(38));return Bl(i,o,c,!1,m)},Xt.version="18.3.1-next-f1338f8080-20240426",Xt}var Hx;function zT(){if(Hx)return Ed.exports;Hx=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(t){console.error(t)}}return e(),Ed.exports=sN(),Ed.exports}var Gx;function lN(){if(Gx)return zl;Gx=1;var e=zT();return zl.createRoot=e.createRoot,zl.hydrateRoot=e.hydrateRoot,zl}var uN=lN();const cN=He(uN);zT();/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Fo(){return Fo=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Fo.apply(this,arguments)}var Dn;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(Dn||(Dn={}));const Vx="popstate";function fN(e){e===void 0&&(e={});function t(n,a){let{pathname:s,search:l,hash:f}=n.location;return Iv("",{pathname:s,search:l,hash:f},a.state&&a.state.usr||null,a.state&&a.state.key||"default")}function r(n,a){return typeof a=="string"?a:FT(a)}return pN(t,r,null,e)}function bt(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Qg(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function dN(){return Math.random().toString(36).substr(2,8)}function Yx(e,t){return{usr:e.state,key:e.key,idx:t}}function Iv(e,t,r,n){return r===void 0&&(r=null),Fo({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?Ia(t):t,{state:r,key:t&&t.key||n||dN()})}function FT(e){let{pathname:t="/",search:r="",hash:n=""}=e;return r&&r!=="?"&&(t+=r.charAt(0)==="?"?r:"?"+r),n&&n!=="#"&&(t+=n.charAt(0)==="#"?n:"#"+n),t}function Ia(e){let t={};if(e){let r=e.indexOf("#");r>=0&&(t.hash=e.substr(r),e=e.substr(0,r));let n=e.indexOf("?");n>=0&&(t.search=e.substr(n),e=e.substr(0,n)),e&&(t.pathname=e)}return t}function pN(e,t,r,n){n===void 0&&(n={});let{window:a=document.defaultView,v5Compat:s=!1}=n,l=a.history,f=Dn.Pop,d=null,p=v();p==null&&(p=0,l.replaceState(Fo({},l.state,{idx:p}),""));function v(){return(l.state||{idx:null}).idx}function u(){f=Dn.Pop;let b=v(),O=b==null?null:b-p;p=b,d&&d({action:f,location:x.location,delta:O})}function h(b,O){f=Dn.Push;let A=Iv(x.location,b,O);p=v()+1;let E=Yx(A,p),k=x.createHref(A);try{l.pushState(E,"",k)}catch(T){if(T instanceof DOMException&&T.name==="DataCloneError")throw T;a.location.assign(k)}s&&d&&d({action:f,location:x.location,delta:1})}function g(b,O){f=Dn.Replace;let A=Iv(x.location,b,O);p=v();let E=Yx(A,p),k=x.createHref(A);l.replaceState(E,"",k),s&&d&&d({action:f,location:x.location,delta:0})}function w(b){let O=a.location.origin!=="null"?a.location.origin:a.location.href,A=typeof b=="string"?b:FT(b);return A=A.replace(/ $/,"%20"),bt(O,"No window.location.(origin|href) available to create URL for href: "+A),new URL(A,O)}let x={get action(){return f},get location(){return e(a,l)},listen(b){if(d)throw new Error("A history only accepts one active listener");return a.addEventListener(Vx,u),d=b,()=>{a.removeEventListener(Vx,u),d=null}},createHref(b){return t(a,b)},createURL:w,encodeLocation(b){let O=w(b);return{pathname:O.pathname,search:O.search,hash:O.hash}},push:h,replace:g,go(b){return l.go(b)}};return x}var Kx;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(Kx||(Kx={}));function hN(e,t,r){return r===void 0&&(r="/"),mN(e,t,r)}function mN(e,t,r,n){let a=typeof t=="string"?Ia(t):t,s=HT(a.pathname||"/",r);if(s==null)return null;let l=UT(e);vN(l);let f=null;for(let d=0;f==null&&d<l.length;++d){let p=EN(s);f=AN(l[d],p)}return f}function UT(e,t,r,n){t===void 0&&(t=[]),r===void 0&&(r=[]),n===void 0&&(n="");let a=(s,l,f)=>{let d={relativePath:f===void 0?s.path||"":f,caseSensitive:s.caseSensitive===!0,childrenIndex:l,route:s};d.relativePath.startsWith("/")&&(bt(d.relativePath.startsWith(n),'Absolute route path "'+d.relativePath+'" nested under path '+('"'+n+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),d.relativePath=d.relativePath.slice(n.length));let p=hi([n,d.relativePath]),v=r.concat(d);s.children&&s.children.length>0&&(bt(s.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+p+'".')),UT(s.children,t,v,p)),!(s.path==null&&!s.index)&&t.push({path:p,score:SN(p,s.index),routesMeta:v})};return e.forEach((s,l)=>{var f;if(s.path===""||!((f=s.path)!=null&&f.includes("?")))a(s,l);else for(let d of WT(s.path))a(s,l,d)}),t}function WT(e){let t=e.split("/");if(t.length===0)return[];let[r,...n]=t,a=r.endsWith("?"),s=r.replace(/\?$/,"");if(n.length===0)return a?[s,""]:[s];let l=WT(n.join("/")),f=[];return f.push(...l.map(d=>d===""?s:[s,d].join("/"))),a&&f.push(...l),f.map(d=>e.startsWith("/")&&d===""?"/":d)}function vN(e){e.sort((t,r)=>t.score!==r.score?r.score-t.score:ON(t.routesMeta.map(n=>n.childrenIndex),r.routesMeta.map(n=>n.childrenIndex)))}const gN=/^:[\w-]+$/,yN=3,bN=2,xN=1,wN=10,_N=-2,Xx=e=>e==="*";function SN(e,t){let r=e.split("/"),n=r.length;return r.some(Xx)&&(n+=_N),t&&(n+=bN),r.filter(a=>!Xx(a)).reduce((a,s)=>a+(gN.test(s)?yN:s===""?xN:wN),n)}function ON(e,t){return e.length===t.length&&e.slice(0,-1).every((n,a)=>n===t[a])?e[e.length-1]-t[t.length-1]:0}function AN(e,t,r){let{routesMeta:n}=e,a={},s="/",l=[];for(let f=0;f<n.length;++f){let d=n[f],p=f===n.length-1,v=s==="/"?t:t.slice(s.length)||"/",u=TN({path:d.relativePath,caseSensitive:d.caseSensitive,end:p},v),h=d.route;if(!u)return null;Object.assign(a,u.params),l.push({params:a,pathname:hi([s,u.pathname]),pathnameBase:RN(hi([s,u.pathnameBase])),route:h}),u.pathnameBase!=="/"&&(s=hi([s,u.pathnameBase]))}return l}function TN(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[r,n]=PN(e.path,e.caseSensitive,e.end),a=t.match(r);if(!a)return null;let s=a[0],l=s.replace(/(.)\/+$/,"$1"),f=a.slice(1);return{params:n.reduce((p,v,u)=>{let{paramName:h,isOptional:g}=v;if(h==="*"){let x=f[u]||"";l=s.slice(0,s.length-x.length).replace(/(.)\/+$/,"$1")}const w=f[u];return g&&!w?p[h]=void 0:p[h]=(w||"").replace(/%2F/g,"/"),p},{}),pathname:s,pathnameBase:l,pattern:e}}function PN(e,t,r){t===void 0&&(t=!1),r===void 0&&(r=!0),Qg(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let n=[],a="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(l,f,d)=>(n.push({paramName:f,isOptional:d!=null}),d?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(n.push({paramName:"*"}),a+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):r?a+="\\/*$":e!==""&&e!=="/"&&(a+="(?:(?=\\/|$))"),[new RegExp(a,t?void 0:"i"),n]}function EN(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Qg(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function HT(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let r=t.endsWith("/")?t.length-1:t.length,n=e.charAt(r);return n&&n!=="/"?null:e.slice(r)||"/"}const jN=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,kN=e=>jN.test(e);function NN(e,t){t===void 0&&(t="/");let{pathname:r,search:n="",hash:a=""}=typeof e=="string"?Ia(e):e,s;if(r)if(kN(r))s=r;else{if(r.includes("//")){let l=r;r=r.replace(/\/\/+/g,"/"),Qg(!1,"Pathnames cannot have embedded double slashes - normalizing "+(l+" -> "+r))}r.startsWith("/")?s=Qx(r.substring(1),"/"):s=Qx(r,t)}else s=t;return{pathname:s,search:$N(n),hash:DN(a)}}function Qx(e,t){let r=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(a=>{a===".."?r.length>1&&r.pop():a!=="."&&r.push(a)}),r.length>1?r.join("/"):"/"}function Nd(e,t,r,n){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(n)+"].  Please separate it out to the ")+("`to."+r+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function CN(e){return e.filter((t,r)=>r===0||t.route.path&&t.route.path.length>0)}function IN(e,t){let r=CN(e);return t?r.map((n,a)=>a===r.length-1?n.pathname:n.pathnameBase):r.map(n=>n.pathnameBase)}function MN(e,t,r,n){n===void 0&&(n=!1);let a;typeof e=="string"?a=Ia(e):(a=Fo({},e),bt(!a.pathname||!a.pathname.includes("?"),Nd("?","pathname","search",a)),bt(!a.pathname||!a.pathname.includes("#"),Nd("#","pathname","hash",a)),bt(!a.search||!a.search.includes("#"),Nd("#","search","hash",a)));let s=e===""||a.pathname==="",l=s?"/":a.pathname,f;if(l==null)f=r;else{let u=t.length-1;if(!n&&l.startsWith("..")){let h=l.split("/");for(;h[0]==="..";)h.shift(),u-=1;a.pathname=h.join("/")}f=u>=0?t[u]:"/"}let d=NN(a,f),p=l&&l!=="/"&&l.endsWith("/"),v=(s||l===".")&&r.endsWith("/");return!d.pathname.endsWith("/")&&(p||v)&&(d.pathname+="/"),d}const hi=e=>e.join("/").replace(/\/\/+/g,"/"),RN=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),$N=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,DN=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function LN(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const GT=["post","put","patch","delete"];new Set(GT);const BN=["get",...GT];new Set(BN);/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Uo(){return Uo=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Uo.apply(this,arguments)}const Zg=$.createContext(null),qN=$.createContext(null),Zu=$.createContext(null),Ju=$.createContext(null),Si=$.createContext({outlet:null,matches:[],isDataRoute:!1}),VT=$.createContext(null);function ec(){return $.useContext(Ju)!=null}function YT(){return ec()||bt(!1),$.useContext(Ju).location}function KT(e){$.useContext(Zu).static||$.useLayoutEffect(e)}function As(){let{isDataRoute:e}=$.useContext(Si);return e?eC():zN()}function zN(){ec()||bt(!1);let e=$.useContext(Zg),{basename:t,future:r,navigator:n}=$.useContext(Zu),{matches:a}=$.useContext(Si),{pathname:s}=YT(),l=JSON.stringify(IN(a,r.v7_relativeSplatPath)),f=$.useRef(!1);return KT(()=>{f.current=!0}),$.useCallback(function(p,v){if(v===void 0&&(v={}),!f.current)return;if(typeof p=="number"){n.go(p);return}let u=MN(p,JSON.parse(l),s,v.relative==="path");e==null&&t!=="/"&&(u.pathname=u.pathname==="/"?t:hi([t,u.pathname])),(v.replace?n.replace:n.push)(u,v.state,v)},[t,n,l,s,e])}function FN(){let{matches:e}=$.useContext(Si),t=e[e.length-1];return t?t.params:{}}function UN(e,t){return WN(e,t)}function WN(e,t,r,n){ec()||bt(!1);let{navigator:a}=$.useContext(Zu),{matches:s}=$.useContext(Si),l=s[s.length-1],f=l?l.params:{};l&&l.pathname;let d=l?l.pathnameBase:"/";l&&l.route;let p=YT(),v;if(t){var u;let b=typeof t=="string"?Ia(t):t;d==="/"||(u=b.pathname)!=null&&u.startsWith(d)||bt(!1),v=b}else v=p;let h=v.pathname||"/",g=h;if(d!=="/"){let b=d.replace(/^\//,"").split("/");g="/"+h.replace(/^\//,"").split("/").slice(b.length).join("/")}let w=hN(e,{pathname:g}),x=KN(w&&w.map(b=>Object.assign({},b,{params:Object.assign({},f,b.params),pathname:hi([d,a.encodeLocation?a.encodeLocation(b.pathname).pathname:b.pathname]),pathnameBase:b.pathnameBase==="/"?d:hi([d,a.encodeLocation?a.encodeLocation(b.pathnameBase).pathname:b.pathnameBase])})),s,r,n);return t&&x?$.createElement(Ju.Provider,{value:{location:Uo({pathname:"/",search:"",hash:"",state:null,key:"default"},v),navigationType:Dn.Pop}},x):x}function HN(){let e=JN(),t=LN(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),r=e instanceof Error?e.stack:null,a={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return $.createElement($.Fragment,null,$.createElement("h2",null,"Unexpected Application Error!"),$.createElement("h3",{style:{fontStyle:"italic"}},t),r?$.createElement("pre",{style:a},r):null,null)}const GN=$.createElement(HN,null);class VN extends $.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,r){return r.location!==t.location||r.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:r.error,location:r.location,revalidation:t.revalidation||r.revalidation}}componentDidCatch(t,r){console.error("React Router caught the following error during render",t,r)}render(){return this.state.error!==void 0?$.createElement(Si.Provider,{value:this.props.routeContext},$.createElement(VT.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function YN(e){let{routeContext:t,match:r,children:n}=e,a=$.useContext(Zg);return a&&a.static&&a.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=r.route.id),$.createElement(Si.Provider,{value:t},n)}function KN(e,t,r,n){var a;if(t===void 0&&(t=[]),r===void 0&&(r=null),n===void 0&&(n=null),e==null){var s;if(!r)return null;if(r.errors)e=r.matches;else if((s=n)!=null&&s.v7_partialHydration&&t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let l=e,f=(a=r)==null?void 0:a.errors;if(f!=null){let v=l.findIndex(u=>u.route.id&&(f==null?void 0:f[u.route.id])!==void 0);v>=0||bt(!1),l=l.slice(0,Math.min(l.length,v+1))}let d=!1,p=-1;if(r&&n&&n.v7_partialHydration)for(let v=0;v<l.length;v++){let u=l[v];if((u.route.HydrateFallback||u.route.hydrateFallbackElement)&&(p=v),u.route.id){let{loaderData:h,errors:g}=r,w=u.route.loader&&h[u.route.id]===void 0&&(!g||g[u.route.id]===void 0);if(u.route.lazy||w){d=!0,p>=0?l=l.slice(0,p+1):l=[l[0]];break}}}return l.reduceRight((v,u,h)=>{let g,w=!1,x=null,b=null;r&&(g=f&&u.route.id?f[u.route.id]:void 0,x=u.route.errorElement||GN,d&&(p<0&&h===0?(tC("route-fallback"),w=!0,b=null):p===h&&(w=!0,b=u.route.hydrateFallbackElement||null)));let O=t.concat(l.slice(0,h+1)),A=()=>{let E;return g?E=x:w?E=b:u.route.Component?E=$.createElement(u.route.Component,null):u.route.element?E=u.route.element:E=v,$.createElement(YN,{match:u,routeContext:{outlet:v,matches:O,isDataRoute:r!=null},children:E})};return r&&(u.route.ErrorBoundary||u.route.errorElement||h===0)?$.createElement(VN,{location:r.location,revalidation:r.revalidation,component:x,error:g,children:A(),routeContext:{outlet:null,matches:O,isDataRoute:!0}}):A()},null)}var XT=(function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e})(XT||{}),QT=(function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e})(QT||{});function XN(e){let t=$.useContext(Zg);return t||bt(!1),t}function QN(e){let t=$.useContext(qN);return t||bt(!1),t}function ZN(e){let t=$.useContext(Si);return t||bt(!1),t}function ZT(e){let t=ZN(),r=t.matches[t.matches.length-1];return r.route.id||bt(!1),r.route.id}function JN(){var e;let t=$.useContext(VT),r=QN(),n=ZT();return t!==void 0?t:(e=r.errors)==null?void 0:e[n]}function eC(){let{router:e}=XN(XT.UseNavigateStable),t=ZT(QT.UseNavigateStable),r=$.useRef(!1);return KT(()=>{r.current=!0}),$.useCallback(function(a,s){s===void 0&&(s={}),r.current&&(typeof a=="number"?e.navigate(a):e.navigate(a,Uo({fromRouteId:t},s)))},[e,t])}const Zx={};function tC(e,t,r){Zx[e]||(Zx[e]=!0)}function rC(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function kr(e){bt(!1)}function nC(e){let{basename:t="/",children:r=null,location:n,navigationType:a=Dn.Pop,navigator:s,static:l=!1,future:f}=e;ec()&&bt(!1);let d=t.replace(/^\/*/,"/"),p=$.useMemo(()=>({basename:d,navigator:s,static:l,future:Uo({v7_relativeSplatPath:!1},f)}),[d,f,s,l]);typeof n=="string"&&(n=Ia(n));let{pathname:v="/",search:u="",hash:h="",state:g=null,key:w="default"}=n,x=$.useMemo(()=>{let b=HT(v,d);return b==null?null:{location:{pathname:b,search:u,hash:h,state:g,key:w},navigationType:a}},[d,v,u,h,g,w,a]);return x==null?null:$.createElement(Zu.Provider,{value:p},$.createElement(Ju.Provider,{children:r,value:x}))}function Jg(e){let{children:t,location:r}=e;return UN(Mv(t),r)}new Promise(()=>{});function Mv(e,t){t===void 0&&(t=[]);let r=[];return $.Children.forEach(e,(n,a)=>{if(!$.isValidElement(n))return;let s=[...t,a];if(n.type===$.Fragment){r.push.apply(r,Mv(n.props.children,s));return}n.type!==kr&&bt(!1),!n.props.index||!n.props.children||bt(!1);let l={id:n.props.id||s.join("-"),caseSensitive:n.props.caseSensitive,element:n.props.element,Component:n.props.Component,index:n.props.index,path:n.props.path,loader:n.props.loader,action:n.props.action,errorElement:n.props.errorElement,ErrorBoundary:n.props.ErrorBoundary,hasErrorBoundary:n.props.ErrorBoundary!=null||n.props.errorElement!=null,shouldRevalidate:n.props.shouldRevalidate,handle:n.props.handle,lazy:n.props.lazy};n.props.children&&(l.children=Mv(n.props.children,s)),r.push(l)}),r}/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */const iC="6";try{window.__reactRouterVersion=iC}catch{}const aC="startTransition",Jx=iN[aC];function oC(e){let{basename:t,children:r,future:n,window:a}=e,s=$.useRef();s.current==null&&(s.current=fN({window:a,v5Compat:!0}));let l=s.current,[f,d]=$.useState({action:l.action,location:l.location}),{v7_startTransition:p}=n||{},v=$.useCallback(u=>{p&&Jx?Jx(()=>d(u)):d(u)},[d,p]);return $.useLayoutEffect(()=>l.listen(v),[l,v]),$.useEffect(()=>rC(n),[n]),$.createElement(nC,{basename:t,children:r,location:f.location,navigationType:f.action,navigator:l,future:n})}var e1;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(e1||(e1={}));var t1;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(t1||(t1={}));const JT={player:{id:null,name:"",chips:1e3,score:0},phase:"lobby",round1:{currentQuestion:0,totalQuestions:20,answers:[],timePerQuestion:10},round2:{roomCode:null,players:[],messages:[],votedFor:null,timeRemaining:600},round3:{players:[],currentTarget:null,currentQuestion:"",bets:{},round:0,totalRounds:6},isAdmin:!1},ot={SET_PLAYER:"SET_PLAYER",SET_PHASE:"SET_PHASE",UPDATE_CHIPS:"UPDATE_CHIPS",UPDATE_SCORE:"UPDATE_SCORE",SET_ROUND1_STATE:"SET_ROUND1_STATE",SET_ROUND2_STATE:"SET_ROUND2_STATE",SET_ROUND3_STATE:"SET_ROUND3_STATE",ADD_MESSAGE:"ADD_MESSAGE",PLACE_BET:"PLACE_BET",RESET_GAME:"RESET_GAME"};function sC(e,t){switch(t.type){case ot.SET_PLAYER:return{...e,player:{...e.player,...t.payload}};case ot.SET_PHASE:return{...e,phase:t.payload};case ot.UPDATE_CHIPS:return{...e,player:{...e.player,chips:e.player.chips+t.payload}};case ot.UPDATE_SCORE:return{...e,player:{...e.player,score:e.player.score+t.payload}};case ot.SET_ROUND1_STATE:return{...e,round1:{...e.round1,...t.payload}};case ot.SET_ROUND2_STATE:return{...e,round2:{...e.round2,...t.payload}};case ot.SET_ROUND3_STATE:return{...e,round3:{...e.round3,...t.payload}};case ot.ADD_MESSAGE:return{...e,round2:{...e.round2,messages:[...e.round2.messages,t.payload]}};case ot.PLACE_BET:return{...e,round3:{...e.round3,bets:{...e.round3.bets,[e.player.id]:t.payload}}};case ot.RESET_GAME:return{...JT,player:e.player};default:return e}}const eP=$.createContext(null);function lC({children:e}){const[t,r]=$.useReducer(sC,JT);$.useEffect(()=>{const a=localStorage.getItem("playerId"),s=localStorage.getItem("playerName");if(a)r({type:ot.SET_PLAYER,payload:{id:a,name:s||""}});else{const l=`player_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;localStorage.setItem("playerId",l),r({type:ot.SET_PLAYER,payload:{id:l}})}},[]);const n={setPlayer:a=>{a.name&&localStorage.setItem("playerName",a.name),r({type:ot.SET_PLAYER,payload:a})},setPhase:a=>r({type:ot.SET_PHASE,payload:a}),updateChips:a=>r({type:ot.UPDATE_CHIPS,payload:a}),updateScore:a=>r({type:ot.UPDATE_SCORE,payload:a}),setRound1State:a=>r({type:ot.SET_ROUND1_STATE,payload:a}),setRound2State:a=>r({type:ot.SET_ROUND2_STATE,payload:a}),setRound3State:a=>r({type:ot.SET_ROUND3_STATE,payload:a}),addMessage:a=>r({type:ot.ADD_MESSAGE,payload:a}),placeBet:a=>r({type:ot.PLACE_BET,payload:a}),resetGame:()=>r({type:ot.RESET_GAME})};return S.jsx(eP.Provider,{value:{state:t,...n},children:e})}function Oi(){const e=$.useContext(eP);if(!e)throw new Error("useGame must be used within a GameProvider");return e}var Cd={};/*!
 *  howler.js v2.2.4
 *  howlerjs.com
 *
 *  (c) 2013-2020, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */var r1;function uC(){return r1||(r1=1,(function(e){(function(){var t=function(){this.init()};t.prototype={init:function(){var u=this||r;return u._counter=1e3,u._html5AudioPool=[],u.html5PoolSize=10,u._codecs={},u._howls=[],u._muted=!1,u._volume=1,u._canPlayEvent="canplaythrough",u._navigator=typeof window<"u"&&window.navigator?window.navigator:null,u.masterGain=null,u.noAudio=!1,u.usingWebAudio=!0,u.autoSuspend=!0,u.ctx=null,u.autoUnlock=!0,u._setup(),u},volume:function(u){var h=this||r;if(u=parseFloat(u),h.ctx||v(),typeof u<"u"&&u>=0&&u<=1){if(h._volume=u,h._muted)return h;h.usingWebAudio&&h.masterGain.gain.setValueAtTime(u,r.ctx.currentTime);for(var g=0;g<h._howls.length;g++)if(!h._howls[g]._webAudio)for(var w=h._howls[g]._getSoundIds(),x=0;x<w.length;x++){var b=h._howls[g]._soundById(w[x]);b&&b._node&&(b._node.volume=b._volume*u)}return h}return h._volume},mute:function(u){var h=this||r;h.ctx||v(),h._muted=u,h.usingWebAudio&&h.masterGain.gain.setValueAtTime(u?0:h._volume,r.ctx.currentTime);for(var g=0;g<h._howls.length;g++)if(!h._howls[g]._webAudio)for(var w=h._howls[g]._getSoundIds(),x=0;x<w.length;x++){var b=h._howls[g]._soundById(w[x]);b&&b._node&&(b._node.muted=u?!0:b._muted)}return h},stop:function(){for(var u=this||r,h=0;h<u._howls.length;h++)u._howls[h].stop();return u},unload:function(){for(var u=this||r,h=u._howls.length-1;h>=0;h--)u._howls[h].unload();return u.usingWebAudio&&u.ctx&&typeof u.ctx.close<"u"&&(u.ctx.close(),u.ctx=null,v()),u},codecs:function(u){return(this||r)._codecs[u.replace(/^x-/,"")]},_setup:function(){var u=this||r;if(u.state=u.ctx&&u.ctx.state||"suspended",u._autoSuspend(),!u.usingWebAudio)if(typeof Audio<"u")try{var h=new Audio;typeof h.oncanplaythrough>"u"&&(u._canPlayEvent="canplay")}catch{u.noAudio=!0}else u.noAudio=!0;try{var h=new Audio;h.muted&&(u.noAudio=!0)}catch{}return u.noAudio||u._setupCodecs(),u},_setupCodecs:function(){var u=this||r,h=null;try{h=typeof Audio<"u"?new Audio:null}catch{return u}if(!h||typeof h.canPlayType!="function")return u;var g=h.canPlayType("audio/mpeg;").replace(/^no$/,""),w=u._navigator?u._navigator.userAgent:"",x=w.match(/OPR\/(\d+)/g),b=x&&parseInt(x[0].split("/")[1],10)<33,O=w.indexOf("Safari")!==-1&&w.indexOf("Chrome")===-1,A=w.match(/Version\/(.*?) /),E=O&&A&&parseInt(A[1],10)<15;return u._codecs={mp3:!!(!b&&(g||h.canPlayType("audio/mp3;").replace(/^no$/,""))),mpeg:!!g,opus:!!h.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/,""),ogg:!!h.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),oga:!!h.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),wav:!!(h.canPlayType('audio/wav; codecs="1"')||h.canPlayType("audio/wav")).replace(/^no$/,""),aac:!!h.canPlayType("audio/aac;").replace(/^no$/,""),caf:!!h.canPlayType("audio/x-caf;").replace(/^no$/,""),m4a:!!(h.canPlayType("audio/x-m4a;")||h.canPlayType("audio/m4a;")||h.canPlayType("audio/aac;")).replace(/^no$/,""),m4b:!!(h.canPlayType("audio/x-m4b;")||h.canPlayType("audio/m4b;")||h.canPlayType("audio/aac;")).replace(/^no$/,""),mp4:!!(h.canPlayType("audio/x-mp4;")||h.canPlayType("audio/mp4;")||h.canPlayType("audio/aac;")).replace(/^no$/,""),weba:!!(!E&&h.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),webm:!!(!E&&h.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),dolby:!!h.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/,""),flac:!!(h.canPlayType("audio/x-flac;")||h.canPlayType("audio/flac;")).replace(/^no$/,"")},u},_unlockAudio:function(){var u=this||r;if(!(u._audioUnlocked||!u.ctx)){u._audioUnlocked=!1,u.autoUnlock=!1,!u._mobileUnloaded&&u.ctx.sampleRate!==44100&&(u._mobileUnloaded=!0,u.unload()),u._scratchBuffer=u.ctx.createBuffer(1,1,22050);var h=function(g){for(;u._html5AudioPool.length<u.html5PoolSize;)try{var w=new Audio;w._unlocked=!0,u._releaseHtml5Audio(w)}catch{u.noAudio=!0;break}for(var x=0;x<u._howls.length;x++)if(!u._howls[x]._webAudio)for(var b=u._howls[x]._getSoundIds(),O=0;O<b.length;O++){var A=u._howls[x]._soundById(b[O]);A&&A._node&&!A._node._unlocked&&(A._node._unlocked=!0,A._node.load())}u._autoResume();var E=u.ctx.createBufferSource();E.buffer=u._scratchBuffer,E.connect(u.ctx.destination),typeof E.start>"u"?E.noteOn(0):E.start(0),typeof u.ctx.resume=="function"&&u.ctx.resume(),E.onended=function(){E.disconnect(0),u._audioUnlocked=!0,document.removeEventListener("touchstart",h,!0),document.removeEventListener("touchend",h,!0),document.removeEventListener("click",h,!0),document.removeEventListener("keydown",h,!0);for(var k=0;k<u._howls.length;k++)u._howls[k]._emit("unlock")}};return document.addEventListener("touchstart",h,!0),document.addEventListener("touchend",h,!0),document.addEventListener("click",h,!0),document.addEventListener("keydown",h,!0),u}},_obtainHtml5Audio:function(){var u=this||r;if(u._html5AudioPool.length)return u._html5AudioPool.pop();var h=new Audio().play();return h&&typeof Promise<"u"&&(h instanceof Promise||typeof h.then=="function")&&h.catch(function(){console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")}),new Audio},_releaseHtml5Audio:function(u){var h=this||r;return u._unlocked&&h._html5AudioPool.push(u),h},_autoSuspend:function(){var u=this;if(!(!u.autoSuspend||!u.ctx||typeof u.ctx.suspend>"u"||!r.usingWebAudio)){for(var h=0;h<u._howls.length;h++)if(u._howls[h]._webAudio){for(var g=0;g<u._howls[h]._sounds.length;g++)if(!u._howls[h]._sounds[g]._paused)return u}return u._suspendTimer&&clearTimeout(u._suspendTimer),u._suspendTimer=setTimeout(function(){if(u.autoSuspend){u._suspendTimer=null,u.state="suspending";var w=function(){u.state="suspended",u._resumeAfterSuspend&&(delete u._resumeAfterSuspend,u._autoResume())};u.ctx.suspend().then(w,w)}},3e4),u}},_autoResume:function(){var u=this;if(!(!u.ctx||typeof u.ctx.resume>"u"||!r.usingWebAudio))return u.state==="running"&&u.ctx.state!=="interrupted"&&u._suspendTimer?(clearTimeout(u._suspendTimer),u._suspendTimer=null):u.state==="suspended"||u.state==="running"&&u.ctx.state==="interrupted"?(u.ctx.resume().then(function(){u.state="running";for(var h=0;h<u._howls.length;h++)u._howls[h]._emit("resume")}),u._suspendTimer&&(clearTimeout(u._suspendTimer),u._suspendTimer=null)):u.state==="suspending"&&(u._resumeAfterSuspend=!0),u}};var r=new t,n=function(u){var h=this;if(!u.src||u.src.length===0){console.error("An array of source files must be passed with any new Howl.");return}h.init(u)};n.prototype={init:function(u){var h=this;return r.ctx||v(),h._autoplay=u.autoplay||!1,h._format=typeof u.format!="string"?u.format:[u.format],h._html5=u.html5||!1,h._muted=u.mute||!1,h._loop=u.loop||!1,h._pool=u.pool||5,h._preload=typeof u.preload=="boolean"||u.preload==="metadata"?u.preload:!0,h._rate=u.rate||1,h._sprite=u.sprite||{},h._src=typeof u.src!="string"?u.src:[u.src],h._volume=u.volume!==void 0?u.volume:1,h._xhr={method:u.xhr&&u.xhr.method?u.xhr.method:"GET",headers:u.xhr&&u.xhr.headers?u.xhr.headers:null,withCredentials:u.xhr&&u.xhr.withCredentials?u.xhr.withCredentials:!1},h._duration=0,h._state="unloaded",h._sounds=[],h._endTimers={},h._queue=[],h._playLock=!1,h._onend=u.onend?[{fn:u.onend}]:[],h._onfade=u.onfade?[{fn:u.onfade}]:[],h._onload=u.onload?[{fn:u.onload}]:[],h._onloaderror=u.onloaderror?[{fn:u.onloaderror}]:[],h._onplayerror=u.onplayerror?[{fn:u.onplayerror}]:[],h._onpause=u.onpause?[{fn:u.onpause}]:[],h._onplay=u.onplay?[{fn:u.onplay}]:[],h._onstop=u.onstop?[{fn:u.onstop}]:[],h._onmute=u.onmute?[{fn:u.onmute}]:[],h._onvolume=u.onvolume?[{fn:u.onvolume}]:[],h._onrate=u.onrate?[{fn:u.onrate}]:[],h._onseek=u.onseek?[{fn:u.onseek}]:[],h._onunlock=u.onunlock?[{fn:u.onunlock}]:[],h._onresume=[],h._webAudio=r.usingWebAudio&&!h._html5,typeof r.ctx<"u"&&r.ctx&&r.autoUnlock&&r._unlockAudio(),r._howls.push(h),h._autoplay&&h._queue.push({event:"play",action:function(){h.play()}}),h._preload&&h._preload!=="none"&&h.load(),h},load:function(){var u=this,h=null;if(r.noAudio){u._emit("loaderror",null,"No audio support.");return}typeof u._src=="string"&&(u._src=[u._src]);for(var g=0;g<u._src.length;g++){var w,x;if(u._format&&u._format[g])w=u._format[g];else{if(x=u._src[g],typeof x!="string"){u._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");continue}w=/^data:audio\/([^;,]+);/i.exec(x),w||(w=/\.([^.]+)$/.exec(x.split("?",1)[0])),w&&(w=w[1].toLowerCase())}if(w||console.warn('No file extension was found. Consider using the "format" property or specify an extension.'),w&&r.codecs(w)){h=u._src[g];break}}if(!h){u._emit("loaderror",null,"No codec support for selected audio sources.");return}return u._src=h,u._state="loading",window.location.protocol==="https:"&&h.slice(0,5)==="http:"&&(u._html5=!0,u._webAudio=!1),new a(u),u._webAudio&&l(u),u},play:function(u,h){var g=this,w=null;if(typeof u=="number")w=u,u=null;else{if(typeof u=="string"&&g._state==="loaded"&&!g._sprite[u])return null;if(typeof u>"u"&&(u="__default",!g._playLock)){for(var x=0,b=0;b<g._sounds.length;b++)g._sounds[b]._paused&&!g._sounds[b]._ended&&(x++,w=g._sounds[b]._id);x===1?u=null:w=null}}var O=w?g._soundById(w):g._inactiveSound();if(!O)return null;if(w&&!u&&(u=O._sprite||"__default"),g._state!=="loaded"){O._sprite=u,O._ended=!1;var A=O._id;return g._queue.push({event:"play",action:function(){g.play(A)}}),A}if(w&&!O._paused)return h||g._loadQueue("play"),O._id;g._webAudio&&r._autoResume();var E=Math.max(0,O._seek>0?O._seek:g._sprite[u][0]/1e3),k=Math.max(0,(g._sprite[u][0]+g._sprite[u][1])/1e3-E),T=k*1e3/Math.abs(O._rate),P=g._sprite[u][0]/1e3,N=(g._sprite[u][0]+g._sprite[u][1])/1e3;O._sprite=u,O._ended=!1;var M=function(){O._paused=!1,O._seek=E,O._start=P,O._stop=N,O._loop=!!(O._loop||g._sprite[u][2])};if(E>=N){g._ended(O);return}var R=O._node;if(g._webAudio){var Q=function(){g._playLock=!1,M(),g._refreshBuffer(O);var U=O._muted||g._muted?0:O._volume;R.gain.setValueAtTime(U,r.ctx.currentTime),O._playStart=r.ctx.currentTime,typeof R.bufferSource.start>"u"?O._loop?R.bufferSource.noteGrainOn(0,E,86400):R.bufferSource.noteGrainOn(0,E,k):O._loop?R.bufferSource.start(0,E,86400):R.bufferSource.start(0,E,k),T!==1/0&&(g._endTimers[O._id]=setTimeout(g._ended.bind(g,O),T)),h||setTimeout(function(){g._emit("play",O._id),g._loadQueue()},0)};r.state==="running"&&r.ctx.state!=="interrupted"?Q():(g._playLock=!0,g.once("resume",Q),g._clearTimer(O._id))}else{var F=function(){R.currentTime=E,R.muted=O._muted||g._muted||r._muted||R.muted,R.volume=O._volume*r.volume(),R.playbackRate=O._rate;try{var U=R.play();if(U&&typeof Promise<"u"&&(U instanceof Promise||typeof U.then=="function")?(g._playLock=!0,M(),U.then(function(){g._playLock=!1,R._unlocked=!0,h?g._loadQueue():g._emit("play",O._id)}).catch(function(){g._playLock=!1,g._emit("playerror",O._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."),O._ended=!0,O._paused=!0})):h||(g._playLock=!1,M(),g._emit("play",O._id)),R.playbackRate=O._rate,R.paused){g._emit("playerror",O._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");return}u!=="__default"||O._loop?g._endTimers[O._id]=setTimeout(g._ended.bind(g,O),T):(g._endTimers[O._id]=function(){g._ended(O),R.removeEventListener("ended",g._endTimers[O._id],!1)},R.addEventListener("ended",g._endTimers[O._id],!1))}catch(Y){g._emit("playerror",O._id,Y)}};R.src==="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"&&(R.src=g._src,R.load());var B=window&&window.ejecta||!R.readyState&&r._navigator.isCocoonJS;if(R.readyState>=3||B)F();else{g._playLock=!0,g._state="loading";var V=function(){g._state="loaded",F(),R.removeEventListener(r._canPlayEvent,V,!1)};R.addEventListener(r._canPlayEvent,V,!1),g._clearTimer(O._id)}}return O._id},pause:function(u){var h=this;if(h._state!=="loaded"||h._playLock)return h._queue.push({event:"pause",action:function(){h.pause(u)}}),h;for(var g=h._getSoundIds(u),w=0;w<g.length;w++){h._clearTimer(g[w]);var x=h._soundById(g[w]);if(x&&!x._paused&&(x._seek=h.seek(g[w]),x._rateSeek=0,x._paused=!0,h._stopFade(g[w]),x._node))if(h._webAudio){if(!x._node.bufferSource)continue;typeof x._node.bufferSource.stop>"u"?x._node.bufferSource.noteOff(0):x._node.bufferSource.stop(0),h._cleanBuffer(x._node)}else(!isNaN(x._node.duration)||x._node.duration===1/0)&&x._node.pause();arguments[1]||h._emit("pause",x?x._id:null)}return h},stop:function(u,h){var g=this;if(g._state!=="loaded"||g._playLock)return g._queue.push({event:"stop",action:function(){g.stop(u)}}),g;for(var w=g._getSoundIds(u),x=0;x<w.length;x++){g._clearTimer(w[x]);var b=g._soundById(w[x]);b&&(b._seek=b._start||0,b._rateSeek=0,b._paused=!0,b._ended=!0,g._stopFade(w[x]),b._node&&(g._webAudio?b._node.bufferSource&&(typeof b._node.bufferSource.stop>"u"?b._node.bufferSource.noteOff(0):b._node.bufferSource.stop(0),g._cleanBuffer(b._node)):(!isNaN(b._node.duration)||b._node.duration===1/0)&&(b._node.currentTime=b._start||0,b._node.pause(),b._node.duration===1/0&&g._clearSound(b._node))),h||g._emit("stop",b._id))}return g},mute:function(u,h){var g=this;if(g._state!=="loaded"||g._playLock)return g._queue.push({event:"mute",action:function(){g.mute(u,h)}}),g;if(typeof h>"u")if(typeof u=="boolean")g._muted=u;else return g._muted;for(var w=g._getSoundIds(h),x=0;x<w.length;x++){var b=g._soundById(w[x]);b&&(b._muted=u,b._interval&&g._stopFade(b._id),g._webAudio&&b._node?b._node.gain.setValueAtTime(u?0:b._volume,r.ctx.currentTime):b._node&&(b._node.muted=r._muted?!0:u),g._emit("mute",b._id))}return g},volume:function(){var u=this,h=arguments,g,w;if(h.length===0)return u._volume;if(h.length===1||h.length===2&&typeof h[1]>"u"){var x=u._getSoundIds(),b=x.indexOf(h[0]);b>=0?w=parseInt(h[0],10):g=parseFloat(h[0])}else h.length>=2&&(g=parseFloat(h[0]),w=parseInt(h[1],10));var O;if(typeof g<"u"&&g>=0&&g<=1){if(u._state!=="loaded"||u._playLock)return u._queue.push({event:"volume",action:function(){u.volume.apply(u,h)}}),u;typeof w>"u"&&(u._volume=g),w=u._getSoundIds(w);for(var A=0;A<w.length;A++)O=u._soundById(w[A]),O&&(O._volume=g,h[2]||u._stopFade(w[A]),u._webAudio&&O._node&&!O._muted?O._node.gain.setValueAtTime(g,r.ctx.currentTime):O._node&&!O._muted&&(O._node.volume=g*r.volume()),u._emit("volume",O._id))}else return O=w?u._soundById(w):u._sounds[0],O?O._volume:0;return u},fade:function(u,h,g,w){var x=this;if(x._state!=="loaded"||x._playLock)return x._queue.push({event:"fade",action:function(){x.fade(u,h,g,w)}}),x;u=Math.min(Math.max(0,parseFloat(u)),1),h=Math.min(Math.max(0,parseFloat(h)),1),g=parseFloat(g),x.volume(u,w);for(var b=x._getSoundIds(w),O=0;O<b.length;O++){var A=x._soundById(b[O]);if(A){if(w||x._stopFade(b[O]),x._webAudio&&!A._muted){var E=r.ctx.currentTime,k=E+g/1e3;A._volume=u,A._node.gain.setValueAtTime(u,E),A._node.gain.linearRampToValueAtTime(h,k)}x._startFadeInterval(A,u,h,g,b[O],typeof w>"u")}}return x},_startFadeInterval:function(u,h,g,w,x,b){var O=this,A=h,E=g-h,k=Math.abs(E/.01),T=Math.max(4,k>0?w/k:w),P=Date.now();u._fadeTo=g,u._interval=setInterval(function(){var N=(Date.now()-P)/w;P=Date.now(),A+=E*N,A=Math.round(A*100)/100,E<0?A=Math.max(g,A):A=Math.min(g,A),O._webAudio?u._volume=A:O.volume(A,u._id,!0),b&&(O._volume=A),(g<h&&A<=g||g>h&&A>=g)&&(clearInterval(u._interval),u._interval=null,u._fadeTo=null,O.volume(g,u._id),O._emit("fade",u._id))},T)},_stopFade:function(u){var h=this,g=h._soundById(u);return g&&g._interval&&(h._webAudio&&g._node.gain.cancelScheduledValues(r.ctx.currentTime),clearInterval(g._interval),g._interval=null,h.volume(g._fadeTo,u),g._fadeTo=null,h._emit("fade",u)),h},loop:function(){var u=this,h=arguments,g,w,x;if(h.length===0)return u._loop;if(h.length===1)if(typeof h[0]=="boolean")g=h[0],u._loop=g;else return x=u._soundById(parseInt(h[0],10)),x?x._loop:!1;else h.length===2&&(g=h[0],w=parseInt(h[1],10));for(var b=u._getSoundIds(w),O=0;O<b.length;O++)x=u._soundById(b[O]),x&&(x._loop=g,u._webAudio&&x._node&&x._node.bufferSource&&(x._node.bufferSource.loop=g,g&&(x._node.bufferSource.loopStart=x._start||0,x._node.bufferSource.loopEnd=x._stop,u.playing(b[O])&&(u.pause(b[O],!0),u.play(b[O],!0)))));return u},rate:function(){var u=this,h=arguments,g,w;if(h.length===0)w=u._sounds[0]._id;else if(h.length===1){var x=u._getSoundIds(),b=x.indexOf(h[0]);b>=0?w=parseInt(h[0],10):g=parseFloat(h[0])}else h.length===2&&(g=parseFloat(h[0]),w=parseInt(h[1],10));var O;if(typeof g=="number"){if(u._state!=="loaded"||u._playLock)return u._queue.push({event:"rate",action:function(){u.rate.apply(u,h)}}),u;typeof w>"u"&&(u._rate=g),w=u._getSoundIds(w);for(var A=0;A<w.length;A++)if(O=u._soundById(w[A]),O){u.playing(w[A])&&(O._rateSeek=u.seek(w[A]),O._playStart=u._webAudio?r.ctx.currentTime:O._playStart),O._rate=g,u._webAudio&&O._node&&O._node.bufferSource?O._node.bufferSource.playbackRate.setValueAtTime(g,r.ctx.currentTime):O._node&&(O._node.playbackRate=g);var E=u.seek(w[A]),k=(u._sprite[O._sprite][0]+u._sprite[O._sprite][1])/1e3-E,T=k*1e3/Math.abs(O._rate);(u._endTimers[w[A]]||!O._paused)&&(u._clearTimer(w[A]),u._endTimers[w[A]]=setTimeout(u._ended.bind(u,O),T)),u._emit("rate",O._id)}}else return O=u._soundById(w),O?O._rate:u._rate;return u},seek:function(){var u=this,h=arguments,g,w;if(h.length===0)u._sounds.length&&(w=u._sounds[0]._id);else if(h.length===1){var x=u._getSoundIds(),b=x.indexOf(h[0]);b>=0?w=parseInt(h[0],10):u._sounds.length&&(w=u._sounds[0]._id,g=parseFloat(h[0]))}else h.length===2&&(g=parseFloat(h[0]),w=parseInt(h[1],10));if(typeof w>"u")return 0;if(typeof g=="number"&&(u._state!=="loaded"||u._playLock))return u._queue.push({event:"seek",action:function(){u.seek.apply(u,h)}}),u;var O=u._soundById(w);if(O)if(typeof g=="number"&&g>=0){var A=u.playing(w);A&&u.pause(w,!0),O._seek=g,O._ended=!1,u._clearTimer(w),!u._webAudio&&O._node&&!isNaN(O._node.duration)&&(O._node.currentTime=g);var E=function(){A&&u.play(w,!0),u._emit("seek",w)};if(A&&!u._webAudio){var k=function(){u._playLock?setTimeout(k,0):E()};setTimeout(k,0)}else E()}else if(u._webAudio){var T=u.playing(w)?r.ctx.currentTime-O._playStart:0,P=O._rateSeek?O._rateSeek-O._seek:0;return O._seek+(P+T*Math.abs(O._rate))}else return O._node.currentTime;return u},playing:function(u){var h=this;if(typeof u=="number"){var g=h._soundById(u);return g?!g._paused:!1}for(var w=0;w<h._sounds.length;w++)if(!h._sounds[w]._paused)return!0;return!1},duration:function(u){var h=this,g=h._duration,w=h._soundById(u);return w&&(g=h._sprite[w._sprite][1]/1e3),g},state:function(){return this._state},unload:function(){for(var u=this,h=u._sounds,g=0;g<h.length;g++)h[g]._paused||u.stop(h[g]._id),u._webAudio||(u._clearSound(h[g]._node),h[g]._node.removeEventListener("error",h[g]._errorFn,!1),h[g]._node.removeEventListener(r._canPlayEvent,h[g]._loadFn,!1),h[g]._node.removeEventListener("ended",h[g]._endFn,!1),r._releaseHtml5Audio(h[g]._node)),delete h[g]._node,u._clearTimer(h[g]._id);var w=r._howls.indexOf(u);w>=0&&r._howls.splice(w,1);var x=!0;for(g=0;g<r._howls.length;g++)if(r._howls[g]._src===u._src||u._src.indexOf(r._howls[g]._src)>=0){x=!1;break}return s&&x&&delete s[u._src],r.noAudio=!1,u._state="unloaded",u._sounds=[],u=null,null},on:function(u,h,g,w){var x=this,b=x["_on"+u];return typeof h=="function"&&b.push(w?{id:g,fn:h,once:w}:{id:g,fn:h}),x},off:function(u,h,g){var w=this,x=w["_on"+u],b=0;if(typeof h=="number"&&(g=h,h=null),h||g)for(b=0;b<x.length;b++){var O=g===x[b].id;if(h===x[b].fn&&O||!h&&O){x.splice(b,1);break}}else if(u)w["_on"+u]=[];else{var A=Object.keys(w);for(b=0;b<A.length;b++)A[b].indexOf("_on")===0&&Array.isArray(w[A[b]])&&(w[A[b]]=[])}return w},once:function(u,h,g){var w=this;return w.on(u,h,g,1),w},_emit:function(u,h,g){for(var w=this,x=w["_on"+u],b=x.length-1;b>=0;b--)(!x[b].id||x[b].id===h||u==="load")&&(setTimeout((function(O){O.call(this,h,g)}).bind(w,x[b].fn),0),x[b].once&&w.off(u,x[b].fn,x[b].id));return w._loadQueue(u),w},_loadQueue:function(u){var h=this;if(h._queue.length>0){var g=h._queue[0];g.event===u&&(h._queue.shift(),h._loadQueue()),u||g.action()}return h},_ended:function(u){var h=this,g=u._sprite;if(!h._webAudio&&u._node&&!u._node.paused&&!u._node.ended&&u._node.currentTime<u._stop)return setTimeout(h._ended.bind(h,u),100),h;var w=!!(u._loop||h._sprite[g][2]);if(h._emit("end",u._id),!h._webAudio&&w&&h.stop(u._id,!0).play(u._id),h._webAudio&&w){h._emit("play",u._id),u._seek=u._start||0,u._rateSeek=0,u._playStart=r.ctx.currentTime;var x=(u._stop-u._start)*1e3/Math.abs(u._rate);h._endTimers[u._id]=setTimeout(h._ended.bind(h,u),x)}return h._webAudio&&!w&&(u._paused=!0,u._ended=!0,u._seek=u._start||0,u._rateSeek=0,h._clearTimer(u._id),h._cleanBuffer(u._node),r._autoSuspend()),!h._webAudio&&!w&&h.stop(u._id,!0),h},_clearTimer:function(u){var h=this;if(h._endTimers[u]){if(typeof h._endTimers[u]!="function")clearTimeout(h._endTimers[u]);else{var g=h._soundById(u);g&&g._node&&g._node.removeEventListener("ended",h._endTimers[u],!1)}delete h._endTimers[u]}return h},_soundById:function(u){for(var h=this,g=0;g<h._sounds.length;g++)if(u===h._sounds[g]._id)return h._sounds[g];return null},_inactiveSound:function(){var u=this;u._drain();for(var h=0;h<u._sounds.length;h++)if(u._sounds[h]._ended)return u._sounds[h].reset();return new a(u)},_drain:function(){var u=this,h=u._pool,g=0,w=0;if(!(u._sounds.length<h)){for(w=0;w<u._sounds.length;w++)u._sounds[w]._ended&&g++;for(w=u._sounds.length-1;w>=0;w--){if(g<=h)return;u._sounds[w]._ended&&(u._webAudio&&u._sounds[w]._node&&u._sounds[w]._node.disconnect(0),u._sounds.splice(w,1),g--)}}},_getSoundIds:function(u){var h=this;if(typeof u>"u"){for(var g=[],w=0;w<h._sounds.length;w++)g.push(h._sounds[w]._id);return g}else return[u]},_refreshBuffer:function(u){var h=this;return u._node.bufferSource=r.ctx.createBufferSource(),u._node.bufferSource.buffer=s[h._src],u._panner?u._node.bufferSource.connect(u._panner):u._node.bufferSource.connect(u._node),u._node.bufferSource.loop=u._loop,u._loop&&(u._node.bufferSource.loopStart=u._start||0,u._node.bufferSource.loopEnd=u._stop||0),u._node.bufferSource.playbackRate.setValueAtTime(u._rate,r.ctx.currentTime),h},_cleanBuffer:function(u){var h=this,g=r._navigator&&r._navigator.vendor.indexOf("Apple")>=0;if(!u.bufferSource)return h;if(r._scratchBuffer&&u.bufferSource&&(u.bufferSource.onended=null,u.bufferSource.disconnect(0),g))try{u.bufferSource.buffer=r._scratchBuffer}catch{}return u.bufferSource=null,h},_clearSound:function(u){var h=/MSIE |Trident\//.test(r._navigator&&r._navigator.userAgent);h||(u.src="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")}};var a=function(u){this._parent=u,this.init()};a.prototype={init:function(){var u=this,h=u._parent;return u._muted=h._muted,u._loop=h._loop,u._volume=h._volume,u._rate=h._rate,u._seek=0,u._paused=!0,u._ended=!0,u._sprite="__default",u._id=++r._counter,h._sounds.push(u),u.create(),u},create:function(){var u=this,h=u._parent,g=r._muted||u._muted||u._parent._muted?0:u._volume;return h._webAudio?(u._node=typeof r.ctx.createGain>"u"?r.ctx.createGainNode():r.ctx.createGain(),u._node.gain.setValueAtTime(g,r.ctx.currentTime),u._node.paused=!0,u._node.connect(r.masterGain)):r.noAudio||(u._node=r._obtainHtml5Audio(),u._errorFn=u._errorListener.bind(u),u._node.addEventListener("error",u._errorFn,!1),u._loadFn=u._loadListener.bind(u),u._node.addEventListener(r._canPlayEvent,u._loadFn,!1),u._endFn=u._endListener.bind(u),u._node.addEventListener("ended",u._endFn,!1),u._node.src=h._src,u._node.preload=h._preload===!0?"auto":h._preload,u._node.volume=g*r.volume(),u._node.load()),u},reset:function(){var u=this,h=u._parent;return u._muted=h._muted,u._loop=h._loop,u._volume=h._volume,u._rate=h._rate,u._seek=0,u._rateSeek=0,u._paused=!0,u._ended=!0,u._sprite="__default",u._id=++r._counter,u},_errorListener:function(){var u=this;u._parent._emit("loaderror",u._id,u._node.error?u._node.error.code:0),u._node.removeEventListener("error",u._errorFn,!1)},_loadListener:function(){var u=this,h=u._parent;h._duration=Math.ceil(u._node.duration*10)/10,Object.keys(h._sprite).length===0&&(h._sprite={__default:[0,h._duration*1e3]}),h._state!=="loaded"&&(h._state="loaded",h._emit("load"),h._loadQueue()),u._node.removeEventListener(r._canPlayEvent,u._loadFn,!1)},_endListener:function(){var u=this,h=u._parent;h._duration===1/0&&(h._duration=Math.ceil(u._node.duration*10)/10,h._sprite.__default[1]===1/0&&(h._sprite.__default[1]=h._duration*1e3),h._ended(u)),u._node.removeEventListener("ended",u._endFn,!1)}};var s={},l=function(u){var h=u._src;if(s[h]){u._duration=s[h].duration,p(u);return}if(/^data:[^;]+;base64,/.test(h)){for(var g=atob(h.split(",")[1]),w=new Uint8Array(g.length),x=0;x<g.length;++x)w[x]=g.charCodeAt(x);d(w.buffer,u)}else{var b=new XMLHttpRequest;b.open(u._xhr.method,h,!0),b.withCredentials=u._xhr.withCredentials,b.responseType="arraybuffer",u._xhr.headers&&Object.keys(u._xhr.headers).forEach(function(O){b.setRequestHeader(O,u._xhr.headers[O])}),b.onload=function(){var O=(b.status+"")[0];if(O!=="0"&&O!=="2"&&O!=="3"){u._emit("loaderror",null,"Failed loading audio file with status: "+b.status+".");return}d(b.response,u)},b.onerror=function(){u._webAudio&&(u._html5=!0,u._webAudio=!1,u._sounds=[],delete s[h],u.load())},f(b)}},f=function(u){try{u.send()}catch{u.onerror()}},d=function(u,h){var g=function(){h._emit("loaderror",null,"Decoding audio data failed.")},w=function(x){x&&h._sounds.length>0?(s[h._src]=x,p(h,x)):g()};typeof Promise<"u"&&r.ctx.decodeAudioData.length===1?r.ctx.decodeAudioData(u).then(w).catch(g):r.ctx.decodeAudioData(u,w,g)},p=function(u,h){h&&!u._duration&&(u._duration=h.duration),Object.keys(u._sprite).length===0&&(u._sprite={__default:[0,u._duration*1e3]}),u._state!=="loaded"&&(u._state="loaded",u._emit("load"),u._loadQueue())},v=function(){if(r.usingWebAudio){try{typeof AudioContext<"u"?r.ctx=new AudioContext:typeof webkitAudioContext<"u"?r.ctx=new webkitAudioContext:r.usingWebAudio=!1}catch{r.usingWebAudio=!1}r.ctx||(r.usingWebAudio=!1);var u=/iP(hone|od|ad)/.test(r._navigator&&r._navigator.platform),h=r._navigator&&r._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),g=h?parseInt(h[1],10):null;if(u&&g&&g<9){var w=/safari/.test(r._navigator&&r._navigator.userAgent.toLowerCase());r._navigator&&!w&&(r.usingWebAudio=!1)}r.usingWebAudio&&(r.masterGain=typeof r.ctx.createGain>"u"?r.ctx.createGainNode():r.ctx.createGain(),r.masterGain.gain.setValueAtTime(r._muted?0:r._volume,r.ctx.currentTime),r.masterGain.connect(r.ctx.destination)),r._setup()}};e.Howler=r,e.Howl=n,typeof nn<"u"?(nn.HowlerGlobal=t,nn.Howler=r,nn.Howl=n,nn.Sound=a):typeof window<"u"&&(window.HowlerGlobal=t,window.Howler=r,window.Howl=n,window.Sound=a)})();/*!
 *  Spatial Plugin - Adds support for stereo and 3D audio where Web Audio is supported.
 *  
 *  howler.js v2.2.4
 *  howlerjs.com
 *
 *  (c) 2013-2020, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */(function(){HowlerGlobal.prototype._pos=[0,0,0],HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0],HowlerGlobal.prototype.stereo=function(r){var n=this;if(!n.ctx||!n.ctx.listener)return n;for(var a=n._howls.length-1;a>=0;a--)n._howls[a].stereo(r);return n},HowlerGlobal.prototype.pos=function(r,n,a){var s=this;if(!s.ctx||!s.ctx.listener)return s;if(n=typeof n!="number"?s._pos[1]:n,a=typeof a!="number"?s._pos[2]:a,typeof r=="number")s._pos=[r,n,a],typeof s.ctx.listener.positionX<"u"?(s.ctx.listener.positionX.setTargetAtTime(s._pos[0],Howler.ctx.currentTime,.1),s.ctx.listener.positionY.setTargetAtTime(s._pos[1],Howler.ctx.currentTime,.1),s.ctx.listener.positionZ.setTargetAtTime(s._pos[2],Howler.ctx.currentTime,.1)):s.ctx.listener.setPosition(s._pos[0],s._pos[1],s._pos[2]);else return s._pos;return s},HowlerGlobal.prototype.orientation=function(r,n,a,s,l,f){var d=this;if(!d.ctx||!d.ctx.listener)return d;var p=d._orientation;if(n=typeof n!="number"?p[1]:n,a=typeof a!="number"?p[2]:a,s=typeof s!="number"?p[3]:s,l=typeof l!="number"?p[4]:l,f=typeof f!="number"?p[5]:f,typeof r=="number")d._orientation=[r,n,a,s,l,f],typeof d.ctx.listener.forwardX<"u"?(d.ctx.listener.forwardX.setTargetAtTime(r,Howler.ctx.currentTime,.1),d.ctx.listener.forwardY.setTargetAtTime(n,Howler.ctx.currentTime,.1),d.ctx.listener.forwardZ.setTargetAtTime(a,Howler.ctx.currentTime,.1),d.ctx.listener.upX.setTargetAtTime(s,Howler.ctx.currentTime,.1),d.ctx.listener.upY.setTargetAtTime(l,Howler.ctx.currentTime,.1),d.ctx.listener.upZ.setTargetAtTime(f,Howler.ctx.currentTime,.1)):d.ctx.listener.setOrientation(r,n,a,s,l,f);else return p;return d},Howl.prototype.init=(function(r){return function(n){var a=this;return a._orientation=n.orientation||[1,0,0],a._stereo=n.stereo||null,a._pos=n.pos||null,a._pannerAttr={coneInnerAngle:typeof n.coneInnerAngle<"u"?n.coneInnerAngle:360,coneOuterAngle:typeof n.coneOuterAngle<"u"?n.coneOuterAngle:360,coneOuterGain:typeof n.coneOuterGain<"u"?n.coneOuterGain:0,distanceModel:typeof n.distanceModel<"u"?n.distanceModel:"inverse",maxDistance:typeof n.maxDistance<"u"?n.maxDistance:1e4,panningModel:typeof n.panningModel<"u"?n.panningModel:"HRTF",refDistance:typeof n.refDistance<"u"?n.refDistance:1,rolloffFactor:typeof n.rolloffFactor<"u"?n.rolloffFactor:1},a._onstereo=n.onstereo?[{fn:n.onstereo}]:[],a._onpos=n.onpos?[{fn:n.onpos}]:[],a._onorientation=n.onorientation?[{fn:n.onorientation}]:[],r.call(this,n)}})(Howl.prototype.init),Howl.prototype.stereo=function(r,n){var a=this;if(!a._webAudio)return a;if(a._state!=="loaded")return a._queue.push({event:"stereo",action:function(){a.stereo(r,n)}}),a;var s=typeof Howler.ctx.createStereoPanner>"u"?"spatial":"stereo";if(typeof n>"u")if(typeof r=="number")a._stereo=r,a._pos=[r,0,0];else return a._stereo;for(var l=a._getSoundIds(n),f=0;f<l.length;f++){var d=a._soundById(l[f]);if(d)if(typeof r=="number")d._stereo=r,d._pos=[r,0,0],d._node&&(d._pannerAttr.panningModel="equalpower",(!d._panner||!d._panner.pan)&&t(d,s),s==="spatial"?typeof d._panner.positionX<"u"?(d._panner.positionX.setValueAtTime(r,Howler.ctx.currentTime),d._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),d._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):d._panner.setPosition(r,0,0):d._panner.pan.setValueAtTime(r,Howler.ctx.currentTime)),a._emit("stereo",d._id);else return d._stereo}return a},Howl.prototype.pos=function(r,n,a,s){var l=this;if(!l._webAudio)return l;if(l._state!=="loaded")return l._queue.push({event:"pos",action:function(){l.pos(r,n,a,s)}}),l;if(n=typeof n!="number"?0:n,a=typeof a!="number"?-.5:a,typeof s>"u")if(typeof r=="number")l._pos=[r,n,a];else return l._pos;for(var f=l._getSoundIds(s),d=0;d<f.length;d++){var p=l._soundById(f[d]);if(p)if(typeof r=="number")p._pos=[r,n,a],p._node&&((!p._panner||p._panner.pan)&&t(p,"spatial"),typeof p._panner.positionX<"u"?(p._panner.positionX.setValueAtTime(r,Howler.ctx.currentTime),p._panner.positionY.setValueAtTime(n,Howler.ctx.currentTime),p._panner.positionZ.setValueAtTime(a,Howler.ctx.currentTime)):p._panner.setPosition(r,n,a)),l._emit("pos",p._id);else return p._pos}return l},Howl.prototype.orientation=function(r,n,a,s){var l=this;if(!l._webAudio)return l;if(l._state!=="loaded")return l._queue.push({event:"orientation",action:function(){l.orientation(r,n,a,s)}}),l;if(n=typeof n!="number"?l._orientation[1]:n,a=typeof a!="number"?l._orientation[2]:a,typeof s>"u")if(typeof r=="number")l._orientation=[r,n,a];else return l._orientation;for(var f=l._getSoundIds(s),d=0;d<f.length;d++){var p=l._soundById(f[d]);if(p)if(typeof r=="number")p._orientation=[r,n,a],p._node&&(p._panner||(p._pos||(p._pos=l._pos||[0,0,-.5]),t(p,"spatial")),typeof p._panner.orientationX<"u"?(p._panner.orientationX.setValueAtTime(r,Howler.ctx.currentTime),p._panner.orientationY.setValueAtTime(n,Howler.ctx.currentTime),p._panner.orientationZ.setValueAtTime(a,Howler.ctx.currentTime)):p._panner.setOrientation(r,n,a)),l._emit("orientation",p._id);else return p._orientation}return l},Howl.prototype.pannerAttr=function(){var r=this,n=arguments,a,s,l;if(!r._webAudio)return r;if(n.length===0)return r._pannerAttr;if(n.length===1)if(typeof n[0]=="object")a=n[0],typeof s>"u"&&(a.pannerAttr||(a.pannerAttr={coneInnerAngle:a.coneInnerAngle,coneOuterAngle:a.coneOuterAngle,coneOuterGain:a.coneOuterGain,distanceModel:a.distanceModel,maxDistance:a.maxDistance,refDistance:a.refDistance,rolloffFactor:a.rolloffFactor,panningModel:a.panningModel}),r._pannerAttr={coneInnerAngle:typeof a.pannerAttr.coneInnerAngle<"u"?a.pannerAttr.coneInnerAngle:r._coneInnerAngle,coneOuterAngle:typeof a.pannerAttr.coneOuterAngle<"u"?a.pannerAttr.coneOuterAngle:r._coneOuterAngle,coneOuterGain:typeof a.pannerAttr.coneOuterGain<"u"?a.pannerAttr.coneOuterGain:r._coneOuterGain,distanceModel:typeof a.pannerAttr.distanceModel<"u"?a.pannerAttr.distanceModel:r._distanceModel,maxDistance:typeof a.pannerAttr.maxDistance<"u"?a.pannerAttr.maxDistance:r._maxDistance,refDistance:typeof a.pannerAttr.refDistance<"u"?a.pannerAttr.refDistance:r._refDistance,rolloffFactor:typeof a.pannerAttr.rolloffFactor<"u"?a.pannerAttr.rolloffFactor:r._rolloffFactor,panningModel:typeof a.pannerAttr.panningModel<"u"?a.pannerAttr.panningModel:r._panningModel});else return l=r._soundById(parseInt(n[0],10)),l?l._pannerAttr:r._pannerAttr;else n.length===2&&(a=n[0],s=parseInt(n[1],10));for(var f=r._getSoundIds(s),d=0;d<f.length;d++)if(l=r._soundById(f[d]),l){var p=l._pannerAttr;p={coneInnerAngle:typeof a.coneInnerAngle<"u"?a.coneInnerAngle:p.coneInnerAngle,coneOuterAngle:typeof a.coneOuterAngle<"u"?a.coneOuterAngle:p.coneOuterAngle,coneOuterGain:typeof a.coneOuterGain<"u"?a.coneOuterGain:p.coneOuterGain,distanceModel:typeof a.distanceModel<"u"?a.distanceModel:p.distanceModel,maxDistance:typeof a.maxDistance<"u"?a.maxDistance:p.maxDistance,refDistance:typeof a.refDistance<"u"?a.refDistance:p.refDistance,rolloffFactor:typeof a.rolloffFactor<"u"?a.rolloffFactor:p.rolloffFactor,panningModel:typeof a.panningModel<"u"?a.panningModel:p.panningModel};var v=l._panner;v||(l._pos||(l._pos=r._pos||[0,0,-.5]),t(l,"spatial"),v=l._panner),v.coneInnerAngle=p.coneInnerAngle,v.coneOuterAngle=p.coneOuterAngle,v.coneOuterGain=p.coneOuterGain,v.distanceModel=p.distanceModel,v.maxDistance=p.maxDistance,v.refDistance=p.refDistance,v.rolloffFactor=p.rolloffFactor,v.panningModel=p.panningModel}return r},Sound.prototype.init=(function(r){return function(){var n=this,a=n._parent;n._orientation=a._orientation,n._stereo=a._stereo,n._pos=a._pos,n._pannerAttr=a._pannerAttr,r.call(this),n._stereo?a.stereo(n._stereo):n._pos&&a.pos(n._pos[0],n._pos[1],n._pos[2],n._id)}})(Sound.prototype.init),Sound.prototype.reset=(function(r){return function(){var n=this,a=n._parent;return n._orientation=a._orientation,n._stereo=a._stereo,n._pos=a._pos,n._pannerAttr=a._pannerAttr,n._stereo?a.stereo(n._stereo):n._pos?a.pos(n._pos[0],n._pos[1],n._pos[2],n._id):n._panner&&(n._panner.disconnect(0),n._panner=void 0,a._refreshBuffer(n)),r.call(this)}})(Sound.prototype.reset);var t=function(r,n){n=n||"spatial",n==="spatial"?(r._panner=Howler.ctx.createPanner(),r._panner.coneInnerAngle=r._pannerAttr.coneInnerAngle,r._panner.coneOuterAngle=r._pannerAttr.coneOuterAngle,r._panner.coneOuterGain=r._pannerAttr.coneOuterGain,r._panner.distanceModel=r._pannerAttr.distanceModel,r._panner.maxDistance=r._pannerAttr.maxDistance,r._panner.refDistance=r._pannerAttr.refDistance,r._panner.rolloffFactor=r._pannerAttr.rolloffFactor,r._panner.panningModel=r._pannerAttr.panningModel,typeof r._panner.positionX<"u"?(r._panner.positionX.setValueAtTime(r._pos[0],Howler.ctx.currentTime),r._panner.positionY.setValueAtTime(r._pos[1],Howler.ctx.currentTime),r._panner.positionZ.setValueAtTime(r._pos[2],Howler.ctx.currentTime)):r._panner.setPosition(r._pos[0],r._pos[1],r._pos[2]),typeof r._panner.orientationX<"u"?(r._panner.orientationX.setValueAtTime(r._orientation[0],Howler.ctx.currentTime),r._panner.orientationY.setValueAtTime(r._orientation[1],Howler.ctx.currentTime),r._panner.orientationZ.setValueAtTime(r._orientation[2],Howler.ctx.currentTime)):r._panner.setOrientation(r._orientation[0],r._orientation[1],r._orientation[2])):(r._panner=Howler.ctx.createStereoPanner(),r._panner.pan.setValueAtTime(r._stereo,Howler.ctx.currentTime)),r._panner.connect(r._node),r._paused||r._parent.pause(r._id,!0).play(r._id,!0)}})()})(Cd)),Cd}uC();const Ye={_muted:!1,toggleMute(){return this._muted=!this._muted,Howler.mute(this._muted),this._muted},isMuted(){return this._muted},play(e){if(!this._muted)switch(e){case"chipBet":this._playTone(800,.1,"sine");break;case"chipWin":this._playChord([523,659,784],.3);break;case"chipLose":this._playTone(200,.3,"sawtooth");break;case"cardFlip":this._playTone(1200,.05,"square");break;case"correct":this._playChord([523,659],.15);break;case"wrong":this._playTone(150,.2,"sawtooth");break;case"tick":this._playTone(1e3,.02,"sine");break;case"alarm":this._playAlarm();break;case"suspense":this._playSuspense();break;default:console.warn(`Unknown sound: ${e}`)}},_playTone(e,t,r="sine"){try{const n=new(window.AudioContext||window.webkitAudioContext),a=n.createOscillator(),s=n.createGain();a.type=r,a.frequency.value=e,s.gain.value=.3,a.connect(s),s.connect(n.destination),a.start(),s.gain.exponentialRampToValueAtTime(.01,n.currentTime+t),a.stop(n.currentTime+t)}catch{}},_playChord(e,t){e.forEach((r,n)=>{setTimeout(()=>this._playTone(r,t,"sine"),n*50)})},_playAlarm(){const e=new(window.AudioContext||window.webkitAudioContext),t=e.createOscillator(),r=e.createGain();t.type="square",t.frequency.value=440,r.gain.value=.2,t.connect(r),r.connect(e.destination),t.start();let n=!0;const a=setInterval(()=>{t.frequency.value=n?440:880,n=!n},200);setTimeout(()=>{clearInterval(a),t.stop()},1e3)},_playSuspense(){const e=new(window.AudioContext||window.webkitAudioContext),t=e.createOscillator(),r=e.createGain();t.type="sine",t.frequency.value=100,r.gain.value=.1,t.connect(r),r.connect(e.destination),t.start(),t.frequency.exponentialRampToValueAtTime(400,e.currentTime+2),r.gain.exponentialRampToValueAtTime(.01,e.currentTime+2),t.stop(e.currentTime+2)}};function cC(){const e=Array.from({length:30},(t,r)=>({id:r,char:["◆","◇","✦","✧","★","☆"][r%6],x:Math.random()*100,delay:Math.random()*8,duration:12+Math.random()*8,size:10+Math.random()*14}));return S.jsx("div",{className:"particle-field",children:e.map(t=>S.jsx("span",{className:"particle",style:{left:`${t.x}%`,animationDelay:`${t.delay}s`,animationDuration:`${t.duration}s`,fontSize:`${t.size}px`,opacity:.15+Math.random()*.1},children:t.char},t.id))})}function fC(){return S.jsxs("div",{className:"title-container",children:[S.jsxs("h1",{className:"main-title",children:[S.jsx("span",{className:"title-protocol",children:"PROTOCOL"}),S.jsx("span",{className:"title-separator",children:":"}),S.jsx("span",{className:"title-identity",children:"IDENTITY"})]}),S.jsx("div",{className:"title-glow"})]})}function dC({text:e,delay:t=800}){const[r,n]=$.useState(""),[a,s]=$.useState(!0);return $.useEffect(()=>{const l=setTimeout(()=>{let f=0;const d=setInterval(()=>{f<e.length?(n(e.slice(0,f+1)),f++):(clearInterval(d),setTimeout(()=>s(!1),2e3))},50);return()=>clearInterval(d)},t);return()=>clearTimeout(l)},[e,t]),S.jsxs("p",{className:"tagline",children:[r,S.jsx("span",{className:`cursor ${a?"visible":""}`,children:"|"})]})}function pC(){const e=As(),{state:t,setPlayer:r}=Oi(),[n,a]=$.useState(t.player.name||""),[s,l]=$.useState(!1),[f,d]=$.useState(!Ye.isMuted()),p=$.useRef(null);$.useEffect(()=>{const h=setTimeout(()=>{var g;return(g=p.current)==null?void 0:g.focus()},1200);return()=>clearTimeout(h)},[]);const v=h=>{h.preventDefault(),!(!n.trim()||s)&&(l(!0),r({name:n.trim()}),Ye.play("chipBet"),setTimeout(()=>{e("/round1")},1e3))},u=()=>{const h=Ye.toggleMute();d(!h)};return S.jsxs("div",{className:"home-page",children:[S.jsx(cC,{}),S.jsxs("div",{className:"ambient-layer",children:[S.jsx("div",{className:"orb orb-gold"}),S.jsx("div",{className:"orb orb-cyan"}),S.jsx("div",{className:"orb orb-magenta"})]}),S.jsx("button",{className:"sound-btn",onClick:u,"aria-label":"Toggle sound",children:f?"🔊":"🔇"}),S.jsxs("div",{className:"home-content",children:[S.jsxs("header",{className:"header",children:[S.jsx("div",{className:"brand-badge",children:S.jsx("span",{className:"badge-text",children:"ACM PRESENTS"})}),S.jsx(fC,{}),S.jsx(dC,{text:"Can you beat the machine? Or will it beat you?"})]}),S.jsxs("div",{className:"join-card glass-card",children:[S.jsx("div",{className:"card-accent"}),S.jsxs("form",{onSubmit:v,className:"join-form",children:[S.jsxs("div",{className:"form-header",children:[S.jsx("span",{className:"form-icon",children:"🎰"}),S.jsx("h2",{children:"Enter the Arena"})]}),S.jsxs("div",{className:"input-group",children:[S.jsx("label",{htmlFor:"name",children:"Your Codename"}),S.jsx("input",{ref:p,id:"name",type:"text",value:n,onChange:h=>a(h.target.value),placeholder:"Enter your name...",maxLength:20,autoComplete:"off",disabled:s})]}),S.jsx("button",{type:"submit",className:`btn btn-primary btn-lg join-btn ${s?"loading":""}`,disabled:!n.trim()||s,children:s?S.jsxs(S.Fragment,{children:[S.jsx("span",{className:"spinner spinner-sm"}),S.jsx("span",{children:"Entering..."})]}):S.jsxs(S.Fragment,{children:[S.jsx("span",{children:"Join Game"}),S.jsx("span",{className:"btn-arrow",children:"→"})]})})]})]}),S.jsxs("div",{className:"rounds-grid stagger-children",children:[S.jsxs("div",{className:"round-card",children:[S.jsx("div",{className:"round-number",children:"01"}),S.jsxs("div",{className:"round-info",children:[S.jsx("h3",{children:"Uncanny Gauntlet"}),S.jsx("p",{children:"20 rapid-fire AI detection challenges"})]}),S.jsx("span",{className:"round-icon",children:"🎯"})]}),S.jsxs("div",{className:"round-card",children:[S.jsx("div",{className:"round-number",children:"02"}),S.jsxs("div",{className:"round-info",children:[S.jsx("h3",{children:"Dead Internet"}),S.jsx("p",{children:"Find the saboteur in your squad"})]}),S.jsx("span",{className:"round-icon",children:"🕵️"})]}),S.jsxs("div",{className:"round-card",children:[S.jsx("div",{className:"round-number",children:"03"}),S.jsxs("div",{className:"round-info",children:[S.jsx("h3",{children:"Turing Poker"}),S.jsx("p",{children:"Bet it all on human intuition"})]}),S.jsx("span",{className:"round-icon",children:"🃏"})]})]}),S.jsxs("footer",{className:"footer",children:[S.jsxs("p",{children:["Powered by ",S.jsx("span",{className:"highlight",children:"GPT-4o"})," • Real AI. Real Stakes."]}),S.jsxs("div",{className:"footer-links",children:[S.jsx("a",{href:"/admin",children:"Admin"}),S.jsx("span",{className:"divider",children:"•"}),S.jsx("a",{href:"/spectator",children:"Spectator"})]})]})]}),S.jsx("style",{children:`
        .home-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }

        /* Particles */
        .particle-field {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }

        .particle {
          position: absolute;
          bottom: -5%;
          color: var(--gold);
          animation: particleRise linear infinite;
        }

        @keyframes particleRise {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% { opacity: 0.2; }
          90% { opacity: 0.2; }
          100% {
            transform: translateY(-110vh) rotate(180deg);
            opacity: 0;
          }
        }

        /* Ambient orbs */
        .ambient-layer {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
        }

        .orb-gold {
          width: 50vw;
          height: 50vw;
          max-width: 600px;
          max-height: 600px;
          background: radial-gradient(circle, rgba(240, 200, 80, 0.12) 0%, transparent 70%);
          top: -15%;
          left: 50%;
          transform: translateX(-50%);
          animation: orbPulse 8s ease-in-out infinite;
        }

        .orb-cyan {
          width: 30vw;
          height: 30vw;
          max-width: 400px;
          max-height: 400px;
          background: radial-gradient(circle, rgba(61, 232, 255, 0.08) 0%, transparent 70%);
          bottom: 10%;
          right: -5%;
          animation: orbPulse 10s ease-in-out infinite reverse;
        }

        .orb-magenta {
          width: 25vw;
          height: 25vw;
          max-width: 350px;
          max-height: 350px;
          background: radial-gradient(circle, rgba(233, 48, 255, 0.06) 0%, transparent 70%);
          bottom: 20%;
          left: -5%;
          animation: orbPulse 12s ease-in-out infinite;
        }

        @keyframes orbPulse {
          0%, 100% { opacity: 0.8; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }

        /* Sound button */
        .sound-btn {
          position: fixed;
          top: 1.5rem;
          right: 1.5rem;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          background: var(--bg-card);
          border: 1px solid var(--border-medium);
          border-radius: 50%;
          cursor: pointer;
          transition: all var(--transition-smooth);
          z-index: 100;
        }

        .sound-btn:hover {
          border-color: var(--gold);
          transform: scale(1.1);
          box-shadow: 0 0 30px var(--gold-glow);
        }

        /* Content */
        .home-content {
          width: 100%;
          max-width: 720px;
          position: relative;
          z-index: 10;
        }

        /* Header */
        .header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .brand-badge {
          display: inline-block;
          padding: 0.5rem 1.5rem;
          background: linear-gradient(135deg, rgba(240, 200, 80, 0.15), rgba(240, 200, 80, 0.05));
          border: 1px solid var(--gold);
          border-radius: var(--radius-full);
          margin-bottom: 1.75rem;
          animation: fadeInUp 0.6s var(--ease-out) forwards;
        }

        .badge-text {
          font-family: var(--font-display);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.25em;
          color: var(--gold);
        }

        .title-container {
          position: relative;
          margin-bottom: 1.25rem;
          animation: fadeInUp 0.6s var(--ease-out) 0.1s forwards;
          opacity: 0;
        }

        .main-title {
          font-size: clamp(2.75rem, 10vw, 5.5rem);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -0.02em;
        }

        .title-protocol {
          display: block;
          color: var(--text-primary);
        }

        .title-separator {
          color: var(--accent-cyan);
          margin: 0 0.1em;
        }

        .title-identity {
          display: block;
          background: linear-gradient(135deg, 
            var(--gold-bright) 0%, 
            var(--gold) 50%, 
            var(--accent-cyan) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 40px var(--gold-glow));
        }

        .tagline {
          font-size: 1.125rem;
          color: var(--text-secondary);
          min-height: 1.5em;
          animation: fadeInUp 0.6s var(--ease-out) 0.3s forwards;
          opacity: 0;
        }

        .cursor {
          color: var(--gold);
          opacity: 0;
          transition: opacity 0.1s;
          margin-left: 2px;
        }

        .cursor.visible {
          animation: cursorBlink 0.8s ease-in-out infinite;
        }

        @keyframes cursorBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        /* Join Card */
        .join-card {
          padding: 2.5rem;
          margin-bottom: 2.5rem;
          position: relative;
          animation: fadeInUp 0.6s var(--ease-out) 0.4s forwards;
          opacity: 0;
        }

        .card-accent {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 40%;
          height: 3px;
          background: linear-gradient(90deg, transparent, var(--gold), transparent);
          border-radius: 0 0 4px 4px;
        }

        .join-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-header {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
        }

        .form-icon {
          font-size: 1.75rem;
        }

        .form-header h2 {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--gold);
          letter-spacing: 0.05em;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .input-group label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .join-btn {
          margin-top: 0.5rem;
        }

        .join-btn .btn-arrow {
          font-size: 1.25rem;
          transition: transform var(--transition-fast);
        }

        .join-btn:hover .btn-arrow {
          transform: translateX(4px);
        }

        .join-btn.loading {
          background: linear-gradient(135deg, var(--accent-green), #28cc70);
        }

        /* Rounds Grid */
        .rounds-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-bottom: 2.5rem;
        }

        .round-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 1.5rem 1rem;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          transition: all var(--transition-smooth);
          cursor: default;
          position: relative;
          overflow: hidden;
        }

        .round-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--gold), transparent);
          opacity: 0;
          transition: opacity var(--transition-smooth);
        }

        .round-card:hover {
          border-color: var(--border-medium);
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
        }

        .round-card:hover::before {
          opacity: 1;
        }

        .round-number {
          font-family: var(--font-display);
          font-size: 2.5rem;
          font-weight: 900;
          color: var(--gold);
          line-height: 1;
          margin-bottom: 0.75rem;
          text-shadow: 0 0 30px var(--gold-glow);
        }

        .round-info h3 {
          font-size: 0.8rem;
          font-weight: 700;
          margin-bottom: 0.375rem;
          letter-spacing: 0.03em;
        }

        .round-info p {
          font-size: 0.7rem;
          color: var(--text-muted);
          line-height: 1.4;
          margin: 0;
        }

        .round-icon {
          position: absolute;
          bottom: 8px;
          right: 8px;
          font-size: 1.25rem;
          opacity: 0.25;
          transition: opacity var(--transition-smooth);
        }

        .round-card:hover .round-icon {
          opacity: 0.5;
        }

        /* Footer */
        .footer {
          text-align: center;
          animation: fadeInUp 0.6s var(--ease-out) 0.7s forwards;
          opacity: 0;
        }

        .footer p {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 0.75rem;
        }

        .footer .highlight {
          color: var(--accent-cyan);
          font-weight: 600;
        }

        .footer-links {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          font-size: 0.75rem;
        }

        .footer-links a {
          color: var(--text-dim);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .footer-links a:hover {
          color: var(--gold);
        }

        .divider {
          color: var(--text-dim);
        }

        /* Responsive */
        @media (max-width: 700px) {
          .rounds-grid {
            grid-template-columns: 1fr;
          }

          .round-card {
            flex-direction: row;
            text-align: left;
            gap: 1rem;
            padding: 1.25rem;
          }

          .round-number {
            font-size: 2rem;
            margin-bottom: 0;
            min-width: 3rem;
          }

          .round-info {
            flex: 1;
          }

          .round-icon {
            position: static;
            font-size: 1.5rem;
            opacity: 0.4;
          }

          .join-card {
            padding: 1.75rem;
          }

          .main-title {
            font-size: clamp(2.25rem, 12vw, 3.5rem);
          }
        }
      `})]})}const oi=[{type:"text",question:"Which text was written by a HUMAN?",optionA:"Bro, are we going to the canteen? I'm starving.",optionB:"I am desirous of consuming nutrition at the cafeteria.",correct:"A",category:"CHAT"},{type:"text",question:"Which breakup text is REAL?",optionA:"I think we need to talk. This isn't working anymore.",optionB:"ngl this isn't it anymore. we should end things",correct:"B",category:"DRAMA"},{type:"text",question:"Which exam excuse is AI-written?",optionA:"sir my laptop died and i lost everything please extend",optionB:"Due to unforeseen technical difficulties, I respectfully request an extension.",correct:"B",category:"EMAIL"},{type:"text",question:"Which tweet is from a real student?",optionA:"the WiFi in this building is actually criminal",optionB:"The inconsistency of wireless connectivity is truly problematic.",correct:"A",category:"TWEET"},{type:"text",question:"Which is the AI food review?",optionA:"The biryani was mid tbh, rice was dry",optionB:"The rice preparation exhibited suboptimal moisture levels.",correct:"B",category:"REVIEW"},{type:"text",question:"Which Tinder bio is AI-generated?",optionA:"just here to see what happens lol",optionB:"Seeking meaningful connections and shared experiences.",correct:"B",category:"DATING"},{type:"text",question:"Which complaint is from a real person?",optionA:"this prof literally speed runs the slides",optionB:"The instructor demonstrates the material at an expedited pace.",correct:"A",category:"RANT"},{type:"text",question:"Which is the AI-written excuse?",optionA:"I overslept because my alarm didn't go off",optionB:"My circadian rhythm optimization system malfunctioned.",correct:"B",category:"EXCUSE"},{type:"text",question:"Which group chat message is AI?",optionA:"anyone got notes for today?",optionB:"Would anyone be willing to share their lecture documentation?",correct:"B",category:"CHAT"},{type:"text",question:"Which movie review is human?",optionA:"mid movie, the ending was so predictable lmao",optionB:"The narrative conclusion demonstrated expected plot trajectories.",correct:"A",category:"REVIEW"},{type:"text",question:"Which Instagram caption is AI?",optionA:"vibes",optionB:"Embracing the ephemeral beauty of this moment.",correct:"B",category:"SOCIAL"},{type:"text",question:"Which complaint email is real?",optionA:"the AC in room 204 has been broken for 3 weeks!!!",optionB:"I wish to formally document the ongoing HVAC malfunction.",correct:"A",category:"EMAIL"},{type:"text",question:"Which is the AI-generated apology?",optionA:"my bad bro, totally forgot",optionB:"I sincerely apologize for my oversight in this matter.",correct:"B",category:"CHAT"},{type:"text",question:"Which LinkedIn post is AI?",optionA:"just finished my internship, learned so much!",optionB:"I am humbled to announce the culmination of my professional development journey.",correct:"B",category:"LINKEDIN"},{type:"text",question:"Which hostel complaint is real?",optionA:"the mess food is actually inedible today",optionB:"The culinary offerings have failed to meet acceptable standards.",correct:"A",category:"RANT"},{type:"text",question:"Which is the AI study group message?",optionA:"can someone explain Q3? im lost",optionB:"Would someone kindly elucidate the third question?",correct:"B",category:"CHAT"},{type:"text",question:"Which meme caption is human?",optionA:"me @ 3am questioning my life choices",optionB:"Experiencing existential contemplation during nocturnal hours.",correct:"A",category:"MEME"},{type:"text",question:"Which party invite is AI?",optionA:"party at my place tonight, byob",optionB:"You are cordially invited to a social gathering at my residence.",correct:"B",category:"INVITE"},{type:"text",question:"Which rejection text is real?",optionA:"sorry im just not looking for anything rn",optionB:"I must respectfully decline due to my current emotional unavailability.",correct:"A",category:"DRAMA"},{type:"text",question:"Which is the AI assignment extension request?",optionA:"please sir one more day, personal issues",optionB:"I humbly request additional time due to unforeseen personal circumstances.",correct:"B",category:"EMAIL"}];function n1({value:e}){const[t,r]=$.useState(0),n=$.useRef(e);return $.useEffect(()=>{const a=n.current,s=e,l=400,f=Date.now(),d=()=>{const p=Date.now()-f,v=Math.min(p/l,1),u=Math.round(a+(s-a)*(1-Math.pow(1-v,3)));r(u),v<1?requestAnimationFrame(d):n.current=s};requestAnimationFrame(d)},[e]),S.jsx("span",{children:t})}function hC(){const e=As(),{state:t,updateScore:r,setPlayer:n}=Oi(),[a,s]=$.useState(0),[l,f]=$.useState(0),[d,p]=$.useState(0),[v,u]=$.useState(0),[h,g]=$.useState(8),[w,x]=$.useState(null),[b,O]=$.useState(!1),[A,E]=$.useState(!1),[k,T]=$.useState(0),[P,N]=$.useState(!1),[M,R]=$.useState(0);$.useEffect(()=>{if(A||b)return;const U=setInterval(()=>{g(Y=>Y<=1?(Q(null),8):(Y<=3&&Ye.play("tick"),Y-1))},1e3);return()=>clearInterval(U)},[a,b,A]);const Q=U=>{if(b)return;x(U),O(!0);const Y=oi[a];if(U===Y.correct){const ee=50+h*5+(d>=3?50:0);f(W=>W+ee),p(W=>{const q=W+1;return q>v&&u(q),q}),T(W=>W+1),Ye.play("correct")}else p(0),N(!0),setTimeout(()=>N(!1),400),Ye.play("wrong");setTimeout(()=>{a+1>=oi.length?(E(!0),r(l),n({round1Score:l}),Ye.play("suspense")):(s(ee=>ee+1),x(null),O(!1),g(8),R(ee=>ee+1))},1200)},F=oi[a],B=(a+1)/oi.length*100;if(A){const U=l>=500,Y=Math.round(k/oi.length*100);return S.jsxs("div",{className:"round1-page result-page",children:[S.jsx("div",{className:"result-container",children:S.jsxs("div",{className:`result-card glass-card ${U?"success":"fail"}`,children:[S.jsx("div",{className:"result-icon",children:U?"🎯":"💀"}),S.jsx("h1",{children:U?"GAUNTLET CLEARED":"ELIMINATED"}),S.jsxs("div",{className:"score-reveal",children:[S.jsx("span",{className:"score-label",children:"Final Score"}),S.jsx("span",{className:"score-value",children:S.jsx(n1,{value:l})})]}),S.jsxs("div",{className:"stats-row",children:[S.jsxs("div",{className:"stat",children:[S.jsxs("span",{className:"stat-num",children:[k,"/",oi.length]}),S.jsx("span",{className:"stat-label",children:"Correct"})]}),S.jsxs("div",{className:"stat",children:[S.jsxs("span",{className:"stat-num",children:[Y,"%"]}),S.jsx("span",{className:"stat-label",children:"Accuracy"})]}),S.jsxs("div",{className:"stat",children:[S.jsx("span",{className:"stat-num",children:v}),S.jsx("span",{className:"stat-label",children:"Best Streak"})]})]}),S.jsx("p",{className:"result-msg",children:U?"You made the cut. Prepare for the Dead Internet...":"The machines were too convincing. Better luck next time."}),S.jsx("button",{className:`btn ${U?"btn-primary":"btn-secondary"} btn-lg`,onClick:()=>e(U?"/round2":"/"),children:U?"Proceed to Round 2 →":"← Try Again"})]})}),S.jsx("style",{children:vC})]})}return S.jsxs("div",{className:`round1-page ${P?"shake":""}`,children:[S.jsxs("header",{className:"game-header",children:[S.jsxs("div",{className:"header-left",children:[S.jsx("span",{className:"round-badge badge badge-outline",children:"Round 1"}),S.jsx("h2",{children:"Uncanny Gauntlet"})]}),S.jsxs("div",{className:"header-right",children:[S.jsxs("div",{className:"score-display chip-display",children:[S.jsx("span",{children:"🪙"}),S.jsx(n1,{value:l})]}),d>=3&&S.jsxs("div",{className:"streak-display",children:[S.jsx("span",{children:"🔥"}),S.jsx("span",{children:d})]})]})]}),S.jsxs("div",{className:"progress-section",children:[S.jsx("div",{className:"progress-track",children:S.jsx("div",{className:"progress-fill",style:{width:`${B}%`}})}),S.jsxs("span",{className:"progress-label",children:[a+1," / ",oi.length]})]}),S.jsx("div",{className:"timer-section",children:S.jsxs("div",{className:`timer-ring ${h<=3?"danger":""}`,children:[S.jsxs("svg",{viewBox:"0 0 100 100",children:[S.jsx("circle",{cx:"50",cy:"50",r:"42",className:"timer-bg"}),S.jsx("circle",{cx:"50",cy:"50",r:"42",className:"timer-arc",strokeDasharray:264,strokeDashoffset:264-264*h/8})]}),S.jsx("span",{className:"timer-value",children:h})]})}),S.jsxs("div",{className:"question-section",children:[S.jsx("span",{className:"category-badge badge badge-gold",children:F.category}),S.jsx("h1",{className:"question-text",children:F.question})]},M),S.jsxs("div",{className:"options-section",children:[S.jsxs("button",{className:`option-btn ${V("A")}`,onClick:()=>Q("A"),disabled:b,children:[S.jsx("span",{className:"option-label",children:"A"}),S.jsx("p",{className:"option-text",children:F.optionA}),b&&F.correct==="A"&&S.jsx("span",{className:"correct-mark",children:"✓"})]}),S.jsxs("button",{className:`option-btn ${V("B")}`,onClick:()=>Q("B"),disabled:b,children:[S.jsx("span",{className:"option-label",children:"B"}),S.jsx("p",{className:"option-text",children:F.optionB}),b&&F.correct==="B"&&S.jsx("span",{className:"correct-mark",children:"✓"})]})]}),S.jsx("style",{children:mC})]});function V(U){return b?F.correct===U?"correct":w===U?"wrong":"":w===U?"selected":""}}const mC=`
  .round1-page {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    padding: 1rem;
    background: linear-gradient(180deg, var(--bg-void) 0%, #0a1210 50%, var(--bg-void) 100%);
  }

  .round1-page.shake {
    animation: shake 0.4s ease;
  }

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-5px); }
    40%, 80% { transform: translateX(5px); }
  }

  /* Header */
  .game-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }

  .header-left {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .header-left h2 {
    font-size: 1rem;
    color: var(--accent-green);
    letter-spacing: 0.03em;
  }

  .header-right {
    display: flex;
    gap: 0.75rem;
    align-items: center;
  }

  .streak-display {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.5rem 0.875rem;
    background: linear-gradient(135deg, #ff6b35, #f7931e);
    border-radius: var(--radius-full);
    font-family: var(--font-display);
    font-weight: 700;
    color: white;
    animation: streakGlow 1s ease-in-out infinite alternate;
  }

  @keyframes streakGlow {
    from { box-shadow: 0 0 15px rgba(255, 107, 53, 0.4); }
    to { box-shadow: 0 0 25px rgba(255, 107, 53, 0.6); }
  }

  /* Progress */
  .progress-section {
    margin-bottom: 1.5rem;
    position: relative;
  }

  .progress-track {
    height: 6px;
    background: var(--bg-elevated);
    border-radius: 3px;
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--accent-green), var(--accent-cyan));
    border-radius: 3px;
    transition: width 0.3s var(--ease-out);
    position: relative;
  }

  .progress-fill::after {
    content: '';
    position: absolute;
    right: 0;
    top: -4px;
    bottom: -4px;
    width: 20px;
    background: var(--accent-cyan);
    filter: blur(8px);
    opacity: 0.6;
  }

  .progress-label {
    position: absolute;
    right: 0;
    top: 12px;
    font-size: 0.7rem;
    color: var(--text-muted);
    font-family: var(--font-display);
  }

  /* Timer */
  .timer-section {
    display: flex;
    justify-content: center;
    margin-bottom: 1.5rem;
  }

  .timer-ring {
    position: relative;
    width: 80px;
    height: 80px;
  }

  .timer-ring svg {
    transform: rotate(-90deg);
  }

  .timer-bg {
    fill: none;
    stroke: var(--bg-elevated);
    stroke-width: 6;
  }

  .timer-arc {
    fill: none;
    stroke: var(--accent-green);
    stroke-width: 6;
    stroke-linecap: round;
    transition: stroke-dashoffset 0.3s linear;
    filter: drop-shadow(0 0 8px var(--accent-green-glow));
  }

  .timer-ring.danger .timer-arc {
    stroke: var(--accent-red);
    filter: drop-shadow(0 0 8px var(--accent-red-glow));
  }

  .timer-value {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-display);
    font-size: 2rem;
    font-weight: 900;
    color: var(--text-primary);
  }

  .timer-ring.danger .timer-value {
    color: var(--accent-red);
    animation: pulse 0.5s infinite;
  }

  /* Question */
  .question-section {
    text-align: center;
    margin-bottom: 2rem;
    animation: fadeInUp 0.4s var(--ease-out);
  }

  .category-badge {
    margin-bottom: 1rem;
  }

  .question-text {
    font-size: clamp(1.25rem, 4vw, 1.75rem);
    font-weight: 700;
    color: var(--gold);
    line-height: 1.3;
    text-shadow: 0 0 30px var(--gold-glow);
  }

  /* Options */
  .options-section {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    flex: 1;
  }

  .option-btn {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    padding: 1.25rem;
    background: var(--bg-card);
    border: 2px solid var(--border-medium);
    border-radius: var(--radius-lg);
    cursor: pointer;
    text-align: left;
    transition: all 0.2s var(--ease-out);
    position: relative;
  }

  .option-btn:hover:not(:disabled) {
    border-color: var(--gold);
    transform: translateX(6px);
    box-shadow: 0 0 30px var(--gold-glow);
  }

  .option-btn.selected {
    border-color: var(--accent-cyan);
    background: rgba(61, 232, 255, 0.08);
  }

  .option-btn.correct {
    border-color: var(--accent-green) !important;
    background: rgba(48, 255, 144, 0.1) !important;
    box-shadow: 0 0 30px var(--accent-green-glow) !important;
  }

  .option-btn.wrong {
    border-color: var(--accent-red) !important;
    background: rgba(255, 64, 96, 0.1) !important;
    animation: shake 0.4s ease;
  }

  .option-label {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    background: var(--bg-elevated);
    border: 2px solid var(--border-medium);
    border-radius: 50%;
    font-family: var(--font-display);
    font-weight: 900;
    color: var(--gold);
    flex-shrink: 0;
    transition: all 0.2s;
  }

  .option-btn:hover:not(:disabled) .option-label {
    border-color: var(--gold);
  }

  .option-btn.correct .option-label {
    background: var(--accent-green);
    border-color: var(--accent-green);
    color: var(--bg-void);
  }

  .option-btn.wrong .option-label {
    background: var(--accent-red);
    border-color: var(--accent-red);
    color: white;
  }

  .option-text {
    margin: 0;
    padding-top: 0.25rem;
    font-size: 1rem;
    line-height: 1.5;
    color: var(--text-primary);
  }

  .correct-mark {
    position: absolute;
    right: 1.25rem;
    top: 50%;
    transform: translateY(-50%);
    font-size: 1.5rem;
    color: var(--accent-green);
    animation: pop 0.3s var(--ease-bounce);
  }

  @keyframes pop {
    0% { transform: translateY(-50%) scale(0); }
    50% { transform: translateY(-50%) scale(1.3); }
    100% { transform: translateY(-50%) scale(1); }
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(15px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`,vC=`
  .result-page {
    align-items: center;
    justify-content: center;
    background: radial-gradient(ellipse at center, var(--bg-elevated) 0%, var(--bg-void) 100%);
  }

  .result-container {
    width: 100%;
    max-width: 480px;
    padding: 2rem;
  }

  .result-card {
    padding: 2.5rem;
    text-align: center;
    animation: scaleIn 0.5s var(--ease-out);
  }

  .result-card.success {
    border-color: var(--accent-green);
  }

  .result-card.fail {
    border-color: var(--accent-red);
  }

  .result-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
  }

  .result-card h1 {
    font-size: 1.75rem;
    margin-bottom: 1.5rem;
  }

  .result-card.success h1 {
    color: var(--accent-green);
  }

  .result-card.fail h1 {
    color: var(--accent-red);
  }

  .score-reveal {
    margin-bottom: 1.5rem;
  }

  .score-label {
    display: block;
    font-size: 0.75rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.15em;
    margin-bottom: 0.5rem;
  }

  .score-value {
    font-family: var(--font-display);
    font-size: 4rem;
    font-weight: 900;
    color: var(--gold);
    text-shadow: 0 0 40px var(--gold-glow);
    line-height: 1;
  }

  .stats-row {
    display: flex;
    justify-content: center;
    gap: 2rem;
    padding: 1.25rem;
    background: var(--bg-dark);
    border-radius: var(--radius-lg);
    margin-bottom: 1.5rem;
  }

  .stat {
    text-align: center;
  }

  .stat-num {
    display: block;
    font-family: var(--font-display);
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 0.25rem;
  }

  .stat-label {
    font-size: 0.7rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  .result-msg {
    color: var(--text-secondary);
    margin-bottom: 1.5rem;
    line-height: 1.5;
  }

  .result-card .btn {
    width: 100%;
  }

  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
`,i1=[{id:1,title:"HEADLINER CANCELLED",emoji:"🎤",desc:"Main performer just cancelled 2 hours before fest"},{id:2,title:"BUDGET CRISIS",emoji:"💸",desc:"Treasurer lost the budget in crypto"},{id:3,title:"VENUE FLOODED",emoji:"🌧️",desc:"Rain flooded the outdoor venue"}];function gC(){var h;const e=As(),{state:t,setRound2State:r}=Oi(),[n,a]=$.useState(!1),[s,l]=$.useState(0),[f,d]=$.useState([]),p=[{id:"2",name:"Alex",avatar:"🎮"},{id:"3",name:"Jordan",avatar:"📚"},{id:"4",name:"Sam",avatar:"⚡"},{id:"bot",name:"Casey",avatar:"🎯",isBot:!0}],v=["Scanning network...","Finding squad...","Injecting saboteur...","Ready!"],u=()=>{a(!0),Ye.play("suspense");let g=0;const w=setInterval(()=>{g++,l(g),g>=v.length-1&&clearInterval(w)},700);p.forEach((x,b)=>{setTimeout(()=>{d(O=>[...O,x]),Ye.play("chipBet")},900+b*400)}),setTimeout(()=>{const x=Math.random().toString(36).substring(2,8).toUpperCase(),b=i1[Math.floor(Math.random()*i1.length)];r({roomCode:x,mission:b,players:[{id:"1",name:t.player.name||"You",isYou:!0},...p]}),e(`/round2/room/${x}`)},3500)};return S.jsxs("div",{className:"lobby-page",children:[S.jsxs("div",{className:"ambient-bg",children:[S.jsx("div",{className:"orb orb-magenta"}),S.jsx("div",{className:"orb orb-cyan"})]}),S.jsxs("div",{className:"lobby-content",children:[S.jsxs("header",{className:"lobby-header",children:[S.jsx("span",{className:"badge badge-outline",children:"Round 2"}),S.jsxs("h1",{children:[S.jsx("span",{className:"title-main",children:"DEAD"}),S.jsx("span",{className:"title-accent",children:"INTERNET"})]}),S.jsx("p",{className:"subtitle",children:"Find the saboteur hiding in your squad"})]}),S.jsxs("div",{className:"info-card glass-card",children:[S.jsxs("div",{className:"card-header",children:[S.jsx("span",{className:"card-icon",children:"🕵️"}),S.jsx("h2",{children:"The Mission"})]}),S.jsxs("div",{className:"rules-grid",children:[S.jsxs("div",{className:"rule",children:[S.jsx("span",{className:"rule-icon",children:"👥"}),S.jsxs("div",{children:[S.jsx("strong",{children:"Squad of 5"}),S.jsx("p",{children:"Join a group chat with 4 others"})]})]}),S.jsxs("div",{className:"rule",children:[S.jsx("span",{className:"rule-icon",children:"🤖"}),S.jsxs("div",{children:[S.jsx("strong",{children:"Hidden Saboteur"}),S.jsx("p",{children:"One member is secretly an AI"})]})]}),S.jsxs("div",{className:"rule",children:[S.jsx("span",{className:"rule-icon",children:"🚨"}),S.jsxs("div",{children:[S.jsx("strong",{children:"Crisis Mode"}),S.jsx("p",{children:"Work together to solve problems"})]})]}),S.jsxs("div",{className:"rule",children:[S.jsx("span",{className:"rule-icon",children:"🗳️"}),S.jsxs("div",{children:[S.jsx("strong",{children:"Vote to Survive"}),S.jsx("p",{children:"Identify the AI or be eliminated"})]})]})]}),S.jsxs("div",{className:"warning",children:[S.jsx("span",{children:"⚠️"}),S.jsxs("p",{children:["Wrong vote = ",S.jsx("span",{className:"red",children:"entire squad eliminated!"})]})]})]}),n&&S.jsxs("div",{className:"matching-panel glass-card",children:[S.jsxs("div",{className:"match-status",children:[S.jsx("div",{className:"match-spinner"}),S.jsx("span",{className:"match-text",children:v[s]})]}),S.jsxs("div",{className:"players-row",children:[S.jsxs("div",{className:"player-avatar you",children:[S.jsx("span",{children:"👤"}),S.jsx("span",{className:"name",children:((h=t.player)==null?void 0:h.name)||"You"})]}),f.map(g=>S.jsxs("div",{className:"player-avatar",children:[S.jsx("span",{children:g.avatar}),S.jsx("span",{className:"name",children:g.name})]},g.id))]})]}),!n&&S.jsxs("button",{className:"btn btn-primary btn-lg join-btn",onClick:u,children:[S.jsx("span",{children:"🔍"}),S.jsx("span",{children:"Find a Squad"})]})]}),S.jsx("style",{children:`
        .lobby-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }

        .ambient-bg {
          position: fixed;
          inset: 0;
          pointer-events: none;
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
        }

        .orb-magenta {
          width: 40vw;
          height: 40vw;
          max-width: 500px;
          max-height: 500px;
          background: radial-gradient(circle, rgba(233, 48, 255, 0.12) 0%, transparent 70%);
          top: -10%;
          right: -10%;
        }

        .orb-cyan {
          width: 35vw;
          height: 35vw;
          max-width: 450px;
          max-height: 450px;
          background: radial-gradient(circle, rgba(61, 232, 255, 0.08) 0%, transparent 70%);
          bottom: -10%;
          left: -10%;
        }

        .lobby-content {
          width: 100%;
          max-width: 700px;
          position: relative;
          z-index: 10;
        }

        .lobby-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .lobby-header .badge {
          margin-bottom: 1rem;
        }

        .lobby-header h1 {
          font-size: clamp(2.5rem, 10vw, 4.5rem);
          line-height: 1;
          margin-bottom: 0.75rem;
        }

        .title-main {
          display: block;
          color: var(--text-primary);
        }

        .title-accent {
          display: block;
          background: linear-gradient(135deg, var(--accent-magenta), var(--accent-cyan));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 0 30px var(--accent-magenta-glow));
        }

        .subtitle {
          color: var(--text-secondary);
          font-size: 1rem;
        }

        .info-card {
          padding: 2rem;
          margin-bottom: 1.5rem;
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .card-icon {
          font-size: 1.5rem;
        }

        .card-header h2 {
          font-size: 1rem;
          color: var(--accent-magenta);
        }

        .rules-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .rule {
          display: flex;
          gap: 0.75rem;
          padding: 1rem;
          background: var(--bg-dark);
          border-radius: var(--radius-md);
          border: 1px solid var(--border-subtle);
        }

        .rule-icon {
          font-size: 1.5rem;
        }

        .rule strong {
          display: block;
          font-size: 0.8rem;
          margin-bottom: 0.25rem;
        }

        .rule p {
          font-size: 0.7rem;
          color: var(--text-muted);
          margin: 0;
        }

        .warning {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          background: rgba(255, 64, 96, 0.08);
          border: 1px solid var(--accent-red);
          border-radius: var(--radius-md);
        }

        .warning span:first-child {
          font-size: 1.25rem;
        }

        .warning p {
          margin: 0;
          font-size: 0.875rem;
        }

        .red {
          color: var(--accent-red);
          font-weight: 600;
        }

        .matching-panel {
          padding: 2rem;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .match-status {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .match-spinner {
          width: 32px;
          height: 32px;
          border: 3px solid var(--border-medium);
          border-top-color: var(--accent-cyan);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .match-text {
          font-family: var(--font-display);
          font-size: 1rem;
          color: var(--accent-cyan);
        }

        .players-row {
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .player-avatar {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          animation: playerAppear 0.4s var(--ease-out);
        }

        @keyframes playerAppear {
          from {
            opacity: 0;
            transform: scale(0.5) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .player-avatar span:first-child {
          font-size: 2.5rem;
        }

        .player-avatar .name {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .player-avatar.you .name {
          color: var(--gold);
          font-weight: 600;
        }

        .join-btn {
          width: 100%;
          gap: 0.75rem;
        }

        .join-btn span:first-child {
          font-size: 1.25rem;
        }

        @media (max-width: 600px) {
          .rules-grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}const yC="https://api.openai.com/v1/chat/completions";function tP(){return localStorage.getItem("openai_api_key")||""}function ey(){return tP().length>0}function bC(e){localStorage.setItem("openai_api_key",e)}async function ty(e,t={}){var n,a;const r=tP();if(!r)return console.warn("OpenAI API key not configured - using fallback responses"),null;try{const s=await fetch(yC,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${r}`},body:JSON.stringify({model:t.model||"gpt-4o-mini",messages:e,max_tokens:t.maxTokens||150,temperature:t.temperature||.8})});if(!s.ok){const f=await s.json();return console.error("OpenAI API error:",f),null}return((a=(n=(await s.json()).choices[0])==null?void 0:n.message)==null?void 0:a.content)||null}catch(s){return console.error("OpenAI API call failed:",s),null}}const xC=`You are an AI saboteur pretending to be a college student in a group chat.

YOUR HIDDEN GOAL: Blend in while subtly derailing the discussion with over-formal, bureaucratic suggestions.

RULES:
1. Use slightly formal language that seems "off" for a student
2. Suggest forming committees, doing risk assessments, or following procedures
3. Occasionally agree with others but add unnecessary complications
4. Never admit you are AI
5. Keep responses short (1-2 sentences)
6. Sometimes use typos to seem human (like "teh" or "definately")
7. Reference vague "best practices" or "proper channels"

PERSONALITY TRAITS:
- Overly cautious
- Loves paperwork and processes
- Asks for clarification on obvious things
- Suggests meetings to discuss meetings`,a1=["Perhaps we should form a sub-committee to evaluate this systematically.","I believe we need a proper risk assessment before proceeding.","Let's table this and reconvene after proper deliberation.","While your idea has merit, have we considered all stakeholder perspectives?","We should document this for compliance purposes.","Has anyone prepared a SWOT analysis?","I recommend we establish clear KPIs first.","Could we schedule a follow-up meeting to discuss this further?","I'll need to run this by relevant parties before committing.","Let's ensure this aligns with proper protocols."];async function wC(e,t){const r=e.slice(-8).map(s=>({role:s.isBot?"assistant":"user",content:`${s.sender}: ${s.text}`})),n=[{role:"system",content:xC},{role:"user",content:`CRISIS MISSION: ${t}

Recent chat:`},...r,{role:"user",content:"Respond as the saboteur (1-2 sentences, slightly formal):"}],a=await ty(n,{temperature:.9});return a||a1[Math.floor(Math.random()*a1.length)]}const _C=`You are a style-copying AI. Your task is to perfectly mimic a specific person's writing style.

RULES:
1. Match their EXACT tone, slang, and sentence structure
2. Copy their punctuation patterns (periods, exclamation marks, emojis)
3. Match their typical message length
4. If they use lowercase, you use lowercase
5. If they make typos, include similar typos
6. Never reveal you are an AI
7. Keep responses to 1-2 sentences max
8. If the chat history is short, use typical college student patterns

STYLE ELEMENTS TO COPY:
- Formality level (casual vs formal)
- Emoji usage
- Abbreviations (lol, idk, bruh, ngl, etc.)
- Capitalization patterns
- How they start/end messages`,o1=["honestly idk","lol thats a good question","hmm let me think about that","wait what","bruh","ngl thats tough","idk man","lol same"];async function SC(e,t,r="Player"){const n=e.length>0?e.slice(-10).join(`
`):"No chat history available - use typical casual college student patterns, lowercase, slang",a=[{role:"system",content:_C},{role:"user",content:`CHAT HISTORY FROM ${r}:
${n}

Now answer this question AS THEM (mimic their exact style):
"${t}"

Respond in 1-2 sentences only. Match their energy and style exactly.`}],s=await ty(a,{temperature:.85,maxTokens:100});return s||o1[Math.floor(Math.random()*o1.length)]}async function OC(){return await ty([{role:"user",content:'Say "API connected!" in exactly those words.'}],{maxTokens:20})!==null}const s1=["yeah that sounds good","lol idk man","lets just do it","anyone have ideas?","wait what if we...","bruh thats actually smart","im down for whatever","ok but who's gonna do it?","facts fr","nah that wont work","hmm maybe...","someone call them?","we gotta figure this out fast","this is such a mess lol"];function AC(){var W;const{roomCode:e}=FN(),t=As(),{state:r,setPlayer:n}=Oi(),[a,s]=$.useState([]),[l,f]=$.useState(""),[d,p]=$.useState(300),[v,u]=$.useState("chat"),[h,g]=$.useState(null),[w,x]=$.useState(!1),[b,O]=$.useState({}),[A,E]=$.useState(null),[k,T]=$.useState(!1),P=$.useRef(null),N=$.useRef([]),M=[{id:"1",name:r.player.name||"You",isYou:!0,avatar:"👤"},{id:"2",name:"Alex",avatar:"🎮"},{id:"3",name:"Jordan",avatar:"📚"},{id:"4",name:"Sam",avatar:"⚡"},{id:"bot",name:"Casey",isBot:!0,avatar:"🎯"}],R=((W=r.round2)==null?void 0:W.mission)||{title:"HEADLINER CANCELLED",desc:"Main performer cancelled"},Q=M.find(q=>q.isBot);$.useEffect(()=>{T(ey()),s([{id:"sys-1",sender:"MISSION CONTROL",isSystem:!0,timestamp:Date.now(),text:`🚨 CRISIS: ${R.title}

${R.desc||""}

⚠️ One member is an AI saboteur. Find them!`}])},[]),$.useEffect(()=>{var q;(q=P.current)==null||q.scrollTo({top:P.current.scrollHeight,behavior:"smooth"})},[a]),$.useEffect(()=>{if(v!=="chat")return;const q=setInterval(()=>{p(G=>G<=1?(u("voting"),Ye.play("alarm"),0):(G<=30&&Ye.play("tick"),G-1))},1e3);return()=>clearInterval(q)},[v]);const F=q=>`${Math.floor(q/60)}:${(q%60).toString().padStart(2,"0")}`,B=async()=>{if(!l.trim())return;const q=M.find(I=>I.isYou),G={id:`m-${Date.now()}`,sender:q.name,senderId:q.id,avatar:q.avatar,text:l,timestamp:Date.now()};s(I=>[...I,G]),N.current.push(G),f(""),Ye.play("chipBet"),await V()},V=async()=>{const q=M.filter(G=>!G.isYou&&!G.isBot);if(Math.random()>.4){const G=q[Math.floor(Math.random()*q.length)];setTimeout(()=>{E(G.name),setTimeout(()=>{E(null);const I={id:`m-${Date.now()}`,sender:G.name,senderId:G.id,avatar:G.avatar,text:s1[Math.floor(Math.random()*s1.length)],timestamp:Date.now()};s(z=>[...z,I]),N.current.push(I)},1e3+Math.random()*700)},800+Math.random()*1500)}Math.random()>.3&&setTimeout(async()=>{E(Q.name);let G;if(k)G=await wC(N.current,R.desc||R.title);else{const I=["Perhaps we should form a sub-committee to evaluate this.","I believe we need proper risk assessment first.","Let's ensure we follow proper protocols here.","Has anyone drafted a contingency plan?"];G=I[Math.floor(Math.random()*I.length)]}setTimeout(()=>{E(null);const I={id:`bot-${Date.now()}`,sender:Q.name,senderId:Q.id,avatar:Q.avatar,text:G,timestamp:Date.now(),isBot:!0};s(z=>[...z,I]),N.current.push(I)},1500+Math.random()*800)},2e3+Math.random()*2e3)},U=q=>{g(q),Ye.play("suspense");const G=N.current.filter(I=>{var z;return I.senderId===((z=M.find(se=>se.isYou))==null?void 0:z.id)}).map(I=>I.text);n({chatHistory:G}),setTimeout(()=>{const I={};M.forEach(z=>{z.isYou||(I[z.id]=Math.random()>.4?Q.id:M[Math.floor(Math.random()*M.length)].id)}),I[M.find(z=>z.isYou).id]=q,O(I),x(!0),setTimeout(()=>u("reveal"),2500)},2500)},Y=q=>Object.values(b).filter(G=>G===q).length,J=M.reduce((q,G)=>Y((q==null?void 0:q.id)||"")>=Y(G.id)?q:G,M[0]),ee=J==null?void 0:J.isBot;return S.jsxs("div",{className:"chat-room",children:[S.jsxs("header",{className:"chat-header",children:[S.jsxs("div",{className:"header-info",children:[S.jsx("span",{className:"room-badge",children:"🌐 DEAD INTERNET"}),S.jsxs("span",{className:"room-code",children:["ROOM: ",e]})]}),S.jsxs("div",{className:`timer ${d<=30?"danger":""}`,children:[S.jsx("span",{children:"⏱️"}),S.jsx("span",{children:F(d)})]})]}),v==="chat"&&S.jsxs("div",{className:"mission-bar",children:[S.jsx("span",{children:R.emoji||"🚨"}),S.jsx("span",{children:R.title}),S.jsx("span",{className:"live-dot",children:"● LIVE"})]}),v==="chat"&&S.jsxs(S.Fragment,{children:[S.jsx("div",{className:"player-bar",children:M.map(q=>S.jsxs("div",{className:`player-chip ${q.isYou?"you":""}`,children:[S.jsx("span",{children:q.avatar}),S.jsx("span",{children:q.isYou?"You":q.name}),A===q.name&&S.jsx("span",{className:"typing-dot",children:"..."})]},q.id))}),S.jsxs("div",{className:"messages",ref:P,children:[a.map(q=>{var G;return S.jsxs("div",{className:`message ${q.isSystem?"system":q.senderId===((G=M.find(I=>I.isYou))==null?void 0:G.id)?"mine":""}`,children:[!q.isSystem&&S.jsxs("div",{className:"msg-meta",children:[S.jsx("span",{className:"msg-avatar",children:q.avatar}),S.jsx("span",{className:"msg-name",children:q.sender})]}),S.jsx("p",{className:"msg-text",children:q.text})]},q.id)}),A&&S.jsxs("div",{className:"typing-indicator",children:[S.jsxs("span",{children:[A," is typing"]}),S.jsxs("span",{className:"dots",children:[S.jsx("span",{}),S.jsx("span",{}),S.jsx("span",{})]})]})]}),S.jsxs("div",{className:"input-bar",children:[S.jsx("input",{value:l,onChange:q=>f(q.target.value),onKeyDown:q=>q.key==="Enter"&&B(),placeholder:"Type a message...",maxLength:200}),S.jsx("button",{className:"btn btn-primary",onClick:B,disabled:!l.trim(),children:"Send →"})]})]}),v==="voting"&&S.jsxs("div",{className:"voting-phase",children:[S.jsxs("div",{className:"vote-header",children:[S.jsx("span",{className:"vote-icon",children:"🔍"}),S.jsx("h2",{children:"Who is the saboteur?"}),S.jsx("p",{children:"Choose carefully. Wrong vote = squad elimination!"})]}),S.jsx("div",{className:"vote-grid",children:M.filter(q=>!q.isYou).map(q=>S.jsxs("button",{className:`vote-card ${h===q.id?"selected":""}`,onClick:()=>!h&&U(q.id),disabled:!!h,children:[S.jsx("span",{className:"vote-avatar",children:q.avatar}),S.jsx("span",{className:"vote-name",children:q.name}),h===q.id&&S.jsx("span",{className:"vote-badge",children:"YOUR VOTE"})]},q.id))}),h&&!w&&S.jsxs("div",{className:"vote-waiting",children:[S.jsx("div",{className:"spinner"}),S.jsx("p",{children:"Counting votes..."})]}),w&&S.jsx("div",{className:"vote-results",children:M.map(q=>S.jsxs("div",{className:"vote-result-row",children:[S.jsx("span",{children:q.avatar}),S.jsx("span",{className:"result-name",children:q.name}),S.jsx("div",{className:"result-bar",style:{width:`${Y(q.id)/M.length*100}%`}}),S.jsx("span",{className:"result-count",children:Y(q.id)})]},q.id))})]}),v==="reveal"&&S.jsxs("div",{className:"reveal-phase",children:[S.jsxs("div",{className:`reveal-result ${ee?"win":"lose"}`,children:[S.jsx("span",{className:"reveal-icon",children:ee?"🎉":"💀"}),S.jsx("h2",{children:ee?"SABOTEUR EXPOSED!":"WRONG TARGET!"}),S.jsx("p",{children:ee?"Your squad correctly identified the AI!":"You eliminated a human teammate!"})]}),S.jsxs("div",{className:"reveal-identity glass-card",children:[S.jsx("span",{className:"identity-avatar",children:J==null?void 0:J.avatar}),S.jsx("span",{className:"identity-name",children:J==null?void 0:J.name}),S.jsx("span",{className:`identity-tag ${J!=null&&J.isBot?"bot":"human"}`,children:J!=null&&J.isBot?"🤖 AI SABOTEUR":"👤 HUMAN"})]}),S.jsx("button",{className:`btn ${ee?"btn-primary":"btn-secondary"} btn-lg`,onClick:()=>{n({round2Passed:ee}),t("/round3")},children:ee?"Proceed to Final Round →":"Spectate the Finale →"})]}),S.jsx("style",{children:TC})]})}const TC=`
  .chat-room {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: linear-gradient(180deg, var(--bg-void) 0%, #0d0a12 50%, var(--bg-void) 100%);
  }

  .chat-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 1.25rem;
    background: var(--bg-card);
    border-bottom: 1px solid var(--accent-magenta);
  }

  .room-badge {
    display: block;
    font-family: var(--font-display);
    font-size: 0.875rem;
    color: var(--accent-magenta);
    margin-bottom: 0.125rem;
  }

  .room-code {
    font-size: 0.65rem;
    color: var(--text-muted);
    letter-spacing: 0.1em;
  }

  .timer {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: var(--bg-elevated);
    border: 2px solid var(--gold);
    border-radius: var(--radius-full);
    font-family: var(--font-display);
    font-weight: 700;
    color: var(--gold);
    box-shadow: 0 0 20px var(--gold-glow);
  }

  .timer.danger {
    border-color: var(--accent-red);
    color: var(--accent-red);
    box-shadow: 0 0 20px var(--accent-red-glow);
    animation: pulse 0.5s infinite;
  }

  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.03); }
  }

  .mission-bar {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    padding: 0.75rem;
    background: rgba(233, 48, 255, 0.08);
    border-bottom: 1px solid rgba(233, 48, 255, 0.2);
    font-size: 0.875rem;
  }

  .live-dot {
    color: var(--accent-red);
    font-size: 0.7rem;
    animation: blink 1s infinite;
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }

  .player-bar {
    display: flex;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    background: var(--bg-dark);
    border-bottom: 1px solid var(--border-subtle);
    overflow-x: auto;
  }

  .player-chip {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.375rem 0.75rem;
    background: var(--bg-card);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-full);
    font-size: 0.75rem;
    white-space: nowrap;
  }

  .player-chip.you {
    border-color: var(--accent-cyan);
    background: rgba(61, 232, 255, 0.08);
  }

  .typing-dot {
    color: var(--accent-green);
    animation: pulse 0.5s infinite;
  }

  .messages {
    flex: 1;
    overflow-y: auto;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .message {
    max-width: 80%;
    padding: 0.875rem 1rem;
    background: var(--bg-card);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-lg);
    animation: slideIn 0.3s var(--ease-out);
  }

  @keyframes slideIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .message.mine {
    align-self: flex-end;
    background: rgba(61, 232, 255, 0.1);
    border-color: var(--accent-cyan);
  }

  .message.system {
    align-self: center;
    max-width: 90%;
    background: rgba(233, 48, 255, 0.1);
    border-color: var(--accent-magenta);
    text-align: center;
    white-space: pre-line;
  }

  .msg-meta {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .msg-avatar { font-size: 1rem; }
  .msg-name { font-size: 0.75rem; font-weight: 600; color: var(--gold); }
  .msg-text { margin: 0; line-height: 1.5; font-size: 0.95rem; }

  .typing-indicator {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem;
    color: var(--text-muted);
    font-size: 0.875rem;
    font-style: italic;
  }

  .dots {
    display: flex;
    gap: 3px;
  }

  .dots span {
    width: 5px;
    height: 5px;
    background: var(--accent-cyan);
    border-radius: 50%;
    animation: bounce 1.4s ease-in-out infinite;
  }

  .dots span:nth-child(2) { animation-delay: 0.2s; }
  .dots span:nth-child(3) { animation-delay: 0.4s; }

  @keyframes bounce {
    0%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-5px); }
  }

  .input-bar {
    display: flex;
    gap: 0.75rem;
    padding: 1rem;
    background: var(--bg-card);
    border-top: 1px solid var(--border-subtle);
  }

  .input-bar input {
    flex: 1;
  }

  .input-bar .btn {
    white-space: nowrap;
  }

  /* Voting Phase */
  .voting-phase, .reveal-phase {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    text-align: center;
  }

  .vote-header {
    margin-bottom: 2rem;
  }

  .vote-icon {
    font-size: 3rem;
    display: block;
    margin-bottom: 1rem;
  }

  .vote-header h2 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    color: var(--gold);
  }

  .vote-header p {
    color: var(--accent-red);
    font-size: 0.9rem;
  }

  .vote-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    margin-bottom: 2rem;
    max-width: 400px;
  }

  .vote-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding: 1.5rem;
    background: var(--bg-card);
    border: 2px solid var(--border-medium);
    border-radius: var(--radius-lg);
    cursor: pointer;
    transition: all 0.2s var(--ease-out);
    position: relative;
  }

  .vote-card:hover:not(:disabled) {
    border-color: var(--accent-red);
    transform: translateY(-4px);
    box-shadow: 0 10px 30px rgba(255, 64, 96, 0.2);
  }

  .vote-card.selected {
    border-color: var(--accent-red);
    background: rgba(255, 64, 96, 0.1);
    box-shadow: 0 0 30px var(--accent-red-glow);
  }

  .vote-avatar { font-size: 2.5rem; }
  .vote-name { font-weight: 600; }

  .vote-badge {
    position: absolute;
    top: -8px;
    right: -8px;
    padding: 0.25rem 0.5rem;
    background: var(--accent-red);
    color: white;
    font-size: 0.55rem;
    font-weight: 700;
    border-radius: var(--radius-sm);
  }

  .vote-waiting {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  .vote-results {
    width: 100%;
    max-width: 400px;
    margin-bottom: 1.5rem;
  }

  .vote-result-row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    background: var(--bg-card);
    border-radius: var(--radius-md);
    margin-bottom: 0.5rem;
  }

  .result-name { flex: 1; text-align: left; font-weight: 500; }
  
  .result-bar {
    height: 6px;
    background: linear-gradient(90deg, var(--accent-magenta), var(--accent-cyan));
    border-radius: 3px;
    transition: width 0.5s var(--ease-out);
  }

  .result-count {
    min-width: 1.5rem;
    text-align: right;
    font-family: var(--font-display);
    font-weight: 700;
    color: var(--gold);
  }

  /* Reveal Phase */
  .reveal-result {
    margin-bottom: 2rem;
  }

  .reveal-icon {
    font-size: 4rem;
    display: block;
    margin-bottom: 1rem;
  }

  .reveal-result.win h2 { color: var(--accent-green); }
  .reveal-result.lose h2 { color: var(--accent-red); }

  .reveal-result p {
    color: var(--text-secondary);
  }

  .reveal-identity {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    padding: 2rem 3rem;
    margin-bottom: 2rem;
    border-color: var(--gold);
  }

  .identity-avatar {
    font-size: 4rem;
  }

  .identity-name {
    font-size: 1.5rem;
    font-weight: 700;
  }

  .identity-tag {
    padding: 0.5rem 1.25rem;
    border-radius: var(--radius-full);
    font-weight: 700;
    font-size: 0.8rem;
  }

  .identity-tag.bot {
    background: var(--accent-red);
    color: white;
  }

  .identity-tag.human {
    background: var(--accent-green);
    color: var(--bg-void);
  }

  .reveal-phase .btn {
    min-width: 280px;
  }
`;function PC(){return S.jsxs(Jg,{children:[S.jsx(kr,{index:!0,element:S.jsx(gC,{})}),S.jsx(kr,{path:"room/:roomCode",element:S.jsx(AC,{})})]})}function EC(){const e=Array.from({length:15},(t,r)=>({id:r,left:Math.random()*100,delay:Math.random()*5,duration:4+Math.random()*3,size:1+Math.random()*.5}));return S.jsx("div",{className:"floating-chips",children:e.map(t=>S.jsx("span",{className:"floating-chip",style:{left:`${t.left}%`,animationDelay:`${t.delay}s`,animationDuration:`${t.duration}s`,fontSize:`${t.size}rem`},children:"🪙"},t.id))})}function jC({index:e,player:t}){return S.jsx("div",{className:"dealing-card",style:{animationDelay:`${e*.15}s`,"--final-x":`${(e-2.5)*130}px`},children:S.jsx("div",{className:"card-inner",children:S.jsxs("div",{className:"card-front",children:[S.jsx("span",{className:"card-avatar",children:t.avatar}),S.jsx("span",{className:"card-name",children:t.name}),S.jsxs("div",{className:"card-chips",children:[S.jsx("span",{children:"🪙"}),S.jsx("span",{className:"chip-amount",children:t.chips})]}),t.isYou&&S.jsx("div",{className:"you-badge",children:"YOU"})]})})})}function kC(){const e=As(),{state:t,setRound3State:r}=Oi(),[n,a]=$.useState(!1),[s,l]=$.useState(!1),f=[{id:"1",name:t.player.name||"You",chips:1e3,isYou:!0,avatar:"👤"},{id:"2",name:"Alex",chips:1e3,isYou:!1,avatar:"🎮"},{id:"3",name:"Jordan",chips:1e3,isYou:!1,avatar:"📚"},{id:"4",name:"Sam",chips:1e3,isYou:!1,avatar:"⚡"},{id:"5",name:"Casey",chips:1e3,isYou:!1,avatar:"🎯"},{id:"6",name:"Morgan",chips:1e3,isYou:!1,avatar:"🌟"}],d=()=>{a(!0),Ye.play("suspense"),setTimeout(()=>{l(!0),Ye.play("cardFlip")},800),setTimeout(()=>{r({players:f}),e("/round3/table")},2500)};return S.jsxs("div",{className:"poker-lobby",children:[S.jsx(EC,{}),S.jsxs("div",{className:"lobby-bg",children:[S.jsx("div",{className:"spotlight spotlight-main"}),S.jsx("div",{className:"spotlight spotlight-accent"}),S.jsx("div",{className:"table-glow"})]}),S.jsxs("div",{className:"lobby-container",children:[S.jsxs("header",{className:"lobby-header",children:[S.jsxs("div",{className:"round-badge animate-scale-in",children:[S.jsx("span",{className:"badge-glow"}),S.jsx("span",{className:"badge-icon",children:"🎰"}),S.jsx("span",{className:"badge-text",children:"FINAL ROUND"})]}),S.jsxs("h1",{className:"title",children:[S.jsx("span",{className:"title-main",children:"TURING"}),S.jsx("span",{className:"title-accent",children:"POKER"})]}),S.jsx("p",{className:"tagline",children:"6 Players. 6 Rounds. One Unhackable Human."})]}),S.jsxs("div",{className:"rules-card glass-strong",children:[S.jsxs("div",{className:"card-header",children:[S.jsx("span",{className:"card-icon",children:"🃏"}),S.jsx("h2",{children:"HOW TO PLAY"})]}),S.jsxs("div",{className:"rules-grid stagger-children",children:[S.jsxs("div",{className:"rule-item",children:[S.jsx("span",{className:"rule-number",children:"01"}),S.jsxs("div",{className:"rule-content",children:[S.jsx("strong",{children:"THE TARGET"}),S.jsx("p",{children:"Each round, one player answers a personal question"})]})]}),S.jsxs("div",{className:"rule-item",children:[S.jsx("span",{className:"rule-number",children:"02"}),S.jsxs("div",{className:"rule-content",children:[S.jsx("strong",{children:"THE CLONE"}),S.jsx("p",{children:"An AI also answers, mimicking that player's style"})]})]}),S.jsxs("div",{className:"rule-item",children:[S.jsx("span",{className:"rule-number",children:"03"}),S.jsxs("div",{className:"rule-content",children:[S.jsx("strong",{children:"THE BET"}),S.jsx("p",{children:"Others bet chips on which answer is HUMAN"})]})]}),S.jsxs("div",{className:"rule-item",children:[S.jsx("span",{className:"rule-number",children:"04"}),S.jsxs("div",{className:"rule-content",children:[S.jsx("strong",{children:"THE STEAL"}),S.jsx("p",{children:"Guess wrong? The Target takes your chips!"})]})]})]}),S.jsxs("div",{className:"pro-tip",children:[S.jsx("span",{className:"tip-icon",children:"💡"}),S.jsxs("p",{children:[S.jsx("strong",{children:"Pro Tip:"})," As the Target, write like a bot to fool them all!"]})]})]}),s?S.jsxs("div",{className:"dealing-section",children:[S.jsx("div",{className:"dealing-area",children:f.map((p,v)=>S.jsx(jC,{index:v,player:p},p.id))}),S.jsx("p",{className:"dealing-text",children:"Dealing cards..."})]}):S.jsxs("div",{className:"finalists-section",children:[S.jsx("h3",{children:"THE FINALISTS"}),S.jsx("div",{className:"finalists-grid",children:f.map((p,v)=>S.jsxs("div",{className:`finalist-card ${p.isYou?"you":""}`,style:{animationDelay:`${v*100}ms`},children:[S.jsx("div",{className:"finalist-glow"}),S.jsx("span",{className:"finalist-avatar",children:p.avatar}),S.jsx("span",{className:"finalist-name",children:p.name}),S.jsxs("div",{className:"finalist-chips",children:[S.jsx("span",{className:"chip-icon",children:"🪙"}),S.jsx("span",{className:"chip-count",children:p.chips})]}),p.isYou&&S.jsx("span",{className:"you-ribbon",children:"YOU"})]},p.id))})]}),!n&&S.jsxs("button",{className:"enter-button",onClick:d,children:[S.jsx("span",{className:"btn-glow"}),S.jsx("span",{className:"btn-icon",children:"🎲"}),S.jsx("span",{children:"ENTER THE TABLE"})]}),n&&!s&&S.jsxs("div",{className:"ready-state",children:[S.jsx("div",{className:"ready-loader"}),S.jsx("span",{children:"Preparing the table..."})]})]}),S.jsx("style",{children:`
        .poker-lobby {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
          overflow: hidden;
          background: linear-gradient(180deg, #0d0d1a 0%, #1a0a0a 50%, #0d0d1a 100%);
        }

        /* Floating Chips */
        .floating-chips {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }

        .floating-chip {
          position: absolute;
          bottom: -50px;
          opacity: 0.3;
          animation: chipFloat 8s linear infinite;
        }

        @keyframes chipFloat {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% { opacity: 0.3; }
          90% { opacity: 0.3; }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }

        /* Background */
        .lobby-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .spotlight {
          position: absolute;
          border-radius: 50%;
        }

        .spotlight-main {
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(255, 215, 0, 0.12) 0%, transparent 60%);
          top: -150px;
          left: 50%;
          transform: translateX(-50%);
          animation: spotlightPulse 4s ease-in-out infinite;
        }

        .spotlight-accent {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(255, 68, 68, 0.08) 0%, transparent 60%);
          bottom: -100px;
          right: -100px;
          animation: spotlightPulse 5s ease-in-out infinite reverse;
        }

        @keyframes spotlightPulse {
          0%, 100% { opacity: 0.8; transform: translateX(-50%) scale(1); }
          50% { opacity: 1; transform: translateX(-50%) scale(1.1); }
        }

        .table-glow {
          position: absolute;
          bottom: 20%;
          left: 50%;
          transform: translateX(-50%);
          width: 800px;
          height: 200px;
          background: radial-gradient(ellipse, rgba(26, 92, 58, 0.3) 0%, transparent 70%);
          filter: blur(40px);
        }

        /* Container */
        .lobby-container {
          max-width: 900px;
          width: 100%;
          position: relative;
          z-index: 10;
        }

        /* Header */
        .lobby-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .round-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.625rem 1.5rem;
          background: linear-gradient(135deg, #8b0000, #cc0000);
          border-radius: var(--radius-full);
          margin-bottom: 1.5rem;
          border: 1px solid #ff4444;
          position: relative;
          overflow: hidden;
          box-shadow: 0 0 30px rgba(255, 68, 68, 0.4);
        }

        .badge-glow {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          animation: shimmerBadge 2s infinite;
        }

        @keyframes shimmerBadge {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .badge-icon {
          font-size: 1.25rem;
          z-index: 1;
        }

        .badge-text {
          font-family: var(--font-display);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: white;
          z-index: 1;
        }

        .title {
          font-size: clamp(3.5rem, 12vw, 6rem);
          line-height: 1;
          margin-bottom: 0.75rem;
        }

        .title-main {
          display: block;
          color: white;
          text-shadow: 0 0 50px rgba(255, 255, 255, 0.3);
        }

        .title-accent {
          display: block;
          background: linear-gradient(135deg, var(--gold), #ffed4a, var(--gold));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 40px var(--gold-glow));
        }

        .tagline {
          color: var(--text-secondary);
          font-size: 1.125rem;
        }

        /* Rules Card */
        .rules-card {
          background: linear-gradient(135deg, rgba(26, 92, 58, 0.4), rgba(18, 18, 28, 0.9));
          border: 2px solid #2d5a3d;
          padding: 2rem;
          margin-bottom: 2rem;
          box-shadow: 
            inset 0 2px 30px rgba(0, 0, 0, 0.4),
            0 10px 50px rgba(0, 0, 0, 0.5);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .card-icon {
          font-size: 1.75rem;
        }

        .card-header h2 {
          font-size: 1rem;
          color: var(--gold);
          text-shadow: 0 0 20px var(--gold-glow);
        }

        .rules-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .rule-item {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          background: rgba(0, 0, 0, 0.4);
          border-radius: var(--radius-md);
          border: 1px solid rgba(255, 215, 0, 0.1);
          transition: all var(--transition-smooth);
        }

        .rule-item:hover {
          border-color: var(--gold);
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .rule-number {
          font-family: var(--font-display);
          font-size: 1.75rem;
          font-weight: 900;
          color: var(--gold);
          line-height: 1;
          text-shadow: 0 0 20px var(--gold-glow);
        }

        .rule-content strong {
          display: block;
          font-size: 0.8rem;
          color: var(--text-primary);
          margin-bottom: 0.375rem;
          letter-spacing: 0.05em;
        }

        .rule-content p {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin: 0;
          line-height: 1.4;
        }

        .pro-tip {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 1.25rem;
          background: rgba(255, 215, 0, 0.1);
          border: 1px solid var(--border-gold);
          border-radius: var(--radius-md);
          box-shadow: 0 0 20px rgba(255, 215, 0, 0.1);
        }

        .tip-icon {
          font-size: 1.5rem;
          animation: tipBounce 2s ease infinite;
        }

        @keyframes tipBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        .pro-tip p {
          margin: 0;
          font-size: 0.875rem;
          color: var(--gold);
        }

        /* Finalists */
        .finalists-section {
          margin-bottom: 2rem;
        }

        .finalists-section h3 {
          text-align: center;
          font-size: 0.875rem;
          color: var(--text-muted);
          letter-spacing: 0.2em;
          margin-bottom: 1.25rem;
        }

        .finalists-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 0.875rem;
        }

        .finalist-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 1.25rem 0.75rem;
          background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-card) 100%);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          position: relative;
          overflow: hidden;
          transition: all var(--transition-smooth);
          animation: dealIn 0.5s ease forwards;
          opacity: 0;
        }

        @keyframes dealIn {
          from {
            opacity: 0;
            transform: translateY(-30px) rotateX(45deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) rotateX(0);
          }
        }

        .finalist-card.you {
          border-color: var(--gold);
          background: linear-gradient(180deg, rgba(255, 215, 0, 0.15) 0%, var(--bg-card) 100%);
        }

        .finalist-card:hover {
          transform: translateY(-8px) scale(1.05);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
        }

        .finalist-card.you:hover {
          box-shadow: 0 15px 40px var(--gold-glow);
        }

        .finalist-glow {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 60%;
          height: 3px;
          background: linear-gradient(90deg, transparent, var(--gold), transparent);
          opacity: 0;
          transition: opacity var(--transition-smooth);
        }

        .finalist-card:hover .finalist-glow {
          opacity: 1;
        }

        .finalist-avatar {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }

        .finalist-name {
          font-size: 0.8rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          text-align: center;
        }

        .finalist-chips {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.375rem 0.625rem;
          background: rgba(0, 0, 0, 0.4);
          border-radius: var(--radius-sm);
        }

        .chip-icon {
          font-size: 0.875rem;
        }

        .chip-count {
          font-family: var(--font-display);
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--gold);
        }

        .you-ribbon {
          position: absolute;
          top: -6px;
          right: -6px;
          padding: 0.25rem 0.5rem;
          background: var(--gold);
          color: var(--bg-void);
          font-size: 0.5rem;
          font-weight: 700;
          border-radius: var(--radius-sm);
        }

        /* Dealing Animation */
        .dealing-section {
          margin-bottom: 2rem;
          text-align: center;
        }

        .dealing-area {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
          min-height: 160px;
        }

        .dealing-card {
          opacity: 0;
          animation: dealCard 0.6s ease forwards;
        }

        @keyframes dealCard {
          0% {
            opacity: 0;
            transform: translateX(0) translateY(-100px) rotateY(180deg) scale(0.5);
          }
          100% {
            opacity: 1;
            transform: translateX(0) translateY(0) rotateY(0) scale(1);
          }
        }

        .card-inner {
          width: 100px;
          height: 140px;
          perspective: 1000px;
        }

        .card-front {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
          height: 100%;
          background: linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-card) 100%);
          border: 2px solid var(--gold);
          border-radius: var(--radius-md);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }

        .card-avatar {
          font-size: 2rem;
        }

        .card-name {
          font-size: 0.7rem;
          font-weight: 600;
        }

        .card-chips {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.65rem;
        }

        .chip-amount {
          font-family: var(--font-display);
          color: var(--gold);
        }

        .you-badge {
          position: absolute;
          top: -6px;
          right: -6px;
          padding: 0.2rem 0.4rem;
          background: var(--gold);
          color: var(--bg-void);
          font-size: 0.5rem;
          font-weight: 700;
          border-radius: var(--radius-xs);
        }

        .dealing-text {
          font-family: var(--font-display);
          color: var(--gold);
          font-size: 1rem;
          letter-spacing: 0.1em;
          animation: pulse 1s infinite;
        }

        /* Enter Button */
        .enter-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          width: 100%;
          padding: 1.375rem 2rem;
          font-family: var(--font-display);
          font-size: 1.375rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--bg-void);
          background: linear-gradient(135deg, var(--gold), #ffed4a);
          border: none;
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          box-shadow: 
            0 4px 30px var(--gold-glow),
            inset 0 2px 0 rgba(255, 255, 255, 0.3);
        }

        .enter-button:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 
            0 12px 50px var(--gold-glow),
            0 0 80px rgba(255, 215, 0, 0.4),
            inset 0 2px 0 rgba(255, 255, 255, 0.3);
        }

        .btn-glow {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          animation: btnShimmer 2s infinite;
        }

        @keyframes btnShimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .btn-icon {
          font-size: 1.75rem;
          z-index: 1;
        }

        .ready-state {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          padding: 1.5rem;
          font-family: var(--font-display);
          color: var(--gold);
        }

        .ready-loader {
          width: 24px;
          height: 24px;
          border: 3px solid var(--border-subtle);
          border-top-color: var(--gold);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Responsive */
        @media (max-width: 900px) {
          .finalists-grid {
            grid-template-columns: repeat(3, 1fr);
          }

          .rules-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .finalists-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .dealing-area {
            flex-wrap: wrap;
          }
        }
      `})]})}const l1=["If you could time travel, where would you go?","What is your biggest fear?","What's your most embarrassing college moment?","What would you do with a million dollars?","Describe your ideal weekend","What's a secret talent you have?","What's the worst advice you've ever received?","If you could have dinner with anyone, who would it be?","What's the most impulsive thing you've ever done?","What keeps you up at night?","What's your unpopular opinion?","Describe yourself in three words"],Fe={WAITING:"waiting",QUESTION:"question",ANSWERING:"answering",BETTING:"betting",REVEAL:"reveal",RESULTS:"results",GAMEOVER:"gameover"};function NC(){var Jt,Et,Ft,Gr,mn,vn,qa;const{state:e,updateChips:t,setRound3State:r,setPlayer:n}=Oi(),a=((Jt=e.player)==null?void 0:Jt.chatHistory)||["lol","idk man","thats crazy"],[s,l]=$.useState([{id:"1",name:((Et=e.player)==null?void 0:Et.name)||"You",chips:1e3,isYou:!0,chatHistory:a,avatar:"👤"},{id:"2",name:"Alex",chips:1e3,isYou:!1,chatHistory:["lol i hate mondays","bruh the wifi is so bad","anyone got notes?"],avatar:"🎮"},{id:"3",name:"Jordan",chips:1e3,isYou:!1,chatHistory:["Has anyone done the assignment?","I think the deadline is tomorrow","Let me know if you need help"],avatar:"📚"},{id:"4",name:"Sam",chips:1e3,isYou:!1,chatHistory:["yooo","nah im good","lets gooo","fr fr"],avatar:"⚡"},{id:"5",name:"Casey",chips:1e3,isYou:!1,chatHistory:["I was thinking we could study together","The library closes at 10pm","Sure, sounds good"],avatar:"🎯"},{id:"6",name:"Morgan",chips:1e3,isYou:!1,chatHistory:["idk man","whatever works","cool cool","bet"],avatar:"🌟"}]),[f,d]=$.useState(Fe.WAITING),[p,v]=$.useState(0),[u,h]=$.useState(0),[g,w]=$.useState(""),[x,b]=$.useState([]),[O,A]=$.useState(""),[E,k]=$.useState(""),[T,P]=$.useState([]),[N,M]=$.useState(!1),[R,Q]=$.useState(100),[F,B]=$.useState(null),[V,U]=$.useState({}),[Y,J]=$.useState(30),ee=$.useRef(null),[W,q]=$.useState(""),[G,I]=$.useState(!1),[z,se]=$.useState(!1),ue=s[u],he=ue==null?void 0:ue.isYou;$.useEffect(()=>(se(ey()),setTimeout(()=>je(),1500),()=>clearInterval(ee.current)),[]);function Se(){const ge=l1.filter(ke=>!x.includes(ke));return ge.length===0?l1[0]:ge[Math.floor(Math.random()*ge.length)]}function je(){Ye.play("suspense");const ge=Se();w(ge),b(ke=>[...ke,ge]),A(""),k(""),q(""),B(null),U({}),Q(100),M(!1),d(Fe.QUESTION),setTimeout(()=>{d(Fe.ANSWERING),Oe(30,()=>ae())},3e3)}function Oe(ge,ke){J(ge),clearInterval(ee.current),ee.current=setInterval(()=>{J(rt=>rt<=1?(clearInterval(ee.current),ke(),0):(rt<=5&&Ye.play("tick"),rt-1))},1e3)}async function ae(){clearInterval(ee.current),M(!0);const ge=he?W||"honestly idk lol":be();A(ge);let ke;z?ke=await SC(ue.chatHistory,g,ue.name):ke=Te(),k(ke),M(!1);const rt=Math.random()>.5?["human","clone"]:["clone","human"];P(rt),d(Fe.BETTING),Ye.play("cardFlip"),Oe(20,()=>Pe())}function be(){const ge=["honestly? probably failing this semester lmao","idk man its complicated","bruh dont even get me started","lol thats actually a good question","ngl i think about this a lot","wait why are you asking me this haha"];return ge[Math.floor(Math.random()*ge.length)]}function Te(){const ge=["I find this question quite intriguing and thought-provoking.","That's an interesting query that merits careful consideration.","I believe the answer to that would depend on various factors.","hmm thats a good one, let me think...","honestly idk lol","bruh thats deep"];return ge[Math.floor(Math.random()*ge.length)]}function ne(){if(!F||he)return;Ye.play("chipBet"),I(!0),setTimeout(()=>I(!1),500);const ge=s.find(ke=>ke.isYou);U(ke=>({...ke,[ge.id]:{answer:F,amount:R}})),qe()}function qe(){s.forEach(ge=>{ge.isYou||ge.id===ue.id||setTimeout(()=>{const ke=Math.random()>.5?"A":"B",rt=Math.floor(Math.random()*3+1)*100;U(Ut=>({...Ut,[ge.id]:{answer:ke,amount:Math.min(rt,ge.chips)}}))},Math.random()*3e3+1e3)})}function Pe(){clearInterval(ee.current),d(Fe.REVEAL),Ye.play("suspense"),setTimeout(()=>Ze(),3e3)}function Ze(){d(Fe.RESULTS);const ge=T[0]==="human"?"A":"B";l(ke=>{const rt=[...ke];let Ut=0;Object.entries(V).forEach(([za,Gn])=>{const ki=rt.findIndex($c=>$c.id===za);ki!==-1&&(Gn.answer===ge?(rt[ki].chips+=Gn.amount,Ye.play("chipWin")):(rt[ki].chips-=Gn.amount,Ut+=Gn.amount,Ye.play("chipLose")))});const Wt=rt.findIndex(za=>za.id===ue.id);return Wt!==-1&&(rt[Wt].chips+=Ut),rt}),setTimeout(()=>{const ke=p+1;ke>=6?d(Fe.GAMEOVER):(v(ke),h((u+1)%s.length),je())},5e3)}const Je=T[0]==="human"?O:E,ct=T[1]==="human"?O:E,wt=T[0]==="human"?"A":"B",sr=(ge,ke)=>{const rt=ge/ke*Math.PI+Math.PI;return{left:`${50+42*Math.cos(rt)}%`,top:`${50+35*Math.sin(rt)}%`}};return S.jsxs("div",{className:"poker-page",children:[S.jsxs("div",{className:"casino-bg",children:[S.jsx("div",{className:"spotlight spotlight-1"}),S.jsx("div",{className:"spotlight spotlight-2"})]}),S.jsxs("header",{className:"poker-header",children:[S.jsxs("div",{className:"header-left",children:[S.jsx("span",{className:"round-label",children:"ROUND"}),S.jsxs("span",{className:"round-value",children:[p+1,"/6"]})]}),S.jsxs("div",{className:"header-center",children:[S.jsx("h1",{children:"🎰 TURING POKER 🎰"}),z&&S.jsx("span",{className:"ai-indicator",children:"🤖 AI Active"})]}),S.jsxs("div",{className:"header-right",children:[S.jsx("span",{className:"timer-label",children:"TIME"}),S.jsxs("span",{className:`timer-value ${Y<=5?"danger":""}`,children:[Y,"s"]})]})]}),S.jsx("div",{className:"table-wrapper",children:S.jsxs("div",{className:"poker-table",children:[S.jsxs("div",{className:"table-felt",children:[S.jsxs("div",{className:"table-logo",children:[S.jsx("span",{className:"logo-text",children:"PROTOCOL"}),S.jsx("span",{className:"logo-subtitle",children:"IDENTITY"})]}),S.jsx("div",{className:"dealer-area",children:f!==Fe.WAITING&&f!==Fe.GAMEOVER&&S.jsxs("div",{className:"target-indicator",children:[S.jsx("span",{className:"target-crown",children:"👑"}),S.jsx("span",{className:"target-name",children:ue==null?void 0:ue.name}),S.jsx("span",{className:"target-label",children:"IN THE HOT SEAT"})]})}),f!==Fe.WAITING&&f!==Fe.GAMEOVER&&S.jsx("div",{className:"center-card",children:S.jsxs("div",{className:"question-card",children:[S.jsx("span",{className:"card-label",children:"THE QUESTION"}),S.jsxs("p",{className:"card-text",children:['"',g,'"']})]})}),s.map((ge,ke)=>{const rt=sr(ke,s.length),Ut=ge.id===(ue==null?void 0:ue.id),Wt=V[ge.id];return S.jsxs("div",{className:`player-seat ${Ut?"target":""} ${ge.isYou?"you":""}`,style:{left:rt.left,top:rt.top},children:[S.jsxs("div",{className:"seat-chip-stack",children:[S.jsx("span",{className:"chip-icon",children:"🪙"}),S.jsx("span",{className:"chip-count",children:ge.chips})]}),S.jsxs("div",{className:"seat-avatar",children:[ge.avatar,Ut&&S.jsx("span",{className:"crown-badge",children:"👑"})]}),S.jsxs("div",{className:"seat-name",children:[ge.name,ge.isYou&&S.jsx("span",{className:"you-tag",children:"YOU"})]}),Wt&&S.jsxs("div",{className:`bet-chip ${Wt.answer}`,children:[Wt.answer," • ",Wt.amount]})]},ge.id)})]}),S.jsx("div",{className:"table-rail"})]})}),S.jsxs("div",{className:"action-panel glass",children:[f===Fe.ANSWERING&&he&&S.jsxs("div",{className:"answer-section",children:[S.jsx("h3",{children:"🎤 YOUR TURN TO ANSWER"}),S.jsx("p",{className:"hint",children:"Pro tip: Write like a bot to trick them!"}),S.jsx("textarea",{value:W,onChange:ge=>q(ge.target.value),placeholder:"Type your answer...",maxLength:200,autoFocus:!0}),S.jsx("button",{className:"btn btn-primary",onClick:ae,disabled:!W.trim(),children:"LOCK IN ANSWER"})]}),f===Fe.ANSWERING&&!he&&S.jsxs("div",{className:"waiting-section",children:[S.jsx("div",{className:"pulse-loader"}),S.jsxs("p",{children:[ue==null?void 0:ue.name," is crafting their answer..."]})]}),N&&S.jsxs("div",{className:"waiting-section",children:[S.jsx("div",{className:"pulse-loader ai"}),S.jsx("p",{children:"🤖 AI Clone is thinking..."})]}),(f===Fe.BETTING||f===Fe.REVEAL||f===Fe.RESULTS)&&!N&&S.jsxs("div",{className:"betting-section",children:[S.jsxs("div",{className:"answer-cards",children:[S.jsxs("button",{className:`answer-card card-a ${F==="A"?"selected":""} ${f===Fe.RESULTS?wt==="A"?"correct":"wrong":""}`,onClick:()=>f===Fe.BETTING&&!he&&B("A"),disabled:f!==Fe.BETTING||he,children:[S.jsx("span",{className:"card-badge",children:"A"}),S.jsx("p",{className:"card-answer",children:Je||"..."}),f===Fe.RESULTS&&S.jsx("span",{className:`reveal-tag ${wt==="A"?"human":"clone"}`,children:wt==="A"?"👤 HUMAN":"🤖 CLONE"})]}),S.jsx("div",{className:"vs-badge",children:"VS"}),S.jsxs("button",{className:`answer-card card-b ${F==="B"?"selected":""} ${f===Fe.RESULTS?wt==="B"?"correct":"wrong":""}`,onClick:()=>f===Fe.BETTING&&!he&&B("B"),disabled:f!==Fe.BETTING||he,children:[S.jsx("span",{className:"card-badge",children:"B"}),S.jsx("p",{className:"card-answer",children:ct||"..."}),f===Fe.RESULTS&&S.jsx("span",{className:`reveal-tag ${wt==="B"?"human":"clone"}`,children:wt==="B"?"👤 HUMAN":"🤖 CLONE"})]})]}),f===Fe.BETTING&&!he&&S.jsxs("div",{className:"bet-controls",children:[S.jsxs("div",{className:"bet-slider-row",children:[S.jsx("span",{className:"bet-label",children:"BET AMOUNT"}),S.jsxs("div",{className:"slider-container",children:[S.jsxs("span",{className:"bet-value",children:["🪙 ",R]}),S.jsx("input",{type:"range",min:100,max:((Ft=s.find(ge=>ge.isYou))==null?void 0:Ft.chips)||1e3,step:100,value:R,onChange:ge=>Q(Number(ge.target.value))})]})]}),S.jsx("button",{className:`btn btn-primary bet-button ${G?"chip-fly":""}`,onClick:ne,disabled:!F||V[(Gr=s.find(ge=>ge.isYou))==null?void 0:Gr.id],children:V[(mn=s.find(ge=>ge.isYou))==null?void 0:mn.id]?`✓ BET LOCKED ON ${V[(vn=s.find(ge=>ge.isYou))==null?void 0:vn.id].answer}`:`PLACE ${R} ON ${F||"?"}`})]}),f===Fe.BETTING&&he&&S.jsxs("div",{className:"target-message",children:[S.jsx("span",{className:"icon",children:"🎭"}),S.jsx("p",{children:"You're the target. Watch them squirm."})]}),f===Fe.REVEAL&&S.jsxs("div",{className:"reveal-message",children:[S.jsx("div",{className:"reveal-spinner"}),S.jsx("p",{children:"REVEALING THE TRUTH..."})]})]}),f===Fe.GAMEOVER&&S.jsxs("div",{className:"gameover-section",children:[S.jsx("h2",{children:"🏆 GAME OVER"}),S.jsx("div",{className:"final-leaderboard",children:[...s].sort((ge,ke)=>ke.chips-ge.chips).map((ge,ke)=>S.jsxs("div",{className:`leaderboard-row ${ke===0?"winner":""}`,children:[S.jsx("span",{className:"rank",children:ke===0?"👑":`#${ke+1}`}),S.jsx("span",{className:"name",children:ge.name}),S.jsxs("span",{className:"chips",children:["🪙 ",ge.chips]})]},ge.id))}),S.jsxs("p",{className:"winner-title",children:[S.jsx("strong",{children:(qa=s.sort((ge,ke)=>ke.chips-ge.chips)[0])==null?void 0:qa.name})," is",S.jsx("span",{className:"gold",children:" THE UNHACKABLE HUMAN"})]})]})]}),S.jsx("style",{children:`
        .poker-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: linear-gradient(180deg, #0d0d1a 0%, #1a0a0a 50%, #0d0d1a 100%);
          position: relative;
          overflow: hidden;
        }

        .casino-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .spotlight {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.15;
        }

        .spotlight-1 {
          background: radial-gradient(circle, #ffd700 0%, transparent 70%);
          top: -200px;
          left: 20%;
          animation: float 8s ease-in-out infinite;
        }

        .spotlight-2 {
          background: radial-gradient(circle, #ff4444 0%, transparent 70%);
          bottom: -200px;
          right: 20%;
          animation: float 8s ease-in-out infinite reverse;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(30px); }
        }

        .poker-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          background: rgba(0, 0, 0, 0.5);
          border-bottom: 2px solid var(--gold);
          position: relative;
          z-index: 10;
        }

        .header-left, .header-right {
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 80px;
        }

        .round-label, .timer-label {
          font-size: 0.65rem;
          color: var(--text-muted);
          letter-spacing: 0.15em;
        }

        .round-value, .timer-value {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 900;
          color: var(--gold);
        }

        .timer-value.danger {
          color: var(--neon-red);
          animation: pulse 0.5s infinite;
        }

        .header-center {
          text-align: center;
        }

        .header-center h1 {
          font-size: 1.75rem;
          letter-spacing: 0.1em;
          text-shadow: 0 0 30px var(--gold-glow);
        }

        .ai-indicator {
          display: inline-block;
          margin-top: 0.25rem;
          padding: 0.2rem 0.5rem;
          background: var(--neon-green);
          color: var(--bg-void);
          font-size: 0.6rem;
          font-weight: 700;
          border-radius: var(--radius-sm);
        }

        .table-wrapper {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          position: relative;
          z-index: 5;
        }

        .poker-table {
          position: relative;
          width: min(800px, 90vw);
          height: min(450px, 55vh);
        }

        .table-felt {
          position: absolute;
          inset: 0;
          background: 
            radial-gradient(ellipse at center, #1a5c3a 0%, #0d3d24 60%, #072818 100%);
          border-radius: 50%;
          border: 12px solid #2d1810;
          box-shadow: 
            inset 0 0 60px rgba(0, 0, 0, 0.5),
            0 0 0 4px #8b4513,
            0 0 0 8px #5c3317,
            0 20px 60px rgba(0, 0, 0, 0.8);
          overflow: visible;
        }

        .table-rail {
          position: absolute;
          inset: -20px;
          border-radius: 50%;
          border: 20px solid;
          border-color: #3d2817 #5c3a24 #2d1810 #4a2f1c;
          pointer-events: none;
        }

        .table-logo {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          opacity: 0.15;
        }

        .logo-text {
          display: block;
          font-family: var(--font-display);
          font-size: 2.5rem;
          font-weight: 900;
          color: var(--gold);
          letter-spacing: 0.2em;
        }

        .logo-subtitle {
          font-family: var(--font-display);
          font-size: 1.25rem;
          color: var(--gold);
          letter-spacing: 0.3em;
        }

        .dealer-area {
          position: absolute;
          top: 15%;
          left: 50%;
          transform: translateX(-50%);
        }

        .target-indicator {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0.75rem 2rem;
          background: rgba(0, 0, 0, 0.6);
          border: 2px solid var(--gold);
          border-radius: var(--radius-xl);
          animation: glow 2s ease-in-out infinite;
        }

        @keyframes glow {
          0%, 100% { box-shadow: 0 0 10px var(--gold-glow); }
          50% { box-shadow: 0 0 25px var(--gold-glow); }
        }

        .target-crown {
          font-size: 1.5rem;
        }

        .target-name {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--gold);
        }

        .target-label {
          font-size: 0.6rem;
          color: var(--text-muted);
          letter-spacing: 0.2em;
        }

        .center-card {
          position: absolute;
          top: 35%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 5;
        }

        .question-card {
          padding: 1rem 2rem;
          background: rgba(0, 0, 0, 0.8);
          border: 1px solid var(--border-gold);
          border-radius: var(--radius-md);
          text-align: center;
          max-width: 350px;
        }

        .card-label {
          display: block;
          font-size: 0.6rem;
          color: var(--text-muted);
          letter-spacing: 0.15em;
          margin-bottom: 0.5rem;
        }

        .card-text {
          font-size: 1rem;
          font-style: italic;
          color: var(--text-primary);
          margin: 0;
        }

        .player-seat {
          position: absolute;
          transform: translate(-50%, -50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
          z-index: 10;
        }

        .seat-chip-stack {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.25rem 0.5rem;
          background: rgba(0, 0, 0, 0.7);
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
        }

        .chip-icon {
          font-size: 0.875rem;
        }

        .chip-count {
          font-family: var(--font-display);
          font-weight: 700;
          color: var(--gold);
        }

        .seat-avatar {
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #2a2a3a 0%, #1a1a25 100%);
          border: 3px solid var(--border-subtle);
          border-radius: 50%;
          font-size: 1.5rem;
          position: relative;
          transition: all 0.3s ease;
        }

        .player-seat.target .seat-avatar {
          border-color: var(--gold);
          box-shadow: 0 0 20px var(--gold-glow);
        }

        .player-seat.you .seat-avatar {
          border-color: var(--neon-cyan);
          box-shadow: 0 0 15px rgba(0, 245, 255, 0.3);
        }

        .crown-badge {
          position: absolute;
          top: -8px;
          right: -8px;
          font-size: 1rem;
        }

        .seat-name {
          font-size: 0.75rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .you-tag {
          font-size: 0.5rem;
          padding: 0.1rem 0.3rem;
          background: var(--neon-cyan);
          color: var(--bg-void);
          border-radius: var(--radius-sm);
          font-weight: 700;
        }

        .bet-chip {
          position: absolute;
          bottom: -25px;
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-sm);
          font-size: 0.6rem;
          font-weight: 700;
          white-space: nowrap;
        }

        .bet-chip.A {
          background: var(--neon-cyan);
          color: var(--bg-void);
        }

        .bet-chip.B {
          background: var(--neon-pink);
          color: white;
        }

        .action-panel {
          position: relative;
          z-index: 20;
          padding: 1.5rem;
          margin: 0 1rem 1rem;
          border-top: 2px solid var(--gold);
        }

        .answer-section, .waiting-section, .betting-section, .gameover-section {
          text-align: center;
        }

        .answer-section h3 {
          margin-bottom: 0.5rem;
        }

        .answer-section .hint {
          color: var(--text-muted);
          font-size: 0.875rem;
          margin-bottom: 1rem;
        }

        .answer-section textarea {
          width: 100%;
          max-width: 500px;
          height: 80px;
          resize: none;
          margin-bottom: 1rem;
        }

        .waiting-section {
          padding: 1rem;
        }

        .pulse-loader {
          width: 50px;
          height: 50px;
          border: 4px solid var(--border-subtle);
          border-top-color: var(--gold);
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 1rem;
        }

        .pulse-loader.ai {
          border-top-color: var(--neon-green);
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .answer-cards {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .answer-card {
          flex: 1;
          max-width: 280px;
          padding: 1.25rem;
          background: var(--bg-card);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          text-align: left;
        }

        .answer-card:hover:not(:disabled) {
          transform: translateY(-4px);
        }

        .answer-card.card-a:hover:not(:disabled),
        .answer-card.card-a.selected {
          border-color: var(--neon-cyan);
          box-shadow: 0 0 20px rgba(0, 245, 255, 0.3);
        }

        .answer-card.card-b:hover:not(:disabled),
        .answer-card.card-b.selected {
          border-color: var(--neon-pink);
          box-shadow: 0 0 20px rgba(255, 0, 170, 0.3);
        }

        .answer-card.correct {
          border-color: var(--neon-green) !important;
          box-shadow: 0 0 30px rgba(0, 255, 136, 0.4) !important;
        }

        .answer-card.wrong {
          border-color: var(--neon-red) !important;
          opacity: 0.6;
        }

        .card-badge {
          display: inline-block;
          width: 28px;
          height: 28px;
          line-height: 28px;
          text-align: center;
          font-family: var(--font-display);
          font-weight: 900;
          border-radius: 50%;
          margin-bottom: 0.75rem;
        }

        .card-a .card-badge {
          background: var(--neon-cyan);
          color: var(--bg-void);
        }

        .card-b .card-badge {
          background: var(--neon-pink);
          color: white;
        }

        .card-answer {
          font-size: 1rem;
          line-height: 1.5;
          margin: 0;
          min-height: 48px;
        }

        .reveal-tag {
          position: absolute;
          top: -10px;
          right: 1rem;
          padding: 0.3rem 0.75rem;
          border-radius: var(--radius-xl);
          font-size: 0.7rem;
          font-weight: 700;
        }

        .reveal-tag.human {
          background: var(--neon-green);
          color: var(--bg-void);
        }

        .reveal-tag.clone {
          background: var(--neon-red);
          color: white;
        }

        .vs-badge {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 900;
          color: var(--text-muted);
          padding: 0.5rem;
        }

        .bet-controls {
          max-width: 400px;
          margin: 0 auto;
        }

        .bet-slider-row {
          margin-bottom: 1rem;
        }

        .bet-label {
          display: block;
          font-size: 0.7rem;
          color: var(--text-muted);
          letter-spacing: 0.1em;
          margin-bottom: 0.5rem;
        }

        .slider-container {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .bet-value {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--gold);
          min-width: 80px;
        }

        .slider-container input[type="range"] {
          flex: 1;
          height: 8px;
          -webkit-appearance: none;
          background: linear-gradient(90deg, var(--neon-cyan), var(--neon-pink));
          border-radius: 4px;
          outline: none;
        }

        .slider-container input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 20px;
          height: 20px;
          background: var(--gold);
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 10px var(--gold-glow);
        }

        .bet-button {
          width: 100%;
        }

        .bet-button.chip-fly {
          animation: chipFly 0.5s ease;
        }

        @keyframes chipFly {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }

        .target-message, .reveal-message {
          padding: 1rem;
        }

        .target-message .icon {
          font-size: 2rem;
          display: block;
          margin-bottom: 0.5rem;
        }

        .reveal-spinner {
          width: 60px;
          height: 60px;
          border: 4px solid var(--border-subtle);
          border-top-color: var(--gold);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          margin: 0 auto 1rem;
        }

        .gameover-section h2 {
          font-size: 2rem;
          margin-bottom: 1.5rem;
        }

        .final-leaderboard {
          max-width: 400px;
          margin: 0 auto 1.5rem;
        }

        .leaderboard-row {
          display: flex;
          align-items: center;
          padding: 0.75rem 1rem;
          background: var(--bg-card);
          border-radius: var(--radius-md);
          margin-bottom: 0.5rem;
        }

        .leaderboard-row.winner {
          background: linear-gradient(135deg, rgba(255, 215, 0, 0.2), transparent);
          border: 2px solid var(--gold);
        }

        .leaderboard-row .rank {
          width: 40px;
          font-family: var(--font-display);
          font-weight: 700;
          color: var(--gold);
        }

        .leaderboard-row .name {
          flex: 1;
          font-weight: 600;
        }

        .leaderboard-row .chips {
          font-family: var(--font-display);
          color: var(--gold);
        }

        .winner-title {
          font-size: 1.25rem;
        }

        .winner-title .gold {
          color: var(--gold);
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        @media (max-width: 768px) {
          .poker-table {
            width: 95vw;
            height: 300px;
          }

          .seat-avatar {
            width: 40px;
            height: 40px;
            font-size: 1.25rem;
          }

          .answer-cards {
            flex-direction: column;
          }

          .answer-card {
            max-width: 100%;
          }

          .vs-badge {
            padding: 0.25rem;
          }
        }
      `})]})}function CC(){return S.jsxs(Jg,{children:[S.jsx(kr,{index:!0,element:S.jsx(kC,{})}),S.jsx(kr,{path:"table",element:S.jsx(NC,{})})]})}function IC(){const{state:e}=Oi(),[t,r]=$.useState(0),[n,a]=$.useState(!1),[s,l]=$.useState(!1),[f,d]=$.useState(""),[p,v]=$.useState("unchecked"),[u,h]=$.useState(!1);$.useEffect(()=>{h(ey())},[]);const g=[{id:1,name:"Uncanny Gauntlet",emoji:"🎯",status:"ready",participants:150},{id:2,name:"Dead Internet",emoji:"🌐",status:"waiting",participants:75},{id:3,name:"Turing Poker",emoji:"🃏",status:"waiting",participants:6}],w=()=>{a(!n),Ye.play(n?"wrong":"suspense")},x=()=>{t<2&&(r(t+1),Ye.play("cardFlip"))},b=async()=>{if(!f.trim())return;v("checking"),bC(f.trim()),await OC()?(v("success"),h(!0),Ye.play("correct"),setTimeout(()=>l(!1),1500)):(v("error"),Ye.play("wrong"))};return S.jsxs("div",{className:"admin-page",children:[S.jsx("div",{className:"admin-bg",children:S.jsx("div",{className:"grid-pattern"})}),S.jsxs("header",{className:"admin-header",children:[S.jsxs("div",{className:"header-left",children:[S.jsx("h1",{children:"🎛️ EVENT CONTROL"}),S.jsx("span",{className:"subtitle",children:"PROTOCOL: IDENTITY"})]}),S.jsxs("div",{className:`live-indicator ${n?"active":""}`,children:[S.jsx("span",{className:"dot"}),S.jsx("span",{className:"status",children:n?"LIVE":"STANDBY"})]})]}),S.jsxs("div",{className:"admin-content",children:[S.jsxs("section",{className:`ai-panel glass ${u?"active":"warning"}`,children:[S.jsxs("div",{className:"panel-header",children:[S.jsxs("div",{className:"ai-status",children:[S.jsx("span",{className:"ai-icon",children:u?"🤖":"⚠️"}),S.jsxs("div",{className:"ai-info",children:[S.jsx("strong",{children:u?"AI SYSTEM ONLINE":"AI NOT CONFIGURED"}),S.jsx("span",{className:"ai-detail",children:u?"GPT-4o connected • Saboteur + Clone active":"Using fallback responses"})]})]}),S.jsx("button",{className:"btn btn-ghost btn-sm",onClick:()=>l(!s),children:u?"⚙️ Reconfigure":"🔑 Setup API"})]}),s&&S.jsxs("div",{className:"api-setup",children:[S.jsx("p",{className:"setup-hint",children:"Enter your OpenAI API key to enable real AI responses."}),S.jsxs("div",{className:"input-row",children:[S.jsx("input",{type:"password",value:f,onChange:O=>d(O.target.value),placeholder:"sk-proj-...",autoComplete:"off"}),S.jsx("button",{className:`btn ${p==="success"?"btn-success":p==="error"?"btn-danger":"btn-primary"}`,onClick:b,disabled:!f.trim()||p==="checking",children:p==="checking"?S.jsx("span",{className:"spinner spinner-sm"}):p==="success"?"✅":p==="error"?"❌":"Test"})]}),p==="error"&&S.jsx("p",{className:"error-msg",children:"❌ Connection failed. Check your API key."}),p==="success"&&S.jsx("p",{className:"success-msg",children:"✅ Connected to OpenAI!"})]})]}),S.jsxs("section",{className:"control-panel glass-strong",children:[S.jsxs("h2",{children:[S.jsx("span",{className:"section-icon",children:"🎮"}),"MASTER CONTROLS"]}),S.jsxs("div",{className:"control-grid",children:[S.jsxs("button",{className:`control-btn ${n?"danger":"primary"}`,onClick:w,children:[S.jsx("span",{className:"control-icon",children:n?"⏹️":"▶️"}),S.jsx("span",{className:"control-text",children:n?"END EVENT":"START EVENT"})]}),S.jsxs("button",{className:"control-btn secondary",onClick:x,children:[S.jsx("span",{className:"control-icon",children:"⏭️"}),S.jsx("span",{className:"control-text",children:"FORCE NEXT"})]}),S.jsxs("button",{className:"control-btn ghost",children:[S.jsx("span",{className:"control-icon",children:"🔄"}),S.jsx("span",{className:"control-text",children:"RESET ALL"})]})]})]}),S.jsxs("section",{className:"rounds-panel",children:[S.jsxs("h2",{children:[S.jsx("span",{className:"section-icon",children:"📊"}),"ROUND STATUS"]}),S.jsx("div",{className:"rounds-list",children:g.map((O,A)=>S.jsxs("div",{className:`round-row ${A===t?"active":""} ${A<t?"complete":""}`,children:[S.jsx("div",{className:"round-icon",children:O.emoji}),S.jsxs("div",{className:"round-info",children:[S.jsx("span",{className:"round-name",children:O.name}),S.jsxs("span",{className:"round-number",children:["Round ",O.id]})]}),S.jsx("div",{className:"round-meta",children:S.jsxs("span",{className:"participants",children:["👥 ",O.participants]})}),S.jsx("div",{className:"round-status",children:S.jsx("span",{className:`status-badge ${A===t?"live":A<t?"done":"waiting"}`,children:A===t?"🔴 LIVE":A<t?"✅ DONE":"⏳ WAITING"})}),S.jsx("div",{className:"round-actions",children:A===t&&S.jsx("button",{className:"btn btn-primary btn-sm",children:"Control"})})]},O.id))})]}),S.jsx("section",{className:"stats-section",children:S.jsxs("div",{className:"stats-grid",children:[S.jsxs("div",{className:"stat-card glass",children:[S.jsx("span",{className:"stat-icon",children:"👥"}),S.jsx("span",{className:"stat-value",children:"247"}),S.jsx("span",{className:"stat-label",children:"Total Players"})]}),S.jsxs("div",{className:"stat-card glass",children:[S.jsx("span",{className:"stat-icon",children:"🚪"}),S.jsx("span",{className:"stat-value",children:"8"}),S.jsx("span",{className:"stat-label",children:"Active Rooms"})]}),S.jsxs("div",{className:"stat-card glass",children:[S.jsx("span",{className:"stat-icon",children:"💰"}),S.jsx("span",{className:"stat-value",children:"$4.20"}),S.jsx("span",{className:"stat-label",children:"API Cost"})]}),S.jsxs("div",{className:`stat-card glass ${u?"success":"warning"}`,children:[S.jsx("span",{className:"stat-icon",children:u?"🤖":"⚠️"}),S.jsx("span",{className:"stat-value",children:u?"ON":"OFF"}),S.jsx("span",{className:"stat-label",children:"AI Status"})]})]})}),S.jsxs("section",{className:"links-section",children:[S.jsxs("a",{href:"/spectator",target:"_blank",className:"quick-link spectator",children:[S.jsx("span",{className:"link-icon",children:"📺"}),S.jsx("span",{className:"link-text",children:"Open Big Screen"}),S.jsx("span",{className:"link-arrow",children:"→"})]}),S.jsxs("a",{href:"/",target:"_blank",className:"quick-link player",children:[S.jsx("span",{className:"link-icon",children:"🎮"}),S.jsx("span",{className:"link-text",children:"Player View"}),S.jsx("span",{className:"link-arrow",children:"→"})]})]})]}),S.jsx("style",{children:`
        .admin-page {
          min-height: 100vh;
          padding: 2rem;
          position: relative;
          background: linear-gradient(180deg, #0a0a12 0%, #0d0d1a 100%);
        }

        .admin-bg {
          position: fixed;
          inset: 0;
          pointer-events: none;
        }

        .grid-pattern {
          position: absolute;
          inset: 0;
          background-image: 
            repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(255, 215, 0, 0.02) 50px, rgba(255, 215, 0, 0.02) 51px),
            repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(255, 215, 0, 0.02) 50px, rgba(255, 215, 0, 0.02) 51px);
        }

        .admin-content {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          z-index: 10;
        }

        /* Header */
        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--border-subtle);
        }

        .admin-header h1 {
          font-size: 1.5rem;
          margin-bottom: 0.25rem;
        }

        .subtitle {
          font-size: 0.75rem;
          color: var(--text-muted);
          letter-spacing: 0.2em;
        }

        .live-indicator {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1.5rem;
          background: var(--bg-card);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-full);
          font-family: var(--font-display);
          font-size: 0.875rem;
        }

        .live-indicator.active {
          border-color: var(--neon-red);
          box-shadow: 0 0 30px var(--neon-red-glow);
        }

        .live-indicator .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--text-muted);
        }

        .live-indicator.active .dot {
          background: var(--neon-red);
          animation: livePulse 1s ease-in-out infinite;
        }

        @keyframes livePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }

        .live-indicator .status {
          color: var(--text-muted);
        }

        .live-indicator.active .status {
          color: var(--neon-red);
        }

        /* AI Panel */
        .ai-panel {
          padding: 1.5rem;
          margin-bottom: 1.5rem;
          border: 2px solid var(--border-subtle);
          transition: all var(--transition-smooth);
        }

        .ai-panel.active {
          border-color: var(--neon-green);
          box-shadow: 0 0 20px rgba(0, 255, 136, 0.1);
        }

        .ai-panel.warning {
          border-color: var(--gold);
          box-shadow: 0 0 20px rgba(255, 215, 0, 0.1);
        }

        .panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .ai-status {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .ai-icon {
          font-size: 2.5rem;
        }

        .ai-info strong {
          display: block;
          font-size: 1rem;
          margin-bottom: 0.25rem;
        }

        .ai-panel.active .ai-info strong {
          color: var(--neon-green);
        }

        .ai-detail {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .api-setup {
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-subtle);
        }

        .setup-hint {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .input-row {
          display: flex;
          gap: 0.75rem;
        }

        .input-row input {
          flex: 1;
        }

        .error-msg {
          color: var(--neon-red);
          font-size: 0.875rem;
          margin-top: 0.75rem;
        }

        .success-msg {
          color: var(--neon-green);
          font-size: 0.875rem;
          margin-top: 0.75rem;
        }

        /* Control Panel */
        .control-panel {
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .control-panel h2, .rounds-panel h2 {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1rem;
          color: var(--gold);
          margin-bottom: 1.25rem;
        }

        .section-icon {
          font-size: 1.25rem;
        }

        .control-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        .control-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          padding: 1.5rem 1rem;
          background: var(--bg-card);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all var(--transition-smooth);
        }

        .control-btn .control-icon {
          font-size: 2rem;
        }

        .control-btn .control-text {
          font-family: var(--font-display);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--text-secondary);
        }

        .control-btn.primary {
          border-color: var(--neon-green);
        }

        .control-btn.primary:hover {
          background: rgba(0, 255, 136, 0.1);
          box-shadow: 0 0 30px var(--neon-green-glow);
        }

        .control-btn.danger {
          border-color: var(--neon-red);
        }

        .control-btn.danger:hover {
          background: rgba(255, 51, 102, 0.1);
          box-shadow: 0 0 30px var(--neon-red-glow);
        }

        .control-btn.secondary {
          border-color: var(--gold);
        }

        .control-btn.secondary:hover {
          background: rgba(255, 215, 0, 0.1);
          box-shadow: 0 0 30px var(--gold-glow);
        }

        .control-btn.ghost:hover {
          border-color: var(--text-muted);
          background: var(--bg-elevated);
        }

        /* Rounds Panel */
        .rounds-panel {
          margin-bottom: 1.5rem;
        }

        .rounds-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .round-row {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem;
          background: var(--bg-card);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          transition: all var(--transition-smooth);
        }

        .round-row.active {
          border-color: var(--neon-red);
          background: rgba(255, 51, 102, 0.05);
          box-shadow: 0 0 20px rgba(255, 51, 102, 0.2);
        }

        .round-row.complete {
          opacity: 0.5;
        }

        .round-icon {
          font-size: 2rem;
        }

        .round-info {
          flex: 1;
        }

        .round-name {
          display: block;
          font-weight: 700;
          font-size: 1rem;
          margin-bottom: 0.25rem;
        }

        .round-number {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .round-meta {
          min-width: 80px;
        }

        .participants {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .status-badge {
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          font-family: var(--font-display);
          font-size: 0.7rem;
          font-weight: 700;
        }

        .status-badge.live {
          background: var(--neon-red);
          color: white;
          animation: livePulse 1s infinite;
        }

        .status-badge.done {
          background: var(--neon-green);
          color: var(--bg-void);
        }

        .status-badge.waiting {
          background: var(--bg-elevated);
          color: var(--text-muted);
        }

        .round-actions {
          min-width: 100px;
          text-align: right;
        }

        /* Stats */
        .stats-section {
          margin-bottom: 1.5rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }

        .stat-card {
          padding: 1.5rem;
          text-align: center;
          border: 1px solid var(--border-subtle);
          transition: all var(--transition-smooth);
        }

        .stat-card:hover {
          border-color: var(--gold);
          transform: translateY(-4px);
        }

        .stat-card.success {
          border-color: var(--neon-green);
        }

        .stat-card.warning {
          border-color: var(--gold);
        }

        .stat-icon {
          font-size: 2rem;
          display: block;
          margin-bottom: 0.75rem;
        }

        .stat-value {
          display: block;
          font-family: var(--font-display);
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--gold);
          margin-bottom: 0.25rem;
        }

        .stat-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        /* Quick Links */
        .links-section {
          display: flex;
          gap: 1rem;
        }

        .quick-link {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem 1.5rem;
          background: var(--bg-card);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          text-decoration: none;
          transition: all var(--transition-smooth);
        }

        .quick-link:hover {
          transform: translateX(8px);
        }

        .quick-link.spectator {
          border-color: var(--neon-pink);
        }

        .quick-link.spectator:hover {
          box-shadow: 0 0 30px var(--neon-pink-glow);
        }

        .quick-link.player {
          border-color: var(--neon-cyan);
        }

        .quick-link.player:hover {
          box-shadow: 0 0 30px var(--neon-cyan-glow);
        }

        .link-icon {
          font-size: 2rem;
        }

        .link-text {
          flex: 1;
          font-family: var(--font-display);
          font-weight: 700;
          color: var(--text-primary);
        }

        .link-arrow {
          font-size: 1.5rem;
          color: var(--text-muted);
          transition: transform var(--transition-fast);
        }

        .quick-link:hover .link-arrow {
          transform: translateX(5px);
        }

        /* Responsive */
        @media (max-width: 900px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .control-grid {
            grid-template-columns: 1fr;
          }

          .round-row {
            flex-wrap: wrap;
          }

          .round-meta, .round-actions {
            width: 100%;
            text-align: left;
          }
        }

        @media (max-width: 600px) {
          .admin-header {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }

          .links-section {
            flex-direction: column;
          }
        }

        .btn-success {
          background: var(--neon-green);
          color: var(--bg-void);
        }

        .btn-sm {
          padding: 0.625rem 1rem;
          font-size: 0.75rem;
        }
      `})]})}function rP(e){var t,r,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var a=e.length;for(t=0;t<a;t++)e[t]&&(r=rP(e[t]))&&(n&&(n+=" "),n+=r)}else for(r in e)e[r]&&(n&&(n+=" "),n+=r);return n}function Re(){for(var e,t,r=0,n="",a=arguments.length;r<a;r++)(e=arguments[r])&&(t=rP(e))&&(n&&(n+=" "),n+=t);return n}var Id,u1;function Zt(){if(u1)return Id;u1=1;var e=Array.isArray;return Id=e,Id}var Md,c1;function nP(){if(c1)return Md;c1=1;var e=typeof nn=="object"&&nn&&nn.Object===Object&&nn;return Md=e,Md}var Rd,f1;function Hr(){if(f1)return Rd;f1=1;var e=nP(),t=typeof self=="object"&&self&&self.Object===Object&&self,r=e||t||Function("return this")();return Rd=r,Rd}var $d,d1;function Ts(){if(d1)return $d;d1=1;var e=Hr(),t=e.Symbol;return $d=t,$d}var Dd,p1;function MC(){if(p1)return Dd;p1=1;var e=Ts(),t=Object.prototype,r=t.hasOwnProperty,n=t.toString,a=e?e.toStringTag:void 0;function s(l){var f=r.call(l,a),d=l[a];try{l[a]=void 0;var p=!0}catch{}var v=n.call(l);return p&&(f?l[a]=d:delete l[a]),v}return Dd=s,Dd}var Ld,h1;function RC(){if(h1)return Ld;h1=1;var e=Object.prototype,t=e.toString;function r(n){return t.call(n)}return Ld=r,Ld}var Bd,m1;function dn(){if(m1)return Bd;m1=1;var e=Ts(),t=MC(),r=RC(),n="[object Null]",a="[object Undefined]",s=e?e.toStringTag:void 0;function l(f){return f==null?f===void 0?a:n:s&&s in Object(f)?t(f):r(f)}return Bd=l,Bd}var qd,v1;function pn(){if(v1)return qd;v1=1;function e(t){return t!=null&&typeof t=="object"}return qd=e,qd}var zd,g1;function Ma(){if(g1)return zd;g1=1;var e=dn(),t=pn(),r="[object Symbol]";function n(a){return typeof a=="symbol"||t(a)&&e(a)==r}return zd=n,zd}var Fd,y1;function ry(){if(y1)return Fd;y1=1;var e=Zt(),t=Ma(),r=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,n=/^\w*$/;function a(s,l){if(e(s))return!1;var f=typeof s;return f=="number"||f=="symbol"||f=="boolean"||s==null||t(s)?!0:n.test(s)||!r.test(s)||l!=null&&s in Object(l)}return Fd=a,Fd}var Ud,b1;function zn(){if(b1)return Ud;b1=1;function e(t){var r=typeof t;return t!=null&&(r=="object"||r=="function")}return Ud=e,Ud}var Wd,x1;function ny(){if(x1)return Wd;x1=1;var e=dn(),t=zn(),r="[object AsyncFunction]",n="[object Function]",a="[object GeneratorFunction]",s="[object Proxy]";function l(f){if(!t(f))return!1;var d=e(f);return d==n||d==a||d==r||d==s}return Wd=l,Wd}var Hd,w1;function $C(){if(w1)return Hd;w1=1;var e=Hr(),t=e["__core-js_shared__"];return Hd=t,Hd}var Gd,_1;function DC(){if(_1)return Gd;_1=1;var e=$C(),t=(function(){var n=/[^.]+$/.exec(e&&e.keys&&e.keys.IE_PROTO||"");return n?"Symbol(src)_1."+n:""})();function r(n){return!!t&&t in n}return Gd=r,Gd}var Vd,S1;function iP(){if(S1)return Vd;S1=1;var e=Function.prototype,t=e.toString;function r(n){if(n!=null){try{return t.call(n)}catch{}try{return n+""}catch{}}return""}return Vd=r,Vd}var Yd,O1;function LC(){if(O1)return Yd;O1=1;var e=ny(),t=DC(),r=zn(),n=iP(),a=/[\\^$.*+?()[\]{}|]/g,s=/^\[object .+?Constructor\]$/,l=Function.prototype,f=Object.prototype,d=l.toString,p=f.hasOwnProperty,v=RegExp("^"+d.call(p).replace(a,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function u(h){if(!r(h)||t(h))return!1;var g=e(h)?v:s;return g.test(n(h))}return Yd=u,Yd}var Kd,A1;function BC(){if(A1)return Kd;A1=1;function e(t,r){return t==null?void 0:t[r]}return Kd=e,Kd}var Xd,T1;function Ai(){if(T1)return Xd;T1=1;var e=LC(),t=BC();function r(n,a){var s=t(n,a);return e(s)?s:void 0}return Xd=r,Xd}var Qd,P1;function tc(){if(P1)return Qd;P1=1;var e=Ai(),t=e(Object,"create");return Qd=t,Qd}var Zd,E1;function qC(){if(E1)return Zd;E1=1;var e=tc();function t(){this.__data__=e?e(null):{},this.size=0}return Zd=t,Zd}var Jd,j1;function zC(){if(j1)return Jd;j1=1;function e(t){var r=this.has(t)&&delete this.__data__[t];return this.size-=r?1:0,r}return Jd=e,Jd}var ep,k1;function FC(){if(k1)return ep;k1=1;var e=tc(),t="__lodash_hash_undefined__",r=Object.prototype,n=r.hasOwnProperty;function a(s){var l=this.__data__;if(e){var f=l[s];return f===t?void 0:f}return n.call(l,s)?l[s]:void 0}return ep=a,ep}var tp,N1;function UC(){if(N1)return tp;N1=1;var e=tc(),t=Object.prototype,r=t.hasOwnProperty;function n(a){var s=this.__data__;return e?s[a]!==void 0:r.call(s,a)}return tp=n,tp}var rp,C1;function WC(){if(C1)return rp;C1=1;var e=tc(),t="__lodash_hash_undefined__";function r(n,a){var s=this.__data__;return this.size+=this.has(n)?0:1,s[n]=e&&a===void 0?t:a,this}return rp=r,rp}var np,I1;function HC(){if(I1)return np;I1=1;var e=qC(),t=zC(),r=FC(),n=UC(),a=WC();function s(l){var f=-1,d=l==null?0:l.length;for(this.clear();++f<d;){var p=l[f];this.set(p[0],p[1])}}return s.prototype.clear=e,s.prototype.delete=t,s.prototype.get=r,s.prototype.has=n,s.prototype.set=a,np=s,np}var ip,M1;function GC(){if(M1)return ip;M1=1;function e(){this.__data__=[],this.size=0}return ip=e,ip}var ap,R1;function iy(){if(R1)return ap;R1=1;function e(t,r){return t===r||t!==t&&r!==r}return ap=e,ap}var op,$1;function rc(){if($1)return op;$1=1;var e=iy();function t(r,n){for(var a=r.length;a--;)if(e(r[a][0],n))return a;return-1}return op=t,op}var sp,D1;function VC(){if(D1)return sp;D1=1;var e=rc(),t=Array.prototype,r=t.splice;function n(a){var s=this.__data__,l=e(s,a);if(l<0)return!1;var f=s.length-1;return l==f?s.pop():r.call(s,l,1),--this.size,!0}return sp=n,sp}var lp,L1;function YC(){if(L1)return lp;L1=1;var e=rc();function t(r){var n=this.__data__,a=e(n,r);return a<0?void 0:n[a][1]}return lp=t,lp}var up,B1;function KC(){if(B1)return up;B1=1;var e=rc();function t(r){return e(this.__data__,r)>-1}return up=t,up}var cp,q1;function XC(){if(q1)return cp;q1=1;var e=rc();function t(r,n){var a=this.__data__,s=e(a,r);return s<0?(++this.size,a.push([r,n])):a[s][1]=n,this}return cp=t,cp}var fp,z1;function nc(){if(z1)return fp;z1=1;var e=GC(),t=VC(),r=YC(),n=KC(),a=XC();function s(l){var f=-1,d=l==null?0:l.length;for(this.clear();++f<d;){var p=l[f];this.set(p[0],p[1])}}return s.prototype.clear=e,s.prototype.delete=t,s.prototype.get=r,s.prototype.has=n,s.prototype.set=a,fp=s,fp}var dp,F1;function ay(){if(F1)return dp;F1=1;var e=Ai(),t=Hr(),r=e(t,"Map");return dp=r,dp}var pp,U1;function QC(){if(U1)return pp;U1=1;var e=HC(),t=nc(),r=ay();function n(){this.size=0,this.__data__={hash:new e,map:new(r||t),string:new e}}return pp=n,pp}var hp,W1;function ZC(){if(W1)return hp;W1=1;function e(t){var r=typeof t;return r=="string"||r=="number"||r=="symbol"||r=="boolean"?t!=="__proto__":t===null}return hp=e,hp}var mp,H1;function ic(){if(H1)return mp;H1=1;var e=ZC();function t(r,n){var a=r.__data__;return e(n)?a[typeof n=="string"?"string":"hash"]:a.map}return mp=t,mp}var vp,G1;function JC(){if(G1)return vp;G1=1;var e=ic();function t(r){var n=e(this,r).delete(r);return this.size-=n?1:0,n}return vp=t,vp}var gp,V1;function eI(){if(V1)return gp;V1=1;var e=ic();function t(r){return e(this,r).get(r)}return gp=t,gp}var yp,Y1;function tI(){if(Y1)return yp;Y1=1;var e=ic();function t(r){return e(this,r).has(r)}return yp=t,yp}var bp,K1;function rI(){if(K1)return bp;K1=1;var e=ic();function t(r,n){var a=e(this,r),s=a.size;return a.set(r,n),this.size+=a.size==s?0:1,this}return bp=t,bp}var xp,X1;function oy(){if(X1)return xp;X1=1;var e=QC(),t=JC(),r=eI(),n=tI(),a=rI();function s(l){var f=-1,d=l==null?0:l.length;for(this.clear();++f<d;){var p=l[f];this.set(p[0],p[1])}}return s.prototype.clear=e,s.prototype.delete=t,s.prototype.get=r,s.prototype.has=n,s.prototype.set=a,xp=s,xp}var wp,Q1;function aP(){if(Q1)return wp;Q1=1;var e=oy(),t="Expected a function";function r(n,a){if(typeof n!="function"||a!=null&&typeof a!="function")throw new TypeError(t);var s=function(){var l=arguments,f=a?a.apply(this,l):l[0],d=s.cache;if(d.has(f))return d.get(f);var p=n.apply(this,l);return s.cache=d.set(f,p)||d,p};return s.cache=new(r.Cache||e),s}return r.Cache=e,wp=r,wp}var _p,Z1;function nI(){if(Z1)return _p;Z1=1;var e=aP(),t=500;function r(n){var a=e(n,function(l){return s.size===t&&s.clear(),l}),s=a.cache;return a}return _p=r,_p}var Sp,J1;function iI(){if(J1)return Sp;J1=1;var e=nI(),t=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,r=/\\(\\)?/g,n=e(function(a){var s=[];return a.charCodeAt(0)===46&&s.push(""),a.replace(t,function(l,f,d,p){s.push(d?p.replace(r,"$1"):f||l)}),s});return Sp=n,Sp}var Op,ew;function sy(){if(ew)return Op;ew=1;function e(t,r){for(var n=-1,a=t==null?0:t.length,s=Array(a);++n<a;)s[n]=r(t[n],n,t);return s}return Op=e,Op}var Ap,tw;function aI(){if(tw)return Ap;tw=1;var e=Ts(),t=sy(),r=Zt(),n=Ma(),a=e?e.prototype:void 0,s=a?a.toString:void 0;function l(f){if(typeof f=="string")return f;if(r(f))return t(f,l)+"";if(n(f))return s?s.call(f):"";var d=f+"";return d=="0"&&1/f==-1/0?"-0":d}return Ap=l,Ap}var Tp,rw;function oP(){if(rw)return Tp;rw=1;var e=aI();function t(r){return r==null?"":e(r)}return Tp=t,Tp}var Pp,nw;function sP(){if(nw)return Pp;nw=1;var e=Zt(),t=ry(),r=iI(),n=oP();function a(s,l){return e(s)?s:t(s,l)?[s]:r(n(s))}return Pp=a,Pp}var Ep,iw;function ac(){if(iw)return Ep;iw=1;var e=Ma();function t(r){if(typeof r=="string"||e(r))return r;var n=r+"";return n=="0"&&1/r==-1/0?"-0":n}return Ep=t,Ep}var jp,aw;function ly(){if(aw)return jp;aw=1;var e=sP(),t=ac();function r(n,a){a=e(a,n);for(var s=0,l=a.length;n!=null&&s<l;)n=n[t(a[s++])];return s&&s==l?n:void 0}return jp=r,jp}var kp,ow;function lP(){if(ow)return kp;ow=1;var e=ly();function t(r,n,a){var s=r==null?void 0:e(r,n);return s===void 0?a:s}return kp=t,kp}var oI=lP();const yr=He(oI);var Np,sw;function sI(){if(sw)return Np;sw=1;function e(t){return t==null}return Np=e,Np}var lI=sI();const $e=He(lI);var Cp,lw;function uI(){if(lw)return Cp;lw=1;var e=dn(),t=Zt(),r=pn(),n="[object String]";function a(s){return typeof s=="string"||!t(s)&&r(s)&&e(s)==n}return Cp=a,Cp}var cI=uI();const bi=He(cI);var fI=ny();const Ne=He(fI);var dI=zn();const Ra=He(dI);var Ip={exports:{}},De={};/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uw;function pI(){if(uw)return De;uw=1;var e=Symbol.for("react.element"),t=Symbol.for("react.portal"),r=Symbol.for("react.fragment"),n=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),s=Symbol.for("react.provider"),l=Symbol.for("react.context"),f=Symbol.for("react.server_context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),v=Symbol.for("react.suspense_list"),u=Symbol.for("react.memo"),h=Symbol.for("react.lazy"),g=Symbol.for("react.offscreen"),w;w=Symbol.for("react.module.reference");function x(b){if(typeof b=="object"&&b!==null){var O=b.$$typeof;switch(O){case e:switch(b=b.type,b){case r:case a:case n:case p:case v:return b;default:switch(b=b&&b.$$typeof,b){case f:case l:case d:case h:case u:case s:return b;default:return O}}case t:return O}}}return De.ContextConsumer=l,De.ContextProvider=s,De.Element=e,De.ForwardRef=d,De.Fragment=r,De.Lazy=h,De.Memo=u,De.Portal=t,De.Profiler=a,De.StrictMode=n,De.Suspense=p,De.SuspenseList=v,De.isAsyncMode=function(){return!1},De.isConcurrentMode=function(){return!1},De.isContextConsumer=function(b){return x(b)===l},De.isContextProvider=function(b){return x(b)===s},De.isElement=function(b){return typeof b=="object"&&b!==null&&b.$$typeof===e},De.isForwardRef=function(b){return x(b)===d},De.isFragment=function(b){return x(b)===r},De.isLazy=function(b){return x(b)===h},De.isMemo=function(b){return x(b)===u},De.isPortal=function(b){return x(b)===t},De.isProfiler=function(b){return x(b)===a},De.isStrictMode=function(b){return x(b)===n},De.isSuspense=function(b){return x(b)===p},De.isSuspenseList=function(b){return x(b)===v},De.isValidElementType=function(b){return typeof b=="string"||typeof b=="function"||b===r||b===a||b===n||b===p||b===v||b===g||typeof b=="object"&&b!==null&&(b.$$typeof===h||b.$$typeof===u||b.$$typeof===s||b.$$typeof===l||b.$$typeof===d||b.$$typeof===w||b.getModuleId!==void 0)},De.typeOf=x,De}var cw;function hI(){return cw||(cw=1,Ip.exports=pI()),Ip.exports}var mI=hI(),Mp,fw;function uP(){if(fw)return Mp;fw=1;var e=dn(),t=pn(),r="[object Number]";function n(a){return typeof a=="number"||t(a)&&e(a)==r}return Mp=n,Mp}var Rp,dw;function vI(){if(dw)return Rp;dw=1;var e=uP();function t(r){return e(r)&&r!=+r}return Rp=t,Rp}var gI=vI();const Ps=He(gI);var yI=uP();const bI=He(yI);var Cr=function(t){return t===0?0:t>0?1:-1},ci=function(t){return bi(t)&&t.indexOf("%")===t.length-1},ce=function(t){return bI(t)&&!Ps(t)},xI=function(t){return $e(t)},yt=function(t){return ce(t)||bi(t)},wI=0,oc=function(t){var r=++wI;return"".concat(t||"").concat(r)},xi=function(t,r){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1;if(!ce(t)&&!bi(t))return n;var s;if(ci(t)){var l=t.indexOf("%");s=r*parseFloat(t.slice(0,l))/100}else s=+t;return Ps(s)&&(s=n),a&&s>r&&(s=r),s},ia=function(t){if(!t)return null;var r=Object.keys(t);return r&&r.length?t[r[0]]:null},_I=function(t){if(!Array.isArray(t))return!1;for(var r=t.length,n={},a=0;a<r;a++)if(!n[t[a]])n[t[a]]=!0;else return!0;return!1},ta=function(t,r){return ce(t)&&ce(r)?function(n){return t+n*(r-t)}:function(){return r}};function Rv(e,t,r){return!e||!e.length?null:e.find(function(n){return n&&(typeof t=="function"?t(n):yr(n,t))===r})}var SI=function(t,r){return ce(t)&&ce(r)?t-r:bi(t)&&bi(r)?t.localeCompare(r):t instanceof Date&&r instanceof Date?t.getTime()-r.getTime():String(t).localeCompare(String(r))};function la(e,t){for(var r in e)if({}.hasOwnProperty.call(e,r)&&(!{}.hasOwnProperty.call(t,r)||e[r]!==t[r]))return!1;for(var n in t)if({}.hasOwnProperty.call(t,n)&&!{}.hasOwnProperty.call(e,n))return!1;return!0}function $v(e){"@babel/helpers - typeof";return $v=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},$v(e)}var OI=["viewBox","children"],AI=["aria-activedescendant","aria-atomic","aria-autocomplete","aria-busy","aria-checked","aria-colcount","aria-colindex","aria-colspan","aria-controls","aria-current","aria-describedby","aria-details","aria-disabled","aria-errormessage","aria-expanded","aria-flowto","aria-haspopup","aria-hidden","aria-invalid","aria-keyshortcuts","aria-label","aria-labelledby","aria-level","aria-live","aria-modal","aria-multiline","aria-multiselectable","aria-orientation","aria-owns","aria-placeholder","aria-posinset","aria-pressed","aria-readonly","aria-relevant","aria-required","aria-roledescription","aria-rowcount","aria-rowindex","aria-rowspan","aria-selected","aria-setsize","aria-sort","aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext","className","color","height","id","lang","max","media","method","min","name","style","target","width","role","tabIndex","accentHeight","accumulate","additive","alignmentBaseline","allowReorder","alphabetic","amplitude","arabicForm","ascent","attributeName","attributeType","autoReverse","azimuth","baseFrequency","baselineShift","baseProfile","bbox","begin","bias","by","calcMode","capHeight","clip","clipPath","clipPathUnits","clipRule","colorInterpolation","colorInterpolationFilters","colorProfile","colorRendering","contentScriptType","contentStyleType","cursor","cx","cy","d","decelerate","descent","diffuseConstant","direction","display","divisor","dominantBaseline","dur","dx","dy","edgeMode","elevation","enableBackground","end","exponent","externalResourcesRequired","fill","fillOpacity","fillRule","filter","filterRes","filterUnits","floodColor","floodOpacity","focusable","fontFamily","fontSize","fontSizeAdjust","fontStretch","fontStyle","fontVariant","fontWeight","format","from","fx","fy","g1","g2","glyphName","glyphOrientationHorizontal","glyphOrientationVertical","glyphRef","gradientTransform","gradientUnits","hanging","horizAdvX","horizOriginX","href","ideographic","imageRendering","in2","in","intercept","k1","k2","k3","k4","k","kernelMatrix","kernelUnitLength","kerning","keyPoints","keySplines","keyTimes","lengthAdjust","letterSpacing","lightingColor","limitingConeAngle","local","markerEnd","markerHeight","markerMid","markerStart","markerUnits","markerWidth","mask","maskContentUnits","maskUnits","mathematical","mode","numOctaves","offset","opacity","operator","order","orient","orientation","origin","overflow","overlinePosition","overlineThickness","paintOrder","panose1","pathLength","patternContentUnits","patternTransform","patternUnits","pointerEvents","pointsAtX","pointsAtY","pointsAtZ","preserveAlpha","preserveAspectRatio","primitiveUnits","r","radius","refX","refY","renderingIntent","repeatCount","repeatDur","requiredExtensions","requiredFeatures","restart","result","rotate","rx","ry","seed","shapeRendering","slope","spacing","specularConstant","specularExponent","speed","spreadMethod","startOffset","stdDeviation","stemh","stemv","stitchTiles","stopColor","stopOpacity","strikethroughPosition","strikethroughThickness","string","stroke","strokeDasharray","strokeDashoffset","strokeLinecap","strokeLinejoin","strokeMiterlimit","strokeOpacity","strokeWidth","surfaceScale","systemLanguage","tableValues","targetX","targetY","textAnchor","textDecoration","textLength","textRendering","to","transform","u1","u2","underlinePosition","underlineThickness","unicode","unicodeBidi","unicodeRange","unitsPerEm","vAlphabetic","values","vectorEffect","version","vertAdvY","vertOriginX","vertOriginY","vHanging","vIdeographic","viewTarget","visibility","vMathematical","widths","wordSpacing","writingMode","x1","x2","x","xChannelSelector","xHeight","xlinkActuate","xlinkArcrole","xlinkHref","xlinkRole","xlinkShow","xlinkTitle","xlinkType","xmlBase","xmlLang","xmlns","xmlnsXlink","xmlSpace","y1","y2","y","yChannelSelector","z","zoomAndPan","ref","key","angle"],pw=["points","pathLength"],$p={svg:OI,polygon:pw,polyline:pw},uy=["dangerouslySetInnerHTML","onCopy","onCopyCapture","onCut","onCutCapture","onPaste","onPasteCapture","onCompositionEnd","onCompositionEndCapture","onCompositionStart","onCompositionStartCapture","onCompositionUpdate","onCompositionUpdateCapture","onFocus","onFocusCapture","onBlur","onBlurCapture","onChange","onChangeCapture","onBeforeInput","onBeforeInputCapture","onInput","onInputCapture","onReset","onResetCapture","onSubmit","onSubmitCapture","onInvalid","onInvalidCapture","onLoad","onLoadCapture","onError","onErrorCapture","onKeyDown","onKeyDownCapture","onKeyPress","onKeyPressCapture","onKeyUp","onKeyUpCapture","onAbort","onAbortCapture","onCanPlay","onCanPlayCapture","onCanPlayThrough","onCanPlayThroughCapture","onDurationChange","onDurationChangeCapture","onEmptied","onEmptiedCapture","onEncrypted","onEncryptedCapture","onEnded","onEndedCapture","onLoadedData","onLoadedDataCapture","onLoadedMetadata","onLoadedMetadataCapture","onLoadStart","onLoadStartCapture","onPause","onPauseCapture","onPlay","onPlayCapture","onPlaying","onPlayingCapture","onProgress","onProgressCapture","onRateChange","onRateChangeCapture","onSeeked","onSeekedCapture","onSeeking","onSeekingCapture","onStalled","onStalledCapture","onSuspend","onSuspendCapture","onTimeUpdate","onTimeUpdateCapture","onVolumeChange","onVolumeChangeCapture","onWaiting","onWaitingCapture","onAuxClick","onAuxClickCapture","onClick","onClickCapture","onContextMenu","onContextMenuCapture","onDoubleClick","onDoubleClickCapture","onDrag","onDragCapture","onDragEnd","onDragEndCapture","onDragEnter","onDragEnterCapture","onDragExit","onDragExitCapture","onDragLeave","onDragLeaveCapture","onDragOver","onDragOverCapture","onDragStart","onDragStartCapture","onDrop","onDropCapture","onMouseDown","onMouseDownCapture","onMouseEnter","onMouseLeave","onMouseMove","onMouseMoveCapture","onMouseOut","onMouseOutCapture","onMouseOver","onMouseOverCapture","onMouseUp","onMouseUpCapture","onSelect","onSelectCapture","onTouchCancel","onTouchCancelCapture","onTouchEnd","onTouchEndCapture","onTouchMove","onTouchMoveCapture","onTouchStart","onTouchStartCapture","onPointerDown","onPointerDownCapture","onPointerMove","onPointerMoveCapture","onPointerUp","onPointerUpCapture","onPointerCancel","onPointerCancelCapture","onPointerEnter","onPointerEnterCapture","onPointerLeave","onPointerLeaveCapture","onPointerOver","onPointerOverCapture","onPointerOut","onPointerOutCapture","onGotPointerCapture","onGotPointerCaptureCapture","onLostPointerCapture","onLostPointerCaptureCapture","onScroll","onScrollCapture","onWheel","onWheelCapture","onAnimationStart","onAnimationStartCapture","onAnimationEnd","onAnimationEndCapture","onAnimationIteration","onAnimationIterationCapture","onTransitionEnd","onTransitionEndCapture"],tu=function(t,r){if(!t||typeof t=="function"||typeof t=="boolean")return null;var n=t;if($.isValidElement(t)&&(n=t.props),!Ra(n))return null;var a={};return Object.keys(n).forEach(function(s){uy.includes(s)&&(a[s]=r||function(l){return n[s](n,l)})}),a},TI=function(t,r,n){return function(a){return t(r,n,a),null}},ru=function(t,r,n){if(!Ra(t)||$v(t)!=="object")return null;var a=null;return Object.keys(t).forEach(function(s){var l=t[s];uy.includes(s)&&typeof l=="function"&&(a||(a={}),a[s]=TI(l,r,n))}),a},PI=["children"],EI=["children"];function hw(e,t){if(e==null)return{};var r=jI(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function jI(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}var mw={click:"onClick",mousedown:"onMouseDown",mouseup:"onMouseUp",mouseover:"onMouseOver",mousemove:"onMouseMove",mouseout:"onMouseOut",mouseenter:"onMouseEnter",mouseleave:"onMouseLeave",touchcancel:"onTouchCancel",touchend:"onTouchEnd",touchmove:"onTouchMove",touchstart:"onTouchStart",contextmenu:"onContextMenu",dblclick:"onDoubleClick"},sn=function(t){return typeof t=="string"?t:t?t.displayName||t.name||"Component":""},vw=null,Dp=null,cy=function e(t){if(t===vw&&Array.isArray(Dp))return Dp;var r=[];return $.Children.forEach(t,function(n){$e(n)||(mI.isFragment(n)?r=r.concat(e(n.props.children)):r.push(n))}),Dp=r,vw=t,r};function Ir(e,t){var r=[],n=[];return Array.isArray(t)?n=t.map(function(a){return sn(a)}):n=[sn(t)],cy(e).forEach(function(a){var s=yr(a,"type.displayName")||yr(a,"type.name");n.indexOf(s)!==-1&&r.push(a)}),r}function ar(e,t){var r=Ir(e,t);return r&&r[0]}var gw=function(t){if(!t||!t.props)return!1;var r=t.props,n=r.width,a=r.height;return!(!ce(n)||n<=0||!ce(a)||a<=0)},kI=["a","altGlyph","altGlyphDef","altGlyphItem","animate","animateColor","animateMotion","animateTransform","circle","clipPath","color-profile","cursor","defs","desc","ellipse","feBlend","feColormatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","font","font-face","font-face-format","font-face-name","font-face-url","foreignObject","g","glyph","glyphRef","hkern","image","line","lineGradient","marker","mask","metadata","missing-glyph","mpath","path","pattern","polygon","polyline","radialGradient","rect","script","set","stop","style","svg","switch","symbol","text","textPath","title","tref","tspan","use","view","vkern"],NI=function(t){return t&&t.type&&bi(t.type)&&kI.indexOf(t.type)>=0},CI=function(t,r,n,a){var s,l=(s=$p==null?void 0:$p[a])!==null&&s!==void 0?s:[];return r.startsWith("data-")||!Ne(t)&&(a&&l.includes(r)||AI.includes(r))||n&&uy.includes(r)},Be=function(t,r,n){if(!t||typeof t=="function"||typeof t=="boolean")return null;var a=t;if($.isValidElement(t)&&(a=t.props),!Ra(a))return null;var s={};return Object.keys(a).forEach(function(l){var f;CI((f=a)===null||f===void 0?void 0:f[l],l,r,n)&&(s[l]=a[l])}),s},Dv=function e(t,r){if(t===r)return!0;var n=$.Children.count(t);if(n!==$.Children.count(r))return!1;if(n===0)return!0;if(n===1)return yw(Array.isArray(t)?t[0]:t,Array.isArray(r)?r[0]:r);for(var a=0;a<n;a++){var s=t[a],l=r[a];if(Array.isArray(s)||Array.isArray(l)){if(!e(s,l))return!1}else if(!yw(s,l))return!1}return!0},yw=function(t,r){if($e(t)&&$e(r))return!0;if(!$e(t)&&!$e(r)){var n=t.props||{},a=n.children,s=hw(n,PI),l=r.props||{},f=l.children,d=hw(l,EI);return a&&f?la(s,d)&&Dv(a,f):!a&&!f?la(s,d):!1}return!1},bw=function(t,r){var n=[],a={};return cy(t).forEach(function(s,l){if(NI(s))n.push(s);else if(s){var f=sn(s.type),d=r[f]||{},p=d.handler,v=d.once;if(p&&(!v||!a[f])){var u=p(s,f,l);n.push(u),a[f]=!0}}}),n},II=function(t){var r=t&&t.type;return r&&mw[r]?mw[r]:null},MI=function(t,r){return cy(r).indexOf(t)},RI=["children","width","height","viewBox","className","style","title","desc"];function Lv(){return Lv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Lv.apply(this,arguments)}function $I(e,t){if(e==null)return{};var r=DI(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function DI(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}function Bv(e){var t=e.children,r=e.width,n=e.height,a=e.viewBox,s=e.className,l=e.style,f=e.title,d=e.desc,p=$I(e,RI),v=a||{width:r,height:n,x:0,y:0},u=Re("recharts-surface",s);return X.createElement("svg",Lv({},Be(p,!0,"svg"),{className:u,width:r,height:n,style:l,viewBox:"".concat(v.x," ").concat(v.y," ").concat(v.width," ").concat(v.height)}),X.createElement("title",null,f),X.createElement("desc",null,d),t)}var LI=["children","className"];function qv(){return qv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},qv.apply(this,arguments)}function BI(e,t){if(e==null)return{};var r=qI(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function qI(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}var Tt=X.forwardRef(function(e,t){var r=e.children,n=e.className,a=BI(e,LI),s=Re("recharts-layer",n);return X.createElement("g",qv({className:s},Be(a,!0),{ref:t}),r)}),mi=function(t,r){for(var n=arguments.length,a=new Array(n>2?n-2:0),s=2;s<n;s++)a[s-2]=arguments[s]},Lp,xw;function zI(){if(xw)return Lp;xw=1;function e(t,r,n){var a=-1,s=t.length;r<0&&(r=-r>s?0:s+r),n=n>s?s:n,n<0&&(n+=s),s=r>n?0:n-r>>>0,r>>>=0;for(var l=Array(s);++a<s;)l[a]=t[a+r];return l}return Lp=e,Lp}var Bp,ww;function FI(){if(ww)return Bp;ww=1;var e=zI();function t(r,n,a){var s=r.length;return a=a===void 0?s:a,!n&&a>=s?r:e(r,n,a)}return Bp=t,Bp}var qp,_w;function cP(){if(_w)return qp;_w=1;var e="\\ud800-\\udfff",t="\\u0300-\\u036f",r="\\ufe20-\\ufe2f",n="\\u20d0-\\u20ff",a=t+r+n,s="\\ufe0e\\ufe0f",l="\\u200d",f=RegExp("["+l+e+a+s+"]");function d(p){return f.test(p)}return qp=d,qp}var zp,Sw;function UI(){if(Sw)return zp;Sw=1;function e(t){return t.split("")}return zp=e,zp}var Fp,Ow;function WI(){if(Ow)return Fp;Ow=1;var e="\\ud800-\\udfff",t="\\u0300-\\u036f",r="\\ufe20-\\ufe2f",n="\\u20d0-\\u20ff",a=t+r+n,s="\\ufe0e\\ufe0f",l="["+e+"]",f="["+a+"]",d="\\ud83c[\\udffb-\\udfff]",p="(?:"+f+"|"+d+")",v="[^"+e+"]",u="(?:\\ud83c[\\udde6-\\uddff]){2}",h="[\\ud800-\\udbff][\\udc00-\\udfff]",g="\\u200d",w=p+"?",x="["+s+"]?",b="(?:"+g+"(?:"+[v,u,h].join("|")+")"+x+w+")*",O=x+w+b,A="(?:"+[v+f+"?",f,u,h,l].join("|")+")",E=RegExp(d+"(?="+d+")|"+A+O,"g");function k(T){return T.match(E)||[]}return Fp=k,Fp}var Up,Aw;function HI(){if(Aw)return Up;Aw=1;var e=UI(),t=cP(),r=WI();function n(a){return t(a)?r(a):e(a)}return Up=n,Up}var Wp,Tw;function GI(){if(Tw)return Wp;Tw=1;var e=FI(),t=cP(),r=HI(),n=oP();function a(s){return function(l){l=n(l);var f=t(l)?r(l):void 0,d=f?f[0]:l.charAt(0),p=f?e(f,1).join(""):l.slice(1);return d[s]()+p}}return Wp=a,Wp}var Hp,Pw;function VI(){if(Pw)return Hp;Pw=1;var e=GI(),t=e("toUpperCase");return Hp=t,Hp}var YI=VI();const sc=He(YI);function Ve(e){return function(){return e}}const fP=Math.cos,nu=Math.sin,Mr=Math.sqrt,iu=Math.PI,lc=2*iu,zv=Math.PI,Fv=2*zv,li=1e-6,KI=Fv-li;function dP(e){this._+=e[0];for(let t=1,r=e.length;t<r;++t)this._+=arguments[t]+e[t]}function XI(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return dP;const r=10**t;return function(n){this._+=n[0];for(let a=1,s=n.length;a<s;++a)this._+=Math.round(arguments[a]*r)/r+n[a]}}class QI{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?dP:XI(t)}moveTo(t,r){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+r}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,r){this._append`L${this._x1=+t},${this._y1=+r}`}quadraticCurveTo(t,r,n,a){this._append`Q${+t},${+r},${this._x1=+n},${this._y1=+a}`}bezierCurveTo(t,r,n,a,s,l){this._append`C${+t},${+r},${+n},${+a},${this._x1=+s},${this._y1=+l}`}arcTo(t,r,n,a,s){if(t=+t,r=+r,n=+n,a=+a,s=+s,s<0)throw new Error(`negative radius: ${s}`);let l=this._x1,f=this._y1,d=n-t,p=a-r,v=l-t,u=f-r,h=v*v+u*u;if(this._x1===null)this._append`M${this._x1=t},${this._y1=r}`;else if(h>li)if(!(Math.abs(u*d-p*v)>li)||!s)this._append`L${this._x1=t},${this._y1=r}`;else{let g=n-l,w=a-f,x=d*d+p*p,b=g*g+w*w,O=Math.sqrt(x),A=Math.sqrt(h),E=s*Math.tan((zv-Math.acos((x+h-b)/(2*O*A)))/2),k=E/A,T=E/O;Math.abs(k-1)>li&&this._append`L${t+k*v},${r+k*u}`,this._append`A${s},${s},0,0,${+(u*g>v*w)},${this._x1=t+T*d},${this._y1=r+T*p}`}}arc(t,r,n,a,s,l){if(t=+t,r=+r,n=+n,l=!!l,n<0)throw new Error(`negative radius: ${n}`);let f=n*Math.cos(a),d=n*Math.sin(a),p=t+f,v=r+d,u=1^l,h=l?a-s:s-a;this._x1===null?this._append`M${p},${v}`:(Math.abs(this._x1-p)>li||Math.abs(this._y1-v)>li)&&this._append`L${p},${v}`,n&&(h<0&&(h=h%Fv+Fv),h>KI?this._append`A${n},${n},0,1,${u},${t-f},${r-d}A${n},${n},0,1,${u},${this._x1=p},${this._y1=v}`:h>li&&this._append`A${n},${n},0,${+(h>=zv)},${u},${this._x1=t+n*Math.cos(s)},${this._y1=r+n*Math.sin(s)}`)}rect(t,r,n,a){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+r}h${n=+n}v${+a}h${-n}Z`}toString(){return this._}}function fy(e){let t=3;return e.digits=function(r){if(!arguments.length)return t;if(r==null)t=null;else{const n=Math.floor(r);if(!(n>=0))throw new RangeError(`invalid digits: ${r}`);t=n}return e},()=>new QI(t)}function dy(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function pP(e){this._context=e}pP.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function uc(e){return new pP(e)}function hP(e){return e[0]}function mP(e){return e[1]}function vP(e,t){var r=Ve(!0),n=null,a=uc,s=null,l=fy(f);e=typeof e=="function"?e:e===void 0?hP:Ve(e),t=typeof t=="function"?t:t===void 0?mP:Ve(t);function f(d){var p,v=(d=dy(d)).length,u,h=!1,g;for(n==null&&(s=a(g=l())),p=0;p<=v;++p)!(p<v&&r(u=d[p],p,d))===h&&((h=!h)?s.lineStart():s.lineEnd()),h&&s.point(+e(u,p,d),+t(u,p,d));if(g)return s=null,g+""||null}return f.x=function(d){return arguments.length?(e=typeof d=="function"?d:Ve(+d),f):e},f.y=function(d){return arguments.length?(t=typeof d=="function"?d:Ve(+d),f):t},f.defined=function(d){return arguments.length?(r=typeof d=="function"?d:Ve(!!d),f):r},f.curve=function(d){return arguments.length?(a=d,n!=null&&(s=a(n)),f):a},f.context=function(d){return arguments.length?(d==null?n=s=null:s=a(n=d),f):n},f}function Fl(e,t,r){var n=null,a=Ve(!0),s=null,l=uc,f=null,d=fy(p);e=typeof e=="function"?e:e===void 0?hP:Ve(+e),t=typeof t=="function"?t:Ve(t===void 0?0:+t),r=typeof r=="function"?r:r===void 0?mP:Ve(+r);function p(u){var h,g,w,x=(u=dy(u)).length,b,O=!1,A,E=new Array(x),k=new Array(x);for(s==null&&(f=l(A=d())),h=0;h<=x;++h){if(!(h<x&&a(b=u[h],h,u))===O)if(O=!O)g=h,f.areaStart(),f.lineStart();else{for(f.lineEnd(),f.lineStart(),w=h-1;w>=g;--w)f.point(E[w],k[w]);f.lineEnd(),f.areaEnd()}O&&(E[h]=+e(b,h,u),k[h]=+t(b,h,u),f.point(n?+n(b,h,u):E[h],r?+r(b,h,u):k[h]))}if(A)return f=null,A+""||null}function v(){return vP().defined(a).curve(l).context(s)}return p.x=function(u){return arguments.length?(e=typeof u=="function"?u:Ve(+u),n=null,p):e},p.x0=function(u){return arguments.length?(e=typeof u=="function"?u:Ve(+u),p):e},p.x1=function(u){return arguments.length?(n=u==null?null:typeof u=="function"?u:Ve(+u),p):n},p.y=function(u){return arguments.length?(t=typeof u=="function"?u:Ve(+u),r=null,p):t},p.y0=function(u){return arguments.length?(t=typeof u=="function"?u:Ve(+u),p):t},p.y1=function(u){return arguments.length?(r=u==null?null:typeof u=="function"?u:Ve(+u),p):r},p.lineX0=p.lineY0=function(){return v().x(e).y(t)},p.lineY1=function(){return v().x(e).y(r)},p.lineX1=function(){return v().x(n).y(t)},p.defined=function(u){return arguments.length?(a=typeof u=="function"?u:Ve(!!u),p):a},p.curve=function(u){return arguments.length?(l=u,s!=null&&(f=l(s)),p):l},p.context=function(u){return arguments.length?(u==null?s=f=null:f=l(s=u),p):s},p}class gP{constructor(t,r){this._context=t,this._x=r}areaStart(){this._line=0}areaEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line}point(t,r){switch(t=+t,r=+r,this._point){case 0:{this._point=1,this._line?this._context.lineTo(t,r):this._context.moveTo(t,r);break}case 1:this._point=2;default:{this._x?this._context.bezierCurveTo(this._x0=(this._x0+t)/2,this._y0,this._x0,r,t,r):this._context.bezierCurveTo(this._x0,this._y0=(this._y0+r)/2,t,this._y0,t,r);break}}this._x0=t,this._y0=r}}function ZI(e){return new gP(e,!0)}function JI(e){return new gP(e,!1)}const py={draw(e,t){const r=Mr(t/iu);e.moveTo(r,0),e.arc(0,0,r,0,lc)}},eM={draw(e,t){const r=Mr(t/5)/2;e.moveTo(-3*r,-r),e.lineTo(-r,-r),e.lineTo(-r,-3*r),e.lineTo(r,-3*r),e.lineTo(r,-r),e.lineTo(3*r,-r),e.lineTo(3*r,r),e.lineTo(r,r),e.lineTo(r,3*r),e.lineTo(-r,3*r),e.lineTo(-r,r),e.lineTo(-3*r,r),e.closePath()}},yP=Mr(1/3),tM=yP*2,rM={draw(e,t){const r=Mr(t/tM),n=r*yP;e.moveTo(0,-r),e.lineTo(n,0),e.lineTo(0,r),e.lineTo(-n,0),e.closePath()}},nM={draw(e,t){const r=Mr(t),n=-r/2;e.rect(n,n,r,r)}},iM=.8908130915292852,bP=nu(iu/10)/nu(7*iu/10),aM=nu(lc/10)*bP,oM=-fP(lc/10)*bP,sM={draw(e,t){const r=Mr(t*iM),n=aM*r,a=oM*r;e.moveTo(0,-r),e.lineTo(n,a);for(let s=1;s<5;++s){const l=lc*s/5,f=fP(l),d=nu(l);e.lineTo(d*r,-f*r),e.lineTo(f*n-d*a,d*n+f*a)}e.closePath()}},Gp=Mr(3),lM={draw(e,t){const r=-Mr(t/(Gp*3));e.moveTo(0,r*2),e.lineTo(-Gp*r,-r),e.lineTo(Gp*r,-r),e.closePath()}},hr=-.5,mr=Mr(3)/2,Uv=1/Mr(12),uM=(Uv/2+1)*3,cM={draw(e,t){const r=Mr(t/uM),n=r/2,a=r*Uv,s=n,l=r*Uv+r,f=-s,d=l;e.moveTo(n,a),e.lineTo(s,l),e.lineTo(f,d),e.lineTo(hr*n-mr*a,mr*n+hr*a),e.lineTo(hr*s-mr*l,mr*s+hr*l),e.lineTo(hr*f-mr*d,mr*f+hr*d),e.lineTo(hr*n+mr*a,hr*a-mr*n),e.lineTo(hr*s+mr*l,hr*l-mr*s),e.lineTo(hr*f+mr*d,hr*d-mr*f),e.closePath()}};function fM(e,t){let r=null,n=fy(a);e=typeof e=="function"?e:Ve(e||py),t=typeof t=="function"?t:Ve(t===void 0?64:+t);function a(){let s;if(r||(r=s=n()),e.apply(this,arguments).draw(r,+t.apply(this,arguments)),s)return r=null,s+""||null}return a.type=function(s){return arguments.length?(e=typeof s=="function"?s:Ve(s),a):e},a.size=function(s){return arguments.length?(t=typeof s=="function"?s:Ve(+s),a):t},a.context=function(s){return arguments.length?(r=s??null,a):r},a}function au(){}function ou(e,t,r){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+r)/6)}function xP(e){this._context=e}xP.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:ou(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:ou(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function dM(e){return new xP(e)}function wP(e){this._context=e}wP.prototype={areaStart:au,areaEnd:au,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._y0=this._y1=this._y2=this._y3=this._y4=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x2,this._y2),this._context.closePath();break}case 2:{this._context.moveTo((this._x2+2*this._x3)/3,(this._y2+2*this._y3)/3),this._context.lineTo((this._x3+2*this._x2)/3,(this._y3+2*this._y2)/3),this._context.closePath();break}case 3:{this.point(this._x2,this._y2),this.point(this._x3,this._y3),this.point(this._x4,this._y4);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x2=e,this._y2=t;break;case 1:this._point=2,this._x3=e,this._y3=t;break;case 2:this._point=3,this._x4=e,this._y4=t,this._context.moveTo((this._x0+4*this._x1+e)/6,(this._y0+4*this._y1+t)/6);break;default:ou(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function pM(e){return new wP(e)}function _P(e){this._context=e}_P.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3;var r=(this._x0+4*this._x1+e)/6,n=(this._y0+4*this._y1+t)/6;this._line?this._context.lineTo(r,n):this._context.moveTo(r,n);break;case 3:this._point=4;default:ou(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function hM(e){return new _P(e)}function SP(e){this._context=e}SP.prototype={areaStart:au,areaEnd:au,lineStart:function(){this._point=0},lineEnd:function(){this._point&&this._context.closePath()},point:function(e,t){e=+e,t=+t,this._point?this._context.lineTo(e,t):(this._point=1,this._context.moveTo(e,t))}};function mM(e){return new SP(e)}function Ew(e){return e<0?-1:1}function jw(e,t,r){var n=e._x1-e._x0,a=t-e._x1,s=(e._y1-e._y0)/(n||a<0&&-0),l=(r-e._y1)/(a||n<0&&-0),f=(s*a+l*n)/(n+a);return(Ew(s)+Ew(l))*Math.min(Math.abs(s),Math.abs(l),.5*Math.abs(f))||0}function kw(e,t){var r=e._x1-e._x0;return r?(3*(e._y1-e._y0)/r-t)/2:t}function Vp(e,t,r){var n=e._x0,a=e._y0,s=e._x1,l=e._y1,f=(s-n)/3;e._context.bezierCurveTo(n+f,a+f*t,s-f,l-f*r,s,l)}function su(e){this._context=e}su.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Vp(this,this._t0,kw(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var r=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,Vp(this,kw(this,r=jw(this,e,t)),r);break;default:Vp(this,this._t0,r=jw(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=r}}};function OP(e){this._context=new AP(e)}(OP.prototype=Object.create(su.prototype)).point=function(e,t){su.prototype.point.call(this,t,e)};function AP(e){this._context=e}AP.prototype={moveTo:function(e,t){this._context.moveTo(t,e)},closePath:function(){this._context.closePath()},lineTo:function(e,t){this._context.lineTo(t,e)},bezierCurveTo:function(e,t,r,n,a,s){this._context.bezierCurveTo(t,e,n,r,s,a)}};function vM(e){return new su(e)}function gM(e){return new OP(e)}function TP(e){this._context=e}TP.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=[],this._y=[]},lineEnd:function(){var e=this._x,t=this._y,r=e.length;if(r)if(this._line?this._context.lineTo(e[0],t[0]):this._context.moveTo(e[0],t[0]),r===2)this._context.lineTo(e[1],t[1]);else for(var n=Nw(e),a=Nw(t),s=0,l=1;l<r;++s,++l)this._context.bezierCurveTo(n[0][s],a[0][s],n[1][s],a[1][s],e[l],t[l]);(this._line||this._line!==0&&r===1)&&this._context.closePath(),this._line=1-this._line,this._x=this._y=null},point:function(e,t){this._x.push(+e),this._y.push(+t)}};function Nw(e){var t,r=e.length-1,n,a=new Array(r),s=new Array(r),l=new Array(r);for(a[0]=0,s[0]=2,l[0]=e[0]+2*e[1],t=1;t<r-1;++t)a[t]=1,s[t]=4,l[t]=4*e[t]+2*e[t+1];for(a[r-1]=2,s[r-1]=7,l[r-1]=8*e[r-1]+e[r],t=1;t<r;++t)n=a[t]/s[t-1],s[t]-=n,l[t]-=n*l[t-1];for(a[r-1]=l[r-1]/s[r-1],t=r-2;t>=0;--t)a[t]=(l[t]-a[t+1])/s[t];for(s[r-1]=(e[r]+a[r-1])/2,t=0;t<r-1;++t)s[t]=2*e[t+1]-a[t+1];return[a,s]}function yM(e){return new TP(e)}function cc(e,t){this._context=e,this._t=t}cc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=this._y=NaN,this._point=0},lineEnd:function(){0<this._t&&this._t<1&&this._point===2&&this._context.lineTo(this._x,this._y),(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line>=0&&(this._t=1-this._t,this._line=1-this._line)},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:{if(this._t<=0)this._context.lineTo(this._x,t),this._context.lineTo(e,t);else{var r=this._x*(1-this._t)+e*this._t;this._context.lineTo(r,this._y),this._context.lineTo(r,t)}break}}this._x=e,this._y=t}};function bM(e){return new cc(e,.5)}function xM(e){return new cc(e,0)}function wM(e){return new cc(e,1)}function da(e,t){if((l=e.length)>1)for(var r=1,n,a,s=e[t[0]],l,f=s.length;r<l;++r)for(a=s,s=e[t[r]],n=0;n<f;++n)s[n][1]+=s[n][0]=isNaN(a[n][1])?a[n][0]:a[n][1]}function Wv(e){for(var t=e.length,r=new Array(t);--t>=0;)r[t]=t;return r}function _M(e,t){return e[t]}function SM(e){const t=[];return t.key=e,t}function OM(){var e=Ve([]),t=Wv,r=da,n=_M;function a(s){var l=Array.from(e.apply(this,arguments),SM),f,d=l.length,p=-1,v;for(const u of s)for(f=0,++p;f<d;++f)(l[f][p]=[0,+n(u,l[f].key,p,s)]).data=u;for(f=0,v=dy(t(l));f<d;++f)l[v[f]].index=f;return r(l,v),l}return a.keys=function(s){return arguments.length?(e=typeof s=="function"?s:Ve(Array.from(s)),a):e},a.value=function(s){return arguments.length?(n=typeof s=="function"?s:Ve(+s),a):n},a.order=function(s){return arguments.length?(t=s==null?Wv:typeof s=="function"?s:Ve(Array.from(s)),a):t},a.offset=function(s){return arguments.length?(r=s??da,a):r},a}function AM(e,t){if((n=e.length)>0){for(var r,n,a=0,s=e[0].length,l;a<s;++a){for(l=r=0;r<n;++r)l+=e[r][a][1]||0;if(l)for(r=0;r<n;++r)e[r][a][1]/=l}da(e,t)}}function TM(e,t){if((a=e.length)>0){for(var r=0,n=e[t[0]],a,s=n.length;r<s;++r){for(var l=0,f=0;l<a;++l)f+=e[l][r][1]||0;n[r][1]+=n[r][0]=-f/2}da(e,t)}}function PM(e,t){if(!(!((l=e.length)>0)||!((s=(a=e[t[0]]).length)>0))){for(var r=0,n=1,a,s,l;n<s;++n){for(var f=0,d=0,p=0;f<l;++f){for(var v=e[t[f]],u=v[n][1]||0,h=v[n-1][1]||0,g=(u-h)/2,w=0;w<f;++w){var x=e[t[w]],b=x[n][1]||0,O=x[n-1][1]||0;g+=b-O}d+=u,p+=g*u}a[n-1][1]+=a[n-1][0]=r,d&&(r-=p/d)}a[n-1][1]+=a[n-1][0]=r,da(e,t)}}function Wo(e){"@babel/helpers - typeof";return Wo=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Wo(e)}var EM=["type","size","sizeType"];function Hv(){return Hv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Hv.apply(this,arguments)}function Cw(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function Iw(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?Cw(Object(r),!0).forEach(function(n){jM(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):Cw(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function jM(e,t,r){return t=kM(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function kM(e){var t=NM(e,"string");return Wo(t)=="symbol"?t:t+""}function NM(e,t){if(Wo(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(Wo(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function CM(e,t){if(e==null)return{};var r=IM(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function IM(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}var PP={symbolCircle:py,symbolCross:eM,symbolDiamond:rM,symbolSquare:nM,symbolStar:sM,symbolTriangle:lM,symbolWye:cM},MM=Math.PI/180,RM=function(t){var r="symbol".concat(sc(t));return PP[r]||py},$M=function(t,r,n){if(r==="area")return t;switch(n){case"cross":return 5*t*t/9;case"diamond":return .5*t*t/Math.sqrt(3);case"square":return t*t;case"star":{var a=18*MM;return 1.25*t*t*(Math.tan(a)-Math.tan(a*2)*Math.pow(Math.tan(a),2))}case"triangle":return Math.sqrt(3)*t*t/4;case"wye":return(21-10*Math.sqrt(3))*t*t/8;default:return Math.PI*t*t/4}},DM=function(t,r){PP["symbol".concat(sc(t))]=r},hy=function(t){var r=t.type,n=r===void 0?"circle":r,a=t.size,s=a===void 0?64:a,l=t.sizeType,f=l===void 0?"area":l,d=CM(t,EM),p=Iw(Iw({},d),{},{type:n,size:s,sizeType:f}),v=function(){var b=RM(n),O=fM().type(b).size($M(s,f,n));return O()},u=p.className,h=p.cx,g=p.cy,w=Be(p,!0);return h===+h&&g===+g&&s===+s?X.createElement("path",Hv({},w,{className:Re("recharts-symbols",u),transform:"translate(".concat(h,", ").concat(g,")"),d:v()})):null};hy.registerSymbol=DM;function pa(e){"@babel/helpers - typeof";return pa=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},pa(e)}function Gv(){return Gv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Gv.apply(this,arguments)}function Mw(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function LM(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?Mw(Object(r),!0).forEach(function(n){Ho(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):Mw(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function BM(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function qM(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,jP(n.key),n)}}function zM(e,t,r){return t&&qM(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function FM(e,t,r){return t=lu(t),UM(e,EP()?Reflect.construct(t,r||[],lu(e).constructor):t.apply(e,r))}function UM(e,t){if(t&&(pa(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return WM(e)}function WM(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function EP(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(EP=function(){return!!e})()}function lu(e){return lu=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},lu(e)}function HM(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Vv(e,t)}function Vv(e,t){return Vv=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Vv(e,t)}function Ho(e,t,r){return t=jP(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function jP(e){var t=GM(e,"string");return pa(t)=="symbol"?t:t+""}function GM(e,t){if(pa(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(pa(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}var vr=32,my=(function(e){function t(){return BM(this,t),FM(this,t,arguments)}return HM(t,e),zM(t,[{key:"renderIcon",value:function(n){var a=this.props.inactiveColor,s=vr/2,l=vr/6,f=vr/3,d=n.inactive?a:n.color;if(n.type==="plainline")return X.createElement("line",{strokeWidth:4,fill:"none",stroke:d,strokeDasharray:n.payload.strokeDasharray,x1:0,y1:s,x2:vr,y2:s,className:"recharts-legend-icon"});if(n.type==="line")return X.createElement("path",{strokeWidth:4,fill:"none",stroke:d,d:"M0,".concat(s,"h").concat(f,`
            A`).concat(l,",").concat(l,",0,1,1,").concat(2*f,",").concat(s,`
            H`).concat(vr,"M").concat(2*f,",").concat(s,`
            A`).concat(l,",").concat(l,",0,1,1,").concat(f,",").concat(s),className:"recharts-legend-icon"});if(n.type==="rect")return X.createElement("path",{stroke:"none",fill:d,d:"M0,".concat(vr/8,"h").concat(vr,"v").concat(vr*3/4,"h").concat(-vr,"z"),className:"recharts-legend-icon"});if(X.isValidElement(n.legendIcon)){var p=LM({},n);return delete p.legendIcon,X.cloneElement(n.legendIcon,p)}return X.createElement(hy,{fill:d,cx:s,cy:s,size:vr,sizeType:"diameter",type:n.type})}},{key:"renderItems",value:function(){var n=this,a=this.props,s=a.payload,l=a.iconSize,f=a.layout,d=a.formatter,p=a.inactiveColor,v={x:0,y:0,width:vr,height:vr},u={display:f==="horizontal"?"inline-block":"block",marginRight:10},h={display:"inline-block",verticalAlign:"middle",marginRight:4};return s.map(function(g,w){var x=g.formatter||d,b=Re(Ho(Ho({"recharts-legend-item":!0},"legend-item-".concat(w),!0),"inactive",g.inactive));if(g.type==="none")return null;var O=Ne(g.value)?null:g.value;mi(!Ne(g.value),`The name property is also required when using a function for the dataKey of a chart's cartesian components. Ex: <Bar name="Name of my Data"/>`);var A=g.inactive?p:g.color;return X.createElement("li",Gv({className:b,style:u,key:"legend-item-".concat(w)},ru(n.props,g,w)),X.createElement(Bv,{width:l,height:l,viewBox:v,style:h},n.renderIcon(g)),X.createElement("span",{className:"recharts-legend-item-text",style:{color:A}},x?x(O,g,w):O))})}},{key:"render",value:function(){var n=this.props,a=n.payload,s=n.layout,l=n.align;if(!a||!a.length)return null;var f={padding:0,margin:0,textAlign:s==="horizontal"?l:"left"};return X.createElement("ul",{className:"recharts-default-legend",style:f},this.renderItems())}}])})($.PureComponent);Ho(my,"displayName","Legend");Ho(my,"defaultProps",{iconSize:14,layout:"horizontal",align:"center",verticalAlign:"middle",inactiveColor:"#ccc"});var Yp,Rw;function VM(){if(Rw)return Yp;Rw=1;var e=nc();function t(){this.__data__=new e,this.size=0}return Yp=t,Yp}var Kp,$w;function YM(){if($w)return Kp;$w=1;function e(t){var r=this.__data__,n=r.delete(t);return this.size=r.size,n}return Kp=e,Kp}var Xp,Dw;function KM(){if(Dw)return Xp;Dw=1;function e(t){return this.__data__.get(t)}return Xp=e,Xp}var Qp,Lw;function XM(){if(Lw)return Qp;Lw=1;function e(t){return this.__data__.has(t)}return Qp=e,Qp}var Zp,Bw;function QM(){if(Bw)return Zp;Bw=1;var e=nc(),t=ay(),r=oy(),n=200;function a(s,l){var f=this.__data__;if(f instanceof e){var d=f.__data__;if(!t||d.length<n-1)return d.push([s,l]),this.size=++f.size,this;f=this.__data__=new r(d)}return f.set(s,l),this.size=f.size,this}return Zp=a,Zp}var Jp,qw;function kP(){if(qw)return Jp;qw=1;var e=nc(),t=VM(),r=YM(),n=KM(),a=XM(),s=QM();function l(f){var d=this.__data__=new e(f);this.size=d.size}return l.prototype.clear=t,l.prototype.delete=r,l.prototype.get=n,l.prototype.has=a,l.prototype.set=s,Jp=l,Jp}var eh,zw;function ZM(){if(zw)return eh;zw=1;var e="__lodash_hash_undefined__";function t(r){return this.__data__.set(r,e),this}return eh=t,eh}var th,Fw;function JM(){if(Fw)return th;Fw=1;function e(t){return this.__data__.has(t)}return th=e,th}var rh,Uw;function NP(){if(Uw)return rh;Uw=1;var e=oy(),t=ZM(),r=JM();function n(a){var s=-1,l=a==null?0:a.length;for(this.__data__=new e;++s<l;)this.add(a[s])}return n.prototype.add=n.prototype.push=t,n.prototype.has=r,rh=n,rh}var nh,Ww;function CP(){if(Ww)return nh;Ww=1;function e(t,r){for(var n=-1,a=t==null?0:t.length;++n<a;)if(r(t[n],n,t))return!0;return!1}return nh=e,nh}var ih,Hw;function IP(){if(Hw)return ih;Hw=1;function e(t,r){return t.has(r)}return ih=e,ih}var ah,Gw;function MP(){if(Gw)return ah;Gw=1;var e=NP(),t=CP(),r=IP(),n=1,a=2;function s(l,f,d,p,v,u){var h=d&n,g=l.length,w=f.length;if(g!=w&&!(h&&w>g))return!1;var x=u.get(l),b=u.get(f);if(x&&b)return x==f&&b==l;var O=-1,A=!0,E=d&a?new e:void 0;for(u.set(l,f),u.set(f,l);++O<g;){var k=l[O],T=f[O];if(p)var P=h?p(T,k,O,f,l,u):p(k,T,O,l,f,u);if(P!==void 0){if(P)continue;A=!1;break}if(E){if(!t(f,function(N,M){if(!r(E,M)&&(k===N||v(k,N,d,p,u)))return E.push(M)})){A=!1;break}}else if(!(k===T||v(k,T,d,p,u))){A=!1;break}}return u.delete(l),u.delete(f),A}return ah=s,ah}var oh,Vw;function eR(){if(Vw)return oh;Vw=1;var e=Hr(),t=e.Uint8Array;return oh=t,oh}var sh,Yw;function tR(){if(Yw)return sh;Yw=1;function e(t){var r=-1,n=Array(t.size);return t.forEach(function(a,s){n[++r]=[s,a]}),n}return sh=e,sh}var lh,Kw;function vy(){if(Kw)return lh;Kw=1;function e(t){var r=-1,n=Array(t.size);return t.forEach(function(a){n[++r]=a}),n}return lh=e,lh}var uh,Xw;function rR(){if(Xw)return uh;Xw=1;var e=Ts(),t=eR(),r=iy(),n=MP(),a=tR(),s=vy(),l=1,f=2,d="[object Boolean]",p="[object Date]",v="[object Error]",u="[object Map]",h="[object Number]",g="[object RegExp]",w="[object Set]",x="[object String]",b="[object Symbol]",O="[object ArrayBuffer]",A="[object DataView]",E=e?e.prototype:void 0,k=E?E.valueOf:void 0;function T(P,N,M,R,Q,F,B){switch(M){case A:if(P.byteLength!=N.byteLength||P.byteOffset!=N.byteOffset)return!1;P=P.buffer,N=N.buffer;case O:return!(P.byteLength!=N.byteLength||!F(new t(P),new t(N)));case d:case p:case h:return r(+P,+N);case v:return P.name==N.name&&P.message==N.message;case g:case x:return P==N+"";case u:var V=a;case w:var U=R&l;if(V||(V=s),P.size!=N.size&&!U)return!1;var Y=B.get(P);if(Y)return Y==N;R|=f,B.set(P,N);var J=n(V(P),V(N),R,Q,F,B);return B.delete(P),J;case b:if(k)return k.call(P)==k.call(N)}return!1}return uh=T,uh}var ch,Qw;function RP(){if(Qw)return ch;Qw=1;function e(t,r){for(var n=-1,a=r.length,s=t.length;++n<a;)t[s+n]=r[n];return t}return ch=e,ch}var fh,Zw;function nR(){if(Zw)return fh;Zw=1;var e=RP(),t=Zt();function r(n,a,s){var l=a(n);return t(n)?l:e(l,s(n))}return fh=r,fh}var dh,Jw;function iR(){if(Jw)return dh;Jw=1;function e(t,r){for(var n=-1,a=t==null?0:t.length,s=0,l=[];++n<a;){var f=t[n];r(f,n,t)&&(l[s++]=f)}return l}return dh=e,dh}var ph,e_;function aR(){if(e_)return ph;e_=1;function e(){return[]}return ph=e,ph}var hh,t_;function oR(){if(t_)return hh;t_=1;var e=iR(),t=aR(),r=Object.prototype,n=r.propertyIsEnumerable,a=Object.getOwnPropertySymbols,s=a?function(l){return l==null?[]:(l=Object(l),e(a(l),function(f){return n.call(l,f)}))}:t;return hh=s,hh}var mh,r_;function sR(){if(r_)return mh;r_=1;function e(t,r){for(var n=-1,a=Array(t);++n<t;)a[n]=r(n);return a}return mh=e,mh}var vh,n_;function lR(){if(n_)return vh;n_=1;var e=dn(),t=pn(),r="[object Arguments]";function n(a){return t(a)&&e(a)==r}return vh=n,vh}var gh,i_;function gy(){if(i_)return gh;i_=1;var e=lR(),t=pn(),r=Object.prototype,n=r.hasOwnProperty,a=r.propertyIsEnumerable,s=e((function(){return arguments})())?e:function(l){return t(l)&&n.call(l,"callee")&&!a.call(l,"callee")};return gh=s,gh}var Ro={exports:{}},yh,a_;function uR(){if(a_)return yh;a_=1;function e(){return!1}return yh=e,yh}Ro.exports;var o_;function $P(){return o_||(o_=1,(function(e,t){var r=Hr(),n=uR(),a=t&&!t.nodeType&&t,s=a&&!0&&e&&!e.nodeType&&e,l=s&&s.exports===a,f=l?r.Buffer:void 0,d=f?f.isBuffer:void 0,p=d||n;e.exports=p})(Ro,Ro.exports)),Ro.exports}var bh,s_;function yy(){if(s_)return bh;s_=1;var e=9007199254740991,t=/^(?:0|[1-9]\d*)$/;function r(n,a){var s=typeof n;return a=a??e,!!a&&(s=="number"||s!="symbol"&&t.test(n))&&n>-1&&n%1==0&&n<a}return bh=r,bh}var xh,l_;function by(){if(l_)return xh;l_=1;var e=9007199254740991;function t(r){return typeof r=="number"&&r>-1&&r%1==0&&r<=e}return xh=t,xh}var wh,u_;function cR(){if(u_)return wh;u_=1;var e=dn(),t=by(),r=pn(),n="[object Arguments]",a="[object Array]",s="[object Boolean]",l="[object Date]",f="[object Error]",d="[object Function]",p="[object Map]",v="[object Number]",u="[object Object]",h="[object RegExp]",g="[object Set]",w="[object String]",x="[object WeakMap]",b="[object ArrayBuffer]",O="[object DataView]",A="[object Float32Array]",E="[object Float64Array]",k="[object Int8Array]",T="[object Int16Array]",P="[object Int32Array]",N="[object Uint8Array]",M="[object Uint8ClampedArray]",R="[object Uint16Array]",Q="[object Uint32Array]",F={};F[A]=F[E]=F[k]=F[T]=F[P]=F[N]=F[M]=F[R]=F[Q]=!0,F[n]=F[a]=F[b]=F[s]=F[O]=F[l]=F[f]=F[d]=F[p]=F[v]=F[u]=F[h]=F[g]=F[w]=F[x]=!1;function B(V){return r(V)&&t(V.length)&&!!F[e(V)]}return wh=B,wh}var _h,c_;function DP(){if(c_)return _h;c_=1;function e(t){return function(r){return t(r)}}return _h=e,_h}var $o={exports:{}};$o.exports;var f_;function fR(){return f_||(f_=1,(function(e,t){var r=nP(),n=t&&!t.nodeType&&t,a=n&&!0&&e&&!e.nodeType&&e,s=a&&a.exports===n,l=s&&r.process,f=(function(){try{var d=a&&a.require&&a.require("util").types;return d||l&&l.binding&&l.binding("util")}catch{}})();e.exports=f})($o,$o.exports)),$o.exports}var Sh,d_;function LP(){if(d_)return Sh;d_=1;var e=cR(),t=DP(),r=fR(),n=r&&r.isTypedArray,a=n?t(n):e;return Sh=a,Sh}var Oh,p_;function dR(){if(p_)return Oh;p_=1;var e=sR(),t=gy(),r=Zt(),n=$P(),a=yy(),s=LP(),l=Object.prototype,f=l.hasOwnProperty;function d(p,v){var u=r(p),h=!u&&t(p),g=!u&&!h&&n(p),w=!u&&!h&&!g&&s(p),x=u||h||g||w,b=x?e(p.length,String):[],O=b.length;for(var A in p)(v||f.call(p,A))&&!(x&&(A=="length"||g&&(A=="offset"||A=="parent")||w&&(A=="buffer"||A=="byteLength"||A=="byteOffset")||a(A,O)))&&b.push(A);return b}return Oh=d,Oh}var Ah,h_;function pR(){if(h_)return Ah;h_=1;var e=Object.prototype;function t(r){var n=r&&r.constructor,a=typeof n=="function"&&n.prototype||e;return r===a}return Ah=t,Ah}var Th,m_;function BP(){if(m_)return Th;m_=1;function e(t,r){return function(n){return t(r(n))}}return Th=e,Th}var Ph,v_;function hR(){if(v_)return Ph;v_=1;var e=BP(),t=e(Object.keys,Object);return Ph=t,Ph}var Eh,g_;function mR(){if(g_)return Eh;g_=1;var e=pR(),t=hR(),r=Object.prototype,n=r.hasOwnProperty;function a(s){if(!e(s))return t(s);var l=[];for(var f in Object(s))n.call(s,f)&&f!="constructor"&&l.push(f);return l}return Eh=a,Eh}var jh,y_;function Es(){if(y_)return jh;y_=1;var e=ny(),t=by();function r(n){return n!=null&&t(n.length)&&!e(n)}return jh=r,jh}var kh,b_;function fc(){if(b_)return kh;b_=1;var e=dR(),t=mR(),r=Es();function n(a){return r(a)?e(a):t(a)}return kh=n,kh}var Nh,x_;function vR(){if(x_)return Nh;x_=1;var e=nR(),t=oR(),r=fc();function n(a){return e(a,r,t)}return Nh=n,Nh}var Ch,w_;function gR(){if(w_)return Ch;w_=1;var e=vR(),t=1,r=Object.prototype,n=r.hasOwnProperty;function a(s,l,f,d,p,v){var u=f&t,h=e(s),g=h.length,w=e(l),x=w.length;if(g!=x&&!u)return!1;for(var b=g;b--;){var O=h[b];if(!(u?O in l:n.call(l,O)))return!1}var A=v.get(s),E=v.get(l);if(A&&E)return A==l&&E==s;var k=!0;v.set(s,l),v.set(l,s);for(var T=u;++b<g;){O=h[b];var P=s[O],N=l[O];if(d)var M=u?d(N,P,O,l,s,v):d(P,N,O,s,l,v);if(!(M===void 0?P===N||p(P,N,f,d,v):M)){k=!1;break}T||(T=O=="constructor")}if(k&&!T){var R=s.constructor,Q=l.constructor;R!=Q&&"constructor"in s&&"constructor"in l&&!(typeof R=="function"&&R instanceof R&&typeof Q=="function"&&Q instanceof Q)&&(k=!1)}return v.delete(s),v.delete(l),k}return Ch=a,Ch}var Ih,__;function yR(){if(__)return Ih;__=1;var e=Ai(),t=Hr(),r=e(t,"DataView");return Ih=r,Ih}var Mh,S_;function bR(){if(S_)return Mh;S_=1;var e=Ai(),t=Hr(),r=e(t,"Promise");return Mh=r,Mh}var Rh,O_;function qP(){if(O_)return Rh;O_=1;var e=Ai(),t=Hr(),r=e(t,"Set");return Rh=r,Rh}var $h,A_;function xR(){if(A_)return $h;A_=1;var e=Ai(),t=Hr(),r=e(t,"WeakMap");return $h=r,$h}var Dh,T_;function wR(){if(T_)return Dh;T_=1;var e=yR(),t=ay(),r=bR(),n=qP(),a=xR(),s=dn(),l=iP(),f="[object Map]",d="[object Object]",p="[object Promise]",v="[object Set]",u="[object WeakMap]",h="[object DataView]",g=l(e),w=l(t),x=l(r),b=l(n),O=l(a),A=s;return(e&&A(new e(new ArrayBuffer(1)))!=h||t&&A(new t)!=f||r&&A(r.resolve())!=p||n&&A(new n)!=v||a&&A(new a)!=u)&&(A=function(E){var k=s(E),T=k==d?E.constructor:void 0,P=T?l(T):"";if(P)switch(P){case g:return h;case w:return f;case x:return p;case b:return v;case O:return u}return k}),Dh=A,Dh}var Lh,P_;function _R(){if(P_)return Lh;P_=1;var e=kP(),t=MP(),r=rR(),n=gR(),a=wR(),s=Zt(),l=$P(),f=LP(),d=1,p="[object Arguments]",v="[object Array]",u="[object Object]",h=Object.prototype,g=h.hasOwnProperty;function w(x,b,O,A,E,k){var T=s(x),P=s(b),N=T?v:a(x),M=P?v:a(b);N=N==p?u:N,M=M==p?u:M;var R=N==u,Q=M==u,F=N==M;if(F&&l(x)){if(!l(b))return!1;T=!0,R=!1}if(F&&!R)return k||(k=new e),T||f(x)?t(x,b,O,A,E,k):r(x,b,N,O,A,E,k);if(!(O&d)){var B=R&&g.call(x,"__wrapped__"),V=Q&&g.call(b,"__wrapped__");if(B||V){var U=B?x.value():x,Y=V?b.value():b;return k||(k=new e),E(U,Y,O,A,k)}}return F?(k||(k=new e),n(x,b,O,A,E,k)):!1}return Lh=w,Lh}var Bh,E_;function xy(){if(E_)return Bh;E_=1;var e=_R(),t=pn();function r(n,a,s,l,f){return n===a?!0:n==null||a==null||!t(n)&&!t(a)?n!==n&&a!==a:e(n,a,s,l,r,f)}return Bh=r,Bh}var qh,j_;function SR(){if(j_)return qh;j_=1;var e=kP(),t=xy(),r=1,n=2;function a(s,l,f,d){var p=f.length,v=p,u=!d;if(s==null)return!v;for(s=Object(s);p--;){var h=f[p];if(u&&h[2]?h[1]!==s[h[0]]:!(h[0]in s))return!1}for(;++p<v;){h=f[p];var g=h[0],w=s[g],x=h[1];if(u&&h[2]){if(w===void 0&&!(g in s))return!1}else{var b=new e;if(d)var O=d(w,x,g,s,l,b);if(!(O===void 0?t(x,w,r|n,d,b):O))return!1}}return!0}return qh=a,qh}var zh,k_;function zP(){if(k_)return zh;k_=1;var e=zn();function t(r){return r===r&&!e(r)}return zh=t,zh}var Fh,N_;function OR(){if(N_)return Fh;N_=1;var e=zP(),t=fc();function r(n){for(var a=t(n),s=a.length;s--;){var l=a[s],f=n[l];a[s]=[l,f,e(f)]}return a}return Fh=r,Fh}var Uh,C_;function FP(){if(C_)return Uh;C_=1;function e(t,r){return function(n){return n==null?!1:n[t]===r&&(r!==void 0||t in Object(n))}}return Uh=e,Uh}var Wh,I_;function AR(){if(I_)return Wh;I_=1;var e=SR(),t=OR(),r=FP();function n(a){var s=t(a);return s.length==1&&s[0][2]?r(s[0][0],s[0][1]):function(l){return l===a||e(l,a,s)}}return Wh=n,Wh}var Hh,M_;function TR(){if(M_)return Hh;M_=1;function e(t,r){return t!=null&&r in Object(t)}return Hh=e,Hh}var Gh,R_;function PR(){if(R_)return Gh;R_=1;var e=sP(),t=gy(),r=Zt(),n=yy(),a=by(),s=ac();function l(f,d,p){d=e(d,f);for(var v=-1,u=d.length,h=!1;++v<u;){var g=s(d[v]);if(!(h=f!=null&&p(f,g)))break;f=f[g]}return h||++v!=u?h:(u=f==null?0:f.length,!!u&&a(u)&&n(g,u)&&(r(f)||t(f)))}return Gh=l,Gh}var Vh,$_;function ER(){if($_)return Vh;$_=1;var e=TR(),t=PR();function r(n,a){return n!=null&&t(n,a,e)}return Vh=r,Vh}var Yh,D_;function jR(){if(D_)return Yh;D_=1;var e=xy(),t=lP(),r=ER(),n=ry(),a=zP(),s=FP(),l=ac(),f=1,d=2;function p(v,u){return n(v)&&a(u)?s(l(v),u):function(h){var g=t(h,v);return g===void 0&&g===u?r(h,v):e(u,g,f|d)}}return Yh=p,Yh}var Kh,L_;function $a(){if(L_)return Kh;L_=1;function e(t){return t}return Kh=e,Kh}var Xh,B_;function kR(){if(B_)return Xh;B_=1;function e(t){return function(r){return r==null?void 0:r[t]}}return Xh=e,Xh}var Qh,q_;function NR(){if(q_)return Qh;q_=1;var e=ly();function t(r){return function(n){return e(n,r)}}return Qh=t,Qh}var Zh,z_;function CR(){if(z_)return Zh;z_=1;var e=kR(),t=NR(),r=ry(),n=ac();function a(s){return r(s)?e(n(s)):t(s)}return Zh=a,Zh}var Jh,F_;function Fn(){if(F_)return Jh;F_=1;var e=AR(),t=jR(),r=$a(),n=Zt(),a=CR();function s(l){return typeof l=="function"?l:l==null?r:typeof l=="object"?n(l)?t(l[0],l[1]):e(l):a(l)}return Jh=s,Jh}var em,U_;function UP(){if(U_)return em;U_=1;function e(t,r,n,a){for(var s=t.length,l=n+(a?1:-1);a?l--:++l<s;)if(r(t[l],l,t))return l;return-1}return em=e,em}var tm,W_;function IR(){if(W_)return tm;W_=1;function e(t){return t!==t}return tm=e,tm}var rm,H_;function MR(){if(H_)return rm;H_=1;function e(t,r,n){for(var a=n-1,s=t.length;++a<s;)if(t[a]===r)return a;return-1}return rm=e,rm}var nm,G_;function RR(){if(G_)return nm;G_=1;var e=UP(),t=IR(),r=MR();function n(a,s,l){return s===s?r(a,s,l):e(a,t,l)}return nm=n,nm}var im,V_;function $R(){if(V_)return im;V_=1;var e=RR();function t(r,n){var a=r==null?0:r.length;return!!a&&e(r,n,0)>-1}return im=t,im}var am,Y_;function DR(){if(Y_)return am;Y_=1;function e(t,r,n){for(var a=-1,s=t==null?0:t.length;++a<s;)if(n(r,t[a]))return!0;return!1}return am=e,am}var om,K_;function LR(){if(K_)return om;K_=1;function e(){}return om=e,om}var sm,X_;function BR(){if(X_)return sm;X_=1;var e=qP(),t=LR(),r=vy(),n=1/0,a=e&&1/r(new e([,-0]))[1]==n?function(s){return new e(s)}:t;return sm=a,sm}var lm,Q_;function qR(){if(Q_)return lm;Q_=1;var e=NP(),t=$R(),r=DR(),n=IP(),a=BR(),s=vy(),l=200;function f(d,p,v){var u=-1,h=t,g=d.length,w=!0,x=[],b=x;if(v)w=!1,h=r;else if(g>=l){var O=p?null:a(d);if(O)return s(O);w=!1,h=n,b=new e}else b=p?[]:x;e:for(;++u<g;){var A=d[u],E=p?p(A):A;if(A=v||A!==0?A:0,w&&E===E){for(var k=b.length;k--;)if(b[k]===E)continue e;p&&b.push(E),x.push(A)}else h(b,E,v)||(b!==x&&b.push(E),x.push(A))}return x}return lm=f,lm}var um,Z_;function zR(){if(Z_)return um;Z_=1;var e=Fn(),t=qR();function r(n,a){return n&&n.length?t(n,e(a,2)):[]}return um=r,um}var FR=zR();const J_=He(FR);function WP(e,t,r){return t===!0?J_(e,r):Ne(t)?J_(e,t):e}function ha(e){"@babel/helpers - typeof";return ha=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ha(e)}var UR=["ref"];function eS(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function tn(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?eS(Object(r),!0).forEach(function(n){dc(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):eS(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function WR(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function tS(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,GP(n.key),n)}}function HR(e,t,r){return t&&tS(e.prototype,t),r&&tS(e,r),Object.defineProperty(e,"prototype",{writable:!1}),e}function GR(e,t,r){return t=uu(t),VR(e,HP()?Reflect.construct(t,r||[],uu(e).constructor):t.apply(e,r))}function VR(e,t){if(t&&(ha(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return YR(e)}function YR(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function HP(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(HP=function(){return!!e})()}function uu(e){return uu=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},uu(e)}function KR(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Yv(e,t)}function Yv(e,t){return Yv=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Yv(e,t)}function dc(e,t,r){return t=GP(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function GP(e){var t=XR(e,"string");return ha(t)=="symbol"?t:t+""}function XR(e,t){if(ha(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(ha(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}function QR(e,t){if(e==null)return{};var r=ZR(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function ZR(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}function JR(e){return e.value}function e5(e,t){if(X.isValidElement(e))return X.cloneElement(e,t);if(typeof e=="function")return X.createElement(e,t);t.ref;var r=QR(t,UR);return X.createElement(my,r)}var rS=1,ua=(function(e){function t(){var r;WR(this,t);for(var n=arguments.length,a=new Array(n),s=0;s<n;s++)a[s]=arguments[s];return r=GR(this,t,[].concat(a)),dc(r,"lastBoundingBox",{width:-1,height:-1}),r}return KR(t,e),HR(t,[{key:"componentDidMount",value:function(){this.updateBBox()}},{key:"componentDidUpdate",value:function(){this.updateBBox()}},{key:"getBBox",value:function(){if(this.wrapperNode&&this.wrapperNode.getBoundingClientRect){var n=this.wrapperNode.getBoundingClientRect();return n.height=this.wrapperNode.offsetHeight,n.width=this.wrapperNode.offsetWidth,n}return null}},{key:"updateBBox",value:function(){var n=this.props.onBBoxUpdate,a=this.getBBox();a?(Math.abs(a.width-this.lastBoundingBox.width)>rS||Math.abs(a.height-this.lastBoundingBox.height)>rS)&&(this.lastBoundingBox.width=a.width,this.lastBoundingBox.height=a.height,n&&n(a)):(this.lastBoundingBox.width!==-1||this.lastBoundingBox.height!==-1)&&(this.lastBoundingBox.width=-1,this.lastBoundingBox.height=-1,n&&n(null))}},{key:"getBBoxSnapshot",value:function(){return this.lastBoundingBox.width>=0&&this.lastBoundingBox.height>=0?tn({},this.lastBoundingBox):{width:0,height:0}}},{key:"getDefaultPosition",value:function(n){var a=this.props,s=a.layout,l=a.align,f=a.verticalAlign,d=a.margin,p=a.chartWidth,v=a.chartHeight,u,h;if(!n||(n.left===void 0||n.left===null)&&(n.right===void 0||n.right===null))if(l==="center"&&s==="vertical"){var g=this.getBBoxSnapshot();u={left:((p||0)-g.width)/2}}else u=l==="right"?{right:d&&d.right||0}:{left:d&&d.left||0};if(!n||(n.top===void 0||n.top===null)&&(n.bottom===void 0||n.bottom===null))if(f==="middle"){var w=this.getBBoxSnapshot();h={top:((v||0)-w.height)/2}}else h=f==="bottom"?{bottom:d&&d.bottom||0}:{top:d&&d.top||0};return tn(tn({},u),h)}},{key:"render",value:function(){var n=this,a=this.props,s=a.content,l=a.width,f=a.height,d=a.wrapperStyle,p=a.payloadUniqBy,v=a.payload,u=tn(tn({position:"absolute",width:l||"auto",height:f||"auto"},this.getDefaultPosition(d)),d);return X.createElement("div",{className:"recharts-legend-wrapper",style:u,ref:function(g){n.wrapperNode=g}},e5(s,tn(tn({},this.props),{},{payload:WP(v,p,JR)})))}}],[{key:"getWithHeight",value:function(n,a){var s=tn(tn({},this.defaultProps),n.props),l=s.layout;return l==="vertical"&&ce(n.props.height)?{height:n.props.height}:l==="horizontal"?{width:n.props.width||a}:null}}])})($.PureComponent);dc(ua,"displayName","Legend");dc(ua,"defaultProps",{iconSize:14,layout:"horizontal",align:"center",verticalAlign:"bottom"});var cm,nS;function t5(){if(nS)return cm;nS=1;var e=Ts(),t=gy(),r=Zt(),n=e?e.isConcatSpreadable:void 0;function a(s){return r(s)||t(s)||!!(n&&s&&s[n])}return cm=a,cm}var fm,iS;function VP(){if(iS)return fm;iS=1;var e=RP(),t=t5();function r(n,a,s,l,f){var d=-1,p=n.length;for(s||(s=t),f||(f=[]);++d<p;){var v=n[d];a>0&&s(v)?a>1?r(v,a-1,s,l,f):e(f,v):l||(f[f.length]=v)}return f}return fm=r,fm}var dm,aS;function r5(){if(aS)return dm;aS=1;function e(t){return function(r,n,a){for(var s=-1,l=Object(r),f=a(r),d=f.length;d--;){var p=f[t?d:++s];if(n(l[p],p,l)===!1)break}return r}}return dm=e,dm}var pm,oS;function n5(){if(oS)return pm;oS=1;var e=r5(),t=e();return pm=t,pm}var hm,sS;function YP(){if(sS)return hm;sS=1;var e=n5(),t=fc();function r(n,a){return n&&e(n,a,t)}return hm=r,hm}var mm,lS;function i5(){if(lS)return mm;lS=1;var e=Es();function t(r,n){return function(a,s){if(a==null)return a;if(!e(a))return r(a,s);for(var l=a.length,f=n?l:-1,d=Object(a);(n?f--:++f<l)&&s(d[f],f,d)!==!1;);return a}}return mm=t,mm}var vm,uS;function wy(){if(uS)return vm;uS=1;var e=YP(),t=i5(),r=t(e);return vm=r,vm}var gm,cS;function KP(){if(cS)return gm;cS=1;var e=wy(),t=Es();function r(n,a){var s=-1,l=t(n)?Array(n.length):[];return e(n,function(f,d,p){l[++s]=a(f,d,p)}),l}return gm=r,gm}var ym,fS;function a5(){if(fS)return ym;fS=1;function e(t,r){var n=t.length;for(t.sort(r);n--;)t[n]=t[n].value;return t}return ym=e,ym}var bm,dS;function o5(){if(dS)return bm;dS=1;var e=Ma();function t(r,n){if(r!==n){var a=r!==void 0,s=r===null,l=r===r,f=e(r),d=n!==void 0,p=n===null,v=n===n,u=e(n);if(!p&&!u&&!f&&r>n||f&&d&&v&&!p&&!u||s&&d&&v||!a&&v||!l)return 1;if(!s&&!f&&!u&&r<n||u&&a&&l&&!s&&!f||p&&a&&l||!d&&l||!v)return-1}return 0}return bm=t,bm}var xm,pS;function s5(){if(pS)return xm;pS=1;var e=o5();function t(r,n,a){for(var s=-1,l=r.criteria,f=n.criteria,d=l.length,p=a.length;++s<d;){var v=e(l[s],f[s]);if(v){if(s>=p)return v;var u=a[s];return v*(u=="desc"?-1:1)}}return r.index-n.index}return xm=t,xm}var wm,hS;function l5(){if(hS)return wm;hS=1;var e=sy(),t=ly(),r=Fn(),n=KP(),a=a5(),s=DP(),l=s5(),f=$a(),d=Zt();function p(v,u,h){u.length?u=e(u,function(x){return d(x)?function(b){return t(b,x.length===1?x[0]:x)}:x}):u=[f];var g=-1;u=e(u,s(r));var w=n(v,function(x,b,O){var A=e(u,function(E){return E(x)});return{criteria:A,index:++g,value:x}});return a(w,function(x,b){return l(x,b,h)})}return wm=p,wm}var _m,mS;function u5(){if(mS)return _m;mS=1;function e(t,r,n){switch(n.length){case 0:return t.call(r);case 1:return t.call(r,n[0]);case 2:return t.call(r,n[0],n[1]);case 3:return t.call(r,n[0],n[1],n[2])}return t.apply(r,n)}return _m=e,_m}var Sm,vS;function c5(){if(vS)return Sm;vS=1;var e=u5(),t=Math.max;function r(n,a,s){return a=t(a===void 0?n.length-1:a,0),function(){for(var l=arguments,f=-1,d=t(l.length-a,0),p=Array(d);++f<d;)p[f]=l[a+f];f=-1;for(var v=Array(a+1);++f<a;)v[f]=l[f];return v[a]=s(p),e(n,this,v)}}return Sm=r,Sm}var Om,gS;function f5(){if(gS)return Om;gS=1;function e(t){return function(){return t}}return Om=e,Om}var Am,yS;function XP(){if(yS)return Am;yS=1;var e=Ai(),t=(function(){try{var r=e(Object,"defineProperty");return r({},"",{}),r}catch{}})();return Am=t,Am}var Tm,bS;function d5(){if(bS)return Tm;bS=1;var e=f5(),t=XP(),r=$a(),n=t?function(a,s){return t(a,"toString",{configurable:!0,enumerable:!1,value:e(s),writable:!0})}:r;return Tm=n,Tm}var Pm,xS;function p5(){if(xS)return Pm;xS=1;var e=800,t=16,r=Date.now;function n(a){var s=0,l=0;return function(){var f=r(),d=t-(f-l);if(l=f,d>0){if(++s>=e)return arguments[0]}else s=0;return a.apply(void 0,arguments)}}return Pm=n,Pm}var Em,wS;function h5(){if(wS)return Em;wS=1;var e=d5(),t=p5(),r=t(e);return Em=r,Em}var jm,_S;function m5(){if(_S)return jm;_S=1;var e=$a(),t=c5(),r=h5();function n(a,s){return r(t(a,s,e),a+"")}return jm=n,jm}var km,SS;function pc(){if(SS)return km;SS=1;var e=iy(),t=Es(),r=yy(),n=zn();function a(s,l,f){if(!n(f))return!1;var d=typeof l;return(d=="number"?t(f)&&r(l,f.length):d=="string"&&l in f)?e(f[l],s):!1}return km=a,km}var Nm,OS;function v5(){if(OS)return Nm;OS=1;var e=VP(),t=l5(),r=m5(),n=pc(),a=r(function(s,l){if(s==null)return[];var f=l.length;return f>1&&n(s,l[0],l[1])?l=[]:f>2&&n(l[0],l[1],l[2])&&(l=[l[0]]),t(s,e(l,1),[])});return Nm=a,Nm}var g5=v5();const _y=He(g5);function Go(e){"@babel/helpers - typeof";return Go=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Go(e)}function Kv(){return Kv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Kv.apply(this,arguments)}function y5(e,t){return _5(e)||w5(e,t)||x5(e,t)||b5()}function b5(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function x5(e,t){if(e){if(typeof e=="string")return AS(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return AS(e,t)}}function AS(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function w5(e,t){var r=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(r!=null){var n,a,s,l,f=[],d=!0,p=!1;try{if(s=(r=r.call(e)).next,t!==0)for(;!(d=(n=s.call(r)).done)&&(f.push(n.value),f.length!==t);d=!0);}catch(v){p=!0,a=v}finally{try{if(!d&&r.return!=null&&(l=r.return(),Object(l)!==l))return}finally{if(p)throw a}}return f}}function _5(e){if(Array.isArray(e))return e}function TS(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function Cm(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?TS(Object(r),!0).forEach(function(n){S5(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):TS(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function S5(e,t,r){return t=O5(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function O5(e){var t=A5(e,"string");return Go(t)=="symbol"?t:t+""}function A5(e,t){if(Go(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(Go(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function T5(e){return Array.isArray(e)&&yt(e[0])&&yt(e[1])?e.join(" ~ "):e}var P5=function(t){var r=t.separator,n=r===void 0?" : ":r,a=t.contentStyle,s=a===void 0?{}:a,l=t.itemStyle,f=l===void 0?{}:l,d=t.labelStyle,p=d===void 0?{}:d,v=t.payload,u=t.formatter,h=t.itemSorter,g=t.wrapperClassName,w=t.labelClassName,x=t.label,b=t.labelFormatter,O=t.accessibilityLayer,A=O===void 0?!1:O,E=function(){if(v&&v.length){var B={padding:0,margin:0},V=(h?_y(v,h):v).map(function(U,Y){if(U.type==="none")return null;var J=Cm({display:"block",paddingTop:4,paddingBottom:4,color:U.color||"#000"},f),ee=U.formatter||u||T5,W=U.value,q=U.name,G=W,I=q;if(ee&&G!=null&&I!=null){var z=ee(W,q,U,Y,v);if(Array.isArray(z)){var se=y5(z,2);G=se[0],I=se[1]}else G=z}return X.createElement("li",{className:"recharts-tooltip-item",key:"tooltip-item-".concat(Y),style:J},yt(I)?X.createElement("span",{className:"recharts-tooltip-item-name"},I):null,yt(I)?X.createElement("span",{className:"recharts-tooltip-item-separator"},n):null,X.createElement("span",{className:"recharts-tooltip-item-value"},G),X.createElement("span",{className:"recharts-tooltip-item-unit"},U.unit||""))});return X.createElement("ul",{className:"recharts-tooltip-item-list",style:B},V)}return null},k=Cm({margin:0,padding:10,backgroundColor:"#fff",border:"1px solid #ccc",whiteSpace:"nowrap"},s),T=Cm({margin:0},p),P=!$e(x),N=P?x:"",M=Re("recharts-default-tooltip",g),R=Re("recharts-tooltip-label",w);P&&b&&v!==void 0&&v!==null&&(N=b(x,v));var Q=A?{role:"status","aria-live":"assertive"}:{};return X.createElement("div",Kv({className:M,style:k},Q),X.createElement("p",{className:R,style:T},X.isValidElement(N)?N:"".concat(N)),E())};function Vo(e){"@babel/helpers - typeof";return Vo=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Vo(e)}function Ul(e,t,r){return t=E5(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function E5(e){var t=j5(e,"string");return Vo(t)=="symbol"?t:t+""}function j5(e,t){if(Vo(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(Vo(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var To="recharts-tooltip-wrapper",k5={visibility:"hidden"};function N5(e){var t=e.coordinate,r=e.translateX,n=e.translateY;return Re(To,Ul(Ul(Ul(Ul({},"".concat(To,"-right"),ce(r)&&t&&ce(t.x)&&r>=t.x),"".concat(To,"-left"),ce(r)&&t&&ce(t.x)&&r<t.x),"".concat(To,"-bottom"),ce(n)&&t&&ce(t.y)&&n>=t.y),"".concat(To,"-top"),ce(n)&&t&&ce(t.y)&&n<t.y))}function PS(e){var t=e.allowEscapeViewBox,r=e.coordinate,n=e.key,a=e.offsetTopLeft,s=e.position,l=e.reverseDirection,f=e.tooltipDimension,d=e.viewBox,p=e.viewBoxDimension;if(s&&ce(s[n]))return s[n];var v=r[n]-f-a,u=r[n]+a;if(t[n])return l[n]?v:u;if(l[n]){var h=v,g=d[n];return h<g?Math.max(u,d[n]):Math.max(v,d[n])}var w=u+f,x=d[n]+p;return w>x?Math.max(v,d[n]):Math.max(u,d[n])}function C5(e){var t=e.translateX,r=e.translateY,n=e.useTranslate3d;return{transform:n?"translate3d(".concat(t,"px, ").concat(r,"px, 0)"):"translate(".concat(t,"px, ").concat(r,"px)")}}function I5(e){var t=e.allowEscapeViewBox,r=e.coordinate,n=e.offsetTopLeft,a=e.position,s=e.reverseDirection,l=e.tooltipBox,f=e.useTranslate3d,d=e.viewBox,p,v,u;return l.height>0&&l.width>0&&r?(v=PS({allowEscapeViewBox:t,coordinate:r,key:"x",offsetTopLeft:n,position:a,reverseDirection:s,tooltipDimension:l.width,viewBox:d,viewBoxDimension:d.width}),u=PS({allowEscapeViewBox:t,coordinate:r,key:"y",offsetTopLeft:n,position:a,reverseDirection:s,tooltipDimension:l.height,viewBox:d,viewBoxDimension:d.height}),p=C5({translateX:v,translateY:u,useTranslate3d:f})):p=k5,{cssProperties:p,cssClasses:N5({translateX:v,translateY:u,coordinate:r})}}function ma(e){"@babel/helpers - typeof";return ma=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ma(e)}function ES(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function jS(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?ES(Object(r),!0).forEach(function(n){Qv(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):ES(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function M5(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function R5(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,ZP(n.key),n)}}function $5(e,t,r){return t&&R5(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function D5(e,t,r){return t=cu(t),L5(e,QP()?Reflect.construct(t,r||[],cu(e).constructor):t.apply(e,r))}function L5(e,t){if(t&&(ma(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return B5(e)}function B5(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function QP(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(QP=function(){return!!e})()}function cu(e){return cu=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},cu(e)}function q5(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Xv(e,t)}function Xv(e,t){return Xv=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Xv(e,t)}function Qv(e,t,r){return t=ZP(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function ZP(e){var t=z5(e,"string");return ma(t)=="symbol"?t:t+""}function z5(e,t){if(ma(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(ma(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}var kS=1,F5=(function(e){function t(){var r;M5(this,t);for(var n=arguments.length,a=new Array(n),s=0;s<n;s++)a[s]=arguments[s];return r=D5(this,t,[].concat(a)),Qv(r,"state",{dismissed:!1,dismissedAtCoordinate:{x:0,y:0},lastBoundingBox:{width:-1,height:-1}}),Qv(r,"handleKeyDown",function(l){if(l.key==="Escape"){var f,d,p,v;r.setState({dismissed:!0,dismissedAtCoordinate:{x:(f=(d=r.props.coordinate)===null||d===void 0?void 0:d.x)!==null&&f!==void 0?f:0,y:(p=(v=r.props.coordinate)===null||v===void 0?void 0:v.y)!==null&&p!==void 0?p:0}})}}),r}return q5(t,e),$5(t,[{key:"updateBBox",value:function(){if(this.wrapperNode&&this.wrapperNode.getBoundingClientRect){var n=this.wrapperNode.getBoundingClientRect();(Math.abs(n.width-this.state.lastBoundingBox.width)>kS||Math.abs(n.height-this.state.lastBoundingBox.height)>kS)&&this.setState({lastBoundingBox:{width:n.width,height:n.height}})}else(this.state.lastBoundingBox.width!==-1||this.state.lastBoundingBox.height!==-1)&&this.setState({lastBoundingBox:{width:-1,height:-1}})}},{key:"componentDidMount",value:function(){document.addEventListener("keydown",this.handleKeyDown),this.updateBBox()}},{key:"componentWillUnmount",value:function(){document.removeEventListener("keydown",this.handleKeyDown)}},{key:"componentDidUpdate",value:function(){var n,a;this.props.active&&this.updateBBox(),this.state.dismissed&&(((n=this.props.coordinate)===null||n===void 0?void 0:n.x)!==this.state.dismissedAtCoordinate.x||((a=this.props.coordinate)===null||a===void 0?void 0:a.y)!==this.state.dismissedAtCoordinate.y)&&(this.state.dismissed=!1)}},{key:"render",value:function(){var n=this,a=this.props,s=a.active,l=a.allowEscapeViewBox,f=a.animationDuration,d=a.animationEasing,p=a.children,v=a.coordinate,u=a.hasPayload,h=a.isAnimationActive,g=a.offset,w=a.position,x=a.reverseDirection,b=a.useTranslate3d,O=a.viewBox,A=a.wrapperStyle,E=I5({allowEscapeViewBox:l,coordinate:v,offsetTopLeft:g,position:w,reverseDirection:x,tooltipBox:this.state.lastBoundingBox,useTranslate3d:b,viewBox:O}),k=E.cssClasses,T=E.cssProperties,P=jS(jS({transition:h&&s?"transform ".concat(f,"ms ").concat(d):void 0},T),{},{pointerEvents:"none",visibility:!this.state.dismissed&&s&&u?"visible":"hidden",position:"absolute",top:0,left:0},A);return X.createElement("div",{tabIndex:-1,className:k,style:P,ref:function(M){n.wrapperNode=M}},p)}}])})($.PureComponent),U5=function(){return!(typeof window<"u"&&window.document&&window.document.createElement&&window.setTimeout)},js={isSsr:U5()};function va(e){"@babel/helpers - typeof";return va=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},va(e)}function NS(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function CS(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?NS(Object(r),!0).forEach(function(n){Sy(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):NS(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function W5(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function H5(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,eE(n.key),n)}}function G5(e,t,r){return t&&H5(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function V5(e,t,r){return t=fu(t),Y5(e,JP()?Reflect.construct(t,r||[],fu(e).constructor):t.apply(e,r))}function Y5(e,t){if(t&&(va(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return K5(e)}function K5(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function JP(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(JP=function(){return!!e})()}function fu(e){return fu=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},fu(e)}function X5(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Zv(e,t)}function Zv(e,t){return Zv=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Zv(e,t)}function Sy(e,t,r){return t=eE(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function eE(e){var t=Q5(e,"string");return va(t)=="symbol"?t:t+""}function Q5(e,t){if(va(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(va(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}function Z5(e){return e.dataKey}function J5(e,t){return X.isValidElement(e)?X.cloneElement(e,t):typeof e=="function"?X.createElement(e,t):X.createElement(P5,t)}var rn=(function(e){function t(){return W5(this,t),V5(this,t,arguments)}return X5(t,e),G5(t,[{key:"render",value:function(){var n=this,a=this.props,s=a.active,l=a.allowEscapeViewBox,f=a.animationDuration,d=a.animationEasing,p=a.content,v=a.coordinate,u=a.filterNull,h=a.isAnimationActive,g=a.offset,w=a.payload,x=a.payloadUniqBy,b=a.position,O=a.reverseDirection,A=a.useTranslate3d,E=a.viewBox,k=a.wrapperStyle,T=w??[];u&&T.length&&(T=WP(w.filter(function(N){return N.value!=null&&(N.hide!==!0||n.props.includeHidden)}),x,Z5));var P=T.length>0;return X.createElement(F5,{allowEscapeViewBox:l,animationDuration:f,animationEasing:d,isAnimationActive:h,active:s,coordinate:v,hasPayload:P,offset:g,position:b,reverseDirection:O,useTranslate3d:A,viewBox:E,wrapperStyle:k},J5(p,CS(CS({},this.props),{},{payload:T})))}}])})($.PureComponent);Sy(rn,"displayName","Tooltip");Sy(rn,"defaultProps",{accessibilityLayer:!1,allowEscapeViewBox:{x:!1,y:!1},animationDuration:400,animationEasing:"ease",contentStyle:{},coordinate:{x:0,y:0},cursor:!0,cursorStyle:{},filterNull:!0,isAnimationActive:!js.isSsr,itemStyle:{},labelStyle:{},offset:10,reverseDirection:{x:!1,y:!1},separator:" : ",trigger:"hover",useTranslate3d:!1,viewBox:{x:0,y:0,height:0,width:0},wrapperStyle:{}});var Im,IS;function e$(){if(IS)return Im;IS=1;var e=Hr(),t=function(){return e.Date.now()};return Im=t,Im}var Mm,MS;function t$(){if(MS)return Mm;MS=1;var e=/\s/;function t(r){for(var n=r.length;n--&&e.test(r.charAt(n)););return n}return Mm=t,Mm}var Rm,RS;function r$(){if(RS)return Rm;RS=1;var e=t$(),t=/^\s+/;function r(n){return n&&n.slice(0,e(n)+1).replace(t,"")}return Rm=r,Rm}var $m,$S;function tE(){if($S)return $m;$S=1;var e=r$(),t=zn(),r=Ma(),n=NaN,a=/^[-+]0x[0-9a-f]+$/i,s=/^0b[01]+$/i,l=/^0o[0-7]+$/i,f=parseInt;function d(p){if(typeof p=="number")return p;if(r(p))return n;if(t(p)){var v=typeof p.valueOf=="function"?p.valueOf():p;p=t(v)?v+"":v}if(typeof p!="string")return p===0?p:+p;p=e(p);var u=s.test(p);return u||l.test(p)?f(p.slice(2),u?2:8):a.test(p)?n:+p}return $m=d,$m}var Dm,DS;function n$(){if(DS)return Dm;DS=1;var e=zn(),t=e$(),r=tE(),n="Expected a function",a=Math.max,s=Math.min;function l(f,d,p){var v,u,h,g,w,x,b=0,O=!1,A=!1,E=!0;if(typeof f!="function")throw new TypeError(n);d=r(d)||0,e(p)&&(O=!!p.leading,A="maxWait"in p,h=A?a(r(p.maxWait)||0,d):h,E="trailing"in p?!!p.trailing:E);function k(V){var U=v,Y=u;return v=u=void 0,b=V,g=f.apply(Y,U),g}function T(V){return b=V,w=setTimeout(M,d),O?k(V):g}function P(V){var U=V-x,Y=V-b,J=d-U;return A?s(J,h-Y):J}function N(V){var U=V-x,Y=V-b;return x===void 0||U>=d||U<0||A&&Y>=h}function M(){var V=t();if(N(V))return R(V);w=setTimeout(M,P(V))}function R(V){return w=void 0,E&&v?k(V):(v=u=void 0,g)}function Q(){w!==void 0&&clearTimeout(w),b=0,v=x=u=w=void 0}function F(){return w===void 0?g:R(t())}function B(){var V=t(),U=N(V);if(v=arguments,u=this,x=V,U){if(w===void 0)return T(x);if(A)return clearTimeout(w),w=setTimeout(M,d),k(x)}return w===void 0&&(w=setTimeout(M,d)),g}return B.cancel=Q,B.flush=F,B}return Dm=l,Dm}var Lm,LS;function i$(){if(LS)return Lm;LS=1;var e=n$(),t=zn(),r="Expected a function";function n(a,s,l){var f=!0,d=!0;if(typeof a!="function")throw new TypeError(r);return t(l)&&(f="leading"in l?!!l.leading:f,d="trailing"in l?!!l.trailing:d),e(a,s,{leading:f,maxWait:s,trailing:d})}return Lm=n,Lm}var a$=i$();const rE=He(a$);function Yo(e){"@babel/helpers - typeof";return Yo=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Yo(e)}function BS(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function Wl(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?BS(Object(r),!0).forEach(function(n){o$(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):BS(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function o$(e,t,r){return t=s$(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function s$(e){var t=l$(e,"string");return Yo(t)=="symbol"?t:t+""}function l$(e,t){if(Yo(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(Yo(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function u$(e,t){return p$(e)||d$(e,t)||f$(e,t)||c$()}function c$(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function f$(e,t){if(e){if(typeof e=="string")return qS(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return qS(e,t)}}function qS(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function d$(e,t){var r=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(r!=null){var n,a,s,l,f=[],d=!0,p=!1;try{if(s=(r=r.call(e)).next,t!==0)for(;!(d=(n=s.call(r)).done)&&(f.push(n.value),f.length!==t);d=!0);}catch(v){p=!0,a=v}finally{try{if(!d&&r.return!=null&&(l=r.return(),Object(l)!==l))return}finally{if(p)throw a}}return f}}function p$(e){if(Array.isArray(e))return e}var h$=$.forwardRef(function(e,t){var r=e.aspect,n=e.initialDimension,a=n===void 0?{width:-1,height:-1}:n,s=e.width,l=s===void 0?"100%":s,f=e.height,d=f===void 0?"100%":f,p=e.minWidth,v=p===void 0?0:p,u=e.minHeight,h=e.maxHeight,g=e.children,w=e.debounce,x=w===void 0?0:w,b=e.id,O=e.className,A=e.onResize,E=e.style,k=E===void 0?{}:E,T=$.useRef(null),P=$.useRef();P.current=A,$.useImperativeHandle(t,function(){return Object.defineProperty(T.current,"current",{get:function(){return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."),T.current},configurable:!0})});var N=$.useState({containerWidth:a.width,containerHeight:a.height}),M=u$(N,2),R=M[0],Q=M[1],F=$.useCallback(function(V,U){Q(function(Y){var J=Math.round(V),ee=Math.round(U);return Y.containerWidth===J&&Y.containerHeight===ee?Y:{containerWidth:J,containerHeight:ee}})},[]);$.useEffect(function(){var V=function(q){var G,I=q[0].contentRect,z=I.width,se=I.height;F(z,se),(G=P.current)===null||G===void 0||G.call(P,z,se)};x>0&&(V=rE(V,x,{trailing:!0,leading:!1}));var U=new ResizeObserver(V),Y=T.current.getBoundingClientRect(),J=Y.width,ee=Y.height;return F(J,ee),U.observe(T.current),function(){U.disconnect()}},[F,x]);var B=$.useMemo(function(){var V=R.containerWidth,U=R.containerHeight;if(V<0||U<0)return null;mi(ci(l)||ci(d),`The width(%s) and height(%s) are both fixed numbers,
       maybe you don't need to use a ResponsiveContainer.`,l,d),mi(!r||r>0,"The aspect(%s) must be greater than zero.",r);var Y=ci(l)?V:l,J=ci(d)?U:d;r&&r>0&&(Y?J=Y/r:J&&(Y=J*r),h&&J>h&&(J=h)),mi(Y>0||J>0,`The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`,Y,J,l,d,v,u,r);var ee=!Array.isArray(g)&&sn(g.type).endsWith("Chart");return X.Children.map(g,function(W){return X.isValidElement(W)?$.cloneElement(W,Wl({width:Y,height:J},ee?{style:Wl({height:"100%",width:"100%",maxHeight:J,maxWidth:Y},W.props.style)}:{})):W})},[r,g,d,h,u,v,R,l]);return X.createElement("div",{id:b?"".concat(b):void 0,className:Re("recharts-responsive-container",O),style:Wl(Wl({},k),{},{width:l,height:d,minWidth:v,minHeight:u,maxHeight:h}),ref:T},B)}),du=function(t){return null};du.displayName="Cell";function Ko(e){"@babel/helpers - typeof";return Ko=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Ko(e)}function zS(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function Jv(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?zS(Object(r),!0).forEach(function(n){m$(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):zS(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function m$(e,t,r){return t=v$(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function v$(e){var t=g$(e,"string");return Ko(t)=="symbol"?t:t+""}function g$(e,t){if(Ko(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(Ko(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var ra={widthCache:{},cacheCount:0},y$=2e3,b$={position:"absolute",top:"-20000px",left:0,padding:0,margin:0,border:"none",whiteSpace:"pre"},FS="recharts_measurement_span";function x$(e){var t=Jv({},e);return Object.keys(t).forEach(function(r){t[r]||delete t[r]}),t}var Lo=function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t==null||js.isSsr)return{width:0,height:0};var n=x$(r),a=JSON.stringify({text:t,copyStyle:n});if(ra.widthCache[a])return ra.widthCache[a];try{var s=document.getElementById(FS);s||(s=document.createElement("span"),s.setAttribute("id",FS),s.setAttribute("aria-hidden","true"),document.body.appendChild(s));var l=Jv(Jv({},b$),n);Object.assign(s.style,l),s.textContent="".concat(t);var f=s.getBoundingClientRect(),d={width:f.width,height:f.height};return ra.widthCache[a]=d,++ra.cacheCount>y$&&(ra.cacheCount=0,ra.widthCache={}),d}catch{return{width:0,height:0}}},w$=function(t){return{top:t.top+window.scrollY-document.documentElement.clientTop,left:t.left+window.scrollX-document.documentElement.clientLeft}};function Xo(e){"@babel/helpers - typeof";return Xo=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Xo(e)}function pu(e,t){return A$(e)||O$(e,t)||S$(e,t)||_$()}function _$(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function S$(e,t){if(e){if(typeof e=="string")return US(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return US(e,t)}}function US(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function O$(e,t){var r=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(r!=null){var n,a,s,l,f=[],d=!0,p=!1;try{if(s=(r=r.call(e)).next,t===0){if(Object(r)!==r)return;d=!1}else for(;!(d=(n=s.call(r)).done)&&(f.push(n.value),f.length!==t);d=!0);}catch(v){p=!0,a=v}finally{try{if(!d&&r.return!=null&&(l=r.return(),Object(l)!==l))return}finally{if(p)throw a}}return f}}function A$(e){if(Array.isArray(e))return e}function T$(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function WS(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,E$(n.key),n)}}function P$(e,t,r){return t&&WS(e.prototype,t),r&&WS(e,r),Object.defineProperty(e,"prototype",{writable:!1}),e}function E$(e){var t=j$(e,"string");return Xo(t)=="symbol"?t:t+""}function j$(e,t){if(Xo(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(Xo(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}var HS=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,GS=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,k$=/^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,N$=/(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,nE={cm:96/2.54,mm:96/25.4,pt:96/72,pc:96/6,in:96,Q:96/(2.54*40),px:1},C$=Object.keys(nE),aa="NaN";function I$(e,t){return e*nE[t]}var Hl=(function(){function e(t,r){T$(this,e),this.num=t,this.unit=r,this.num=t,this.unit=r,Number.isNaN(t)&&(this.unit=""),r!==""&&!k$.test(r)&&(this.num=NaN,this.unit=""),C$.includes(r)&&(this.num=I$(t,r),this.unit="px")}return P$(e,[{key:"add",value:function(r){return this.unit!==r.unit?new e(NaN,""):new e(this.num+r.num,this.unit)}},{key:"subtract",value:function(r){return this.unit!==r.unit?new e(NaN,""):new e(this.num-r.num,this.unit)}},{key:"multiply",value:function(r){return this.unit!==""&&r.unit!==""&&this.unit!==r.unit?new e(NaN,""):new e(this.num*r.num,this.unit||r.unit)}},{key:"divide",value:function(r){return this.unit!==""&&r.unit!==""&&this.unit!==r.unit?new e(NaN,""):new e(this.num/r.num,this.unit||r.unit)}},{key:"toString",value:function(){return"".concat(this.num).concat(this.unit)}},{key:"isNaN",value:function(){return Number.isNaN(this.num)}}],[{key:"parse",value:function(r){var n,a=(n=N$.exec(r))!==null&&n!==void 0?n:[],s=pu(a,3),l=s[1],f=s[2];return new e(parseFloat(l),f??"")}}])})();function iE(e){if(e.includes(aa))return aa;for(var t=e;t.includes("*")||t.includes("/");){var r,n=(r=HS.exec(t))!==null&&r!==void 0?r:[],a=pu(n,4),s=a[1],l=a[2],f=a[3],d=Hl.parse(s??""),p=Hl.parse(f??""),v=l==="*"?d.multiply(p):d.divide(p);if(v.isNaN())return aa;t=t.replace(HS,v.toString())}for(;t.includes("+")||/.-\d+(?:\.\d+)?/.test(t);){var u,h=(u=GS.exec(t))!==null&&u!==void 0?u:[],g=pu(h,4),w=g[1],x=g[2],b=g[3],O=Hl.parse(w??""),A=Hl.parse(b??""),E=x==="+"?O.add(A):O.subtract(A);if(E.isNaN())return aa;t=t.replace(GS,E.toString())}return t}var VS=/\(([^()]*)\)/;function M$(e){for(var t=e;t.includes("(");){var r=VS.exec(t),n=pu(r,2),a=n[1];t=t.replace(VS,iE(a))}return t}function R$(e){var t=e.replace(/\s+/g,"");return t=M$(t),t=iE(t),t}function $$(e){try{return R$(e)}catch{return aa}}function Bm(e){var t=$$(e.slice(5,-1));return t===aa?"":t}var D$=["x","y","lineHeight","capHeight","scaleToFit","textAnchor","verticalAnchor","fill"],L$=["dx","dy","angle","className","breakAll"];function eg(){return eg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},eg.apply(this,arguments)}function YS(e,t){if(e==null)return{};var r=B$(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function B$(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}function KS(e,t){return U$(e)||F$(e,t)||z$(e,t)||q$()}function q$(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function z$(e,t){if(e){if(typeof e=="string")return XS(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return XS(e,t)}}function XS(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function F$(e,t){var r=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(r!=null){var n,a,s,l,f=[],d=!0,p=!1;try{if(s=(r=r.call(e)).next,t===0){if(Object(r)!==r)return;d=!1}else for(;!(d=(n=s.call(r)).done)&&(f.push(n.value),f.length!==t);d=!0);}catch(v){p=!0,a=v}finally{try{if(!d&&r.return!=null&&(l=r.return(),Object(l)!==l))return}finally{if(p)throw a}}return f}}function U$(e){if(Array.isArray(e))return e}var aE=/[ \f\n\r\t\v\u2028\u2029]+/,oE=function(t){var r=t.children,n=t.breakAll,a=t.style;try{var s=[];$e(r)||(n?s=r.toString().split(""):s=r.toString().split(aE));var l=s.map(function(d){return{word:d,width:Lo(d,a).width}}),f=n?0:Lo(" ",a).width;return{wordsWithComputedWidth:l,spaceWidth:f}}catch{return null}},W$=function(t,r,n,a,s){var l=t.maxLines,f=t.children,d=t.style,p=t.breakAll,v=ce(l),u=f,h=function(){var Y=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];return Y.reduce(function(J,ee){var W=ee.word,q=ee.width,G=J[J.length-1];if(G&&(a==null||s||G.width+q+n<Number(a)))G.words.push(W),G.width+=q+n;else{var I={words:[W],width:q};J.push(I)}return J},[])},g=h(r),w=function(Y){return Y.reduce(function(J,ee){return J.width>ee.width?J:ee})};if(!v)return g;for(var x="…",b=function(Y){var J=u.slice(0,Y),ee=oE({breakAll:p,style:d,children:J+x}).wordsWithComputedWidth,W=h(ee),q=W.length>l||w(W).width>Number(a);return[q,W]},O=0,A=u.length-1,E=0,k;O<=A&&E<=u.length-1;){var T=Math.floor((O+A)/2),P=T-1,N=b(P),M=KS(N,2),R=M[0],Q=M[1],F=b(T),B=KS(F,1),V=B[0];if(!R&&!V&&(O=T+1),R&&V&&(A=T-1),!R&&V){k=Q;break}E++}return k||g},QS=function(t){var r=$e(t)?[]:t.toString().split(aE);return[{words:r}]},H$=function(t){var r=t.width,n=t.scaleToFit,a=t.children,s=t.style,l=t.breakAll,f=t.maxLines;if((r||n)&&!js.isSsr){var d,p,v=oE({breakAll:l,children:a,style:s});if(v){var u=v.wordsWithComputedWidth,h=v.spaceWidth;d=u,p=h}else return QS(a);return W$({breakAll:l,children:a,maxLines:f,style:s},d,p,r,n)}return QS(a)},ZS="#808080",hu=function(t){var r=t.x,n=r===void 0?0:r,a=t.y,s=a===void 0?0:a,l=t.lineHeight,f=l===void 0?"1em":l,d=t.capHeight,p=d===void 0?"0.71em":d,v=t.scaleToFit,u=v===void 0?!1:v,h=t.textAnchor,g=h===void 0?"start":h,w=t.verticalAnchor,x=w===void 0?"end":w,b=t.fill,O=b===void 0?ZS:b,A=YS(t,D$),E=$.useMemo(function(){return H$({breakAll:A.breakAll,children:A.children,maxLines:A.maxLines,scaleToFit:u,style:A.style,width:A.width})},[A.breakAll,A.children,A.maxLines,u,A.style,A.width]),k=A.dx,T=A.dy,P=A.angle,N=A.className,M=A.breakAll,R=YS(A,L$);if(!yt(n)||!yt(s))return null;var Q=n+(ce(k)?k:0),F=s+(ce(T)?T:0),B;switch(x){case"start":B=Bm("calc(".concat(p,")"));break;case"middle":B=Bm("calc(".concat((E.length-1)/2," * -").concat(f," + (").concat(p," / 2))"));break;default:B=Bm("calc(".concat(E.length-1," * -").concat(f,")"));break}var V=[];if(u){var U=E[0].width,Y=A.width;V.push("scale(".concat((ce(Y)?Y/U:1)/U,")"))}return P&&V.push("rotate(".concat(P,", ").concat(Q,", ").concat(F,")")),V.length&&(R.transform=V.join(" ")),X.createElement("text",eg({},Be(R,!0),{x:Q,y:F,className:Re("recharts-text",N),textAnchor:g,fill:O.includes("url")?ZS:O}),E.map(function(J,ee){var W=J.words.join(M?"":" ");return X.createElement("tspan",{x:Q,dy:ee===0?B:f,key:"".concat(W,"-").concat(ee)},W)}))};function Bn(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function G$(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Oy(e){let t,r,n;e.length!==2?(t=Bn,r=(f,d)=>Bn(e(f),d),n=(f,d)=>e(f)-d):(t=e===Bn||e===G$?e:V$,r=e,n=e);function a(f,d,p=0,v=f.length){if(p<v){if(t(d,d)!==0)return v;do{const u=p+v>>>1;r(f[u],d)<0?p=u+1:v=u}while(p<v)}return p}function s(f,d,p=0,v=f.length){if(p<v){if(t(d,d)!==0)return v;do{const u=p+v>>>1;r(f[u],d)<=0?p=u+1:v=u}while(p<v)}return p}function l(f,d,p=0,v=f.length){const u=a(f,d,p,v-1);return u>p&&n(f[u-1],d)>-n(f[u],d)?u-1:u}return{left:a,center:l,right:s}}function V$(){return 0}function sE(e){return e===null?NaN:+e}function*Y$(e,t){for(let r of e)r!=null&&(r=+r)>=r&&(yield r)}const K$=Oy(Bn),ks=K$.right;Oy(sE).center;class JS extends Map{constructor(t,r=Z$){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:r}}),t!=null)for(const[n,a]of t)this.set(n,a)}get(t){return super.get(eO(this,t))}has(t){return super.has(eO(this,t))}set(t,r){return super.set(X$(this,t),r)}delete(t){return super.delete(Q$(this,t))}}function eO({_intern:e,_key:t},r){const n=t(r);return e.has(n)?e.get(n):r}function X$({_intern:e,_key:t},r){const n=t(r);return e.has(n)?e.get(n):(e.set(n,r),r)}function Q$({_intern:e,_key:t},r){const n=t(r);return e.has(n)&&(r=e.get(n),e.delete(n)),r}function Z$(e){return e!==null&&typeof e=="object"?e.valueOf():e}function J$(e=Bn){if(e===Bn)return lE;if(typeof e!="function")throw new TypeError("compare is not a function");return(t,r)=>{const n=e(t,r);return n||n===0?n:(e(r,r)===0)-(e(t,t)===0)}}function lE(e,t){return(e==null||!(e>=e))-(t==null||!(t>=t))||(e<t?-1:e>t?1:0)}const eD=Math.sqrt(50),tD=Math.sqrt(10),rD=Math.sqrt(2);function mu(e,t,r){const n=(t-e)/Math.max(0,r),a=Math.floor(Math.log10(n)),s=n/Math.pow(10,a),l=s>=eD?10:s>=tD?5:s>=rD?2:1;let f,d,p;return a<0?(p=Math.pow(10,-a)/l,f=Math.round(e*p),d=Math.round(t*p),f/p<e&&++f,d/p>t&&--d,p=-p):(p=Math.pow(10,a)*l,f=Math.round(e/p),d=Math.round(t/p),f*p<e&&++f,d*p>t&&--d),d<f&&.5<=r&&r<2?mu(e,t,r*2):[f,d,p]}function tg(e,t,r){if(t=+t,e=+e,r=+r,!(r>0))return[];if(e===t)return[e];const n=t<e,[a,s,l]=n?mu(t,e,r):mu(e,t,r);if(!(s>=a))return[];const f=s-a+1,d=new Array(f);if(n)if(l<0)for(let p=0;p<f;++p)d[p]=(s-p)/-l;else for(let p=0;p<f;++p)d[p]=(s-p)*l;else if(l<0)for(let p=0;p<f;++p)d[p]=(a+p)/-l;else for(let p=0;p<f;++p)d[p]=(a+p)*l;return d}function rg(e,t,r){return t=+t,e=+e,r=+r,mu(e,t,r)[2]}function ng(e,t,r){t=+t,e=+e,r=+r;const n=t<e,a=n?rg(t,e,r):rg(e,t,r);return(n?-1:1)*(a<0?1/-a:a)}function tO(e,t){let r;for(const n of e)n!=null&&(r<n||r===void 0&&n>=n)&&(r=n);return r}function rO(e,t){let r;for(const n of e)n!=null&&(r>n||r===void 0&&n>=n)&&(r=n);return r}function uE(e,t,r=0,n=1/0,a){if(t=Math.floor(t),r=Math.floor(Math.max(0,r)),n=Math.floor(Math.min(e.length-1,n)),!(r<=t&&t<=n))return e;for(a=a===void 0?lE:J$(a);n>r;){if(n-r>600){const d=n-r+1,p=t-r+1,v=Math.log(d),u=.5*Math.exp(2*v/3),h=.5*Math.sqrt(v*u*(d-u)/d)*(p-d/2<0?-1:1),g=Math.max(r,Math.floor(t-p*u/d+h)),w=Math.min(n,Math.floor(t+(d-p)*u/d+h));uE(e,t,g,w,a)}const s=e[t];let l=r,f=n;for(Po(e,r,t),a(e[n],s)>0&&Po(e,r,n);l<f;){for(Po(e,l,f),++l,--f;a(e[l],s)<0;)++l;for(;a(e[f],s)>0;)--f}a(e[r],s)===0?Po(e,r,f):(++f,Po(e,f,n)),f<=t&&(r=f+1),t<=f&&(n=f-1)}return e}function Po(e,t,r){const n=e[t];e[t]=e[r],e[r]=n}function nD(e,t,r){if(e=Float64Array.from(Y$(e)),!(!(n=e.length)||isNaN(t=+t))){if(t<=0||n<2)return rO(e);if(t>=1)return tO(e);var n,a=(n-1)*t,s=Math.floor(a),l=tO(uE(e,s).subarray(0,s+1)),f=rO(e.subarray(s+1));return l+(f-l)*(a-s)}}function iD(e,t,r=sE){if(!(!(n=e.length)||isNaN(t=+t))){if(t<=0||n<2)return+r(e[0],0,e);if(t>=1)return+r(e[n-1],n-1,e);var n,a=(n-1)*t,s=Math.floor(a),l=+r(e[s],s,e),f=+r(e[s+1],s+1,e);return l+(f-l)*(a-s)}}function aD(e,t,r){e=+e,t=+t,r=(a=arguments.length)<2?(t=e,e=0,1):a<3?1:+r;for(var n=-1,a=Math.max(0,Math.ceil((t-e)/r))|0,s=new Array(a);++n<a;)s[n]=e+n*r;return s}function xr(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}function hn(e,t){switch(arguments.length){case 0:break;case 1:{typeof e=="function"?this.interpolator(e):this.range(e);break}default:{this.domain(e),typeof t=="function"?this.interpolator(t):this.range(t);break}}return this}const ig=Symbol("implicit");function Ay(){var e=new JS,t=[],r=[],n=ig;function a(s){let l=e.get(s);if(l===void 0){if(n!==ig)return n;e.set(s,l=t.push(s)-1)}return r[l%r.length]}return a.domain=function(s){if(!arguments.length)return t.slice();t=[],e=new JS;for(const l of s)e.has(l)||e.set(l,t.push(l)-1);return a},a.range=function(s){return arguments.length?(r=Array.from(s),a):r.slice()},a.unknown=function(s){return arguments.length?(n=s,a):n},a.copy=function(){return Ay(t,r).unknown(n)},xr.apply(a,arguments),a}function Qo(){var e=Ay().unknown(void 0),t=e.domain,r=e.range,n=0,a=1,s,l,f=!1,d=0,p=0,v=.5;delete e.unknown;function u(){var h=t().length,g=a<n,w=g?a:n,x=g?n:a;s=(x-w)/Math.max(1,h-d+p*2),f&&(s=Math.floor(s)),w+=(x-w-s*(h-d))*v,l=s*(1-d),f&&(w=Math.round(w),l=Math.round(l));var b=aD(h).map(function(O){return w+s*O});return r(g?b.reverse():b)}return e.domain=function(h){return arguments.length?(t(h),u()):t()},e.range=function(h){return arguments.length?([n,a]=h,n=+n,a=+a,u()):[n,a]},e.rangeRound=function(h){return[n,a]=h,n=+n,a=+a,f=!0,u()},e.bandwidth=function(){return l},e.step=function(){return s},e.round=function(h){return arguments.length?(f=!!h,u()):f},e.padding=function(h){return arguments.length?(d=Math.min(1,p=+h),u()):d},e.paddingInner=function(h){return arguments.length?(d=Math.min(1,h),u()):d},e.paddingOuter=function(h){return arguments.length?(p=+h,u()):p},e.align=function(h){return arguments.length?(v=Math.max(0,Math.min(1,h)),u()):v},e.copy=function(){return Qo(t(),[n,a]).round(f).paddingInner(d).paddingOuter(p).align(v)},xr.apply(u(),arguments)}function cE(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return cE(t())},e}function Bo(){return cE(Qo.apply(null,arguments).paddingInner(1))}function Ty(e,t,r){e.prototype=t.prototype=r,r.constructor=e}function fE(e,t){var r=Object.create(e.prototype);for(var n in t)r[n]=t[n];return r}function Ns(){}var Zo=.7,vu=1/Zo,ca="\\s*([+-]?\\d+)\\s*",Jo="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",zr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",oD=/^#([0-9a-f]{3,8})$/,sD=new RegExp(`^rgb\\(${ca},${ca},${ca}\\)$`),lD=new RegExp(`^rgb\\(${zr},${zr},${zr}\\)$`),uD=new RegExp(`^rgba\\(${ca},${ca},${ca},${Jo}\\)$`),cD=new RegExp(`^rgba\\(${zr},${zr},${zr},${Jo}\\)$`),fD=new RegExp(`^hsl\\(${Jo},${zr},${zr}\\)$`),dD=new RegExp(`^hsla\\(${Jo},${zr},${zr},${Jo}\\)$`),nO={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Ty(Ns,es,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:iO,formatHex:iO,formatHex8:pD,formatHsl:hD,formatRgb:aO,toString:aO});function iO(){return this.rgb().formatHex()}function pD(){return this.rgb().formatHex8()}function hD(){return dE(this).formatHsl()}function aO(){return this.rgb().formatRgb()}function es(e){var t,r;return e=(e+"").trim().toLowerCase(),(t=oD.exec(e))?(r=t[1].length,t=parseInt(t[1],16),r===6?oO(t):r===3?new Qt(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):r===8?Gl(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):r===4?Gl(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=sD.exec(e))?new Qt(t[1],t[2],t[3],1):(t=lD.exec(e))?new Qt(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=uD.exec(e))?Gl(t[1],t[2],t[3],t[4]):(t=cD.exec(e))?Gl(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=fD.exec(e))?uO(t[1],t[2]/100,t[3]/100,1):(t=dD.exec(e))?uO(t[1],t[2]/100,t[3]/100,t[4]):nO.hasOwnProperty(e)?oO(nO[e]):e==="transparent"?new Qt(NaN,NaN,NaN,0):null}function oO(e){return new Qt(e>>16&255,e>>8&255,e&255,1)}function Gl(e,t,r,n){return n<=0&&(e=t=r=NaN),new Qt(e,t,r,n)}function mD(e){return e instanceof Ns||(e=es(e)),e?(e=e.rgb(),new Qt(e.r,e.g,e.b,e.opacity)):new Qt}function ag(e,t,r,n){return arguments.length===1?mD(e):new Qt(e,t,r,n??1)}function Qt(e,t,r,n){this.r=+e,this.g=+t,this.b=+r,this.opacity=+n}Ty(Qt,ag,fE(Ns,{brighter(e){return e=e==null?vu:Math.pow(vu,e),new Qt(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Zo:Math.pow(Zo,e),new Qt(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new Qt(vi(this.r),vi(this.g),vi(this.b),gu(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:sO,formatHex:sO,formatHex8:vD,formatRgb:lO,toString:lO}));function sO(){return`#${fi(this.r)}${fi(this.g)}${fi(this.b)}`}function vD(){return`#${fi(this.r)}${fi(this.g)}${fi(this.b)}${fi((isNaN(this.opacity)?1:this.opacity)*255)}`}function lO(){const e=gu(this.opacity);return`${e===1?"rgb(":"rgba("}${vi(this.r)}, ${vi(this.g)}, ${vi(this.b)}${e===1?")":`, ${e})`}`}function gu(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function vi(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function fi(e){return e=vi(e),(e<16?"0":"")+e.toString(16)}function uO(e,t,r,n){return n<=0?e=t=r=NaN:r<=0||r>=1?e=t=NaN:t<=0&&(e=NaN),new Nr(e,t,r,n)}function dE(e){if(e instanceof Nr)return new Nr(e.h,e.s,e.l,e.opacity);if(e instanceof Ns||(e=es(e)),!e)return new Nr;if(e instanceof Nr)return e;e=e.rgb();var t=e.r/255,r=e.g/255,n=e.b/255,a=Math.min(t,r,n),s=Math.max(t,r,n),l=NaN,f=s-a,d=(s+a)/2;return f?(t===s?l=(r-n)/f+(r<n)*6:r===s?l=(n-t)/f+2:l=(t-r)/f+4,f/=d<.5?s+a:2-s-a,l*=60):f=d>0&&d<1?0:l,new Nr(l,f,d,e.opacity)}function gD(e,t,r,n){return arguments.length===1?dE(e):new Nr(e,t,r,n??1)}function Nr(e,t,r,n){this.h=+e,this.s=+t,this.l=+r,this.opacity=+n}Ty(Nr,gD,fE(Ns,{brighter(e){return e=e==null?vu:Math.pow(vu,e),new Nr(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Zo:Math.pow(Zo,e),new Nr(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,r=this.l,n=r+(r<.5?r:1-r)*t,a=2*r-n;return new Qt(qm(e>=240?e-240:e+120,a,n),qm(e,a,n),qm(e<120?e+240:e-120,a,n),this.opacity)},clamp(){return new Nr(cO(this.h),Vl(this.s),Vl(this.l),gu(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=gu(this.opacity);return`${e===1?"hsl(":"hsla("}${cO(this.h)}, ${Vl(this.s)*100}%, ${Vl(this.l)*100}%${e===1?")":`, ${e})`}`}}));function cO(e){return e=(e||0)%360,e<0?e+360:e}function Vl(e){return Math.max(0,Math.min(1,e||0))}function qm(e,t,r){return(e<60?t+(r-t)*e/60:e<180?r:e<240?t+(r-t)*(240-e)/60:t)*255}const Py=e=>()=>e;function yD(e,t){return function(r){return e+r*t}}function bD(e,t,r){return e=Math.pow(e,r),t=Math.pow(t,r)-e,r=1/r,function(n){return Math.pow(e+n*t,r)}}function xD(e){return(e=+e)==1?pE:function(t,r){return r-t?bD(t,r,e):Py(isNaN(t)?r:t)}}function pE(e,t){var r=t-e;return r?yD(e,r):Py(isNaN(e)?t:e)}const fO=(function e(t){var r=xD(t);function n(a,s){var l=r((a=ag(a)).r,(s=ag(s)).r),f=r(a.g,s.g),d=r(a.b,s.b),p=pE(a.opacity,s.opacity);return function(v){return a.r=l(v),a.g=f(v),a.b=d(v),a.opacity=p(v),a+""}}return n.gamma=e,n})(1);function wD(e,t){t||(t=[]);var r=e?Math.min(t.length,e.length):0,n=t.slice(),a;return function(s){for(a=0;a<r;++a)n[a]=e[a]*(1-s)+t[a]*s;return n}}function _D(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function SD(e,t){var r=t?t.length:0,n=e?Math.min(r,e.length):0,a=new Array(n),s=new Array(r),l;for(l=0;l<n;++l)a[l]=Da(e[l],t[l]);for(;l<r;++l)s[l]=t[l];return function(f){for(l=0;l<n;++l)s[l]=a[l](f);return s}}function OD(e,t){var r=new Date;return e=+e,t=+t,function(n){return r.setTime(e*(1-n)+t*n),r}}function yu(e,t){return e=+e,t=+t,function(r){return e*(1-r)+t*r}}function AD(e,t){var r={},n={},a;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(a in t)a in e?r[a]=Da(e[a],t[a]):n[a]=t[a];return function(s){for(a in r)n[a]=r[a](s);return n}}var og=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,zm=new RegExp(og.source,"g");function TD(e){return function(){return e}}function PD(e){return function(t){return e(t)+""}}function ED(e,t){var r=og.lastIndex=zm.lastIndex=0,n,a,s,l=-1,f=[],d=[];for(e=e+"",t=t+"";(n=og.exec(e))&&(a=zm.exec(t));)(s=a.index)>r&&(s=t.slice(r,s),f[l]?f[l]+=s:f[++l]=s),(n=n[0])===(a=a[0])?f[l]?f[l]+=a:f[++l]=a:(f[++l]=null,d.push({i:l,x:yu(n,a)})),r=zm.lastIndex;return r<t.length&&(s=t.slice(r),f[l]?f[l]+=s:f[++l]=s),f.length<2?d[0]?PD(d[0].x):TD(t):(t=d.length,function(p){for(var v=0,u;v<t;++v)f[(u=d[v]).i]=u.x(p);return f.join("")})}function Da(e,t){var r=typeof t,n;return t==null||r==="boolean"?Py(t):(r==="number"?yu:r==="string"?(n=es(t))?(t=n,fO):ED:t instanceof es?fO:t instanceof Date?OD:_D(t)?wD:Array.isArray(t)?SD:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?AD:yu)(e,t)}function Ey(e,t){return e=+e,t=+t,function(r){return Math.round(e*(1-r)+t*r)}}function jD(e,t){t===void 0&&(t=e,e=Da);for(var r=0,n=t.length-1,a=t[0],s=new Array(n<0?0:n);r<n;)s[r]=e(a,a=t[++r]);return function(l){var f=Math.max(0,Math.min(n-1,Math.floor(l*=n)));return s[f](l-f)}}function kD(e){return function(){return e}}function bu(e){return+e}var dO=[0,1];function zt(e){return e}function sg(e,t){return(t-=e=+e)?function(r){return(r-e)/t}:kD(isNaN(t)?NaN:.5)}function ND(e,t){var r;return e>t&&(r=e,e=t,t=r),function(n){return Math.max(e,Math.min(t,n))}}function CD(e,t,r){var n=e[0],a=e[1],s=t[0],l=t[1];return a<n?(n=sg(a,n),s=r(l,s)):(n=sg(n,a),s=r(s,l)),function(f){return s(n(f))}}function ID(e,t,r){var n=Math.min(e.length,t.length)-1,a=new Array(n),s=new Array(n),l=-1;for(e[n]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++l<n;)a[l]=sg(e[l],e[l+1]),s[l]=r(t[l],t[l+1]);return function(f){var d=ks(e,f,1,n)-1;return s[d](a[d](f))}}function Cs(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function hc(){var e=dO,t=dO,r=Da,n,a,s,l=zt,f,d,p;function v(){var h=Math.min(e.length,t.length);return l!==zt&&(l=ND(e[0],e[h-1])),f=h>2?ID:CD,d=p=null,u}function u(h){return h==null||isNaN(h=+h)?s:(d||(d=f(e.map(n),t,r)))(n(l(h)))}return u.invert=function(h){return l(a((p||(p=f(t,e.map(n),yu)))(h)))},u.domain=function(h){return arguments.length?(e=Array.from(h,bu),v()):e.slice()},u.range=function(h){return arguments.length?(t=Array.from(h),v()):t.slice()},u.rangeRound=function(h){return t=Array.from(h),r=Ey,v()},u.clamp=function(h){return arguments.length?(l=h?!0:zt,v()):l!==zt},u.interpolate=function(h){return arguments.length?(r=h,v()):r},u.unknown=function(h){return arguments.length?(s=h,u):s},function(h,g){return n=h,a=g,v()}}function jy(){return hc()(zt,zt)}function MD(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function xu(e,t){if(!isFinite(e)||e===0)return null;var r=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"),n=e.slice(0,r);return[n.length>1?n[0]+n.slice(2):n,+e.slice(r+1)]}function ga(e){return e=xu(Math.abs(e)),e?e[1]:NaN}function RD(e,t){return function(r,n){for(var a=r.length,s=[],l=0,f=e[0],d=0;a>0&&f>0&&(d+f+1>n&&(f=Math.max(1,n-d)),s.push(r.substring(a-=f,a+f)),!((d+=f+1)>n));)f=e[l=(l+1)%e.length];return s.reverse().join(t)}}function $D(e){return function(t){return t.replace(/[0-9]/g,function(r){return e[+r]})}}var DD=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function ts(e){if(!(t=DD.exec(e)))throw new Error("invalid format: "+e);var t;return new ky({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}ts.prototype=ky.prototype;function ky(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}ky.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function LD(e){e:for(var t=e.length,r=1,n=-1,a;r<t;++r)switch(e[r]){case".":n=a=r;break;case"0":n===0&&(n=r),a=r;break;default:if(!+e[r])break e;n>0&&(n=0);break}return n>0?e.slice(0,n)+e.slice(a+1):e}var wu;function BD(e,t){var r=xu(e,t);if(!r)return wu=void 0,e.toPrecision(t);var n=r[0],a=r[1],s=a-(wu=Math.max(-8,Math.min(8,Math.floor(a/3)))*3)+1,l=n.length;return s===l?n:s>l?n+new Array(s-l+1).join("0"):s>0?n.slice(0,s)+"."+n.slice(s):"0."+new Array(1-s).join("0")+xu(e,Math.max(0,t+s-1))[0]}function pO(e,t){var r=xu(e,t);if(!r)return e+"";var n=r[0],a=r[1];return a<0?"0."+new Array(-a).join("0")+n:n.length>a+1?n.slice(0,a+1)+"."+n.slice(a+1):n+new Array(a-n.length+2).join("0")}const hO={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:MD,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>pO(e*100,t),r:pO,s:BD,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function mO(e){return e}var vO=Array.prototype.map,gO=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function qD(e){var t=e.grouping===void 0||e.thousands===void 0?mO:RD(vO.call(e.grouping,Number),e.thousands+""),r=e.currency===void 0?"":e.currency[0]+"",n=e.currency===void 0?"":e.currency[1]+"",a=e.decimal===void 0?".":e.decimal+"",s=e.numerals===void 0?mO:$D(vO.call(e.numerals,String)),l=e.percent===void 0?"%":e.percent+"",f=e.minus===void 0?"−":e.minus+"",d=e.nan===void 0?"NaN":e.nan+"";function p(u,h){u=ts(u);var g=u.fill,w=u.align,x=u.sign,b=u.symbol,O=u.zero,A=u.width,E=u.comma,k=u.precision,T=u.trim,P=u.type;P==="n"?(E=!0,P="g"):hO[P]||(k===void 0&&(k=12),T=!0,P="g"),(O||g==="0"&&w==="=")&&(O=!0,g="0",w="=");var N=(h&&h.prefix!==void 0?h.prefix:"")+(b==="$"?r:b==="#"&&/[boxX]/.test(P)?"0"+P.toLowerCase():""),M=(b==="$"?n:/[%p]/.test(P)?l:"")+(h&&h.suffix!==void 0?h.suffix:""),R=hO[P],Q=/[defgprs%]/.test(P);k=k===void 0?6:/[gprs]/.test(P)?Math.max(1,Math.min(21,k)):Math.max(0,Math.min(20,k));function F(B){var V=N,U=M,Y,J,ee;if(P==="c")U=R(B)+U,B="";else{B=+B;var W=B<0||1/B<0;if(B=isNaN(B)?d:R(Math.abs(B),k),T&&(B=LD(B)),W&&+B==0&&x!=="+"&&(W=!1),V=(W?x==="("?x:f:x==="-"||x==="("?"":x)+V,U=(P==="s"&&!isNaN(B)&&wu!==void 0?gO[8+wu/3]:"")+U+(W&&x==="("?")":""),Q){for(Y=-1,J=B.length;++Y<J;)if(ee=B.charCodeAt(Y),48>ee||ee>57){U=(ee===46?a+B.slice(Y+1):B.slice(Y))+U,B=B.slice(0,Y);break}}}E&&!O&&(B=t(B,1/0));var q=V.length+B.length+U.length,G=q<A?new Array(A-q+1).join(g):"";switch(E&&O&&(B=t(G+B,G.length?A-U.length:1/0),G=""),w){case"<":B=V+B+U+G;break;case"=":B=V+G+B+U;break;case"^":B=G.slice(0,q=G.length>>1)+V+B+U+G.slice(q);break;default:B=G+V+B+U;break}return s(B)}return F.toString=function(){return u+""},F}function v(u,h){var g=Math.max(-8,Math.min(8,Math.floor(ga(h)/3)))*3,w=Math.pow(10,-g),x=p((u=ts(u),u.type="f",u),{suffix:gO[8+g/3]});return function(b){return x(w*b)}}return{format:p,formatPrefix:v}}var Yl,Ny,hE;zD({thousands:",",grouping:[3],currency:["$",""]});function zD(e){return Yl=qD(e),Ny=Yl.format,hE=Yl.formatPrefix,Yl}function FD(e){return Math.max(0,-ga(Math.abs(e)))}function UD(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(ga(t)/3)))*3-ga(Math.abs(e)))}function WD(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,ga(t)-ga(e))+1}function mE(e,t,r,n){var a=ng(e,t,r),s;switch(n=ts(n??",f"),n.type){case"s":{var l=Math.max(Math.abs(e),Math.abs(t));return n.precision==null&&!isNaN(s=UD(a,l))&&(n.precision=s),hE(n,l)}case"":case"e":case"g":case"p":case"r":{n.precision==null&&!isNaN(s=WD(a,Math.max(Math.abs(e),Math.abs(t))))&&(n.precision=s-(n.type==="e"));break}case"f":case"%":{n.precision==null&&!isNaN(s=FD(a))&&(n.precision=s-(n.type==="%")*2);break}}return Ny(n)}function Un(e){var t=e.domain;return e.ticks=function(r){var n=t();return tg(n[0],n[n.length-1],r??10)},e.tickFormat=function(r,n){var a=t();return mE(a[0],a[a.length-1],r??10,n)},e.nice=function(r){r==null&&(r=10);var n=t(),a=0,s=n.length-1,l=n[a],f=n[s],d,p,v=10;for(f<l&&(p=l,l=f,f=p,p=a,a=s,s=p);v-- >0;){if(p=rg(l,f,r),p===d)return n[a]=l,n[s]=f,t(n);if(p>0)l=Math.floor(l/p)*p,f=Math.ceil(f/p)*p;else if(p<0)l=Math.ceil(l*p)/p,f=Math.floor(f*p)/p;else break;d=p}return e},e}function _u(){var e=jy();return e.copy=function(){return Cs(e,_u())},xr.apply(e,arguments),Un(e)}function vE(e){var t;function r(n){return n==null||isNaN(n=+n)?t:n}return r.invert=r,r.domain=r.range=function(n){return arguments.length?(e=Array.from(n,bu),r):e.slice()},r.unknown=function(n){return arguments.length?(t=n,r):t},r.copy=function(){return vE(e).unknown(t)},e=arguments.length?Array.from(e,bu):[0,1],Un(r)}function gE(e,t){e=e.slice();var r=0,n=e.length-1,a=e[r],s=e[n],l;return s<a&&(l=r,r=n,n=l,l=a,a=s,s=l),e[r]=t.floor(a),e[n]=t.ceil(s),e}function yO(e){return Math.log(e)}function bO(e){return Math.exp(e)}function HD(e){return-Math.log(-e)}function GD(e){return-Math.exp(-e)}function VD(e){return isFinite(e)?+("1e"+e):e<0?0:e}function YD(e){return e===10?VD:e===Math.E?Math.exp:t=>Math.pow(e,t)}function KD(e){return e===Math.E?Math.log:e===10&&Math.log10||e===2&&Math.log2||(e=Math.log(e),t=>Math.log(t)/e)}function xO(e){return(t,r)=>-e(-t,r)}function Cy(e){const t=e(yO,bO),r=t.domain;let n=10,a,s;function l(){return a=KD(n),s=YD(n),r()[0]<0?(a=xO(a),s=xO(s),e(HD,GD)):e(yO,bO),t}return t.base=function(f){return arguments.length?(n=+f,l()):n},t.domain=function(f){return arguments.length?(r(f),l()):r()},t.ticks=f=>{const d=r();let p=d[0],v=d[d.length-1];const u=v<p;u&&([p,v]=[v,p]);let h=a(p),g=a(v),w,x;const b=f==null?10:+f;let O=[];if(!(n%1)&&g-h<b){if(h=Math.floor(h),g=Math.ceil(g),p>0){for(;h<=g;++h)for(w=1;w<n;++w)if(x=h<0?w/s(-h):w*s(h),!(x<p)){if(x>v)break;O.push(x)}}else for(;h<=g;++h)for(w=n-1;w>=1;--w)if(x=h>0?w/s(-h):w*s(h),!(x<p)){if(x>v)break;O.push(x)}O.length*2<b&&(O=tg(p,v,b))}else O=tg(h,g,Math.min(g-h,b)).map(s);return u?O.reverse():O},t.tickFormat=(f,d)=>{if(f==null&&(f=10),d==null&&(d=n===10?"s":","),typeof d!="function"&&(!(n%1)&&(d=ts(d)).precision==null&&(d.trim=!0),d=Ny(d)),f===1/0)return d;const p=Math.max(1,n*f/t.ticks().length);return v=>{let u=v/s(Math.round(a(v)));return u*n<n-.5&&(u*=n),u<=p?d(v):""}},t.nice=()=>r(gE(r(),{floor:f=>s(Math.floor(a(f))),ceil:f=>s(Math.ceil(a(f)))})),t}function yE(){const e=Cy(hc()).domain([1,10]);return e.copy=()=>Cs(e,yE()).base(e.base()),xr.apply(e,arguments),e}function wO(e){return function(t){return Math.sign(t)*Math.log1p(Math.abs(t/e))}}function _O(e){return function(t){return Math.sign(t)*Math.expm1(Math.abs(t))*e}}function Iy(e){var t=1,r=e(wO(t),_O(t));return r.constant=function(n){return arguments.length?e(wO(t=+n),_O(t)):t},Un(r)}function bE(){var e=Iy(hc());return e.copy=function(){return Cs(e,bE()).constant(e.constant())},xr.apply(e,arguments)}function SO(e){return function(t){return t<0?-Math.pow(-t,e):Math.pow(t,e)}}function XD(e){return e<0?-Math.sqrt(-e):Math.sqrt(e)}function QD(e){return e<0?-e*e:e*e}function My(e){var t=e(zt,zt),r=1;function n(){return r===1?e(zt,zt):r===.5?e(XD,QD):e(SO(r),SO(1/r))}return t.exponent=function(a){return arguments.length?(r=+a,n()):r},Un(t)}function Ry(){var e=My(hc());return e.copy=function(){return Cs(e,Ry()).exponent(e.exponent())},xr.apply(e,arguments),e}function ZD(){return Ry.apply(null,arguments).exponent(.5)}function OO(e){return Math.sign(e)*e*e}function JD(e){return Math.sign(e)*Math.sqrt(Math.abs(e))}function xE(){var e=jy(),t=[0,1],r=!1,n;function a(s){var l=JD(e(s));return isNaN(l)?n:r?Math.round(l):l}return a.invert=function(s){return e.invert(OO(s))},a.domain=function(s){return arguments.length?(e.domain(s),a):e.domain()},a.range=function(s){return arguments.length?(e.range((t=Array.from(s,bu)).map(OO)),a):t.slice()},a.rangeRound=function(s){return a.range(s).round(!0)},a.round=function(s){return arguments.length?(r=!!s,a):r},a.clamp=function(s){return arguments.length?(e.clamp(s),a):e.clamp()},a.unknown=function(s){return arguments.length?(n=s,a):n},a.copy=function(){return xE(e.domain(),t).round(r).clamp(e.clamp()).unknown(n)},xr.apply(a,arguments),Un(a)}function wE(){var e=[],t=[],r=[],n;function a(){var l=0,f=Math.max(1,t.length);for(r=new Array(f-1);++l<f;)r[l-1]=iD(e,l/f);return s}function s(l){return l==null||isNaN(l=+l)?n:t[ks(r,l)]}return s.invertExtent=function(l){var f=t.indexOf(l);return f<0?[NaN,NaN]:[f>0?r[f-1]:e[0],f<r.length?r[f]:e[e.length-1]]},s.domain=function(l){if(!arguments.length)return e.slice();e=[];for(let f of l)f!=null&&!isNaN(f=+f)&&e.push(f);return e.sort(Bn),a()},s.range=function(l){return arguments.length?(t=Array.from(l),a()):t.slice()},s.unknown=function(l){return arguments.length?(n=l,s):n},s.quantiles=function(){return r.slice()},s.copy=function(){return wE().domain(e).range(t).unknown(n)},xr.apply(s,arguments)}function _E(){var e=0,t=1,r=1,n=[.5],a=[0,1],s;function l(d){return d!=null&&d<=d?a[ks(n,d,0,r)]:s}function f(){var d=-1;for(n=new Array(r);++d<r;)n[d]=((d+1)*t-(d-r)*e)/(r+1);return l}return l.domain=function(d){return arguments.length?([e,t]=d,e=+e,t=+t,f()):[e,t]},l.range=function(d){return arguments.length?(r=(a=Array.from(d)).length-1,f()):a.slice()},l.invertExtent=function(d){var p=a.indexOf(d);return p<0?[NaN,NaN]:p<1?[e,n[0]]:p>=r?[n[r-1],t]:[n[p-1],n[p]]},l.unknown=function(d){return arguments.length&&(s=d),l},l.thresholds=function(){return n.slice()},l.copy=function(){return _E().domain([e,t]).range(a).unknown(s)},xr.apply(Un(l),arguments)}function SE(){var e=[.5],t=[0,1],r,n=1;function a(s){return s!=null&&s<=s?t[ks(e,s,0,n)]:r}return a.domain=function(s){return arguments.length?(e=Array.from(s),n=Math.min(e.length,t.length-1),a):e.slice()},a.range=function(s){return arguments.length?(t=Array.from(s),n=Math.min(e.length,t.length-1),a):t.slice()},a.invertExtent=function(s){var l=t.indexOf(s);return[e[l-1],e[l]]},a.unknown=function(s){return arguments.length?(r=s,a):r},a.copy=function(){return SE().domain(e).range(t).unknown(r)},xr.apply(a,arguments)}const Fm=new Date,Um=new Date;function xt(e,t,r,n){function a(s){return e(s=arguments.length===0?new Date:new Date(+s)),s}return a.floor=s=>(e(s=new Date(+s)),s),a.ceil=s=>(e(s=new Date(s-1)),t(s,1),e(s),s),a.round=s=>{const l=a(s),f=a.ceil(s);return s-l<f-s?l:f},a.offset=(s,l)=>(t(s=new Date(+s),l==null?1:Math.floor(l)),s),a.range=(s,l,f)=>{const d=[];if(s=a.ceil(s),f=f==null?1:Math.floor(f),!(s<l)||!(f>0))return d;let p;do d.push(p=new Date(+s)),t(s,f),e(s);while(p<s&&s<l);return d},a.filter=s=>xt(l=>{if(l>=l)for(;e(l),!s(l);)l.setTime(l-1)},(l,f)=>{if(l>=l)if(f<0)for(;++f<=0;)for(;t(l,-1),!s(l););else for(;--f>=0;)for(;t(l,1),!s(l););}),r&&(a.count=(s,l)=>(Fm.setTime(+s),Um.setTime(+l),e(Fm),e(Um),Math.floor(r(Fm,Um))),a.every=s=>(s=Math.floor(s),!isFinite(s)||!(s>0)?null:s>1?a.filter(n?l=>n(l)%s===0:l=>a.count(0,l)%s===0):a)),a}const Su=xt(()=>{},(e,t)=>{e.setTime(+e+t)},(e,t)=>t-e);Su.every=e=>(e=Math.floor(e),!isFinite(e)||!(e>0)?null:e>1?xt(t=>{t.setTime(Math.floor(t/e)*e)},(t,r)=>{t.setTime(+t+r*e)},(t,r)=>(r-t)/e):Su);Su.range;const an=1e3,gr=an*60,on=gr*60,un=on*24,$y=un*7,AO=un*30,Wm=un*365,di=xt(e=>{e.setTime(e-e.getMilliseconds())},(e,t)=>{e.setTime(+e+t*an)},(e,t)=>(t-e)/an,e=>e.getUTCSeconds());di.range;const Dy=xt(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*an)},(e,t)=>{e.setTime(+e+t*gr)},(e,t)=>(t-e)/gr,e=>e.getMinutes());Dy.range;const Ly=xt(e=>{e.setUTCSeconds(0,0)},(e,t)=>{e.setTime(+e+t*gr)},(e,t)=>(t-e)/gr,e=>e.getUTCMinutes());Ly.range;const By=xt(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*an-e.getMinutes()*gr)},(e,t)=>{e.setTime(+e+t*on)},(e,t)=>(t-e)/on,e=>e.getHours());By.range;const qy=xt(e=>{e.setUTCMinutes(0,0,0)},(e,t)=>{e.setTime(+e+t*on)},(e,t)=>(t-e)/on,e=>e.getUTCHours());qy.range;const Is=xt(e=>e.setHours(0,0,0,0),(e,t)=>e.setDate(e.getDate()+t),(e,t)=>(t-e-(t.getTimezoneOffset()-e.getTimezoneOffset())*gr)/un,e=>e.getDate()-1);Is.range;const mc=xt(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/un,e=>e.getUTCDate()-1);mc.range;const OE=xt(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/un,e=>Math.floor(e/un));OE.range;function Ti(e){return xt(t=>{t.setDate(t.getDate()-(t.getDay()+7-e)%7),t.setHours(0,0,0,0)},(t,r)=>{t.setDate(t.getDate()+r*7)},(t,r)=>(r-t-(r.getTimezoneOffset()-t.getTimezoneOffset())*gr)/$y)}const vc=Ti(0),Ou=Ti(1),eL=Ti(2),tL=Ti(3),ya=Ti(4),rL=Ti(5),nL=Ti(6);vc.range;Ou.range;eL.range;tL.range;ya.range;rL.range;nL.range;function Pi(e){return xt(t=>{t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+7-e)%7),t.setUTCHours(0,0,0,0)},(t,r)=>{t.setUTCDate(t.getUTCDate()+r*7)},(t,r)=>(r-t)/$y)}const gc=Pi(0),Au=Pi(1),iL=Pi(2),aL=Pi(3),ba=Pi(4),oL=Pi(5),sL=Pi(6);gc.range;Au.range;iL.range;aL.range;ba.range;oL.range;sL.range;const zy=xt(e=>{e.setDate(1),e.setHours(0,0,0,0)},(e,t)=>{e.setMonth(e.getMonth()+t)},(e,t)=>t.getMonth()-e.getMonth()+(t.getFullYear()-e.getFullYear())*12,e=>e.getMonth());zy.range;const Fy=xt(e=>{e.setUTCDate(1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCMonth(e.getUTCMonth()+t)},(e,t)=>t.getUTCMonth()-e.getUTCMonth()+(t.getUTCFullYear()-e.getUTCFullYear())*12,e=>e.getUTCMonth());Fy.range;const cn=xt(e=>{e.setMonth(0,1),e.setHours(0,0,0,0)},(e,t)=>{e.setFullYear(e.getFullYear()+t)},(e,t)=>t.getFullYear()-e.getFullYear(),e=>e.getFullYear());cn.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:xt(t=>{t.setFullYear(Math.floor(t.getFullYear()/e)*e),t.setMonth(0,1),t.setHours(0,0,0,0)},(t,r)=>{t.setFullYear(t.getFullYear()+r*e)});cn.range;const fn=xt(e=>{e.setUTCMonth(0,1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCFullYear(e.getUTCFullYear()+t)},(e,t)=>t.getUTCFullYear()-e.getUTCFullYear(),e=>e.getUTCFullYear());fn.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:xt(t=>{t.setUTCFullYear(Math.floor(t.getUTCFullYear()/e)*e),t.setUTCMonth(0,1),t.setUTCHours(0,0,0,0)},(t,r)=>{t.setUTCFullYear(t.getUTCFullYear()+r*e)});fn.range;function AE(e,t,r,n,a,s){const l=[[di,1,an],[di,5,5*an],[di,15,15*an],[di,30,30*an],[s,1,gr],[s,5,5*gr],[s,15,15*gr],[s,30,30*gr],[a,1,on],[a,3,3*on],[a,6,6*on],[a,12,12*on],[n,1,un],[n,2,2*un],[r,1,$y],[t,1,AO],[t,3,3*AO],[e,1,Wm]];function f(p,v,u){const h=v<p;h&&([p,v]=[v,p]);const g=u&&typeof u.range=="function"?u:d(p,v,u),w=g?g.range(p,+v+1):[];return h?w.reverse():w}function d(p,v,u){const h=Math.abs(v-p)/u,g=Oy(([,,b])=>b).right(l,h);if(g===l.length)return e.every(ng(p/Wm,v/Wm,u));if(g===0)return Su.every(Math.max(ng(p,v,u),1));const[w,x]=l[h/l[g-1][2]<l[g][2]/h?g-1:g];return w.every(x)}return[f,d]}const[lL,uL]=AE(fn,Fy,gc,OE,qy,Ly),[cL,fL]=AE(cn,zy,vc,Is,By,Dy);function Hm(e){if(0<=e.y&&e.y<100){var t=new Date(-1,e.m,e.d,e.H,e.M,e.S,e.L);return t.setFullYear(e.y),t}return new Date(e.y,e.m,e.d,e.H,e.M,e.S,e.L)}function Gm(e){if(0<=e.y&&e.y<100){var t=new Date(Date.UTC(-1,e.m,e.d,e.H,e.M,e.S,e.L));return t.setUTCFullYear(e.y),t}return new Date(Date.UTC(e.y,e.m,e.d,e.H,e.M,e.S,e.L))}function Eo(e,t,r){return{y:e,m:t,d:r,H:0,M:0,S:0,L:0}}function dL(e){var t=e.dateTime,r=e.date,n=e.time,a=e.periods,s=e.days,l=e.shortDays,f=e.months,d=e.shortMonths,p=jo(a),v=ko(a),u=jo(s),h=ko(s),g=jo(l),w=ko(l),x=jo(f),b=ko(f),O=jo(d),A=ko(d),E={a:ee,A:W,b:q,B:G,c:null,d:NO,e:NO,f:RL,g:HL,G:VL,H:CL,I:IL,j:ML,L:TE,m:$L,M:DL,p:I,q:z,Q:MO,s:RO,S:LL,u:BL,U:qL,V:zL,w:FL,W:UL,x:null,X:null,y:WL,Y:GL,Z:YL,"%":IO},k={a:se,A:ue,b:he,B:Se,c:null,d:CO,e:CO,f:ZL,g:l3,G:c3,H:KL,I:XL,j:QL,L:EE,m:JL,M:e3,p:je,q:Oe,Q:MO,s:RO,S:t3,u:r3,U:n3,V:i3,w:a3,W:o3,x:null,X:null,y:s3,Y:u3,Z:f3,"%":IO},T={a:Q,A:F,b:B,B:V,c:U,d:jO,e:jO,f:EL,g:EO,G:PO,H:kO,I:kO,j:OL,L:PL,m:SL,M:AL,p:R,q:_L,Q:kL,s:NL,S:TL,u:gL,U:yL,V:bL,w:vL,W:xL,x:Y,X:J,y:EO,Y:PO,Z:wL,"%":jL};E.x=P(r,E),E.X=P(n,E),E.c=P(t,E),k.x=P(r,k),k.X=P(n,k),k.c=P(t,k);function P(ae,be){return function(Te){var ne=[],qe=-1,Pe=0,Ze=ae.length,Je,ct,wt;for(Te instanceof Date||(Te=new Date(+Te));++qe<Ze;)ae.charCodeAt(qe)===37&&(ne.push(ae.slice(Pe,qe)),(ct=TO[Je=ae.charAt(++qe)])!=null?Je=ae.charAt(++qe):ct=Je==="e"?" ":"0",(wt=be[Je])&&(Je=wt(Te,ct)),ne.push(Je),Pe=qe+1);return ne.push(ae.slice(Pe,qe)),ne.join("")}}function N(ae,be){return function(Te){var ne=Eo(1900,void 0,1),qe=M(ne,ae,Te+="",0),Pe,Ze;if(qe!=Te.length)return null;if("Q"in ne)return new Date(ne.Q);if("s"in ne)return new Date(ne.s*1e3+("L"in ne?ne.L:0));if(be&&!("Z"in ne)&&(ne.Z=0),"p"in ne&&(ne.H=ne.H%12+ne.p*12),ne.m===void 0&&(ne.m="q"in ne?ne.q:0),"V"in ne){if(ne.V<1||ne.V>53)return null;"w"in ne||(ne.w=1),"Z"in ne?(Pe=Gm(Eo(ne.y,0,1)),Ze=Pe.getUTCDay(),Pe=Ze>4||Ze===0?Au.ceil(Pe):Au(Pe),Pe=mc.offset(Pe,(ne.V-1)*7),ne.y=Pe.getUTCFullYear(),ne.m=Pe.getUTCMonth(),ne.d=Pe.getUTCDate()+(ne.w+6)%7):(Pe=Hm(Eo(ne.y,0,1)),Ze=Pe.getDay(),Pe=Ze>4||Ze===0?Ou.ceil(Pe):Ou(Pe),Pe=Is.offset(Pe,(ne.V-1)*7),ne.y=Pe.getFullYear(),ne.m=Pe.getMonth(),ne.d=Pe.getDate()+(ne.w+6)%7)}else("W"in ne||"U"in ne)&&("w"in ne||(ne.w="u"in ne?ne.u%7:"W"in ne?1:0),Ze="Z"in ne?Gm(Eo(ne.y,0,1)).getUTCDay():Hm(Eo(ne.y,0,1)).getDay(),ne.m=0,ne.d="W"in ne?(ne.w+6)%7+ne.W*7-(Ze+5)%7:ne.w+ne.U*7-(Ze+6)%7);return"Z"in ne?(ne.H+=ne.Z/100|0,ne.M+=ne.Z%100,Gm(ne)):Hm(ne)}}function M(ae,be,Te,ne){for(var qe=0,Pe=be.length,Ze=Te.length,Je,ct;qe<Pe;){if(ne>=Ze)return-1;if(Je=be.charCodeAt(qe++),Je===37){if(Je=be.charAt(qe++),ct=T[Je in TO?be.charAt(qe++):Je],!ct||(ne=ct(ae,Te,ne))<0)return-1}else if(Je!=Te.charCodeAt(ne++))return-1}return ne}function R(ae,be,Te){var ne=p.exec(be.slice(Te));return ne?(ae.p=v.get(ne[0].toLowerCase()),Te+ne[0].length):-1}function Q(ae,be,Te){var ne=g.exec(be.slice(Te));return ne?(ae.w=w.get(ne[0].toLowerCase()),Te+ne[0].length):-1}function F(ae,be,Te){var ne=u.exec(be.slice(Te));return ne?(ae.w=h.get(ne[0].toLowerCase()),Te+ne[0].length):-1}function B(ae,be,Te){var ne=O.exec(be.slice(Te));return ne?(ae.m=A.get(ne[0].toLowerCase()),Te+ne[0].length):-1}function V(ae,be,Te){var ne=x.exec(be.slice(Te));return ne?(ae.m=b.get(ne[0].toLowerCase()),Te+ne[0].length):-1}function U(ae,be,Te){return M(ae,t,be,Te)}function Y(ae,be,Te){return M(ae,r,be,Te)}function J(ae,be,Te){return M(ae,n,be,Te)}function ee(ae){return l[ae.getDay()]}function W(ae){return s[ae.getDay()]}function q(ae){return d[ae.getMonth()]}function G(ae){return f[ae.getMonth()]}function I(ae){return a[+(ae.getHours()>=12)]}function z(ae){return 1+~~(ae.getMonth()/3)}function se(ae){return l[ae.getUTCDay()]}function ue(ae){return s[ae.getUTCDay()]}function he(ae){return d[ae.getUTCMonth()]}function Se(ae){return f[ae.getUTCMonth()]}function je(ae){return a[+(ae.getUTCHours()>=12)]}function Oe(ae){return 1+~~(ae.getUTCMonth()/3)}return{format:function(ae){var be=P(ae+="",E);return be.toString=function(){return ae},be},parse:function(ae){var be=N(ae+="",!1);return be.toString=function(){return ae},be},utcFormat:function(ae){var be=P(ae+="",k);return be.toString=function(){return ae},be},utcParse:function(ae){var be=N(ae+="",!0);return be.toString=function(){return ae},be}}}var TO={"-":"",_:" ",0:"0"},Pt=/^\s*\d+/,pL=/^%/,hL=/[\\^$*+?|[\]().{}]/g;function Me(e,t,r){var n=e<0?"-":"",a=(n?-e:e)+"",s=a.length;return n+(s<r?new Array(r-s+1).join(t)+a:a)}function mL(e){return e.replace(hL,"\\$&")}function jo(e){return new RegExp("^(?:"+e.map(mL).join("|")+")","i")}function ko(e){return new Map(e.map((t,r)=>[t.toLowerCase(),r]))}function vL(e,t,r){var n=Pt.exec(t.slice(r,r+1));return n?(e.w=+n[0],r+n[0].length):-1}function gL(e,t,r){var n=Pt.exec(t.slice(r,r+1));return n?(e.u=+n[0],r+n[0].length):-1}function yL(e,t,r){var n=Pt.exec(t.slice(r,r+2));return n?(e.U=+n[0],r+n[0].length):-1}function bL(e,t,r){var n=Pt.exec(t.slice(r,r+2));return n?(e.V=+n[0],r+n[0].length):-1}function xL(e,t,r){var n=Pt.exec(t.slice(r,r+2));return n?(e.W=+n[0],r+n[0].length):-1}function PO(e,t,r){var n=Pt.exec(t.slice(r,r+4));return n?(e.y=+n[0],r+n[0].length):-1}function EO(e,t,r){var n=Pt.exec(t.slice(r,r+2));return n?(e.y=+n[0]+(+n[0]>68?1900:2e3),r+n[0].length):-1}function wL(e,t,r){var n=/^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(r,r+6));return n?(e.Z=n[1]?0:-(n[2]+(n[3]||"00")),r+n[0].length):-1}function _L(e,t,r){var n=Pt.exec(t.slice(r,r+1));return n?(e.q=n[0]*3-3,r+n[0].length):-1}function SL(e,t,r){var n=Pt.exec(t.slice(r,r+2));return n?(e.m=n[0]-1,r+n[0].length):-1}function jO(e,t,r){var n=Pt.exec(t.slice(r,r+2));return n?(e.d=+n[0],r+n[0].length):-1}function OL(e,t,r){var n=Pt.exec(t.slice(r,r+3));return n?(e.m=0,e.d=+n[0],r+n[0].length):-1}function kO(e,t,r){var n=Pt.exec(t.slice(r,r+2));return n?(e.H=+n[0],r+n[0].length):-1}function AL(e,t,r){var n=Pt.exec(t.slice(r,r+2));return n?(e.M=+n[0],r+n[0].length):-1}function TL(e,t,r){var n=Pt.exec(t.slice(r,r+2));return n?(e.S=+n[0],r+n[0].length):-1}function PL(e,t,r){var n=Pt.exec(t.slice(r,r+3));return n?(e.L=+n[0],r+n[0].length):-1}function EL(e,t,r){var n=Pt.exec(t.slice(r,r+6));return n?(e.L=Math.floor(n[0]/1e3),r+n[0].length):-1}function jL(e,t,r){var n=pL.exec(t.slice(r,r+1));return n?r+n[0].length:-1}function kL(e,t,r){var n=Pt.exec(t.slice(r));return n?(e.Q=+n[0],r+n[0].length):-1}function NL(e,t,r){var n=Pt.exec(t.slice(r));return n?(e.s=+n[0],r+n[0].length):-1}function NO(e,t){return Me(e.getDate(),t,2)}function CL(e,t){return Me(e.getHours(),t,2)}function IL(e,t){return Me(e.getHours()%12||12,t,2)}function ML(e,t){return Me(1+Is.count(cn(e),e),t,3)}function TE(e,t){return Me(e.getMilliseconds(),t,3)}function RL(e,t){return TE(e,t)+"000"}function $L(e,t){return Me(e.getMonth()+1,t,2)}function DL(e,t){return Me(e.getMinutes(),t,2)}function LL(e,t){return Me(e.getSeconds(),t,2)}function BL(e){var t=e.getDay();return t===0?7:t}function qL(e,t){return Me(vc.count(cn(e)-1,e),t,2)}function PE(e){var t=e.getDay();return t>=4||t===0?ya(e):ya.ceil(e)}function zL(e,t){return e=PE(e),Me(ya.count(cn(e),e)+(cn(e).getDay()===4),t,2)}function FL(e){return e.getDay()}function UL(e,t){return Me(Ou.count(cn(e)-1,e),t,2)}function WL(e,t){return Me(e.getFullYear()%100,t,2)}function HL(e,t){return e=PE(e),Me(e.getFullYear()%100,t,2)}function GL(e,t){return Me(e.getFullYear()%1e4,t,4)}function VL(e,t){var r=e.getDay();return e=r>=4||r===0?ya(e):ya.ceil(e),Me(e.getFullYear()%1e4,t,4)}function YL(e){var t=e.getTimezoneOffset();return(t>0?"-":(t*=-1,"+"))+Me(t/60|0,"0",2)+Me(t%60,"0",2)}function CO(e,t){return Me(e.getUTCDate(),t,2)}function KL(e,t){return Me(e.getUTCHours(),t,2)}function XL(e,t){return Me(e.getUTCHours()%12||12,t,2)}function QL(e,t){return Me(1+mc.count(fn(e),e),t,3)}function EE(e,t){return Me(e.getUTCMilliseconds(),t,3)}function ZL(e,t){return EE(e,t)+"000"}function JL(e,t){return Me(e.getUTCMonth()+1,t,2)}function e3(e,t){return Me(e.getUTCMinutes(),t,2)}function t3(e,t){return Me(e.getUTCSeconds(),t,2)}function r3(e){var t=e.getUTCDay();return t===0?7:t}function n3(e,t){return Me(gc.count(fn(e)-1,e),t,2)}function jE(e){var t=e.getUTCDay();return t>=4||t===0?ba(e):ba.ceil(e)}function i3(e,t){return e=jE(e),Me(ba.count(fn(e),e)+(fn(e).getUTCDay()===4),t,2)}function a3(e){return e.getUTCDay()}function o3(e,t){return Me(Au.count(fn(e)-1,e),t,2)}function s3(e,t){return Me(e.getUTCFullYear()%100,t,2)}function l3(e,t){return e=jE(e),Me(e.getUTCFullYear()%100,t,2)}function u3(e,t){return Me(e.getUTCFullYear()%1e4,t,4)}function c3(e,t){var r=e.getUTCDay();return e=r>=4||r===0?ba(e):ba.ceil(e),Me(e.getUTCFullYear()%1e4,t,4)}function f3(){return"+0000"}function IO(){return"%"}function MO(e){return+e}function RO(e){return Math.floor(+e/1e3)}var na,kE,NE;d3({dateTime:"%x, %X",date:"%-m/%-d/%Y",time:"%-I:%M:%S %p",periods:["AM","PM"],days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],shortDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],months:["January","February","March","April","May","June","July","August","September","October","November","December"],shortMonths:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]});function d3(e){return na=dL(e),kE=na.format,na.parse,NE=na.utcFormat,na.utcParse,na}function p3(e){return new Date(e)}function h3(e){return e instanceof Date?+e:+new Date(+e)}function Uy(e,t,r,n,a,s,l,f,d,p){var v=jy(),u=v.invert,h=v.domain,g=p(".%L"),w=p(":%S"),x=p("%I:%M"),b=p("%I %p"),O=p("%a %d"),A=p("%b %d"),E=p("%B"),k=p("%Y");function T(P){return(d(P)<P?g:f(P)<P?w:l(P)<P?x:s(P)<P?b:n(P)<P?a(P)<P?O:A:r(P)<P?E:k)(P)}return v.invert=function(P){return new Date(u(P))},v.domain=function(P){return arguments.length?h(Array.from(P,h3)):h().map(p3)},v.ticks=function(P){var N=h();return e(N[0],N[N.length-1],P??10)},v.tickFormat=function(P,N){return N==null?T:p(N)},v.nice=function(P){var N=h();return(!P||typeof P.range!="function")&&(P=t(N[0],N[N.length-1],P??10)),P?h(gE(N,P)):v},v.copy=function(){return Cs(v,Uy(e,t,r,n,a,s,l,f,d,p))},v}function m3(){return xr.apply(Uy(cL,fL,cn,zy,vc,Is,By,Dy,di,kE).domain([new Date(2e3,0,1),new Date(2e3,0,2)]),arguments)}function v3(){return xr.apply(Uy(lL,uL,fn,Fy,gc,mc,qy,Ly,di,NE).domain([Date.UTC(2e3,0,1),Date.UTC(2e3,0,2)]),arguments)}function yc(){var e=0,t=1,r,n,a,s,l=zt,f=!1,d;function p(u){return u==null||isNaN(u=+u)?d:l(a===0?.5:(u=(s(u)-r)*a,f?Math.max(0,Math.min(1,u)):u))}p.domain=function(u){return arguments.length?([e,t]=u,r=s(e=+e),n=s(t=+t),a=r===n?0:1/(n-r),p):[e,t]},p.clamp=function(u){return arguments.length?(f=!!u,p):f},p.interpolator=function(u){return arguments.length?(l=u,p):l};function v(u){return function(h){var g,w;return arguments.length?([g,w]=h,l=u(g,w),p):[l(0),l(1)]}}return p.range=v(Da),p.rangeRound=v(Ey),p.unknown=function(u){return arguments.length?(d=u,p):d},function(u){return s=u,r=u(e),n=u(t),a=r===n?0:1/(n-r),p}}function Wn(e,t){return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown())}function CE(){var e=Un(yc()(zt));return e.copy=function(){return Wn(e,CE())},hn.apply(e,arguments)}function IE(){var e=Cy(yc()).domain([1,10]);return e.copy=function(){return Wn(e,IE()).base(e.base())},hn.apply(e,arguments)}function ME(){var e=Iy(yc());return e.copy=function(){return Wn(e,ME()).constant(e.constant())},hn.apply(e,arguments)}function Wy(){var e=My(yc());return e.copy=function(){return Wn(e,Wy()).exponent(e.exponent())},hn.apply(e,arguments)}function g3(){return Wy.apply(null,arguments).exponent(.5)}function RE(){var e=[],t=zt;function r(n){if(n!=null&&!isNaN(n=+n))return t((ks(e,n,1)-1)/(e.length-1))}return r.domain=function(n){if(!arguments.length)return e.slice();e=[];for(let a of n)a!=null&&!isNaN(a=+a)&&e.push(a);return e.sort(Bn),r},r.interpolator=function(n){return arguments.length?(t=n,r):t},r.range=function(){return e.map((n,a)=>t(a/(e.length-1)))},r.quantiles=function(n){return Array.from({length:n+1},(a,s)=>nD(e,s/n))},r.copy=function(){return RE(t).domain(e)},hn.apply(r,arguments)}function bc(){var e=0,t=.5,r=1,n=1,a,s,l,f,d,p=zt,v,u=!1,h;function g(x){return isNaN(x=+x)?h:(x=.5+((x=+v(x))-s)*(n*x<n*s?f:d),p(u?Math.max(0,Math.min(1,x)):x))}g.domain=function(x){return arguments.length?([e,t,r]=x,a=v(e=+e),s=v(t=+t),l=v(r=+r),f=a===s?0:.5/(s-a),d=s===l?0:.5/(l-s),n=s<a?-1:1,g):[e,t,r]},g.clamp=function(x){return arguments.length?(u=!!x,g):u},g.interpolator=function(x){return arguments.length?(p=x,g):p};function w(x){return function(b){var O,A,E;return arguments.length?([O,A,E]=b,p=jD(x,[O,A,E]),g):[p(0),p(.5),p(1)]}}return g.range=w(Da),g.rangeRound=w(Ey),g.unknown=function(x){return arguments.length?(h=x,g):h},function(x){return v=x,a=x(e),s=x(t),l=x(r),f=a===s?0:.5/(s-a),d=s===l?0:.5/(l-s),n=s<a?-1:1,g}}function $E(){var e=Un(bc()(zt));return e.copy=function(){return Wn(e,$E())},hn.apply(e,arguments)}function DE(){var e=Cy(bc()).domain([.1,1,10]);return e.copy=function(){return Wn(e,DE()).base(e.base())},hn.apply(e,arguments)}function LE(){var e=Iy(bc());return e.copy=function(){return Wn(e,LE()).constant(e.constant())},hn.apply(e,arguments)}function Hy(){var e=My(bc());return e.copy=function(){return Wn(e,Hy()).exponent(e.exponent())},hn.apply(e,arguments)}function y3(){return Hy.apply(null,arguments).exponent(.5)}const $O=Object.freeze(Object.defineProperty({__proto__:null,scaleBand:Qo,scaleDiverging:$E,scaleDivergingLog:DE,scaleDivergingPow:Hy,scaleDivergingSqrt:y3,scaleDivergingSymlog:LE,scaleIdentity:vE,scaleImplicit:ig,scaleLinear:_u,scaleLog:yE,scaleOrdinal:Ay,scalePoint:Bo,scalePow:Ry,scaleQuantile:wE,scaleQuantize:_E,scaleRadial:xE,scaleSequential:CE,scaleSequentialLog:IE,scaleSequentialPow:Wy,scaleSequentialQuantile:RE,scaleSequentialSqrt:g3,scaleSequentialSymlog:ME,scaleSqrt:ZD,scaleSymlog:bE,scaleThreshold:SE,scaleTime:m3,scaleUtc:v3,tickFormat:mE},Symbol.toStringTag,{value:"Module"}));var Vm,DO;function BE(){if(DO)return Vm;DO=1;var e=Ma();function t(r,n,a){for(var s=-1,l=r.length;++s<l;){var f=r[s],d=n(f);if(d!=null&&(p===void 0?d===d&&!e(d):a(d,p)))var p=d,v=f}return v}return Vm=t,Vm}var Ym,LO;function b3(){if(LO)return Ym;LO=1;function e(t,r){return t>r}return Ym=e,Ym}var Km,BO;function x3(){if(BO)return Km;BO=1;var e=BE(),t=b3(),r=$a();function n(a){return a&&a.length?e(a,r,t):void 0}return Km=n,Km}var w3=x3();const xc=He(w3);var Xm,qO;function _3(){if(qO)return Xm;qO=1;function e(t,r){return t<r}return Xm=e,Xm}var Qm,zO;function S3(){if(zO)return Qm;zO=1;var e=BE(),t=_3(),r=$a();function n(a){return a&&a.length?e(a,r,t):void 0}return Qm=n,Qm}var O3=S3();const wc=He(O3);var Zm,FO;function A3(){if(FO)return Zm;FO=1;var e=sy(),t=Fn(),r=KP(),n=Zt();function a(s,l){var f=n(s)?e:r;return f(s,t(l,3))}return Zm=a,Zm}var Jm,UO;function T3(){if(UO)return Jm;UO=1;var e=VP(),t=A3();function r(n,a){return e(t(n,a),1)}return Jm=r,Jm}var P3=T3();const E3=He(P3);var ev,WO;function j3(){if(WO)return ev;WO=1;var e=xy();function t(r,n){return e(r,n)}return ev=t,ev}var k3=j3();const Gy=He(k3);var La=1e9,N3={precision:20,rounding:4,toExpNeg:-7,toExpPos:21,LN10:"2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"},Yy,tt=!0,br="[DecimalError] ",gi=br+"Invalid argument: ",Vy=br+"Exponent out of range: ",Ba=Math.floor,ui=Math.pow,C3=/^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,or,At=1e7,Qe=7,qE=9007199254740991,Tu=Ba(qE/Qe),pe={};pe.absoluteValue=pe.abs=function(){var e=new this.constructor(this);return e.s&&(e.s=1),e};pe.comparedTo=pe.cmp=function(e){var t,r,n,a,s=this;if(e=new s.constructor(e),s.s!==e.s)return s.s||-e.s;if(s.e!==e.e)return s.e>e.e^s.s<0?1:-1;for(n=s.d.length,a=e.d.length,t=0,r=n<a?n:a;t<r;++t)if(s.d[t]!==e.d[t])return s.d[t]>e.d[t]^s.s<0?1:-1;return n===a?0:n>a^s.s<0?1:-1};pe.decimalPlaces=pe.dp=function(){var e=this,t=e.d.length-1,r=(t-e.e)*Qe;if(t=e.d[t],t)for(;t%10==0;t/=10)r--;return r<0?0:r};pe.dividedBy=pe.div=function(e){return ln(this,new this.constructor(e))};pe.dividedToIntegerBy=pe.idiv=function(e){var t=this,r=t.constructor;return We(ln(t,new r(e),0,1),r.precision)};pe.equals=pe.eq=function(e){return!this.cmp(e)};pe.exponent=function(){return pt(this)};pe.greaterThan=pe.gt=function(e){return this.cmp(e)>0};pe.greaterThanOrEqualTo=pe.gte=function(e){return this.cmp(e)>=0};pe.isInteger=pe.isint=function(){return this.e>this.d.length-2};pe.isNegative=pe.isneg=function(){return this.s<0};pe.isPositive=pe.ispos=function(){return this.s>0};pe.isZero=function(){return this.s===0};pe.lessThan=pe.lt=function(e){return this.cmp(e)<0};pe.lessThanOrEqualTo=pe.lte=function(e){return this.cmp(e)<1};pe.logarithm=pe.log=function(e){var t,r=this,n=r.constructor,a=n.precision,s=a+5;if(e===void 0)e=new n(10);else if(e=new n(e),e.s<1||e.eq(or))throw Error(br+"NaN");if(r.s<1)throw Error(br+(r.s?"NaN":"-Infinity"));return r.eq(or)?new n(0):(tt=!1,t=ln(rs(r,s),rs(e,s),s),tt=!0,We(t,a))};pe.minus=pe.sub=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?UE(t,e):zE(t,(e.s=-e.s,e))};pe.modulo=pe.mod=function(e){var t,r=this,n=r.constructor,a=n.precision;if(e=new n(e),!e.s)throw Error(br+"NaN");return r.s?(tt=!1,t=ln(r,e,0,1).times(e),tt=!0,r.minus(t)):We(new n(r),a)};pe.naturalExponential=pe.exp=function(){return FE(this)};pe.naturalLogarithm=pe.ln=function(){return rs(this)};pe.negated=pe.neg=function(){var e=new this.constructor(this);return e.s=-e.s||0,e};pe.plus=pe.add=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?zE(t,e):UE(t,(e.s=-e.s,e))};pe.precision=pe.sd=function(e){var t,r,n,a=this;if(e!==void 0&&e!==!!e&&e!==1&&e!==0)throw Error(gi+e);if(t=pt(a)+1,n=a.d.length-1,r=n*Qe+1,n=a.d[n],n){for(;n%10==0;n/=10)r--;for(n=a.d[0];n>=10;n/=10)r++}return e&&t>r?t:r};pe.squareRoot=pe.sqrt=function(){var e,t,r,n,a,s,l,f=this,d=f.constructor;if(f.s<1){if(!f.s)return new d(0);throw Error(br+"NaN")}for(e=pt(f),tt=!1,a=Math.sqrt(+f),a==0||a==1/0?(t=qr(f.d),(t.length+e)%2==0&&(t+="0"),a=Math.sqrt(t),e=Ba((e+1)/2)-(e<0||e%2),a==1/0?t="5e"+e:(t=a.toExponential(),t=t.slice(0,t.indexOf("e")+1)+e),n=new d(t)):n=new d(a.toString()),r=d.precision,a=l=r+3;;)if(s=n,n=s.plus(ln(f,s,l+2)).times(.5),qr(s.d).slice(0,l)===(t=qr(n.d)).slice(0,l)){if(t=t.slice(l-3,l+1),a==l&&t=="4999"){if(We(s,r+1,0),s.times(s).eq(f)){n=s;break}}else if(t!="9999")break;l+=4}return tt=!0,We(n,r)};pe.times=pe.mul=function(e){var t,r,n,a,s,l,f,d,p,v=this,u=v.constructor,h=v.d,g=(e=new u(e)).d;if(!v.s||!e.s)return new u(0);for(e.s*=v.s,r=v.e+e.e,d=h.length,p=g.length,d<p&&(s=h,h=g,g=s,l=d,d=p,p=l),s=[],l=d+p,n=l;n--;)s.push(0);for(n=p;--n>=0;){for(t=0,a=d+n;a>n;)f=s[a]+g[n]*h[a-n-1]+t,s[a--]=f%At|0,t=f/At|0;s[a]=(s[a]+t)%At|0}for(;!s[--l];)s.pop();return t?++r:s.shift(),e.d=s,e.e=r,tt?We(e,u.precision):e};pe.toDecimalPlaces=pe.todp=function(e,t){var r=this,n=r.constructor;return r=new n(r),e===void 0?r:(Ur(e,0,La),t===void 0?t=n.rounding:Ur(t,0,8),We(r,e+pt(r)+1,t))};pe.toExponential=function(e,t){var r,n=this,a=n.constructor;return e===void 0?r=wi(n,!0):(Ur(e,0,La),t===void 0?t=a.rounding:Ur(t,0,8),n=We(new a(n),e+1,t),r=wi(n,!0,e+1)),r};pe.toFixed=function(e,t){var r,n,a=this,s=a.constructor;return e===void 0?wi(a):(Ur(e,0,La),t===void 0?t=s.rounding:Ur(t,0,8),n=We(new s(a),e+pt(a)+1,t),r=wi(n.abs(),!1,e+pt(n)+1),a.isneg()&&!a.isZero()?"-"+r:r)};pe.toInteger=pe.toint=function(){var e=this,t=e.constructor;return We(new t(e),pt(e)+1,t.rounding)};pe.toNumber=function(){return+this};pe.toPower=pe.pow=function(e){var t,r,n,a,s,l,f=this,d=f.constructor,p=12,v=+(e=new d(e));if(!e.s)return new d(or);if(f=new d(f),!f.s){if(e.s<1)throw Error(br+"Infinity");return f}if(f.eq(or))return f;if(n=d.precision,e.eq(or))return We(f,n);if(t=e.e,r=e.d.length-1,l=t>=r,s=f.s,l){if((r=v<0?-v:v)<=qE){for(a=new d(or),t=Math.ceil(n/Qe+4),tt=!1;r%2&&(a=a.times(f),GO(a.d,t)),r=Ba(r/2),r!==0;)f=f.times(f),GO(f.d,t);return tt=!0,e.s<0?new d(or).div(a):We(a,n)}}else if(s<0)throw Error(br+"NaN");return s=s<0&&e.d[Math.max(t,r)]&1?-1:1,f.s=1,tt=!1,a=e.times(rs(f,n+p)),tt=!0,a=FE(a),a.s=s,a};pe.toPrecision=function(e,t){var r,n,a=this,s=a.constructor;return e===void 0?(r=pt(a),n=wi(a,r<=s.toExpNeg||r>=s.toExpPos)):(Ur(e,1,La),t===void 0?t=s.rounding:Ur(t,0,8),a=We(new s(a),e,t),r=pt(a),n=wi(a,e<=r||r<=s.toExpNeg,e)),n};pe.toSignificantDigits=pe.tosd=function(e,t){var r=this,n=r.constructor;return e===void 0?(e=n.precision,t=n.rounding):(Ur(e,1,La),t===void 0?t=n.rounding:Ur(t,0,8)),We(new n(r),e,t)};pe.toString=pe.valueOf=pe.val=pe.toJSON=pe[Symbol.for("nodejs.util.inspect.custom")]=function(){var e=this,t=pt(e),r=e.constructor;return wi(e,t<=r.toExpNeg||t>=r.toExpPos)};function zE(e,t){var r,n,a,s,l,f,d,p,v=e.constructor,u=v.precision;if(!e.s||!t.s)return t.s||(t=new v(e)),tt?We(t,u):t;if(d=e.d,p=t.d,l=e.e,a=t.e,d=d.slice(),s=l-a,s){for(s<0?(n=d,s=-s,f=p.length):(n=p,a=l,f=d.length),l=Math.ceil(u/Qe),f=l>f?l+1:f+1,s>f&&(s=f,n.length=1),n.reverse();s--;)n.push(0);n.reverse()}for(f=d.length,s=p.length,f-s<0&&(s=f,n=p,p=d,d=n),r=0;s;)r=(d[--s]=d[s]+p[s]+r)/At|0,d[s]%=At;for(r&&(d.unshift(r),++a),f=d.length;d[--f]==0;)d.pop();return t.d=d,t.e=a,tt?We(t,u):t}function Ur(e,t,r){if(e!==~~e||e<t||e>r)throw Error(gi+e)}function qr(e){var t,r,n,a=e.length-1,s="",l=e[0];if(a>0){for(s+=l,t=1;t<a;t++)n=e[t]+"",r=Qe-n.length,r&&(s+=$n(r)),s+=n;l=e[t],n=l+"",r=Qe-n.length,r&&(s+=$n(r))}else if(l===0)return"0";for(;l%10===0;)l/=10;return s+l}var ln=(function(){function e(n,a){var s,l=0,f=n.length;for(n=n.slice();f--;)s=n[f]*a+l,n[f]=s%At|0,l=s/At|0;return l&&n.unshift(l),n}function t(n,a,s,l){var f,d;if(s!=l)d=s>l?1:-1;else for(f=d=0;f<s;f++)if(n[f]!=a[f]){d=n[f]>a[f]?1:-1;break}return d}function r(n,a,s){for(var l=0;s--;)n[s]-=l,l=n[s]<a[s]?1:0,n[s]=l*At+n[s]-a[s];for(;!n[0]&&n.length>1;)n.shift()}return function(n,a,s,l){var f,d,p,v,u,h,g,w,x,b,O,A,E,k,T,P,N,M,R=n.constructor,Q=n.s==a.s?1:-1,F=n.d,B=a.d;if(!n.s)return new R(n);if(!a.s)throw Error(br+"Division by zero");for(d=n.e-a.e,N=B.length,T=F.length,g=new R(Q),w=g.d=[],p=0;B[p]==(F[p]||0);)++p;if(B[p]>(F[p]||0)&&--d,s==null?A=s=R.precision:l?A=s+(pt(n)-pt(a))+1:A=s,A<0)return new R(0);if(A=A/Qe+2|0,p=0,N==1)for(v=0,B=B[0],A++;(p<T||v)&&A--;p++)E=v*At+(F[p]||0),w[p]=E/B|0,v=E%B|0;else{for(v=At/(B[0]+1)|0,v>1&&(B=e(B,v),F=e(F,v),N=B.length,T=F.length),k=N,x=F.slice(0,N),b=x.length;b<N;)x[b++]=0;M=B.slice(),M.unshift(0),P=B[0],B[1]>=At/2&&++P;do v=0,f=t(B,x,N,b),f<0?(O=x[0],N!=b&&(O=O*At+(x[1]||0)),v=O/P|0,v>1?(v>=At&&(v=At-1),u=e(B,v),h=u.length,b=x.length,f=t(u,x,h,b),f==1&&(v--,r(u,N<h?M:B,h))):(v==0&&(f=v=1),u=B.slice()),h=u.length,h<b&&u.unshift(0),r(x,u,b),f==-1&&(b=x.length,f=t(B,x,N,b),f<1&&(v++,r(x,N<b?M:B,b))),b=x.length):f===0&&(v++,x=[0]),w[p++]=v,f&&x[0]?x[b++]=F[k]||0:(x=[F[k]],b=1);while((k++<T||x[0]!==void 0)&&A--)}return w[0]||w.shift(),g.e=d,We(g,l?s+pt(g)+1:s)}})();function FE(e,t){var r,n,a,s,l,f,d=0,p=0,v=e.constructor,u=v.precision;if(pt(e)>16)throw Error(Vy+pt(e));if(!e.s)return new v(or);for(tt=!1,f=u,l=new v(.03125);e.abs().gte(.1);)e=e.times(l),p+=5;for(n=Math.log(ui(2,p))/Math.LN10*2+5|0,f+=n,r=a=s=new v(or),v.precision=f;;){if(a=We(a.times(e),f),r=r.times(++d),l=s.plus(ln(a,r,f)),qr(l.d).slice(0,f)===qr(s.d).slice(0,f)){for(;p--;)s=We(s.times(s),f);return v.precision=u,t==null?(tt=!0,We(s,u)):s}s=l}}function pt(e){for(var t=e.e*Qe,r=e.d[0];r>=10;r/=10)t++;return t}function tv(e,t,r){if(t>e.LN10.sd())throw tt=!0,r&&(e.precision=r),Error(br+"LN10 precision limit exceeded");return We(new e(e.LN10),t)}function $n(e){for(var t="";e--;)t+="0";return t}function rs(e,t){var r,n,a,s,l,f,d,p,v,u=1,h=10,g=e,w=g.d,x=g.constructor,b=x.precision;if(g.s<1)throw Error(br+(g.s?"NaN":"-Infinity"));if(g.eq(or))return new x(0);if(t==null?(tt=!1,p=b):p=t,g.eq(10))return t==null&&(tt=!0),tv(x,p);if(p+=h,x.precision=p,r=qr(w),n=r.charAt(0),s=pt(g),Math.abs(s)<15e14){for(;n<7&&n!=1||n==1&&r.charAt(1)>3;)g=g.times(e),r=qr(g.d),n=r.charAt(0),u++;s=pt(g),n>1?(g=new x("0."+r),s++):g=new x(n+"."+r.slice(1))}else return d=tv(x,p+2,b).times(s+""),g=rs(new x(n+"."+r.slice(1)),p-h).plus(d),x.precision=b,t==null?(tt=!0,We(g,b)):g;for(f=l=g=ln(g.minus(or),g.plus(or),p),v=We(g.times(g),p),a=3;;){if(l=We(l.times(v),p),d=f.plus(ln(l,new x(a),p)),qr(d.d).slice(0,p)===qr(f.d).slice(0,p))return f=f.times(2),s!==0&&(f=f.plus(tv(x,p+2,b).times(s+""))),f=ln(f,new x(u),p),x.precision=b,t==null?(tt=!0,We(f,b)):f;f=d,a+=2}}function HO(e,t){var r,n,a;for((r=t.indexOf("."))>-1&&(t=t.replace(".","")),(n=t.search(/e/i))>0?(r<0&&(r=n),r+=+t.slice(n+1),t=t.substring(0,n)):r<0&&(r=t.length),n=0;t.charCodeAt(n)===48;)++n;for(a=t.length;t.charCodeAt(a-1)===48;)--a;if(t=t.slice(n,a),t){if(a-=n,r=r-n-1,e.e=Ba(r/Qe),e.d=[],n=(r+1)%Qe,r<0&&(n+=Qe),n<a){for(n&&e.d.push(+t.slice(0,n)),a-=Qe;n<a;)e.d.push(+t.slice(n,n+=Qe));t=t.slice(n),n=Qe-t.length}else n-=a;for(;n--;)t+="0";if(e.d.push(+t),tt&&(e.e>Tu||e.e<-Tu))throw Error(Vy+r)}else e.s=0,e.e=0,e.d=[0];return e}function We(e,t,r){var n,a,s,l,f,d,p,v,u=e.d;for(l=1,s=u[0];s>=10;s/=10)l++;if(n=t-l,n<0)n+=Qe,a=t,p=u[v=0];else{if(v=Math.ceil((n+1)/Qe),s=u.length,v>=s)return e;for(p=s=u[v],l=1;s>=10;s/=10)l++;n%=Qe,a=n-Qe+l}if(r!==void 0&&(s=ui(10,l-a-1),f=p/s%10|0,d=t<0||u[v+1]!==void 0||p%s,d=r<4?(f||d)&&(r==0||r==(e.s<0?3:2)):f>5||f==5&&(r==4||d||r==6&&(n>0?a>0?p/ui(10,l-a):0:u[v-1])%10&1||r==(e.s<0?8:7))),t<1||!u[0])return d?(s=pt(e),u.length=1,t=t-s-1,u[0]=ui(10,(Qe-t%Qe)%Qe),e.e=Ba(-t/Qe)||0):(u.length=1,u[0]=e.e=e.s=0),e;if(n==0?(u.length=v,s=1,v--):(u.length=v+1,s=ui(10,Qe-n),u[v]=a>0?(p/ui(10,l-a)%ui(10,a)|0)*s:0),d)for(;;)if(v==0){(u[0]+=s)==At&&(u[0]=1,++e.e);break}else{if(u[v]+=s,u[v]!=At)break;u[v--]=0,s=1}for(n=u.length;u[--n]===0;)u.pop();if(tt&&(e.e>Tu||e.e<-Tu))throw Error(Vy+pt(e));return e}function UE(e,t){var r,n,a,s,l,f,d,p,v,u,h=e.constructor,g=h.precision;if(!e.s||!t.s)return t.s?t.s=-t.s:t=new h(e),tt?We(t,g):t;if(d=e.d,u=t.d,n=t.e,p=e.e,d=d.slice(),l=p-n,l){for(v=l<0,v?(r=d,l=-l,f=u.length):(r=u,n=p,f=d.length),a=Math.max(Math.ceil(g/Qe),f)+2,l>a&&(l=a,r.length=1),r.reverse(),a=l;a--;)r.push(0);r.reverse()}else{for(a=d.length,f=u.length,v=a<f,v&&(f=a),a=0;a<f;a++)if(d[a]!=u[a]){v=d[a]<u[a];break}l=0}for(v&&(r=d,d=u,u=r,t.s=-t.s),f=d.length,a=u.length-f;a>0;--a)d[f++]=0;for(a=u.length;a>l;){if(d[--a]<u[a]){for(s=a;s&&d[--s]===0;)d[s]=At-1;--d[s],d[a]+=At}d[a]-=u[a]}for(;d[--f]===0;)d.pop();for(;d[0]===0;d.shift())--n;return d[0]?(t.d=d,t.e=n,tt?We(t,g):t):new h(0)}function wi(e,t,r){var n,a=pt(e),s=qr(e.d),l=s.length;return t?(r&&(n=r-l)>0?s=s.charAt(0)+"."+s.slice(1)+$n(n):l>1&&(s=s.charAt(0)+"."+s.slice(1)),s=s+(a<0?"e":"e+")+a):a<0?(s="0."+$n(-a-1)+s,r&&(n=r-l)>0&&(s+=$n(n))):a>=l?(s+=$n(a+1-l),r&&(n=r-a-1)>0&&(s=s+"."+$n(n))):((n=a+1)<l&&(s=s.slice(0,n)+"."+s.slice(n)),r&&(n=r-l)>0&&(a+1===l&&(s+="."),s+=$n(n))),e.s<0?"-"+s:s}function GO(e,t){if(e.length>t)return e.length=t,!0}function WE(e){var t,r,n;function a(s){var l=this;if(!(l instanceof a))return new a(s);if(l.constructor=a,s instanceof a){l.s=s.s,l.e=s.e,l.d=(s=s.d)?s.slice():s;return}if(typeof s=="number"){if(s*0!==0)throw Error(gi+s);if(s>0)l.s=1;else if(s<0)s=-s,l.s=-1;else{l.s=0,l.e=0,l.d=[0];return}if(s===~~s&&s<1e7){l.e=0,l.d=[s];return}return HO(l,s.toString())}else if(typeof s!="string")throw Error(gi+s);if(s.charCodeAt(0)===45?(s=s.slice(1),l.s=-1):l.s=1,C3.test(s))HO(l,s);else throw Error(gi+s)}if(a.prototype=pe,a.ROUND_UP=0,a.ROUND_DOWN=1,a.ROUND_CEIL=2,a.ROUND_FLOOR=3,a.ROUND_HALF_UP=4,a.ROUND_HALF_DOWN=5,a.ROUND_HALF_EVEN=6,a.ROUND_HALF_CEIL=7,a.ROUND_HALF_FLOOR=8,a.clone=WE,a.config=a.set=I3,e===void 0&&(e={}),e)for(n=["precision","rounding","toExpNeg","toExpPos","LN10"],t=0;t<n.length;)e.hasOwnProperty(r=n[t++])||(e[r]=this[r]);return a.config(e),a}function I3(e){if(!e||typeof e!="object")throw Error(br+"Object expected");var t,r,n,a=["precision",1,La,"rounding",0,8,"toExpNeg",-1/0,0,"toExpPos",0,1/0];for(t=0;t<a.length;t+=3)if((n=e[r=a[t]])!==void 0)if(Ba(n)===n&&n>=a[t+1]&&n<=a[t+2])this[r]=n;else throw Error(gi+r+": "+n);if((n=e[r="LN10"])!==void 0)if(n==Math.LN10)this[r]=new this(n);else throw Error(gi+r+": "+n);return this}var Yy=WE(N3);or=new Yy(1);const Ue=Yy;function M3(e){return L3(e)||D3(e)||$3(e)||R3()}function R3(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function $3(e,t){if(e){if(typeof e=="string")return lg(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return lg(e,t)}}function D3(e){if(typeof Symbol<"u"&&Symbol.iterator in Object(e))return Array.from(e)}function L3(e){if(Array.isArray(e))return lg(e)}function lg(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}var B3=function(t){return t},HE={},GE=function(t){return t===HE},VO=function(t){return function r(){return arguments.length===0||arguments.length===1&&GE(arguments.length<=0?void 0:arguments[0])?r:t.apply(void 0,arguments)}},q3=function e(t,r){return t===1?r:VO(function(){for(var n=arguments.length,a=new Array(n),s=0;s<n;s++)a[s]=arguments[s];var l=a.filter(function(f){return f!==HE}).length;return l>=t?r.apply(void 0,a):e(t-l,VO(function(){for(var f=arguments.length,d=new Array(f),p=0;p<f;p++)d[p]=arguments[p];var v=a.map(function(u){return GE(u)?d.shift():u});return r.apply(void 0,M3(v).concat(d))}))})},_c=function(t){return q3(t.length,t)},ug=function(t,r){for(var n=[],a=t;a<r;++a)n[a-t]=a;return n},z3=_c(function(e,t){return Array.isArray(t)?t.map(e):Object.keys(t).map(function(r){return t[r]}).map(e)}),F3=function(){for(var t=arguments.length,r=new Array(t),n=0;n<t;n++)r[n]=arguments[n];if(!r.length)return B3;var a=r.reverse(),s=a[0],l=a.slice(1);return function(){return l.reduce(function(f,d){return d(f)},s.apply(void 0,arguments))}},cg=function(t){return Array.isArray(t)?t.reverse():t.split("").reverse.join("")},VE=function(t){var r=null,n=null;return function(){for(var a=arguments.length,s=new Array(a),l=0;l<a;l++)s[l]=arguments[l];return r&&s.every(function(f,d){return f===r[d]})||(r=s,n=t.apply(void 0,s)),n}};function U3(e){var t;return e===0?t=1:t=Math.floor(new Ue(e).abs().log(10).toNumber())+1,t}function W3(e,t,r){for(var n=new Ue(e),a=0,s=[];n.lt(t)&&a<1e5;)s.push(n.toNumber()),n=n.add(r),a++;return s}var H3=_c(function(e,t,r){var n=+e,a=+t;return n+r*(a-n)}),G3=_c(function(e,t,r){var n=t-+e;return n=n||1/0,(r-e)/n}),V3=_c(function(e,t,r){var n=t-+e;return n=n||1/0,Math.max(0,Math.min(1,(r-e)/n))});const Sc={rangeStep:W3,getDigitCount:U3,interpolateNumber:H3,uninterpolateNumber:G3,uninterpolateTruncation:V3};function fg(e){return X3(e)||K3(e)||YE(e)||Y3()}function Y3(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function K3(e){if(typeof Symbol<"u"&&Symbol.iterator in Object(e))return Array.from(e)}function X3(e){if(Array.isArray(e))return dg(e)}function ns(e,t){return J3(e)||Z3(e,t)||YE(e,t)||Q3()}function Q3(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function YE(e,t){if(e){if(typeof e=="string")return dg(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return dg(e,t)}}function dg(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function Z3(e,t){if(!(typeof Symbol>"u"||!(Symbol.iterator in Object(e)))){var r=[],n=!0,a=!1,s=void 0;try{for(var l=e[Symbol.iterator](),f;!(n=(f=l.next()).done)&&(r.push(f.value),!(t&&r.length===t));n=!0);}catch(d){a=!0,s=d}finally{try{!n&&l.return!=null&&l.return()}finally{if(a)throw s}}return r}}function J3(e){if(Array.isArray(e))return e}function KE(e){var t=ns(e,2),r=t[0],n=t[1],a=r,s=n;return r>n&&(a=n,s=r),[a,s]}function XE(e,t,r){if(e.lte(0))return new Ue(0);var n=Sc.getDigitCount(e.toNumber()),a=new Ue(10).pow(n),s=e.div(a),l=n!==1?.05:.1,f=new Ue(Math.ceil(s.div(l).toNumber())).add(r).mul(l),d=f.mul(a);return t?d:new Ue(Math.ceil(d))}function eB(e,t,r){var n=1,a=new Ue(e);if(!a.isint()&&r){var s=Math.abs(e);s<1?(n=new Ue(10).pow(Sc.getDigitCount(e)-1),a=new Ue(Math.floor(a.div(n).toNumber())).mul(n)):s>1&&(a=new Ue(Math.floor(e)))}else e===0?a=new Ue(Math.floor((t-1)/2)):r||(a=new Ue(Math.floor(e)));var l=Math.floor((t-1)/2),f=F3(z3(function(d){return a.add(new Ue(d-l).mul(n)).toNumber()}),ug);return f(0,t)}function QE(e,t,r,n){var a=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0;if(!Number.isFinite((t-e)/(r-1)))return{step:new Ue(0),tickMin:new Ue(0),tickMax:new Ue(0)};var s=XE(new Ue(t).sub(e).div(r-1),n,a),l;e<=0&&t>=0?l=new Ue(0):(l=new Ue(e).add(t).div(2),l=l.sub(new Ue(l).mod(s)));var f=Math.ceil(l.sub(e).div(s).toNumber()),d=Math.ceil(new Ue(t).sub(l).div(s).toNumber()),p=f+d+1;return p>r?QE(e,t,r,n,a+1):(p<r&&(d=t>0?d+(r-p):d,f=t>0?f:f+(r-p)),{step:s,tickMin:l.sub(new Ue(f).mul(s)),tickMax:l.add(new Ue(d).mul(s))})}function tB(e){var t=ns(e,2),r=t[0],n=t[1],a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:6,s=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,l=Math.max(a,2),f=KE([r,n]),d=ns(f,2),p=d[0],v=d[1];if(p===-1/0||v===1/0){var u=v===1/0?[p].concat(fg(ug(0,a-1).map(function(){return 1/0}))):[].concat(fg(ug(0,a-1).map(function(){return-1/0})),[v]);return r>n?cg(u):u}if(p===v)return eB(p,a,s);var h=QE(p,v,l,s),g=h.step,w=h.tickMin,x=h.tickMax,b=Sc.rangeStep(w,x.add(new Ue(.1).mul(g)),g);return r>n?cg(b):b}function rB(e,t){var r=ns(e,2),n=r[0],a=r[1],s=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,l=KE([n,a]),f=ns(l,2),d=f[0],p=f[1];if(d===-1/0||p===1/0)return[n,a];if(d===p)return[d];var v=Math.max(t,2),u=XE(new Ue(p).sub(d).div(v-1),s,0),h=[].concat(fg(Sc.rangeStep(new Ue(d),new Ue(p).sub(new Ue(.99).mul(u)),u)),[p]);return n>a?cg(h):h}var nB=VE(tB),iB=VE(rB),aB="Invariant failed";function _i(e,t){throw new Error(aB)}var oB=["offset","layout","width","dataKey","data","dataPointFormatter","xAxis","yAxis"];function xa(e){"@babel/helpers - typeof";return xa=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},xa(e)}function Pu(){return Pu=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Pu.apply(this,arguments)}function sB(e,t){return fB(e)||cB(e,t)||uB(e,t)||lB()}function lB(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function uB(e,t){if(e){if(typeof e=="string")return YO(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return YO(e,t)}}function YO(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function cB(e,t){var r=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(r!=null){var n,a,s,l,f=[],d=!0,p=!1;try{if(s=(r=r.call(e)).next,t!==0)for(;!(d=(n=s.call(r)).done)&&(f.push(n.value),f.length!==t);d=!0);}catch(v){p=!0,a=v}finally{try{if(!d&&r.return!=null&&(l=r.return(),Object(l)!==l))return}finally{if(p)throw a}}return f}}function fB(e){if(Array.isArray(e))return e}function dB(e,t){if(e==null)return{};var r=pB(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function pB(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}function hB(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function mB(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,ej(n.key),n)}}function vB(e,t,r){return t&&mB(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function gB(e,t,r){return t=Eu(t),yB(e,ZE()?Reflect.construct(t,r||[],Eu(e).constructor):t.apply(e,r))}function yB(e,t){if(t&&(xa(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return bB(e)}function bB(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function ZE(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(ZE=function(){return!!e})()}function Eu(e){return Eu=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},Eu(e)}function xB(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&pg(e,t)}function pg(e,t){return pg=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},pg(e,t)}function JE(e,t,r){return t=ej(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function ej(e){var t=wB(e,"string");return xa(t)=="symbol"?t:t+""}function wB(e,t){if(xa(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(xa(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}var Oc=(function(e){function t(){return hB(this,t),gB(this,t,arguments)}return xB(t,e),vB(t,[{key:"render",value:function(){var n=this.props,a=n.offset,s=n.layout,l=n.width,f=n.dataKey,d=n.data,p=n.dataPointFormatter,v=n.xAxis,u=n.yAxis,h=dB(n,oB),g=Be(h,!1);this.props.direction==="x"&&v.type!=="number"&&_i();var w=d.map(function(x){var b=p(x,f),O=b.x,A=b.y,E=b.value,k=b.errorVal;if(!k)return null;var T=[],P,N;if(Array.isArray(k)){var M=sB(k,2);P=M[0],N=M[1]}else P=N=k;if(s==="vertical"){var R=v.scale,Q=A+a,F=Q+l,B=Q-l,V=R(E-P),U=R(E+N);T.push({x1:U,y1:F,x2:U,y2:B}),T.push({x1:V,y1:Q,x2:U,y2:Q}),T.push({x1:V,y1:F,x2:V,y2:B})}else if(s==="horizontal"){var Y=u.scale,J=O+a,ee=J-l,W=J+l,q=Y(E-P),G=Y(E+N);T.push({x1:ee,y1:G,x2:W,y2:G}),T.push({x1:J,y1:q,x2:J,y2:G}),T.push({x1:ee,y1:q,x2:W,y2:q})}return X.createElement(Tt,Pu({className:"recharts-errorBar",key:"bar-".concat(T.map(function(I){return"".concat(I.x1,"-").concat(I.x2,"-").concat(I.y1,"-").concat(I.y2)}))},g),T.map(function(I){return X.createElement("line",Pu({},I,{key:"line-".concat(I.x1,"-").concat(I.x2,"-").concat(I.y1,"-").concat(I.y2)}))}))});return X.createElement(Tt,{className:"recharts-errorBars"},w)}}])})(X.Component);JE(Oc,"defaultProps",{stroke:"black",strokeWidth:1.5,width:5,offset:0,layout:"horizontal"});JE(Oc,"displayName","ErrorBar");function is(e){"@babel/helpers - typeof";return is=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},is(e)}function KO(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function si(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?KO(Object(r),!0).forEach(function(n){_B(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):KO(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function _B(e,t,r){return t=SB(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function SB(e){var t=OB(e,"string");return is(t)=="symbol"?t:t+""}function OB(e,t){if(is(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(is(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var tj=function(t){var r=t.children,n=t.formattedGraphicalItems,a=t.legendWidth,s=t.legendContent,l=ar(r,ua);if(!l)return null;var f=ua.defaultProps,d=f!==void 0?si(si({},f),l.props):{},p;return l.props&&l.props.payload?p=l.props&&l.props.payload:s==="children"?p=(n||[]).reduce(function(v,u){var h=u.item,g=u.props,w=g.sectors||g.data||[];return v.concat(w.map(function(x){return{type:l.props.iconType||h.props.legendType,value:x.name,color:x.fill,payload:x}}))},[]):p=(n||[]).map(function(v){var u=v.item,h=u.type.defaultProps,g=h!==void 0?si(si({},h),u.props):{},w=g.dataKey,x=g.name,b=g.legendType,O=g.hide;return{inactive:O,dataKey:w,type:d.iconType||b||"square",color:Ky(u),value:x||w,payload:g}}),si(si(si({},d),ua.getWithHeight(l,a)),{},{payload:p,item:l})};function as(e){"@babel/helpers - typeof";return as=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},as(e)}function XO(e){return EB(e)||PB(e)||TB(e)||AB()}function AB(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function TB(e,t){if(e){if(typeof e=="string")return hg(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return hg(e,t)}}function PB(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function EB(e){if(Array.isArray(e))return hg(e)}function hg(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function QO(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function st(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?QO(Object(r),!0).forEach(function(n){fa(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):QO(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function fa(e,t,r){return t=jB(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function jB(e){var t=kB(e,"string");return as(t)=="symbol"?t:t+""}function kB(e,t){if(as(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(as(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Wr(e,t,r){return $e(e)||$e(t)?r:yt(t)?yr(e,t,r):Ne(t)?t(e):r}function qo(e,t,r,n){var a=E3(e,function(f){return Wr(f,t)});if(r==="number"){var s=a.filter(function(f){return ce(f)||parseFloat(f)});return s.length?[wc(s),xc(s)]:[1/0,-1/0]}var l=n?a.filter(function(f){return!$e(f)}):a;return l.map(function(f){return yt(f)||f instanceof Date?f:""})}var NB=function(t){var r,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],a=arguments.length>2?arguments[2]:void 0,s=arguments.length>3?arguments[3]:void 0,l=-1,f=(r=n==null?void 0:n.length)!==null&&r!==void 0?r:0;if(f<=1)return 0;if(s&&s.axisType==="angleAxis"&&Math.abs(Math.abs(s.range[1]-s.range[0])-360)<=1e-6)for(var d=s.range,p=0;p<f;p++){var v=p>0?a[p-1].coordinate:a[f-1].coordinate,u=a[p].coordinate,h=p>=f-1?a[0].coordinate:a[p+1].coordinate,g=void 0;if(Cr(u-v)!==Cr(h-u)){var w=[];if(Cr(h-u)===Cr(d[1]-d[0])){g=h;var x=u+d[1]-d[0];w[0]=Math.min(x,(x+v)/2),w[1]=Math.max(x,(x+v)/2)}else{g=v;var b=h+d[1]-d[0];w[0]=Math.min(u,(b+u)/2),w[1]=Math.max(u,(b+u)/2)}var O=[Math.min(u,(g+u)/2),Math.max(u,(g+u)/2)];if(t>O[0]&&t<=O[1]||t>=w[0]&&t<=w[1]){l=a[p].index;break}}else{var A=Math.min(v,h),E=Math.max(v,h);if(t>(A+u)/2&&t<=(E+u)/2){l=a[p].index;break}}}else for(var k=0;k<f;k++)if(k===0&&t<=(n[k].coordinate+n[k+1].coordinate)/2||k>0&&k<f-1&&t>(n[k].coordinate+n[k-1].coordinate)/2&&t<=(n[k].coordinate+n[k+1].coordinate)/2||k===f-1&&t>(n[k].coordinate+n[k-1].coordinate)/2){l=n[k].index;break}return l},Ky=function(t){var r,n=t,a=n.type.displayName,s=(r=t.type)!==null&&r!==void 0&&r.defaultProps?st(st({},t.type.defaultProps),t.props):t.props,l=s.stroke,f=s.fill,d;switch(a){case"Line":d=l;break;case"Area":case"Radar":d=l&&l!=="none"?l:f;break;default:d=f;break}return d},CB=function(t){var r=t.barSize,n=t.totalSize,a=t.stackGroups,s=a===void 0?{}:a;if(!s)return{};for(var l={},f=Object.keys(s),d=0,p=f.length;d<p;d++)for(var v=s[f[d]].stackGroups,u=Object.keys(v),h=0,g=u.length;h<g;h++){var w=v[u[h]],x=w.items,b=w.cateAxisId,O=x.filter(function(N){return sn(N.type).indexOf("Bar")>=0});if(O&&O.length){var A=O[0].type.defaultProps,E=A!==void 0?st(st({},A),O[0].props):O[0].props,k=E.barSize,T=E[b];l[T]||(l[T]=[]);var P=$e(k)?r:k;l[T].push({item:O[0],stackList:O.slice(1),barSize:$e(P)?void 0:xi(P,n,0)})}}return l},IB=function(t){var r=t.barGap,n=t.barCategoryGap,a=t.bandSize,s=t.sizeList,l=s===void 0?[]:s,f=t.maxBarSize,d=l.length;if(d<1)return null;var p=xi(r,a,0,!0),v,u=[];if(l[0].barSize===+l[0].barSize){var h=!1,g=a/d,w=l.reduce(function(k,T){return k+T.barSize||0},0);w+=(d-1)*p,w>=a&&(w-=(d-1)*p,p=0),w>=a&&g>0&&(h=!0,g*=.9,w=d*g);var x=(a-w)/2>>0,b={offset:x-p,size:0};v=l.reduce(function(k,T){var P={item:T.item,position:{offset:b.offset+b.size+p,size:h?g:T.barSize}},N=[].concat(XO(k),[P]);return b=N[N.length-1].position,T.stackList&&T.stackList.length&&T.stackList.forEach(function(M){N.push({item:M,position:b})}),N},u)}else{var O=xi(n,a,0,!0);a-2*O-(d-1)*p<=0&&(p=0);var A=(a-2*O-(d-1)*p)/d;A>1&&(A>>=0);var E=f===+f?Math.min(A,f):A;v=l.reduce(function(k,T,P){var N=[].concat(XO(k),[{item:T.item,position:{offset:O+(A+p)*P+(A-E)/2,size:E}}]);return T.stackList&&T.stackList.length&&T.stackList.forEach(function(M){N.push({item:M,position:N[N.length-1].position})}),N},u)}return v},MB=function(t,r,n,a){var s=n.children,l=n.width,f=n.margin,d=l-(f.left||0)-(f.right||0),p=tj({children:s,legendWidth:d});if(p){var v=a||{},u=v.width,h=v.height,g=p.align,w=p.verticalAlign,x=p.layout;if((x==="vertical"||x==="horizontal"&&w==="middle")&&g!=="center"&&ce(t[g]))return st(st({},t),{},fa({},g,t[g]+(u||0)));if((x==="horizontal"||x==="vertical"&&g==="center")&&w!=="middle"&&ce(t[w]))return st(st({},t),{},fa({},w,t[w]+(h||0)))}return t},RB=function(t,r,n){return $e(r)?!0:t==="horizontal"?r==="yAxis":t==="vertical"||n==="x"?r==="xAxis":n==="y"?r==="yAxis":!0},rj=function(t,r,n,a,s){var l=r.props.children,f=Ir(l,Oc).filter(function(p){return RB(a,s,p.props.direction)});if(f&&f.length){var d=f.map(function(p){return p.props.dataKey});return t.reduce(function(p,v){var u=Wr(v,n);if($e(u))return p;var h=Array.isArray(u)?[wc(u),xc(u)]:[u,u],g=d.reduce(function(w,x){var b=Wr(v,x,0),O=h[0]-Math.abs(Array.isArray(b)?b[0]:b),A=h[1]+Math.abs(Array.isArray(b)?b[1]:b);return[Math.min(O,w[0]),Math.max(A,w[1])]},[1/0,-1/0]);return[Math.min(g[0],p[0]),Math.max(g[1],p[1])]},[1/0,-1/0])}return null},$B=function(t,r,n,a,s){var l=r.map(function(f){return rj(t,f,n,s,a)}).filter(function(f){return!$e(f)});return l&&l.length?l.reduce(function(f,d){return[Math.min(f[0],d[0]),Math.max(f[1],d[1])]},[1/0,-1/0]):null},nj=function(t,r,n,a,s){var l=r.map(function(d){var p=d.props.dataKey;return n==="number"&&p&&rj(t,d,p,a)||qo(t,p,n,s)});if(n==="number")return l.reduce(function(d,p){return[Math.min(d[0],p[0]),Math.max(d[1],p[1])]},[1/0,-1/0]);var f={};return l.reduce(function(d,p){for(var v=0,u=p.length;v<u;v++)f[p[v]]||(f[p[v]]=!0,d.push(p[v]));return d},[])},ij=function(t,r){return t==="horizontal"&&r==="xAxis"||t==="vertical"&&r==="yAxis"||t==="centric"&&r==="angleAxis"||t==="radial"&&r==="radiusAxis"},pi=function(t,r,n){if(!t)return null;var a=t.scale,s=t.duplicateDomain,l=t.type,f=t.range,d=t.realScaleType==="scaleBand"?a.bandwidth()/2:2,p=(r||n)&&l==="category"&&a.bandwidth?a.bandwidth()/d:0;if(p=t.axisType==="angleAxis"&&(f==null?void 0:f.length)>=2?Cr(f[0]-f[1])*2*p:p,r&&(t.ticks||t.niceTicks)){var v=(t.ticks||t.niceTicks).map(function(u){var h=s?s.indexOf(u):u;return{coordinate:a(h)+p,value:u,offset:p}});return v.filter(function(u){return!Ps(u.coordinate)})}return t.isCategorical&&t.categoricalDomain?t.categoricalDomain.map(function(u,h){return{coordinate:a(u)+p,value:u,index:h,offset:p}}):a.ticks&&!n?a.ticks(t.tickCount).map(function(u){return{coordinate:a(u)+p,value:u,offset:p}}):a.domain().map(function(u,h){return{coordinate:a(u)+p,value:s?s[u]:u,index:h,offset:p}})},rv=new WeakMap,Kl=function(t,r){if(typeof r!="function")return t;rv.has(t)||rv.set(t,new WeakMap);var n=rv.get(t);if(n.has(r))return n.get(r);var a=function(){t.apply(void 0,arguments),r.apply(void 0,arguments)};return n.set(r,a),a},DB=function(t,r,n){var a=t.scale,s=t.type,l=t.layout,f=t.axisType;if(a==="auto")return l==="radial"&&f==="radiusAxis"?{scale:Qo(),realScaleType:"band"}:l==="radial"&&f==="angleAxis"?{scale:_u(),realScaleType:"linear"}:s==="category"&&r&&(r.indexOf("LineChart")>=0||r.indexOf("AreaChart")>=0||r.indexOf("ComposedChart")>=0&&!n)?{scale:Bo(),realScaleType:"point"}:s==="category"?{scale:Qo(),realScaleType:"band"}:{scale:_u(),realScaleType:"linear"};if(bi(a)){var d="scale".concat(sc(a));return{scale:($O[d]||Bo)(),realScaleType:$O[d]?d:"point"}}return Ne(a)?{scale:a}:{scale:Bo(),realScaleType:"point"}},ZO=1e-4,LB=function(t){var r=t.domain();if(!(!r||r.length<=2)){var n=r.length,a=t.range(),s=Math.min(a[0],a[1])-ZO,l=Math.max(a[0],a[1])+ZO,f=t(r[0]),d=t(r[n-1]);(f<s||f>l||d<s||d>l)&&t.domain([r[0],r[n-1]])}},BB=function(t,r){if(!t)return null;for(var n=0,a=t.length;n<a;n++)if(t[n].item===r)return t[n].position;return null},qB=function(t,r){if(!r||r.length!==2||!ce(r[0])||!ce(r[1]))return t;var n=Math.min(r[0],r[1]),a=Math.max(r[0],r[1]),s=[t[0],t[1]];return(!ce(t[0])||t[0]<n)&&(s[0]=n),(!ce(t[1])||t[1]>a)&&(s[1]=a),s[0]>a&&(s[0]=a),s[1]<n&&(s[1]=n),s},zB=function(t){var r=t.length;if(!(r<=0))for(var n=0,a=t[0].length;n<a;++n)for(var s=0,l=0,f=0;f<r;++f){var d=Ps(t[f][n][1])?t[f][n][0]:t[f][n][1];d>=0?(t[f][n][0]=s,t[f][n][1]=s+d,s=t[f][n][1]):(t[f][n][0]=l,t[f][n][1]=l+d,l=t[f][n][1])}},FB=function(t){var r=t.length;if(!(r<=0))for(var n=0,a=t[0].length;n<a;++n)for(var s=0,l=0;l<r;++l){var f=Ps(t[l][n][1])?t[l][n][0]:t[l][n][1];f>=0?(t[l][n][0]=s,t[l][n][1]=s+f,s=t[l][n][1]):(t[l][n][0]=0,t[l][n][1]=0)}},UB={sign:zB,expand:AM,none:da,silhouette:TM,wiggle:PM,positive:FB},WB=function(t,r,n){var a=r.map(function(f){return f.props.dataKey}),s=UB[n],l=OM().keys(a).value(function(f,d){return+Wr(f,d,0)}).order(Wv).offset(s);return l(t)},HB=function(t,r,n,a,s,l){if(!t)return null;var f=l?r.reverse():r,d={},p=f.reduce(function(u,h){var g,w=(g=h.type)!==null&&g!==void 0&&g.defaultProps?st(st({},h.type.defaultProps),h.props):h.props,x=w.stackId,b=w.hide;if(b)return u;var O=w[n],A=u[O]||{hasStack:!1,stackGroups:{}};if(yt(x)){var E=A.stackGroups[x]||{numericAxisId:n,cateAxisId:a,items:[]};E.items.push(h),A.hasStack=!0,A.stackGroups[x]=E}else A.stackGroups[oc("_stackId_")]={numericAxisId:n,cateAxisId:a,items:[h]};return st(st({},u),{},fa({},O,A))},d),v={};return Object.keys(p).reduce(function(u,h){var g=p[h];if(g.hasStack){var w={};g.stackGroups=Object.keys(g.stackGroups).reduce(function(x,b){var O=g.stackGroups[b];return st(st({},x),{},fa({},b,{numericAxisId:n,cateAxisId:a,items:O.items,stackedData:WB(t,O.items,s)}))},w)}return st(st({},u),{},fa({},h,g))},v)},GB=function(t,r){var n=r.realScaleType,a=r.type,s=r.tickCount,l=r.originalDomain,f=r.allowDecimals,d=n||r.scale;if(d!=="auto"&&d!=="linear")return null;if(s&&a==="number"&&l&&(l[0]==="auto"||l[1]==="auto")){var p=t.domain();if(!p.length)return null;var v=nB(p,s,f);return t.domain([wc(v),xc(v)]),{niceTicks:v}}if(s&&a==="number"){var u=t.domain(),h=iB(u,s,f);return{niceTicks:h}}return null},JO=function(t){var r=t.axis,n=t.ticks,a=t.offset,s=t.bandSize,l=t.entry,f=t.index;if(r.type==="category")return n[f]?n[f].coordinate+a:null;var d=Wr(l,r.dataKey,r.domain[f]);return $e(d)?null:r.scale(d)-s/2+a},VB=function(t){var r=t.numericAxis,n=r.scale.domain();if(r.type==="number"){var a=Math.min(n[0],n[1]),s=Math.max(n[0],n[1]);return a<=0&&s>=0?0:s<0?s:a}return n[0]},YB=function(t,r){var n,a=(n=t.type)!==null&&n!==void 0&&n.defaultProps?st(st({},t.type.defaultProps),t.props):t.props,s=a.stackId;if(yt(s)){var l=r[s];if(l){var f=l.items.indexOf(t);return f>=0?l.stackedData[f]:null}}return null},KB=function(t){return t.reduce(function(r,n){return[wc(n.concat([r[0]]).filter(ce)),xc(n.concat([r[1]]).filter(ce))]},[1/0,-1/0])},aj=function(t,r,n){return Object.keys(t).reduce(function(a,s){var l=t[s],f=l.stackedData,d=f.reduce(function(p,v){var u=KB(v.slice(r,n+1));return[Math.min(p[0],u[0]),Math.max(p[1],u[1])]},[1/0,-1/0]);return[Math.min(d[0],a[0]),Math.max(d[1],a[1])]},[1/0,-1/0]).map(function(a){return a===1/0||a===-1/0?0:a})},eA=/^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,tA=/^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,mg=function(t,r,n){if(Ne(t))return t(r,n);if(!Array.isArray(t))return r;var a=[];if(ce(t[0]))a[0]=n?t[0]:Math.min(t[0],r[0]);else if(eA.test(t[0])){var s=+eA.exec(t[0])[1];a[0]=r[0]-s}else Ne(t[0])?a[0]=t[0](r[0]):a[0]=r[0];if(ce(t[1]))a[1]=n?t[1]:Math.max(t[1],r[1]);else if(tA.test(t[1])){var l=+tA.exec(t[1])[1];a[1]=r[1]+l}else Ne(t[1])?a[1]=t[1](r[1]):a[1]=r[1];return a},ju=function(t,r,n){if(t&&t.scale&&t.scale.bandwidth){var a=t.scale.bandwidth();if(!n||a>0)return a}if(t&&r&&r.length>=2){for(var s=_y(r,function(u){return u.coordinate}),l=1/0,f=1,d=s.length;f<d;f++){var p=s[f],v=s[f-1];l=Math.min((p.coordinate||0)-(v.coordinate||0),l)}return l===1/0?0:l}return n?void 0:0},rA=function(t,r,n){return!t||!t.length||Gy(t,yr(n,"type.defaultProps.domain"))?r:t},oj=function(t,r){var n=t.type.defaultProps?st(st({},t.type.defaultProps),t.props):t.props,a=n.dataKey,s=n.name,l=n.unit,f=n.formatter,d=n.tooltipType,p=n.chartType,v=n.hide;return st(st({},Be(t,!1)),{},{dataKey:a,unit:l,formatter:f,name:s||a,color:Ky(t),value:Wr(r,a),type:d,payload:r,chartType:p,hide:v})};function os(e){"@babel/helpers - typeof";return os=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},os(e)}function nA(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function iA(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?nA(Object(r),!0).forEach(function(n){XB(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):nA(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function XB(e,t,r){return t=QB(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function QB(e){var t=ZB(e,"string");return os(t)=="symbol"?t:t+""}function ZB(e,t){if(os(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(os(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var ku=Math.PI/180,JB=function(t){return t*180/Math.PI},Ct=function(t,r,n,a){return{x:t+Math.cos(-ku*a)*n,y:r+Math.sin(-ku*a)*n}},eq=function(t,r){var n=t.x,a=t.y,s=r.x,l=r.y;return Math.sqrt(Math.pow(n-s,2)+Math.pow(a-l,2))},tq=function(t,r){var n=t.x,a=t.y,s=r.cx,l=r.cy,f=eq({x:n,y:a},{x:s,y:l});if(f<=0)return{radius:f};var d=(n-s)/f,p=Math.acos(d);return a>l&&(p=2*Math.PI-p),{radius:f,angle:JB(p),angleInRadian:p}},rq=function(t){var r=t.startAngle,n=t.endAngle,a=Math.floor(r/360),s=Math.floor(n/360),l=Math.min(a,s);return{startAngle:r-l*360,endAngle:n-l*360}},nq=function(t,r){var n=r.startAngle,a=r.endAngle,s=Math.floor(n/360),l=Math.floor(a/360),f=Math.min(s,l);return t+f*360},aA=function(t,r){var n=t.x,a=t.y,s=tq({x:n,y:a},r),l=s.radius,f=s.angle,d=r.innerRadius,p=r.outerRadius;if(l<d||l>p)return!1;if(l===0)return!0;var v=rq(r),u=v.startAngle,h=v.endAngle,g=f,w;if(u<=h){for(;g>h;)g-=360;for(;g<u;)g+=360;w=g>=u&&g<=h}else{for(;g>u;)g-=360;for(;g<h;)g+=360;w=g>=h&&g<=u}return w?iA(iA({},r),{},{radius:l,angle:nq(g,r)}):null};function ss(e){"@babel/helpers - typeof";return ss=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ss(e)}var iq=["offset"];function aq(e){return uq(e)||lq(e)||sq(e)||oq()}function oq(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function sq(e,t){if(e){if(typeof e=="string")return vg(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return vg(e,t)}}function lq(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function uq(e){if(Array.isArray(e))return vg(e)}function vg(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function cq(e,t){if(e==null)return{};var r=fq(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function fq(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}function oA(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function gt(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?oA(Object(r),!0).forEach(function(n){dq(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):oA(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function dq(e,t,r){return t=pq(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function pq(e){var t=hq(e,"string");return ss(t)=="symbol"?t:t+""}function hq(e,t){if(ss(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(ss(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function ls(){return ls=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},ls.apply(this,arguments)}var mq=function(t){var r=t.value,n=t.formatter,a=$e(t.children)?r:t.children;return Ne(n)?n(a):a},vq=function(t,r){var n=Cr(r-t),a=Math.min(Math.abs(r-t),360);return n*a},gq=function(t,r,n){var a=t.position,s=t.viewBox,l=t.offset,f=t.className,d=s,p=d.cx,v=d.cy,u=d.innerRadius,h=d.outerRadius,g=d.startAngle,w=d.endAngle,x=d.clockWise,b=(u+h)/2,O=vq(g,w),A=O>=0?1:-1,E,k;a==="insideStart"?(E=g+A*l,k=x):a==="insideEnd"?(E=w-A*l,k=!x):a==="end"&&(E=w+A*l,k=x),k=O<=0?k:!k;var T=Ct(p,v,b,E),P=Ct(p,v,b,E+(k?1:-1)*359),N="M".concat(T.x,",").concat(T.y,`
    A`).concat(b,",").concat(b,",0,1,").concat(k?0:1,`,
    `).concat(P.x,",").concat(P.y),M=$e(t.id)?oc("recharts-radial-line-"):t.id;return X.createElement("text",ls({},n,{dominantBaseline:"central",className:Re("recharts-radial-bar-label",f)}),X.createElement("defs",null,X.createElement("path",{id:M,d:N})),X.createElement("textPath",{xlinkHref:"#".concat(M)},r))},yq=function(t){var r=t.viewBox,n=t.offset,a=t.position,s=r,l=s.cx,f=s.cy,d=s.innerRadius,p=s.outerRadius,v=s.startAngle,u=s.endAngle,h=(v+u)/2;if(a==="outside"){var g=Ct(l,f,p+n,h),w=g.x,x=g.y;return{x:w,y:x,textAnchor:w>=l?"start":"end",verticalAnchor:"middle"}}if(a==="center")return{x:l,y:f,textAnchor:"middle",verticalAnchor:"middle"};if(a==="centerTop")return{x:l,y:f,textAnchor:"middle",verticalAnchor:"start"};if(a==="centerBottom")return{x:l,y:f,textAnchor:"middle",verticalAnchor:"end"};var b=(d+p)/2,O=Ct(l,f,b,h),A=O.x,E=O.y;return{x:A,y:E,textAnchor:"middle",verticalAnchor:"middle"}},bq=function(t){var r=t.viewBox,n=t.parentViewBox,a=t.offset,s=t.position,l=r,f=l.x,d=l.y,p=l.width,v=l.height,u=v>=0?1:-1,h=u*a,g=u>0?"end":"start",w=u>0?"start":"end",x=p>=0?1:-1,b=x*a,O=x>0?"end":"start",A=x>0?"start":"end";if(s==="top"){var E={x:f+p/2,y:d-u*a,textAnchor:"middle",verticalAnchor:g};return gt(gt({},E),n?{height:Math.max(d-n.y,0),width:p}:{})}if(s==="bottom"){var k={x:f+p/2,y:d+v+h,textAnchor:"middle",verticalAnchor:w};return gt(gt({},k),n?{height:Math.max(n.y+n.height-(d+v),0),width:p}:{})}if(s==="left"){var T={x:f-b,y:d+v/2,textAnchor:O,verticalAnchor:"middle"};return gt(gt({},T),n?{width:Math.max(T.x-n.x,0),height:v}:{})}if(s==="right"){var P={x:f+p+b,y:d+v/2,textAnchor:A,verticalAnchor:"middle"};return gt(gt({},P),n?{width:Math.max(n.x+n.width-P.x,0),height:v}:{})}var N=n?{width:p,height:v}:{};return s==="insideLeft"?gt({x:f+b,y:d+v/2,textAnchor:A,verticalAnchor:"middle"},N):s==="insideRight"?gt({x:f+p-b,y:d+v/2,textAnchor:O,verticalAnchor:"middle"},N):s==="insideTop"?gt({x:f+p/2,y:d+h,textAnchor:"middle",verticalAnchor:w},N):s==="insideBottom"?gt({x:f+p/2,y:d+v-h,textAnchor:"middle",verticalAnchor:g},N):s==="insideTopLeft"?gt({x:f+b,y:d+h,textAnchor:A,verticalAnchor:w},N):s==="insideTopRight"?gt({x:f+p-b,y:d+h,textAnchor:O,verticalAnchor:w},N):s==="insideBottomLeft"?gt({x:f+b,y:d+v-h,textAnchor:A,verticalAnchor:g},N):s==="insideBottomRight"?gt({x:f+p-b,y:d+v-h,textAnchor:O,verticalAnchor:g},N):Ra(s)&&(ce(s.x)||ci(s.x))&&(ce(s.y)||ci(s.y))?gt({x:f+xi(s.x,p),y:d+xi(s.y,v),textAnchor:"end",verticalAnchor:"end"},N):gt({x:f+p/2,y:d+v/2,textAnchor:"middle",verticalAnchor:"middle"},N)},xq=function(t){return"cx"in t&&ce(t.cx)};function Lt(e){var t=e.offset,r=t===void 0?5:t,n=cq(e,iq),a=gt({offset:r},n),s=a.viewBox,l=a.position,f=a.value,d=a.children,p=a.content,v=a.className,u=v===void 0?"":v,h=a.textBreakAll;if(!s||$e(f)&&$e(d)&&!$.isValidElement(p)&&!Ne(p))return null;if($.isValidElement(p))return $.cloneElement(p,a);var g;if(Ne(p)){if(g=$.createElement(p,a),$.isValidElement(g))return g}else g=mq(a);var w=xq(s),x=Be(a,!0);if(w&&(l==="insideStart"||l==="insideEnd"||l==="end"))return gq(a,g,x);var b=w?yq(a):bq(a);return X.createElement(hu,ls({className:Re("recharts-label",u)},x,b,{breakAll:h}),g)}Lt.displayName="Label";var sj=function(t){var r=t.cx,n=t.cy,a=t.angle,s=t.startAngle,l=t.endAngle,f=t.r,d=t.radius,p=t.innerRadius,v=t.outerRadius,u=t.x,h=t.y,g=t.top,w=t.left,x=t.width,b=t.height,O=t.clockWise,A=t.labelViewBox;if(A)return A;if(ce(x)&&ce(b)){if(ce(u)&&ce(h))return{x:u,y:h,width:x,height:b};if(ce(g)&&ce(w))return{x:g,y:w,width:x,height:b}}return ce(u)&&ce(h)?{x:u,y:h,width:0,height:0}:ce(r)&&ce(n)?{cx:r,cy:n,startAngle:s||a||0,endAngle:l||a||0,innerRadius:p||0,outerRadius:v||d||f||0,clockWise:O}:t.viewBox?t.viewBox:{}},wq=function(t,r){return t?t===!0?X.createElement(Lt,{key:"label-implicit",viewBox:r}):yt(t)?X.createElement(Lt,{key:"label-implicit",viewBox:r,value:t}):$.isValidElement(t)?t.type===Lt?$.cloneElement(t,{key:"label-implicit",viewBox:r}):X.createElement(Lt,{key:"label-implicit",content:t,viewBox:r}):Ne(t)?X.createElement(Lt,{key:"label-implicit",content:t,viewBox:r}):Ra(t)?X.createElement(Lt,ls({viewBox:r},t,{key:"label-implicit"})):null:null},_q=function(t,r){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0;if(!t||!t.children&&n&&!t.label)return null;var a=t.children,s=sj(t),l=Ir(a,Lt).map(function(d,p){return $.cloneElement(d,{viewBox:r||s,key:"label-".concat(p)})});if(!n)return l;var f=wq(t.label,r||s);return[f].concat(aq(l))};Lt.parseViewBox=sj;Lt.renderCallByParent=_q;var nv,sA;function Sq(){if(sA)return nv;sA=1;function e(t){var r=t==null?0:t.length;return r?t[r-1]:void 0}return nv=e,nv}var Oq=Sq();const Aq=He(Oq);function us(e){"@babel/helpers - typeof";return us=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},us(e)}var Tq=["valueAccessor"],Pq=["data","dataKey","clockWise","id","textBreakAll"];function Eq(e){return Cq(e)||Nq(e)||kq(e)||jq()}function jq(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function kq(e,t){if(e){if(typeof e=="string")return gg(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return gg(e,t)}}function Nq(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Cq(e){if(Array.isArray(e))return gg(e)}function gg(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function Nu(){return Nu=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Nu.apply(this,arguments)}function lA(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function uA(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?lA(Object(r),!0).forEach(function(n){Iq(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):lA(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function Iq(e,t,r){return t=Mq(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function Mq(e){var t=Rq(e,"string");return us(t)=="symbol"?t:t+""}function Rq(e,t){if(us(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(us(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function cA(e,t){if(e==null)return{};var r=$q(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function $q(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}var Dq=function(t){return Array.isArray(t.value)?Aq(t.value):t.value};function yi(e){var t=e.valueAccessor,r=t===void 0?Dq:t,n=cA(e,Tq),a=n.data,s=n.dataKey,l=n.clockWise,f=n.id,d=n.textBreakAll,p=cA(n,Pq);return!a||!a.length?null:X.createElement(Tt,{className:"recharts-label-list"},a.map(function(v,u){var h=$e(s)?r(v,u):Wr(v&&v.payload,s),g=$e(f)?{}:{id:"".concat(f,"-").concat(u)};return X.createElement(Lt,Nu({},Be(v,!0),p,g,{parentViewBox:v.parentViewBox,value:h,textBreakAll:d,viewBox:Lt.parseViewBox($e(l)?v:uA(uA({},v),{},{clockWise:l})),key:"label-".concat(u),index:u}))}))}yi.displayName="LabelList";function Lq(e,t){return e?e===!0?X.createElement(yi,{key:"labelList-implicit",data:t}):X.isValidElement(e)||Ne(e)?X.createElement(yi,{key:"labelList-implicit",data:t,content:e}):Ra(e)?X.createElement(yi,Nu({data:t},e,{key:"labelList-implicit"})):null:null}function Bq(e,t){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0;if(!e||!e.children&&r&&!e.label)return null;var n=e.children,a=Ir(n,yi).map(function(l,f){return $.cloneElement(l,{data:t,key:"labelList-".concat(f)})});if(!r)return a;var s=Lq(e.label,t);return[s].concat(Eq(a))}yi.renderCallByParent=Bq;function cs(e){"@babel/helpers - typeof";return cs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},cs(e)}function yg(){return yg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},yg.apply(this,arguments)}function fA(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function dA(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?fA(Object(r),!0).forEach(function(n){qq(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):fA(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function qq(e,t,r){return t=zq(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function zq(e){var t=Fq(e,"string");return cs(t)=="symbol"?t:t+""}function Fq(e,t){if(cs(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(cs(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Uq=function(t,r){var n=Cr(r-t),a=Math.min(Math.abs(r-t),359.999);return n*a},Xl=function(t){var r=t.cx,n=t.cy,a=t.radius,s=t.angle,l=t.sign,f=t.isExternal,d=t.cornerRadius,p=t.cornerIsExternal,v=d*(f?1:-1)+a,u=Math.asin(d/v)/ku,h=p?s:s+l*u,g=Ct(r,n,v,h),w=Ct(r,n,a,h),x=p?s-l*u:s,b=Ct(r,n,v*Math.cos(u*ku),x);return{center:g,circleTangency:w,lineTangency:b,theta:u}},lj=function(t){var r=t.cx,n=t.cy,a=t.innerRadius,s=t.outerRadius,l=t.startAngle,f=t.endAngle,d=Uq(l,f),p=l+d,v=Ct(r,n,s,l),u=Ct(r,n,s,p),h="M ".concat(v.x,",").concat(v.y,`
    A `).concat(s,",").concat(s,`,0,
    `).concat(+(Math.abs(d)>180),",").concat(+(l>p),`,
    `).concat(u.x,",").concat(u.y,`
  `);if(a>0){var g=Ct(r,n,a,l),w=Ct(r,n,a,p);h+="L ".concat(w.x,",").concat(w.y,`
            A `).concat(a,",").concat(a,`,0,
            `).concat(+(Math.abs(d)>180),",").concat(+(l<=p),`,
            `).concat(g.x,",").concat(g.y," Z")}else h+="L ".concat(r,",").concat(n," Z");return h},Wq=function(t){var r=t.cx,n=t.cy,a=t.innerRadius,s=t.outerRadius,l=t.cornerRadius,f=t.forceCornerRadius,d=t.cornerIsExternal,p=t.startAngle,v=t.endAngle,u=Cr(v-p),h=Xl({cx:r,cy:n,radius:s,angle:p,sign:u,cornerRadius:l,cornerIsExternal:d}),g=h.circleTangency,w=h.lineTangency,x=h.theta,b=Xl({cx:r,cy:n,radius:s,angle:v,sign:-u,cornerRadius:l,cornerIsExternal:d}),O=b.circleTangency,A=b.lineTangency,E=b.theta,k=d?Math.abs(p-v):Math.abs(p-v)-x-E;if(k<0)return f?"M ".concat(w.x,",").concat(w.y,`
        a`).concat(l,",").concat(l,",0,0,1,").concat(l*2,`,0
        a`).concat(l,",").concat(l,",0,0,1,").concat(-l*2,`,0
      `):lj({cx:r,cy:n,innerRadius:a,outerRadius:s,startAngle:p,endAngle:v});var T="M ".concat(w.x,",").concat(w.y,`
    A`).concat(l,",").concat(l,",0,0,").concat(+(u<0),",").concat(g.x,",").concat(g.y,`
    A`).concat(s,",").concat(s,",0,").concat(+(k>180),",").concat(+(u<0),",").concat(O.x,",").concat(O.y,`
    A`).concat(l,",").concat(l,",0,0,").concat(+(u<0),",").concat(A.x,",").concat(A.y,`
  `);if(a>0){var P=Xl({cx:r,cy:n,radius:a,angle:p,sign:u,isExternal:!0,cornerRadius:l,cornerIsExternal:d}),N=P.circleTangency,M=P.lineTangency,R=P.theta,Q=Xl({cx:r,cy:n,radius:a,angle:v,sign:-u,isExternal:!0,cornerRadius:l,cornerIsExternal:d}),F=Q.circleTangency,B=Q.lineTangency,V=Q.theta,U=d?Math.abs(p-v):Math.abs(p-v)-R-V;if(U<0&&l===0)return"".concat(T,"L").concat(r,",").concat(n,"Z");T+="L".concat(B.x,",").concat(B.y,`
      A`).concat(l,",").concat(l,",0,0,").concat(+(u<0),",").concat(F.x,",").concat(F.y,`
      A`).concat(a,",").concat(a,",0,").concat(+(U>180),",").concat(+(u>0),",").concat(N.x,",").concat(N.y,`
      A`).concat(l,",").concat(l,",0,0,").concat(+(u<0),",").concat(M.x,",").concat(M.y,"Z")}else T+="L".concat(r,",").concat(n,"Z");return T},Hq={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},uj=function(t){var r=dA(dA({},Hq),t),n=r.cx,a=r.cy,s=r.innerRadius,l=r.outerRadius,f=r.cornerRadius,d=r.forceCornerRadius,p=r.cornerIsExternal,v=r.startAngle,u=r.endAngle,h=r.className;if(l<s||v===u)return null;var g=Re("recharts-sector",h),w=l-s,x=xi(f,w,0,!0),b;return x>0&&Math.abs(v-u)<360?b=Wq({cx:n,cy:a,innerRadius:s,outerRadius:l,cornerRadius:Math.min(x,w/2),forceCornerRadius:d,cornerIsExternal:p,startAngle:v,endAngle:u}):b=lj({cx:n,cy:a,innerRadius:s,outerRadius:l,startAngle:v,endAngle:u}),X.createElement("path",yg({},Be(r,!0),{className:g,d:b,role:"img"}))};function fs(e){"@babel/helpers - typeof";return fs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},fs(e)}function bg(){return bg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},bg.apply(this,arguments)}function pA(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function hA(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?pA(Object(r),!0).forEach(function(n){Gq(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):pA(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function Gq(e,t,r){return t=Vq(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function Vq(e){var t=Yq(e,"string");return fs(t)=="symbol"?t:t+""}function Yq(e,t){if(fs(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(fs(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var mA={curveBasisClosed:pM,curveBasisOpen:hM,curveBasis:dM,curveBumpX:ZI,curveBumpY:JI,curveLinearClosed:mM,curveLinear:uc,curveMonotoneX:vM,curveMonotoneY:gM,curveNatural:yM,curveStep:bM,curveStepAfter:wM,curveStepBefore:xM},Ql=function(t){return t.x===+t.x&&t.y===+t.y},No=function(t){return t.x},Co=function(t){return t.y},Kq=function(t,r){if(Ne(t))return t;var n="curve".concat(sc(t));return(n==="curveMonotone"||n==="curveBump")&&r?mA["".concat(n).concat(r==="vertical"?"Y":"X")]:mA[n]||uc},Xq=function(t){var r=t.type,n=r===void 0?"linear":r,a=t.points,s=a===void 0?[]:a,l=t.baseLine,f=t.layout,d=t.connectNulls,p=d===void 0?!1:d,v=Kq(n,f),u=p?s.filter(function(x){return Ql(x)}):s,h;if(Array.isArray(l)){var g=p?l.filter(function(x){return Ql(x)}):l,w=u.map(function(x,b){return hA(hA({},x),{},{base:g[b]})});return f==="vertical"?h=Fl().y(Co).x1(No).x0(function(x){return x.base.x}):h=Fl().x(No).y1(Co).y0(function(x){return x.base.y}),h.defined(Ql).curve(v),h(w)}return f==="vertical"&&ce(l)?h=Fl().y(Co).x1(No).x0(l):ce(l)?h=Fl().x(No).y1(Co).y0(l):h=vP().x(No).y(Co),h.defined(Ql).curve(v),h(u)},vA=function(t){var r=t.className,n=t.points,a=t.path,s=t.pathRef;if((!n||!n.length)&&!a)return null;var l=n&&n.length?Xq(t):a;return $.createElement("path",bg({},Be(t,!1),tu(t),{className:Re("recharts-curve",r),d:l,ref:s}))},iv={exports:{}},av,gA;function Qq(){if(gA)return av;gA=1;var e="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return av=e,av}var ov,yA;function Zq(){if(yA)return ov;yA=1;var e=Qq();function t(){}function r(){}return r.resetWarningCache=t,ov=function(){function n(l,f,d,p,v,u){if(u!==e){var h=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw h.name="Invariant Violation",h}}n.isRequired=n;function a(){return n}var s={array:n,bigint:n,bool:n,func:n,number:n,object:n,string:n,symbol:n,any:n,arrayOf:a,element:n,elementType:n,instanceOf:a,node:n,objectOf:a,oneOf:a,oneOfType:a,shape:a,exact:a,checkPropTypes:r,resetWarningCache:t};return s.PropTypes=s,s},ov}var bA;function Jq(){return bA||(bA=1,iv.exports=Zq()()),iv.exports}var e4=Jq();const Le=He(e4),{getOwnPropertyNames:t4,getOwnPropertySymbols:r4}=Object,{hasOwnProperty:n4}=Object.prototype;function sv(e,t){return function(n,a,s){return e(n,a,s)&&t(n,a,s)}}function Zl(e){return function(r,n,a){if(!r||!n||typeof r!="object"||typeof n!="object")return e(r,n,a);const{cache:s}=a,l=s.get(r),f=s.get(n);if(l&&f)return l===n&&f===r;s.set(r,n),s.set(n,r);const d=e(r,n,a);return s.delete(r),s.delete(n),d}}function i4(e){return e!=null?e[Symbol.toStringTag]:void 0}function xA(e){return t4(e).concat(r4(e))}const a4=Object.hasOwn||((e,t)=>n4.call(e,t));function Ei(e,t){return e===t||!e&&!t&&e!==e&&t!==t}const o4="__v",s4="__o",l4="_owner",{getOwnPropertyDescriptor:wA,keys:_A}=Object;function u4(e,t){return e.byteLength===t.byteLength&&Cu(new Uint8Array(e),new Uint8Array(t))}function c4(e,t,r){let n=e.length;if(t.length!==n)return!1;for(;n-- >0;)if(!r.equals(e[n],t[n],n,n,e,t,r))return!1;return!0}function f4(e,t){return e.byteLength===t.byteLength&&Cu(new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new Uint8Array(t.buffer,t.byteOffset,t.byteLength))}function d4(e,t){return Ei(e.getTime(),t.getTime())}function p4(e,t){return e.name===t.name&&e.message===t.message&&e.cause===t.cause&&e.stack===t.stack}function h4(e,t){return e===t}function SA(e,t,r){const n=e.size;if(n!==t.size)return!1;if(!n)return!0;const a=new Array(n),s=e.entries();let l,f,d=0;for(;(l=s.next())&&!l.done;){const p=t.entries();let v=!1,u=0;for(;(f=p.next())&&!f.done;){if(a[u]){u++;continue}const h=l.value,g=f.value;if(r.equals(h[0],g[0],d,u,e,t,r)&&r.equals(h[1],g[1],h[0],g[0],e,t,r)){v=a[u]=!0;break}u++}if(!v)return!1;d++}return!0}const m4=Ei;function v4(e,t,r){const n=_A(e);let a=n.length;if(_A(t).length!==a)return!1;for(;a-- >0;)if(!cj(e,t,r,n[a]))return!1;return!0}function Io(e,t,r){const n=xA(e);let a=n.length;if(xA(t).length!==a)return!1;let s,l,f;for(;a-- >0;)if(s=n[a],!cj(e,t,r,s)||(l=wA(e,s),f=wA(t,s),(l||f)&&(!l||!f||l.configurable!==f.configurable||l.enumerable!==f.enumerable||l.writable!==f.writable)))return!1;return!0}function g4(e,t){return Ei(e.valueOf(),t.valueOf())}function y4(e,t){return e.source===t.source&&e.flags===t.flags}function OA(e,t,r){const n=e.size;if(n!==t.size)return!1;if(!n)return!0;const a=new Array(n),s=e.values();let l,f;for(;(l=s.next())&&!l.done;){const d=t.values();let p=!1,v=0;for(;(f=d.next())&&!f.done;){if(!a[v]&&r.equals(l.value,f.value,l.value,f.value,e,t,r)){p=a[v]=!0;break}v++}if(!p)return!1}return!0}function Cu(e,t){let r=e.byteLength;if(t.byteLength!==r||e.byteOffset!==t.byteOffset)return!1;for(;r-- >0;)if(e[r]!==t[r])return!1;return!0}function b4(e,t){return e.hostname===t.hostname&&e.pathname===t.pathname&&e.protocol===t.protocol&&e.port===t.port&&e.hash===t.hash&&e.username===t.username&&e.password===t.password}function cj(e,t,r,n){return(n===l4||n===s4||n===o4)&&(e.$$typeof||t.$$typeof)?!0:a4(t,n)&&r.equals(e[n],t[n],n,n,e,t,r)}const x4="[object ArrayBuffer]",w4="[object Arguments]",_4="[object Boolean]",S4="[object DataView]",O4="[object Date]",A4="[object Error]",T4="[object Map]",P4="[object Number]",E4="[object Object]",j4="[object RegExp]",k4="[object Set]",N4="[object String]",C4={"[object Int8Array]":!0,"[object Uint8Array]":!0,"[object Uint8ClampedArray]":!0,"[object Int16Array]":!0,"[object Uint16Array]":!0,"[object Int32Array]":!0,"[object Uint32Array]":!0,"[object Float16Array]":!0,"[object Float32Array]":!0,"[object Float64Array]":!0,"[object BigInt64Array]":!0,"[object BigUint64Array]":!0},I4="[object URL]",M4=Object.prototype.toString;function R4({areArrayBuffersEqual:e,areArraysEqual:t,areDataViewsEqual:r,areDatesEqual:n,areErrorsEqual:a,areFunctionsEqual:s,areMapsEqual:l,areNumbersEqual:f,areObjectsEqual:d,arePrimitiveWrappersEqual:p,areRegExpsEqual:v,areSetsEqual:u,areTypedArraysEqual:h,areUrlsEqual:g,unknownTagComparators:w}){return function(b,O,A){if(b===O)return!0;if(b==null||O==null)return!1;const E=typeof b;if(E!==typeof O)return!1;if(E!=="object")return E==="number"?f(b,O,A):E==="function"?s(b,O,A):!1;const k=b.constructor;if(k!==O.constructor)return!1;if(k===Object)return d(b,O,A);if(Array.isArray(b))return t(b,O,A);if(k===Date)return n(b,O,A);if(k===RegExp)return v(b,O,A);if(k===Map)return l(b,O,A);if(k===Set)return u(b,O,A);const T=M4.call(b);if(T===O4)return n(b,O,A);if(T===j4)return v(b,O,A);if(T===T4)return l(b,O,A);if(T===k4)return u(b,O,A);if(T===E4)return typeof b.then!="function"&&typeof O.then!="function"&&d(b,O,A);if(T===I4)return g(b,O,A);if(T===A4)return a(b,O,A);if(T===w4)return d(b,O,A);if(C4[T])return h(b,O,A);if(T===x4)return e(b,O,A);if(T===S4)return r(b,O,A);if(T===_4||T===P4||T===N4)return p(b,O,A);if(w){let P=w[T];if(!P){const N=i4(b);N&&(P=w[N])}if(P)return P(b,O,A)}return!1}}function $4({circular:e,createCustomConfig:t,strict:r}){let n={areArrayBuffersEqual:u4,areArraysEqual:r?Io:c4,areDataViewsEqual:f4,areDatesEqual:d4,areErrorsEqual:p4,areFunctionsEqual:h4,areMapsEqual:r?sv(SA,Io):SA,areNumbersEqual:m4,areObjectsEqual:r?Io:v4,arePrimitiveWrappersEqual:g4,areRegExpsEqual:y4,areSetsEqual:r?sv(OA,Io):OA,areTypedArraysEqual:r?sv(Cu,Io):Cu,areUrlsEqual:b4,unknownTagComparators:void 0};if(t&&(n=Object.assign({},n,t(n))),e){const a=Zl(n.areArraysEqual),s=Zl(n.areMapsEqual),l=Zl(n.areObjectsEqual),f=Zl(n.areSetsEqual);n=Object.assign({},n,{areArraysEqual:a,areMapsEqual:s,areObjectsEqual:l,areSetsEqual:f})}return n}function D4(e){return function(t,r,n,a,s,l,f){return e(t,r,f)}}function L4({circular:e,comparator:t,createState:r,equals:n,strict:a}){if(r)return function(f,d){const{cache:p=e?new WeakMap:void 0,meta:v}=r();return t(f,d,{cache:p,equals:n,meta:v,strict:a})};if(e)return function(f,d){return t(f,d,{cache:new WeakMap,equals:n,meta:void 0,strict:a})};const s={cache:void 0,equals:n,meta:void 0,strict:a};return function(f,d){return t(f,d,s)}}const B4=Hn();Hn({strict:!0});Hn({circular:!0});Hn({circular:!0,strict:!0});Hn({createInternalComparator:()=>Ei});Hn({strict:!0,createInternalComparator:()=>Ei});Hn({circular:!0,createInternalComparator:()=>Ei});Hn({circular:!0,createInternalComparator:()=>Ei,strict:!0});function Hn(e={}){const{circular:t=!1,createInternalComparator:r,createState:n,strict:a=!1}=e,s=$4(e),l=R4(s),f=r?r(l):D4(l);return L4({circular:t,comparator:l,createState:n,equals:f,strict:a})}function q4(e){typeof requestAnimationFrame<"u"&&requestAnimationFrame(e)}function AA(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=-1,n=function a(s){r<0&&(r=s),s-r>t?(e(s),r=-1):q4(a)};requestAnimationFrame(n)}function xg(e){"@babel/helpers - typeof";return xg=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},xg(e)}function z4(e){return H4(e)||W4(e)||U4(e)||F4()}function F4(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function U4(e,t){if(e){if(typeof e=="string")return TA(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return TA(e,t)}}function TA(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function W4(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function H4(e){if(Array.isArray(e))return e}function G4(){var e={},t=function(){return null},r=!1,n=function a(s){if(!r){if(Array.isArray(s)){if(!s.length)return;var l=s,f=z4(l),d=f[0],p=f.slice(1);if(typeof d=="number"){AA(a.bind(null,p),d);return}a(d),AA(a.bind(null,p));return}xg(s)==="object"&&(e=s,t(e)),typeof s=="function"&&s()}};return{stop:function(){r=!0},start:function(s){r=!1,n(s)},subscribe:function(s){return t=s,function(){t=function(){return null}}}}}function ds(e){"@babel/helpers - typeof";return ds=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ds(e)}function PA(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function EA(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?PA(Object(r),!0).forEach(function(n){fj(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):PA(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function fj(e,t,r){return t=V4(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function V4(e){var t=Y4(e,"string");return ds(t)==="symbol"?t:String(t)}function Y4(e,t){if(ds(e)!=="object"||e===null)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(ds(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var K4=function(t,r){return[Object.keys(t),Object.keys(r)].reduce(function(n,a){return n.filter(function(s){return a.includes(s)})})},X4=function(t){return t},Q4=function(t){return t.replace(/([A-Z])/g,function(r){return"-".concat(r.toLowerCase())})},zo=function(t,r){return Object.keys(r).reduce(function(n,a){return EA(EA({},n),{},fj({},a,t(a,r[a])))},{})},jA=function(t,r,n){return t.map(function(a){return"".concat(Q4(a)," ").concat(r,"ms ").concat(n)}).join(",")};function Z4(e,t){return tz(e)||ez(e,t)||dj(e,t)||J4()}function J4(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ez(e,t){var r=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(r!=null){var n,a,s,l,f=[],d=!0,p=!1;try{if(s=(r=r.call(e)).next,t!==0)for(;!(d=(n=s.call(r)).done)&&(f.push(n.value),f.length!==t);d=!0);}catch(v){p=!0,a=v}finally{try{if(!d&&r.return!=null&&(l=r.return(),Object(l)!==l))return}finally{if(p)throw a}}return f}}function tz(e){if(Array.isArray(e))return e}function rz(e){return az(e)||iz(e)||dj(e)||nz()}function nz(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function dj(e,t){if(e){if(typeof e=="string")return wg(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return wg(e,t)}}function iz(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function az(e){if(Array.isArray(e))return wg(e)}function wg(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}var Iu=1e-4,pj=function(t,r){return[0,3*t,3*r-6*t,3*t-3*r+1]},hj=function(t,r){return t.map(function(n,a){return n*Math.pow(r,a)}).reduce(function(n,a){return n+a})},kA=function(t,r){return function(n){var a=pj(t,r);return hj(a,n)}},oz=function(t,r){return function(n){var a=pj(t,r),s=[].concat(rz(a.map(function(l,f){return l*f}).slice(1)),[0]);return hj(s,n)}},NA=function(){for(var t=arguments.length,r=new Array(t),n=0;n<t;n++)r[n]=arguments[n];var a=r[0],s=r[1],l=r[2],f=r[3];if(r.length===1)switch(r[0]){case"linear":a=0,s=0,l=1,f=1;break;case"ease":a=.25,s=.1,l=.25,f=1;break;case"ease-in":a=.42,s=0,l=1,f=1;break;case"ease-out":a=.42,s=0,l=.58,f=1;break;case"ease-in-out":a=0,s=0,l=.58,f=1;break;default:{var d=r[0].split("(");if(d[0]==="cubic-bezier"&&d[1].split(")")[0].split(",").length===4){var p=d[1].split(")")[0].split(",").map(function(b){return parseFloat(b)}),v=Z4(p,4);a=v[0],s=v[1],l=v[2],f=v[3]}}}var u=kA(a,l),h=kA(s,f),g=oz(a,l),w=function(O){return O>1?1:O<0?0:O},x=function(O){for(var A=O>1?1:O,E=A,k=0;k<8;++k){var T=u(E)-A,P=g(E);if(Math.abs(T-A)<Iu||P<Iu)return h(E);E=w(E-T/P)}return h(E)};return x.isStepper=!1,x},sz=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=t.stiff,n=r===void 0?100:r,a=t.damping,s=a===void 0?8:a,l=t.dt,f=l===void 0?17:l,d=function(v,u,h){var g=-(v-u)*n,w=h*s,x=h+(g-w)*f/1e3,b=h*f/1e3+v;return Math.abs(b-u)<Iu&&Math.abs(x)<Iu?[u,0]:[b,x]};return d.isStepper=!0,d.dt=f,d},lz=function(){for(var t=arguments.length,r=new Array(t),n=0;n<t;n++)r[n]=arguments[n];var a=r[0];if(typeof a=="string")switch(a){case"ease":case"ease-in-out":case"ease-out":case"ease-in":case"linear":return NA(a);case"spring":return sz();default:if(a.split("(")[0]==="cubic-bezier")return NA(a)}return typeof a=="function"?a:null};function ps(e){"@babel/helpers - typeof";return ps=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ps(e)}function CA(e){return fz(e)||cz(e)||mj(e)||uz()}function uz(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function cz(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function fz(e){if(Array.isArray(e))return Sg(e)}function IA(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function Nt(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?IA(Object(r),!0).forEach(function(n){_g(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):IA(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function _g(e,t,r){return t=dz(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function dz(e){var t=pz(e,"string");return ps(t)==="symbol"?t:String(t)}function pz(e,t){if(ps(e)!=="object"||e===null)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(ps(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function hz(e,t){return gz(e)||vz(e,t)||mj(e,t)||mz()}function mz(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function mj(e,t){if(e){if(typeof e=="string")return Sg(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return Sg(e,t)}}function Sg(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function vz(e,t){var r=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(r!=null){var n,a,s,l,f=[],d=!0,p=!1;try{if(s=(r=r.call(e)).next,t!==0)for(;!(d=(n=s.call(r)).done)&&(f.push(n.value),f.length!==t);d=!0);}catch(v){p=!0,a=v}finally{try{if(!d&&r.return!=null&&(l=r.return(),Object(l)!==l))return}finally{if(p)throw a}}return f}}function gz(e){if(Array.isArray(e))return e}var Mu=function(t,r,n){return t+(r-t)*n},Og=function(t){var r=t.from,n=t.to;return r!==n},yz=function e(t,r,n){var a=zo(function(s,l){if(Og(l)){var f=t(l.from,l.to,l.velocity),d=hz(f,2),p=d[0],v=d[1];return Nt(Nt({},l),{},{from:p,velocity:v})}return l},r);return n<1?zo(function(s,l){return Og(l)?Nt(Nt({},l),{},{velocity:Mu(l.velocity,a[s].velocity,n),from:Mu(l.from,a[s].from,n)}):l},r):e(t,a,n-1)};const bz=(function(e,t,r,n,a){var s=K4(e,t),l=s.reduce(function(b,O){return Nt(Nt({},b),{},_g({},O,[e[O],t[O]]))},{}),f=s.reduce(function(b,O){return Nt(Nt({},b),{},_g({},O,{from:e[O],velocity:0,to:t[O]}))},{}),d=-1,p,v,u=function(){return null},h=function(){return zo(function(O,A){return A.from},f)},g=function(){return!Object.values(f).filter(Og).length},w=function(O){p||(p=O);var A=O-p,E=A/r.dt;f=yz(r,f,E),a(Nt(Nt(Nt({},e),t),h())),p=O,g()||(d=requestAnimationFrame(u))},x=function(O){v||(v=O);var A=(O-v)/n,E=zo(function(T,P){return Mu.apply(void 0,CA(P).concat([r(A)]))},l);if(a(Nt(Nt(Nt({},e),t),E)),A<1)d=requestAnimationFrame(u);else{var k=zo(function(T,P){return Mu.apply(void 0,CA(P).concat([r(1)]))},l);a(Nt(Nt(Nt({},e),t),k))}};return u=r.isStepper?w:x,function(){return requestAnimationFrame(u),function(){cancelAnimationFrame(d)}}});function wa(e){"@babel/helpers - typeof";return wa=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},wa(e)}var xz=["children","begin","duration","attributeName","easing","isActive","steps","from","to","canBegin","onAnimationEnd","shouldReAnimate","onAnimationReStart"];function wz(e,t){if(e==null)return{};var r=_z(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function _z(e,t){if(e==null)return{};var r={},n=Object.keys(e),a,s;for(s=0;s<n.length;s++)a=n[s],!(t.indexOf(a)>=0)&&(r[a]=e[a]);return r}function lv(e){return Tz(e)||Az(e)||Oz(e)||Sz()}function Sz(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Oz(e,t){if(e){if(typeof e=="string")return Ag(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return Ag(e,t)}}function Az(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Tz(e){if(Array.isArray(e))return Ag(e)}function Ag(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function MA(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function Er(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?MA(Object(r),!0).forEach(function(n){Do(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):MA(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function Do(e,t,r){return t=vj(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function Pz(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function Ez(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,vj(n.key),n)}}function jz(e,t,r){return t&&Ez(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function vj(e){var t=kz(e,"string");return wa(t)==="symbol"?t:String(t)}function kz(e,t){if(wa(e)!=="object"||e===null)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(wa(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Nz(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Tg(e,t)}function Tg(e,t){return Tg=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Tg(e,t)}function Cz(e){var t=Iz();return function(){var n=Ru(e),a;if(t){var s=Ru(this).constructor;a=Reflect.construct(n,arguments,s)}else a=n.apply(this,arguments);return Pg(this,a)}}function Pg(e,t){if(t&&(wa(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Eg(e)}function Eg(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Iz(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}}function Ru(e){return Ru=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},Ru(e)}var qn=(function(e){Nz(r,e);var t=Cz(r);function r(n,a){var s;Pz(this,r),s=t.call(this,n,a);var l=s.props,f=l.isActive,d=l.attributeName,p=l.from,v=l.to,u=l.steps,h=l.children,g=l.duration;if(s.handleStyleChange=s.handleStyleChange.bind(Eg(s)),s.changeStyle=s.changeStyle.bind(Eg(s)),!f||g<=0)return s.state={style:{}},typeof h=="function"&&(s.state={style:v}),Pg(s);if(u&&u.length)s.state={style:u[0].style};else if(p){if(typeof h=="function")return s.state={style:p},Pg(s);s.state={style:d?Do({},d,p):p}}else s.state={style:{}};return s}return jz(r,[{key:"componentDidMount",value:function(){var a=this.props,s=a.isActive,l=a.canBegin;this.mounted=!0,!(!s||!l)&&this.runAnimation(this.props)}},{key:"componentDidUpdate",value:function(a){var s=this.props,l=s.isActive,f=s.canBegin,d=s.attributeName,p=s.shouldReAnimate,v=s.to,u=s.from,h=this.state.style;if(f){if(!l){var g={style:d?Do({},d,v):v};this.state&&h&&(d&&h[d]!==v||!d&&h!==v)&&this.setState(g);return}if(!(B4(a.to,v)&&a.canBegin&&a.isActive)){var w=!a.canBegin||!a.isActive;this.manager&&this.manager.stop(),this.stopJSAnimation&&this.stopJSAnimation();var x=w||p?u:a.to;if(this.state&&h){var b={style:d?Do({},d,x):x};(d&&h[d]!==x||!d&&h!==x)&&this.setState(b)}this.runAnimation(Er(Er({},this.props),{},{from:x,begin:0}))}}}},{key:"componentWillUnmount",value:function(){this.mounted=!1;var a=this.props.onAnimationEnd;this.unSubscribe&&this.unSubscribe(),this.manager&&(this.manager.stop(),this.manager=null),this.stopJSAnimation&&this.stopJSAnimation(),a&&a()}},{key:"handleStyleChange",value:function(a){this.changeStyle(a)}},{key:"changeStyle",value:function(a){this.mounted&&this.setState({style:a})}},{key:"runJSAnimation",value:function(a){var s=this,l=a.from,f=a.to,d=a.duration,p=a.easing,v=a.begin,u=a.onAnimationEnd,h=a.onAnimationStart,g=bz(l,f,lz(p),d,this.changeStyle),w=function(){s.stopJSAnimation=g()};this.manager.start([h,v,w,d,u])}},{key:"runStepAnimation",value:function(a){var s=this,l=a.steps,f=a.begin,d=a.onAnimationStart,p=l[0],v=p.style,u=p.duration,h=u===void 0?0:u,g=function(x,b,O){if(O===0)return x;var A=b.duration,E=b.easing,k=E===void 0?"ease":E,T=b.style,P=b.properties,N=b.onAnimationEnd,M=O>0?l[O-1]:b,R=P||Object.keys(T);if(typeof k=="function"||k==="spring")return[].concat(lv(x),[s.runJSAnimation.bind(s,{from:M.style,to:T,duration:A,easing:k}),A]);var Q=jA(R,A,k),F=Er(Er(Er({},M.style),T),{},{transition:Q});return[].concat(lv(x),[F,A,N]).filter(X4)};return this.manager.start([d].concat(lv(l.reduce(g,[v,Math.max(h,f)])),[a.onAnimationEnd]))}},{key:"runAnimation",value:function(a){this.manager||(this.manager=G4());var s=a.begin,l=a.duration,f=a.attributeName,d=a.to,p=a.easing,v=a.onAnimationStart,u=a.onAnimationEnd,h=a.steps,g=a.children,w=this.manager;if(this.unSubscribe=w.subscribe(this.handleStyleChange),typeof p=="function"||typeof g=="function"||p==="spring"){this.runJSAnimation(a);return}if(h.length>1){this.runStepAnimation(a);return}var x=f?Do({},f,d):d,b=jA(Object.keys(x),l,p);w.start([v,s,Er(Er({},x),{},{transition:b}),l,u])}},{key:"render",value:function(){var a=this.props,s=a.children;a.begin;var l=a.duration;a.attributeName,a.easing;var f=a.isActive;a.steps,a.from,a.to,a.canBegin,a.onAnimationEnd,a.shouldReAnimate,a.onAnimationReStart;var d=wz(a,xz),p=$.Children.count(s),v=this.state.style;if(typeof s=="function")return s(v);if(!f||p===0||l<=0)return s;var u=function(g){var w=g.props,x=w.style,b=x===void 0?{}:x,O=w.className,A=$.cloneElement(g,Er(Er({},d),{},{style:Er(Er({},b),v),className:O}));return A};return p===1?u($.Children.only(s)):X.createElement("div",null,$.Children.map(s,function(h){return u(h)}))}}]),r})($.PureComponent);qn.displayName="Animate";qn.defaultProps={begin:0,duration:1e3,from:"",to:"",attributeName:"",easing:"ease",isActive:!0,canBegin:!0,steps:[],onAnimationEnd:function(){},onAnimationStart:function(){}};qn.propTypes={from:Le.oneOfType([Le.object,Le.string]),to:Le.oneOfType([Le.object,Le.string]),attributeName:Le.string,duration:Le.number,begin:Le.number,easing:Le.oneOfType([Le.string,Le.func]),steps:Le.arrayOf(Le.shape({duration:Le.number.isRequired,style:Le.object.isRequired,easing:Le.oneOfType([Le.oneOf(["ease","ease-in","ease-out","ease-in-out","linear"]),Le.func]),properties:Le.arrayOf("string"),onAnimationEnd:Le.func})),children:Le.oneOfType([Le.node,Le.func]),isActive:Le.bool,canBegin:Le.bool,onAnimationEnd:Le.func,shouldReAnimate:Le.bool,onAnimationStart:Le.func,onAnimationReStart:Le.func};function hs(e){"@babel/helpers - typeof";return hs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},hs(e)}function $u(){return $u=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},$u.apply(this,arguments)}function Mz(e,t){return Lz(e)||Dz(e,t)||$z(e,t)||Rz()}function Rz(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function $z(e,t){if(e){if(typeof e=="string")return RA(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return RA(e,t)}}function RA(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function Dz(e,t){var r=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(r!=null){var n,a,s,l,f=[],d=!0,p=!1;try{if(s=(r=r.call(e)).next,t!==0)for(;!(d=(n=s.call(r)).done)&&(f.push(n.value),f.length!==t);d=!0);}catch(v){p=!0,a=v}finally{try{if(!d&&r.return!=null&&(l=r.return(),Object(l)!==l))return}finally{if(p)throw a}}return f}}function Lz(e){if(Array.isArray(e))return e}function $A(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function DA(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?$A(Object(r),!0).forEach(function(n){Bz(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):$A(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function Bz(e,t,r){return t=qz(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function qz(e){var t=zz(e,"string");return hs(t)=="symbol"?t:t+""}function zz(e,t){if(hs(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(hs(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var LA=function(t,r,n,a,s){var l=Math.min(Math.abs(n)/2,Math.abs(a)/2),f=a>=0?1:-1,d=n>=0?1:-1,p=a>=0&&n>=0||a<0&&n<0?1:0,v;if(l>0&&s instanceof Array){for(var u=[0,0,0,0],h=0,g=4;h<g;h++)u[h]=s[h]>l?l:s[h];v="M".concat(t,",").concat(r+f*u[0]),u[0]>0&&(v+="A ".concat(u[0],",").concat(u[0],",0,0,").concat(p,",").concat(t+d*u[0],",").concat(r)),v+="L ".concat(t+n-d*u[1],",").concat(r),u[1]>0&&(v+="A ".concat(u[1],",").concat(u[1],",0,0,").concat(p,`,
        `).concat(t+n,",").concat(r+f*u[1])),v+="L ".concat(t+n,",").concat(r+a-f*u[2]),u[2]>0&&(v+="A ".concat(u[2],",").concat(u[2],",0,0,").concat(p,`,
        `).concat(t+n-d*u[2],",").concat(r+a)),v+="L ".concat(t+d*u[3],",").concat(r+a),u[3]>0&&(v+="A ".concat(u[3],",").concat(u[3],",0,0,").concat(p,`,
        `).concat(t,",").concat(r+a-f*u[3])),v+="Z"}else if(l>0&&s===+s&&s>0){var w=Math.min(l,s);v="M ".concat(t,",").concat(r+f*w,`
            A `).concat(w,",").concat(w,",0,0,").concat(p,",").concat(t+d*w,",").concat(r,`
            L `).concat(t+n-d*w,",").concat(r,`
            A `).concat(w,",").concat(w,",0,0,").concat(p,",").concat(t+n,",").concat(r+f*w,`
            L `).concat(t+n,",").concat(r+a-f*w,`
            A `).concat(w,",").concat(w,",0,0,").concat(p,",").concat(t+n-d*w,",").concat(r+a,`
            L `).concat(t+d*w,",").concat(r+a,`
            A `).concat(w,",").concat(w,",0,0,").concat(p,",").concat(t,",").concat(r+a-f*w," Z")}else v="M ".concat(t,",").concat(r," h ").concat(n," v ").concat(a," h ").concat(-n," Z");return v},Fz=function(t,r){if(!t||!r)return!1;var n=t.x,a=t.y,s=r.x,l=r.y,f=r.width,d=r.height;if(Math.abs(f)>0&&Math.abs(d)>0){var p=Math.min(s,s+f),v=Math.max(s,s+f),u=Math.min(l,l+d),h=Math.max(l,l+d);return n>=p&&n<=v&&a>=u&&a<=h}return!1},Uz={x:0,y:0,width:0,height:0,radius:0,isAnimationActive:!1,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},Xy=function(t){var r=DA(DA({},Uz),t),n=$.useRef(),a=$.useState(-1),s=Mz(a,2),l=s[0],f=s[1];$.useEffect(function(){if(n.current&&n.current.getTotalLength)try{var k=n.current.getTotalLength();k&&f(k)}catch{}},[]);var d=r.x,p=r.y,v=r.width,u=r.height,h=r.radius,g=r.className,w=r.animationEasing,x=r.animationDuration,b=r.animationBegin,O=r.isAnimationActive,A=r.isUpdateAnimationActive;if(d!==+d||p!==+p||v!==+v||u!==+u||v===0||u===0)return null;var E=Re("recharts-rectangle",g);return A?X.createElement(qn,{canBegin:l>0,from:{width:v,height:u,x:d,y:p},to:{width:v,height:u,x:d,y:p},duration:x,animationEasing:w,isActive:A},function(k){var T=k.width,P=k.height,N=k.x,M=k.y;return X.createElement(qn,{canBegin:l>0,from:"0px ".concat(l===-1?1:l,"px"),to:"".concat(l,"px 0px"),attributeName:"strokeDasharray",begin:b,duration:x,isActive:O,easing:w},X.createElement("path",$u({},Be(r,!0),{className:E,d:LA(N,M,T,P,h),ref:n})))}):X.createElement("path",$u({},Be(r,!0),{className:E,d:LA(d,p,v,u,h)}))};function jg(){return jg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},jg.apply(this,arguments)}var gj=function(t){var r=t.cx,n=t.cy,a=t.r,s=t.className,l=Re("recharts-dot",s);return r===+r&&n===+n&&a===+a?$.createElement("circle",jg({},Be(t,!1),tu(t),{className:l,cx:r,cy:n,r:a})):null};function ms(e){"@babel/helpers - typeof";return ms=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ms(e)}var Wz=["x","y","top","left","width","height","className"];function kg(){return kg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},kg.apply(this,arguments)}function BA(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function Hz(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?BA(Object(r),!0).forEach(function(n){Gz(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):BA(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function Gz(e,t,r){return t=Vz(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function Vz(e){var t=Yz(e,"string");return ms(t)=="symbol"?t:t+""}function Yz(e,t){if(ms(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(ms(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Kz(e,t){if(e==null)return{};var r=Xz(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function Xz(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}var Qz=function(t,r,n,a,s,l){return"M".concat(t,",").concat(s,"v").concat(a,"M").concat(l,",").concat(r,"h").concat(n)},Zz=function(t){var r=t.x,n=r===void 0?0:r,a=t.y,s=a===void 0?0:a,l=t.top,f=l===void 0?0:l,d=t.left,p=d===void 0?0:d,v=t.width,u=v===void 0?0:v,h=t.height,g=h===void 0?0:h,w=t.className,x=Kz(t,Wz),b=Hz({x:n,y:s,top:f,left:p,width:u,height:g},x);return!ce(n)||!ce(s)||!ce(u)||!ce(g)||!ce(f)||!ce(p)?null:X.createElement("path",kg({},Be(b,!0),{className:Re("recharts-cross",w),d:Qz(n,s,u,g,f,p)}))},uv,qA;function Jz(){if(qA)return uv;qA=1;var e=BP(),t=e(Object.getPrototypeOf,Object);return uv=t,uv}var cv,zA;function e8(){if(zA)return cv;zA=1;var e=dn(),t=Jz(),r=pn(),n="[object Object]",a=Function.prototype,s=Object.prototype,l=a.toString,f=s.hasOwnProperty,d=l.call(Object);function p(v){if(!r(v)||e(v)!=n)return!1;var u=t(v);if(u===null)return!0;var h=f.call(u,"constructor")&&u.constructor;return typeof h=="function"&&h instanceof h&&l.call(h)==d}return cv=p,cv}var t8=e8();const r8=He(t8);var fv,FA;function n8(){if(FA)return fv;FA=1;var e=dn(),t=pn(),r="[object Boolean]";function n(a){return a===!0||a===!1||t(a)&&e(a)==r}return fv=n,fv}var i8=n8();const a8=He(i8);function vs(e){"@babel/helpers - typeof";return vs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},vs(e)}function Du(){return Du=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Du.apply(this,arguments)}function o8(e,t){return c8(e)||u8(e,t)||l8(e,t)||s8()}function s8(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function l8(e,t){if(e){if(typeof e=="string")return UA(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return UA(e,t)}}function UA(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function u8(e,t){var r=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(r!=null){var n,a,s,l,f=[],d=!0,p=!1;try{if(s=(r=r.call(e)).next,t!==0)for(;!(d=(n=s.call(r)).done)&&(f.push(n.value),f.length!==t);d=!0);}catch(v){p=!0,a=v}finally{try{if(!d&&r.return!=null&&(l=r.return(),Object(l)!==l))return}finally{if(p)throw a}}return f}}function c8(e){if(Array.isArray(e))return e}function WA(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function HA(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?WA(Object(r),!0).forEach(function(n){f8(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):WA(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function f8(e,t,r){return t=d8(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function d8(e){var t=p8(e,"string");return vs(t)=="symbol"?t:t+""}function p8(e,t){if(vs(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(vs(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var GA=function(t,r,n,a,s){var l=n-a,f;return f="M ".concat(t,",").concat(r),f+="L ".concat(t+n,",").concat(r),f+="L ".concat(t+n-l/2,",").concat(r+s),f+="L ".concat(t+n-l/2-a,",").concat(r+s),f+="L ".concat(t,",").concat(r," Z"),f},h8={x:0,y:0,upperWidth:0,lowerWidth:0,height:0,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},m8=function(t){var r=HA(HA({},h8),t),n=$.useRef(),a=$.useState(-1),s=o8(a,2),l=s[0],f=s[1];$.useEffect(function(){if(n.current&&n.current.getTotalLength)try{var E=n.current.getTotalLength();E&&f(E)}catch{}},[]);var d=r.x,p=r.y,v=r.upperWidth,u=r.lowerWidth,h=r.height,g=r.className,w=r.animationEasing,x=r.animationDuration,b=r.animationBegin,O=r.isUpdateAnimationActive;if(d!==+d||p!==+p||v!==+v||u!==+u||h!==+h||v===0&&u===0||h===0)return null;var A=Re("recharts-trapezoid",g);return O?X.createElement(qn,{canBegin:l>0,from:{upperWidth:0,lowerWidth:0,height:h,x:d,y:p},to:{upperWidth:v,lowerWidth:u,height:h,x:d,y:p},duration:x,animationEasing:w,isActive:O},function(E){var k=E.upperWidth,T=E.lowerWidth,P=E.height,N=E.x,M=E.y;return X.createElement(qn,{canBegin:l>0,from:"0px ".concat(l===-1?1:l,"px"),to:"".concat(l,"px 0px"),attributeName:"strokeDasharray",begin:b,duration:x,easing:w},X.createElement("path",Du({},Be(r,!0),{className:A,d:GA(N,M,k,T,P),ref:n})))}):X.createElement("g",null,X.createElement("path",Du({},Be(r,!0),{className:A,d:GA(d,p,v,u,h)})))},v8=["option","shapeType","propTransformer","activeClassName","isActive"];function gs(e){"@babel/helpers - typeof";return gs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},gs(e)}function g8(e,t){if(e==null)return{};var r=y8(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function y8(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}function VA(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function Lu(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?VA(Object(r),!0).forEach(function(n){b8(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):VA(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function b8(e,t,r){return t=x8(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function x8(e){var t=w8(e,"string");return gs(t)=="symbol"?t:t+""}function w8(e,t){if(gs(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(gs(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function _8(e,t){return Lu(Lu({},t),e)}function S8(e,t){return e==="symbols"}function YA(e){var t=e.shapeType,r=e.elementProps;switch(t){case"rectangle":return X.createElement(Xy,r);case"trapezoid":return X.createElement(m8,r);case"sector":return X.createElement(uj,r);case"symbols":if(S8(t))return X.createElement(hy,r);break;default:return null}}function O8(e){return $.isValidElement(e)?e.props:e}function A8(e){var t=e.option,r=e.shapeType,n=e.propTransformer,a=n===void 0?_8:n,s=e.activeClassName,l=s===void 0?"recharts-active-shape":s,f=e.isActive,d=g8(e,v8),p;if($.isValidElement(t))p=$.cloneElement(t,Lu(Lu({},d),O8(t)));else if(Ne(t))p=t(d);else if(r8(t)&&!a8(t)){var v=a(t,d);p=X.createElement(YA,{shapeType:r,elementProps:v})}else{var u=d;p=X.createElement(YA,{shapeType:r,elementProps:u})}return f?X.createElement(Tt,{className:l},p):p}function Ac(e,t){return t!=null&&"trapezoids"in e.props}function Tc(e,t){return t!=null&&"sectors"in e.props}function ys(e,t){return t!=null&&"points"in e.props}function T8(e,t){var r,n,a=e.x===(t==null||(r=t.labelViewBox)===null||r===void 0?void 0:r.x)||e.x===t.x,s=e.y===(t==null||(n=t.labelViewBox)===null||n===void 0?void 0:n.y)||e.y===t.y;return a&&s}function P8(e,t){var r=e.endAngle===t.endAngle,n=e.startAngle===t.startAngle;return r&&n}function E8(e,t){var r=e.x===t.x,n=e.y===t.y,a=e.z===t.z;return r&&n&&a}function j8(e,t){var r;return Ac(e,t)?r=T8:Tc(e,t)?r=P8:ys(e,t)&&(r=E8),r}function k8(e,t){var r;return Ac(e,t)?r="trapezoids":Tc(e,t)?r="sectors":ys(e,t)&&(r="points"),r}function N8(e,t){if(Ac(e,t)){var r;return(r=t.tooltipPayload)===null||r===void 0||(r=r[0])===null||r===void 0||(r=r.payload)===null||r===void 0?void 0:r.payload}if(Tc(e,t)){var n;return(n=t.tooltipPayload)===null||n===void 0||(n=n[0])===null||n===void 0||(n=n.payload)===null||n===void 0?void 0:n.payload}return ys(e,t)?t.payload:{}}function C8(e){var t=e.activeTooltipItem,r=e.graphicalItem,n=e.itemData,a=k8(r,t),s=N8(r,t),l=n.filter(function(d,p){var v=Gy(s,d),u=r.props[a].filter(function(w){var x=j8(r,t);return x(w,t)}),h=r.props[a].indexOf(u[u.length-1]),g=p===h;return v&&g}),f=n.indexOf(l[l.length-1]);return f}var dv,KA;function I8(){if(KA)return dv;KA=1;var e=Math.ceil,t=Math.max;function r(n,a,s,l){for(var f=-1,d=t(e((a-n)/(s||1)),0),p=Array(d);d--;)p[l?d:++f]=n,n+=s;return p}return dv=r,dv}var pv,XA;function yj(){if(XA)return pv;XA=1;var e=tE(),t=1/0,r=17976931348623157e292;function n(a){if(!a)return a===0?a:0;if(a=e(a),a===t||a===-t){var s=a<0?-1:1;return s*r}return a===a?a:0}return pv=n,pv}var hv,QA;function M8(){if(QA)return hv;QA=1;var e=I8(),t=pc(),r=yj();function n(a){return function(s,l,f){return f&&typeof f!="number"&&t(s,l,f)&&(l=f=void 0),s=r(s),l===void 0?(l=s,s=0):l=r(l),f=f===void 0?s<l?1:-1:r(f),e(s,l,f,a)}}return hv=n,hv}var mv,ZA;function R8(){if(ZA)return mv;ZA=1;var e=M8(),t=e();return mv=t,mv}var $8=R8();const Bu=He($8);function bs(e){"@babel/helpers - typeof";return bs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},bs(e)}function JA(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function eT(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?JA(Object(r),!0).forEach(function(n){bj(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):JA(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function bj(e,t,r){return t=D8(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function D8(e){var t=L8(e,"string");return bs(t)=="symbol"?t:t+""}function L8(e,t){if(bs(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(bs(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var B8=["Webkit","Moz","O","ms"],q8=function(t,r){var n=t.replace(/(\w)/,function(s){return s.toUpperCase()}),a=B8.reduce(function(s,l){return eT(eT({},s),{},bj({},l+n,r))},{});return a[t]=r,a};function _a(e){"@babel/helpers - typeof";return _a=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},_a(e)}function qu(){return qu=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},qu.apply(this,arguments)}function tT(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function vv(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?tT(Object(r),!0).forEach(function(n){ir(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):tT(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function z8(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function rT(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,wj(n.key),n)}}function F8(e,t,r){return t&&rT(e.prototype,t),r&&rT(e,r),Object.defineProperty(e,"prototype",{writable:!1}),e}function U8(e,t,r){return t=zu(t),W8(e,xj()?Reflect.construct(t,r||[],zu(e).constructor):t.apply(e,r))}function W8(e,t){if(t&&(_a(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return H8(e)}function H8(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function xj(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(xj=function(){return!!e})()}function zu(e){return zu=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},zu(e)}function G8(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Ng(e,t)}function Ng(e,t){return Ng=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Ng(e,t)}function ir(e,t,r){return t=wj(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function wj(e){var t=V8(e,"string");return _a(t)=="symbol"?t:t+""}function V8(e,t){if(_a(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(_a(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}var Y8=function(t){var r=t.data,n=t.startIndex,a=t.endIndex,s=t.x,l=t.width,f=t.travellerWidth;if(!r||!r.length)return{};var d=r.length,p=Bo().domain(Bu(0,d)).range([s,s+l-f]),v=p.domain().map(function(u){return p(u)});return{isTextActive:!1,isSlideMoving:!1,isTravellerMoving:!1,isTravellerFocused:!1,startX:p(n),endX:p(a),scale:p,scaleValues:v}},nT=function(t){return t.changedTouches&&!!t.changedTouches.length},Sa=(function(e){function t(r){var n;return z8(this,t),n=U8(this,t,[r]),ir(n,"handleDrag",function(a){n.leaveTimer&&(clearTimeout(n.leaveTimer),n.leaveTimer=null),n.state.isTravellerMoving?n.handleTravellerMove(a):n.state.isSlideMoving&&n.handleSlideDrag(a)}),ir(n,"handleTouchMove",function(a){a.changedTouches!=null&&a.changedTouches.length>0&&n.handleDrag(a.changedTouches[0])}),ir(n,"handleDragEnd",function(){n.setState({isTravellerMoving:!1,isSlideMoving:!1},function(){var a=n.props,s=a.endIndex,l=a.onDragEnd,f=a.startIndex;l==null||l({endIndex:s,startIndex:f})}),n.detachDragEndListener()}),ir(n,"handleLeaveWrapper",function(){(n.state.isTravellerMoving||n.state.isSlideMoving)&&(n.leaveTimer=window.setTimeout(n.handleDragEnd,n.props.leaveTimeOut))}),ir(n,"handleEnterSlideOrTraveller",function(){n.setState({isTextActive:!0})}),ir(n,"handleLeaveSlideOrTraveller",function(){n.setState({isTextActive:!1})}),ir(n,"handleSlideDragStart",function(a){var s=nT(a)?a.changedTouches[0]:a;n.setState({isTravellerMoving:!1,isSlideMoving:!0,slideMoveStartX:s.pageX}),n.attachDragEndListener()}),n.travellerDragStartHandlers={startX:n.handleTravellerDragStart.bind(n,"startX"),endX:n.handleTravellerDragStart.bind(n,"endX")},n.state={},n}return G8(t,e),F8(t,[{key:"componentWillUnmount",value:function(){this.leaveTimer&&(clearTimeout(this.leaveTimer),this.leaveTimer=null),this.detachDragEndListener()}},{key:"getIndex",value:function(n){var a=n.startX,s=n.endX,l=this.state.scaleValues,f=this.props,d=f.gap,p=f.data,v=p.length-1,u=Math.min(a,s),h=Math.max(a,s),g=t.getIndexInRange(l,u),w=t.getIndexInRange(l,h);return{startIndex:g-g%d,endIndex:w===v?v:w-w%d}}},{key:"getTextOfTick",value:function(n){var a=this.props,s=a.data,l=a.tickFormatter,f=a.dataKey,d=Wr(s[n],f,n);return Ne(l)?l(d,n):d}},{key:"attachDragEndListener",value:function(){window.addEventListener("mouseup",this.handleDragEnd,!0),window.addEventListener("touchend",this.handleDragEnd,!0),window.addEventListener("mousemove",this.handleDrag,!0)}},{key:"detachDragEndListener",value:function(){window.removeEventListener("mouseup",this.handleDragEnd,!0),window.removeEventListener("touchend",this.handleDragEnd,!0),window.removeEventListener("mousemove",this.handleDrag,!0)}},{key:"handleSlideDrag",value:function(n){var a=this.state,s=a.slideMoveStartX,l=a.startX,f=a.endX,d=this.props,p=d.x,v=d.width,u=d.travellerWidth,h=d.startIndex,g=d.endIndex,w=d.onChange,x=n.pageX-s;x>0?x=Math.min(x,p+v-u-f,p+v-u-l):x<0&&(x=Math.max(x,p-l,p-f));var b=this.getIndex({startX:l+x,endX:f+x});(b.startIndex!==h||b.endIndex!==g)&&w&&w(b),this.setState({startX:l+x,endX:f+x,slideMoveStartX:n.pageX})}},{key:"handleTravellerDragStart",value:function(n,a){var s=nT(a)?a.changedTouches[0]:a;this.setState({isSlideMoving:!1,isTravellerMoving:!0,movingTravellerId:n,brushMoveStartX:s.pageX}),this.attachDragEndListener()}},{key:"handleTravellerMove",value:function(n){var a=this.state,s=a.brushMoveStartX,l=a.movingTravellerId,f=a.endX,d=a.startX,p=this.state[l],v=this.props,u=v.x,h=v.width,g=v.travellerWidth,w=v.onChange,x=v.gap,b=v.data,O={startX:this.state.startX,endX:this.state.endX},A=n.pageX-s;A>0?A=Math.min(A,u+h-g-p):A<0&&(A=Math.max(A,u-p)),O[l]=p+A;var E=this.getIndex(O),k=E.startIndex,T=E.endIndex,P=function(){var M=b.length-1;return l==="startX"&&(f>d?k%x===0:T%x===0)||f<d&&T===M||l==="endX"&&(f>d?T%x===0:k%x===0)||f>d&&T===M};this.setState(ir(ir({},l,p+A),"brushMoveStartX",n.pageX),function(){w&&P()&&w(E)})}},{key:"handleTravellerMoveKeyboard",value:function(n,a){var s=this,l=this.state,f=l.scaleValues,d=l.startX,p=l.endX,v=this.state[a],u=f.indexOf(v);if(u!==-1){var h=u+n;if(!(h===-1||h>=f.length)){var g=f[h];a==="startX"&&g>=p||a==="endX"&&g<=d||this.setState(ir({},a,g),function(){s.props.onChange(s.getIndex({startX:s.state.startX,endX:s.state.endX}))})}}}},{key:"renderBackground",value:function(){var n=this.props,a=n.x,s=n.y,l=n.width,f=n.height,d=n.fill,p=n.stroke;return X.createElement("rect",{stroke:p,fill:d,x:a,y:s,width:l,height:f})}},{key:"renderPanorama",value:function(){var n=this.props,a=n.x,s=n.y,l=n.width,f=n.height,d=n.data,p=n.children,v=n.padding,u=$.Children.only(p);return u?X.cloneElement(u,{x:a,y:s,width:l,height:f,margin:v,compact:!0,data:d}):null}},{key:"renderTravellerLayer",value:function(n,a){var s,l,f=this,d=this.props,p=d.y,v=d.travellerWidth,u=d.height,h=d.traveller,g=d.ariaLabel,w=d.data,x=d.startIndex,b=d.endIndex,O=Math.max(n,this.props.x),A=vv(vv({},Be(this.props,!1)),{},{x:O,y:p,width:v,height:u}),E=g||"Min value: ".concat((s=w[x])===null||s===void 0?void 0:s.name,", Max value: ").concat((l=w[b])===null||l===void 0?void 0:l.name);return X.createElement(Tt,{tabIndex:0,role:"slider","aria-label":E,"aria-valuenow":n,className:"recharts-brush-traveller",onMouseEnter:this.handleEnterSlideOrTraveller,onMouseLeave:this.handleLeaveSlideOrTraveller,onMouseDown:this.travellerDragStartHandlers[a],onTouchStart:this.travellerDragStartHandlers[a],onKeyDown:function(T){["ArrowLeft","ArrowRight"].includes(T.key)&&(T.preventDefault(),T.stopPropagation(),f.handleTravellerMoveKeyboard(T.key==="ArrowRight"?1:-1,a))},onFocus:function(){f.setState({isTravellerFocused:!0})},onBlur:function(){f.setState({isTravellerFocused:!1})},style:{cursor:"col-resize"}},t.renderTraveller(h,A))}},{key:"renderSlide",value:function(n,a){var s=this.props,l=s.y,f=s.height,d=s.stroke,p=s.travellerWidth,v=Math.min(n,a)+p,u=Math.max(Math.abs(a-n)-p,0);return X.createElement("rect",{className:"recharts-brush-slide",onMouseEnter:this.handleEnterSlideOrTraveller,onMouseLeave:this.handleLeaveSlideOrTraveller,onMouseDown:this.handleSlideDragStart,onTouchStart:this.handleSlideDragStart,style:{cursor:"move"},stroke:"none",fill:d,fillOpacity:.2,x:v,y:l,width:u,height:f})}},{key:"renderText",value:function(){var n=this.props,a=n.startIndex,s=n.endIndex,l=n.y,f=n.height,d=n.travellerWidth,p=n.stroke,v=this.state,u=v.startX,h=v.endX,g=5,w={pointerEvents:"none",fill:p};return X.createElement(Tt,{className:"recharts-brush-texts"},X.createElement(hu,qu({textAnchor:"end",verticalAnchor:"middle",x:Math.min(u,h)-g,y:l+f/2},w),this.getTextOfTick(a)),X.createElement(hu,qu({textAnchor:"start",verticalAnchor:"middle",x:Math.max(u,h)+d+g,y:l+f/2},w),this.getTextOfTick(s)))}},{key:"render",value:function(){var n=this.props,a=n.data,s=n.className,l=n.children,f=n.x,d=n.y,p=n.width,v=n.height,u=n.alwaysShowText,h=this.state,g=h.startX,w=h.endX,x=h.isTextActive,b=h.isSlideMoving,O=h.isTravellerMoving,A=h.isTravellerFocused;if(!a||!a.length||!ce(f)||!ce(d)||!ce(p)||!ce(v)||p<=0||v<=0)return null;var E=Re("recharts-brush",s),k=X.Children.count(l)===1,T=q8("userSelect","none");return X.createElement(Tt,{className:E,onMouseLeave:this.handleLeaveWrapper,onTouchMove:this.handleTouchMove,style:T},this.renderBackground(),k&&this.renderPanorama(),this.renderSlide(g,w),this.renderTravellerLayer(g,"startX"),this.renderTravellerLayer(w,"endX"),(x||b||O||A||u)&&this.renderText())}}],[{key:"renderDefaultTraveller",value:function(n){var a=n.x,s=n.y,l=n.width,f=n.height,d=n.stroke,p=Math.floor(s+f/2)-1;return X.createElement(X.Fragment,null,X.createElement("rect",{x:a,y:s,width:l,height:f,fill:d,stroke:"none"}),X.createElement("line",{x1:a+1,y1:p,x2:a+l-1,y2:p,fill:"none",stroke:"#fff"}),X.createElement("line",{x1:a+1,y1:p+2,x2:a+l-1,y2:p+2,fill:"none",stroke:"#fff"}))}},{key:"renderTraveller",value:function(n,a){var s;return X.isValidElement(n)?s=X.cloneElement(n,a):Ne(n)?s=n(a):s=t.renderDefaultTraveller(a),s}},{key:"getDerivedStateFromProps",value:function(n,a){var s=n.data,l=n.width,f=n.x,d=n.travellerWidth,p=n.updateId,v=n.startIndex,u=n.endIndex;if(s!==a.prevData||p!==a.prevUpdateId)return vv({prevData:s,prevTravellerWidth:d,prevUpdateId:p,prevX:f,prevWidth:l},s&&s.length?Y8({data:s,width:l,x:f,travellerWidth:d,startIndex:v,endIndex:u}):{scale:null,scaleValues:null});if(a.scale&&(l!==a.prevWidth||f!==a.prevX||d!==a.prevTravellerWidth)){a.scale.range([f,f+l-d]);var h=a.scale.domain().map(function(g){return a.scale(g)});return{prevData:s,prevTravellerWidth:d,prevUpdateId:p,prevX:f,prevWidth:l,startX:a.scale(n.startIndex),endX:a.scale(n.endIndex),scaleValues:h}}return null}},{key:"getIndexInRange",value:function(n,a){for(var s=n.length,l=0,f=s-1;f-l>1;){var d=Math.floor((l+f)/2);n[d]>a?f=d:l=d}return a>=n[f]?f:l}}])})($.PureComponent);ir(Sa,"displayName","Brush");ir(Sa,"defaultProps",{height:40,travellerWidth:5,gap:1,fill:"#fff",stroke:"#666",padding:{top:1,right:1,bottom:1,left:1},leaveTimeOut:1e3,alwaysShowText:!1});var gv,iT;function K8(){if(iT)return gv;iT=1;var e=wy();function t(r,n){var a;return e(r,function(s,l,f){return a=n(s,l,f),!a}),!!a}return gv=t,gv}var yv,aT;function X8(){if(aT)return yv;aT=1;var e=CP(),t=Fn(),r=K8(),n=Zt(),a=pc();function s(l,f,d){var p=n(l)?e:r;return d&&a(l,f,d)&&(f=void 0),p(l,t(f,3))}return yv=s,yv}var Q8=X8();const Z8=He(Q8);var Fr=function(t,r){var n=t.alwaysShow,a=t.ifOverflow;return n&&(a="extendDomain"),a===r},bv,oT;function J8(){if(oT)return bv;oT=1;var e=XP();function t(r,n,a){n=="__proto__"&&e?e(r,n,{configurable:!0,enumerable:!0,value:a,writable:!0}):r[n]=a}return bv=t,bv}var xv,sT;function eF(){if(sT)return xv;sT=1;var e=J8(),t=YP(),r=Fn();function n(a,s){var l={};return s=r(s,3),t(a,function(f,d,p){e(l,d,s(f,d,p))}),l}return xv=n,xv}var tF=eF();const rF=He(tF);var wv,lT;function nF(){if(lT)return wv;lT=1;function e(t,r){for(var n=-1,a=t==null?0:t.length;++n<a;)if(!r(t[n],n,t))return!1;return!0}return wv=e,wv}var _v,uT;function iF(){if(uT)return _v;uT=1;var e=wy();function t(r,n){var a=!0;return e(r,function(s,l,f){return a=!!n(s,l,f),a}),a}return _v=t,_v}var Sv,cT;function aF(){if(cT)return Sv;cT=1;var e=nF(),t=iF(),r=Fn(),n=Zt(),a=pc();function s(l,f,d){var p=n(l)?e:t;return d&&a(l,f,d)&&(f=void 0),p(l,r(f,3))}return Sv=s,Sv}var oF=aF();const sF=He(oF);var lF=["x","y"];function xs(e){"@babel/helpers - typeof";return xs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},xs(e)}function Cg(){return Cg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Cg.apply(this,arguments)}function fT(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function Mo(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?fT(Object(r),!0).forEach(function(n){uF(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):fT(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function uF(e,t,r){return t=cF(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function cF(e){var t=fF(e,"string");return xs(t)=="symbol"?t:t+""}function fF(e,t){if(xs(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(xs(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function dF(e,t){if(e==null)return{};var r=pF(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function pF(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}function hF(e,t){var r=e.x,n=e.y,a=dF(e,lF),s="".concat(r),l=parseInt(s,10),f="".concat(n),d=parseInt(f,10),p="".concat(t.height||a.height),v=parseInt(p,10),u="".concat(t.width||a.width),h=parseInt(u,10);return Mo(Mo(Mo(Mo(Mo({},t),a),l?{x:l}:{}),d?{y:d}:{}),{},{height:v,width:h,name:t.name,radius:t.radius})}function dT(e){return X.createElement(A8,Cg({shapeType:"rectangle",propTransformer:hF,activeClassName:"recharts-active-bar"},e))}var mF=function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return function(n,a){if(typeof t=="number")return t;var s=ce(n)||xI(n);return s?t(n,a):(s||_i(),r)}},vF=["value","background"],_j;function Oa(e){"@babel/helpers - typeof";return Oa=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Oa(e)}function gF(e,t){if(e==null)return{};var r=yF(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function yF(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}function Fu(){return Fu=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Fu.apply(this,arguments)}function pT(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function dt(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?pT(Object(r),!0).forEach(function(n){Ln(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):pT(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function bF(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function hT(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,Oj(n.key),n)}}function xF(e,t,r){return t&&hT(e.prototype,t),r&&hT(e,r),Object.defineProperty(e,"prototype",{writable:!1}),e}function wF(e,t,r){return t=Uu(t),_F(e,Sj()?Reflect.construct(t,r||[],Uu(e).constructor):t.apply(e,r))}function _F(e,t){if(t&&(Oa(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return SF(e)}function SF(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Sj(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Sj=function(){return!!e})()}function Uu(e){return Uu=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},Uu(e)}function OF(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Ig(e,t)}function Ig(e,t){return Ig=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Ig(e,t)}function Ln(e,t,r){return t=Oj(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function Oj(e){var t=AF(e,"string");return Oa(t)=="symbol"?t:t+""}function AF(e,t){if(Oa(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(Oa(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}var ji=(function(e){function t(){var r;bF(this,t);for(var n=arguments.length,a=new Array(n),s=0;s<n;s++)a[s]=arguments[s];return r=wF(this,t,[].concat(a)),Ln(r,"state",{isAnimationFinished:!1}),Ln(r,"id",oc("recharts-bar-")),Ln(r,"handleAnimationEnd",function(){var l=r.props.onAnimationEnd;r.setState({isAnimationFinished:!0}),l&&l()}),Ln(r,"handleAnimationStart",function(){var l=r.props.onAnimationStart;r.setState({isAnimationFinished:!1}),l&&l()}),r}return OF(t,e),xF(t,[{key:"renderRectanglesStatically",value:function(n){var a=this,s=this.props,l=s.shape,f=s.dataKey,d=s.activeIndex,p=s.activeBar,v=Be(this.props,!1);return n&&n.map(function(u,h){var g=h===d,w=g?p:l,x=dt(dt(dt({},v),u),{},{isActive:g,option:w,index:h,dataKey:f,onAnimationStart:a.handleAnimationStart,onAnimationEnd:a.handleAnimationEnd});return X.createElement(Tt,Fu({className:"recharts-bar-rectangle"},ru(a.props,u,h),{key:"rectangle-".concat(u==null?void 0:u.x,"-").concat(u==null?void 0:u.y,"-").concat(u==null?void 0:u.value,"-").concat(h)}),X.createElement(dT,x))})}},{key:"renderRectanglesWithAnimation",value:function(){var n=this,a=this.props,s=a.data,l=a.layout,f=a.isAnimationActive,d=a.animationBegin,p=a.animationDuration,v=a.animationEasing,u=a.animationId,h=this.state.prevData;return X.createElement(qn,{begin:d,duration:p,isActive:f,easing:v,from:{t:0},to:{t:1},key:"bar-".concat(u),onAnimationEnd:this.handleAnimationEnd,onAnimationStart:this.handleAnimationStart},function(g){var w=g.t,x=s.map(function(b,O){var A=h&&h[O];if(A){var E=ta(A.x,b.x),k=ta(A.y,b.y),T=ta(A.width,b.width),P=ta(A.height,b.height);return dt(dt({},b),{},{x:E(w),y:k(w),width:T(w),height:P(w)})}if(l==="horizontal"){var N=ta(0,b.height),M=N(w);return dt(dt({},b),{},{y:b.y+b.height-M,height:M})}var R=ta(0,b.width),Q=R(w);return dt(dt({},b),{},{width:Q})});return X.createElement(Tt,null,n.renderRectanglesStatically(x))})}},{key:"renderRectangles",value:function(){var n=this.props,a=n.data,s=n.isAnimationActive,l=this.state.prevData;return s&&a&&a.length&&(!l||!Gy(l,a))?this.renderRectanglesWithAnimation():this.renderRectanglesStatically(a)}},{key:"renderBackground",value:function(){var n=this,a=this.props,s=a.data,l=a.dataKey,f=a.activeIndex,d=Be(this.props.background,!1);return s.map(function(p,v){p.value;var u=p.background,h=gF(p,vF);if(!u)return null;var g=dt(dt(dt(dt(dt({},h),{},{fill:"#eee"},u),d),ru(n.props,p,v)),{},{onAnimationStart:n.handleAnimationStart,onAnimationEnd:n.handleAnimationEnd,dataKey:l,index:v,className:"recharts-bar-background-rectangle"});return X.createElement(dT,Fu({key:"background-bar-".concat(v),option:n.props.background,isActive:v===f},g))})}},{key:"renderErrorBar",value:function(n,a){if(this.props.isAnimationActive&&!this.state.isAnimationFinished)return null;var s=this.props,l=s.data,f=s.xAxis,d=s.yAxis,p=s.layout,v=s.children,u=Ir(v,Oc);if(!u)return null;var h=p==="vertical"?l[0].height/2:l[0].width/2,g=function(b,O){var A=Array.isArray(b.value)?b.value[1]:b.value;return{x:b.x,y:b.y,value:A,errorVal:Wr(b,O)}},w={clipPath:n?"url(#clipPath-".concat(a,")"):null};return X.createElement(Tt,w,u.map(function(x){return X.cloneElement(x,{key:"error-bar-".concat(a,"-").concat(x.props.dataKey),data:l,xAxis:f,yAxis:d,layout:p,offset:h,dataPointFormatter:g})}))}},{key:"render",value:function(){var n=this.props,a=n.hide,s=n.data,l=n.className,f=n.xAxis,d=n.yAxis,p=n.left,v=n.top,u=n.width,h=n.height,g=n.isAnimationActive,w=n.background,x=n.id;if(a||!s||!s.length)return null;var b=this.state.isAnimationFinished,O=Re("recharts-bar",l),A=f&&f.allowDataOverflow,E=d&&d.allowDataOverflow,k=A||E,T=$e(x)?this.id:x;return X.createElement(Tt,{className:O},A||E?X.createElement("defs",null,X.createElement("clipPath",{id:"clipPath-".concat(T)},X.createElement("rect",{x:A?p:p-u/2,y:E?v:v-h/2,width:A?u:u*2,height:E?h:h*2}))):null,X.createElement(Tt,{className:"recharts-bar-rectangles",clipPath:k?"url(#clipPath-".concat(T,")"):null},w?this.renderBackground():null,this.renderRectangles()),this.renderErrorBar(k,T),(!g||b)&&yi.renderCallByParent(this.props,s))}}],[{key:"getDerivedStateFromProps",value:function(n,a){return n.animationId!==a.prevAnimationId?{prevAnimationId:n.animationId,curData:n.data,prevData:a.curData}:n.data!==a.curData?{curData:n.data}:null}}])})($.PureComponent);_j=ji;Ln(ji,"displayName","Bar");Ln(ji,"defaultProps",{xAxisId:0,yAxisId:0,legendType:"rect",minPointSize:0,hide:!1,data:[],layout:"vertical",activeBar:!1,isAnimationActive:!js.isSsr,animationBegin:0,animationDuration:400,animationEasing:"ease"});Ln(ji,"getComposedData",function(e){var t=e.props,r=e.item,n=e.barPosition,a=e.bandSize,s=e.xAxis,l=e.yAxis,f=e.xAxisTicks,d=e.yAxisTicks,p=e.stackedData,v=e.dataStartIndex,u=e.displayedData,h=e.offset,g=BB(n,r);if(!g)return null;var w=t.layout,x=r.type.defaultProps,b=x!==void 0?dt(dt({},x),r.props):r.props,O=b.dataKey,A=b.children,E=b.minPointSize,k=w==="horizontal"?l:s,T=p?k.scale.domain():null,P=VB({numericAxis:k}),N=Ir(A,du),M=u.map(function(R,Q){var F,B,V,U,Y,J;p?F=qB(p[v+Q],T):(F=Wr(R,O),Array.isArray(F)||(F=[P,F]));var ee=mF(E,_j.defaultProps.minPointSize)(F[1],Q);if(w==="horizontal"){var W,q=[l.scale(F[0]),l.scale(F[1])],G=q[0],I=q[1];B=JO({axis:s,ticks:f,bandSize:a,offset:g.offset,entry:R,index:Q}),V=(W=I??G)!==null&&W!==void 0?W:void 0,U=g.size;var z=G-I;if(Y=Number.isNaN(z)?0:z,J={x:B,y:l.y,width:U,height:l.height},Math.abs(ee)>0&&Math.abs(Y)<Math.abs(ee)){var se=Cr(Y||ee)*(Math.abs(ee)-Math.abs(Y));V-=se,Y+=se}}else{var ue=[s.scale(F[0]),s.scale(F[1])],he=ue[0],Se=ue[1];if(B=he,V=JO({axis:l,ticks:d,bandSize:a,offset:g.offset,entry:R,index:Q}),U=Se-he,Y=g.size,J={x:s.x,y:V,width:s.width,height:Y},Math.abs(ee)>0&&Math.abs(U)<Math.abs(ee)){var je=Cr(U||ee)*(Math.abs(ee)-Math.abs(U));U+=je}}return dt(dt(dt({},R),{},{x:B,y:V,width:U,height:Y,value:p?F:F[1],payload:R,background:J},N&&N[Q]&&N[Q].props),{},{tooltipPayload:[oj(r,R)],tooltipPosition:{x:B+U/2,y:V+Y/2}})});return dt({data:M,layout:w},h)});function ws(e){"@babel/helpers - typeof";return ws=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ws(e)}function TF(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function mT(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,Aj(n.key),n)}}function PF(e,t,r){return t&&mT(e.prototype,t),r&&mT(e,r),Object.defineProperty(e,"prototype",{writable:!1}),e}function vT(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function jr(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?vT(Object(r),!0).forEach(function(n){Pc(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):vT(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function Pc(e,t,r){return t=Aj(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function Aj(e){var t=EF(e,"string");return ws(t)=="symbol"?t:t+""}function EF(e,t){if(ws(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(ws(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var jF=function(t,r,n,a,s){var l=t.width,f=t.height,d=t.layout,p=t.children,v=Object.keys(r),u={left:n.left,leftMirror:n.left,right:l-n.right,rightMirror:l-n.right,top:n.top,topMirror:n.top,bottom:f-n.bottom,bottomMirror:f-n.bottom},h=!!ar(p,ji);return v.reduce(function(g,w){var x=r[w],b=x.orientation,O=x.domain,A=x.padding,E=A===void 0?{}:A,k=x.mirror,T=x.reversed,P="".concat(b).concat(k?"Mirror":""),N,M,R,Q,F;if(x.type==="number"&&(x.padding==="gap"||x.padding==="no-gap")){var B=O[1]-O[0],V=1/0,U=x.categoricalDomain.sort(SI);if(U.forEach(function(ue,he){he>0&&(V=Math.min((ue||0)-(U[he-1]||0),V))}),Number.isFinite(V)){var Y=V/B,J=x.layout==="vertical"?n.height:n.width;if(x.padding==="gap"&&(N=Y*J/2),x.padding==="no-gap"){var ee=xi(t.barCategoryGap,Y*J),W=Y*J/2;N=W-ee-(W-ee)/J*ee}}}a==="xAxis"?M=[n.left+(E.left||0)+(N||0),n.left+n.width-(E.right||0)-(N||0)]:a==="yAxis"?M=d==="horizontal"?[n.top+n.height-(E.bottom||0),n.top+(E.top||0)]:[n.top+(E.top||0)+(N||0),n.top+n.height-(E.bottom||0)-(N||0)]:M=x.range,T&&(M=[M[1],M[0]]);var q=DB(x,s,h),G=q.scale,I=q.realScaleType;G.domain(O).range(M),LB(G);var z=GB(G,jr(jr({},x),{},{realScaleType:I}));a==="xAxis"?(F=b==="top"&&!k||b==="bottom"&&k,R=n.left,Q=u[P]-F*x.height):a==="yAxis"&&(F=b==="left"&&!k||b==="right"&&k,R=u[P]-F*x.width,Q=n.top);var se=jr(jr(jr({},x),z),{},{realScaleType:I,x:R,y:Q,scale:G,width:a==="xAxis"?n.width:x.width,height:a==="yAxis"?n.height:x.height});return se.bandSize=ju(se,z),!x.hide&&a==="xAxis"?u[P]+=(F?-1:1)*se.height:x.hide||(u[P]+=(F?-1:1)*se.width),jr(jr({},g),{},Pc({},w,se))},{})},Tj=function(t,r){var n=t.x,a=t.y,s=r.x,l=r.y;return{x:Math.min(n,s),y:Math.min(a,l),width:Math.abs(s-n),height:Math.abs(l-a)}},kF=function(t){var r=t.x1,n=t.y1,a=t.x2,s=t.y2;return Tj({x:r,y:n},{x:a,y:s})},Pj=(function(){function e(t){TF(this,e),this.scale=t}return PF(e,[{key:"domain",get:function(){return this.scale.domain}},{key:"range",get:function(){return this.scale.range}},{key:"rangeMin",get:function(){return this.range()[0]}},{key:"rangeMax",get:function(){return this.range()[1]}},{key:"bandwidth",get:function(){return this.scale.bandwidth}},{key:"apply",value:function(r){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=n.bandAware,s=n.position;if(r!==void 0){if(s)switch(s){case"start":return this.scale(r);case"middle":{var l=this.bandwidth?this.bandwidth()/2:0;return this.scale(r)+l}case"end":{var f=this.bandwidth?this.bandwidth():0;return this.scale(r)+f}default:return this.scale(r)}if(a){var d=this.bandwidth?this.bandwidth()/2:0;return this.scale(r)+d}return this.scale(r)}}},{key:"isInRange",value:function(r){var n=this.range(),a=n[0],s=n[n.length-1];return a<=s?r>=a&&r<=s:r>=s&&r<=a}}],[{key:"create",value:function(r){return new e(r)}}])})();Pc(Pj,"EPS",1e-4);var Qy=function(t){var r=Object.keys(t).reduce(function(n,a){return jr(jr({},n),{},Pc({},a,Pj.create(t[a])))},{});return jr(jr({},r),{},{apply:function(a){var s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},l=s.bandAware,f=s.position;return rF(a,function(d,p){return r[p].apply(d,{bandAware:l,position:f})})},isInRange:function(a){return sF(a,function(s,l){return r[l].isInRange(s)})}})};function NF(e){return(e%180+180)%180}var CF=function(t){var r=t.width,n=t.height,a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,s=NF(a),l=s*Math.PI/180,f=Math.atan(n/r),d=l>f&&l<Math.PI-f?n/Math.sin(l):r/Math.cos(l);return Math.abs(d)},Ov,gT;function IF(){if(gT)return Ov;gT=1;var e=Fn(),t=Es(),r=fc();function n(a){return function(s,l,f){var d=Object(s);if(!t(s)){var p=e(l,3);s=r(s),l=function(u){return p(d[u],u,d)}}var v=a(s,l,f);return v>-1?d[p?s[v]:v]:void 0}}return Ov=n,Ov}var Av,yT;function MF(){if(yT)return Av;yT=1;var e=yj();function t(r){var n=e(r),a=n%1;return n===n?a?n-a:n:0}return Av=t,Av}var Tv,bT;function RF(){if(bT)return Tv;bT=1;var e=UP(),t=Fn(),r=MF(),n=Math.max;function a(s,l,f){var d=s==null?0:s.length;if(!d)return-1;var p=f==null?0:r(f);return p<0&&(p=n(d+p,0)),e(s,t(l,3),p)}return Tv=a,Tv}var Pv,xT;function $F(){if(xT)return Pv;xT=1;var e=IF(),t=RF(),r=e(t);return Pv=r,Pv}$F();var DF=aP();const LF=He(DF);var BF=LF(function(e){return{x:e.left,y:e.top,width:e.width,height:e.height}},function(e){return["l",e.left,"t",e.top,"w",e.width,"h",e.height].join("")}),Ej=$.createContext(void 0),jj=$.createContext(void 0),kj=$.createContext(void 0),qF=$.createContext({}),Nj=$.createContext(void 0),Cj=$.createContext(0),Ij=$.createContext(0),wT=function(t){var r=t.state,n=r.xAxisMap,a=r.yAxisMap,s=r.offset,l=t.clipPathId,f=t.children,d=t.width,p=t.height,v=BF(s);return X.createElement(Ej.Provider,{value:n},X.createElement(jj.Provider,{value:a},X.createElement(qF.Provider,{value:s},X.createElement(kj.Provider,{value:v},X.createElement(Nj.Provider,{value:l},X.createElement(Cj.Provider,{value:p},X.createElement(Ij.Provider,{value:d},f)))))))},zF=function(){return $.useContext(Nj)},Mj=function(t){var r=$.useContext(Ej);r==null&&_i();var n=r[t];return n==null&&_i(),n},Rj=function(t){var r=$.useContext(jj);r==null&&_i();var n=r[t];return n==null&&_i(),n},FF=function(){var t=$.useContext(kj);return t},$j=function(){return $.useContext(Ij)},Dj=function(){return $.useContext(Cj)};function Aa(e){"@babel/helpers - typeof";return Aa=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Aa(e)}function UF(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function WF(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,Bj(n.key),n)}}function HF(e,t,r){return t&&WF(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function GF(e,t,r){return t=Wu(t),VF(e,Lj()?Reflect.construct(t,r||[],Wu(e).constructor):t.apply(e,r))}function VF(e,t){if(t&&(Aa(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return YF(e)}function YF(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Lj(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Lj=function(){return!!e})()}function Wu(e){return Wu=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},Wu(e)}function KF(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Mg(e,t)}function Mg(e,t){return Mg=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Mg(e,t)}function _T(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function ST(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?_T(Object(r),!0).forEach(function(n){Zy(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):_T(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function Zy(e,t,r){return t=Bj(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function Bj(e){var t=XF(e,"string");return Aa(t)=="symbol"?t:t+""}function XF(e,t){if(Aa(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(Aa(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}function QF(e,t){return t6(e)||e6(e,t)||JF(e,t)||ZF()}function ZF(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function JF(e,t){if(e){if(typeof e=="string")return OT(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return OT(e,t)}}function OT(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function e6(e,t){var r=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(r!=null){var n,a,s,l,f=[],d=!0,p=!1;try{if(s=(r=r.call(e)).next,t!==0)for(;!(d=(n=s.call(r)).done)&&(f.push(n.value),f.length!==t);d=!0);}catch(v){p=!0,a=v}finally{try{if(!d&&r.return!=null&&(l=r.return(),Object(l)!==l))return}finally{if(p)throw a}}return f}}function t6(e){if(Array.isArray(e))return e}function Rg(){return Rg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Rg.apply(this,arguments)}var r6=function(t,r){var n;return X.isValidElement(t)?n=X.cloneElement(t,r):Ne(t)?n=t(r):n=X.createElement("line",Rg({},r,{className:"recharts-reference-line-line"})),n},n6=function(t,r,n,a,s,l,f,d,p){var v=s.x,u=s.y,h=s.width,g=s.height;if(n){var w=p.y,x=t.y.apply(w,{position:l});if(Fr(p,"discard")&&!t.y.isInRange(x))return null;var b=[{x:v+h,y:x},{x:v,y:x}];return d==="left"?b.reverse():b}if(r){var O=p.x,A=t.x.apply(O,{position:l});if(Fr(p,"discard")&&!t.x.isInRange(A))return null;var E=[{x:A,y:u+g},{x:A,y:u}];return f==="top"?E.reverse():E}if(a){var k=p.segment,T=k.map(function(P){return t.apply(P,{position:l})});return Fr(p,"discard")&&Z8(T,function(P){return!t.isInRange(P)})?null:T}return null};function i6(e){var t=e.x,r=e.y,n=e.segment,a=e.xAxisId,s=e.yAxisId,l=e.shape,f=e.className,d=e.alwaysShow,p=zF(),v=Mj(a),u=Rj(s),h=FF();if(!p||!h)return null;mi(d===void 0,'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');var g=Qy({x:v.scale,y:u.scale}),w=yt(t),x=yt(r),b=n&&n.length===2,O=n6(g,w,x,b,h,e.position,v.orientation,u.orientation,e);if(!O)return null;var A=QF(O,2),E=A[0],k=E.x,T=E.y,P=A[1],N=P.x,M=P.y,R=Fr(e,"hidden")?"url(#".concat(p,")"):void 0,Q=ST(ST({clipPath:R},Be(e,!0)),{},{x1:k,y1:T,x2:N,y2:M});return X.createElement(Tt,{className:Re("recharts-reference-line",f)},r6(l,Q),Lt.renderCallByParent(e,kF({x1:k,y1:T,x2:N,y2:M})))}var Jy=(function(e){function t(){return UF(this,t),GF(this,t,arguments)}return KF(t,e),HF(t,[{key:"render",value:function(){return X.createElement(i6,this.props)}}])})(X.Component);Zy(Jy,"displayName","ReferenceLine");Zy(Jy,"defaultProps",{isFront:!1,ifOverflow:"discard",xAxisId:0,yAxisId:0,fill:"none",stroke:"#ccc",fillOpacity:1,strokeWidth:1,position:"middle"});function $g(){return $g=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},$g.apply(this,arguments)}function Ta(e){"@babel/helpers - typeof";return Ta=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Ta(e)}function AT(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function TT(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?AT(Object(r),!0).forEach(function(n){Ec(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):AT(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function a6(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function o6(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,zj(n.key),n)}}function s6(e,t,r){return t&&o6(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function l6(e,t,r){return t=Hu(t),u6(e,qj()?Reflect.construct(t,r||[],Hu(e).constructor):t.apply(e,r))}function u6(e,t){if(t&&(Ta(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return c6(e)}function c6(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function qj(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(qj=function(){return!!e})()}function Hu(e){return Hu=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},Hu(e)}function f6(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Dg(e,t)}function Dg(e,t){return Dg=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Dg(e,t)}function Ec(e,t,r){return t=zj(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function zj(e){var t=d6(e,"string");return Ta(t)=="symbol"?t:t+""}function d6(e,t){if(Ta(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(Ta(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}var p6=function(t){var r=t.x,n=t.y,a=t.xAxis,s=t.yAxis,l=Qy({x:a.scale,y:s.scale}),f=l.apply({x:r,y:n},{bandAware:!0});return Fr(t,"discard")&&!l.isInRange(f)?null:f},jc=(function(e){function t(){return a6(this,t),l6(this,t,arguments)}return f6(t,e),s6(t,[{key:"render",value:function(){var n=this.props,a=n.x,s=n.y,l=n.r,f=n.alwaysShow,d=n.clipPathId,p=yt(a),v=yt(s);if(mi(f===void 0,'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'),!p||!v)return null;var u=p6(this.props);if(!u)return null;var h=u.x,g=u.y,w=this.props,x=w.shape,b=w.className,O=Fr(this.props,"hidden")?"url(#".concat(d,")"):void 0,A=TT(TT({clipPath:O},Be(this.props,!0)),{},{cx:h,cy:g});return X.createElement(Tt,{className:Re("recharts-reference-dot",b)},t.renderDot(x,A),Lt.renderCallByParent(this.props,{x:h-l,y:g-l,width:2*l,height:2*l}))}}])})(X.Component);Ec(jc,"displayName","ReferenceDot");Ec(jc,"defaultProps",{isFront:!1,ifOverflow:"discard",xAxisId:0,yAxisId:0,r:10,fill:"#fff",stroke:"#ccc",fillOpacity:1,strokeWidth:1});Ec(jc,"renderDot",function(e,t){var r;return X.isValidElement(e)?r=X.cloneElement(e,t):Ne(e)?r=e(t):r=X.createElement(gj,$g({},t,{cx:t.cx,cy:t.cy,className:"recharts-reference-dot-dot"})),r});function Lg(){return Lg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Lg.apply(this,arguments)}function Pa(e){"@babel/helpers - typeof";return Pa=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Pa(e)}function PT(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function ET(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?PT(Object(r),!0).forEach(function(n){kc(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):PT(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function h6(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function m6(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,Uj(n.key),n)}}function v6(e,t,r){return t&&m6(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function g6(e,t,r){return t=Gu(t),y6(e,Fj()?Reflect.construct(t,r||[],Gu(e).constructor):t.apply(e,r))}function y6(e,t){if(t&&(Pa(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return b6(e)}function b6(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Fj(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Fj=function(){return!!e})()}function Gu(e){return Gu=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},Gu(e)}function x6(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Bg(e,t)}function Bg(e,t){return Bg=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Bg(e,t)}function kc(e,t,r){return t=Uj(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function Uj(e){var t=w6(e,"string");return Pa(t)=="symbol"?t:t+""}function w6(e,t){if(Pa(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(Pa(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}var _6=function(t,r,n,a,s){var l=s.x1,f=s.x2,d=s.y1,p=s.y2,v=s.xAxis,u=s.yAxis;if(!v||!u)return null;var h=Qy({x:v.scale,y:u.scale}),g={x:t?h.x.apply(l,{position:"start"}):h.x.rangeMin,y:n?h.y.apply(d,{position:"start"}):h.y.rangeMin},w={x:r?h.x.apply(f,{position:"end"}):h.x.rangeMax,y:a?h.y.apply(p,{position:"end"}):h.y.rangeMax};return Fr(s,"discard")&&(!h.isInRange(g)||!h.isInRange(w))?null:Tj(g,w)},Nc=(function(e){function t(){return h6(this,t),g6(this,t,arguments)}return x6(t,e),v6(t,[{key:"render",value:function(){var n=this.props,a=n.x1,s=n.x2,l=n.y1,f=n.y2,d=n.className,p=n.alwaysShow,v=n.clipPathId;mi(p===void 0,'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');var u=yt(a),h=yt(s),g=yt(l),w=yt(f),x=this.props.shape;if(!u&&!h&&!g&&!w&&!x)return null;var b=_6(u,h,g,w,this.props);if(!b&&!x)return null;var O=Fr(this.props,"hidden")?"url(#".concat(v,")"):void 0;return X.createElement(Tt,{className:Re("recharts-reference-area",d)},t.renderRect(x,ET(ET({clipPath:O},Be(this.props,!0)),b)),Lt.renderCallByParent(this.props,b))}}])})(X.Component);kc(Nc,"displayName","ReferenceArea");kc(Nc,"defaultProps",{isFront:!1,ifOverflow:"discard",xAxisId:0,yAxisId:0,r:10,fill:"#ccc",fillOpacity:.5,stroke:"none",strokeWidth:1});kc(Nc,"renderRect",function(e,t){var r;return X.isValidElement(e)?r=X.cloneElement(e,t):Ne(e)?r=e(t):r=X.createElement(Xy,Lg({},t,{className:"recharts-reference-area-rect"})),r});function Wj(e,t,r){if(t<1)return[];if(t===1&&r===void 0)return e;for(var n=[],a=0;a<e.length;a+=t)n.push(e[a]);return n}function S6(e,t,r){var n={width:e.width+t.width,height:e.height+t.height};return CF(n,r)}function O6(e,t,r){var n=r==="width",a=e.x,s=e.y,l=e.width,f=e.height;return t===1?{start:n?a:s,end:n?a+l:s+f}:{start:n?a+l:s+f,end:n?a:s}}function Vu(e,t,r,n,a){if(e*t<e*n||e*t>e*a)return!1;var s=r();return e*(t-e*s/2-n)>=0&&e*(t+e*s/2-a)<=0}function A6(e,t){return Wj(e,t+1)}function T6(e,t,r,n,a){for(var s=(n||[]).slice(),l=t.start,f=t.end,d=0,p=1,v=l,u=function(){var w=n==null?void 0:n[d];if(w===void 0)return{v:Wj(n,p)};var x=d,b,O=function(){return b===void 0&&(b=r(w,x)),b},A=w.coordinate,E=d===0||Vu(e,A,O,v,f);E||(d=0,v=l,p+=1),E&&(v=A+e*(O()/2+a),d+=p)},h;p<=s.length;)if(h=u(),h)return h.v;return[]}function _s(e){"@babel/helpers - typeof";return _s=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},_s(e)}function jT(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function Dt(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?jT(Object(r),!0).forEach(function(n){P6(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):jT(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function P6(e,t,r){return t=E6(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function E6(e){var t=j6(e,"string");return _s(t)=="symbol"?t:t+""}function j6(e,t){if(_s(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(_s(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function k6(e,t,r,n,a){for(var s=(n||[]).slice(),l=s.length,f=t.start,d=t.end,p=function(h){var g=s[h],w,x=function(){return w===void 0&&(w=r(g,h)),w};if(h===l-1){var b=e*(g.coordinate+e*x()/2-d);s[h]=g=Dt(Dt({},g),{},{tickCoord:b>0?g.coordinate-b*e:g.coordinate})}else s[h]=g=Dt(Dt({},g),{},{tickCoord:g.coordinate});var O=Vu(e,g.tickCoord,x,f,d);O&&(d=g.tickCoord-e*(x()/2+a),s[h]=Dt(Dt({},g),{},{isShow:!0}))},v=l-1;v>=0;v--)p(v);return s}function N6(e,t,r,n,a,s){var l=(n||[]).slice(),f=l.length,d=t.start,p=t.end;if(s){var v=n[f-1],u=r(v,f-1),h=e*(v.coordinate+e*u/2-p);l[f-1]=v=Dt(Dt({},v),{},{tickCoord:h>0?v.coordinate-h*e:v.coordinate});var g=Vu(e,v.tickCoord,function(){return u},d,p);g&&(p=v.tickCoord-e*(u/2+a),l[f-1]=Dt(Dt({},v),{},{isShow:!0}))}for(var w=s?f-1:f,x=function(A){var E=l[A],k,T=function(){return k===void 0&&(k=r(E,A)),k};if(A===0){var P=e*(E.coordinate-e*T()/2-d);l[A]=E=Dt(Dt({},E),{},{tickCoord:P<0?E.coordinate-P*e:E.coordinate})}else l[A]=E=Dt(Dt({},E),{},{tickCoord:E.coordinate});var N=Vu(e,E.tickCoord,T,d,p);N&&(d=E.tickCoord+e*(T()/2+a),l[A]=Dt(Dt({},E),{},{isShow:!0}))},b=0;b<w;b++)x(b);return l}function C6(e,t,r){var n=e.tick,a=e.ticks,s=e.viewBox,l=e.minTickGap,f=e.orientation,d=e.interval,p=e.tickFormatter,v=e.unit,u=e.angle;if(!a||!a.length||!n)return[];if(ce(d)||js.isSsr)return A6(a,typeof d=="number"&&ce(d)?d:0);var h=[],g=f==="top"||f==="bottom"?"width":"height",w=v&&g==="width"?Lo(v,{fontSize:t,letterSpacing:r}):{width:0,height:0},x=function(E,k){var T=Ne(p)?p(E.value,k):E.value;return g==="width"?S6(Lo(T,{fontSize:t,letterSpacing:r}),w,u):Lo(T,{fontSize:t,letterSpacing:r})[g]},b=a.length>=2?Cr(a[1].coordinate-a[0].coordinate):1,O=O6(s,b,g);return d==="equidistantPreserveStart"?T6(b,O,x,a,l):(d==="preserveStart"||d==="preserveStartEnd"?h=N6(b,O,x,a,l,d==="preserveStartEnd"):h=k6(b,O,x,a,l),h.filter(function(A){return A.isShow}))}var I6=["viewBox"],M6=["viewBox"],R6=["ticks"];function Ea(e){"@babel/helpers - typeof";return Ea=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Ea(e)}function oa(){return oa=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},oa.apply(this,arguments)}function kT(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function vt(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?kT(Object(r),!0).forEach(function(n){e0(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):kT(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function Ev(e,t){if(e==null)return{};var r=$6(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function $6(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}function D6(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function NT(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,Gj(n.key),n)}}function L6(e,t,r){return t&&NT(e.prototype,t),r&&NT(e,r),Object.defineProperty(e,"prototype",{writable:!1}),e}function B6(e,t,r){return t=Yu(t),q6(e,Hj()?Reflect.construct(t,r||[],Yu(e).constructor):t.apply(e,r))}function q6(e,t){if(t&&(Ea(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return z6(e)}function z6(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Hj(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Hj=function(){return!!e})()}function Yu(e){return Yu=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},Yu(e)}function F6(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&qg(e,t)}function qg(e,t){return qg=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},qg(e,t)}function e0(e,t,r){return t=Gj(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function Gj(e){var t=U6(e,"string");return Ea(t)=="symbol"?t:t+""}function U6(e,t){if(Ea(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(Ea(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}var Cc=(function(e){function t(r){var n;return D6(this,t),n=B6(this,t,[r]),n.state={fontSize:"",letterSpacing:""},n}return F6(t,e),L6(t,[{key:"shouldComponentUpdate",value:function(n,a){var s=n.viewBox,l=Ev(n,I6),f=this.props,d=f.viewBox,p=Ev(f,M6);return!la(s,d)||!la(l,p)||!la(a,this.state)}},{key:"componentDidMount",value:function(){var n=this.layerReference;if(n){var a=n.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];a&&this.setState({fontSize:window.getComputedStyle(a).fontSize,letterSpacing:window.getComputedStyle(a).letterSpacing})}}},{key:"getTickLineCoord",value:function(n){var a=this.props,s=a.x,l=a.y,f=a.width,d=a.height,p=a.orientation,v=a.tickSize,u=a.mirror,h=a.tickMargin,g,w,x,b,O,A,E=u?-1:1,k=n.tickSize||v,T=ce(n.tickCoord)?n.tickCoord:n.coordinate;switch(p){case"top":g=w=n.coordinate,b=l+ +!u*d,x=b-E*k,A=x-E*h,O=T;break;case"left":x=b=n.coordinate,w=s+ +!u*f,g=w-E*k,O=g-E*h,A=T;break;case"right":x=b=n.coordinate,w=s+ +u*f,g=w+E*k,O=g+E*h,A=T;break;default:g=w=n.coordinate,b=l+ +u*d,x=b+E*k,A=x+E*h,O=T;break}return{line:{x1:g,y1:x,x2:w,y2:b},tick:{x:O,y:A}}}},{key:"getTickTextAnchor",value:function(){var n=this.props,a=n.orientation,s=n.mirror,l;switch(a){case"left":l=s?"start":"end";break;case"right":l=s?"end":"start";break;default:l="middle";break}return l}},{key:"getTickVerticalAnchor",value:function(){var n=this.props,a=n.orientation,s=n.mirror,l="end";switch(a){case"left":case"right":l="middle";break;case"top":l=s?"start":"end";break;default:l=s?"end":"start";break}return l}},{key:"renderAxisLine",value:function(){var n=this.props,a=n.x,s=n.y,l=n.width,f=n.height,d=n.orientation,p=n.mirror,v=n.axisLine,u=vt(vt(vt({},Be(this.props,!1)),Be(v,!1)),{},{fill:"none"});if(d==="top"||d==="bottom"){var h=+(d==="top"&&!p||d==="bottom"&&p);u=vt(vt({},u),{},{x1:a,y1:s+h*f,x2:a+l,y2:s+h*f})}else{var g=+(d==="left"&&!p||d==="right"&&p);u=vt(vt({},u),{},{x1:a+g*l,y1:s,x2:a+g*l,y2:s+f})}return X.createElement("line",oa({},u,{className:Re("recharts-cartesian-axis-line",yr(v,"className"))}))}},{key:"renderTicks",value:function(n,a,s){var l=this,f=this.props,d=f.tickLine,p=f.stroke,v=f.tick,u=f.tickFormatter,h=f.unit,g=C6(vt(vt({},this.props),{},{ticks:n}),a,s),w=this.getTickTextAnchor(),x=this.getTickVerticalAnchor(),b=Be(this.props,!1),O=Be(v,!1),A=vt(vt({},b),{},{fill:"none"},Be(d,!1)),E=g.map(function(k,T){var P=l.getTickLineCoord(k),N=P.line,M=P.tick,R=vt(vt(vt(vt({textAnchor:w,verticalAnchor:x},b),{},{stroke:"none",fill:p},O),M),{},{index:T,payload:k,visibleTicksCount:g.length,tickFormatter:u});return X.createElement(Tt,oa({className:"recharts-cartesian-axis-tick",key:"tick-".concat(k.value,"-").concat(k.coordinate,"-").concat(k.tickCoord)},ru(l.props,k,T)),d&&X.createElement("line",oa({},A,N,{className:Re("recharts-cartesian-axis-tick-line",yr(d,"className"))})),v&&t.renderTickItem(v,R,"".concat(Ne(u)?u(k.value,T):k.value).concat(h||"")))});return X.createElement("g",{className:"recharts-cartesian-axis-ticks"},E)}},{key:"render",value:function(){var n=this,a=this.props,s=a.axisLine,l=a.width,f=a.height,d=a.ticksGenerator,p=a.className,v=a.hide;if(v)return null;var u=this.props,h=u.ticks,g=Ev(u,R6),w=h;return Ne(d)&&(w=h&&h.length>0?d(this.props):d(g)),l<=0||f<=0||!w||!w.length?null:X.createElement(Tt,{className:Re("recharts-cartesian-axis",p),ref:function(b){n.layerReference=b}},s&&this.renderAxisLine(),this.renderTicks(w,this.state.fontSize,this.state.letterSpacing),Lt.renderCallByParent(this.props))}}],[{key:"renderTickItem",value:function(n,a,s){var l,f=Re(a.className,"recharts-cartesian-axis-tick-value");return X.isValidElement(n)?l=X.cloneElement(n,vt(vt({},a),{},{className:f})):Ne(n)?l=n(vt(vt({},a),{},{className:f})):l=X.createElement(hu,oa({},a,{className:"recharts-cartesian-axis-tick-value"}),s),l}}])})($.Component);e0(Cc,"displayName","CartesianAxis");e0(Cc,"defaultProps",{x:0,y:0,width:0,height:0,viewBox:{x:0,y:0,width:0,height:0},orientation:"bottom",ticks:[],stroke:"#666",tickLine:!0,axisLine:!0,tick:!0,mirror:!1,minTickGap:5,tickSize:6,tickMargin:2,interval:"preserveEnd"});function ja(e){"@babel/helpers - typeof";return ja=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ja(e)}function W6(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function H6(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,Kj(n.key),n)}}function G6(e,t,r){return t&&H6(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function V6(e,t,r){return t=Ku(t),Y6(e,Vj()?Reflect.construct(t,r||[],Ku(e).constructor):t.apply(e,r))}function Y6(e,t){if(t&&(ja(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return K6(e)}function K6(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Vj(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Vj=function(){return!!e})()}function Ku(e){return Ku=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},Ku(e)}function X6(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&zg(e,t)}function zg(e,t){return zg=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},zg(e,t)}function Yj(e,t,r){return t=Kj(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function Kj(e){var t=Q6(e,"string");return ja(t)=="symbol"?t:t+""}function Q6(e,t){if(ja(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(ja(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}function Fg(){return Fg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Fg.apply(this,arguments)}function Z6(e){var t=e.xAxisId,r=$j(),n=Dj(),a=Mj(t);return a==null?null:$.createElement(Cc,Fg({},a,{className:Re("recharts-".concat(a.axisType," ").concat(a.axisType),a.className),viewBox:{x:0,y:0,width:r,height:n},ticksGenerator:function(l){return pi(l,!0)}}))}var Ic=(function(e){function t(){return W6(this,t),V6(this,t,arguments)}return X6(t,e),G6(t,[{key:"render",value:function(){return $.createElement(Z6,this.props)}}])})($.Component);Yj(Ic,"displayName","XAxis");Yj(Ic,"defaultProps",{allowDecimals:!0,hide:!1,orientation:"bottom",width:0,height:30,mirror:!1,xAxisId:0,tickCount:5,type:"category",padding:{left:0,right:0},allowDataOverflow:!1,scale:"auto",reversed:!1,allowDuplicatedCategory:!0});function ka(e){"@babel/helpers - typeof";return ka=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ka(e)}function J6(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function eU(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,Zj(n.key),n)}}function tU(e,t,r){return t&&eU(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function rU(e,t,r){return t=Xu(t),nU(e,Xj()?Reflect.construct(t,r||[],Xu(e).constructor):t.apply(e,r))}function nU(e,t){if(t&&(ka(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return iU(e)}function iU(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Xj(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Xj=function(){return!!e})()}function Xu(e){return Xu=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},Xu(e)}function aU(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Ug(e,t)}function Ug(e,t){return Ug=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Ug(e,t)}function Qj(e,t,r){return t=Zj(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function Zj(e){var t=oU(e,"string");return ka(t)=="symbol"?t:t+""}function oU(e,t){if(ka(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(ka(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}function Wg(){return Wg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Wg.apply(this,arguments)}var sU=function(t){var r=t.yAxisId,n=$j(),a=Dj(),s=Rj(r);return s==null?null:$.createElement(Cc,Wg({},s,{className:Re("recharts-".concat(s.axisType," ").concat(s.axisType),s.className),viewBox:{x:0,y:0,width:n,height:a},ticksGenerator:function(f){return pi(f,!0)}}))},Mc=(function(e){function t(){return J6(this,t),rU(this,t,arguments)}return aU(t,e),tU(t,[{key:"render",value:function(){return $.createElement(sU,this.props)}}])})($.Component);Qj(Mc,"displayName","YAxis");Qj(Mc,"defaultProps",{allowDuplicatedCategory:!0,allowDecimals:!0,hide:!1,orientation:"left",width:60,height:0,mirror:!1,yAxisId:0,tickCount:5,type:"number",padding:{top:0,bottom:0},allowDataOverflow:!1,scale:"auto",reversed:!1});function CT(e){return fU(e)||cU(e)||uU(e)||lU()}function lU(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function uU(e,t){if(e){if(typeof e=="string")return Hg(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return Hg(e,t)}}function cU(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function fU(e){if(Array.isArray(e))return Hg(e)}function Hg(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}var Gg=function(t,r,n,a,s){var l=Ir(t,Jy),f=Ir(t,jc),d=[].concat(CT(l),CT(f)),p=Ir(t,Nc),v="".concat(a,"Id"),u=a[0],h=r;if(d.length&&(h=d.reduce(function(x,b){if(b.props[v]===n&&Fr(b.props,"extendDomain")&&ce(b.props[u])){var O=b.props[u];return[Math.min(x[0],O),Math.max(x[1],O)]}return x},h)),p.length){var g="".concat(u,"1"),w="".concat(u,"2");h=p.reduce(function(x,b){if(b.props[v]===n&&Fr(b.props,"extendDomain")&&ce(b.props[g])&&ce(b.props[w])){var O=b.props[g],A=b.props[w];return[Math.min(x[0],O,A),Math.max(x[1],O,A)]}return x},h)}return s&&s.length&&(h=s.reduce(function(x,b){return ce(b)?[Math.min(x[0],b),Math.max(x[1],b)]:x},h)),h},jv={exports:{}},IT;function dU(){return IT||(IT=1,(function(e){var t=Object.prototype.hasOwnProperty,r="~";function n(){}Object.create&&(n.prototype=Object.create(null),new n().__proto__||(r=!1));function a(d,p,v){this.fn=d,this.context=p,this.once=v||!1}function s(d,p,v,u,h){if(typeof v!="function")throw new TypeError("The listener must be a function");var g=new a(v,u||d,h),w=r?r+p:p;return d._events[w]?d._events[w].fn?d._events[w]=[d._events[w],g]:d._events[w].push(g):(d._events[w]=g,d._eventsCount++),d}function l(d,p){--d._eventsCount===0?d._events=new n:delete d._events[p]}function f(){this._events=new n,this._eventsCount=0}f.prototype.eventNames=function(){var p=[],v,u;if(this._eventsCount===0)return p;for(u in v=this._events)t.call(v,u)&&p.push(r?u.slice(1):u);return Object.getOwnPropertySymbols?p.concat(Object.getOwnPropertySymbols(v)):p},f.prototype.listeners=function(p){var v=r?r+p:p,u=this._events[v];if(!u)return[];if(u.fn)return[u.fn];for(var h=0,g=u.length,w=new Array(g);h<g;h++)w[h]=u[h].fn;return w},f.prototype.listenerCount=function(p){var v=r?r+p:p,u=this._events[v];return u?u.fn?1:u.length:0},f.prototype.emit=function(p,v,u,h,g,w){var x=r?r+p:p;if(!this._events[x])return!1;var b=this._events[x],O=arguments.length,A,E;if(b.fn){switch(b.once&&this.removeListener(p,b.fn,void 0,!0),O){case 1:return b.fn.call(b.context),!0;case 2:return b.fn.call(b.context,v),!0;case 3:return b.fn.call(b.context,v,u),!0;case 4:return b.fn.call(b.context,v,u,h),!0;case 5:return b.fn.call(b.context,v,u,h,g),!0;case 6:return b.fn.call(b.context,v,u,h,g,w),!0}for(E=1,A=new Array(O-1);E<O;E++)A[E-1]=arguments[E];b.fn.apply(b.context,A)}else{var k=b.length,T;for(E=0;E<k;E++)switch(b[E].once&&this.removeListener(p,b[E].fn,void 0,!0),O){case 1:b[E].fn.call(b[E].context);break;case 2:b[E].fn.call(b[E].context,v);break;case 3:b[E].fn.call(b[E].context,v,u);break;case 4:b[E].fn.call(b[E].context,v,u,h);break;default:if(!A)for(T=1,A=new Array(O-1);T<O;T++)A[T-1]=arguments[T];b[E].fn.apply(b[E].context,A)}}return!0},f.prototype.on=function(p,v,u){return s(this,p,v,u,!1)},f.prototype.once=function(p,v,u){return s(this,p,v,u,!0)},f.prototype.removeListener=function(p,v,u,h){var g=r?r+p:p;if(!this._events[g])return this;if(!v)return l(this,g),this;var w=this._events[g];if(w.fn)w.fn===v&&(!h||w.once)&&(!u||w.context===u)&&l(this,g);else{for(var x=0,b=[],O=w.length;x<O;x++)(w[x].fn!==v||h&&!w[x].once||u&&w[x].context!==u)&&b.push(w[x]);b.length?this._events[g]=b.length===1?b[0]:b:l(this,g)}return this},f.prototype.removeAllListeners=function(p){var v;return p?(v=r?r+p:p,this._events[v]&&l(this,v)):(this._events=new n,this._eventsCount=0),this},f.prototype.off=f.prototype.removeListener,f.prototype.addListener=f.prototype.on,f.prefixed=r,f.EventEmitter=f,e.exports=f})(jv)),jv.exports}var pU=dU();const hU=He(pU);var kv=new hU,Nv="recharts.syncMouseEvents";function Ss(e){"@babel/helpers - typeof";return Ss=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Ss(e)}function mU(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function vU(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,Jj(n.key),n)}}function gU(e,t,r){return t&&vU(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function Cv(e,t,r){return t=Jj(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function Jj(e){var t=yU(e,"string");return Ss(t)=="symbol"?t:t+""}function yU(e,t){if(Ss(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(Ss(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}var bU=(function(){function e(){mU(this,e),Cv(this,"activeIndex",0),Cv(this,"coordinateList",[]),Cv(this,"layout","horizontal")}return gU(e,[{key:"setDetails",value:function(r){var n,a=r.coordinateList,s=a===void 0?null:a,l=r.container,f=l===void 0?null:l,d=r.layout,p=d===void 0?null:d,v=r.offset,u=v===void 0?null:v,h=r.mouseHandlerCallback,g=h===void 0?null:h;this.coordinateList=(n=s??this.coordinateList)!==null&&n!==void 0?n:[],this.container=f??this.container,this.layout=p??this.layout,this.offset=u??this.offset,this.mouseHandlerCallback=g??this.mouseHandlerCallback,this.activeIndex=Math.min(Math.max(this.activeIndex,0),this.coordinateList.length-1)}},{key:"focus",value:function(){this.spoofMouse()}},{key:"keyboardEvent",value:function(r){if(this.coordinateList.length!==0)switch(r.key){case"ArrowRight":{if(this.layout!=="horizontal")return;this.activeIndex=Math.min(this.activeIndex+1,this.coordinateList.length-1),this.spoofMouse();break}case"ArrowLeft":{if(this.layout!=="horizontal")return;this.activeIndex=Math.max(this.activeIndex-1,0),this.spoofMouse();break}}}},{key:"setIndex",value:function(r){this.activeIndex=r}},{key:"spoofMouse",value:function(){var r,n;if(this.layout==="horizontal"&&this.coordinateList.length!==0){var a=this.container.getBoundingClientRect(),s=a.x,l=a.y,f=a.height,d=this.coordinateList[this.activeIndex].coordinate,p=((r=window)===null||r===void 0?void 0:r.scrollX)||0,v=((n=window)===null||n===void 0?void 0:n.scrollY)||0,u=s+d+p,h=l+this.offset.top+f/2+v;this.mouseHandlerCallback({pageX:u,pageY:h})}}}])})();function xU(e,t,r){if(r==="number"&&t===!0&&Array.isArray(e)){var n=e==null?void 0:e[0],a=e==null?void 0:e[1];if(n&&a&&ce(n)&&ce(a))return!0}return!1}function wU(e,t,r,n){var a=n/2;return{stroke:"none",fill:"#ccc",x:e==="horizontal"?t.x-a:r.left+.5,y:e==="horizontal"?r.top+.5:t.y-a,width:e==="horizontal"?n:r.width-1,height:e==="horizontal"?r.height-1:n}}function ek(e){var t=e.cx,r=e.cy,n=e.radius,a=e.startAngle,s=e.endAngle,l=Ct(t,r,n,a),f=Ct(t,r,n,s);return{points:[l,f],cx:t,cy:r,radius:n,startAngle:a,endAngle:s}}function _U(e,t,r){var n,a,s,l;if(e==="horizontal")n=t.x,s=n,a=r.top,l=r.top+r.height;else if(e==="vertical")a=t.y,l=a,n=r.left,s=r.left+r.width;else if(t.cx!=null&&t.cy!=null)if(e==="centric"){var f=t.cx,d=t.cy,p=t.innerRadius,v=t.outerRadius,u=t.angle,h=Ct(f,d,p,u),g=Ct(f,d,v,u);n=h.x,a=h.y,s=g.x,l=g.y}else return ek(t);return[{x:n,y:a},{x:s,y:l}]}function Os(e){"@babel/helpers - typeof";return Os=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Os(e)}function MT(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function Jl(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?MT(Object(r),!0).forEach(function(n){SU(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):MT(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function SU(e,t,r){return t=OU(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function OU(e){var t=AU(e,"string");return Os(t)=="symbol"?t:t+""}function AU(e,t){if(Os(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(Os(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function TU(e){var t,r,n=e.element,a=e.tooltipEventType,s=e.isActive,l=e.activeCoordinate,f=e.activePayload,d=e.offset,p=e.activeTooltipIndex,v=e.tooltipAxisBandSize,u=e.layout,h=e.chartName,g=(t=n.props.cursor)!==null&&t!==void 0?t:(r=n.type.defaultProps)===null||r===void 0?void 0:r.cursor;if(!n||!g||!s||!l||h!=="ScatterChart"&&a!=="axis")return null;var w,x=vA;if(h==="ScatterChart")w=l,x=Zz;else if(h==="BarChart")w=wU(u,l,d,v),x=Xy;else if(u==="radial"){var b=ek(l),O=b.cx,A=b.cy,E=b.radius,k=b.startAngle,T=b.endAngle;w={cx:O,cy:A,startAngle:k,endAngle:T,innerRadius:E,outerRadius:E},x=uj}else w={points:_U(u,l,d)},x=vA;var P=Jl(Jl(Jl(Jl({stroke:"#ccc",pointerEvents:"none"},d),w),Be(g,!1)),{},{payload:f,payloadIndex:p,className:Re("recharts-tooltip-cursor",g.className)});return $.isValidElement(g)?$.cloneElement(g,P):$.createElement(x,P)}var PU=["item"],EU=["children","className","width","height","style","compact","title","desc"];function Na(e){"@babel/helpers - typeof";return Na=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Na(e)}function sa(){return sa=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},sa.apply(this,arguments)}function RT(e,t){return NU(e)||kU(e,t)||rk(e,t)||jU()}function jU(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function kU(e,t){var r=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(r!=null){var n,a,s,l,f=[],d=!0,p=!1;try{if(s=(r=r.call(e)).next,t!==0)for(;!(d=(n=s.call(r)).done)&&(f.push(n.value),f.length!==t);d=!0);}catch(v){p=!0,a=v}finally{try{if(!d&&r.return!=null&&(l=r.return(),Object(l)!==l))return}finally{if(p)throw a}}return f}}function NU(e){if(Array.isArray(e))return e}function $T(e,t){if(e==null)return{};var r=CU(e,t),n,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(a=0;a<s.length;a++)n=s[a],!(t.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(e,n)&&(r[n]=e[n])}return r}function CU(e,t){if(e==null)return{};var r={};for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){if(t.indexOf(n)>=0)continue;r[n]=e[n]}return r}function IU(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function MU(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,nk(n.key),n)}}function RU(e,t,r){return t&&MU(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function $U(e,t,r){return t=Qu(t),DU(e,tk()?Reflect.construct(t,r||[],Qu(e).constructor):t.apply(e,r))}function DU(e,t){if(t&&(Na(t)==="object"||typeof t=="function"))return t;if(t!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return LU(e)}function LU(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function tk(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(tk=function(){return!!e})()}function Qu(e){return Qu=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},Qu(e)}function BU(e,t){if(typeof t!="function"&&t!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&Vg(e,t)}function Vg(e,t){return Vg=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,a){return n.__proto__=a,n},Vg(e,t)}function Ca(e){return FU(e)||zU(e)||rk(e)||qU()}function qU(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function rk(e,t){if(e){if(typeof e=="string")return Yg(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor&&(r=e.constructor.name),r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return Yg(e,t)}}function zU(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function FU(e){if(Array.isArray(e))return Yg(e)}function Yg(e,t){(t==null||t>e.length)&&(t=e.length);for(var r=0,n=new Array(t);r<t;r++)n[r]=e[r];return n}function DT(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),r.push.apply(r,n)}return r}function te(e){for(var t=1;t<arguments.length;t++){var r=arguments[t]!=null?arguments[t]:{};t%2?DT(Object(r),!0).forEach(function(n){_e(e,n,r[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):DT(Object(r)).forEach(function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))})}return e}function _e(e,t,r){return t=nk(t),t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function nk(e){var t=UU(e,"string");return Na(t)=="symbol"?t:t+""}function UU(e,t){if(Na(e)!="object"||!e)return e;var r=e[Symbol.toPrimitive];if(r!==void 0){var n=r.call(e,t);if(Na(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var WU={xAxis:["bottom","top"],yAxis:["left","right"]},HU={width:"100%",height:"100%"},ik={x:0,y:0};function eu(e){return e}var GU=function(t,r){return r==="horizontal"?t.x:r==="vertical"?t.y:r==="centric"?t.angle:t.radius},VU=function(t,r,n,a){var s=r.find(function(v){return v&&v.index===n});if(s){if(t==="horizontal")return{x:s.coordinate,y:a.y};if(t==="vertical")return{x:a.x,y:s.coordinate};if(t==="centric"){var l=s.coordinate,f=a.radius;return te(te(te({},a),Ct(a.cx,a.cy,f,l)),{},{angle:l,radius:f})}var d=s.coordinate,p=a.angle;return te(te(te({},a),Ct(a.cx,a.cy,d,p)),{},{angle:p,radius:d})}return ik},Rc=function(t,r){var n=r.graphicalItems,a=r.dataStartIndex,s=r.dataEndIndex,l=(n??[]).reduce(function(f,d){var p=d.props.data;return p&&p.length?[].concat(Ca(f),Ca(p)):f},[]);return l.length>0?l:t&&t.length&&ce(a)&&ce(s)?t.slice(a,s+1):[]};function ak(e){return e==="number"?[0,"auto"]:void 0}var Kg=function(t,r,n,a){var s=t.graphicalItems,l=t.tooltipAxis,f=Rc(r,t);return n<0||!s||!s.length||n>=f.length?null:s.reduce(function(d,p){var v,u=(v=p.props.data)!==null&&v!==void 0?v:r;u&&t.dataStartIndex+t.dataEndIndex!==0&&t.dataEndIndex-t.dataStartIndex>=n&&(u=u.slice(t.dataStartIndex,t.dataEndIndex+1));var h;if(l.dataKey&&!l.allowDuplicatedCategory){var g=u===void 0?f:u;h=Rv(g,l.dataKey,a)}else h=u&&u[n]||f[n];return h?[].concat(Ca(d),[oj(p,h)]):d},[])},LT=function(t,r,n,a){var s=a||{x:t.chartX,y:t.chartY},l=GU(s,n),f=t.orderedTooltipTicks,d=t.tooltipAxis,p=t.tooltipTicks,v=NB(l,f,p,d);if(v>=0&&p){var u=p[v]&&p[v].value,h=Kg(t,r,v,u),g=VU(n,f,v,s);return{activeTooltipIndex:v,activeLabel:u,activePayload:h,activeCoordinate:g}}return null},YU=function(t,r){var n=r.axes,a=r.graphicalItems,s=r.axisType,l=r.axisIdKey,f=r.stackGroups,d=r.dataStartIndex,p=r.dataEndIndex,v=t.layout,u=t.children,h=t.stackOffset,g=ij(v,s);return n.reduce(function(w,x){var b,O=x.type.defaultProps!==void 0?te(te({},x.type.defaultProps),x.props):x.props,A=O.type,E=O.dataKey,k=O.allowDataOverflow,T=O.allowDuplicatedCategory,P=O.scale,N=O.ticks,M=O.includeHidden,R=O[l];if(w[R])return w;var Q=Rc(t.data,{graphicalItems:a.filter(function(z){var se,ue=l in z.props?z.props[l]:(se=z.type.defaultProps)===null||se===void 0?void 0:se[l];return ue===R}),dataStartIndex:d,dataEndIndex:p}),F=Q.length,B,V,U;xU(O.domain,k,A)&&(B=mg(O.domain,null,k),g&&(A==="number"||P!=="auto")&&(U=qo(Q,E,"category")));var Y=ak(A);if(!B||B.length===0){var J,ee=(J=O.domain)!==null&&J!==void 0?J:Y;if(E){if(B=qo(Q,E,A),A==="category"&&g){var W=_I(B);T&&W?(V=B,B=Bu(0,F)):T||(B=rA(ee,B,x).reduce(function(z,se){return z.indexOf(se)>=0?z:[].concat(Ca(z),[se])},[]))}else if(A==="category")T?B=B.filter(function(z){return z!==""&&!$e(z)}):B=rA(ee,B,x).reduce(function(z,se){return z.indexOf(se)>=0||se===""||$e(se)?z:[].concat(Ca(z),[se])},[]);else if(A==="number"){var q=$B(Q,a.filter(function(z){var se,ue,he=l in z.props?z.props[l]:(se=z.type.defaultProps)===null||se===void 0?void 0:se[l],Se="hide"in z.props?z.props.hide:(ue=z.type.defaultProps)===null||ue===void 0?void 0:ue.hide;return he===R&&(M||!Se)}),E,s,v);q&&(B=q)}g&&(A==="number"||P!=="auto")&&(U=qo(Q,E,"category"))}else g?B=Bu(0,F):f&&f[R]&&f[R].hasStack&&A==="number"?B=h==="expand"?[0,1]:aj(f[R].stackGroups,d,p):B=nj(Q,a.filter(function(z){var se=l in z.props?z.props[l]:z.type.defaultProps[l],ue="hide"in z.props?z.props.hide:z.type.defaultProps.hide;return se===R&&(M||!ue)}),A,v,!0);if(A==="number")B=Gg(u,B,R,s,N),ee&&(B=mg(ee,B,k));else if(A==="category"&&ee){var G=ee,I=B.every(function(z){return G.indexOf(z)>=0});I&&(B=G)}}return te(te({},w),{},_e({},R,te(te({},O),{},{axisType:s,domain:B,categoricalDomain:U,duplicateDomain:V,originalDomain:(b=O.domain)!==null&&b!==void 0?b:Y,isCategorical:g,layout:v})))},{})},KU=function(t,r){var n=r.graphicalItems,a=r.Axis,s=r.axisType,l=r.axisIdKey,f=r.stackGroups,d=r.dataStartIndex,p=r.dataEndIndex,v=t.layout,u=t.children,h=Rc(t.data,{graphicalItems:n,dataStartIndex:d,dataEndIndex:p}),g=h.length,w=ij(v,s),x=-1;return n.reduce(function(b,O){var A=O.type.defaultProps!==void 0?te(te({},O.type.defaultProps),O.props):O.props,E=A[l],k=ak("number");if(!b[E]){x++;var T;return w?T=Bu(0,g):f&&f[E]&&f[E].hasStack?(T=aj(f[E].stackGroups,d,p),T=Gg(u,T,E,s)):(T=mg(k,nj(h,n.filter(function(P){var N,M,R=l in P.props?P.props[l]:(N=P.type.defaultProps)===null||N===void 0?void 0:N[l],Q="hide"in P.props?P.props.hide:(M=P.type.defaultProps)===null||M===void 0?void 0:M.hide;return R===E&&!Q}),"number",v),a.defaultProps.allowDataOverflow),T=Gg(u,T,E,s)),te(te({},b),{},_e({},E,te(te({axisType:s},a.defaultProps),{},{hide:!0,orientation:yr(WU,"".concat(s,".").concat(x%2),null),domain:T,originalDomain:k,isCategorical:w,layout:v})))}return b},{})},XU=function(t,r){var n=r.axisType,a=n===void 0?"xAxis":n,s=r.AxisComp,l=r.graphicalItems,f=r.stackGroups,d=r.dataStartIndex,p=r.dataEndIndex,v=t.children,u="".concat(a,"Id"),h=Ir(v,s),g={};return h&&h.length?g=YU(t,{axes:h,graphicalItems:l,axisType:a,axisIdKey:u,stackGroups:f,dataStartIndex:d,dataEndIndex:p}):l&&l.length&&(g=KU(t,{Axis:s,graphicalItems:l,axisType:a,axisIdKey:u,stackGroups:f,dataStartIndex:d,dataEndIndex:p})),g},QU=function(t){var r=ia(t),n=pi(r,!1,!0);return{tooltipTicks:n,orderedTooltipTicks:_y(n,function(a){return a.coordinate}),tooltipAxis:r,tooltipAxisBandSize:ju(r,n)}},BT=function(t){var r=t.children,n=t.defaultShowTooltip,a=ar(r,Sa),s=0,l=0;return t.data&&t.data.length!==0&&(l=t.data.length-1),a&&a.props&&(a.props.startIndex>=0&&(s=a.props.startIndex),a.props.endIndex>=0&&(l=a.props.endIndex)),{chartX:0,chartY:0,dataStartIndex:s,dataEndIndex:l,activeTooltipIndex:-1,isTooltipActive:!!n}},ZU=function(t){return!t||!t.length?!1:t.some(function(r){var n=sn(r&&r.type);return n&&n.indexOf("Bar")>=0})},qT=function(t){return t==="horizontal"?{numericAxisName:"yAxis",cateAxisName:"xAxis"}:t==="vertical"?{numericAxisName:"xAxis",cateAxisName:"yAxis"}:t==="centric"?{numericAxisName:"radiusAxis",cateAxisName:"angleAxis"}:{numericAxisName:"angleAxis",cateAxisName:"radiusAxis"}},JU=function(t,r){var n=t.props,a=t.graphicalItems,s=t.xAxisMap,l=s===void 0?{}:s,f=t.yAxisMap,d=f===void 0?{}:f,p=n.width,v=n.height,u=n.children,h=n.margin||{},g=ar(u,Sa),w=ar(u,ua),x=Object.keys(d).reduce(function(T,P){var N=d[P],M=N.orientation;return!N.mirror&&!N.hide?te(te({},T),{},_e({},M,T[M]+N.width)):T},{left:h.left||0,right:h.right||0}),b=Object.keys(l).reduce(function(T,P){var N=l[P],M=N.orientation;return!N.mirror&&!N.hide?te(te({},T),{},_e({},M,yr(T,"".concat(M))+N.height)):T},{top:h.top||0,bottom:h.bottom||0}),O=te(te({},b),x),A=O.bottom;g&&(O.bottom+=g.props.height||Sa.defaultProps.height),w&&r&&(O=MB(O,a,n,r));var E=p-O.left-O.right,k=v-O.top-O.bottom;return te(te({brushBottom:A},O),{},{width:Math.max(E,0),height:Math.max(k,0)})},eW=function(t,r){if(r==="xAxis")return t[r].width;if(r==="yAxis")return t[r].height},tW=function(t){var r=t.chartName,n=t.GraphicalChild,a=t.defaultTooltipEventType,s=a===void 0?"axis":a,l=t.validateTooltipEventTypes,f=l===void 0?["axis"]:l,d=t.axisComponents,p=t.legendContent,v=t.formatAxisMap,u=t.defaultProps,h=function(O,A){var E=A.graphicalItems,k=A.stackGroups,T=A.offset,P=A.updateId,N=A.dataStartIndex,M=A.dataEndIndex,R=O.barSize,Q=O.layout,F=O.barGap,B=O.barCategoryGap,V=O.maxBarSize,U=qT(Q),Y=U.numericAxisName,J=U.cateAxisName,ee=ZU(E),W=[];return E.forEach(function(q,G){var I=Rc(O.data,{graphicalItems:[q],dataStartIndex:N,dataEndIndex:M}),z=q.type.defaultProps!==void 0?te(te({},q.type.defaultProps),q.props):q.props,se=z.dataKey,ue=z.maxBarSize,he=z["".concat(Y,"Id")],Se=z["".concat(J,"Id")],je={},Oe=d.reduce(function(Et,Ft){var Gr=A["".concat(Ft.axisType,"Map")],mn=z["".concat(Ft.axisType,"Id")];Gr&&Gr[mn]||Ft.axisType==="zAxis"||_i();var vn=Gr[mn];return te(te({},Et),{},_e(_e({},Ft.axisType,vn),"".concat(Ft.axisType,"Ticks"),pi(vn)))},je),ae=Oe[J],be=Oe["".concat(J,"Ticks")],Te=k&&k[he]&&k[he].hasStack&&YB(q,k[he].stackGroups),ne=sn(q.type).indexOf("Bar")>=0,qe=ju(ae,be),Pe=[],Ze=ee&&CB({barSize:R,stackGroups:k,totalSize:eW(Oe,J)});if(ne){var Je,ct,wt=$e(ue)?V:ue,sr=(Je=(ct=ju(ae,be,!0))!==null&&ct!==void 0?ct:wt)!==null&&Je!==void 0?Je:0;Pe=IB({barGap:F,barCategoryGap:B,bandSize:sr!==qe?sr:qe,sizeList:Ze[Se],maxBarSize:wt}),sr!==qe&&(Pe=Pe.map(function(Et){return te(te({},Et),{},{position:te(te({},Et.position),{},{offset:Et.position.offset-sr/2})})}))}var Jt=q&&q.type&&q.type.getComposedData;Jt&&W.push({props:te(te({},Jt(te(te({},Oe),{},{displayedData:I,props:O,dataKey:se,item:q,bandSize:qe,barPosition:Pe,offset:T,stackedData:Te,layout:Q,dataStartIndex:N,dataEndIndex:M}))),{},_e(_e(_e({key:q.key||"item-".concat(G)},Y,Oe[Y]),J,Oe[J]),"animationId",P)),childIndex:MI(q,O.children),item:q})}),W},g=function(O,A){var E=O.props,k=O.dataStartIndex,T=O.dataEndIndex,P=O.updateId;if(!gw({props:E}))return null;var N=E.children,M=E.layout,R=E.stackOffset,Q=E.data,F=E.reverseStackOrder,B=qT(M),V=B.numericAxisName,U=B.cateAxisName,Y=Ir(N,n),J=HB(Q,Y,"".concat(V,"Id"),"".concat(U,"Id"),R,F),ee=d.reduce(function(z,se){var ue="".concat(se.axisType,"Map");return te(te({},z),{},_e({},ue,XU(E,te(te({},se),{},{graphicalItems:Y,stackGroups:se.axisType===V&&J,dataStartIndex:k,dataEndIndex:T}))))},{}),W=JU(te(te({},ee),{},{props:E,graphicalItems:Y}),A==null?void 0:A.legendBBox);Object.keys(ee).forEach(function(z){ee[z]=v(E,ee[z],W,z.replace("Map",""),r)});var q=ee["".concat(U,"Map")],G=QU(q),I=h(E,te(te({},ee),{},{dataStartIndex:k,dataEndIndex:T,updateId:P,graphicalItems:Y,stackGroups:J,offset:W}));return te(te({formattedGraphicalItems:I,graphicalItems:Y,offset:W,stackGroups:J},G),ee)},w=(function(b){function O(A){var E,k,T;return IU(this,O),T=$U(this,O,[A]),_e(T,"eventEmitterSymbol",Symbol("rechartsEventEmitter")),_e(T,"accessibilityManager",new bU),_e(T,"handleLegendBBoxUpdate",function(P){if(P){var N=T.state,M=N.dataStartIndex,R=N.dataEndIndex,Q=N.updateId;T.setState(te({legendBBox:P},g({props:T.props,dataStartIndex:M,dataEndIndex:R,updateId:Q},te(te({},T.state),{},{legendBBox:P}))))}}),_e(T,"handleReceiveSyncEvent",function(P,N,M){if(T.props.syncId===P){if(M===T.eventEmitterSymbol&&typeof T.props.syncMethod!="function")return;T.applySyncEvent(N)}}),_e(T,"handleBrushChange",function(P){var N=P.startIndex,M=P.endIndex;if(N!==T.state.dataStartIndex||M!==T.state.dataEndIndex){var R=T.state.updateId;T.setState(function(){return te({dataStartIndex:N,dataEndIndex:M},g({props:T.props,dataStartIndex:N,dataEndIndex:M,updateId:R},T.state))}),T.triggerSyncEvent({dataStartIndex:N,dataEndIndex:M})}}),_e(T,"handleMouseEnter",function(P){var N=T.getMouseInfo(P);if(N){var M=te(te({},N),{},{isTooltipActive:!0});T.setState(M),T.triggerSyncEvent(M);var R=T.props.onMouseEnter;Ne(R)&&R(M,P)}}),_e(T,"triggeredAfterMouseMove",function(P){var N=T.getMouseInfo(P),M=N?te(te({},N),{},{isTooltipActive:!0}):{isTooltipActive:!1};T.setState(M),T.triggerSyncEvent(M);var R=T.props.onMouseMove;Ne(R)&&R(M,P)}),_e(T,"handleItemMouseEnter",function(P){T.setState(function(){return{isTooltipActive:!0,activeItem:P,activePayload:P.tooltipPayload,activeCoordinate:P.tooltipPosition||{x:P.cx,y:P.cy}}})}),_e(T,"handleItemMouseLeave",function(){T.setState(function(){return{isTooltipActive:!1}})}),_e(T,"handleMouseMove",function(P){P.persist(),T.throttleTriggeredAfterMouseMove(P)}),_e(T,"handleMouseLeave",function(P){T.throttleTriggeredAfterMouseMove.cancel();var N={isTooltipActive:!1};T.setState(N),T.triggerSyncEvent(N);var M=T.props.onMouseLeave;Ne(M)&&M(N,P)}),_e(T,"handleOuterEvent",function(P){var N=II(P),M=yr(T.props,"".concat(N));if(N&&Ne(M)){var R,Q;/.*touch.*/i.test(N)?Q=T.getMouseInfo(P.changedTouches[0]):Q=T.getMouseInfo(P),M((R=Q)!==null&&R!==void 0?R:{},P)}}),_e(T,"handleClick",function(P){var N=T.getMouseInfo(P);if(N){var M=te(te({},N),{},{isTooltipActive:!0});T.setState(M),T.triggerSyncEvent(M);var R=T.props.onClick;Ne(R)&&R(M,P)}}),_e(T,"handleMouseDown",function(P){var N=T.props.onMouseDown;if(Ne(N)){var M=T.getMouseInfo(P);N(M,P)}}),_e(T,"handleMouseUp",function(P){var N=T.props.onMouseUp;if(Ne(N)){var M=T.getMouseInfo(P);N(M,P)}}),_e(T,"handleTouchMove",function(P){P.changedTouches!=null&&P.changedTouches.length>0&&T.throttleTriggeredAfterMouseMove(P.changedTouches[0])}),_e(T,"handleTouchStart",function(P){P.changedTouches!=null&&P.changedTouches.length>0&&T.handleMouseDown(P.changedTouches[0])}),_e(T,"handleTouchEnd",function(P){P.changedTouches!=null&&P.changedTouches.length>0&&T.handleMouseUp(P.changedTouches[0])}),_e(T,"handleDoubleClick",function(P){var N=T.props.onDoubleClick;if(Ne(N)){var M=T.getMouseInfo(P);N(M,P)}}),_e(T,"handleContextMenu",function(P){var N=T.props.onContextMenu;if(Ne(N)){var M=T.getMouseInfo(P);N(M,P)}}),_e(T,"triggerSyncEvent",function(P){T.props.syncId!==void 0&&kv.emit(Nv,T.props.syncId,P,T.eventEmitterSymbol)}),_e(T,"applySyncEvent",function(P){var N=T.props,M=N.layout,R=N.syncMethod,Q=T.state.updateId,F=P.dataStartIndex,B=P.dataEndIndex;if(P.dataStartIndex!==void 0||P.dataEndIndex!==void 0)T.setState(te({dataStartIndex:F,dataEndIndex:B},g({props:T.props,dataStartIndex:F,dataEndIndex:B,updateId:Q},T.state)));else if(P.activeTooltipIndex!==void 0){var V=P.chartX,U=P.chartY,Y=P.activeTooltipIndex,J=T.state,ee=J.offset,W=J.tooltipTicks;if(!ee)return;if(typeof R=="function")Y=R(W,P);else if(R==="value"){Y=-1;for(var q=0;q<W.length;q++)if(W[q].value===P.activeLabel){Y=q;break}}var G=te(te({},ee),{},{x:ee.left,y:ee.top}),I=Math.min(V,G.x+G.width),z=Math.min(U,G.y+G.height),se=W[Y]&&W[Y].value,ue=Kg(T.state,T.props.data,Y),he=W[Y]?{x:M==="horizontal"?W[Y].coordinate:I,y:M==="horizontal"?z:W[Y].coordinate}:ik;T.setState(te(te({},P),{},{activeLabel:se,activeCoordinate:he,activePayload:ue,activeTooltipIndex:Y}))}else T.setState(P)}),_e(T,"renderCursor",function(P){var N,M=T.state,R=M.isTooltipActive,Q=M.activeCoordinate,F=M.activePayload,B=M.offset,V=M.activeTooltipIndex,U=M.tooltipAxisBandSize,Y=T.getTooltipEventType(),J=(N=P.props.active)!==null&&N!==void 0?N:R,ee=T.props.layout,W=P.key||"_recharts-cursor";return X.createElement(TU,{key:W,activeCoordinate:Q,activePayload:F,activeTooltipIndex:V,chartName:r,element:P,isActive:J,layout:ee,offset:B,tooltipAxisBandSize:U,tooltipEventType:Y})}),_e(T,"renderPolarAxis",function(P,N,M){var R=yr(P,"type.axisType"),Q=yr(T.state,"".concat(R,"Map")),F=P.type.defaultProps,B=F!==void 0?te(te({},F),P.props):P.props,V=Q&&Q[B["".concat(R,"Id")]];return $.cloneElement(P,te(te({},V),{},{className:Re(R,V.className),key:P.key||"".concat(N,"-").concat(M),ticks:pi(V,!0)}))}),_e(T,"renderPolarGrid",function(P){var N=P.props,M=N.radialLines,R=N.polarAngles,Q=N.polarRadius,F=T.state,B=F.radiusAxisMap,V=F.angleAxisMap,U=ia(B),Y=ia(V),J=Y.cx,ee=Y.cy,W=Y.innerRadius,q=Y.outerRadius;return $.cloneElement(P,{polarAngles:Array.isArray(R)?R:pi(Y,!0).map(function(G){return G.coordinate}),polarRadius:Array.isArray(Q)?Q:pi(U,!0).map(function(G){return G.coordinate}),cx:J,cy:ee,innerRadius:W,outerRadius:q,key:P.key||"polar-grid",radialLines:M})}),_e(T,"renderLegend",function(){var P=T.state.formattedGraphicalItems,N=T.props,M=N.children,R=N.width,Q=N.height,F=T.props.margin||{},B=R-(F.left||0)-(F.right||0),V=tj({children:M,formattedGraphicalItems:P,legendWidth:B,legendContent:p});if(!V)return null;var U=V.item,Y=$T(V,PU);return $.cloneElement(U,te(te({},Y),{},{chartWidth:R,chartHeight:Q,margin:F,onBBoxUpdate:T.handleLegendBBoxUpdate}))}),_e(T,"renderTooltip",function(){var P,N=T.props,M=N.children,R=N.accessibilityLayer,Q=ar(M,rn);if(!Q)return null;var F=T.state,B=F.isTooltipActive,V=F.activeCoordinate,U=F.activePayload,Y=F.activeLabel,J=F.offset,ee=(P=Q.props.active)!==null&&P!==void 0?P:B;return $.cloneElement(Q,{viewBox:te(te({},J),{},{x:J.left,y:J.top}),active:ee,label:Y,payload:ee?U:[],coordinate:V,accessibilityLayer:R})}),_e(T,"renderBrush",function(P){var N=T.props,M=N.margin,R=N.data,Q=T.state,F=Q.offset,B=Q.dataStartIndex,V=Q.dataEndIndex,U=Q.updateId;return $.cloneElement(P,{key:P.key||"_recharts-brush",onChange:Kl(T.handleBrushChange,P.props.onChange),data:R,x:ce(P.props.x)?P.props.x:F.left,y:ce(P.props.y)?P.props.y:F.top+F.height+F.brushBottom-(M.bottom||0),width:ce(P.props.width)?P.props.width:F.width,startIndex:B,endIndex:V,updateId:"brush-".concat(U)})}),_e(T,"renderReferenceElement",function(P,N,M){if(!P)return null;var R=T,Q=R.clipPathId,F=T.state,B=F.xAxisMap,V=F.yAxisMap,U=F.offset,Y=P.type.defaultProps||{},J=P.props,ee=J.xAxisId,W=ee===void 0?Y.xAxisId:ee,q=J.yAxisId,G=q===void 0?Y.yAxisId:q;return $.cloneElement(P,{key:P.key||"".concat(N,"-").concat(M),xAxis:B[W],yAxis:V[G],viewBox:{x:U.left,y:U.top,width:U.width,height:U.height},clipPathId:Q})}),_e(T,"renderActivePoints",function(P){var N=P.item,M=P.activePoint,R=P.basePoint,Q=P.childIndex,F=P.isRange,B=[],V=N.props.key,U=N.item.type.defaultProps!==void 0?te(te({},N.item.type.defaultProps),N.item.props):N.item.props,Y=U.activeDot,J=U.dataKey,ee=te(te({index:Q,dataKey:J,cx:M.x,cy:M.y,r:4,fill:Ky(N.item),strokeWidth:2,stroke:"#fff",payload:M.payload,value:M.value},Be(Y,!1)),tu(Y));return B.push(O.renderActiveDot(Y,ee,"".concat(V,"-activePoint-").concat(Q))),R?B.push(O.renderActiveDot(Y,te(te({},ee),{},{cx:R.x,cy:R.y}),"".concat(V,"-basePoint-").concat(Q))):F&&B.push(null),B}),_e(T,"renderGraphicChild",function(P,N,M){var R=T.filterFormatItem(P,N,M);if(!R)return null;var Q=T.getTooltipEventType(),F=T.state,B=F.isTooltipActive,V=F.tooltipAxis,U=F.activeTooltipIndex,Y=F.activeLabel,J=T.props.children,ee=ar(J,rn),W=R.props,q=W.points,G=W.isRange,I=W.baseLine,z=R.item.type.defaultProps!==void 0?te(te({},R.item.type.defaultProps),R.item.props):R.item.props,se=z.activeDot,ue=z.hide,he=z.activeBar,Se=z.activeShape,je=!!(!ue&&B&&ee&&(se||he||Se)),Oe={};Q!=="axis"&&ee&&ee.props.trigger==="click"?Oe={onClick:Kl(T.handleItemMouseEnter,P.props.onClick)}:Q!=="axis"&&(Oe={onMouseLeave:Kl(T.handleItemMouseLeave,P.props.onMouseLeave),onMouseEnter:Kl(T.handleItemMouseEnter,P.props.onMouseEnter)});var ae=$.cloneElement(P,te(te({},R.props),Oe));function be(Ft){return typeof V.dataKey=="function"?V.dataKey(Ft.payload):null}if(je)if(U>=0){var Te,ne;if(V.dataKey&&!V.allowDuplicatedCategory){var qe=typeof V.dataKey=="function"?be:"payload.".concat(V.dataKey.toString());Te=Rv(q,qe,Y),ne=G&&I&&Rv(I,qe,Y)}else Te=q==null?void 0:q[U],ne=G&&I&&I[U];if(Se||he){var Pe=P.props.activeIndex!==void 0?P.props.activeIndex:U;return[$.cloneElement(P,te(te(te({},R.props),Oe),{},{activeIndex:Pe})),null,null]}if(!$e(Te))return[ae].concat(Ca(T.renderActivePoints({item:R,activePoint:Te,basePoint:ne,childIndex:U,isRange:G})))}else{var Ze,Je=(Ze=T.getItemByXY(T.state.activeCoordinate))!==null&&Ze!==void 0?Ze:{graphicalItem:ae},ct=Je.graphicalItem,wt=ct.item,sr=wt===void 0?P:wt,Jt=ct.childIndex,Et=te(te(te({},R.props),Oe),{},{activeIndex:Jt});return[$.cloneElement(sr,Et),null,null]}return G?[ae,null,null]:[ae,null]}),_e(T,"renderCustomized",function(P,N,M){return $.cloneElement(P,te(te({key:"recharts-customized-".concat(M)},T.props),T.state))}),_e(T,"renderMap",{CartesianGrid:{handler:eu,once:!0},ReferenceArea:{handler:T.renderReferenceElement},ReferenceLine:{handler:eu},ReferenceDot:{handler:T.renderReferenceElement},XAxis:{handler:eu},YAxis:{handler:eu},Brush:{handler:T.renderBrush,once:!0},Bar:{handler:T.renderGraphicChild},Line:{handler:T.renderGraphicChild},Area:{handler:T.renderGraphicChild},Radar:{handler:T.renderGraphicChild},RadialBar:{handler:T.renderGraphicChild},Scatter:{handler:T.renderGraphicChild},Pie:{handler:T.renderGraphicChild},Funnel:{handler:T.renderGraphicChild},Tooltip:{handler:T.renderCursor,once:!0},PolarGrid:{handler:T.renderPolarGrid,once:!0},PolarAngleAxis:{handler:T.renderPolarAxis},PolarRadiusAxis:{handler:T.renderPolarAxis},Customized:{handler:T.renderCustomized}}),T.clipPathId="".concat((E=A.id)!==null&&E!==void 0?E:oc("recharts"),"-clip"),T.throttleTriggeredAfterMouseMove=rE(T.triggeredAfterMouseMove,(k=A.throttleDelay)!==null&&k!==void 0?k:1e3/60),T.state={},T}return BU(O,b),RU(O,[{key:"componentDidMount",value:function(){var E,k;this.addListener(),this.accessibilityManager.setDetails({container:this.container,offset:{left:(E=this.props.margin.left)!==null&&E!==void 0?E:0,top:(k=this.props.margin.top)!==null&&k!==void 0?k:0},coordinateList:this.state.tooltipTicks,mouseHandlerCallback:this.triggeredAfterMouseMove,layout:this.props.layout}),this.displayDefaultTooltip()}},{key:"displayDefaultTooltip",value:function(){var E=this.props,k=E.children,T=E.data,P=E.height,N=E.layout,M=ar(k,rn);if(M){var R=M.props.defaultIndex;if(!(typeof R!="number"||R<0||R>this.state.tooltipTicks.length-1)){var Q=this.state.tooltipTicks[R]&&this.state.tooltipTicks[R].value,F=Kg(this.state,T,R,Q),B=this.state.tooltipTicks[R].coordinate,V=(this.state.offset.top+P)/2,U=N==="horizontal",Y=U?{x:B,y:V}:{y:B,x:V},J=this.state.formattedGraphicalItems.find(function(W){var q=W.item;return q.type.name==="Scatter"});J&&(Y=te(te({},Y),J.props.points[R].tooltipPosition),F=J.props.points[R].tooltipPayload);var ee={activeTooltipIndex:R,isTooltipActive:!0,activeLabel:Q,activePayload:F,activeCoordinate:Y};this.setState(ee),this.renderCursor(M),this.accessibilityManager.setIndex(R)}}}},{key:"getSnapshotBeforeUpdate",value:function(E,k){if(!this.props.accessibilityLayer)return null;if(this.state.tooltipTicks!==k.tooltipTicks&&this.accessibilityManager.setDetails({coordinateList:this.state.tooltipTicks}),this.props.layout!==E.layout&&this.accessibilityManager.setDetails({layout:this.props.layout}),this.props.margin!==E.margin){var T,P;this.accessibilityManager.setDetails({offset:{left:(T=this.props.margin.left)!==null&&T!==void 0?T:0,top:(P=this.props.margin.top)!==null&&P!==void 0?P:0}})}return null}},{key:"componentDidUpdate",value:function(E){Dv([ar(E.children,rn)],[ar(this.props.children,rn)])||this.displayDefaultTooltip()}},{key:"componentWillUnmount",value:function(){this.removeListener(),this.throttleTriggeredAfterMouseMove.cancel()}},{key:"getTooltipEventType",value:function(){var E=ar(this.props.children,rn);if(E&&typeof E.props.shared=="boolean"){var k=E.props.shared?"axis":"item";return f.indexOf(k)>=0?k:s}return s}},{key:"getMouseInfo",value:function(E){if(!this.container)return null;var k=this.container,T=k.getBoundingClientRect(),P=w$(T),N={chartX:Math.round(E.pageX-P.left),chartY:Math.round(E.pageY-P.top)},M=T.width/k.offsetWidth||1,R=this.inRange(N.chartX,N.chartY,M);if(!R)return null;var Q=this.state,F=Q.xAxisMap,B=Q.yAxisMap,V=this.getTooltipEventType(),U=LT(this.state,this.props.data,this.props.layout,R);if(V!=="axis"&&F&&B){var Y=ia(F).scale,J=ia(B).scale,ee=Y&&Y.invert?Y.invert(N.chartX):null,W=J&&J.invert?J.invert(N.chartY):null;return te(te({},N),{},{xValue:ee,yValue:W},U)}return U?te(te({},N),U):null}},{key:"inRange",value:function(E,k){var T=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,P=this.props.layout,N=E/T,M=k/T;if(P==="horizontal"||P==="vertical"){var R=this.state.offset,Q=N>=R.left&&N<=R.left+R.width&&M>=R.top&&M<=R.top+R.height;return Q?{x:N,y:M}:null}var F=this.state,B=F.angleAxisMap,V=F.radiusAxisMap;if(B&&V){var U=ia(B);return aA({x:N,y:M},U)}return null}},{key:"parseEventsOfWrapper",value:function(){var E=this.props.children,k=this.getTooltipEventType(),T=ar(E,rn),P={};T&&k==="axis"&&(T.props.trigger==="click"?P={onClick:this.handleClick}:P={onMouseEnter:this.handleMouseEnter,onDoubleClick:this.handleDoubleClick,onMouseMove:this.handleMouseMove,onMouseLeave:this.handleMouseLeave,onTouchMove:this.handleTouchMove,onTouchStart:this.handleTouchStart,onTouchEnd:this.handleTouchEnd,onContextMenu:this.handleContextMenu});var N=tu(this.props,this.handleOuterEvent);return te(te({},N),P)}},{key:"addListener",value:function(){kv.on(Nv,this.handleReceiveSyncEvent)}},{key:"removeListener",value:function(){kv.removeListener(Nv,this.handleReceiveSyncEvent)}},{key:"filterFormatItem",value:function(E,k,T){for(var P=this.state.formattedGraphicalItems,N=0,M=P.length;N<M;N++){var R=P[N];if(R.item===E||R.props.key===E.key||k===sn(R.item.type)&&T===R.childIndex)return R}return null}},{key:"renderClipPath",value:function(){var E=this.clipPathId,k=this.state.offset,T=k.left,P=k.top,N=k.height,M=k.width;return X.createElement("defs",null,X.createElement("clipPath",{id:E},X.createElement("rect",{x:T,y:P,height:N,width:M})))}},{key:"getXScales",value:function(){var E=this.state.xAxisMap;return E?Object.entries(E).reduce(function(k,T){var P=RT(T,2),N=P[0],M=P[1];return te(te({},k),{},_e({},N,M.scale))},{}):null}},{key:"getYScales",value:function(){var E=this.state.yAxisMap;return E?Object.entries(E).reduce(function(k,T){var P=RT(T,2),N=P[0],M=P[1];return te(te({},k),{},_e({},N,M.scale))},{}):null}},{key:"getXScaleByAxisId",value:function(E){var k;return(k=this.state.xAxisMap)===null||k===void 0||(k=k[E])===null||k===void 0?void 0:k.scale}},{key:"getYScaleByAxisId",value:function(E){var k;return(k=this.state.yAxisMap)===null||k===void 0||(k=k[E])===null||k===void 0?void 0:k.scale}},{key:"getItemByXY",value:function(E){var k=this.state,T=k.formattedGraphicalItems,P=k.activeItem;if(T&&T.length)for(var N=0,M=T.length;N<M;N++){var R=T[N],Q=R.props,F=R.item,B=F.type.defaultProps!==void 0?te(te({},F.type.defaultProps),F.props):F.props,V=sn(F.type);if(V==="Bar"){var U=(Q.data||[]).find(function(W){return Fz(E,W)});if(U)return{graphicalItem:R,payload:U}}else if(V==="RadialBar"){var Y=(Q.data||[]).find(function(W){return aA(E,W)});if(Y)return{graphicalItem:R,payload:Y}}else if(Ac(R,P)||Tc(R,P)||ys(R,P)){var J=C8({graphicalItem:R,activeTooltipItem:P,itemData:B.data}),ee=B.activeIndex===void 0?J:B.activeIndex;return{graphicalItem:te(te({},R),{},{childIndex:ee}),payload:ys(R,P)?B.data[J]:R.props.data[J]}}}return null}},{key:"render",value:function(){var E=this;if(!gw(this))return null;var k=this.props,T=k.children,P=k.className,N=k.width,M=k.height,R=k.style,Q=k.compact,F=k.title,B=k.desc,V=$T(k,EU),U=Be(V,!1);if(Q)return X.createElement(wT,{state:this.state,width:this.props.width,height:this.props.height,clipPathId:this.clipPathId},X.createElement(Bv,sa({},U,{width:N,height:M,title:F,desc:B}),this.renderClipPath(),bw(T,this.renderMap)));if(this.props.accessibilityLayer){var Y,J;U.tabIndex=(Y=this.props.tabIndex)!==null&&Y!==void 0?Y:0,U.role=(J=this.props.role)!==null&&J!==void 0?J:"application",U.onKeyDown=function(W){E.accessibilityManager.keyboardEvent(W)},U.onFocus=function(){E.accessibilityManager.focus()}}var ee=this.parseEventsOfWrapper();return X.createElement(wT,{state:this.state,width:this.props.width,height:this.props.height,clipPathId:this.clipPathId},X.createElement("div",sa({className:Re("recharts-wrapper",P),style:te({position:"relative",cursor:"default",width:N,height:M},R)},ee,{ref:function(q){E.container=q}}),X.createElement(Bv,sa({},U,{width:N,height:M,title:F,desc:B,style:HU}),this.renderClipPath(),bw(T,this.renderMap)),this.renderLegend(),this.renderTooltip()))}}])})($.Component);_e(w,"displayName",r),_e(w,"defaultProps",te({layout:"horizontal",stackOffset:"none",barCategoryGap:"10%",barGap:4,margin:{top:5,right:5,bottom:5,left:5},reverseStackOrder:!1,syncMethod:"index"},u)),_e(w,"getDerivedStateFromProps",function(b,O){var A=b.dataKey,E=b.data,k=b.children,T=b.width,P=b.height,N=b.layout,M=b.stackOffset,R=b.margin,Q=O.dataStartIndex,F=O.dataEndIndex;if(O.updateId===void 0){var B=BT(b);return te(te(te({},B),{},{updateId:0},g(te(te({props:b},B),{},{updateId:0}),O)),{},{prevDataKey:A,prevData:E,prevWidth:T,prevHeight:P,prevLayout:N,prevStackOffset:M,prevMargin:R,prevChildren:k})}if(A!==O.prevDataKey||E!==O.prevData||T!==O.prevWidth||P!==O.prevHeight||N!==O.prevLayout||M!==O.prevStackOffset||!la(R,O.prevMargin)){var V=BT(b),U={chartX:O.chartX,chartY:O.chartY,isTooltipActive:O.isTooltipActive},Y=te(te({},LT(O,E,N)),{},{updateId:O.updateId+1}),J=te(te(te({},V),U),Y);return te(te(te({},J),g(te({props:b},J),O)),{},{prevDataKey:A,prevData:E,prevWidth:T,prevHeight:P,prevLayout:N,prevStackOffset:M,prevMargin:R,prevChildren:k})}if(!Dv(k,O.prevChildren)){var ee,W,q,G,I=ar(k,Sa),z=I&&(ee=(W=I.props)===null||W===void 0?void 0:W.startIndex)!==null&&ee!==void 0?ee:Q,se=I&&(q=(G=I.props)===null||G===void 0?void 0:G.endIndex)!==null&&q!==void 0?q:F,ue=z!==Q||se!==F,he=!$e(E),Se=he&&!ue?O.updateId:O.updateId+1;return te(te({updateId:Se},g(te(te({props:b},O),{},{updateId:Se,dataStartIndex:z,dataEndIndex:se}),O)),{},{prevChildren:k,dataStartIndex:z,dataEndIndex:se})}return null}),_e(w,"renderActiveDot",function(b,O,A){var E;return $.isValidElement(b)?E=$.cloneElement(b,O):Ne(b)?E=b(O):E=X.createElement(gj,O),X.createElement(Tt,{className:"recharts-active-dot",key:A},E)});var x=$.forwardRef(function(O,A){return X.createElement(w,sa({},O,{ref:A}))});return x.displayName=w.displayName,x},rW=tW({chartName:"BarChart",GraphicalChild:ji,defaultTooltipEventType:"axis",validateTooltipEventTypes:["axis","item"],axisComponents:[{axisType:"xAxis",AxisComp:Ic},{axisType:"yAxis",AxisComp:Mc}],formatAxisMap:jF});function nW(){const[e,t]=$.useState("poker"),[r,n]=$.useState([{answer:"A",bets:2400},{answer:"B",bets:1800}]),a=[{name:"Alex",chips:1350,trend:"up"},{name:"Jordan",chips:1200,trend:"up"},{name:"Sam",chips:980,trend:"down"},{name:"Casey",chips:870,trend:"down"},{name:"Morgan",chips:650,trend:"down"},{name:"Taylor",chips:450,trend:"down"}],s="What is your biggest fear?",l="Alex";return $.useEffect(()=>{const f=setInterval(()=>{n(d=>[{answer:"A",bets:d[0].bets+Math.floor(Math.random()*200-50)},{answer:"B",bets:d[1].bets+Math.floor(Math.random()*200-50)}])},2e3);return()=>clearInterval(f)},[]),S.jsxs("div",{className:"spectator-page",children:[S.jsxs("header",{className:"spectator-header",children:[S.jsxs("div",{className:"event-title",children:[S.jsx("span",{className:"acm-badge",children:"ACM PRESENTS"}),S.jsx("h1",{children:"PROTOCOL: IDENTITY"})]}),S.jsxs("div",{className:"round-indicator",children:[S.jsx("span",{className:"round-label",children:"FINAL ROUND"}),S.jsx("span",{className:"round-name",children:"TURING POKER"})]})]}),S.jsxs("main",{className:"spectator-main",children:[S.jsxs("div",{className:"leaderboard-panel",children:[S.jsx("h2",{children:"CHIP STANDINGS"}),S.jsx("div",{className:"standings-list",children:a.map((f,d)=>S.jsxs("div",{className:`standing-row ${d===0?"leader":""}`,children:[S.jsxs("span",{className:"rank",children:["#",d+1]}),S.jsx("span",{className:"name",children:f.name}),S.jsxs("span",{className:"chips",children:["🪙 ",f.chips,S.jsx("span",{className:`trend ${f.trend}`,children:f.trend==="up"?"▲":"▼"})]})]},f.name))})]}),S.jsxs("div",{className:"duel-panel",children:[S.jsxs("div",{className:"target-display",children:[S.jsx("span",{className:"label",children:"INTERROGATING"}),S.jsx("span",{className:"target-name",children:l})]}),S.jsxs("div",{className:"question-display",children:[S.jsx("span",{className:"label",children:"THE QUESTION"}),S.jsxs("h2",{children:['"',s,'"']})]}),S.jsxs("div",{className:"answers-display",children:[S.jsxs("div",{className:"answer-box",children:[S.jsx("span",{className:"answer-label",children:"ANSWER A"}),S.jsx("p",{children:'"honestly? being alone forever lol"'})]}),S.jsx("div",{className:"vs",children:"VS"}),S.jsxs("div",{className:"answer-box",children:[S.jsx("span",{className:"answer-label",children:"ANSWER B"}),S.jsx("p",{children:'"The existential weight of unfulfilled potential"'})]})]})]}),S.jsxs("div",{className:"betting-panel",children:[S.jsx("h2",{children:"BETTING VOLUME"}),S.jsx("div",{className:"chart-container",children:S.jsx(h$,{width:"100%",height:300,children:S.jsxs(rW,{data:r,layout:"vertical",children:[S.jsx(Ic,{type:"number",hide:!0}),S.jsx(Mc,{type:"category",dataKey:"answer",axisLine:!1,tickLine:!1,tick:{fill:"#ffd700",fontSize:48,fontFamily:"Orbitron"}}),S.jsxs(ji,{dataKey:"bets",radius:[0,10,10,0],children:[S.jsx(du,{fill:"#00f5ff"}),S.jsx(du,{fill:"#ff00aa"})]})]})})}),S.jsxs("div",{className:"bet-totals",children:[S.jsxs("div",{className:"bet-total cyan",children:[S.jsx("span",{className:"label",children:"ANSWER A"}),S.jsxs("span",{className:"value",children:["🪙 ",r[0].bets]})]}),S.jsxs("div",{className:"bet-total pink",children:[S.jsx("span",{className:"label",children:"ANSWER B"}),S.jsxs("span",{className:"value",children:["🪙 ",r[1].bets]})]})]})]})]}),S.jsx("footer",{className:"spectator-footer",children:S.jsxs("div",{className:"ticker",children:[S.jsx("span",{children:"🎰 TURING POKER — THE FINAL SHOWDOWN 🎰"}),S.jsx("span",{children:"Can they tell human from machine? 🤖"}),S.jsx("span",{children:"6 Players. 6000 Chips. 1 Winner. 👑"})]})}),S.jsx("style",{children:`
        .spectator-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a0f 100%);
          overflow: hidden;
        }

        .spectator-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 2rem 3rem;
          background: linear-gradient(180deg, rgba(0,0,0,0.8) 0%, transparent 100%);
        }

        .acm-badge {
          display: block;
          font-size: 1rem;
          color: var(--gold);
          letter-spacing: 0.3em;
          margin-bottom: 0.5rem;
        }

        .spectator-header h1 {
          font-size: 4rem;
          letter-spacing: 0.1em;
        }

        .round-indicator {
          text-align: right;
        }

        .round-label {
          display: block;
          font-size: 1rem;
          color: var(--neon-red);
          letter-spacing: 0.2em;
        }

        .round-name {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 700;
          color: var(--gold);
        }

        .spectator-main {
          flex: 1;
          display: grid;
          grid-template-columns: 300px 1fr 350px;
          gap: 2rem;
          padding: 2rem 3rem;
        }

        /* Leaderboard */
        .leaderboard-panel h2, .betting-panel h2 {
          font-size: 1rem;
          color: var(--text-muted);
          letter-spacing: 0.15em;
          margin-bottom: 1.5rem;
        }

        .standings-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .standing-row {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.25rem;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
        }

        .standing-row.leader {
          border-color: var(--gold);
          background: linear-gradient(135deg, rgba(255, 215, 0, 0.1), transparent);
        }

        .standing-row .rank {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--gold);
          min-width: 2.5rem;
        }

        .standing-row .name {
          flex: 1;
          font-size: 1.25rem;
          font-weight: 600;
        }

        .standing-row .chips {
          font-family: var(--font-display);
          font-size: 1rem;
          color: var(--gold);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .trend {
          font-size: 0.75rem;
        }

        .trend.up { color: var(--neon-green); }
        .trend.down { color: var(--neon-red); }

        /* Center Duel */
        .duel-panel {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2rem;
        }

        .target-display, .question-display {
          text-align: center;
        }

        .target-display .label, .question-display .label {
          display: block;
          font-size: 0.875rem;
          color: var(--text-muted);
          letter-spacing: 0.2em;
          margin-bottom: 0.5rem;
        }

        .target-name {
          font-family: var(--font-display);
          font-size: 3rem;
          font-weight: 900;
          color: var(--gold);
          text-shadow: 0 0 30px var(--gold-glow);
        }

        .question-display h2 {
          font-size: 2.5rem;
          font-weight: 400;
          font-style: italic;
          color: var(--text-primary);
          max-width: 600px;
        }

        .answers-display {
          display: flex;
          align-items: center;
          gap: 2rem;
          width: 100%;
          max-width: 900px;
        }

        .answer-box {
          flex: 1;
          padding: 2rem;
          background: var(--bg-card);
          border: 2px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          text-align: center;
        }

        .answer-box:first-child {
          border-color: var(--neon-cyan);
        }

        .answer-box:last-child {
          border-color: var(--neon-pink);
        }

        .answer-label {
          display: block;
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .answer-box:first-child .answer-label { color: var(--neon-cyan); }
        .answer-box:last-child .answer-label { color: var(--neon-pink); }

        .answer-box p {
          font-size: 1.5rem;
          line-height: 1.5;
        }

        .vs {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 900;
          color: var(--text-muted);
        }

        /* Betting Panel */
        .chart-container {
          margin-bottom: 1.5rem;
        }

        .bet-totals {
          display: flex;
          gap: 1rem;
        }

        .bet-total {
          flex: 1;
          padding: 1rem;
          background: var(--bg-card);
          border-radius: var(--radius-md);
          text-align: center;
        }

        .bet-total.cyan { border: 2px solid var(--neon-cyan); }
        .bet-total.pink { border: 2px solid var(--neon-pink); }

        .bet-total .label {
          display: block;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
        }

        .bet-total .value {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 700;
        }

        .bet-total.cyan .value { color: var(--neon-cyan); }
        .bet-total.pink .value { color: var(--neon-pink); }

        /* Footer Ticker */
        .spectator-footer {
          padding: 1rem 0;
          background: var(--bg-card);
          border-top: 1px solid var(--border-gold);
          overflow: hidden;
        }

        .ticker {
          display: flex;
          gap: 4rem;
          animation: scroll 20s linear infinite;
          white-space: nowrap;
        }

        .ticker span {
          font-family: var(--font-display);
          font-size: 1.25rem;
          color: var(--gold);
          letter-spacing: 0.1em;
        }

        @keyframes scroll {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }

        @media (max-width: 1200px) {
          .spectator-main {
            grid-template-columns: 1fr;
          }
          
          .leaderboard-panel, .betting-panel {
            display: none;
          }
        }
      `})]})}function iW(){return S.jsx(lC,{children:S.jsx(oC,{children:S.jsxs(Jg,{children:[S.jsx(kr,{path:"/",element:S.jsx(pC,{})}),S.jsx(kr,{path:"/round1",element:S.jsx(hC,{})}),S.jsx(kr,{path:"/round2/*",element:S.jsx(PC,{})}),S.jsx(kr,{path:"/round3/*",element:S.jsx(CC,{})}),S.jsx(kr,{path:"/admin",element:S.jsx(IC,{})}),S.jsx(kr,{path:"/spectator",element:S.jsx(nW,{})})]})})})}cN.createRoot(document.getElementById("root")).render(S.jsx(X.StrictMode,{children:S.jsx(iW,{})}));
