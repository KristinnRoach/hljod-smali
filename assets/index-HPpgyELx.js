var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l={context:void 0,registry:void 0,effects:void 0,done:!1,getContextId(){return u(this.context.count)},getNextContextId(){return u(this.context.count++)}};function u(e){let t=String(e),n=t.length-1;return l.context.id+(n?String.fromCharCode(96+n):``)+t}function d(e){l.context=e}var f=(e,t)=>e===t,p=Symbol(`solid-proxy`),m=typeof Proxy==`function`,h=Symbol(`solid-track`),g={equals:f},_=null,v=ye,y=1,b=2,x={owned:null,cleanups:null,context:null,owner:null},S=null,C=null,w=null,T=null,E=null,ee=0;function te(e,t){let n=w,r=S,i=e.length===0,a=t===void 0?r:t,o=i?x:{owned:null,cleanups:null,context:a?a.context:null,owner:a},s=i?e:()=>e(()=>j(()=>Ce(o)));S=o,w=null;try{return _e(s,!0)}finally{w=n,S=r}}function D(e,t){t=t?Object.assign({},g,t):g;let n={value:e,observers:null,observerSlots:null,comparator:t.equals||void 0};return[fe.bind(n),e=>(typeof e==`function`&&(e=C&&C.running&&C.sources.has(n)?e(n.tValue):e(n.value)),P(n,e))]}function ne(e,t,n){pe(he(e,t,!0,y))}function O(e,t,n){pe(he(e,t,!1,y))}function k(e,t,n){v=be;let r=he(e,t,!1,y),i=N&&ue(N);i&&(r.suspense=i),n&&n.render||(r.user=!0),E?E.push(r):pe(r)}function A(e,t,n){n=n?Object.assign({},g,n):g;let r=he(e,t,!0,0);return r.observers=null,r.observerSlots=null,r.comparator=n.equals||void 0,pe(r),fe.bind(r)}function re(e){return _e(e,!1)}function j(e){if(w===null)return e();let t=w;w=null;try{return e()}finally{w=t}}function ie(e){k(()=>j(e))}function M(e){return S===null||(S.cleanups===null?S.cleanups=[e]:S.cleanups.push(e)),e}function ae(){return w}function oe(){return S}function se(e,t){let n=S,r=w;S=e,w=null;try{return _e(t,!0)}catch(e){De(e)}finally{S=n,w=r}}var[ce,le]=D(!1);function ue(e){let t;return S&&S.context&&(t=S.context[e.id])!==void 0?t:e.defaultValue}function de(e){let t=A(e),n=A(()=>Oe(t()));return n.toArray=()=>{let e=n();return Array.isArray(e)?e:e==null?[]:[e]},n}var N;function fe(){let e=C&&C.running;if(this.sources&&(e?this.tState:this.state)){if((e?this.tState:this.state)===y)pe(this);else{let e=T;T=null,_e(()=>xe(this),!1),T=e}}if(w){let e=this.observers;if(!e||e[e.length-1]!==w){let t=e?e.length:0;w.sources?(w.sources.push(this),w.sourceSlots.push(t)):(w.sources=[this],w.sourceSlots=[t]),e?(e.push(w),this.observerSlots.push(w.sources.length-1)):(this.observers=[w],this.observerSlots=[w.sources.length-1])}}return e&&C.sources.has(this)?this.tValue:this.value}function P(e,t,n){let r=C&&C.running&&C.sources.has(e)?e.tValue:e.value;if(!e.comparator||!e.comparator(r,t)){if(C){let r=C.running;(r||!n&&C.sources.has(e))&&(C.sources.add(e),e.tValue=t),r||(e.value=t)}else e.value=t;e.observers&&e.observers.length&&_e(()=>{for(let t=0;t<e.observers.length;t+=1){let n=e.observers[t],r=C&&C.running;r&&C.disposed.has(n)||((r?!n.tState:!n.state)&&(n.pure?T.push(n):E.push(n),n.observers&&Se(n)),r?n.tState=y:n.state=y)}if(T.length>1e6)throw T=[],Error()},!1)}return t}function pe(e){if(!e.fn)return;Ce(e);let t=ee;me(e,C&&C.running&&C.sources.has(e)?e.tValue:e.value,t),C&&!C.running&&C.sources.has(e)&&queueMicrotask(()=>{_e(()=>{C&&(C.running=!0),w=S=e,me(e,e.tValue,t),w=S=null},!1)})}function me(e,t,n){let r,i=S,a=w;w=S=e;try{r=e.fn(t)}catch(t){return e.pure&&(C&&C.running?(e.tState=y,e.tOwned&&e.tOwned.forEach(Ce),e.tOwned=void 0):(e.state=y,e.owned&&e.owned.forEach(Ce),e.owned=null)),e.updatedAt=n+1,De(t)}finally{w=a,S=i}(!e.updatedAt||e.updatedAt<=n)&&(e.updatedAt!=null&&`observers`in e?P(e,r,!0):C&&C.running&&e.pure?(C.sources.has(e)||(e.value=r),C.sources.add(e),e.tValue=r):e.value=r,e.updatedAt=n)}function he(e,t,n,r=y,i){let a={fn:e,state:r,updatedAt:null,owned:null,sources:null,sourceSlots:null,cleanups:null,value:t,owner:S,context:S?S.context:null,pure:n};return C&&C.running&&(a.state=0,a.tState=r),S===null||S!==x&&(C&&C.running&&S.pure?S.tOwned?S.tOwned.push(a):S.tOwned=[a]:S.owned?S.owned.push(a):S.owned=[a]),a}function ge(e){let t=C&&C.running;if((t?e.tState:e.state)===0)return;if((t?e.tState:e.state)===b)return xe(e);if(e.suspense&&j(e.suspense.inFallback))return e.suspense.effects.push(e);let n=[e];for(;(e=e.owner)&&(!e.updatedAt||e.updatedAt<ee);){if(t&&C.disposed.has(e))return;(t?e.tState:e.state)&&n.push(e)}for(let r=n.length-1;r>=0;r--){if(e=n[r],t){let t=e,i=n[r+1];for(;(t=t.owner)&&t!==i;)if(C.disposed.has(t))return}if((t?e.tState:e.state)===y)pe(e);else if((t?e.tState:e.state)===b){let t=T;T=null,_e(()=>xe(e,n[0]),!1),T=t}}}function _e(e,t){if(T)return e();let n=!1;t||(T=[]),E?n=!0:E=[],ee++;try{let t=e();return ve(n),t}catch(e){n||(E=null),T=null,De(e)}}function ve(e){if(T&&=(ye(T),null),e)return;let t;if(C){if(!C.promises.size&&!C.queue.size){let e=C.sources,n=C.disposed;E.push.apply(E,C.effects),t=C.resolve;for(let e of E)`tState`in e&&(e.state=e.tState),delete e.tState;C=null,_e(()=>{for(let e of n)Ce(e);for(let t of e){if(t.value=t.tValue,t.owned)for(let e=0,n=t.owned.length;e<n;e++)Ce(t.owned[e]);t.tOwned&&(t.owned=t.tOwned),delete t.tValue,delete t.tOwned,t.tState=0}le(!1)},!1)}else if(C.running){C.running=!1,C.effects.push.apply(C.effects,E),E=null,le(!0);return}}let n=E;E=null,n.length&&_e(()=>v(n),!1),t&&t()}function ye(e){for(let t=0;t<e.length;t++)ge(e[t])}function be(e){let t,n=0;for(t=0;t<e.length;t++){let r=e[t];r.user?e[n++]=r:ge(r)}if(l.context){if(l.count){l.effects||=[],l.effects.push(...e.slice(0,n));return}d()}for(l.effects&&(l.done||!l.count)&&(e=[...l.effects,...e],n+=l.effects.length,delete l.effects),t=0;t<n;t++)ge(e[t])}function xe(e,t){let n=C&&C.running;n?e.tState=0:e.state=0;for(let r=0;r<e.sources.length;r+=1){let i=e.sources[r];if(i.sources){let e=n?i.tState:i.state;e===y?i!==t&&(!i.updatedAt||i.updatedAt<ee)&&ge(i):e===b&&xe(i,t)}}}function Se(e){let t=C&&C.running;for(let n=0;n<e.observers.length;n+=1){let r=e.observers[n];(t?!r.tState:!r.state)&&(t?r.tState=b:r.state=b,r.pure?T.push(r):E.push(r),r.observers&&Se(r))}}function Ce(e){let t;if(e.sources)for(;e.sources.length;){let t=e.sources.pop(),n=e.sourceSlots.pop(),r=t.observers;if(r&&r.length){let e=r.pop(),i=t.observerSlots.pop();n<r.length&&(e.sourceSlots[i]=n,r[n]=e,t.observerSlots[n]=i)}}if(e.tOwned){for(t=e.tOwned.length-1;t>=0;t--)Ce(e.tOwned[t]);delete e.tOwned}if(C&&C.running&&e.pure)we(e,!0);else if(e.owned){for(t=e.owned.length-1;t>=0;t--)Ce(e.owned[t]);e.owned=null}if(e.cleanups){for(t=e.cleanups.length-1;t>=0;t--)e.cleanups[t]();e.cleanups=null}C&&C.running?e.tState=0:e.state=0}function we(e,t){if(t||(e.tState=0,C.disposed.add(e)),e.owned)for(let t=0;t<e.owned.length;t++)we(e.owned[t])}function Te(e){return e instanceof Error?e:Error(typeof e==`string`?e:`Unknown error`,{cause:e})}function Ee(e,t,n){try{for(let n of t)n(e)}catch(e){De(e,n&&n.owner||null)}}function De(e,t=S){let n=_&&t&&t.context&&t.context[_],r=Te(e);if(!n)throw r;E?E.push({fn(){Ee(r,n,t)},state:y}):Ee(r,n,t)}function Oe(e){if(typeof e==`function`&&!e.length)return Oe(e());if(Array.isArray(e)){let t=[];for(let n=0;n<e.length;n++){let r=Oe(e[n]);if(Array.isArray(r)){if(r.length<32768)t.push.apply(t,r);else for(let e=0;e<r.length;e++)t.push(r[e])}else t.push(r)}return t}return e}var ke=Symbol(`fallback`);function Ae(e){for(let t=0;t<e.length;t++)e[t]()}function je(e,t,n={}){let r=[],i=[],a=[],o=0,s=t.length>1?[]:null;return M(()=>Ae(a)),()=>{let c=e()||[],l=c.length,u,d;return c[h],j(()=>{let e,t,p,m,h,g,_,v,y;if(l===0)o!==0&&(Ae(a),a=[],r=[],i=[],o=0,s&&=[]),n.fallback&&(r=[ke],i[0]=te(e=>(a[0]=e,n.fallback())),o=1);else if(o===0){for(i=Array(l),d=0;d<l;d++)r[d]=c[d],i[d]=te(f);o=l}else{for(p=Array(l),m=Array(l),s&&(h=Array(l)),g=0,_=Math.min(o,l);g<_&&r[g]===c[g];g++);for(_=o-1,v=l-1;_>=g&&v>=g&&r[_]===c[v];_--,v--)p[v]=i[_],m[v]=a[_],s&&(h[v]=s[_]);for(e=new Map,t=Array(v+1),d=v;d>=g;d--)y=c[d],u=e.get(y),t[d]=u===void 0?-1:u,e.set(y,d);for(u=g;u<=_;u++)y=r[u],d=e.get(y),d!==void 0&&d!==-1?(p[d]=i[u],m[d]=a[u],s&&(h[d]=s[u]),d=t[d],e.set(y,d)):a[u]();for(d=g;d<l;d++)d in p?(i[d]=p[d],a[d]=m[d],s&&(s[d]=h[d],s[d](d))):i[d]=te(f);i=i.slice(0,o=l),r=c.slice(0)}return i});function f(e){if(a[d]=e,s){let[e,n]=D(d);return s[d]=n,t(c[d],e)}return t(c[d])}}}function Me(e,t,n={}){let r=[],i=[],a=[],o=[],s=0,c;return M(()=>Ae(a)),()=>{let l=e()||[],u=l.length;return l[h],j(()=>{if(u===0)return s!==0&&(Ae(a),a=[],r=[],i=[],s=0,o=[]),n.fallback&&(r=[ke],i[0]=te(e=>(a[0]=e,n.fallback())),s=1),i;for(r[0]===ke&&(a[0](),a=[],r=[],i=[],s=0),c=0;c<u;c++)c<r.length&&r[c]!==l[c]?o[c](()=>l[c]):c>=r.length&&(i[c]=te(d));for(;c<r.length;c++)a[c]();return s=o.length=a.length=u,r=l.slice(0),i=i.slice(0,s)});function d(e){a[c]=e;let[n,r]=D(l[c]);return o[c]=r,t(n,c)}}}function F(e,t){return j(()=>e(t||{}))}function Ne(){return!0}var Pe={get(e,t,n){return t===p?n:e.get(t)},has(e,t){return t===p||e.has(t)},set:Ne,deleteProperty:Ne,getOwnPropertyDescriptor(e,t){return{configurable:!0,enumerable:!0,get(){return e.get(t)},set:Ne,deleteProperty:Ne}},ownKeys(e){return e.keys()}};function I(e){return(e=typeof e==`function`?e():e)?e:{}}function Fe(){for(let e=0,t=this.length;e<t;++e){let t=this[e]();if(t!==void 0)return t}}function Ie(...e){let t=!1;for(let n=0;n<e.length;n++){let r=e[n];t||=!!r&&p in r,e[n]=typeof r==`function`?(t=!0,A(r)):r}if(m&&t)return new Proxy({get(t){for(let n=e.length-1;n>=0;n--){let r=I(e[n])[t];if(r!==void 0)return r}},has(t){for(let n=e.length-1;n>=0;n--)if(t in I(e[n]))return!0;return!1},keys(){let t=[];for(let n=0;n<e.length;n++)t.push(...Object.keys(I(e[n])));return[...new Set(t)]}},Pe);let n={},r=Object.create(null);for(let t=e.length-1;t>=0;t--){let i=e[t];if(!i)continue;let a=Object.getOwnPropertyNames(i);for(let e=a.length-1;e>=0;e--){let t=a[e];if(t===`__proto__`||t===`constructor`)continue;let o=Object.getOwnPropertyDescriptor(i,t);if(!r[t])r[t]=o.get?{enumerable:!0,configurable:!0,get:Fe.bind(n[t]=[o.get.bind(i)])}:o.value===void 0?void 0:o;else{let e=n[t];e&&(o.get?e.push(o.get.bind(i)):o.value!==void 0&&e.push(()=>o.value))}}}let i={},a=Object.keys(r);for(let e=a.length-1;e>=0;e--){let t=a[e],n=r[t];n&&n.get?Object.defineProperty(i,t,n):i[t]=n?n.value:void 0}return i}function Le(e,...t){let n=t.length;if(m&&p in e){let r=n>1?t.flat():t[0],i=new Set,a=t.map(t=>{let n=t.filter(e=>!i.has(e)&&(i.add(e),!0));return new Proxy({get(t){return n.includes(t)?e[t]:void 0},has(t){return n.includes(t)&&t in e},keys(){return n.filter(t=>t in e)}},Pe)});return a.push(new Proxy({get(t){return r.includes(t)?void 0:e[t]},has(t){return!r.includes(t)&&t in e},keys(){return Object.keys(e).filter(e=>!r.includes(e))}},Pe)),a}let r=[];for(let e=0;e<=n;e++)r[e]={};for(let i of Object.getOwnPropertyNames(e)){let a=n;for(let e=0;e<t.length;e++)if(t[e].includes(i)){a=e;break}let o=Object.getOwnPropertyDescriptor(e,i);!o.get&&!o.set&&o.enumerable&&o.writable&&o.configurable?r[a][i]=o.value:Object.defineProperty(r[a],i,o)}return r}var L=0;function Re(){return l.context?l.getNextContextId():`cl-${L++}`}var ze=e=>`Stale read from <${e}>.`;function Be(e){let t=`fallback`in e&&{fallback:()=>e.fallback};return A(je(()=>e.each,e.children,t||void 0))}function Ve(e){let t=`fallback`in e&&{fallback:()=>e.fallback};return A(Me(()=>e.each,e.children,t||void 0))}function He(e){let t=e.keyed,n=A(()=>e.when,void 0,void 0),r=t?n:A(n,void 0,{equals:(e,t)=>!e==!t});return A(()=>{let i=r();if(i){let a=e.children;return typeof a==`function`&&a.length>0?j(()=>a(t?i:()=>{if(!j(r))throw ze(`Show`);return n()})):a}return e.fallback},void 0,void 0)}var Ue=new Set([`className`,`value`,`readOnly`,`noValidate`,`formNoValidate`,`isMap`,`noModule`,`playsInline`,`adAuctionHeaders`,`allowFullscreen`,`browsingTopics`,`defaultChecked`,`defaultMuted`,`defaultSelected`,`disablePictureInPicture`,`disableRemotePlayback`,`preservesPitch`,`shadowRootClonable`,`shadowRootCustomElementRegistry`,`shadowRootDelegatesFocus`,`shadowRootSerializable`,`sharedStorageWritable`,...`allowfullscreen.async.alpha.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.hidden.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.adauctionheaders.browsingtopics.credentialless.defaultchecked.defaultmuted.defaultselected.defer.disablepictureinpicture.disableremoteplayback.preservespitch.shadowrootclonable.shadowrootcustomelementregistry.shadowrootdelegatesfocus.shadowrootserializable.sharedstoragewritable`.split(`.`)]),We=new Set([`innerHTML`,`textContent`,`innerText`,`children`]),Ge=Object.assign(Object.create(null),{className:`class`,htmlFor:`for`}),Ke=Object.assign(Object.create(null),{class:`className`,novalidate:{$:`noValidate`,FORM:1},formnovalidate:{$:`formNoValidate`,BUTTON:1,INPUT:1},ismap:{$:`isMap`,IMG:1},nomodule:{$:`noModule`,SCRIPT:1},playsinline:{$:`playsInline`,VIDEO:1},readonly:{$:`readOnly`,INPUT:1,TEXTAREA:1},adauctionheaders:{$:`adAuctionHeaders`,IFRAME:1},allowfullscreen:{$:`allowFullscreen`,IFRAME:1},browsingtopics:{$:`browsingTopics`,IMG:1},defaultchecked:{$:`defaultChecked`,INPUT:1},defaultmuted:{$:`defaultMuted`,AUDIO:1,VIDEO:1},defaultselected:{$:`defaultSelected`,OPTION:1},disablepictureinpicture:{$:`disablePictureInPicture`,VIDEO:1},disableremoteplayback:{$:`disableRemotePlayback`,AUDIO:1,VIDEO:1},preservespitch:{$:`preservesPitch`,AUDIO:1,VIDEO:1},shadowrootclonable:{$:`shadowRootClonable`,TEMPLATE:1},shadowrootdelegatesfocus:{$:`shadowRootDelegatesFocus`,TEMPLATE:1},shadowrootserializable:{$:`shadowRootSerializable`,TEMPLATE:1},sharedstoragewritable:{$:`sharedStorageWritable`,IFRAME:1,IMG:1}});function qe(e,t){let n=Ke[e];return typeof n==`object`?n[t]?n.$:void 0:n}var Je=new Set([`beforeinput`,`click`,`dblclick`,`contextmenu`,`focusin`,`focusout`,`input`,`keydown`,`keyup`,`mousedown`,`mousemove`,`mouseout`,`mouseover`,`mouseup`,`pointerdown`,`pointermove`,`pointerout`,`pointerover`,`pointerup`,`touchend`,`touchmove`,`touchstart`]),R={xlink:`http://www.w3.org/1999/xlink`,xml:`http://www.w3.org/XML/1998/namespace`},z=e=>A(()=>e());function Ye(e,t,n){let r=n.length,i=t.length,a=r,o=0,s=0,c=t[i-1].nextSibling,l=null;for(;o<i||s<a;)if(t[o]===n[s])o++,s++;else{for(;t[i-1]===n[a-1];)i--,a--;if(i===o){let t=a<r?s?n[s-1].nextSibling:n[a-s]:c;for(;s<a;)e.insertBefore(n[s++],t)}else if(a===s)for(;o<i;)l&&l.has(t[o])||t[o].remove(),o++;else if(t[o]===n[a-1]&&n[s]===t[i-1]){let r=t[--i].nextSibling;e.insertBefore(n[s++],t[o++].nextSibling),e.insertBefore(n[--a],r),t[i]=n[a]}else{if(!l){l=new Map;let e=s;for(;e<a;)l.set(n[e],e++)}let r=l.get(t[o]);if(r!=null){if(s<r&&r<a){let c=o,u=1,d;for(;++c<i&&c<a&&(d=l.get(t[c]))!=null&&d===r+u;)u++;if(u>r-s){let i=t[o];for(;s<r;)e.insertBefore(n[s++],i)}else e.replaceChild(n[s++],t[o++])}else o++}else t[o++].remove()}}}var Xe=`_$DX_DELEGATE`;function Ze(e,t,n,r={}){let i;return te(r=>{i=r,t===document?e():W(t,e(),!n&&t.firstChild?null:void 0,n)},r.owner),()=>{i(),t.textContent=``}}function B(e,t,n,r){let i,a=()=>{let t=r?document.createElementNS(`http://www.w3.org/1998/Math/MathML`,`template`):document.createElement(`template`);return t.innerHTML=e,n?t.content.firstChild.firstChild:r?t.firstChild:t.content.firstChild},o=t?()=>j(()=>document.importNode(i||=a(),!0)):()=>(i||=a()).cloneNode(!0);return o.cloneNode=o,o}function Qe(e,t=window.document){let n=t[Xe]||(t[Xe]=new Set);for(let r=0,i=e.length;r<i;r++){let i=e[r];n.has(i)||(n.add(i),t.addEventListener(i,dt))}}function V(e,t,n){st(e)||(n==null?e.removeAttribute(t):e.setAttribute(t,n))}function $e(e,t,n,r){st(e)||(r==null?e.removeAttributeNS(t,n):e.setAttributeNS(t,n,r))}function et(e,t,n){st(e)||(n?e.setAttribute(t,``):e.removeAttribute(t))}function H(e,t){st(e)||(t==null?e.removeAttribute(`class`):e.className=t)}function tt(e,t,n,r){if(r)Array.isArray(n)?(e[`$$${t}`]=n[0],e[`$$${t}Data`]=n[1]):e[`$$${t}`]=n;else if(Array.isArray(n)){let r=n[0];e.addEventListener(t,n[0]=t=>r.call(e,n[1],t))}else e.addEventListener(t,n,typeof n!=`function`&&n)}function nt(e,t,n={}){let r=Object.keys(t||{}),i=Object.keys(n),a,o;for(a=0,o=i.length;a<o;a++){let r=i[a];r&&r!==`undefined`&&!t[r]&&(lt(e,r,!1),delete n[r])}for(a=0,o=r.length;a<o;a++){let i=r[a],o=!!t[i];i&&i!==`undefined`&&n[i]!==o&&o&&(lt(e,i,!0),n[i]=o)}return n}function rt(e,t,n){if(!t)return n?V(e,`style`):t;let r=e.style;if(typeof t==`string`)return r.cssText=t;typeof n==`string`&&(r.cssText=n=void 0),n||={},t||={};let i,a;for(a in n)t[a]??r.removeProperty(a),delete n[a];for(a in t)i=t[a],i!==n[a]&&(r.setProperty(a,i),n[a]=i);return n}function it(e,t,n){n==null?e.style.removeProperty(t):e.style.setProperty(t,n)}function at(e,t={},n,r){let i={};return r||O(()=>i.children=ft(e,t.children,i.children)),O(()=>typeof t.ref==`function`&&U(t.ref,e)),O(()=>ot(e,t,n,!0,i,!0)),i}function U(e,t,n){return j(()=>e(t,n))}function W(e,t,n,r){if(n!==void 0&&!r&&(r=[]),typeof t!=`function`)return ft(e,t,r,n);O(r=>ft(e,t(),r,n),r)}function ot(e,t,n,r,i={},a=!1){t||={};for(let r in i)if(!(r in t)){if(r===`children`)continue;i[r]=ut(e,r,null,i[r],n,a,t)}for(let o in t){if(o===`children`){r||ft(e,t.children);continue}let s=t[o];i[o]=ut(e,o,s,i[o],n,a,t)}}function st(e){return!!l.context&&!l.done&&(!e||e.isConnected)}function ct(e){return e.toLowerCase().replace(/-([a-z])/g,(e,t)=>t.toUpperCase())}function lt(e,t,n){let r=t.trim().split(/\s+/);for(let t=0,i=r.length;t<i;t++)e.classList.toggle(r[t],n)}function ut(e,t,n,r,i,a,o){let s,c,l,u,d;if(t===`style`)return rt(e,n,r);if(t===`classList`)return nt(e,n,r);if(n===r)return r;if(t===`ref`)a||n(e);else if(t.slice(0,3)===`on:`){let i=t.slice(3);r&&e.removeEventListener(i,r,typeof r!=`function`&&r),n&&e.addEventListener(i,n,typeof n!=`function`&&n)}else if(t.slice(0,10)===`oncapture:`){let i=t.slice(10);r&&e.removeEventListener(i,r,!0),n&&e.addEventListener(i,n,!0)}else if(t.slice(0,2)===`on`){let i=t.slice(2).toLowerCase(),a=Je.has(i);if(!a&&r){let t=Array.isArray(r)?r[0]:r;e.removeEventListener(i,t)}(a||n)&&(tt(e,i,n,a),a&&Qe([i]))}else if(t.slice(0,5)===`attr:`)V(e,t.slice(5),n);else if(t.slice(0,5)===`bool:`)et(e,t.slice(5),n);else if((d=t.slice(0,5)===`prop:`)||(l=We.has(t))||!i&&((u=qe(t,e.tagName))||(c=Ue.has(t)))||(s=e.nodeName.includes(`-`)||`is`in o)){if(d)t=t.slice(5),c=!0;else if(st(e))return n;t===`class`||t===`className`?H(e,n):s&&!c&&!l?e[ct(t)]=n:(t===`value`||t===`defaultValue`)&&(e.nodeName===`INPUT`||e.nodeName===`TEXTAREA`)?e[u||t]=n??``:e[u||t]=n}else{let r=i&&t.indexOf(`:`)>-1&&R[t.split(`:`)[0]];r?$e(e,r,t,n):V(e,Ge[t]||t,n)}return n}function dt(e){if(l.registry&&l.events&&l.events.find(([t,n])=>n===e))return;let t=e.target,n=`$$${e.type}`,r=e.target,i=e.currentTarget,a=t=>Object.defineProperty(e,"target",{configurable:!0,value:t}),o=()=>{let r=t[n];if(r&&!t.disabled){let i=t[`${n}Data`];if(i===void 0?r.call(t,e):r.call(t,i,e),e.cancelBubble)return}return t.host&&typeof t.host!=`string`&&!t.host._$host&&t.contains(e.target)&&a(t.host),!0},s=()=>{for(;o()&&(t=t._$host||t.parentNode||t.host););};Object.defineProperty(e,"currentTarget",{configurable:!0,get(){return t||document}}),l.registry&&!l.done&&(l.done=_$HY.done=!0);try{if(e.composedPath){let n=e.composedPath();a(n[0]);for(let e=0;e<n.length-2&&(t=n[e],o());e++){if(t._$host){t=t._$host,s();break}if(t.parentNode===i)break}}else s();a(r)}finally{e=t=null}}function ft(e,t,n,r,i){let a=st(e);if(a){!n&&(n=[...e.childNodes]);let t=[];for(let e=0;e<n.length;e++){let r=n[e];r.nodeType===8&&r.data.slice(0,2)===`!$`?r.remove():t.push(r)}n=t}for(;typeof n==`function`;)n=n();if(t===n)return n;let o=typeof t,s=r!==void 0;if(e=s&&n[0]&&n[0].parentNode||e,o===`string`||o===`number`){if(a||o===`number`&&(t=t.toString(),t===n))return n;if(s){let i=n[0];i&&i.nodeType===3?i.data!==t&&(i.data=t):i=document.createTextNode(t),n=ht(e,n,r,i)}else n=n!==``&&typeof n==`string`?e.firstChild.data=t:e.textContent=t}else if(t==null||o===`boolean`){if(a)return n;n=ht(e,n,r)}else if(o===`function`)return O(()=>{let i=t();for(;typeof i==`function`;)i=i();n=ft(e,i,n,r)}),()=>n;else if(Array.isArray(t)){let o=[],c=n&&Array.isArray(n);if(pt(o,t,n,i))return O(()=>n=ft(e,o,n,r,!0)),()=>n;if(a){if(!o.length)return n;if(r===void 0)return n=[...e.childNodes];let t=o[0];if(t.parentNode!==e)return n;let i=[t];for(;(t=t.nextSibling)!==r;)i.push(t);return n=i}if(o.length===0){if(n=ht(e,n,r),s)return n}else c?n.length===0?mt(e,o,r):Ye(e,n,o):(n&&ht(e),mt(e,o));n=o}else if(t.nodeType){if(a&&t.parentNode)return n=s?[t]:t;if(Array.isArray(n)){if(s)return n=ht(e,n,r,t);ht(e,n,null,t)}else n==null||n===``||!e.firstChild?e.appendChild(t):e.replaceChild(t,e.firstChild);n=t}return n}function pt(e,t,n,r){let i=!1;for(let a=0,o=t.length;a<o;a++){let o=t[a],s=n&&n[e.length],c;if(o!=null&&o!==!0&&o!==!1){if((c=typeof o)==`object`&&o.nodeType)e.push(o);else if(Array.isArray(o))i=pt(e,o,s)||i;else if(c===`function`){if(r){for(;typeof o==`function`;)o=o();i=pt(e,Array.isArray(o)?o:[o],Array.isArray(s)?s:[s])||i}else e.push(o),i=!0}else{let t=String(o);s&&s.nodeType===3&&s.data===t?e.push(s):e.push(document.createTextNode(t))}}}return i}function mt(e,t,n=null){for(let r=0,i=t.length;r<i;r++)e.insertBefore(t[r],n)}function ht(e,t,n,r){if(n===void 0)return e.textContent=``;let i=r||document.createTextNode(``);if(t.length){let r=!1;for(let a=t.length-1;a>=0;a--){let o=t[a];if(i!==o){let t=o.parentNode===e;!r&&!a?t?e.replaceChild(i,o):e.insertBefore(i,n):t&&o.remove()}else r=!0}}else e.insertBefore(i,n);return[i]}var G=`http://www.w3.org/2000/svg`;function gt(e,t=!1,n=void 0){return t?document.createElementNS(G,e):document.createElement(e,{is:n})}function _t(e){let{useShadow:t}=e,n=document.createTextNode(``),r=()=>e.mount||document.body,i=oe(),a,o=!!l.context;return k(()=>{o&&(oe().user=o=!1),a||=se(i,()=>A(()=>e.children));let s=r();if(s instanceof HTMLHeadElement){let[e,t]=D(!1);te(t=>W(s,()=>e()?t():a(),null)),M(()=>t(!0))}else{let r=gt(e.isSVG?`g`:`div`,e.isSVG),i=t&&r.attachShadow?r.attachShadow({mode:`open`}):r;Object.defineProperty(r,"_$host",{get(){return n.parentNode},configurable:!0}),W(i,a),s.appendChild(r),e.ref&&e.ref(r),M(()=>s.contains(r)&&s.removeChild(r))}},void 0,{render:!o}),n}var vt=new WeakMap;function yt(e){let t=vt.get(e);if(t)return t;let n=bt(e).catch(t=>{throw vt.delete(e),t});return vt.set(e,n),n}async function bt(e){if(!e.audioWorklet)return console.warn(`AudioWorklet API is not fully supported on this browser.`),console.warn(`The audio sampler requires AudioWorklet support. Please try:`),console.warn(`1. Using Chrome, Firefox, or Edge on desktop`),console.warn(`2. Updating your mobile browser to the latest version`),console.warn(`3. Using a different browser on mobile (Chrome or Firefox)`),{success:!1,loadedPath:`none-worklet-not-supported`,timestamp:new Date().toISOString(),error:`AudioWorklet not supported on this browser`};let t=URL.createObjectURL(new Blob([`var SAMPLE_PLAYER_WORKLET_AUDIOPARAM_DESCRIPTORS = Object.values({
	masterGain: {
		name: "masterGain",
		defaultValue: 1,
		minValue: 0,
		maxValue: 2,
		automationRate: "k-rate"
	},
	pan: {
		name: "pan",
		defaultValue: 0,
		minValue: -1,
		maxValue: 1,
		automationRate: "k-rate"
	},
	playbackRate: {
		name: "playbackRate",
		defaultValue: 1,
		minValue: .1,
		maxValue: 24,
		automationRate: "a-rate"
	},
	detune: {
		name: "detune",
		defaultValue: 0,
		minValue: -4800,
		maxValue: 4800,
		automationRate: "a-rate"
	},
	loopStart: {
		name: "loopStart",
		defaultValue: 0,
		minValue: 0,
		maxValue: 9999,
		automationRate: "a-rate"
	},
	loopEnd: {
		name: "loopEnd",
		defaultValue: 9999,
		minValue: 0,
		maxValue: 9999,
		automationRate: "a-rate"
	},
	trimStart: {
		name: "trimStart",
		defaultValue: 0,
		minValue: 0,
		maxValue: 9999,
		automationRate: "a-rate"
	},
	trimEnd: {
		name: "trimEnd",
		defaultValue: 9999,
		minValue: 0,
		maxValue: 9999,
		automationRate: "a-rate"
	},
	loopDurationDriftAmount: {
		name: "loopDurationDriftAmount",
		defaultValue: 0,
		minValue: 0,
		maxValue: 1,
		automationRate: "k-rate"
	}
});
// src/utils/search/findClosest.ts
var numberValue = (value) => value;
var absoluteDistance = (a, b) => Math.abs(a - b);
/**
* Generic binary search that finds the closest element using a custom comparison function
* @param sortedArray - Array sorted according to the compareValue function
* @param target - Target value to search for
* @param getValue - Function to extract comparison value from array elements (defaults to identity for number arrays)
* @param getDistance - Optional function to calculate distance (defaults to absolute difference)
* @returns The array index of the element which value is closest to the target value
*/
function findClosestIdx(sortedArray, target, direction = "any", getValue = numberValue, getDistance = absoluteDistance) {
	if (sortedArray.length === 0) throw new Error("Array cannot be empty");
	if (sortedArray.length === 1) return 0;
	const targetValue = target;
	const firstValue = getValue(sortedArray[0]);
	const lastValue = getValue(sortedArray[sortedArray.length - 1]);
	if (targetValue <= firstValue) return 0;
	if (targetValue >= lastValue) return sortedArray.length - 1;
	let left = 0;
	let right = sortedArray.length - 1;
	while (left < right - 1) {
		const mid = Math.floor((left + right) / 2);
		const midValue = getValue(sortedArray[mid]);
		if (midValue === targetValue) return mid;
		else if (midValue < targetValue) left = mid;
		else right = mid;
	}
	if (direction === "left") return left;
	if (direction === "right") return right;
	return getDistance(getValue(sortedArray[left]), targetValue) <= getDistance(getValue(sortedArray[right]), targetValue) ? left : right;
}
/**
* Generic binary search that finds the closest element using a custom comparison function
* @param sortedArray - Array sorted according to the compareValue function
* @param target - Target value to search for
* @param getValue - Function to extract comparison value from array elements (defaults to identity for number arrays)
* @param getDistance - Optional function to calculate distance (defaults to absolute difference)
* @returns The array element which value is closest to the target value
*/
function findClosest(sortedArray, target, direction = "any", getValue = numberValue, getDistance = absoluteDistance) {
	return sortedArray[findClosestIdx(sortedArray, target, direction, getValue, getDistance)];
}
// src/worklets/shared/utils/findNearestZeroCrossing.js
/**
* Finds a sample position in an ascending list of zero crossings.
* Between crossings, \`left\` selects the lower crossing, \`right\` the higher,
* and \`any\` the nearest (preferring left on a tie). Positions outside the list
* clamp to its first or last crossing. Returns \`position\` when the list is empty
* or the selected crossing is farther away than \`maxDistance\`.
*
* @param {number[]} zeroCrossings Zero-crossing positions in ascending sample order.
* @param {number} position Target position in samples.
* @param {"left" | "right" | "any"} [direction="any"] Selection direction.
* @param {number | null} [maxDistance=null] Maximum allowed distance in samples.
* @returns {number} The selected crossing, or the unchanged target position.
*/
function findNearestZeroCrossing(zeroCrossings, position, direction = "any", maxDistance = null) {
	if (!zeroCrossings?.length) return position;
	const closestValue = findClosest(zeroCrossings, position, direction);
	return maxDistance !== null && Math.abs(closestValue - position) > maxDistance ? position : closestValue;
}
// src/worklets/shared/dsp/smoothing.js
function onePoleSmoothingCoefficient(timeConstant, sampleRate) {
	return timeConstant > 0 ? -Math.expm1(-1 / sampleRate / timeConstant) : 1;
}
function onePoleSmooth(current, target, coefficient, snapDistance) {
	const next = current + (target - current) * coefficient;
	if (snapDistance === void 0) return next;
	return Math.abs(target - next) > snapDistance ? next : target;
}
// src/worklets/shared/dsp/period-lock-stretch.js
var UNCLEAR_PITCH_PERIOD_MS = 10;
/**
* Jumps by whole pitch periods to keep the read position near the playhead
* while preserving the pitch set by the read rate.
* Periods come from detectPitchPeriods. The caller supplies both positions in source samples.
*/
var PeriodLockStretcher = class {
	#enabled = false;
	#periods = null;
	#hopSamples = 1;
	#unclearPitchPeriod;
	#fadeOutPosition = null;
	#fadeIndex = 0;
	#fadeLength = 0;
	#fadeDirection = 1;
	/** @param {number} contextSampleRate Audio-context sample rate in Hz. */
	constructor(contextSampleRate) {
		this.#unclearPitchPeriod = Math.round(contextSampleRate * (UNCLEAR_PITCH_PERIOD_MS / 1e3));
	}
	/**
	* @param {Float32Array | null} periods Pitch period in samples per hop, 0 where unclear.
	* @param {number} hopSamples Source samples between readings.
	*/
	setPeriods(periods, hopSamples) {
		this.#periods = periods;
		this.#hopSamples = hopSamples;
	}
	get fadeOutPosition() {
		return this.#fadeOutPosition;
	}
	/** Smooth equal-gain fade: heads a whole period apart are strongly correlated. */
	get crossfadeMix() {
		const t = this.#fadeIndex / (this.#fadeLength - 1);
		return t * t * (3 - 2 * t);
	}
	setEnabled(enabled) {
		this.#enabled = enabled;
		this.reset();
	}
	/** Drops the fade head, after the read position has moved. */
	reset() {
		this.#fadeOutPosition = null;
	}
	get canStretch() {
		return this.#enabled && Boolean(this.#periods?.length);
	}
	/**
	* Decides before the current output frame is rendered whether to jump after it.
	* @param {number} readPosition Current read position in the source.
	* @param {number} playheadPosition Position to follow in the source.
	* @param {number} playheadRate Source samples the playhead moves per output frame.
	* @returns {number | null} Position to pass to \`advance\`, or null for no jump.
	*/
	prepareJump(active, readPosition, playheadPosition, direction, readRate, playheadRate, startSamples, endSamples) {
		if (this.#fadeOutPosition !== null) {
			if (!active || readRate === 0 || direction !== this.#fadeDirection || this.#fadeOutPosition < startSamples || this.#fadeOutPosition >= endSamples || readPosition < startSamples || readPosition >= endSamples) this.#fadeOutPosition = null;
			else return null;
		}
		if (!active) return null;
		const period = this.#periodAt(playheadPosition);
		const drift = readPosition - playheadPosition;
		if (Math.abs(drift) <= period) return null;
		const jumpTarget = readPosition + direction * readRate - Math.round(drift / period) * period;
		if (jumpTarget < startSamples || jumpTarget >= endSamples) return null;
		if (readRate !== 0 && readPosition >= startSamples && readPosition < endSamples) {
			const available = direction > 0 ? endSamples - Math.max(readPosition, jumpTarget) : Math.min(readPosition, jumpTarget) - startSamples;
			const jumpInterval = period / Math.abs(readRate - playheadRate);
			this.#fadeLength = Math.min(Math.floor(Math.min(period, jumpInterval) / 2), Math.floor(available / readRate));
			if (this.#fadeLength >= 2) {
				this.#fadeOutPosition = readPosition;
				this.#fadeIndex = 0;
				this.#fadeDirection = direction;
			}
		}
		return jumpTarget;
	}
	advance(readPosition, direction, readRate, jumpTarget) {
		const delta = direction * readRate;
		if (this.#fadeOutPosition !== null) {
			this.#fadeOutPosition += delta;
			if (++this.#fadeIndex >= this.#fadeLength) this.#fadeOutPosition = null;
		}
		return jumpTarget ?? readPosition + delta;
	}
	#periodAt(position) {
		const lastHop = this.#periods.length - 1;
		const hop = Math.max(0, Math.min(lastHop, Math.round(position / this.#hopSamples)));
		return this.#periods[hop] || this.#unclearPitchPeriod;
	}
};
// src/worklets/shared/dsp/region-edge.js
/**
* How far \`position\` has passed the edge it travels toward, or null while inside
* [start, end). Reverse travel leaves only once it is strictly before \`start\`.
* @param {number} position Position in source samples.
* @param {1 | -1} direction 1 forward, -1 reverse.
* @param {number} start Inclusive region start.
* @param {number} end Exclusive region end.
* @returns {number | null}
*/
function edgeOvershoot(position, direction, start, end) {
	const overshoot = direction > 0 ? position - end : start - position;
	return (direction > 0 ? overshoot >= 0 : overshoot > 0) ? overshoot : null;
}
/**
* Phase in a region of \`length\` after leaving an edge by \`overshoot\` and then wrapping
* (\`turns\` false) or turning (\`turns\` true). The overshoot is carried so the loop period
* stays exact. An overshoot of a whole region or more lands on the edge instead.
* @param {number} overshoot Distance past the edge, from \`edgeOvershoot\`.
* @param {1 | -1} direction Travel direction before the edge.
* @param {boolean} turns Whether travel reverses at the edge.
* @param {number} length Length of the region it lands in.
* @returns {number}
*/
function phaseAfterEdge(overshoot, direction, turns, length) {
	const into = overshoot < length ? overshoot : 0;
	return direction > 0 !== turns ? into : length - into;
}
function windowGain(age, length, fadeLength) {
	if (fadeLength <= 0) return 1;
	if (age < fadeLength) return .5 - .5 * Math.cos(Math.PI * age / fadeLength);
	const remaining = length - age;
	if (remaining < fadeLength) return .5 - .5 * Math.cos(Math.PI * remaining / fadeLength);
	return 1;
}
var GrainPool = class {
	/**
	* The main grain follows the playhead. At the final boundary it becomes inactive
	* but still moves silently so the rest of the voice can keep its timing.
	*/
	mainGrain = {
		position: 0,
		active: true
	};
	#grains = Array.from({ length: 12 }, () => ({
		kind: 0,
		position: 0,
		/** Where the grain started reading. */
		start: 0,
		direction: 1,
		rateMultiplier: 1,
		pan: 0,
		/** Source range the grain can be heard in; it fades to silence at either edge. */
		audibleStart: -Infinity,
		audibleEnd: Infinity,
		/** Length and progress: source samples for outgoing grains, output frames for spawned. */
		length: 0,
		progress: 0,
		/** Spawned grains: Hann fade-in and fade-out length. */
		fadeLength: 0,
		/** Outgoing grains: the weight of what plays inside it (0 when it starts, rising to 1). */
		mix: 0,
		/** Spawned grains: the window gain. */
		gain: 0,
		/** Looping spawned grains: reads as \`loopStart + phase\` inside its loop region. */
		loops: false,
		loopStart: 0,
		loopLength: 0,
		/** The direction it wraps in; travelling against it turns at the next edge. */
		loopDirection: 1,
		loopPingPong: false,
		phase: 0,
		/** Edge fade length in source samples; 0 for bare wraps. */
		edgeFadeLength: 0,
		/** The tail read fading out after an edge; \`tailLength\` 0 when there is none. */
		tailPosition: 0,
		tailDirection: 1,
		tailLength: 0,
		tailProgress: 0,
		/** The grain's own weight while its tail fades (0 at the edge, rising to 1). */
		tailMix: 1
	}));
	#size = 0;
	#outgoingCount = 0;
	#spawnedCount = 0;
	/** Number of grains, both kinds. */
	get size() {
		return this.#size;
	}
	/** Number of outgoing grains still fading. */
	get outgoingCount() {
		return this.#outgoingCount;
	}
	/** Number of spawned grains still sounding. */
	get spawnedCount() {
		return this.#spawnedCount;
	}
	/** Nothing left to hear: the main grain has stopped and every grain has finished. */
	get isSilent() {
		return !this.mainGrain.active && this.#size === 0;
	}
	/** Grain \`i\`, oldest first. */
	grain(i) {
		return this.#grains[i];
	}
	/**
	* Starts an outgoing grain where the main grain is now. The caller then relocates
	* the main grain, or stops it with \`endMainGrain()\`.
	* @param {1 | -1} direction The playhead's direction before the edge (differs
	*   from its next direction only for a turn).
	* @param {number} length Fade length in source samples.
	* @param {number} audibleEnd Where that position's loop runs into silence, or Infinity.
	*   Trim can move during the fade; the grain keeps reading what was audible.
	*/
	fadeOut(direction, length, audibleEnd = Infinity) {
		if (length < 1) return;
		if (this.#outgoingCount === 4) this.#remove(this.#oldest(0));
		const grain = this.#add(0, this.mainGrain.position, direction, length);
		grain.audibleEnd = audibleEnd;
		grain.mix = 0;
	}
	/**
	* Starts a spawned grain (Hann fade-in, sustain, Hann fade-out).
	* @param {number} position Starting source position in samples.
	* @param {1 | -1} direction Direction of travel.
	* @param {number} rateMultiplier Multiplier applied to the voice's read rate.
	* @param {number} pan Pan offset in [-1, 1], added to the voice's pan.
	* @param {number} length Total duration in output frames.
	* @param {number} fadeLength Fade-in / fade-out length in output frames.
	* @param {number} [audibleStart=-Infinity] Below this the grain is silent.
	* @param {number} [audibleEnd=Infinity] From this on the grain is silent.
	* @param {{ start: number, length: number, direction: 1 | -1, pingPong: boolean,
	*   edgeFadeLength: number } | null} [loop=null] The loop region to wrap or turn in, read
	*   once: \`direction\` is the one it wraps in, \`edgeFadeLength\` in source samples.
	*/
	spawn(position, direction, rateMultiplier, pan, length, fadeLength, audibleStart = -Infinity, audibleEnd = Infinity, loop = null) {
		if (length < 1 || this.#spawnedCount >= 8) return false;
		const grain = this.#add(1, position, direction, length);
		grain.rateMultiplier = rateMultiplier;
		grain.pan = pan;
		grain.audibleStart = audibleStart;
		grain.audibleEnd = audibleEnd;
		grain.fadeLength = Math.min(Math.max(0, fadeLength), length / 2);
		grain.gain = grain.fadeLength > 0 ? 0 : 1;
		grain.loops = loop !== null && loop.length > 0;
		if (grain.loops) {
			grain.loopStart = loop.start;
			grain.loopLength = loop.length;
			grain.loopDirection = loop.direction;
			grain.loopPingPong = loop.pingPong;
			grain.edgeFadeLength = loop.edgeFadeLength;
			grain.phase = position - loop.start;
		}
		return true;
	}
	/** Stops the main grain at the note's last edge; remaining grains finish fading. */
	endMainGrain() {
		this.mainGrain.active = false;
	}
	/** Outgoing fades count source samples. Spawned windows count output frames. */
	advance(readRate) {
		for (let i = this.#size - 1; i >= 0; i--) {
			const grain = this.#grains[i];
			if (grain.kind === 0) {
				grain.position += grain.direction * readRate;
				grain.progress += readRate;
				if (grain.progress >= grain.length) this.#remove(i);
				else grain.mix = grain.progress / grain.length;
			} else {
				const grainReadRate = readRate * grain.rateMultiplier;
				if (grain.loops) this.#advanceLooping(grain, grainReadRate);
				else grain.position += grain.direction * grainReadRate;
				grain.progress += 1;
				if (grain.progress >= grain.length) this.#remove(i);
				else grain.gain = windowGain(grain.progress, grain.length, grain.fadeLength);
			}
		}
	}
	reset() {
		this.#size = 0;
		this.#outgoingCount = 0;
		this.#spawnedCount = 0;
		this.mainGrain.active = true;
	}
	#advanceLooping(grain, readRate) {
		if (grain.tailLength > 0) {
			grain.tailPosition += grain.tailDirection * readRate;
			grain.tailProgress += readRate;
			if (grain.tailProgress >= grain.tailLength) {
				grain.tailLength = 0;
				grain.tailMix = 1;
			} else grain.tailMix = .5 - .5 * Math.cos(Math.PI * grain.tailProgress / grain.tailLength);
		}
		const direction = grain.direction;
		const length = grain.loopLength;
		grain.phase += direction * readRate;
		const overshoot = edgeOvershoot(grain.phase, direction, 0, length);
		if (overshoot !== null) {
			if (grain.edgeFadeLength >= 1) {
				grain.tailPosition = grain.loopStart + grain.phase;
				grain.tailDirection = direction;
				grain.tailLength = grain.edgeFadeLength;
				grain.tailProgress = 0;
				grain.tailMix = 0;
			}
			const turns = grain.loopPingPong || direction !== grain.loopDirection;
			if (turns) grain.direction = -direction;
			grain.phase = phaseAfterEdge(overshoot, direction, turns, length);
		}
		grain.position = grain.loopStart + grain.phase;
	}
	#add(kind, position, direction, length) {
		const grain = this.#grains[this.#size++];
		if (kind === 0) this.#outgoingCount++;
		else this.#spawnedCount++;
		grain.kind = kind;
		grain.position = position;
		grain.start = position;
		grain.direction = direction;
		grain.rateMultiplier = 1;
		grain.pan = 0;
		grain.audibleStart = -Infinity;
		grain.audibleEnd = Infinity;
		grain.length = length;
		grain.progress = 0;
		grain.loops = false;
		grain.tailLength = 0;
		grain.tailMix = 1;
		return grain;
	}
	#oldest(kind) {
		for (let i = 0; i < this.#size; i++) if (this.#grains[i].kind === kind) return i;
		return -1;
	}
	#remove(i) {
		const grain = this.#grains[i];
		if (grain.kind === 0) this.#outgoingCount--;
		else this.#spawnedCount--;
		for (let j = i; j < this.#size - 1; j++) this.#grains[j] = this.#grains[j + 1];
		this.#grains[this.#size - 1] = grain;
		this.#size--;
	}
};
// src/worklets/processors/play/engine/playback-region.js
var PlaybackRegion = class {
	start = 0;
	length = 0;
	direction = 1;
	isPitchLoop = false;
	baseLength = 0;
	tailEnd = Infinity;
	get end() {
		return this.start + this.length;
	}
	copy(other) {
		this.start = other.start;
		this.length = other.length;
		this.direction = other.direction;
		this.isPitchLoop = other.isPitchLoop;
		this.baseLength = other.baseLength;
		this.tailEnd = other.tailEnd;
	}
	reset() {
		this.start = 0;
		this.length = 0;
		this.direction = 1;
		this.isPitchLoop = false;
		this.baseLength = 0;
		this.tailEnd = Infinity;
	}
};
function isApproaching(position, approachDirection, targetRegion) {
	return approachDirection > 0 ? position < targetRegion.start : position >= targetRegion.end;
}
var Playhead = class {
	/** Bounds at note start, loop entry or the most recent wrap or turn. */
	initialRegion = new PlaybackRegion();
	/** Bounds after any edits that pull the end in. */
	activeRegion = new PlaybackRegion();
	/** The playhead's offset from \`initialRegion.start\`, in source samples. */
	phase = 0;
	/** Stays true until the loop boundary even if looping is switched off. */
	inLoop = false;
	/**
	* True while travelling against the approach direction (reverse loops, or the
	* return half of a ping-pong). Direction = approach, negated when turned.
	*/
	turned = false;
	/** After an edge: whether the playhead turned there. */
	turnedAtEdge = false;
	/** After EDGE_LOOP: whether the loop moved. */
	moved = false;
	/** After an edge: original length of the previous region, used to size the fade. */
	previousRegionLength = 0;
	/** The playhead position in source samples. */
	get position() {
		return this.initialRegion.start + this.phase;
	}
	/** Moves the playhead to \`position\` within the same region. */
	moveTo(position) {
		this.phase = position - this.initialRegion.start;
	}
	advance(direction, playheadRate) {
		this.phase += direction * playheadRate;
	}
	/** Use the trim range and place the playhead at \`position\`. */
	startNote(trimStart, trimEnd, position) {
		this.inLoop = false;
		this.turned = false;
		this.initialRegion.reset();
		this.initialRegion.start = trimStart;
		this.initialRegion.length = trimEnd - trimStart;
		this.initialRegion.baseLength = this.initialRegion.length;
		this.activeRegion.copy(this.initialRegion);
		this.moveTo(position);
	}
	direction(approachDirection) {
		return this.turned ? -approachDirection : approachDirection;
	}
	/**
	* Trim can shorten the active region outside a loop. Inside a loop, only
	* a shorter loop can pull the boundary in before the next wrap or turn.
	*/
	pullEndIn(direction, loopEnabled, trimRange, shrinkLength) {
		const activeRegion = this.activeRegion;
		const end = activeRegion.end;
		if (this.inLoop) {
			if (!loopEnabled || shrinkLength >= activeRegion.length) return;
			if (direction < 0) activeRegion.start = end - shrinkLength;
			activeRegion.length = shrinkLength;
		} else if (direction > 0) {
			if (trimRange.endSamples < end) activeRegion.length = Math.max(0, trimRange.endSamples - activeRegion.start);
		} else if (trimRange.startSamples > activeRegion.start) {
			activeRegion.start = Math.min(trimRange.startSamples, end);
			activeRegion.length = end - activeRegion.start;
		}
	}
	/**
	* Enter the loop once the main grain reaches the target region.
	* The playhead keeps its position relative to the source.
	*/
	enterLoop(readPosition, approachDirection, targetRegion) {
		if (this.inLoop || isApproaching(readPosition, approachDirection, targetRegion)) return false;
		const position = this.position;
		this.#latch(targetRegion);
		this.moveTo(position);
		return true;
	}
	/**
	* Checks the active region boundary at the playhead position once per frame.
	* @returns {number} One of the EDGE_* values.
	*/
	handleBoundary(approachDirection, playheadRate, loopEnabled, loopPingPong, targetRegion, trimRange) {
		const activeRegion = this.activeRegion;
		const position = this.position;
		const direction = this.direction(approachDirection);
		const overshoot = edgeOvershoot(position, direction, activeRegion.start, activeRegion.end);
		this.turnedAtEdge = false;
		this.moved = false;
		if (overshoot === null) return 0;
		this.previousRegionLength = this.initialRegion.length;
		const carried = Math.min(overshoot, playheadRate);
		if (!this.inLoop) return 3;
		if (loopEnabled) {
			const turns = loopPingPong || this.turned !== targetRegion.direction < 0;
			const initialRegion = this.initialRegion;
			this.moved = targetRegion.start !== initialRegion.start && Math.abs(targetRegion.end - initialRegion.end) > 1e-9;
			this.turnedAtEdge = turns;
			if (turns) this.turned = !this.turned;
			this.#latch(targetRegion);
			this.phase = phaseAfterEdge(carried, direction, turns, targetRegion.length);
			return 1;
		}
		const turnsBack = this.turned;
		let landing = position;
		if (turnsBack) {
			landing = activeRegion.start + phaseAfterEdge(carried, direction, true, activeRegion.length);
			this.turnedAtEdge = true;
		}
		this.startNote(trimRange.startSamples, trimRange.endSamples, landing);
		if (turnsBack) return 2;
		return edgeOvershoot(position, direction, trimRange.startSamples, trimRange.endSamples) !== null ? 3 : 0;
	}
	reset() {
		this.inLoop = false;
		this.turned = false;
		this.turnedAtEdge = false;
		this.moved = false;
		this.initialRegion.reset();
		this.activeRegion.reset();
		this.phase = 0;
	}
	#latch(targetRegion) {
		this.inLoop = true;
		this.initialRegion.copy(targetRegion);
		this.activeRegion.copy(targetRegion);
	}
};
// src/utils/music-theory/utils/core-utils.ts
/** Frequency ratio of an interval in semitones (fractional for fine tuning). */
function semitonesToMultiplier(semitones) {
	return 2 ** (semitones / 12);
}
/** Frequency ratio of an interval in cents. */
function centsToMultiplier(cents) {
	return 2 ** (cents / 1200);
}
/** Rate multiplier that plays a source recorded at \`rootMidiNote\` at \`midiNote\`. */
function midiNoteToRateMultiplier(midiNote, rootMidiNote) {
	return semitonesToMultiplier(midiNote - rootMidiNote);
}
/** The MIDI note a rate multiplier plays a source recorded at \`rootMidiNote\` at. */
function rateMultiplierToMidiNote(multiplier, rootMidiNote) {
	return rootMidiNote + 12 * Math.log2(multiplier);
}
/**
* Converts a MIDI note number to frequency in Hz
*/
function midiNoteToFrequency(midiNote, a4Frequency = 440) {
	return a4Frequency * semitonesToMultiplier(midiNote - 69);
}
// src/worklets/shared/dsp/keytrack.js
/**
* Keytrack offset in semitones: the MIDI note's distance from the root, scaled by depth.
* Depth 1 tracks fully, 0 not at all, -1 inverts. Fractional MIDI notes follow glide.
* Targets map the offset into their own domain: linear targets add it (in their units
* per semitone), exponential targets multiply by \`semitonesToMultiplier(offset)\`.
*/
function keytrackSemitones(midiNote, depth, rootMidiNote = 60) {
	return depth * (midiNote - rootMidiNote);
}
// src/worklets/shared/dsp/random.js
/**
* Random offset in [-depth, depth): \`random\` returns values in [0, 1).
* The caller decides when to roll it (note, loop edge, grain) and holds the result.
* Targets map the offset into their own domain, as with \`keytrackSemitones\`.
*/
function randomOffset(random, depth) {
	return depth * (2 * random() - 1);
}
// src/worklets/shared/dsp/source-reader.js
/**
* Sample access contract: every integer index has a defined value. The reader
* owns boundary handling; kernels never clamp, wrap or reflect indices.
* Reads must not allocate. Missing source content is silence.
* @typedef {{ readTap(index: number): number }} SourceReader
*/
var ClampedSourceReader = class {
	/** @param {Float32Array | null} samples */
	constructor(samples = null) {
		this.samples = samples;
	}
	readTap(index) {
		const samples = this.samples;
		if (!samples?.length) return 0;
		const last = samples.length - 1;
		if (index >= 0) return samples[Math.min(index, last)] || 0;
		return 2 * samples[0] - (samples[Math.min(-index, last)] || 0);
	}
};
// src/worklets/shared/dsp/svf-filter.js
var MIN_CUTOFF_HZ = 20;
var MIN_Q = .1;
function maxCutoffForSampleRate(sampleRate) {
	return Math.max(MIN_CUTOFF_HZ, Math.min(sampleRate * .49, sampleRate / 2 - 1e3));
}
var SvfFilter = class {
	#sampleRate;
	#maxCutoffHz;
	#cutoffHz = 0;
	#q = 0;
	#k = 0;
	#a1 = 0;
	#a2 = 0;
	#a3 = 0;
	#ic1eq;
	#ic2eq;
	/**
	* @param {number} sampleRate
	* @param {number} [channelCount=2]
	* @param {{ cutoffHz?: number; q?: number }} [options]
	*/
	constructor(sampleRate, channelCount = 2, options = {}) {
		this.#sampleRate = sampleRate;
		this.#maxCutoffHz = maxCutoffForSampleRate(sampleRate);
		this.#ic1eq = new Float64Array(channelCount);
		this.#ic2eq = new Float64Array(channelCount);
		this.setCutoff(options.cutoffHz ?? this.#maxCutoffHz, options.q ?? Math.SQRT1_2);
	}
	get cutoffHz() {
		return this.#cutoffHz;
	}
	get q() {
		return this.#q;
	}
	/**
	* Updates filter cutoff (Hz) and Q. Recomputes trigonometric coefficients only when
	* the clamped values change.
	*/
	setCutoff(hz, q = this.#q) {
		const safeHz = Number.isFinite(hz) ? Math.max(MIN_CUTOFF_HZ, Math.min(this.#maxCutoffHz, hz)) : this.#maxCutoffHz;
		const safeQ = Number.isFinite(q) ? Math.max(MIN_Q, q) : Math.SQRT1_2;
		if (safeHz === this.#cutoffHz && safeQ === this.#q) return;
		this.#cutoffHz = safeHz;
		this.#q = safeQ;
		const g = Math.tan(Math.PI * safeHz / this.#sampleRate);
		const k = 1 / safeQ;
		const a1 = 1 / (1 + g * (g + k));
		const a2 = g * a1;
		const a3 = g * a2;
		this.#k = k;
		this.#a1 = a1;
		this.#a2 = a2;
		this.#a3 = a3;
	}
	/** Processes one sample through the 2-pole lowpass output for \`channel\`. */
	processLowpass(v0, channel = 0) {
		const ic1 = this.#ic1eq[channel];
		const ic2 = this.#ic2eq[channel];
		const v3 = v0 - ic2;
		const v1 = this.#a1 * ic1 + this.#a2 * v3;
		const v2 = ic2 + this.#a2 * ic1 + this.#a3 * v3;
		this.#ic1eq[channel] = 2 * v1 - ic1;
		this.#ic2eq[channel] = 2 * v2 - ic2;
		return v2;
	}
	/** Processes one sample through the 2-pole highpass output for \`channel\`. */
	processHighpass(v0, channel = 0) {
		const ic1 = this.#ic1eq[channel];
		const ic2 = this.#ic2eq[channel];
		const v3 = v0 - ic2;
		const v1 = this.#a1 * ic1 + this.#a2 * v3;
		const v2 = ic2 + this.#a2 * ic1 + this.#a3 * v3;
		this.#ic1eq[channel] = 2 * v1 - ic1;
		this.#ic2eq[channel] = 2 * v2 - ic2;
		return v0 - this.#k * v1 - v2;
	}
	/** Clears internal integrator state across all channels. */
	reset() {
		this.#ic1eq.fill(0);
		this.#ic2eq.fill(0);
	}
};
// src/constants/defaults/BiquadFilter.ts
/**
* Filter Q shared by every lowpass/highpass in the lib. One value for both so
* pre-FX (voice) and post-FX (bus) filters have the same slope knee and can be
* A/B'd against each other.
*/
var LPF_Q = .666;
var HPF_Q = .666;
/** setTargetAtTime time constant for cutoff moves, shared by voice and bus. */
var CUTOFF_SMOOTHING_SEC = .1;
/** Fallback ceiling when no valid sample rate is available. */
var FALLBACK_MAX_HZ = 2e4;
/**
* Highest cutoff that is safe to set for a given sample rate: Nyquist minus a
* 1 kHz guard band. Falls back to 20 kHz without a usable sample rate.
*/
function maxSafeHz(sampleRate) {
	return sampleRate && sampleRate > 0 ? sampleRate / 2 - 1e3 : FALLBACK_MAX_HZ;
}
/** Clamps a filter cutoff into the safe range for a given sample rate. */
function clampHz(hz, sampleRate) {
	return Math.max(20, Math.min(maxSafeHz(sampleRate), hz));
}
// src/worklets/shared/dsp/breakpoint-envelope.js
var MIN_TENSION = .001;
var BreakpointEnvelope = class {
	#sampleRate;
	#target = 0;
	#linearStep = 0;
	#tensionPerFrame = 0;
	#from = 0;
	#tensionPhase = 1;
	#tensionStep = 1;
	#tensionScale = 0;
	#holding = false;
	#holdSmoothingCoefficient;
	constructor(sampleRate) {
		this.#sampleRate = sampleRate;
		this.shape = null;
		this.timeScale = 1;
		this.value = 0;
		this.released = false;
		this.done = false;
		this.index = 0;
		this.remaining = 0;
		this.#holdSmoothingCoefficient = onePoleSmoothingCoefficient(.01, sampleRate);
	}
	trigger() {
		if (!this.shape) return;
		this.released = false;
		this.done = false;
		this.value = this.shape.points[0].value;
		this.#beginSegment(0);
	}
	/** Holds the current value, then plays the points after \`releasePoint\` at their spacing. */
	release() {
		if (!this.shape || this.released || this.done) return;
		this.released = true;
		this.#beginSegment(this.shape.releasePoint);
	}
	/**
	* Applies a new shape live without a jump: keeps \`index\` in bounds if \`points\` shrank,
	* resumes from the current point if a held sustain no longer applies, and re-aims a
	* running segment at its end point's value over its remaining frames.
	*/
	retarget() {
		const points = this.shape?.points;
		if (!points?.length) return;
		const last = points.length - 1;
		this.index = Math.min(this.index, last);
		if (this.#holding) {
			if (!this.#shouldHold(this.index)) this.#beginSegment(this.index);
			return;
		}
		if (this.remaining === 0) return;
		if (last === 0) {
			this.#beginSegment(0);
			return;
		}
		if (this.index >= last) this.index = last - 1;
		this.#startCurve(points[this.index + 1].value, this.remaining);
	}
	/** Value for the current sample, then advances one sample. */
	next() {
		const value = this.value;
		const held = this.#holding && this.shape?.points[this.index];
		if (held) this.value = onePoleSmooth(this.value, held.value, this.#holdSmoothingCoefficient);
		if (this.remaining > 0) {
			if (this.#tensionPerFrame !== 0) {
				this.#tensionPhase *= this.#tensionStep;
				this.value = this.#from + this.#tensionScale * (1 - this.#tensionPhase);
			} else this.value += this.#linearStep;
			if (--this.remaining === 0) {
				this.value = this.#target;
				this.#beginSegment(this.index + 1);
			}
		}
		return value;
	}
	#shouldHold(index) {
		const { points, mode, sustainPoint } = this.shape;
		return mode.type === "sustain" && !this.released && (index === sustainPoint || index >= points.length - 1);
	}
	#beginSegment(index) {
		const { points, mode } = this.shape;
		const last = points.length - 1;
		this.index = Math.min(index, last);
		this.remaining = 0;
		this.#holding = false;
		if (this.#shouldHold(this.index)) {
			this.#holding = true;
			return;
		}
		if (this.index >= last) {
			if (mode.type === "loop" && !this.released && last > 0) {
				this.value = points[0].value;
				return this.#beginSegment(0);
			}
			this.done = this.released || mode.type === "once" || last === 0;
			return;
		}
		const from = points[this.index];
		const to = points[this.index + 1];
		const frames = Math.max(1, Math.round((to.time - from.time) * this.#sampleRate / this.timeScale));
		const tension = from.tension ?? 0;
		this.#tensionPerFrame = Math.abs(tension) < MIN_TENSION ? 0 : tension / frames;
		this.remaining = frames;
		this.#startCurve(to.value, frames);
	}
	/** Aims the current curve from the current value at \`target\`, \`frames\` from now. */
	#startCurve(target, frames) {
		this.#target = target;
		if (this.#tensionPerFrame !== 0) {
			this.#from = this.value;
			this.#tensionPhase = 1;
			this.#tensionStep = Math.exp(-this.#tensionPerFrame);
			this.#tensionScale = (target - this.value) / (1 - Math.exp(-this.#tensionPerFrame * frames));
		} else this.#linearStep = (target - this.value) / frames;
	}
};
// src/worklets/processors/play/engine/voice-envelopes.js
var ENVELOPE_TARGETS = [
	"gain",
	"detune",
	"pan",
	"filter",
	"loopEnd"
];
var SMOOTHING_SECONDS = .001;
var EnvelopeSlot = class {
	constructor(sampleRate) {
		this.envelope = new BreakpointEnvelope(sampleRate);
		this.config = null;
		this.triggerPending = false;
		this.retargetPending = false;
		this.value = 0;
	}
	get active() {
		return this.config !== null;
	}
};
var VoiceEnvelopes = class {
	#envelopeSlots;
	#smoothingCoefficient;
	constructor(sampleRate) {
		this.#smoothingCoefficient = onePoleSmoothingCoefficient(SMOOTHING_SECONDS, sampleRate);
		this.gain = new EnvelopeSlot(sampleRate);
		this.detune = new EnvelopeSlot(sampleRate);
		this.pan = new EnvelopeSlot(sampleRate);
		this.filter = new EnvelopeSlot(sampleRate);
		this.loopEnd = new EnvelopeSlot(sampleRate);
		this.#envelopeSlots = [
			this.gain,
			this.detune,
			this.pan,
			this.filter,
			this.loopEnd
		];
		this.tuningMultiplier = 1;
	}
	/**
	* Applies a new config live without a jump: the running segment re-aims, a held sustain
	* smooths or resumes if its mode or sustain point changed, and depth/base changes smooth
	* on output. Segment times take effect at the next point; a running note keeps its trigger.
	*/
	set(target, config) {
		if (!ENVELOPE_TARGETS.includes(target)) throw new RangeError(\`Unknown envelope target \${target}\`);
		const slot = this[target];
		slot.config = config ?? null;
		slot.envelope.shape = config?.shape ?? null;
		slot.retargetPending = slot.active;
	}
	/** Starts every active envelope on the next advance(); \`tuningMultiplier\` drives playbackRateSync. */
	trigger(tuningMultiplier = 1) {
		this.tuningMultiplier = tuningMultiplier;
		for (const slot of this.#envelopeSlots) {
			slot.triggerPending = true;
			slot.retargetPending = false;
		}
	}
	/** The gain envelope has played out, so the note can end. */
	get gainDone() {
		return this.gain.active && this.gain.envelope.done;
	}
	/**
	* Advances every active envelope by one output frame. \`loopRegion\` is the last loop region
	* (null before the note's first), \`loopWrapped\` true on the frame after a wrap.
	* \`playheadRate\` is the playhead's source samples per output frame (1 under period stretch).
	* \`inLoop\` is the voice's previous-frame state: loop on and the playhead in or past the
	* loop. Only the loopEnd envelope waits for it. \`released\` is true once the note has been
	* released on the voice clock.
	*/
	advance(playheadRate, loopEnabled, loopWrapped, loopRegion, bufferLength, inLoop, released = false) {
		for (const slot of this.#envelopeSlots) {
			if (!slot.active) continue;
			const { envelope, config } = slot;
			const base = config.base ?? 0;
			const depth = config.depth ?? 1;
			const loopSync = config.loopSync && loopEnabled && config.shape.mode.type === "loop" && !released && (slot.triggerPending || !envelope.released);
			const restart = slot.triggerPending || loopWrapped && loopSync;
			if (slot === this.loopEnd && slot.triggerPending && (!loopEnabled || !inLoop) && !released || restart && loopSync && !loopRegion) slot.value = base + depth * config.shape.points[0].value;
			else {
				envelope.timeScale = (config.timeScale ?? 1) * (loopSync && loopRegion.length > 0 ? bufferLength * playheadRate / loopRegion.length : config.playbackRateSync ? Math.abs(this.tuningMultiplier) : 1);
				if (restart) {
					if (slot.triggerPending) slot.value = base + depth * config.shape.points[0].value;
					slot.triggerPending = false;
					slot.retargetPending = false;
					envelope.trigger();
				} else if (slot.retargetPending) {
					slot.retargetPending = false;
					envelope.retarget();
				}
				if (released) envelope.release();
				slot.value = onePoleSmooth(slot.value, base + depth * envelope.next(), this.#smoothingCoefficient);
			}
		}
	}
};
// src/worklets/shared/utils/compress-utils.ts
var cheapSoftClipSingleSample = (sample, max = .9) => {
	const a = Math.abs(sample);
	if (a <= max) return sample;
	const x = a / max;
	const compressed = x / (1 + x);
	return Math.sign(sample) * max * compressed;
};
/**
*  Basic attenuation compressor for single sample
*  Note: No validation since optimized for real time use
*/
var compressSingleSample = (input, threshold = .75, ratio = 4, limiter = {
	enabled: true,
	type: "soft",
	outputRange: {
		min: -1,
		max: 1
	}
}) => {
	const { min, max } = limiter.outputRange;
	let x = input;
	if (Math.abs(x) > threshold) x = Math.sign(x) * (threshold + (Math.abs(x) - threshold) / ratio);
	if (limiter.enabled) {
		if (limiter.type === "soft") x = cheapSoftClipSingleSample(x, Math.abs(max));
		else if (limiter.type === "hard") x = Math.max(min, Math.min(max, x));
	}
	return x;
};
// src/worklets/processors/delay/DelayBuffer.js
var DelayBuffer = class {
	constructor(maxDelaySamples) {
		this.buffer = new Float32Array(maxDelaySamples);
		this.writePtr = 0;
		this.readPtr = 0;
	}
	write(sample) {
		this.buffer[this.writePtr] = sample;
	}
	read() {
		return this.buffer[this.readPtr];
	}
	updatePointers(delaySamples) {
		this.writePtr = (this.writePtr + 1) % this.buffer.length;
		this.readPtr = (this.writePtr - delaySamples + this.buffer.length) % this.buffer.length;
	}
};
// src/worklets/processors/delay/FeedbackDelay.js
var AUTO_GAIN_THRESHOLD = .8;
var SAFETY_GAIN_COMPENSATION = .2;
var SOFT_LIMITER = {
	enabled: true,
	outputRange: {
		min: -.99,
		max: .99
	},
	type: "soft"
};
var FeedbackDelay = class {
	#lastLowpassFreq = -1;
	#lowpassAlpha = 0;
	#lastHighpassFreq = -1;
	#highpassAlpha = 0;
	#result = {
		outputSample: 0,
		feedbackSample: 0,
		delaySamples: 0
	};
	constructor(sampleRate) {
		this.sampleRate = sampleRate;
		this.buffers = [];
		this.initialized = false;
		this.autoGainEnabled = false;
		this.gainCompensation = SAFETY_GAIN_COMPENSATION;
		this.lowpassStates = [];
		this.highpassStates = [];
		this.highpassInputStates = [];
	}
	initializeBuffers(channelCount) {
		this.buffers = [];
		this.lowpassStates = [];
		this.highpassStates = [];
		this.highpassInputStates = [];
		const maxSamples = Math.floor(this.sampleRate * 2);
		for (let c = 0; c < channelCount; c++) {
			this.buffers[c] = new DelayBuffer(maxSamples);
			this.lowpassStates[c] = 0;
			this.highpassStates[c] = 0;
			this.highpassInputStates[c] = 0;
		}
		this.initialized = true;
	}
	/** Simple one-pole lowpass filter */
	lowpass(input, cutoffFreq, channelIndex) {
		if (cutoffFreq >= this.sampleRate * .4) return input;
		if (cutoffFreq !== this.#lastLowpassFreq) {
			const omega = 2 * Math.PI * cutoffFreq / this.sampleRate;
			const sin = Math.sin(omega);
			this.#lowpassAlpha = Math.max(0, Math.min(.99, sin / (sin + Math.cos(omega))));
			this.#lastLowpassFreq = cutoffFreq;
		}
		const alpha = this.#lowpassAlpha;
		this.lowpassStates[channelIndex] = alpha * input + (1 - alpha) * this.lowpassStates[channelIndex];
		return this.lowpassStates[channelIndex];
	}
	/** Simple one-pole highpass filter */
	highpass(input, cutoffFreq, channelIndex) {
		if (cutoffFreq < 5) return input;
		if (cutoffFreq !== this.#lastHighpassFreq) {
			const omega = 2 * Math.PI * cutoffFreq / this.sampleRate;
			const sin = Math.sin(omega);
			this.#highpassAlpha = Math.max(0, Math.min(.99, sin / (sin + Math.cos(omega))));
			this.#lastHighpassFreq = cutoffFreq;
		}
		const alpha = this.#highpassAlpha;
		const lowpassOutput = alpha * input + (1 - alpha) * this.highpassStates[channelIndex];
		const highpassOutput = input - lowpassOutput;
		this.highpassStates[channelIndex] = lowpassOutput;
		return highpassOutput;
	}
	/** Zeroes delay lines and filter states in place without reallocating buffers. */
	clear() {
		if (!this.initialized) return;
		for (let c = 0; c < this.buffers.length; c++) {
			this.buffers[c].buffer.fill(0);
			this.buffers[c].writePtr = 0;
			this.buffers[c].readPtr = 0;
			this.lowpassStates[c] = 0;
			this.highpassStates[c] = 0;
			this.highpassInputStates[c] = 0;
		}
	}
	process(inputSample, channelIndex, feedbackAmount, delayTime, lowpassFreq = 1e4, highpassFreq = 100) {
		if (!this.initialized) return inputSample;
		const buffer = this.buffers[channelIndex] || this.buffers[0];
		const maxDelaySamples = buffer.buffer.length;
		const delaySamples = Math.max(1, Math.min(maxDelaySamples, Math.floor(this.sampleRate * delayTime)));
		const delayedSample = buffer.read();
		let filteredDelay = this.highpass(delayedSample, highpassFreq, channelIndex);
		filteredDelay = this.lowpass(filteredDelay, lowpassFreq, channelIndex);
		const feedbackSample = feedbackAmount * filteredDelay + inputSample;
		let outputSample = feedbackSample;
		const compressedFeedback = compressSingleSample(feedbackSample, .5, 4, SOFT_LIMITER);
		if (this.autoGainEnabled && feedbackAmount > AUTO_GAIN_THRESHOLD) outputSample = compressedFeedback * (1 - (feedbackAmount - AUTO_GAIN_THRESHOLD) * this.gainCompensation);
		const result = this.#result;
		result.outputSample = outputSample;
		result.feedbackSample = compressedFeedback;
		result.delaySamples = delaySamples;
		return result;
	}
	/** Zero-allocation single-sample process + buffer update; returns the output sample directly. */
	processSample(inputSample, channelIndex, feedbackAmount, delayTime, lowpassFreq = 1e4, highpassFreq = 100) {
		if (!this.initialized) return inputSample;
		const processed = this.process(inputSample, channelIndex, feedbackAmount, delayTime, lowpassFreq, highpassFreq);
		this.updateBuffer(channelIndex, processed.feedbackSample, processed.delaySamples);
		return processed.outputSample;
	}
	updateBuffer(channelIndex, sample, delaySamples) {
		const buffer = this.buffers[channelIndex] || this.buffers[0];
		buffer.write(sample);
		buffer.updatePointers(delaySamples);
	}
	setAutoGain(enabled, compensation = SAFETY_GAIN_COMPENSATION) {
		this.autoGainEnabled = enabled;
		this.gainCompensation = compensation;
	}
};
// src/worklets/processors/play/engine/voice-feedback.js
var AUTO_GAIN_STRENGTH = 2.5;
var MIN_FEEDBACK = .001;
var MIN_DECAY = .15;
var MIN_DELAY_TIME = .00012656238799684143;
var MAX_DELAY_TIME = 2;
var MIN_LOWPASS_HZ = 100;
var MAX_LOWPASS_HZ = 16e3;
var DEFAULT_LOWPASS_HZ = 1e4;
var LOWPASS_SMOOTHING_SEC = .1;
var MIN_PITCH_SCALE = .25;
var MAX_PITCH_SCALE = 4;
var PITCH_SCALE_SMOOTHING_SEC = .25;
var DECAY_FLOOR = .01;
var PARAM_SNAP_EPSILON = 1e-4;
function clamp(value, min, max) {
	return Math.max(min, Math.min(max, value));
}
function mapFeedbackMacro(amount) {
	if (amount <= 0) return 0;
	return MIN_FEEDBACK + .998 * Math.pow(amount, .25);
}
var VoiceFeedback = class {
	#sampleRate;
	#delay;
	#enabled;
	#amountMacro = 0;
	#mappedAmount = 0;
	#decay = 1;
	#lowpassTarget = DEFAULT_LOWPASS_HZ;
	#lowpassSmoothed = DEFAULT_LOWPASS_HZ;
	#lowpassCoeff;
	#pitchScaleTarget = 1;
	#pitchScaleSmoothed = 1;
	#pitchScaleCoeff;
	#midiNote = 60;
	#decayActive = false;
	#decayFinished = false;
	#decayElapsedSeconds = 0;
	#currentDelayTime;
	#effectiveFeedbackAmount = 0;
	constructor(sampleRate, enabled = true) {
		this.#sampleRate = sampleRate;
		this.#enabled = Boolean(enabled);
		this.#delay = new FeedbackDelay(sampleRate);
		this.#delay.setAutoGain(true, AUTO_GAIN_STRENGTH);
		this.#lowpassCoeff = onePoleSmoothingCoefficient(LOWPASS_SMOOTHING_SEC, sampleRate);
		this.#pitchScaleCoeff = onePoleSmoothingCoefficient(PITCH_SCALE_SMOOTHING_SEC, sampleRate);
		this.#currentDelayTime = clamp(1 / midiNoteToFrequency(60), MIN_DELAY_TIME, MAX_DELAY_TIME);
	}
	/** True while enabled in the chain, delay buffers are allocated, and macro amount is above zero. */
	get isActive() {
		return this.#enabled && this.#amountMacro > 0 && this.#delay.initialized;
	}
	/** Enables or disables this stage (matching the voice effect chain) and lazily allocates buffers when needed. */
	setEnabled(enabled) {
		this.#enabled = Boolean(enabled);
		this.#ensureBuffers();
	}
	#ensureBuffers() {
		if (this.#enabled && this.#amountMacro > 0 && !this.#delay.initialized) this.#delay.initializeBuffers(2);
	}
	get currentDelayTime() {
		return this.#currentDelayTime;
	}
	get effectiveFeedbackAmount() {
		return this.#effectiveFeedbackAmount;
	}
	/** Macro amount in [0, 1]. Zero bypasses feedback and avoids buffer allocation until needed. */
	setAmount(amount, isPlaying = false) {
		if (!Number.isFinite(amount)) return;
		const clamped = clamp(amount, 0, 1);
		const wasOff = this.#amountMacro <= 0;
		this.#amountMacro = clamped;
		this.#mappedAmount = mapFeedbackMacro(clamped);
		if (clamped <= 0) {
			this.#effectiveFeedbackAmount = 0;
			this.#decayActive = false;
			this.#decayFinished = false;
			this.#delay.clear();
			return;
		}
		this.#ensureBuffers();
		if (wasOff && isPlaying) {
			this.#decayElapsedSeconds = 0;
			this.#decayActive = true;
			this.#decayFinished = false;
		}
	}
	/** Decay factor in [0, 1], mapped to [0.15, 1]. */
	setDecay(value) {
		if (!Number.isFinite(value)) return;
		const clamped = clamp(value, 0, 1);
		this.#decay = MIN_DECAY + clamped * .85;
	}
	/** Feedback loop lowpass cutoff in Hz (100–16000). */
	setLowpassCutoff(hz, smoothingTime = LOWPASS_SMOOTHING_SEC, isPlaying = false) {
		if (!Number.isFinite(hz) || hz < MIN_LOWPASS_HZ || hz > MAX_LOWPASS_HZ) return;
		this.#lowpassTarget = hz;
		if (!isPlaying || smoothingTime <= 0) {
			this.#lowpassSmoothed = hz;
			this.#lowpassCoeff = 1;
		} else this.#lowpassCoeff = onePoleSmoothingCoefficient(smoothingTime, this.#sampleRate);
	}
	/** Delay multiplier in [0.25, 4]. */
	setPitchScale(scale, smoothingTime = PITCH_SCALE_SMOOTHING_SEC, isPlaying = false) {
		if (!Number.isFinite(scale)) return;
		const clamped = clamp(scale, MIN_PITCH_SCALE, MAX_PITCH_SCALE);
		this.#pitchScaleTarget = clamped;
		if (!isPlaying || smoothingTime <= 0) {
			this.#pitchScaleSmoothed = clamped;
			this.#pitchScaleCoeff = 1;
			this.#updateDelayTime();
		} else this.#pitchScaleCoeff = onePoleSmoothingCoefficient(smoothingTime, this.#sampleRate);
	}
	/** Starts a note: clears stale delay audio and restarts decay. */
	trigger(wasPlaying = false) {
		if (this.isActive) this.#delay.clear();
		if (!wasPlaying) {
			this.#lowpassSmoothed = this.#lowpassTarget;
			this.#pitchScaleSmoothed = this.#pitchScaleTarget;
		}
		this.#decayElapsedSeconds = 0;
		this.#decayActive = this.#amountMacro > 0;
		this.#decayFinished = false;
		this.#updateDelayTime();
	}
	/** Clears delay buffers and decay state; keeps configured parameters across buffer reloads. */
	reset() {
		this.#delay.clear();
		this.#decayActive = false;
		this.#decayFinished = false;
		this.#decayElapsedSeconds = 0;
		this.#effectiveFeedbackAmount = 0;
	}
	#updateDelayTime() {
		const baseDelay = Math.max(MIN_DELAY_TIME, 1 / midiNoteToFrequency(this.#midiNote));
		this.#currentDelayTime = clamp(baseDelay * this.#pitchScaleSmoothed, MIN_DELAY_TIME, MAX_DELAY_TIME);
	}
	/** Follows the voice's (gliding) transposed MIDI note and advances smoothing and decay, once per output frame. */
	advanceFrame(transposedMidiNote) {
		let delayDirty = false;
		if (this.#midiNote !== transposedMidiNote) {
			this.#midiNote = transposedMidiNote;
			delayDirty = true;
		}
		if (this.#pitchScaleSmoothed !== this.#pitchScaleTarget) {
			this.#pitchScaleSmoothed = onePoleSmooth(this.#pitchScaleSmoothed, this.#pitchScaleTarget, this.#pitchScaleCoeff, PARAM_SNAP_EPSILON);
			delayDirty = true;
		}
		if (this.#lowpassSmoothed !== this.#lowpassTarget) this.#lowpassSmoothed = onePoleSmooth(this.#lowpassSmoothed, this.#lowpassTarget, this.#lowpassCoeff, PARAM_SNAP_EPSILON);
		if (delayDirty) this.#updateDelayTime();
		if (!this.isActive) {
			this.#effectiveFeedbackAmount = 0;
			return;
		}
		if (this.#decayFinished) {
			this.#effectiveFeedbackAmount = 0;
			return;
		}
		let effective = this.#mappedAmount;
		if (this.#decayActive) {
			const delayCompensation = Math.min(100, .5 / this.#currentDelayTime);
			const timeConstant = Math.pow(this.#decay, 5) * 1e3 * delayCompensation + .5;
			const decayFactor = Math.exp(-this.#decayElapsedSeconds / timeConstant);
			effective = this.#mappedAmount * decayFactor;
			this.#decayElapsedSeconds += 1 / this.#sampleRate;
			if (effective < DECAY_FLOOR) {
				this.#decayActive = false;
				this.#decayFinished = true;
				effective = 0;
			}
		}
		this.#effectiveFeedbackAmount = effective;
	}
	/** Processes one sample on \`channel\`; bypasses when inactive. */
	processChannel(sample, channel) {
		if (!this.isActive) return sample;
		return this.#delay.processSample(sample, channel, this.#effectiveFeedbackAmount, this.#currentDelayTime, this.#lowpassSmoothed);
	}
};
// src/worklets/shared/dsp/oscillator.js
var TWO_PI = 2 * Math.PI;
var MIN_DUTY_CYCLE = .01;
var MAX_DUTY_CYCLE = .99;
var DEFAULT_DUTY_CYCLE = .5;
/** @typedef {'sine' | 'triangle' | 'sawtooth' | 'square' | 'pulse'} OscillatorWaveform */
var WAVEFORM_SINE = 0;
var WAVEFORM_TRIANGLE = 1;
var WAVEFORM_SAWTOOTH = 2;
var WAVEFORM_SQUARE = 3;
var WAVEFORM_PULSE = 4;
var WAVEFORM_CODES = {
	sine: WAVEFORM_SINE,
	triangle: WAVEFORM_TRIANGLE,
	sawtooth: WAVEFORM_SAWTOOTH,
	square: WAVEFORM_SQUARE,
	pulse: WAVEFORM_PULSE
};
Object.freeze(Object.keys(WAVEFORM_CODES));
/**
* @param {unknown} waveform
* @returns {waveform is OscillatorWaveform}
*/
function isSupportedOscillatorWaveform(waveform) {
	return typeof waveform === "string" && Object.hasOwn(WAVEFORM_CODES, waveform);
}
function polyBlep(phase, dt) {
	if (dt <= 0) return 0;
	if (phase < dt) {
		const x = phase / dt;
		return x + x - x * x - 1;
	}
	if (phase > 1 - dt) {
		const x = (phase - 1) / dt;
		return x * x + x + x + 1;
	}
	return 0;
}
var Oscillator = class {
	#invSampleRate;
	#phase = 0;
	#waveformCode = WAVEFORM_SINE;
	#dutyCycle = DEFAULT_DUTY_CYCLE;
	constructor(sampleRate, options = {}) {
		this.#invSampleRate = 1 / sampleRate;
		this.setWaveform(options.waveform, options.dutyCycle);
	}
	/** Omitting \`dutyCycle\` resets it to the default. */
	setWaveform(waveform, dutyCycle = DEFAULT_DUTY_CYCLE) {
		if (isSupportedOscillatorWaveform(waveform)) this.#waveformCode = WAVEFORM_CODES[waveform];
		if (Number.isFinite(dutyCycle)) this.#dutyCycle = Math.max(MIN_DUTY_CYCLE, Math.min(MAX_DUTY_CYCLE, dutyCycle));
	}
	reset() {
		this.#phase = 0;
	}
	/** Evaluates the current phase in [-1, 1] and advances phase by one frame at \`frequencyHz\`. */
	nextSample(frequencyHz) {
		const dt = Number.isFinite(frequencyHz) && frequencyHz > 0 ? Math.min(frequencyHz * this.#invSampleRate, .499) : 0;
		const t = this.#phase;
		let out;
		switch (this.#waveformCode) {
			case WAVEFORM_SINE:
				out = Math.sin(TWO_PI * t);
				break;
			case WAVEFORM_TRIANGLE:
				if (t < .25) out = 4 * t;
				else if (t < .75) out = 2 - 4 * t;
				else out = 4 * t - 4;
				break;
			case WAVEFORM_SAWTOOTH:
				out = 2 * t - 1 - polyBlep(t, dt);
				break;
			case WAVEFORM_SQUARE:
			case WAVEFORM_PULSE: {
				const d = this.#waveformCode === WAVEFORM_SQUARE ? .5 : this.#dutyCycle;
				const shifted = t >= d ? t - d : t - d + 1;
				out = (t < d ? 1 : -1) + polyBlep(t, dt) - polyBlep(shifted, dt);
				break;
			}
			default: out = 0;
		}
		let nextPhase = t + dt;
		if (nextPhase >= 1) nextPhase -= 1;
		this.#phase = nextPhase;
		return out > 1 ? 1 : out < -1 ? -1 : out;
	}
};
// src/worklets/processors/play/engine/voice-am.js
var MAX_AM_DEPTH = .95;
var DEPTH_SMOOTHING_SEC = .005;
var DEPTH_SNAP_EPSILON = 1e-5;
var VoiceAm = class {
	#maxHz;
	#oscillator;
	#depthCoeff;
	#depthTarget = 0;
	#depthSmoothed = 0;
	#semitoneOffset = 0;
	#midiNote = 60;
	#currentFrequencyHz;
	#currentGain = 1;
	constructor(sampleRate) {
		this.#maxHz = maxSafeHz(sampleRate);
		this.#oscillator = new Oscillator(sampleRate);
		this.#depthCoeff = onePoleSmoothingCoefficient(DEPTH_SMOOTHING_SEC, sampleRate);
		this.#currentFrequencyHz = this.#computeFrequencyHz();
	}
	/** True while modulation depth is non-zero (or still smoothing down to zero). */
	get isActive() {
		return this.#depthTarget > 0 || this.#depthSmoothed > 0;
	}
	get currentFrequencyHz() {
		return this.#currentFrequencyHz;
	}
	/** Normalized depth in [0, 1], mapped to [0, 0.95]. Zero bypasses AM. */
	setDepth(depth, isPlaying = false) {
		if (!Number.isFinite(depth)) return;
		const mapped = Math.max(0, Math.min(1, depth)) * MAX_AM_DEPTH;
		this.#depthTarget = mapped;
		if (!isPlaying) this.#depthSmoothed = mapped;
	}
	/** Octave offset added to the voice's transposed MIDI note; jumps at once (the phase stays continuous). */
	setOctaveOffset(octaves) {
		if (!Number.isFinite(octaves)) return;
		this.#semitoneOffset = octaves * 12;
		this.#currentFrequencyHz = this.#computeFrequencyHz();
	}
	/** Sets the oscillator waveform (\`sine\`, \`triangle\`, \`sawtooth\`, \`square\`, \`pulse\`) and optional duty cycle. */
	setWaveform(waveform, dutyCycle) {
		this.#oscillator.setWaveform(waveform, dutyCycle);
	}
	/** Starts a note: snaps the smoothed depth when starting from idle. */
	trigger(wasPlaying = false) {
		if (!wasPlaying) this.#depthSmoothed = this.#depthTarget;
	}
	/** Resets oscillator phase and snaps the smoothed depth; keeps configured parameters across buffer reloads. */
	reset() {
		this.#oscillator.reset();
		this.#depthSmoothed = this.#depthTarget;
	}
	#computeFrequencyHz() {
		const hz = midiNoteToFrequency(this.#midiNote + this.#semitoneOffset);
		return Math.min(hz, this.#maxHz);
	}
	/** Follows the voice's (gliding) transposed MIDI note and advances smoothing and phase, once per output frame. */
	advanceFrame(transposedMidiNote) {
		if (this.#depthSmoothed !== this.#depthTarget) this.#depthSmoothed = onePoleSmooth(this.#depthSmoothed, this.#depthTarget, this.#depthCoeff, DEPTH_SNAP_EPSILON);
		if (!this.isActive) return;
		if (this.#midiNote !== transposedMidiNote) {
			this.#midiNote = transposedMidiNote;
			this.#currentFrequencyHz = this.#computeFrequencyHz();
		}
		const halfDepth = this.#depthSmoothed * .5;
		const osc = this.#oscillator.nextSample(this.#currentFrequencyHz);
		this.#currentGain = 1 - halfDepth + halfDepth * osc;
	}
	/** Applies the current frame's AM gain to one channel sample; bypasses when inactive. */
	processChannel(sample) {
		if (!this.isActive) return sample;
		return sample * this.#currentGain;
	}
};
// src/worklets/shared/dsp/interpolation-kernels.js
var SINC_ZERO_CROSSINGS = 8;
var SINC_CUTOFF = .9;
var SINC_MAX_RATE = 8;
var SINC_TABLE_RESOLUTION = 512;
var SINC_TABLE = /* @__PURE__ */ new Float32Array(4098);
for (let i = 0; i < SINC_TABLE.length; i++) {
	const u = i / SINC_TABLE_RESOLUTION;
	const w = Math.min(1, u / SINC_ZERO_CROSSINGS);
	const window = .42 + .5 * Math.cos(Math.PI * w) + .08 * Math.cos(2 * Math.PI * w);
	SINC_TABLE[i] = u === 0 ? 1 : window * Math.sin(Math.PI * u) / (Math.PI * u);
}
/** @param {import('./source-reader.js').SourceReader} source */
function readLinear(source, position) {
	const index = Math.floor(position);
	const a = source.readTap(index);
	const b = source.readTap(index + 1);
	return a + (position - index) * (b - a);
}
/** @param {import('./source-reader.js').SourceReader} source */
function readHermite(source, position) {
	const index = Math.floor(position);
	const t = position - index;
	const xm1 = source.readTap(index - 1);
	const x0 = source.readTap(index);
	const x1 = source.readTap(index + 1);
	const x2 = source.readTap(index + 2);
	const c1 = .5 * (x1 - xm1);
	const c2 = xm1 - 2.5 * x0 + 2 * x1 - .5 * x2;
	return (((.5 * (x2 - xm1) + 1.5 * (x0 - x1)) * t + c2) * t + c1) * t + x0;
}
var SincKernel = class {
	#weights = new Float64Array(Math.floor(128 / SINC_CUTOFF) + 1);
	#position = NaN;
	#rate = NaN;
	#firstIndex = 0;
	#tapCount = 0;
	#weightSum = 0;
	/** @param {import('./source-reader.js').SourceReader} source */
	read(source, position, rate) {
		const weights = this.#weights;
		if (position === this.#position && rate === this.#rate) {
			const firstIndex = this.#firstIndex;
			const tapCount = this.#tapCount;
			const weightSum = this.#weightSum;
			let sum = 0;
			for (let tap = 0; tap < tapCount; tap++) sum += weights[tap] * source.readTap(firstIndex + tap);
			return weightSum === 0 ? 0 : sum / weightSum;
		}
		const cutoff = SINC_CUTOFF / Math.min(Math.max(rate, 1), SINC_MAX_RATE);
		const halfWidth = SINC_ZERO_CROSSINGS / cutoff;
		const firstIndex = Math.ceil(position - halfWidth);
		const tapCount = Math.floor(position + halfWidth) - firstIndex + 1;
		let sum = 0;
		let weightSum = 0;
		for (let tap = 0; tap < tapCount; tap++) {
			const index = firstIndex + tap;
			const tablePosition = Math.abs(position - index) * cutoff * SINC_TABLE_RESOLUTION;
			const tableIndex = Math.floor(tablePosition);
			const a = SINC_TABLE[tableIndex];
			const weight = a + (tablePosition - tableIndex) * (SINC_TABLE[tableIndex + 1] - a);
			weights[tap] = weight;
			sum += weight * source.readTap(index);
			weightSum += weight;
		}
		this.#position = position;
		this.#rate = rate;
		this.#firstIndex = firstIndex;
		this.#tapCount = tapCount;
		this.#weightSum = weightSum;
		return weightSum === 0 ? 0 : sum / weightSum;
	}
};
/** @typedef {'linear' | 'hermite' | 'sinc'} InterpolationMode */
/**
* @param {InterpolationMode} mode
* @param {import('./source-reader.js').SourceReader} source
* @param {number} position Fractional position in source samples.
* @param {number} rate Nonnegative source samples per output frame.
* @param {SincKernel} sincKernel Reusable weight cache.
*/
function readSource(mode, source, position, rate, sincKernel) {
	if (mode === "sinc") return sincKernel.read(source, position, rate);
	if (mode === "linear") return readLinear(source, position);
	return readHermite(source, position);
}
// src/worklets/processors/play/engine/loop-length.js
function isInQuantizationRange(length, periods) {
	return !!periods?.length && length >= 1 && length <= periods.at(-1);
}
function quantizeLoopLength(length, periods) {
	if (!isInQuantizationRange(length, periods)) return length;
	let best = periods[0];
	let distance = Math.abs(best - length);
	for (let i = 1; i < periods.length; i++) {
		const candidateDistance = Math.abs(periods[i] - length);
		if (candidateDistance < distance) {
			best = periods[i];
			distance = candidateDistance;
		}
	}
	return best;
}
function driftRollInterval(duration, pitchCutoff) {
	return Math.max(1, Math.floor(pitchCutoff / duration));
}
function driftLoopEnd(loopStart, loopEnd, duration, driftOctaves, playbackEnd) {
	const drift = Math.round(duration * (2 ** driftOctaves - 1));
	const maxEnd = Math.max(playbackEnd, loopEnd);
	return Math.max(loopStart + 1, Math.min(maxEnd, loopEnd + drift));
}
// src/worklets/processors/play/engine/pitch-loop-glide.js
var LOG_LENGTH_SNAP_DISTANCE = 1e-4;
var POSITION_SNAP_DISTANCE = 1e-6;
var PitchLoopGlide = class {
	#sampleRate;
	#lengthCoefficient;
	#positionCoefficient;
	#logLength = null;
	#start = null;
	lengthGliding = false;
	positionGliding = false;
	constructor(sampleRate, lengthSeconds = 0, positionSeconds = 0) {
		this.#sampleRate = sampleRate;
		this.#lengthCoefficient = onePoleSmoothingCoefficient(lengthSeconds, sampleRate);
		this.#positionCoefficient = onePoleSmoothingCoefficient(positionSeconds, sampleRate);
	}
	get isGliding() {
		return this.lengthGliding || this.positionGliding;
	}
	/** Whether length changes glide; when false they jump. */
	get glidesLength() {
		return this.#lengthCoefficient !== 1;
	}
	get start() {
		return this.#start;
	}
	setLengthGlide(seconds) {
		if (!Number.isFinite(seconds) || seconds < 0) return;
		this.#lengthCoefficient = onePoleSmoothingCoefficient(seconds, this.#sampleRate);
	}
	setPositionGlide(seconds) {
		if (!Number.isFinite(seconds) || seconds < 0) return;
		this.#positionCoefficient = onePoleSmoothingCoefficient(seconds, this.#sampleRate);
	}
	reset() {
		this.#logLength = null;
		this.#start = null;
		this.lengthGliding = false;
		this.positionGliding = false;
	}
	seedTimeLoop(start, length) {
		this.lengthGliding = false;
		this.#logLength = length > 0 ? Math.log(length) : null;
		this.positionGliding = false;
		this.#start = start;
	}
	glideLength(targetLength, trimLength, loopEnabled) {
		const fittedTarget = Math.min(targetLength, trimLength);
		this.lengthGliding = false;
		if (!loopEnabled || fittedTarget <= 0) {
			this.#logLength = fittedTarget > 0 ? Math.log(fittedTarget) : null;
			return fittedTarget;
		}
		if (this.#logLength !== null && trimLength > 0) {
			const maxLog = Math.log(trimLength);
			if (this.#logLength > maxLog) this.#logLength = maxLog;
		}
		const logTarget = Math.log(fittedTarget);
		if (this.#logLength === null || this.#lengthCoefficient === 1) {
			this.#logLength = logTarget;
			return fittedTarget;
		}
		this.#logLength = onePoleSmooth(this.#logLength, logTarget, this.#lengthCoefficient, LOG_LENGTH_SNAP_DISTANCE);
		this.lengthGliding = this.#logLength !== logTarget;
		return this.lengthGliding ? Math.min(Math.exp(this.#logLength), trimLength) : fittedTarget;
	}
	glidePosition(targetStart, trimStart, maxStart, loopEnabled, lengthUnchanged) {
		if (this.#start !== null) this.#start = Math.min(Math.max(this.#start, trimStart), maxStart);
		this.positionGliding = false;
		if (!loopEnabled || !lengthUnchanged || this.#start === null || this.#positionCoefficient === 1) {
			this.#start = targetStart;
			return targetStart;
		}
		this.#start = onePoleSmooth(this.#start, targetStart, this.#positionCoefficient, POSITION_SNAP_DISTANCE);
		this.positionGliding = this.#start !== targetStart;
		return this.#start;
	}
};
// src/worklets/processors/play/engine/sample-player-voice.js
var TUNING_SNAP_SEMITONES = 1e-6;
var CUTOFF_SNAP_HZ = .001;
var EFFECT_HPF = 1;
var EFFECT_LPF = 2;
var EFFECT_FEEDBACK = 3;
var EFFECT_AM = 4;
var EFFECT_STAGE_CODES = {
	hpf: EFFECT_HPF,
	lpf: EFFECT_LPF,
	feedback: EFFECT_FEEDBACK,
	am: EFFECT_AM
};
var MAX_EFFECT_STAGES = 4;
var DEFAULT_PITCH_CUTOFF_SECONDS = 1 / 32.703;
var LOOP_CROSSFADE_SAMPLES = 256;
var GRAIN_LOOP_CROSSFADE_SECONDS = .012;
var LOOP_MOVE_CROSSFADE_SECONDS = .02;
var LOOP_TURN_CROSSFADE = true;
var TAIL_FADE_SAMPLES = 64;
var STOP_FADE_FRAMES = 64;
var START_FADE_FRAMES = 16;
var PAN_DRIFT_SMOOTHING_SECONDS = .02;
var SPAWNED_GRAIN_MAX_PITCH_SEMITONES = 24;
var SPAWNED_GRAIN_MAX_DETUNE_CENTS = 50;
var SPAWN_GAP_RANDOM = .5;
var PITCH_LOOP_DRIFT_OCTAVES = 2 / 12;
var TIME_LOOP_DRIFT_OCTAVES = 1;
var GRAIN_MIX_SMOOTHING_SECONDS = .02;
function smoothMixGain(value, target, coefficient) {
	const next = onePoleSmooth(value, target, coefficient);
	return Math.abs(target - next) < 1e-6 ? target : next;
}
function audibleGain(position, audibleStart, audibleEnd) {
	if (audibleStart === -Infinity && audibleEnd === Infinity) return 1;
	const distance = Math.min(position - audibleStart, audibleEnd - position);
	return Math.max(0, Math.min(1, distance / TAIL_FADE_SAMPLES));
}
function panGain(channel, numChannels, pan) {
	if (numChannels !== 2) return 1;
	return channel === 0 ? 1 - Math.max(0, pan) : 1 - Math.max(0, -pan);
}
function spawnedGrainPower(shape, spread) {
	const steps = 64;
	let windowPower = 0;
	let panPower = 0;
	for (let i = 0; i < steps; i++) {
		const t = (i + .5) / steps;
		windowPower += windowGain(t, 1, shape / 2) ** 2;
		const pan = (2 * t - 1) * spread;
		panPower += (panGain(0, 2, pan) ** 2 + panGain(1, 2, pan) ** 2) / 2;
	}
	return windowPower / steps * (panPower / steps);
}
/**
* Resolves two raw points into an ordered range inside [lo, hi], at least
* \`minLength\` long (or as long as the bounds allow). Points arrive raw from the
* main thread, so either may be set first and they may be equal.
*/
var resolvedRange = [0, 0];
function resolveRange(a, b, lo, hi, minLength) {
	let start = Math.min(Math.max(Math.min(a, b), lo), hi);
	let end = Math.min(Math.max(Math.max(a, b), lo), hi);
	if (end - start < minLength) {
		end = Math.min(start + minLength, hi);
		start = Math.max(lo, end - minLength);
	}
	resolvedRange[0] = start;
	resolvedRange[1] = end;
	return resolvedRange;
}
function hasSameValues(fields, other) {
	for (const key in fields) if (fields[key] !== other[key]) return false;
	return true;
}
var SamplePlayerVoice = class {
	#loopDriftEdgeCount = 0;
	#driftPending = true;
	#random;
	#postMessage;
	#panDriftEnabled;
	#panDriftCoefficient;
	#tuningMidiNoteTarget;
	#tuningCoefficient;
	#transposedMidiNote;
	#transposedMidiNoteTarget;
	#transposedCoefficient;
	#velocityGain;
	#pendingRetunes;
	#targetRegion;
	#playhead;
	#keytrackLoopAmount;
	#playheadRateMultiplier = 1;
	#pitchLoopGlide;
	#positionParams;
	#trimRange;
	#previousRequestedLoop;
	#trimMessage;
	#loopMessage;
	#positionMessage;
	#mixInputCount;
	#idleLoopInputs;
	#idleLoopKey;
	#idleLoopPostTime;
	#loopQuantizePeriods;
	#zeroCrossings;
	#postedRanges;
	#grainsPostTime;
	#postedGrainCount;
	#needsStartPosition;
	#inLoop;
	#previousPlayheadRate;
	#currentLoopDrift;
	#currentPanDrift;
	#smoothedPanDrift;
	#released;
	#loopReleased;
	#stopFadeFrames;
	#constantFlags;
	#grainMix;
	#grainSeconds;
	#grainStartRandom;
	#grainDensity;
	#grainShape;
	#spawnCountdown;
	#grainLoop;
	#grainPitchSemitones;
	#grainDetuneCents;
	#grainSpread;
	#spawnedGrainPower;
	#grainLoopRegion;
	#mainGrainMixGain;
	#grainMixGain;
	#grainMixCoefficient;
	#loopShrinkLength;
	#stretching;
	#effectChain;
	#effectCount;
	#hasHpf;
	#hasLpf;
	#hasFeedback;
	#hasAm;
	#hpf;
	#lpf;
	#feedback;
	#am;
	#hpfCutoffTarget;
	#hpfCutoffSmoothed;
	#hpfCutoffCoefficient;
	#lpfCutoffTarget;
	#lpfCutoffSmoothed;
	#lpfCutoffCoefficient;
	/**
	* @param {Object} options
	* @param {number} options.sampleRate - Context sample rate
	* @param {() => number} options.random - Random values in [0, 1)
	* @param {(message: Object) => void} options.postMessage - Receives outgoing messages
	*/
	constructor({ sampleRate, random, postMessage }) {
		this.sampleRate = sampleRate;
		this.#random = random;
		this.#postMessage = postMessage;
		this.buffer = null;
		this.loopEnabled = false;
		this.playbackDirection = "forward";
		this.startFromLoop = false;
		this.loopUntilRelease = false;
		this.#panDriftEnabled = true;
		this.#panDriftCoefficient = onePoleSmoothingCoefficient(PAN_DRIFT_SMOOTHING_SECONDS, sampleRate);
		this.reportPlayheadPosition = false;
		this.tuningMidiNote = 60;
		this.tuningMultiplier = 1;
		this.#tuningMidiNoteTarget = 60;
		this.#tuningCoefficient = 1;
		this.#transposedMidiNote = 60;
		this.#transposedMidiNoteTarget = 60;
		this.#transposedCoefficient = 1;
		this.#velocityGain = 1;
		this.#pendingRetunes = [];
		this.envelopes = new VoiceEnvelopes(sampleRate);
		/** @type {import('@/worklets/shared/dsp/interpolation-kernels.js').InterpolationMode} */
		this.interpolation = "hermite";
		this.enableEdgeFades = true;
		this.grains = new GrainPool();
		this.#grainMix = 0;
		this.#grainSeconds = .1;
		this.#grainStartRandom = 0;
		this.#grainDensity = 1;
		this.#grainShape = 0;
		this.#spawnCountdown = 0;
		this.#grainLoop = false;
		this.#grainPitchSemitones = 0;
		this.#grainDetuneCents = 0;
		this.#grainSpread = 0;
		this.#spawnedGrainPower = spawnedGrainPower(this.#grainShape, this.#grainSpread);
		this.#grainMixCoefficient = onePoleSmoothingCoefficient(GRAIN_MIX_SMOOTHING_SECONDS, sampleRate);
		this.#grainLoopRegion = {
			start: 0,
			length: 0,
			direction: 1,
			pingPong: false,
			edgeFadeLength: 0
		};
		this.#targetRegion = new PlaybackRegion();
		this.#playhead = new Playhead();
		this.loopPingPong = false;
		this.#keytrackLoopAmount = 0;
		this.timestretch = new PeriodLockStretcher(sampleRate);
		this.#pitchLoopGlide = new PitchLoopGlide(sampleRate, 0, 0);
		this.#positionParams = {
			trimStartSamples: 0,
			trimEndSamples: 0,
			loopStartSamples: 0,
			loopEndSamples: 0
		};
		this.#trimRange = {
			startSamples: 0,
			endSamples: 0,
			inverted: false
		};
		this.#previousRequestedLoop = {
			start: null,
			end: null,
			endOffset: 0
		};
		this.#trimMessage = {
			type: "trim:range",
			trimStart: 0,
			trimEnd: 0,
			inverted: false
		};
		this.#loopMessage = {
			type: "loop:range",
			loopStart: 0,
			loopEnd: 0,
			isInPitchLoop: false,
			loopMode: "forward"
		};
		this.#positionMessage = {
			type: "voice:position",
			position: 0
		};
		this.mixInputs = Array.from({ length: 22 }, () => ({
			position: 0,
			gain: 1,
			rateMultiplier: 1,
			pan: 0,
			source: new ClampedSourceReader(),
			sincKernel: new SincKernel()
		}));
		this.#mixInputCount = 0;
		this.#idleLoopInputs = [];
		this.#idleLoopKey = [];
		this.#effectChain = new Int8Array(MAX_EFFECT_STAGES);
		this.#effectCount = 0;
		this.#hasHpf = false;
		this.#hasLpf = false;
		this.#hasFeedback = false;
		this.#hasAm = false;
		const defaultMaxHz = maxSafeHz(sampleRate);
		this.#hpf = new SvfFilter(sampleRate, 2, {
			cutoffHz: 20,
			q: HPF_Q
		});
		this.#lpf = new SvfFilter(sampleRate, 2, {
			cutoffHz: defaultMaxHz,
			q: LPF_Q
		});
		this.#feedback = new VoiceFeedback(sampleRate, false);
		this.#am = new VoiceAm(sampleRate);
		this.#hpfCutoffTarget = 20;
		this.#hpfCutoffSmoothed = 20;
		this.#hpfCutoffCoefficient = onePoleSmoothingCoefficient(CUTOFF_SMOOTHING_SEC, sampleRate);
		this.#lpfCutoffTarget = defaultMaxHz;
		this.#lpfCutoffSmoothed = defaultMaxHz;
		this.#lpfCutoffCoefficient = onePoleSmoothingCoefficient(CUTOFF_SMOOTHING_SEC, sampleRate);
		this.reset();
	}
	/**
	* Display and tests follow the main grain. During timestretch its read
	* position can differ from the playhead position.
	*/
	get playheadPosition() {
		return this.grains.mainGrain.position;
	}
	#moveTo(position) {
		this.#playhead.moveTo(position);
		this.grains.mainGrain.position = position;
	}
	get minRangeSamples() {
		return Math.min(this.sampleRate / 523.25, this.#loopQuantizePeriods?.[0] ?? Infinity);
	}
	get pitchCutoff() {
		return this.#loopQuantizePeriods?.at(-1) ?? Math.floor(this.sampleRate * DEFAULT_PITCH_CUTOFF_SECONDS);
	}
	get canRender() {
		return this.isPlaying && !!this.buffer?.[0]?.length;
	}
	setLoopQuantizePeriods(seconds) {
		this.#loopQuantizePeriods = seconds.map((value) => value * this.sampleRate).sort((a, b) => a - b);
	}
	setBuffer(buffer) {
		if (this.isPlaying) this.#halt();
		this.reset();
		for (const input of this.mixInputs) input.source.samples = null;
		this.#zeroCrossings = [];
		this.timestretch.setPeriods(null, 1);
		this.buffer = buffer ?? null;
	}
	setZeroCrossings(zeroCrossings) {
		this.#zeroCrossings = (zeroCrossings || []).map((timeSec) => timeSec * this.sampleRate);
	}
	setPitchPeriods(periods, hopSamples) {
		this.timestretch.setPeriods(periods, hopSamples);
	}
	/**
	* \`options.tuningMidiNote\` is the MIDI note to play the source at (the source's own
	* pitch at \`DEFAULT_ROOT_MIDI_NOTE\`). It glides there from \`glideFromTuningMidiNote\`,
	* in semitones, with a \`glideSeconds\` time constant (as setTargetAtTime on detune).
	* \`velocity\` is 0-127.
	*/
	start(triggerId, timestamp, options = {}) {
		const { tuningMidiNote = 60, transposedMidiNote = tuningMidiNote, velocity = 127, glideFromTuningMidiNote, glideFromTransposedMidiNote = glideFromTuningMidiNote, glideSeconds = 0 } = options;
		this.#tuningMidiNoteTarget = tuningMidiNote;
		this.#setTuningMidiNote(glideSeconds > 0 && glideFromTuningMidiNote !== void 0 ? glideFromTuningMidiNote : tuningMidiNote);
		this.#tuningCoefficient = onePoleSmoothingCoefficient(glideSeconds, this.sampleRate);
		this.#transposedMidiNoteTarget = transposedMidiNote;
		this.#transposedMidiNote = glideSeconds > 0 && glideFromTransposedMidiNote !== void 0 ? glideFromTransposedMidiNote : transposedMidiNote;
		this.#transposedCoefficient = this.#tuningCoefficient;
		this.#pendingRetunes.length = 0;
		this.#velocityGain = Math.max(0, Math.min(1, velocity / 127));
		const wasPlaying = this.isPlaying;
		this.isPlaying = true;
		this.triggerId = triggerId;
		this.#hpf.reset();
		this.#lpf.reset();
		this.#feedback.trigger(wasPlaying);
		this.#am.trigger(wasPlaying);
		if (!wasPlaying) {
			this.#hpfCutoffSmoothed = this.#hpfCutoffTarget;
			this.#lpfCutoffSmoothed = this.#lpfCutoffTarget;
		}
		this.#resetNoteLoop();
		this.#postedRanges = {};
		this.#grainsPostTime = -1;
		this.#postedGrainCount = 0;
		this.#moveTo(0);
		this.#needsStartPosition = true;
		this.pendingStartFrame = timestamp ? Math.round(timestamp * this.sampleRate) : 0;
		this.startFadeFrames = 0;
		this.#clearStop();
		this.envelopes.trigger(midiNoteToRateMultiplier(tuningMidiNote, 60));
	}
	/**
	* Retunes the sounding note at \`timestamp\`, gliding in semitones with a \`glideSeconds\` time constant.
	* When \`transposedMidiNote\` is given, pitch-following voice effects (feedback, AM) retune with it.
	*/
	setTuningMidiNote(timestamp, tuningMidiNote, glideSeconds = 0, transposedMidiNote) {
		this.#pendingRetunes.push({
			frame: timestamp ? Math.round(timestamp * this.sampleRate) : 0,
			tuningMidiNote,
			coefficient: onePoleSmoothingCoefficient(glideSeconds, this.sampleRate),
			transposedMidiNote
		});
		this.#pendingRetunes.sort((a, b) => a.frame - b.frame);
	}
	#setTuningMidiNote(tuningMidiNote) {
		this.tuningMidiNote = tuningMidiNote;
		this.tuningMultiplier = midiNoteToRateMultiplier(tuningMidiNote, 60);
	}
	get #isReleasing() {
		return this.#released || this.pendingReleaseFrame !== null;
	}
	/** Routes an envelope config to its target, or clears it with null. */
	setEnvelope(target, config) {
		const endsRelease = target === "gain" && !config && this.envelopes.gain.active;
		const exitsToTail = this.#loopReleased || this.pendingReleaseFrame !== null && this.loopUntilRelease && this.loopEnabled;
		if (endsRelease && this.isPlaying && this.#isReleasing && !exitsToTail) this.stop(0);
		this.envelopes.set(target, config);
	}
	/**
	* Releases the note at \`timestamp\`: starts envelope release and, when \`loopUntilRelease\`
	* is enabled, exits the loop at its boundary so playback continues to the trim end.
	*/
	release(timestamp) {
		const frame = timestamp ? Math.round(timestamp * this.sampleRate) : 0;
		if (this.pendingStartFrame && frame <= this.pendingStartFrame) return this.stop(timestamp);
		if (!this.envelopes.gain.active && !(this.loopUntilRelease && this.loopEnabled)) return this.stop(timestamp);
		if (!this.#released) this.pendingReleaseFrame = Math.min(this.pendingReleaseFrame ?? Infinity, frame);
	}
	get panDriftEnabled() {
		return this.#panDriftEnabled;
	}
	setPanDriftEnabled(enabled) {
		this.#panDriftEnabled = enabled;
		if (!enabled) this.#currentPanDrift = 0;
	}
	setLoopLengthGlide(seconds) {
		this.#pitchLoopGlide.setLengthGlide(seconds);
	}
	setLoopPositionGlide(seconds) {
		this.#pitchLoopGlide.setPositionGlide(seconds);
	}
	setKeytrackLoopAmount(amount) {
		if (!Number.isFinite(amount)) return;
		this.#keytrackLoopAmount = Math.max(0, Math.min(1, amount));
	}
	setPlayheadRateMultiplier(multiplier) {
		if (!Number.isFinite(multiplier)) return;
		this.#playheadRateMultiplier = Math.max(0, multiplier);
	}
	setTimestretchMode(mode) {
		this.timestretch.setEnabled(mode === "period");
		this.#playhead.moveTo(this.grains.mainGrain.position);
	}
	/** Main / spawned grain balance in [0, 1]: 0 = main grain only, 1 = spawned grains only. */
	setGrainMix(mix) {
		if (!Number.isFinite(mix)) return;
		this.#grainMix = Math.max(0, Math.min(1, mix));
	}
	#mainGrainMixTarget() {
		return Math.cos(this.#grainMix * Math.PI * .5);
	}
	#grainMixTarget() {
		const overlap = Math.min(8, this.#grainDensity * this.#grainSeconds);
		return Math.sin(this.#grainMix * Math.PI * .5) / Math.sqrt(Math.max(1, overlap) * this.#spawnedGrainPower);
	}
	/** Spawned grain length in seconds. */
	setGrainSize(seconds) {
		if (!Number.isFinite(seconds) || seconds <= 0) return;
		this.#grainSeconds = seconds;
	}
	/** Spawned grain start random in [0, 1]: 1 = up to ± half the region from the playhead. */
	setGrainStartRandom(amount) {
		if (!Number.isFinite(amount)) return;
		this.#grainStartRandom = Math.max(0, Math.min(1, amount));
	}
	/** Spawned grains started per second, on average. At most MAX_SPAWNED_GRAINS overlap,
	// so the actual rate tops out at MAX_SPAWNED_GRAINS / grainSize. */
	setGrainDensity(perSecond) {
		if (!Number.isFinite(perSecond) || perSecond <= 0) return;
		this.#grainDensity = perSecond;
		const maxGap = Math.round(1.5 * this.sampleRate / this.#grainDensity);
		this.#spawnCountdown = Math.min(this.#spawnCountdown, maxGap);
	}
	/** Spawned grain window in [0, 1]: 0 = box, 1 = full Hann; each fade lasts shape / 2. */
	setGrainShape(shape) {
		if (!Number.isFinite(shape)) return;
		this.#grainShape = Math.max(0, Math.min(1, shape));
		this.#spawnedGrainPower = spawnedGrainPower(this.#grainShape, this.#grainSpread);
	}
	/**
	* Grain loop: a spawned grain that starts inside a loop wraps or turns inside
	* the initial region copied when it spawned. Off: it reads straight through.
	*/
	setGrainLoop(enabled) {
		this.#grainLoop = Boolean(enabled);
	}
	/** Spawned grain pitch offset in semitones (-24 to 24). */
	setGrainPitch(semitones) {
		if (!Number.isFinite(semitones)) return;
		this.#grainPitchSemitones = Math.max(-24, Math.min(SPAWNED_GRAIN_MAX_PITCH_SEMITONES, semitones));
	}
	/** Spawned grain detune: random within ± this many cents (0-50). */
	setGrainDetune(cents) {
		if (!Number.isFinite(cents)) return;
		this.#grainDetuneCents = Math.max(0, Math.min(SPAWNED_GRAIN_MAX_DETUNE_CENTS, cents));
	}
	/** Spawned grain stereo spread: random pan offset within ± this (0-1). */
	setGrainSpread(spread) {
		if (!Number.isFinite(spread)) return;
		this.#grainSpread = Math.max(0, Math.min(1, spread));
		this.#spawnedGrainPower = spawnedGrainPower(this.#grainShape, this.#grainSpread);
	}
	/** Sets the ordered per-voice audio-thread effect stages (unknown stages are ignored). */
	setEffectChain(chain) {
		this.#effectCount = 0;
		this.#hasHpf = false;
		this.#hasLpf = false;
		this.#hasFeedback = false;
		this.#hasAm = false;
		if (chain) for (const name of chain) {
			const code = EFFECT_STAGE_CODES[name];
			if (!code || this.#effectCount >= MAX_EFFECT_STAGES) continue;
			this.#effectChain[this.#effectCount++] = code;
			if (code === EFFECT_HPF) this.#hasHpf = true;
			else if (code === EFFECT_LPF) this.#hasLpf = true;
			else if (code === EFFECT_FEEDBACK) this.#hasFeedback = true;
			else if (code === EFFECT_AM) this.#hasAm = true;
		}
		this.#hpf.reset();
		this.#lpf.reset();
		this.#feedback.reset();
		this.#feedback.setEnabled(this.#hasFeedback);
		this.#am.reset();
	}
	/** Sets the highpass cutoff in Hz; smooths while playing unless \`smoothingTime <= 0\`. */
	setHpfCutoff(hz, smoothingTime = CUTOFF_SMOOTHING_SEC) {
		if (!Number.isFinite(hz)) return;
		const clamped = clampHz(hz, this.sampleRate);
		this.#hpfCutoffTarget = clamped;
		if (!this.isPlaying || smoothingTime <= 0) {
			this.#hpfCutoffSmoothed = clamped;
			this.#hpfCutoffCoefficient = 1;
			this.#hpf.setCutoff(clamped);
		} else this.#hpfCutoffCoefficient = onePoleSmoothingCoefficient(smoothingTime, this.sampleRate);
	}
	/** Sets the lowpass cutoff in Hz; smooths while playing unless \`smoothingTime <= 0\`. */
	setLpfCutoff(hz, smoothingTime = CUTOFF_SMOOTHING_SEC) {
		if (!Number.isFinite(hz)) return;
		const clamped = clampHz(hz, this.sampleRate);
		this.#lpfCutoffTarget = clamped;
		if (!this.isPlaying || smoothingTime <= 0) {
			this.#lpfCutoffSmoothed = clamped;
			this.#lpfCutoffCoefficient = 1;
			this.#lpf.setCutoff(clamped);
		} else this.#lpfCutoffCoefficient = onePoleSmoothingCoefficient(smoothingTime, this.sampleRate);
	}
	/** Sets per-voice harmonic feedback amount macro in [0, 1]. */
	setFeedbackAmount(amount) {
		this.#feedback.setAmount(amount, this.isPlaying);
	}
	/** Sets per-voice harmonic feedback decay factor in [0, 1]. */
	setFeedbackDecay(value) {
		this.#feedback.setDecay(value);
	}
	/** Sets per-voice harmonic feedback lowpass cutoff in Hz (100–16000). */
	setFeedbackLowpassCutoff(hz, smoothingTime) {
		this.#feedback.setLowpassCutoff(hz, smoothingTime, this.isPlaying);
	}
	/** Sets per-voice harmonic feedback delay multiplier in [0.25, 4]. */
	setFeedbackPitchScale(scale, smoothingTime) {
		this.#feedback.setPitchScale(scale, smoothingTime, this.isPlaying);
	}
	/** Sets per-voice AM depth in [0, 1] (mapped to [0, 0.95]; 0 bypasses). */
	setAmDepth(depth) {
		this.#am.setDepth(depth, this.isPlaying);
	}
	/** Sets per-voice AM octave offset. */
	setAmOctaveOffset(octaves) {
		this.#am.setOctaveOffset(octaves);
	}
	/** Sets per-voice AM oscillator waveform and optional pulse duty cycle. */
	setAmWaveform(waveform, dutyCycle) {
		this.#am.setWaveform(waveform, dutyCycle);
	}
	reset() {
		this.isPlaying = false;
		this.#pendingRetunes.length = 0;
		this.pendingStartFrame = 0;
		this.startFadeFrames = 0;
		this.#clearStop();
		this.triggerId = 0;
		this.#postedGrainCount = 0;
		this.#needsStartPosition = false;
		this.#resetNoteLoop();
		this.#moveTo(0);
		this.timestretch.reset();
		this.#hpf.reset();
		this.#lpf.reset();
		this.#feedback.reset();
		this.#am.reset();
	}
	#resetNoteLoop() {
		this.#playhead.reset();
		this.loopWrapped = false;
		this.#inLoop = false;
		this.isInPitchLoop = false;
		this.loopRegion = null;
		this.#previousPlayheadRate = 1;
		this.#loopShrinkLength = Infinity;
		this.#stretching = false;
		this.grains.reset();
		this.#spawnCountdown = 0;
		this.#mainGrainMixGain = this.#mainGrainMixTarget();
		this.#grainMixGain = this.#grainMixTarget();
		this.#pitchLoopGlide.reset();
		this.#previousRequestedLoop.start = null;
		this.#previousRequestedLoop.end = null;
		this.#previousRequestedLoop.endOffset = 0;
		this.#loopDriftEdgeCount = 0;
		this.#driftPending = true;
		this.#currentLoopDrift = 0;
		this.#currentPanDrift = 0;
		this.#smoothedPanDrift = 0;
	}
	/**
	* Fades out from the frame of \`timestamp\`, then ends the note. A passed (or
	* missing) timestamp fades from the next rendered frame; a stop at or before
	* a pending start ends the note silently.
	*/
	stop(timestamp) {
		const frame = timestamp ? Math.round(timestamp * this.sampleRate) : 0;
		if (this.pendingStartFrame && frame <= this.pendingStartFrame) return this.#halt();
		this.pendingStopFrame = Math.min(this.pendingStopFrame ?? Infinity, frame);
	}
	#clearStop() {
		this.pendingReleaseFrame = null;
		this.#released = false;
		this.#loopReleased = false;
		this.pendingStopFrame = null;
		this.#stopFadeFrames = 0;
	}
	#halt() {
		if (this.#postedGrainCount > 0) {
			this.#postedGrainCount = 0;
			this.#postMessage({
				type: "voice:grains",
				grains: [],
				triggerId: this.triggerId
			});
		}
		this.#postMessage({
			type: "voice:ended",
			triggerId: this.triggerId
		});
		this.isPlaying = false;
		this.#pendingRetunes.length = 0;
		this.pendingStartFrame = 0;
		this.#clearStop();
		this.#moveTo(0);
		this.#needsStartPosition = false;
	}
	#crossfadeLength(regionLength, moves, readRate) {
		if (moves) return LOOP_MOVE_CROSSFADE_SECONDS * this.sampleRate * readRate;
		return Math.min(LOOP_CROSSFADE_SAMPLES, regionLength / 4);
	}
	#handleBoundary(approachDirection, targetRegion, trimRange, timestretchActive, playheadRate, readRate, loopActive) {
		const playhead = this.#playhead;
		const direction = playhead.direction(approachDirection);
		const tailEnd = playhead.activeRegion.tailEnd;
		const edge = playhead.handleBoundary(approachDirection, playheadRate, loopActive, this.loopPingPong, targetRegion, trimRange);
		if (edge === 0) return;
		if (this.enableEdgeFades && (!playhead.turnedAtEdge || LOOP_TURN_CROSSFADE)) {
			const length = this.#crossfadeLength(playhead.previousRegionLength, playhead.moved, readRate);
			this.grains.fadeOut(direction, length, tailEnd);
		}
		if (edge === 3) return this.grains.endMainGrain();
		this.grains.mainGrain.position = playhead.position;
		if (timestretchActive) this.timestretch.reset();
		if (edge !== 1) return;
		this.loopWrapped = true;
		this.#loopDriftEdgeCount++;
		this.#driftPending = true;
	}
	#maybeSpawnGrain(direction, readRate, regionStart, regionEnd, audibleStart, audibleEnd, loop) {
		if (this.#spawnCountdown > 0) this.#spawnCountdown--;
		if (this.grains.spawnedCount >= 8 || this.#spawnCountdown > 0) return;
		const length = Math.max(1, Math.round(this.#grainSeconds * this.sampleRate));
		const fadeLength = length * this.#grainShape * .5;
		const regionLength = Math.max(0, regionEnd - regionStart);
		const offset = randomOffset(this.#random, this.#grainStartRandom * regionLength * .5);
		const fromStart = this.#playhead.position + offset - regionStart;
		const position = regionLength > 0 ? regionStart + (fromStart % regionLength + regionLength) % regionLength : regionStart;
		const detuneCents = this.#grainPitchSemitones * 100 + randomOffset(this.#random, this.#grainDetuneCents);
		const rateMultiplier = detuneCents === 0 ? 1 : centsToMultiplier(detuneCents);
		const pan = randomOffset(this.#random, this.#grainSpread);
		if (loop) loop.edgeFadeLength = this.enableEdgeFades ? Math.min(GRAIN_LOOP_CROSSFADE_SECONDS * this.sampleRate * Math.max(1, readRate * rateMultiplier), loop.length / 4) : 0;
		this.grains.spawn(position, direction, rateMultiplier, pan, length, fadeLength, audibleStart, audibleEnd, loop);
		const gap = this.sampleRate / this.#grainDensity * (1 + randomOffset(this.#random, SPAWN_GAP_RANDOM));
		this.#spawnCountdown = Math.max(1, Math.round(gap));
	}
	#addMixInput(position, gain, rateMultiplier = 1, pan = 0) {
		const input = this.mixInputs[this.#mixInputCount++];
		input.position = position;
		input.gain = gain;
		input.rateMultiplier = rateMultiplier;
		input.pan = pan;
	}
	#collectMixInputs(tailGain, mainGrainMixGain, grainMixGain) {
		this.#mixInputCount = 0;
		const grains = this.grains;
		let remaining = mainGrainMixGain;
		for (let i = 0; i < grains.size; i++) {
			const grain = grains.grain(i);
			if (grain.kind !== 0) continue;
			const { position, audibleStart, audibleEnd, mix } = grain;
			this.#addMixInput(position, audibleGain(position, audibleStart, audibleEnd) * remaining * (1 - mix));
			remaining *= mix;
		}
		if (this.timestretch.fadeOutPosition !== null) {
			const mix = this.timestretch.crossfadeMix;
			this.#addMixInput(this.timestretch.fadeOutPosition, tailGain * remaining * (1 - mix));
			remaining *= mix;
		}
		if (grains.mainGrain.active) this.#addMixInput(grains.mainGrain.position, tailGain * remaining);
		for (let i = 0; i < grains.size; i++) {
			const grain = grains.grain(i);
			if (grain.kind !== 1) continue;
			const { position, audibleStart, audibleEnd, rateMultiplier, pan, tailLength } = grain;
			const gain = grain.gain * grainMixGain;
			if (gain <= 0) continue;
			if (tailLength > 0) {
				const { tailPosition, tailMix } = grain;
				const tailGain = audibleGain(tailPosition, audibleStart, audibleEnd) * gain * (1 - tailMix);
				if (tailGain > 0) this.#addMixInput(tailPosition, tailGain, rateMultiplier, pan);
			}
			const mainGain = audibleGain(position, audibleStart, audibleEnd) * gain * grain.tailMix;
			if (mainGain <= 0) continue;
			this.#addMixInput(position, mainGain, rateMultiplier, pan);
		}
	}
	#mixInputs(channel, numChannels, readRate, effectivePan) {
		let sum = 0;
		for (let i = 0; i < this.#mixInputCount; i++) {
			const { source, sincKernel, position, gain, rateMultiplier, pan } = this.mixInputs[i];
			source.samples = this.buffer[Math.min(channel, this.buffer.length - 1)];
			const inputReadRate = readRate * rateMultiplier;
			const value = readSource(this.interpolation, source, position, inputReadRate, sincKernel);
			const inputPan = pan === 0 ? effectivePan : Math.max(-1, Math.min(1, effectivePan + pan));
			sum += value * gain * panGain(channel, numChannels, inputPan);
		}
		return sum;
	}
	#findNearestZeroCrossing(position, direction = "any", maxDistance = null) {
		return findNearestZeroCrossing(this.#zeroCrossings, position, direction, maxDistance);
	}
	/**
	* Convert sample index to a fraction of the buffer length
	* @param {number} sampleIndex - Sample index
	* @returns {number} - Fraction of the buffer length
	*/
	#samplesToNormalized(sampleIndex) {
		if (!this.buffer || !this.buffer[0]) return 0;
		return sampleIndex / this.buffer[0].length;
	}
	/**
	* Extract and convert all position parameters from seconds to samples
	* @param {Object} parameters - AudioWorkletProcessor parameters
	* @param {number} sample - Frame in the block to read them at
	* @returns {Object} - Converted parameters in samples, a reused object
	*/
	#extractPositionParams(parameters, sample = 0) {
		const samples = this.#positionParams;
		const { trimStart, trimEnd, loopStart, loopEnd } = parameters;
		samples.trimStartSamples = this.#getSafeParam(trimStart, sample) * this.sampleRate;
		samples.trimEndSamples = this.#getSafeParam(trimEnd, sample) * this.sampleRate;
		samples.loopStartSamples = this.#getSafeParam(loopStart, sample) * this.sampleRate;
		samples.loopEndSamples = this.#getSafeParam(loopEnd, sample) * this.sampleRate;
		return samples;
	}
	#snapStart(start, end) {
		const snapped = this.#findNearestZeroCrossing(start, "right");
		return snapped >= start && end - snapped > this.pitchCutoff ? snapped : start;
	}
	#snapEnd(start, end) {
		const snapped = this.#findNearestZeroCrossing(end, "left");
		return snapped <= end && snapped - start > this.pitchCutoff ? snapped : end;
	}
	/**
	* Calculate effective trim range in samples
	* @param {Object} params - Position parameters from #extractPositionParams
	* @returns {Object} - Effective start and end positions, a reused object
	*/
	#calculateTrimRange(params) {
		const bufferLength = this.buffer?.[0]?.length || 0;
		const resolved = resolveRange(params.trimStartSamples, params.trimEndSamples, 0, bufferLength, this.minRangeSamples);
		const start = this.#snapStart(resolved[0], resolved[1]);
		const end = this.#snapEnd(start, resolved[1]);
		const range = this.#trimRange;
		range.startSamples = start;
		range.endSamples = end;
		range.inverted = params.trimStartSamples > params.trimEndSamples;
		return range;
	}
	/**
	* Calculate effective loop range in samples with optional drift and glides.
	* Pass \`applyGlide = false\` (e.g. idle reporting) to resolve without mutating
	* glide or dirty-check state. \`loopEndOffsetSamples\` is modulation (e.g. the
	* loopEnd envelope), applied after base quantization and length glide so fast
	* envelopes are not lagged by \`loopLengthGlide\`.
	* @param {Object} params - Position parameters from #extractPositionParams
	* @param {Object} trimRange - Range from #calculateTrimRange
	* @param {number} driftAmount - Loop duration drift amount (0-1)
	* @param {number} readRate - Source samples per output frame, pitch modulation included
	* @param {boolean} applyGlide - Whether to advance/seed loop glide state
	* @param {number} loopEndOffsetSamples - Modulation offset on loopEnd in samples
	* @returns {PlaybackRegion} - Target region in source samples with drift applied.
	*   A reused object, valid until the call after next; copy it to keep it longer.
	*/
	#calculateTargetRegion(params, trimRange, driftAmount = 0, readRate = 1, applyGlide = true, loopEndOffsetSamples = 0, loopActive = this.loopEnabled) {
		const { startSamples: trimStart, endSamples: trimEnd } = trimRange;
		const trimLength = trimEnd - trimStart;
		const bufferLength = this.buffer[0].length;
		const a = Math.min(Math.max(params.loopStartSamples, 0), bufferLength);
		const baseB = Math.min(Math.max(params.loopEndSamples, 0), bufferLength);
		const modB = Math.min(Math.max(baseB + loopEndOffsetSamples, 0), bufferLength);
		let calcLoopStart = Math.min(a, modB);
		let calcLoopEnd = Math.max(a, modB);
		const baseLength = Math.abs(baseB - a);
		const isPitchLoop = calcLoopEnd - calcLoopStart <= this.pitchCutoff;
		let pitchBaseLength = 0;
		let shrinkExtra = 0;
		if (isPitchLoop) {
			const baseTarget = quantizeLoopLength(Math.max(this.minRangeSamples, baseLength), this.#loopQuantizePeriods);
			const glidedBase = applyGlide ? this.#pitchLoopGlide.glideLength(baseTarget, trimLength, loopActive) : Math.min(baseTarget, trimLength);
			const modDelta = calcLoopEnd - calcLoopStart - baseLength;
			const fittedLength = Math.min(Math.max(this.minRangeSamples, glidedBase + modDelta), trimLength);
			pitchBaseLength = glidedBase;
			const initialRegion = this.#playhead.initialRegion;
			if (applyGlide && this.#pitchLoopGlide.glidesLength && initialRegion.baseLength > glidedBase) shrinkExtra = Math.min(Math.max(this.minRangeSamples, initialRegion.baseLength + modDelta), trimLength) - fittedLength;
			const maxStart = trimEnd - fittedLength;
			const clampedStart = Math.min(Math.max(calcLoopStart, trimStart), maxStart);
			if (applyGlide) {
				const requestedSpan = params.loopEndSamples - params.loopStartSamples;
				const previous = this.#previousRequestedLoop;
				const tolerance = Math.max(Math.abs(clampedStart), Math.abs(this.#pitchLoopGlide.start ?? 0), Math.abs(requestedSpan), 1) * 2 ** -22;
				const lengthUnchanged = Math.abs(requestedSpan - (previous.end - previous.start)) <= tolerance;
				calcLoopStart = this.#pitchLoopGlide.glidePosition(clampedStart, trimStart, maxStart, loopActive, lengthUnchanged);
			} else calcLoopStart = clampedStart;
			calcLoopEnd = calcLoopStart === maxStart ? trimEnd : Math.min(calcLoopStart + fittedLength, trimEnd);
		} else {
			calcLoopStart = Math.min(Math.max(calcLoopStart, trimStart), trimEnd);
			calcLoopEnd = Math.min(Math.max(calcLoopEnd, trimStart), trimEnd);
			if (calcLoopEnd - calcLoopStart <= this.pitchCutoff) {
				calcLoopStart = trimStart;
				calcLoopEnd = trimEnd;
			}
		}
		if (applyGlide) {
			this.#previousRequestedLoop.start = params.loopStartSamples;
			this.#previousRequestedLoop.end = params.loopEndSamples;
			this.#previousRequestedLoop.endOffset = loopEndOffsetSamples;
		}
		let baseDuration = calcLoopEnd - calcLoopStart;
		const keytrackAmount = isPitchLoop ? 0 : this.#keytrackLoopAmount;
		if (keytrackAmount > 0) {
			const depth = this.timestretch.canStretch ? -keytrackAmount : keytrackAmount;
			const offset = keytrackSemitones(rateMultiplierToMidiNote(readRate, 60), depth);
			baseDuration = Math.max(1, Math.floor(baseDuration * semitonesToMultiplier(offset)));
			calcLoopEnd = calcLoopStart + baseDuration;
		}
		baseDuration = calcLoopEnd - calcLoopStart;
		if (!isPitchLoop) calcLoopStart = this.#snapStart(calcLoopStart, Math.min(calcLoopEnd, trimEnd));
		calcLoopEnd = this.#applyLoopDrift(calcLoopStart, calcLoopEnd, baseDuration, isPitchLoop, driftAmount, trimEnd, loopActive);
		if (!isPitchLoop && calcLoopEnd <= trimEnd) calcLoopEnd = this.#snapEnd(calcLoopStart, calcLoopEnd);
		const targetRegion = this.#targetRegion;
		targetRegion.start = calcLoopStart;
		targetRegion.length = calcLoopEnd - calcLoopStart;
		targetRegion.isPitchLoop = isPitchLoop;
		targetRegion.baseLength = isPitchLoop ? pitchBaseLength : loopEndOffsetSamples === 0 ? targetRegion.length : baseLength;
		if (applyGlide) this.#loopShrinkLength = shrinkExtra > 0 ? targetRegion.length + shrinkExtra : targetRegion.length;
		targetRegion.tailEnd = calcLoopEnd > trimEnd ? trimEnd : Infinity;
		if (applyGlide && !isPitchLoop) this.#pitchLoopGlide.seedTimeLoop(targetRegion.start, targetRegion.baseLength);
		return targetRegion;
	}
	#getSafeParam(paramArray, index, isConstant = paramArray.length === 1) {
		return isConstant ? paramArray[0] : paramArray[Math.min(index, paramArray.length - 1)];
	}
	#getConstantFlags(parameters) {
		this.#constantFlags ??= {
			playbackRate: true,
			detune: true
		};
		this.#constantFlags.playbackRate = parameters.playbackRate.length === 1;
		this.#constantFlags.detune = parameters.detune.length === 1;
		return this.#constantFlags;
	}
	/**
	* Moves the loop end by the current iteration's drift, rolling it if needed.
	* @param {number} baseDuration - Loop duration in samples, before zero-crossing snaps
	* @returns {number} - Drifted loop end in samples
	*/
	#applyLoopDrift(loopStart, loopEnd, baseDuration, isPitchLoop, driftAmount, playbackEnd, loopActive = this.loopEnabled) {
		if (driftAmount <= 0 || !loopActive) {
			this.#currentPanDrift = 0;
			return loopEnd;
		}
		if (this.#driftPending) this.#updateLoopDrift(driftAmount, baseDuration, isPitchLoop);
		return driftLoopEnd(loopStart, loopEnd, baseDuration, this.#currentLoopDrift, playbackEnd);
	}
	/** Checks whether to roll drift at note start and each loop boundary. */
	#updateLoopDrift(driftAmount, baseDuration, isPitchLoop) {
		const updateInterval = driftRollInterval(baseDuration, this.pitchCutoff);
		if (this.#loopDriftEdgeCount % updateInterval === 0) {
			const depthOctaves = isPitchLoop ? PITCH_LOOP_DRIFT_OCTAVES : TIME_LOOP_DRIFT_OCTAVES;
			this.#currentLoopDrift = randomOffset(this.#random, driftAmount * depthOctaves);
			const panDrift = randomOffset(this.#random, driftAmount);
			this.#currentPanDrift = this.#panDriftEnabled && this.#loopDriftEdgeCount > 0 ? panDrift : 0;
		}
		this.#driftPending = false;
	}
	/**
	* Posts display state (\`loop:range\`, \`trim:range\`, \`voice:position\`), tagged
	* with the current \`triggerId\`. Compared against the last posted message of
	* that type for this note, so a change skipped by the throttle (\`interval\`
	* seconds, ~30 Hz by default) is sent on a later block. Only a message actually
	* posted allocates; \`fields\` is reused by the caller.
	*/
	#postRange(fields, blockTime, interval = 1 / 30) {
		this.#postedRanges ??= {};
		const posted = this.#postedRanges[fields.type];
		if (posted && hasSameValues(fields, posted.message)) return;
		if (blockTime - (posted?.time ?? -1) < interval) return;
		const message = {
			...fields,
			triggerId: this.triggerId
		};
		this.#postedRanges[fields.type] = {
			message,
			time: blockTime
		};
		this.#postMessage(message);
	}
	/**
	* Resolves the loop range while idle, so the voice knows the snapped loop length
	* before the next note triggers its envelopes. Recomputed only when an input changed,
	* at most every \`interval\` seconds; a change skipped by the throttle is sent on a
	* later block, since the key only updates when a report is posted. No drift and unit
	* rate: drift is rolled per note, and the voice only uses this for the steady loop length.
	*/
	reportIdle(parameters, blockTime, interval = 1 / 30) {
		if (!this.buffer?.[0]?.length) return;
		if (blockTime - (this.#idleLoopPostTime ?? -1) < interval) return;
		const key = this.#idleLoopKey;
		const inputs = this.#idleLoopInputs;
		inputs[0] = parameters.loopStart[0];
		inputs[1] = parameters.loopEnd[0];
		inputs[2] = parameters.trimStart[0];
		inputs[3] = parameters.trimEnd[0];
		inputs[4] = this.buffer;
		inputs[5] = this.#zeroCrossings;
		inputs[6] = this.#loopQuantizePeriods;
		inputs[7] = this.#keytrackLoopAmount;
		let changed = false;
		for (let i = 0; i < inputs.length; i++) if (inputs[i] !== key[i]) changed = true;
		if (!changed) return;
		this.#idleLoopKey = inputs;
		this.#idleLoopInputs = key;
		this.#idleLoopPostTime = blockTime;
		const positionParams = this.#extractPositionParams(parameters);
		const targetRegion = this.#calculateTargetRegion(positionParams, this.#calculateTrimRange(positionParams), 0, 1, false);
		this.#postMessage({
			type: "loop:range",
			loopStart: targetRegion.start / this.sampleRate,
			loopEnd: targetRegion.end / this.sampleRate,
			keytrackAmount: targetRegion.isPitchLoop ? 0 : this.#keytrackLoopAmount,
			idle: true,
			triggerId: this.triggerId
		});
	}
	/**
	* Adds one block to \`outputChannels\` (Float32Arrays shared by all voices), from
	* \`blockFrame\`/\`blockTime\`. Check \`canRender\` first; while it is false, call
	* \`reportIdle()\` instead.
	*/
	render(outputChannels, parameters, blockFrame, blockTime) {
		const { sampleRate } = this;
		let startOffset = 0;
		if (this.pendingStartFrame > blockFrame) {
			startOffset = this.pendingStartFrame - blockFrame;
			if (startOffset >= outputChannels[0].length) return;
		}
		this.pendingStartFrame = 0;
		const masterGain = parameters.masterGain[0];
		const positionParams = this.#extractPositionParams(parameters, startOffset);
		const trimRange = this.#calculateTrimRange(positionParams);
		const approachDirection = this.playbackDirection === "reverse" !== trimRange.inverted ? -1 : 1;
		const driftAmount = parameters.loopDurationDriftAmount[0];
		let targetRegion;
		let previousReadRate;
		const velocityGain = this.#velocityGain;
		const basePan = parameters.pan[0];
		const numChannels = outputChannels.length;
		const isConstant = this.#getConstantFlags(parameters);
		const lastPosition = trimRange.endSamples - 1;
		const playhead = this.#playhead;
		const mainGrain = this.grains.mainGrain;
		this.#trimMessage.trimStart = trimRange.startSamples / sampleRate;
		this.#trimMessage.trimEnd = trimRange.endSamples / sampleRate;
		this.#trimMessage.inverted = trimRange.inverted;
		this.#postRange(this.#trimMessage, blockTime);
		const mainGrainMixTarget = this.#mainGrainMixTarget();
		const grainMixTarget = this.#grainMixTarget();
		for (let sample = startOffset; sample < outputChannels[0].length; sample++) {
			const frame = blockFrame + sample;
			if (this.pendingReleaseFrame !== null && frame >= this.pendingReleaseFrame) {
				this.pendingReleaseFrame = null;
				this.#released = true;
				if (this.loopUntilRelease && this.loopEnabled) this.#loopReleased = true;
				else if (!this.envelopes.gain.active && this.pendingStopFrame === null) this.pendingStopFrame = frame;
			}
			const loopActive = this.loopEnabled && !this.#loopReleased;
			const startGain = this.startFadeFrames < START_FADE_FRAMES ? this.startFadeFrames++ / START_FADE_FRAMES : 1;
			let stopGain = 1;
			if (this.pendingStopFrame !== null && frame >= this.pendingStopFrame) {
				stopGain = 1 - ++this.#stopFadeFrames / STOP_FADE_FRAMES;
				if (stopGain <= 0) return this.#halt();
			}
			while (this.#pendingRetunes.length > 0 && frame >= this.#pendingRetunes[0].frame) {
				const retune = this.#pendingRetunes.shift();
				this.#tuningMidiNoteTarget = retune.tuningMidiNote;
				this.envelopes.tuningMultiplier = midiNoteToRateMultiplier(retune.tuningMidiNote, 60);
				this.#tuningCoefficient = retune.coefficient;
				if (retune.transposedMidiNote !== void 0) {
					this.#transposedMidiNoteTarget = retune.transposedMidiNote;
					this.#transposedCoefficient = retune.coefficient;
				}
			}
			if (this.tuningMidiNote !== this.#tuningMidiNoteTarget) this.#setTuningMidiNote(onePoleSmooth(this.tuningMidiNote, this.#tuningMidiNoteTarget, this.#tuningCoefficient, TUNING_SNAP_SEMITONES));
			if (this.#transposedMidiNote !== this.#transposedMidiNoteTarget) this.#transposedMidiNote = onePoleSmooth(this.#transposedMidiNote, this.#transposedMidiNoteTarget, this.#transposedCoefficient, TUNING_SNAP_SEMITONES);
			const baseReadRate = this.tuningMultiplier * Math.abs(this.#getSafeParam(parameters.playbackRate, sample, isConstant.playbackRate));
			const envelopes = this.envelopes;
			envelopes.advance(this.#previousPlayheadRate, loopActive, this.loopWrapped, this.loopRegion, this.buffer[0].length, this.#inLoop, this.#released);
			if (envelopes.gainDone && this.pendingStopFrame === null) this.pendingStopFrame = frame;
			let detune = this.#getSafeParam(parameters.detune, sample, isConstant.detune);
			if (envelopes.detune.active) detune += envelopes.detune.value;
			const readRate = detune === 0 ? baseReadRate : baseReadRate * centsToMultiplier(detune);
			positionParams.loopStartSamples = this.#getSafeParam(parameters.loopStart, sample) * sampleRate;
			positionParams.loopEndSamples = this.#getSafeParam(parameters.loopEnd, sample) * sampleRate;
			const loopEndOffsetSamples = envelopes.loopEnd.active ? envelopes.loopEnd.value * sampleRate : 0;
			const effectiveLoopEndSamples = Math.min(positionParams.loopEndSamples, this.buffer[0].length) + loopEndOffsetSamples;
			const rangeInputsChanged = positionParams.loopStartSamples !== this.#previousRequestedLoop.start || positionParams.loopEndSamples !== this.#previousRequestedLoop.end || loopEndOffsetSamples !== this.#previousRequestedLoop.endOffset || readRate !== previousReadRate;
			const followsPointsPerFrame = targetRegion?.length < 2 * this.pitchCutoff || Math.abs(effectiveLoopEndSamples - positionParams.loopStartSamples) < 2 * this.pitchCutoff;
			const driftPending = driftAmount > 0 && loopActive && this.#driftPending;
			if (!targetRegion || rangeInputsChanged && followsPointsPerFrame || this.#pitchLoopGlide.isGliding || driftPending) {
				targetRegion = this.#calculateTargetRegion(positionParams, trimRange, driftAmount, readRate, true, loopEndOffsetSamples, loopActive);
				previousReadRate = readRate;
			}
			if (this.#needsStartPosition) {
				this.#needsStartPosition = false;
				const fromLoop = this.startFromLoop && loopActive;
				const first = fromLoop ? targetRegion.start : trimRange.startSamples;
				const last = fromLoop ? Math.min(targetRegion.end - 1, lastPosition) : lastPosition;
				mainGrain.position = approachDirection < 0 ? last : first;
				this.timestretch.reset();
				playhead.startNote(trimRange.startSamples, trimRange.endSamples, mainGrain.position);
			}
			this.loopWrapped = false;
			const envelopeGain = envelopes.gain.active ? envelopes.gain.value : 1;
			targetRegion.direction = positionParams.loopStartSamples > effectiveLoopEndSamples ? -1 : 1;
			const canStretch = this.timestretch.canStretch;
			const playing = mainGrain.active;
			if (playing && loopActive && !(canStretch && isApproaching(playhead.position, approachDirection, targetRegion))) playhead.enterLoop(mainGrain.position, approachDirection, targetRegion);
			const inLoop = loopActive && playhead.inLoop;
			this.#inLoop = inLoop;
			const loopRegion = inLoop ? playhead.activeRegion : targetRegion;
			this.loopRegion = loopRegion;
			if (!loopActive) this.#currentPanDrift = 0;
			this.#smoothedPanDrift = onePoleSmooth(this.#smoothedPanDrift, this.#currentPanDrift, this.#panDriftCoefficient);
			const envelopePan = envelopes.pan.active ? envelopes.pan.value : 0;
			const effectivePan = Math.max(-1, Math.min(1, basePan + this.#smoothedPanDrift + envelopePan));
			const timestretchActive = !(inLoop && loopRegion.isPitchLoop) && canStretch;
			const playheadRate = (timestretchActive ? 1 : readRate) * this.#playheadRateMultiplier;
			if (playing) {
				playhead.pullEndIn(playhead.direction(approachDirection), loopActive, trimRange, this.#loopShrinkLength);
				this.#handleBoundary(approachDirection, targetRegion, trimRange, timestretchActive, playheadRate, readRate, loopActive);
			}
			if (this.grains.isSilent) {
				if (this.#effectCount === 0) return this.#halt();
				this.pendingStopFrame = Math.min(this.pendingStopFrame ?? Infinity, frame);
			}
			this.isInPitchLoop = inLoop && loopRegion.isPitchLoop;
			const direction = playhead.direction(approachDirection);
			this.#previousPlayheadRate = playheadRate;
			const timestretchJumpTarget = this.timestretch.prepareJump(timestretchActive, mainGrain.position, playhead.position, direction, readRate, playheadRate, inLoop ? loopRegion.start : trimRange.startSamples, inLoop ? Math.min(trimRange.endSamples, loopRegion.end) : trimRange.endSamples);
			if (mainGrain.active && this.#grainMix > 0) {
				const regionStart = inLoop ? loopRegion.start : trimRange.startSamples;
				const regionEnd = inLoop ? Math.min(trimRange.endSamples, loopRegion.end) : trimRange.endSamples;
				let loop = null;
				if (inLoop && this.#grainLoop) {
					const initialRegion = playhead.initialRegion;
					loop = this.#grainLoopRegion;
					loop.start = initialRegion.start;
					loop.length = initialRegion.length;
					loop.direction = initialRegion.direction < 0 ? -approachDirection : approachDirection;
					loop.pingPong = this.loopPingPong;
				}
				this.#maybeSpawnGrain(direction, readRate, regionStart, regionEnd, loop || direction > 0 ? -Infinity : trimRange.startSamples, loop ? playhead.activeRegion.tailEnd : direction < 0 ? Infinity : trimRange.endSamples, loop);
			}
			this.#mainGrainMixGain = smoothMixGain(this.#mainGrainMixGain, mainGrainMixTarget, this.#grainMixCoefficient);
			this.#grainMixGain = smoothMixGain(this.#grainMixGain, grainMixTarget, this.#grainMixCoefficient);
			this.#collectMixInputs(audibleGain(mainGrain.position, -Infinity, playhead.activeRegion.tailEnd), this.#mainGrainMixGain, this.#grainMixGain);
			if (this.#effectCount > 0) {
				if (this.#hasHpf) {
					if (this.#hpfCutoffSmoothed !== this.#hpfCutoffTarget) this.#hpfCutoffSmoothed = onePoleSmooth(this.#hpfCutoffSmoothed, this.#hpfCutoffTarget, this.#hpfCutoffCoefficient, CUTOFF_SNAP_HZ);
					this.#hpf.setCutoff(this.#hpfCutoffSmoothed);
				}
				if (this.#hasLpf) {
					if (this.#lpfCutoffSmoothed !== this.#lpfCutoffTarget) this.#lpfCutoffSmoothed = onePoleSmooth(this.#lpfCutoffSmoothed, this.#lpfCutoffTarget, this.#lpfCutoffCoefficient, CUTOFF_SNAP_HZ);
					const lpfHz = envelopes.filter.active ? this.#lpfCutoffSmoothed * centsToMultiplier(envelopes.filter.value) : this.#lpfCutoffSmoothed;
					this.#lpf.setCutoff(lpfHz);
				}
				if (this.#hasFeedback) this.#feedback.advanceFrame(this.#transposedMidiNote);
				if (this.#hasAm) this.#am.advanceFrame(this.#transposedMidiNote);
			}
			for (let channel = 0; channel < numChannels; channel++) {
				if (!outputChannels[channel]) continue;
				let finalSample = this.#mixInputs(channel, numChannels, readRate, effectivePan) * velocityGain * envelopeGain * masterGain;
				for (let i = 0; i < this.#effectCount; i++) {
					const stage = this.#effectChain[i];
					if (stage === EFFECT_AM) finalSample = this.#am.processChannel(finalSample);
					else if (stage === EFFECT_HPF) finalSample = this.#hpf.processHighpass(finalSample, channel);
					else if (stage === EFFECT_LPF) finalSample = this.#lpf.processLowpass(finalSample, channel);
					else if (stage === EFFECT_FEEDBACK) finalSample = this.#feedback.processChannel(finalSample, channel);
				}
				finalSample = finalSample * startGain * stopGain;
				outputChannels[channel][sample] += Math.max(-1, Math.min(1, isFinite(finalSample) ? finalSample : 0));
			}
			this.grains.advance(readRate);
			if (!timestretchActive) {
				this.timestretch.reset();
				if (this.#stretching) playhead.moveTo(mainGrain.position);
			}
			playhead.advance(direction, playheadRate);
			mainGrain.position = timestretchActive ? this.timestretch.advance(mainGrain.position, direction, readRate, timestretchJumpTarget) : playhead.position;
			this.#stretching = timestretchActive;
		}
		const playedRegion = this.loopRegion;
		this.#loopMessage.loopStart = playedRegion.start / sampleRate;
		this.#loopMessage.loopEnd = playedRegion.end / sampleRate;
		this.#loopMessage.isInPitchLoop = this.isInPitchLoop;
		this.#loopMessage.loopMode = this.loopPingPong ? "pingPong" : targetRegion.direction < 0 ? "reverse" : "forward";
		this.#postRange(this.#loopMessage, blockTime);
		if (this.reportPlayheadPosition) {
			this.#positionMessage.position = Math.max(0, this.#samplesToNormalized(this.playheadPosition));
			this.#postRange(this.#positionMessage, blockTime, 1 / 60);
			this.#postGrains(blockTime);
		}
	}
	/**
	* Posts \`voice:grains\`, ~60 Hz, for display: every active spawned grain's \`position\`
	* and spawn \`start\` (fractions of the sample), window \`gain\`, \`pan\` offset and \`detuneCents\`. One empty report follows the last
	* grain, then nothing until grains spawn again. Allocates only when it posts.
	*/
	#postGrains(blockTime, interval = 1 / 60) {
		const count = this.grains.spawnedCount;
		if (count === 0 && this.#postedGrainCount === 0) return;
		if (blockTime - this.#grainsPostTime < interval) return;
		const grains = [];
		for (let i = 0; i < this.grains.size; i++) {
			const grain = this.grains.grain(i);
			if (grain.kind !== 1) continue;
			const { position, start, gain, pan, rateMultiplier } = grain;
			grains.push({
				position: this.#samplesToNormalized(position),
				start: this.#samplesToNormalized(start),
				gain,
				pan,
				detuneCents: 1200 * Math.log2(rateMultiplier)
			});
		}
		this.#grainsPostTime = blockTime;
		this.#postedGrainCount = count;
		this.#postMessage({
			type: "voice:grains",
			grains,
			triggerId: this.triggerId
		});
	}
};
// src/worklets/processors/play/engine/voice-allocator.js
/**
* Decides which voices a note event touches. It reads voice state and
* returns actions for the owner to apply in order. \`VoicePool\` runs it on the
* audio thread.
*
* A voice slot has \`state\` ('AVAILABLE' | 'PLAYING' | 'RELEASING'),
* \`midiNote\`, \`triggerTimestamp\` and \`isInPitchLoop\`.
*
* Actions: \`steal\` (stop, then the voice is free), \`start\`, \`retune\` (pitch
* moves, source and envelopes keep running) and \`release\`. One event may
* return several, which is the seam for rotation and voice stacking.
*/
var oldest = (voices, state) => voices.reduce((found, voice) => voice.state === state && (!found || voice.triggerTimestamp < found.triggerTimestamp) ? voice : found, void 0);
/** Default policy: a free voice, else the oldest release tail, else the oldest held note. */
var firstFreeThenOldest = (voices) => voices.find((voice) => voice.state === "AVAILABLE") ?? oldest(voices, "RELEASING") ?? oldest(voices, "PLAYING");
var VoiceAllocator = class {
	voiceSlots = [];
	/** @type {{ mode: 'off' | 'always' | 'pitchLoop', interval?: readonly [number, number], glide?: 'always' | 'legato' }} */
	legato = { mode: "off" };
	/** Swap to change which voice a new note takes, e.g. rotation. */
	selectVoice;
	#held = /* @__PURE__ */ new Map();
	constructor(selectVoice = firstFreeThenOldest) {
		this.selectVoice = selectVoice;
	}
	#canLegato(voice, midiNote) {
		const { mode, interval } = this.legato;
		if (mode === "off" || voice.state !== "PLAYING" || voice.midiNote === null) return false;
		if (mode === "pitchLoop" && !voice.isInPitchLoop) return false;
		const offset = midiNote - voice.midiNote;
		return !interval || offset >= interval[0] && offset <= interval[1];
	}
	/** Apply actions in order; commit after start/retune succeeds, before releases. Null if no voice can be selected. */
	noteOn(midiNote, glideTime = 0) {
		const legatoVoice = this.voiceSlots.find((voice) => this.#canLegato(voice, midiNote));
		const voice = legatoVoice ?? this.selectVoice(this.voiceSlots);
		if (!voice) return null;
		if (!legatoVoice && this.legato.glide === "legato") glideTime = 0;
		const actions = [];
		if (legatoVoice) actions.push({
			type: "retune",
			voice,
			midiNote,
			glideTime
		});
		else {
			if (voice.state !== "AVAILABLE") actions.push({
				type: "steal",
				voice
			});
			actions.push({
				type: "start",
				voice,
				midiNote,
				glideTime
			});
		}
		for (const other of this.voiceSlots) if (other !== voice && other.state === "PLAYING" && other.midiNote === midiNote) actions.push({
			type: "release",
			voice: other
		});
		return {
			actions,
			glideTime,
			retuned: !!legatoVoice,
			commit: () => {
				const midiNotes = legatoVoice ? this.#held.get(voice)?.midiNotes ?? [] : [];
				this.#held.set(voice, {
					midiNotes: [...midiNotes.filter((heldMidiNote) => heldMidiNote !== midiNote), midiNote],
					glideTime
				});
				for (const other of this.voiceSlots) {
					if (other === voice) continue;
					const held = this.#held.get(other);
					if (held) held.midiNotes = held.midiNotes.filter((heldMidiNote) => heldMidiNote !== midiNote);
				}
			}
		};
	}
	/** A legato voice falls back to its earlier held note instead of releasing. */
	noteOff(midiNote) {
		const actions = [];
		for (const voice of this.voiceSlots) {
			if (voice.state !== "PLAYING") continue;
			const held = this.#held.get(voice);
			if (held) held.midiNotes = held.midiNotes.filter((heldMidiNote) => heldMidiNote !== midiNote);
			if (voice.midiNote !== midiNote) continue;
			const previousMidiNote = held?.midiNotes.at(-1);
			if (previousMidiNote !== void 0) actions.push({
				type: "retune",
				voice,
				midiNote: previousMidiNote,
				glideTime: held.glideTime
			});
			else actions.push({
				type: "release",
				voice
			});
		}
		return actions;
	}
	clear() {
		this.#held.clear();
	}
};
// src/worklets/processors/play/engine/voice-pool.js
var RETUNE_GLIDE_SECONDS = .001;
/**
* One voice slot as the allocator sees it. Every lifecycle command goes
* through here, from the pool or straight from the voice's node, so \`state\`
* is true on the audio thread at the moment a note event is decided.
*/
var VoiceSlot = class {
	state = "AVAILABLE";
	midiNote = null;
	triggerTimestamp = -1;
	/** \`postMessage\` reaches this voice's node. */
	constructor(voice, postMessage) {
		this.voice = voice;
		this.postMessage = postMessage;
	}
	get isInPitchLoop() {
		return this.state === "PLAYING" && this.voice.loopEnabled && this.voice.isInPitchLoop;
	}
	start(triggerId, timestamp, midiNote, options = {}) {
		this.state = "PLAYING";
		this.midiNote = midiNote ?? null;
		this.triggerTimestamp = timestamp ?? 0;
		this.voice.start(triggerId, timestamp, options);
	}
	release(timestamp) {
		if (this.state === "PLAYING") this.state = "RELEASING";
		this.voice.release(timestamp);
	}
	stop(timestamp) {
		this.markAvailable();
		this.voice.stop(timestamp);
	}
	markAvailable() {
		this.state = "AVAILABLE";
		this.midiNote = null;
	}
};
/**
* A player's voice slots on the audio thread. Note events wait in a queue until
* they are due, so the allocator decides from the slots as they are when the
* note sounds, not when it was scheduled. Each slot reports what happened to
* its node (\`voice:started\`, \`voice:retuned\`, \`voice:releasing\`).
*
* It also holds the pitch settings and works out every note's tuning MIDI note.
*/
var VoicePool = class {
	allocator = new VoiceAllocator();
	/** Semitones added to every played MIDI note. */
	#transposeSemitones = 0;
	/** How far the played MIDI note moves the pitch: 1 tracks fully, 0 plays every note at the transposed root. */
	#pitchKeytrack = 1;
	#queue = [];
	#glideOriginMidiNote = 60;
	addVoice(voice, { postMessage }) {
		const slot = new VoiceSlot(voice, postMessage);
		this.allocator.voiceSlots.push(slot);
		return slot;
	}
	/** \`pool:noteOn\`, \`pool:noteOff\` or \`pool:allNotesOff\`, each with a \`timestamp\` in seconds. */
	schedule(event) {
		if (event.type === "pool:allNotesOff") {
			this.#queue.length = 0;
			for (const slot of this.allocator.voiceSlots) if (slot.state === "PLAYING") this.#release(slot, event.timestamp);
			return;
		}
		let low = 0;
		let high = this.#queue.length;
		while (low < high) {
			const middle = low + high >>> 1;
			if (this.#queue[middle].timestamp <= event.timestamp) low = middle + 1;
			else high = middle;
		}
		this.#queue.push(event);
		for (let index = this.#queue.length - 1; index > low; index--) this.#queue[index] = this.#queue[index - 1];
		this.#queue[low] = event;
	}
	/** The MIDI note a voice plays the source at: the transposed root plus the keytracked played MIDI note. */
	#tuningMidiNote(midiNote) {
		return 60 + this.#transposeSemitones + keytrackSemitones(midiNote, this.#pitchKeytrack);
	}
	/** The played MIDI note plus transpose, used by pitch-following voice effects (feedback, AM). */
	#transposedMidiNote(midiNote) {
		return midiNote + this.#transposeSemitones;
	}
	/** \`voice.start\` options for a played MIDI note. \`glideFromMidiNote\` is a played MIDI note, or null. */
	startOptions({ midiNote, velocity, glideTime, glideFromMidiNote }) {
		const playedMidiNote = midiNote ?? 60;
		const glides = glideTime > 0 && glideFromMidiNote != null;
		return {
			velocity,
			tuningMidiNote: this.#tuningMidiNote(playedMidiNote),
			transposedMidiNote: this.#transposedMidiNote(playedMidiNote),
			...glides && {
				glideFromTuningMidiNote: this.#tuningMidiNote(glideFromMidiNote),
				glideFromTransposedMidiNote: this.#transposedMidiNote(glideFromMidiNote),
				glideSeconds: glideTime
			}
		};
	}
	/** Retunes every slot that has a note, at \`time\`. */
	setTransposeSemitones(semitones, time) {
		if (this.#transposeSemitones === semitones) return;
		this.#transposeSemitones = semitones;
		this.#retuneAll(time, true);
	}
	/** Retunes every slot that has a note, at \`time\`. */
	setPitchKeytrack(depth, time) {
		if (this.#pitchKeytrack === depth) return;
		this.#pitchKeytrack = depth;
		this.#retuneAll(time, false);
	}
	#retuneAll(timestamp, updateTransposed) {
		for (const slot of this.allocator.voiceSlots) if (slot.midiNote !== null) slot.voice.setTuningMidiNote(timestamp, this.#tuningMidiNote(slot.midiNote), RETUNE_GLIDE_SECONDS, updateTransposed ? this.#transposedMidiNote(slot.midiNote) : void 0);
	}
	/** Applies every event due before \`blockEndTime\`. Call at the top of each render block. */
	advance(blockEndTime) {
		while (this.#queue.length && this.#queue[0].timestamp < blockEndTime) this.#apply(this.#queue.shift());
	}
	#apply(event) {
		const { timestamp, midiNote } = event;
		if (event.type === "pool:noteOff") {
			for (const action of this.allocator.noteOff(midiNote)) if (action.type === "release") this.#release(action.voice, timestamp);
			else this.#retune(action.voice, {
				midiNote: action.midiNote,
				timestamp
			}, action.glideTime, true);
			return;
		}
		const glideFromMidiNote = this.#glideOriginMidiNote;
		this.#glideOriginMidiNote = midiNote;
		const decision = this.allocator.noteOn(midiNote, event.glideTime);
		if (!decision) return;
		const { glideTime } = decision;
		for (const { type, voice: slot } of decision.actions) if (type === "steal") slot.stop(timestamp);
		else if (type === "release") this.#release(slot, timestamp);
		else {
			if (type === "retune") this.#retune(slot, event, glideTime, false);
			else this.#start(slot, event, glideTime, glideFromMidiNote);
			decision.commit();
		}
	}
	#start(slot, event, glideTime, glideFromMidiNote) {
		const { triggerId, timestamp, midiNote, velocity } = event;
		if (glideTime <= 0) glideFromMidiNote = null;
		slot.postMessage({
			type: "voice:started",
			triggerId,
			midiNote,
			velocity,
			timestamp,
			glideTime,
			glideFromMidiNote
		});
		const options = this.startOptions({
			midiNote,
			velocity,
			glideTime,
			glideFromMidiNote
		});
		slot.start(triggerId, timestamp, midiNote, options);
	}
	/** \`fallback\`: a note-off returned the slot to an earlier held note. */
	#retune(slot, { midiNote, timestamp }, glideTime, fallback) {
		slot.midiNote = midiNote;
		if (fallback) this.#glideOriginMidiNote = midiNote;
		slot.voice.setTuningMidiNote(timestamp, this.#tuningMidiNote(midiNote), glideTime, this.#transposedMidiNote(midiNote));
		slot.postMessage({
			type: "voice:retuned",
			midiNote,
			timestamp,
			glideTime
		});
	}
	#release(slot, timestamp) {
		slot.postMessage({ type: "voice:releasing" });
		slot.release(timestamp);
	}
};
// src/worklets/processors/play/sample-player-processor.js
var warmedUp = false;
/**
* Plays a short silent note on a throwaway voice, so the browser compiles the render path
* now. Compiling it in the first note's block can overrun the audio thread.
*/
function warmUpRender() {
	if (warmedUp) return;
	warmedUp = true;
	const voice = new SamplePlayerVoice({
		sampleRate,
		random: () => .5,
		postMessage() {}
	});
	voice.setBuffer([/* @__PURE__ */ new Float32Array(128)]);
	voice.setEffectChain([
		"am",
		"hpf",
		"feedback",
		"lpf"
	]);
	voice.setEnvelope("gain", { shape: {
		points: [
			{
				time: 0,
				value: 0
			},
			{
				time: .001,
				value: 1
			},
			{
				time: .002,
				value: 0
			}
		],
		mode: { type: "sustain" },
		sustainPoint: 1,
		releasePoint: 1
	} });
	voice.loopEnabled = true;
	const parameters = Object.fromEntries(SAMPLE_PLAYER_WORKLET_AUDIOPARAM_DESCRIPTORS.map(({ name, defaultValue }) => [name, new Float32Array([defaultValue])]));
	const output = [/* @__PURE__ */ new Float32Array(128), /* @__PURE__ */ new Float32Array(128)];
	voice.start(0, 0);
	for (let block = 0; block < 3; block++) {
		if (block === 2) voice.release(0);
		voice.render(output, parameters, block * 128, block * 128 / sampleRate);
	}
}
/**
* One processor per player. It owns every voice: \`processorOptions.voiceCount\`
* \`VoiceSlot\`s (each wrapping a \`SamplePlayerVoice\`) sharing one \`VoicePool\`
* and one set of AudioParams. Every voice adds into \`outputs[0]\` (stereo).
*
* Voice messages with a \`voice\` index go to that voice; untagged ones go to all.
* Pool commands and flush are node-wide. Voice reports carry their index;
* initialized, flushed and voice:loaded are node-wide.
* Messages and ordering: docs/SAMPLE_PLAYER_PROCESSOR.md.
*/
var SamplePlayerProcessor = class extends AudioWorkletProcessor {
	static get parameterDescriptors() {
		return SAMPLE_PLAYER_WORKLET_AUDIOPARAM_DESCRIPTORS;
	}
	constructor(options) {
		super();
		this.pool = new VoicePool();
		this.voiceSlots = Array.from({ length: options?.processorOptions?.voiceCount ?? 1 }, (_, index) => {
			const postMessage = (message) => this.port.postMessage({
				...message,
				voice: index
			});
			const voice = new SamplePlayerVoice({
				sampleRate,
				random: () => Math.random(),
				postMessage: (message) => {
					if (message.type === "voice:ended") voiceSlot.markAvailable();
					postMessage(message);
				}
			});
			const voiceSlot = this.pool.addVoice(voice, { postMessage });
			return voiceSlot;
		});
		this.voiceSlot = this.voiceSlots[0];
		this.voice = this.voiceSlot.voice;
		this.port.onmessage = this.#handleMessage.bind(this);
		warmUpRender();
		this.port.postMessage({ type: "initialized" });
	}
	#handleMessage(event) {
		const { type, value } = event.data;
		switch (type) {
			case "flush":
				this.port.postMessage({
					type: "flushed",
					id: event.data.id
				});
				return;
			case "pool:noteOn":
			case "pool:noteOff":
			case "pool:allNotesOff":
				this.pool.schedule(event.data);
				return;
			case "pool:setLegato":
				this.pool.allocator.legato = value;
				return;
			case "pool:setTransposeSemitones":
				this.pool.setTransposeSemitones(value, currentTime);
				return;
			case "pool:setPitchKeytrack":
				this.pool.setPitchKeytrack(value, currentTime);
				return;
		}
		const index = event.data.voice;
		for (const target of index === void 0 ? this.voiceSlots : [this.voiceSlots[index]]) this.#handleVoiceMessage(target, event.data);
		if (type === "voice:setBuffer") {
			const { durationSeconds } = event.data;
			this.port.postMessage({
				type: "voice:loaded",
				durationSeconds,
				time: currentTime
			});
		}
	}
	#handleVoiceMessage(voiceSlot, data) {
		const { voice } = voiceSlot;
		const { type, value, buffer, timestamp, zeroCrossings, periods, hopSamples, playbackDirection, triggerId, target } = data;
		switch (type) {
			case "voice:setLoopQuantizePeriods":
				voice.setLoopQuantizePeriods(value);
				break;
			case "voice:setBuffer":
				voice.setBuffer(buffer);
				break;
			case "voice:setZeroCrossings":
				voice.setZeroCrossings(zeroCrossings);
				break;
			case "voice:setPitchPeriods":
				voice.setPitchPeriods(periods, hopSamples);
				break;
			case "voice:start":
				voiceSlot.start(triggerId, timestamp, data.midiNote, this.pool.startOptions(data));
				break;
			case "voice:stop":
				voiceSlot.stop(timestamp);
				break;
			case "voice:setEnvelope":
				voice.setEnvelope(target, value);
				break;
			case "voice:setLoopEnabled":
				voice.loopEnabled = value;
				break;
			case "voice:setLoopPingPong":
				voice.loopPingPong = value;
				break;
			case "voice:setPanDriftEnabled":
				voice.setPanDriftEnabled(value);
				break;
			case "voice:setPlaybackDirection":
				voice.playbackDirection = playbackDirection;
				break;
			case "voice:setStartFromLoop":
				voice.startFromLoop = value;
				break;
			case "voice:setLoopUntilRelease":
				voice.loopUntilRelease = Boolean(value);
				break;
			case "voice:reportPlayheadPosition":
				voice.reportPlayheadPosition = value;
				break;
			case "voice:setLoopLengthGlide":
				voice.setLoopLengthGlide(value);
				break;
			case "voice:setLoopPositionGlide":
				voice.setLoopPositionGlide(value);
				break;
			case "voice:setKeytrackLoopAmount":
				voice.setKeytrackLoopAmount(value);
				break;
			case "voice:setPlayheadRateMultiplier":
				voice.setPlayheadRateMultiplier(value);
				break;
			case "voice:setTimestretchMode":
				voice.setTimestretchMode(value);
				break;
			case "voice:setInterpolation":
				voice.interpolation = value;
				break;
			case "voice:setGrainMix":
				voice.setGrainMix(value);
				break;
			case "voice:setGrainSize":
				voice.setGrainSize(value);
				break;
			case "voice:setGrainStartRandom":
				voice.setGrainStartRandom(value);
				break;
			case "voice:setGrainDensity":
				voice.setGrainDensity(value);
				break;
			case "voice:setGrainShape":
				voice.setGrainShape(value);
				break;
			case "voice:setGrainLoop":
				voice.setGrainLoop(value);
				break;
			case "voice:setGrainPitch":
				voice.setGrainPitch(value);
				break;
			case "voice:setGrainDetune":
				voice.setGrainDetune(value);
				break;
			case "voice:setGrainSpread":
				voice.setGrainSpread(value);
				break;
			case "voice:setEffectChain":
				voice.setEffectChain(value);
				break;
			case "voice:setHpfCutoff":
				voice.setHpfCutoff(value, data.smoothingTime);
				break;
			case "voice:setLpfCutoff":
				voice.setLpfCutoff(value, data.smoothingTime);
				break;
			case "voice:setFeedbackAmount":
				voice.setFeedbackAmount(value);
				break;
			case "voice:setFeedbackDecay":
				voice.setFeedbackDecay(value);
				break;
			case "voice:setFeedbackLowpassCutoff":
				voice.setFeedbackLowpassCutoff(value, data.smoothingTime);
				break;
			case "voice:setFeedbackPitchScale":
				voice.setFeedbackPitchScale(value, data.smoothingTime);
				break;
			case "voice:setAmDepth":
				voice.setAmDepth(value);
				break;
			case "voice:setAmOctaveOffset":
				voice.setAmOctaveOffset(value);
				break;
			case "voice:setAmWaveform": voice.setAmWaveform(value, data.dutyCycle);
		}
	}
	process(inputs, outputs, parameters) {
		const output = outputs[0];
		this.pool.advance(currentTime + output[0].length / sampleRate);
		for (const { voice } of this.voiceSlots) if (voice.canRender) voice.render(output, parameters, currentFrame, currentTime);
		else voice.reportIdle(parameters, currentTime);
		return true;
	}
};
registerProcessor("sample-player-processor", SamplePlayerProcessor);
// src/worklets/processors/delay/feedback-delay-processor.js
registerProcessor("feedback-delay-processor", class extends AudioWorkletProcessor {
	static get parameterDescriptors() {
		return [
			{
				name: "feedbackAmount",
				defaultValue: .5,
				minValue: 0,
				maxValue: 1,
				automationRate: "k-rate"
			},
			{
				name: "delayTime",
				defaultValue: .5,
				minValue: .00012656238799684143,
				maxValue: 2,
				automationRate: "k-rate"
			},
			{
				name: "decay",
				defaultValue: 1,
				minValue: 0,
				maxValue: 1,
				automationRate: "k-rate"
			},
			{
				name: "lowpass",
				defaultValue: 1e4,
				minValue: 100,
				maxValue: 16e3,
				automationRate: "k-rate"
			}
		];
	}
	constructor() {
		super();
		this.feedbackDelay = new FeedbackDelay(sampleRate);
		this.decayStartTime = null;
		this.decayActive = false;
		this.baseFeedbackAmount = .5;
		this.setupMessageHandling();
		this.port.postMessage({ type: "initialized" });
	}
	setupMessageHandling() {
		this.port.onmessage = (event) => {
			switch (event.data.type) {
				case "setAutoGain":
					this.feedbackDelay.setAutoGain(event.data.enabled, event.data.amount);
					break;
				case "triggerDecay":
					this.decayStartTime = currentTime;
					this.decayActive = true;
					this.baseFeedbackAmount = event.data.baseFeedbackAmount || .5;
					break;
				case "stopDecay":
					this.decayActive = false;
					this.decayStartTime = null;
			}
		};
	}
	process(inputs, outputs, parameters) {
		const input = inputs[0];
		const output = outputs[0];
		if (!input || !output) return true;
		if (!this.feedbackDelay.initialized || this.feedbackDelay.buffers.length !== input.length) this.feedbackDelay.initializeBuffers(input.length);
		const baseFeedbackAmount = parameters.feedbackAmount[0];
		const delayTime = parameters.delayTime[0];
		const decay = parameters.decay[0];
		const lowpassFreq = parameters.lowpass[0];
		const channelCount = Math.min(input.length, output.length);
		const frameCount = output[0].length;
		for (let i = 0; i < frameCount; ++i) {
			let effectiveFeedbackAmount = baseFeedbackAmount;
			if (this.decayActive && this.decayStartTime !== null) {
				const elapsedTime = currentTime - this.decayStartTime + i / sampleRate;
				const delayCompensation = Math.min(100, .5 / delayTime);
				const timeConstant = Math.pow(decay, 5) * 1e3 * delayCompensation + .5;
				effectiveFeedbackAmount = baseFeedbackAmount * Math.exp(-elapsedTime / timeConstant);
				if (effectiveFeedbackAmount < .01) {
					this.decayActive = false;
					effectiveFeedbackAmount = 0;
				}
			}
			for (let c = 0; c < channelCount; c++) {
				const processed = this.feedbackDelay.process(input[c][i], c, effectiveFeedbackAmount, delayTime, lowpassFreq);
				output[c][i] = processed.outputSample;
				this.feedbackDelay.updateBuffer(c, processed.feedbackSample, processed.delaySamples);
			}
		}
		return true;
	}
});
// src/worklets/processors/delay/delay-processor.js
var DELAY_TIME_SMOOTHING_SECONDS = .2;
var DEFAULT_DELAY_CONFIG = { CHARACTER: ["filtered"] };
var DEFAULT_CHARACTER_CONFIG = {
	bitCrushed: {
		bits: 11,
		downsample: 3
	},
	filtered: {
		freq: 900,
		Q: .15
	}
};
registerProcessor("delay-processor", class extends AudioWorkletProcessor {
	static get parameterDescriptors() {
		return [{
			name: "delayTime",
			defaultValue: .5,
			minValue: .001,
			maxValue: 2,
			automationRate: "k-rate"
		}, {
			name: "feedbackAmount",
			defaultValue: 0,
			minValue: 0,
			maxValue: .99,
			automationRate: "k-rate"
		}];
	}
	constructor() {
		super();
		this.buffers = [];
		this.smoothedDelaySamples = [];
		this.delayTimeSmoothingCoefficient = onePoleSmoothingCoefficient(DELAY_TIME_SMOOTHING_SECONDS, sampleRate);
		this.characterModes = [...DEFAULT_DELAY_CONFIG.CHARACTER];
		this._bpState = [];
		this._bpFreq = DEFAULT_CHARACTER_CONFIG.filtered.freq;
		this._bpQ = DEFAULT_CHARACTER_CONFIG.filtered.Q;
		this._bpCoeffs = null;
		this._lastBpFreq = -1;
		this._lastBpQ = -1;
		this.lofiBits = DEFAULT_CHARACTER_CONFIG["bitCrushed"].bits;
		this.lofiDownsample = DEFAULT_CHARACTER_CONFIG["bitCrushed"].downsample;
		this._lofiSampleHold = [];
		this._lofiSampleCount = [];
		this.initialized = false;
		this.port.onmessage = (event) => {
			if (event.data && event.data.type === "setCharacter" && Array.isArray(event.data.modes)) this.characterModes = [...event.data.modes];
			if (event.data && event.data.type === "setBandpassFreq" && typeof event.data.hz === "number") this.setBandpassFreq(event.data.hz);
		};
		this.port.postMessage({ type: "initialized" });
	}
	setBandpassFreq(hz) {
		this._bpFreq = hz;
		this._lastBpFreq = -1;
	}
	_updateBandpassCoeffs() {
		if (this._lastBpFreq === this._bpFreq && this._lastBpQ === this._bpQ) return;
		const bpFreq = this._bpFreq;
		const bpQ = this._bpQ;
		const omega = 2 * Math.PI * bpFreq / sampleRate;
		const alpha = Math.sin(omega) / (2 * bpQ);
		const cosw = Math.cos(omega);
		const b0 = alpha;
		const b1 = 0;
		const b2 = -alpha;
		const a0 = 1 + alpha;
		const a1 = -2 * cosw;
		const a2 = 1 - alpha;
		this._bpCoeffs = {
			b0: b0 / a0,
			b1: b1 / a0,
			b2: b2 / a0,
			a1: a1 / a0,
			a2: a2 / a0
		};
		this._lastBpFreq = bpFreq;
		this._lastBpQ = bpQ;
	}
	initializeBuffers(channelCount) {
		const maxSamples = Math.floor(sampleRate * 2);
		this.buffers = [];
		this.smoothedDelaySamples = [];
		this._lofiSampleHold = [];
		this._lofiSampleCount = [];
		for (let c = 0; c < channelCount; c++) {
			this.buffers[c] = new DelayBuffer(maxSamples);
			this.smoothedDelaySamples[c] = Math.floor(sampleRate * .5);
			this._lofiSampleHold[c] = 0;
			this._lofiSampleCount[c] = 0;
		}
		this.initialized = true;
	}
	_processLoFi(delayed, c) {
		if (this._lofiSampleCount[c] % this.lofiDownsample === 0) {
			const levels = Math.pow(2, this.lofiBits);
			delayed = Math.round(delayed * levels) / levels;
			this._lofiSampleHold[c] = delayed;
		} else delayed = this._lofiSampleHold[c];
		this._lofiSampleCount[c]++;
		return delayed;
	}
	_processBandpass(delayed, c) {
		if (!this._bpState) this._bpState = [];
		if (!this._bpState[c]) this._bpState[c] = {
			x1: 0,
			x2: 0,
			y1: 0,
			y2: 0
		};
		this._updateBandpassCoeffs();
		if (!this._bpCoeffs) return delayed;
		const { b0, b1, b2, a1, a2 } = this._bpCoeffs;
		const s = this._bpState[c];
		const y = b0 * delayed + b1 * s.x1 + b2 * s.x2 - a1 * s.y1 - a2 * s.y2;
		s.x2 = s.x1;
		s.x1 = delayed;
		s.y2 = s.y1;
		s.y1 = y;
		return y;
	}
	process(inputs, outputs, parameters) {
		const input = inputs[0];
		const output = outputs[0];
		if (!input || !output || input.length === 0 || output.length === 0) return true;
		if (!input[0] || !output[0] || input[0].length === 0 || output[0].length === 0) return true;
		if (!this.initialized || this.buffers.length !== input.length) this.initializeBuffers(input.length);
		const delayTime = parameters.delayTime[0];
		const feedbackAmount = parameters.feedbackAmount[0];
		const targetDelaySamples = sampleRate * delayTime;
		const channelCount = Math.min(input.length, output.length);
		const frameCount = output[0].length;
		const smoothing = this.delayTimeSmoothingCoefficient;
		for (let i = 0; i < frameCount; ++i) for (let c = 0; c < channelCount; c++) {
			const buf = this.buffers[c];
			if (!buf) continue;
			this.smoothedDelaySamples[c] = onePoleSmooth(this.smoothedDelaySamples[c], targetDelaySamples, smoothing);
			const smoothedDelay = this.smoothedDelaySamples[c];
			const intDelay = Math.floor(smoothedDelay);
			const frac = smoothedDelay - intDelay;
			const readPtrA = (buf.writePtr - intDelay + buf.buffer.length) % buf.buffer.length;
			const readPtrB = (readPtrA - 1 + buf.buffer.length) % buf.buffer.length;
			const sampleA = buf.buffer[readPtrA];
			const sampleB = buf.buffer[readPtrB];
			let delayed = sampleA * (1 - frac) + sampleB * frac;
			for (const mode of this.characterModes) if (mode === "bitCrushed") delayed = this._processLoFi(delayed, c);
			else if (mode === "filtered") delayed = this._processBandpass(delayed, c);
			output[c][i] = compressSingleSample(delayed, .75, 4, {
				enabled: true,
				type: "soft",
				outputRange: {
					min: -.9,
					max: .9
				}
			});
			const inputSample = input[c] && input[c][i] !== void 0 ? input[c][i] : 0;
			buf.write(inputSample + delayed * feedbackAmount);
			buf.updatePointers(intDelay);
		}
		return true;
	}
});
// src/worklets/processors/reverb/dattorro-reverb-processor.js
var DattorroReverb = class extends AudioWorkletProcessor {
	static get parameterDescriptors() {
		return [
			[
				"preDelay",
				0,
				0,
				sampleRate - 1,
				"k-rate"
			],
			[
				"bandwidth",
				.9999,
				0,
				1,
				"k-rate"
			],
			[
				"inputDiffusion1",
				.75,
				0,
				1,
				"k-rate"
			],
			[
				"inputDiffusion2",
				.625,
				0,
				1,
				"k-rate"
			],
			[
				"decay",
				.5,
				0,
				1,
				"k-rate"
			],
			[
				"decayDiffusion1",
				.7,
				0,
				.999999,
				"k-rate"
			],
			[
				"decayDiffusion2",
				.5,
				0,
				.999999,
				"k-rate"
			],
			[
				"damping",
				.005,
				0,
				1,
				"k-rate"
			],
			[
				"excursionRate",
				.5,
				0,
				2,
				"k-rate"
			],
			[
				"excursionDepth",
				.7,
				0,
				2,
				"k-rate"
			],
			[
				"wet",
				.3,
				0,
				1,
				"k-rate"
			],
			[
				"dry",
				.6,
				0,
				1,
				"k-rate"
			]
		].map((x) => /* @__PURE__ */ new Object({
			name: x[0],
			defaultValue: x[1],
			minValue: x[2],
			maxValue: x[3],
			automationRate: x[4]
		}));
	}
	constructor(options) {
		super(options);
		this._Delays = [];
		this._pDLength = sampleRate + (128 - sampleRate % 128);
		this._preDelay = new Float32Array(this._pDLength);
		this._pDWrite = 0;
		this._lp1 = 0;
		this._lp2 = 0;
		this._lp3 = 0;
		this._excPhase = 0;
		const SHORT_DELAY_SCALE = .5;
		[
			.004771345,
			.003595309,
			.012734787,
			.009307483,
			.022579886,
			.149625349,
			.060481839,
			.1249958,
			.030509727,
			.141695508,
			.089244313,
			.106280031
		].map((x) => x * SHORT_DELAY_SCALE).forEach((x) => this.makeDelay(x));
		this._taps = Int16Array.from([
			.008937872,
			.099929438,
			.064278754,
			.067067639,
			.066866033,
			.006283391,
			.035818689,
			.011861161,
			.121870905,
			.041262054,
			.08981553,
			.070931756,
			.011256342,
			.004065724
		], (x) => Math.round(x * sampleRate));
		this.port.postMessage({ type: "initialized" });
	}
	makeDelay(length) {
		let len = Math.round(length * sampleRate);
		let nextPow2 = 2 ** Math.ceil(Math.log2(len));
		this._Delays.push([
			new Float32Array(nextPow2),
			len - 1,
			0,
			nextPow2 - 1
		]);
	}
	writeDelay(index, data) {
		return this._Delays[index][0][this._Delays[index][1]] = data;
	}
	readDelay(index) {
		return this._Delays[index][0][this._Delays[index][2]];
	}
	readDelayAt(index, i) {
		let d = this._Delays[index];
		return d[0][d[2] + i & d[3]];
	}
	readDelayCAt(index, i) {
		let d = this._Delays[index], frac = i - ~~i, int = ~~i + d[2] - 1, mask = d[3];
		let x0 = d[0][int++ & mask], x1 = d[0][int++ & mask], x2 = d[0][int++ & mask], x3 = d[0][int & mask];
		let a = (3 * (x1 - x2) - x0 + x3) / 2, b = 2 * x2 + x0 - (5 * x1 + x3) / 2, c = (x2 - x0) / 2;
		return ((a * frac + b) * frac + c) * frac + x1;
	}
	process(inputs, outputs, parameters) {
		const TWO_PI = 6.283185307179586;
		const TWO_PI_DETUNE = 6.284702653297906;
		const pd = ~~parameters.preDelay[0], bw = parameters.bandwidth[0], fi = parameters.inputDiffusion1[0], si = parameters.inputDiffusion2[0], dc = parameters.decay[0], ft = parameters.decayDiffusion1[0], st = parameters.decayDiffusion2[0], dp = 1 - parameters.damping[0], ex = parameters.excursionRate[0] / sampleRate, ed = parameters.excursionDepth[0] * sampleRate / 1e3, we = parameters.wet[0] * .6, dr = parameters.dry[0];
		if (inputs[0].length == 2) for (let i = 127; i >= 0; i--) {
			this._preDelay[this._pDWrite + i] = (inputs[0][0][i] + inputs[0][1][i]) * .5;
			outputs[0][0][i] = inputs[0][0][i] * dr;
			outputs[0][1][i] = inputs[0][1][i] * dr;
		}
		else if (inputs[0].length > 0) {
			this._preDelay.set(inputs[0][0], this._pDWrite);
			for (let i = 127; i >= 0; i--) outputs[0][0][i] = outputs[0][1][i] = inputs[0][0][i] * dr;
		} else this._preDelay.set(/* @__PURE__ */ new Float32Array(128), this._pDWrite);
		let i = 0;
		while (i < 128) {
			let lo = 0, ro = 0;
			this._lp1 += bw * (this._preDelay[(this._pDLength + this._pDWrite - pd + i) % this._pDLength] - this._lp1);
			let pre = this.writeDelay(0, this._lp1 - fi * this.readDelay(0));
			pre = this.writeDelay(1, fi * (pre - this.readDelay(1)) + this.readDelay(0));
			pre = this.writeDelay(2, fi * pre + this.readDelay(1) - si * this.readDelay(2));
			pre = this.writeDelay(3, si * (pre - this.readDelay(3)) + this.readDelay(2));
			let split = si * pre + this.readDelay(3);
			let exc = ed * (1 + Math.cos(this._excPhase * TWO_PI));
			let exc2 = ed * (1 + Math.sin(this._excPhase * TWO_PI_DETUNE));
			let temp = this.writeDelay(4, split + dc * this.readDelay(11) + ft * this.readDelayCAt(4, exc));
			this.writeDelay(5, this.readDelayCAt(4, exc) - ft * temp);
			this._lp2 += dp * (this.readDelay(5) - this._lp2);
			temp = this.writeDelay(6, dc * this._lp2 - st * this.readDelay(6));
			this.writeDelay(7, this.readDelay(6) + st * temp);
			temp = this.writeDelay(8, split + dc * this.readDelay(7) + ft * this.readDelayCAt(8, exc2));
			this.writeDelay(9, this.readDelayCAt(8, exc2) - ft * temp);
			this._lp3 += dp * (this.readDelay(9) - this._lp3);
			temp = this.writeDelay(10, dc * this._lp3 - st * this.readDelay(10));
			this.writeDelay(11, this.readDelay(10) + st * temp);
			lo = this.readDelayAt(9, this._taps[0]) + this.readDelayAt(9, this._taps[1]) - this.readDelayAt(10, this._taps[2]) + this.readDelayAt(11, this._taps[3]) - this.readDelayAt(5, this._taps[4]) - this.readDelayAt(6, this._taps[5]) - this.readDelayAt(7, this._taps[6]);
			ro = this.readDelayAt(5, this._taps[7]) + this.readDelayAt(5, this._taps[8]) - this.readDelayAt(6, this._taps[9]) + this.readDelayAt(7, this._taps[10]) - this.readDelayAt(9, this._taps[11]) - this.readDelayAt(10, this._taps[12]) - this.readDelayAt(11, this._taps[13]);
			outputs[0][0][i] += lo * we;
			outputs[0][1][i] += ro * we;
			this._excPhase += ex;
			if (this._excPhase >= 1) this._excPhase -= 1;
			i++;
			const delays = this._Delays;
			for (let j = 0; j < delays.length; j++) {
				const d = delays[j];
				d[1] = d[1] + 1 & d[3];
				d[2] = d[2] + 1 & d[3];
			}
		}
		this._pDWrite = (this._pDWrite + 128) % this._pDLength;
		return true;
	}
};
registerProcessor("dattorro-reverb-processor", DattorroReverb);
// src/worklets/processors/distortion/distortion-processor.js
var CLIP_OUTPUT_CEILING = .3;
var Distortion = class {
	constructor() {
		this.limitingMode = "hard-clipping";
	}
	applyDrive(sample, driveAmount) {
		if (driveAmount <= 0) return sample;
		return sample * (1 + driveAmount * 3);
	}
	applyClipping(sample, clippingAmount, clipThreshold) {
		if (clippingAmount <= 0) return sample;
		let clippedSample;
		switch (this.limitingMode) {
			case "soft-clipping":
				clippedSample = CLIP_OUTPUT_CEILING * Math.tanh(sample / clipThreshold);
				break;
			case "hard-clipping":
				clippedSample = CLIP_OUTPUT_CEILING * Math.max(-1, Math.min(1, sample / clipThreshold));
				break;
			default: clippedSample = sample;
		}
		return sample * (1 - clippingAmount) + clippedSample * clippingAmount;
	}
	setLimitingMode(mode) {
		this.limitingMode = mode;
	}
};
registerProcessor("distortion-processor", class extends AudioWorkletProcessor {
	static get parameterDescriptors() {
		return [
			{
				name: "distortionDrive",
				defaultValue: 0,
				minValue: 0,
				maxValue: 1,
				automationRate: "a-rate"
			},
			{
				name: "clippingAmount",
				defaultValue: 0,
				minValue: 0,
				maxValue: 1,
				automationRate: "a-rate"
			},
			{
				name: "clippingThreshold",
				defaultValue: .5,
				minValue: .001,
				maxValue: 1,
				automationRate: "k-rate"
			}
		];
	}
	constructor() {
		super();
		this.distortion = new Distortion();
		this.setupMessageHandling();
		this.port.postMessage({ type: "initialized" });
	}
	setupMessageHandling() {
		this.port.onmessage = (event) => {
			switch (event.data.type) {
				case "setLimitingMode":
					this.distortion.setLimitingMode(event.data.mode);
					break;
				default: console.warn("distortion-processor: Unsupported message");
			}
		};
	}
	process(inputs, outputs, parameters) {
		const input = inputs[0];
		const output = outputs[0];
		if (!input || !output) return true;
		const clipThreshold = parameters.clippingThreshold[0];
		for (let i = 0; i < output[0].length; ++i) {
			const distortionDrive = parameters.distortionDrive[Math.min(i, parameters.distortionDrive.length - 1)];
			const clippingAmount = parameters.clippingAmount[Math.min(i, parameters.clippingAmount.length - 1)];
			for (let c = 0; c < Math.min(input.length, output.length); c++) {
				let sample = input[c][i];
				sample = this.distortion.applyDrive(sample, distortionDrive);
				sample = this.distortion.applyClipping(sample, clippingAmount, clipThreshold);
				output[c][i] = sample;
			}
		}
		return true;
	}
});
// src/worklets/processors/monitor/level-meter-processor.js
registerProcessor("level-meter-processor", class extends AudioWorkletProcessor {
	constructor(options) {
		super();
		const { reportIntervalMs = 100, clipThreshold = 1 } = options?.processorOptions ?? {};
		this.reportInterval = reportIntervalMs / 1e3 * sampleRate;
		this.clipThreshold = clipThreshold;
		this.clipCount = 0;
		this.resetWindow();
	}
	resetWindow() {
		this.peak = 0;
		this.sumSquares = 0;
		this.samples = 0;
		this.frames = 0;
	}
	process(inputs) {
		const channels = inputs[0];
		if (!channels || channels.length === 0) return true;
		for (const channel of channels) {
			for (let i = 0; i < channel.length; i++) {
				const sample = channel[i];
				const abs = Math.abs(sample);
				if (abs > this.peak) this.peak = abs;
				if (abs > this.clipThreshold) this.clipCount++;
				this.sumSquares += sample * sample;
			}
			this.samples += channel.length;
		}
		this.frames += channels[0].length;
		if (this.frames >= this.reportInterval) {
			this.port.postMessage({
				peak: this.peak,
				rms: Math.sqrt(this.sumSquares / this.samples),
				clipCount: this.clipCount
			});
			this.resetWindow();
		}
		return true;
	}
});
`],{type:`application/javascript`}));try{await e.audioWorklet.addModule(t)}finally{URL.revokeObjectURL(t)}return{success:!0,loadedPath:`blob-url`,timestamp:new Date().toISOString()}}Object.values({masterGain:{name:`masterGain`,defaultValue:1,minValue:0,maxValue:2,automationRate:`k-rate`},pan:{name:`pan`,defaultValue:0,minValue:-1,maxValue:1,automationRate:`k-rate`},playbackRate:{name:`playbackRate`,defaultValue:1,minValue:.1,maxValue:24,automationRate:`a-rate`},detune:{name:`detune`,defaultValue:0,minValue:-4800,maxValue:4800,automationRate:`a-rate`},loopStart:{name:`loopStart`,defaultValue:0,minValue:0,maxValue:9999,automationRate:`a-rate`},loopEnd:{name:`loopEnd`,defaultValue:9999,minValue:0,maxValue:9999,automationRate:`a-rate`},trimStart:{name:`trimStart`,defaultValue:0,minValue:0,maxValue:9999,automationRate:`a-rate`},trimEnd:{name:`trimEnd`,defaultValue:9999,minValue:0,maxValue:9999,automationRate:`a-rate`},loopDurationDriftAmount:{name:`loopDurationDriftAmount`,defaultValue:0,minValue:0,maxValue:1,automationRate:`k-rate`}});function xt(e,t,n=0,r=e.length){let i=new Float32Array(Math.max(0,Math.min(r,e.length)-n));return e.copyFromChannel(i,t,n),i}function St(e,t=!1){if(e==null)return!1;let n=.001;if(e.duration<n)return console.warn(`Audio duration is too short: ${e.duration} seconds. Must be longer than ${n} seconds`),!1;if(e.duration>240)return console.warn(`Audio duration is too long: ${e.duration} seconds. Must be shorter than 240 seconds`),!1;if(e.numberOfChannels<1||e.numberOfChannels>2)return console.warn(`Invalid number of audio channels.`),!1;let r=!1,i=0,a=0;for(let t=0;t<e.numberOfChannels;t++)try{let n=xt(e,t);if(!n||n.length===0)return!1;let o=0;for(let e=0;e<n.length;e++){let t=Math.abs(n[e]);t>0&&(r=!0),t>i&&(i=t),o+=t*t}let s=Math.sqrt(o/n.length);if(s>a&&(a=s),r)break}catch{return!1}if(r){if(t){let t=20*Math.log10(i),n=20*Math.log10(a);console.log(`AudioBuffer Analysis:
      Duration: ${e.duration} seconds
      Peak amplitude: ${i.toFixed(4)} (${t.toFixed(1)} dB)
      RMS amplitude: ${a.toFixed(4)} (${n.toFixed(1)} dB)
    `)}}else console.warn(`Invalid Buffer: No non-zero data.`);return r}function K(e,t,n=.9){let r=t.numberOfChannels,i=t.length,a=t.sampleRate,o=Array.from({length:r},(e,n)=>xt(t,n)),s=0;for(let e=0;e<r;e++){let t=o[e];for(let e=0;e<i;e++){let n=Math.abs(t[e]);n>s&&(s=n)}}if(s===0)return t;let c=n/s,l=e.createBuffer(r,i,a);for(let e=0;e<r;e++){let t=o[e],n=l.getChannelData(e);for(let e=0;e<i;e++)n[e]=t[e]*c}return l}var Ct=1e-4;function wt(e,t){let n=t.threshold??Ct,r=[],i=[];for(let a=1;a<e.length;a++){let o;if(Math.abs(e[a])<n)o=a;else if(Math.sign(e[a])!==Math.sign(e[a-1])){let t=-e[a-1]/(e[a]-e[a-1]);o=a-1+t}o!==void 0&&(t.unit!==`seconds`&&r.push(Math.round(o)),t.unit!==`samples`&&i.push(o/t.sampleRate))}return t.unit===`both`?{samples:r,seconds:i}:t.unit===`samples`?r:i}var Tt=[[`C`],[`C#`,`Db`],[`D`],[`D#`,`Eb`],[`E`],[`F`],[`F#`,`Gb`],[`G`],[`G#`,`Ab`],[`A`],[`A#`,`Bb`],[`B`]];function Et(e){return 2**(e/12)}function Dt(e){return 2**(e/1200)}function Ot(e,t){return e+t}function kt(e,t){return t+12*Math.log2(e)}function At(e,t=440){return t*Et(e-69)}function jt(e,t=`semitones`,n=440,r){let i=12*Math.log2(e/n)+69;if(t===`scale`&&r){let e=Math.floor(i/12),t=(i%12+12)%12,n=r.reduce((e,n)=>Math.abs(n-t)<Math.abs(e-t)?n:e);return e*12+n}return t===`semitones`?Math.round(i):i}function Mt(e=0,t=9,n=440,r=4){let i=[];for(let a=e*12;a<=t*12+(t===8?0:11);a++){let e=At(a+12,n);i.push(Number(e.toFixed(r)))}return i}function q(e){return typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<=127}var Nt=Mt(0,9);Nt.map(e=>1/e);var Pt=Array.from({length:Nt.length},(e,t)=>{let n=Math.floor(t/12)-1;return`${Tt[t%12][0]}${n}`}),Ft=Tt,It=Nt,Lt=Pt,Rt=e=>zt(jt(It.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t)));function zt(e){let t=At(e),n=Math.floor(e/12)-1;return{name:Ft[e%12][0],octave:n,midiNote:e,frequency:t,period:1/t}}function Bt(){let e={};return Lt.forEach((t,n)=>{e[t]=It[n]}),Vt(e),Ht(e)}function Vt(e){let t=[[`C#`,`Db`],[`D#`,`Eb`],[`F#`,`Gb`],[`G#`,`Ab`],[`A#`,`Bb`]];for(let n=0;n<=8;n++)for(let[r,i]of t){let t=`${r}${n}`,a=`${i}${n}`;t in e&&!(a in e)?e[a]=e[t]:a in e&&!(t in e)&&(e[t]=e[a])}}function Ht(e){return Object.fromEntries(Object.entries(e).sort((e,t)=>e[1]-t[1]))}var Ut=Bt();Object.fromEntries(Object.entries(Ut).map(([e,t])=>[e,1/t]));function Wt(e,t,n){if(!e){let e=n?`\nContext: ${JSON.stringify(n)}`:``;throw Error(`Assertion failed${t?`: ${t}`:``}${e}`)}}var Gt=(e,t,n,r={warn:!1})=>{if(r.warn&&(e<t||e>n)){let i=r.name?`(${r.name})`:``;console.warn(`Value${i} ${e} is outside range [${t}, ${n}], clamping to ${e<t?t:n}`)}return Math.max(t,Math.min(n,e))},Kt=(e,t,n,r,i,a={warn:!0})=>{if(e<t||e>n){let r=a.name?`(${a.name})`:``;a.warn&&console.warn(`Input value${r} ${e} is outside nominal range [${t}, ${n}]`),e=Gt(e,t,n)}return n===t?(i+r)/2:Gt((e-t)*(i-r)/(n-t)+r,Math.min(r,i),Math.max(r,i))};function qt(e,t){let{inputRange:n,outputRange:r,curve:i=`linear`}=t;(e>n.max||e<n.min)&&console.warn(`interpolate: Value outside of input range, will be clamped`);let a=(Math.max(n.min,Math.min(e,n.max))-n.min)/(n.max-n.min);switch(i){case`linear`:break;case`power1`:a**=1/1.5;break;case`power2`:a**=1/2;break;case`power3`:a**=1/3;break;case`power4`:a**=1/4;break;case`expo`:a=a===0?0:2**(10*(a-1));break;case`log`:a=Math.log(1+9*a)/Math.log(10);break;case`sine`:a=1-Math.cos(a*Math.PI/2);break;case`circ`:a=1-Math.sqrt(1-a*a);break;default:typeof i==`number`&&(a**=1/i)}return r.min+a*(r.max-r.min)}var Jt=null,Yt={},Xt=!1;function Zt(e={}){return Wt(!Jt||Jt.state===`closed`,`A global AudioContext already exists. Use getGlobalAudioContext(), or await its close() before creating a new one.`),Yt=e,Jt=new AudioContext(Yt),Jt.state===`suspended`&&$t(),Jt}function Qt(){return!Jt||Jt.state===`closed`?Zt(Yt):(Jt.state===`suspended`&&$t(),Jt)}function $t(){if(Xt||typeof document>`u`)return;Xt=!0;let e=[`click`,`touchstart`,`keydown`],t=()=>{e.forEach(e=>document.removeEventListener(e,t)),Xt=!1,Jt?.resume()};e.forEach(e=>document.addEventListener(e,t))}function en(){return typeof AudioContext<`u`&&`setSinkId`in AudioContext.prototype}async function tn(){return(await navigator.mediaDevices.enumerateDevices()).filter(e=>e.kind===`audiooutput`)}async function nn(){return(await navigator.mediaDevices.enumerateDevices()).filter(e=>e.kind===`audioinput`)}async function rn(e,t){Wt(en(),`AudioContext.setSinkId is not supported in this browser`),await(t??Qt()).setSinkId(e==="default"?``:e)}function an(e){let{sinkId:t}=e??Qt();return typeof t==`string`?t:``}function on(e,t,n,r){let i=Math.min(t+n,e.length);for(let a=t;a<i;a++){let i=(a-t)/n,o=.5-.5*Math.cos(Math.PI*i);e[a]*=r===`in`?o:1-o}}function sn(e){return Math.max(Math.ceil(2e-4*e),8)}function cn(e,t,n,r,i){let a=t.numberOfChannels,o=r-n,s=e.createBuffer(a,o,t.sampleRate),c=e=>e==="default"?sn(t.sampleRate):Math.max(0,Math.floor(e/1e3*t.sampleRate)),l=c(i.in),u=c(i.out);for(let e=0;e<a;e++){let i=s.getChannelData(e);i.set(xt(t,e,n,r)),l+u<=o&&(l>0&&on(i,0,l,`in`),u>0&&on(i,o-u,u,`out`))}return s}async function ln(e,t){if(e.sampleRate===t)return e;let n=new OfflineAudioContext({numberOfChannels:e.numberOfChannels,length:Math.max(1,Math.round(e.length*t/e.sampleRate)),sampleRate:t}),r=new AudioBufferSourceNode(n,{buffer:e});return r.connect(n.destination),r.start(),n.startRendering()}function un(e,t,n=.5,r=4,i=1){let a=t.numberOfChannels,o=t.length,s=t.sampleRate,c=Array.from({length:a},(e,n)=>xt(t,n)),l=0;for(let e=0;e<a;e++){let t=c[e];for(let e=0;e<o;e++){let n=Math.abs(t[e]);n>l&&(l=n)}}let u=i;if(l>0){let e=.95/(l<=n?l:n+(l-n)/r);u=Math.min(i,e),l>.9&&(u=Math.min(u,1.2))}let d=e.createBuffer(a,o,s);for(let e=0;e<a;e++){let t=c[e],i=d.getChannelData(e);for(let e=0;e<o;e++){let a=t[e],o=Math.abs(a),s;if(o<=n)s=a*u;else{let e=n+(o-n)/r;s=(a<0?-1:1)*e*u}i[e]=Math.max(-.99,Math.min(.99,s))}}return d}function dn(e){let t=0,n=0,r=0;for(let i=0;i<e.numberOfChannels;i++){let a=xt(e,i);for(let e=0;e<a.length;e++){let i=Math.abs(a[e]);i>t&&(t=i),n+=a[e]*a[e],r++}}let i=r>0?Math.sqrt(n/r):0,a=i>0?t/i:0;return a<5.5?{shouldCompress:!1,crestFactor:a}:a<7?{shouldCompress:!0,crestFactor:a,suggestedSettings:{threshold:.5,ratio:2,makeupGain:1}}:{shouldCompress:!0,crestFactor:a,suggestedSettings:{threshold:.3,ratio:4,makeupGain:1}}}function fn(e,t,n=`samples`){let r=e.numberOfChannels,i=e.sampleRate,a=Array.from({length:r},(t,n)=>xt(e,n));if(a.length===0||!a[0])throw Error(`AudioBuffer must contain at least one audio channel`);let o=a[0].length;function s(){for(let e=0;e<o;e++)if(Math.max(...a.map(t=>Math.abs(t[e])))>t)return n===`seconds`?e/i:e;return 0}function c(){for(let e=o-1;e>=0;e--)if(Math.max(...a.map(t=>Math.abs(t[e])))>t)return n===`seconds`?e/i:e;return n===`seconds`?(o-1)/i:o-1}return{start:s(),end:c()}}var pn=30,mn=1e3,hn={off:0,low:.1,medium:.2,high:.3},gn=.95;async function _n(e,t=`medium`){let n=xt(e,0),r=hn[t],i=Float32Array.from(n,Math.abs).sort(),a=i.length;for(;a>0&&Number.isNaN(i[a-1]);)a--;a<i.length&&console.warn(`detectSinglePitchAC: ignoring ${i.length-a} NaN sample(s) in the input buffer`);let o=a>0?i[Math.floor((a-1)*gn)]:0,s=r>0?n.map(e=>Math.abs(e)>r*o?e:0):n,c=Math.floor(e.sampleRate/mn),l=Math.floor(e.sampleRate/pn),u=new Float32Array(l);for(let e=c;e<u.length;e++){let t=0;for(let n=0;n<s.length-e;n++)t+=s[n]*s[n+e];u[e]=t}let d=c;for(let e=c;e<l;e++)u[e]>u[d]&&(d=e);for(let e=6;e>=2;e--){let t=Math.round(d/e);if(t<c)continue;let n=Math.max(1,Math.round(t*.02)),r=t,i=Math.max(c,t-n),a=Math.min(l-1,t+n);for(let e=i;e<=a;e++)u[e]>u[r]&&(r=e);if(u[r]>=.8*u[d]){d=r;break}}let f=d,p=0;if(f>0&&f<u.length-1){let e=u[f-1],t=u[f],n=u[f+1],r=2*(2*t-e-n),i=Math.abs(r)<1e-6?0:(n-e)/r;p=Math.max(-.5,Math.min(.5,i))}let m=u[d],h=s.reduce((e,t)=>e+t*t,0),g=s.length/(s.length-d),_=h>0?m/h*g:0,v=Math.max(0,Math.min(1,_));return{frequency:e.sampleRate/(f+p),periodicity:v}}var vn={normalize:{enabled:!0,maxAmplitudePeak:.98},compress:{enabled:!1},trimSilence:{enabled:!0,threshold:.005},fadeMs:{in:`default`,out:`default`},tune:{detectPitch:!0,autotune:!0,targetMidiNote:60,minPeriodicity:.35},hpf:{auto:!0},getZeroCrossings:!0};async function yn(e,t,n={}){let{fadeMs:r=vn.fadeMs,hpf:i=vn.hpf,getZeroCrossings:a=vn.getZeroCrossings}=n;if(n.skipPreProcessing){let e={audiobuffer:t};return a&&(e.zeroCrossings=wt(xt(t,0),{unit:`seconds`,sampleRate:t.sampleRate})),e}let o={...vn.normalize,...n.normalize},s={...vn.compress,...n.compress},c={...vn.trimSilence,...n.trimSilence},l={...vn.tune,...n.tune},u=l.minPeriodicity??vn.tune?.minPeriodicity??.35,d=t,f={};if(c?.enabled){let{start:t,end:n}=fn(d,c.threshold??.01);d=cn(e,d,t,n,r)}let p=.9,m=un(e,d,.5,2,1);if(m=K(e,m,p),i){if(`cutoff`in i)d=await On(d,i.cutoff??80);else if(`auto`in i&&i.auto){let e=await En(m),t=e.periodicity>=u&&e.frequency>30&&e.frequency<350;d=await On(d,t?e.frequency:80)}m=un(e,d,.5,2,1),m=K(e,m,p)}if(o?.enabled&&(d=K(e,d,o.maxAmplitudePeak)),s?.enabled){let t=s.threshold!==void 0||s.ratio!==void 0||s.makeupGain!==void 0?{threshold:s.threshold??.5,ratio:s.ratio??2,makeupGain:s.makeupGain??1}:dn(d).suggestedSettings;t&&(d=un(e,d,t.threshold,t.ratio,t.makeupGain))}if(l?.detectPitch||l?.autotune||i&&`auto`in i&&i.auto){let e=await En(m),t=l?.targetMidiNote||60,n=Dn(e.midiNote,t);f.detectedPitch={fundamentalHz:e.frequency,transpositionSemitones:n,periodicity:e.periodicity}}return l?.autotune&&(!f.detectedPitch||!Number.isFinite(f.detectedPitch.transpositionSemitones??NaN)||f.detectedPitch.periodicity<u?console.info(`Skipped autotune: input is not periodic enough (${f.detectedPitch?.periodicity.toFixed(3)??`n/a`} < ${u})`):Math.abs(f.detectedPitch.transpositionSemitones)<.1?console.info(`Skipped autotune - detected pitch is already C`):d=Tn(e,d,f.detectedPitch.transpositionSemitones)),o?.enabled&&(d=K(e,d,o.maxAmplitudePeak)),a&&(f.zeroCrossings=wt(xt(d,0),{unit:`seconds`,sampleRate:d.sampleRate})),{...f,audiobuffer:d}}var bn=16,xn=8.6,Sn=.94,Cn=512;function wn(e){let t=1,n=1;for(let r=1;r<30;r++)n*=(e/(2*r))**2,t+=n;return t}function Tn(e,t,n){let r=Et(n),i=t.length,a=Math.round(i/r),o=e.createBuffer(t.numberOfChannels,a,t.sampleRate),s=Math.min(1,1/r)*Sn,c=Math.ceil(bn/s),l=new Float32Array(c*Cn+2),u=wn(xn);for(let e=0;e<l.length;e++){let t=e/Cn,n=t/c,r=n>=1?0:wn(xn*Math.sqrt(1-n*n))/u,i=Math.PI*s*t;l[e]=s*(t===0?1:Math.sin(i)/i)*r}for(let e=0;e<t.numberOfChannels;e++){let n=xt(t,e),s=o.getChannelData(e);for(let e=0;e<a;e++){let t=e*r,a=Math.floor(t),o=Math.max(0,a-c+1),u=Math.min(i-1,a+c),d=0;for(let e=o;e<=u;e++){let r=Math.abs(t-e)*Cn,i=Math.floor(r),a=r-i;d+=n[e]*(l[i]*(1-a)+l[i+1]*a)}s[e]=d}}return o}async function En(e){let{frequency:t,periodicity:n}=await _n(e),r=Rt(t),i=jt(t,`none`);return console.table({frequency:t,periodicity:n,targetNoteInfo:r,playbackRateMultiplier:r.frequency/t,midiNote:i}),{frequency:t,periodicity:n,midiNote:i}}function Dn(e,t){let n=t-e;for(;n>6;)n-=12;for(;n<-6;)n+=12;return n}async function On(e,t,n=.5){let r=new OfflineAudioContext(e.numberOfChannels,e.length,e.sampleRate),i=r.createBufferSource(),a=r.createBiquadFilter();return a.type=`highpass`,a.frequency.value=t,a.Q.value=n,i.buffer=e,i.connect(a),a.connect(r.destination),i.start(0),await r.startRendering()}var kn=2e4;function An(e){return e&&e>0?e/2-1e3:kn}function jn(e,t){return Math.max(20,Math.min(An(t),e))}var Mn=200;function Nn(e,t){return typeof t==`number`&&Number.isFinite(t)&&t>=e.min&&t<=e.max&&(!e.allowedValues||e.allowedValues.includes(t))}var Pn=(e,t)=>((t-e.min)/(e.max-e.min))**(1/(e.curve??1)),Fn=e=>`${(e*100).toFixed(0)}%`,In=e=>t=>Fn(Pn(J[e],t)),Ln=e=>e>=1?`${e.toFixed(1)}Hz`:`${e.toFixed(2)}Hz`,Rn=e=>`${(e/1e3).toFixed(1)}kHz`,zn=e=>e>=1e3?Rn(e):Ln(e),Bn=(e,t)=>`${(e*t).toFixed(2)}s`,Vn=(e,t)=>{let n=e*t*1e3;return`${n.toFixed(+(Math.abs(n)<10))}ms`},Hn=(e,t)=>Math.abs(e*t)<1?Vn(e,t):Bn(e,t);function Un(e){return e}var J=Un({volume:{label:`Volume`,min:0,max:1,defaultValue:.75,format:In(`volume`),apply:(e,t)=>e.setVolume(t)},dryWet:{label:`Dry/Wet`,min:0,max:1,defaultValue:.5,format:In(`dryWet`),apply:(e,t)=>e.setDryWetMix({dry:1-t,wet:t})},glide:{label:`Glide`,min:0,max:1,defaultValue:0,step:.001,format:e=>e.toFixed(3),apply:(e,t)=>e.setGlideTime(t)},lowpassFilter:{label:`LPF`,min:40,max:An(),defaultValue:An(),curve:5,format:zn,apply:(e,t)=>e.setLpfCutoff(t)},highpassFilter:{label:`HPF`,min:20,max:An(),defaultValue:40,curve:5,format:zn,apply:(e,t)=>e.setHpfCutoff(t)},feedback:{label:`Feedback`,min:0,max:1,defaultValue:0,step:.001,curve:2.5,format:In(`feedback`),apply:(e,t)=>e.setFeedbackAmount(t)},feedbackPitch:{label:`FB-Pitch`,min:.25,max:4,defaultValue:.5,allowedValues:[.25,.5,1,2,3,4],curve:2,apply:(e,t)=>e.setFeedbackPitchScale(t)},feedbackDecay:{label:`FB-Decay`,min:.01,max:1,defaultValue:.15,curve:1.5,format:In(`feedbackDecay`),apply:(e,t)=>e.setFeedbackDecay(t)},feedbackLpf:{label:`FB-LPF`,min:400,max:16e3,defaultValue:6e3,curve:5,format:zn,apply:(e,t)=>e.setFeedbackLowpassCutoff(t)},distortion:{label:`Distortion`,min:0,max:1,defaultValue:0,curve:1.5,format:In(`distortion`),apply:(e,t)=>e.setDistortionMacro(t)},amMod:{label:`AM`,min:0,max:1,defaultValue:0,format:In(`amMod`),apply:(e,t)=>e.setModulationDepth(`AM`,t)},amModOctaveOffset:{label:`AM Octave`,min:-4,max:3,defaultValue:1,step:1,apply:(e,t)=>e.setAMModOctaveOffset(t)},reverbSend:{label:`Reverb Send`,min:0,max:1,defaultValue:0,format:In(`reverbSend`),apply:(e,t)=>e.sendToFx(`reverb`,t)},reverbSize:{label:`Reverb Size`,min:0,max:1,defaultValue:.5,format:In(`reverbSize`),apply:(e,t)=>e.setReverbAmount(t)},delaySend:{label:`Delay Send`,min:0,max:1,defaultValue:0,curve:2,format:In(`delaySend`),apply:(e,t)=>e.sendToFx(`delay`,t)},delayTime:{label:`Delay Time`,min:.005,max:1.5,defaultValue:.1,curve:2,format:e=>`${e.toFixed(3)}s`,apply:(e,t)=>e.setDelayTime(t)},delayFeedback:{label:`Delay Feedback`,min:0,max:1,defaultValue:.2,curve:1,format:In(`delayFeedback`),apply:(e,t)=>e.setDelayFeedback(t)},gainLFORate:{label:`Amp LFO Rate`,min:0,max:1,defaultValue:.03,curve:5,format:e=>zn(e*100+.1),apply:(e,t)=>e.setGainLFOFrequency(t*100+.1)},gainLFODepth:{label:`Amp LFO Depth`,min:0,max:1,defaultValue:0,curve:1.5,format:In(`gainLFODepth`),apply:(e,t)=>e.setGainLFODepth(t)},pitchLFORate:{label:`Pitch LFO Rate`,min:0,max:1,defaultValue:.015,curve:5,format:e=>zn(e*100+.1),apply:(e,t)=>e.setPitchLFOFrequency(t*100+.1)},pitchLFODepth:{label:`Pitch LFO Depth`,min:0,max:1,defaultValue:0,curve:2,format:e=>`${(e*Mn).toFixed(0)} cents`,apply:(e,t)=>e.setPitchLFODepth(t*Mn)},trimStart:{label:`Start`,min:0,max:1,defaultValue:0,step:.001,format:Hn,apply:(e,t)=>e.setTrimStart(t*e.sampleDuration)},trimEnd:{label:`End`,min:0,max:1,defaultValue:1,step:.001,format:Hn,apply:(e,t)=>e.setTrimEnd(t*e.sampleDuration)},loopStart:{label:`Loop Start`,min:0,max:1,defaultValue:0,step:1e-5,curve:1,format:Hn,apply:(e,t)=>e.setLoopStart(t*e.sampleDuration)},loopEnd:{label:`Loop End`,min:0,max:1,defaultValue:1,step:1e-5,curve:1,format:Hn,apply:(e,t)=>e.setLoopEnd(t*e.sampleDuration)},loopDuration:{label:`Loop Length`,min:-1,max:1,defaultValue:1,curve:1,format:Hn,apply:(e,t)=>e.setLoopDuration(t*e.sampleDuration)},loopLengthGlide:{label:`Loop Length Glide`,min:0,max:.5,defaultValue:.125,step:.001,format:e=>Hn(e,1),apply:(e,t)=>e.setLoopLengthGlide(t)},loopPositionGlide:{label:`Loop Position Glide`,min:0,max:.5,defaultValue:0,step:.001,format:e=>Hn(e,1),apply:(e,t)=>e.setLoopPositionGlide(t)},loopDurationDrift:{label:`Loop Drift`,min:0,max:1,defaultValue:.1,step:1e-4,curve:2,format:In(`loopDurationDrift`),apply:(e,t)=>e.setLoopDurationDriftAmount(t)},loopUntilRelease:{label:`Loop Until Release`,min:0,max:1,defaultValue:0,step:1,format:e=>e>=.5?`On`:`Off`,apply:(e,t)=>e.setLoopUntilRelease(t>=.5)},pitchKeytrack:{label:`Pitch KeyTrack`,min:-1,max:1,defaultValue:1,step:.01,format:e=>`${Math.round(e*100)}%`,apply:(e,t)=>e.setPitchKeytrack(t)},keytrackLoop:{label:`KeyTrack`,min:0,max:1,defaultValue:0,step:.01,curve:1,format:In(`keytrackLoop`),apply:(e,t)=>e.setKeytrackLoopAmount(t)},speed:{label:`Speed`,min:0,max:2,defaultValue:1,step:.01,format:e=>`${e.toFixed(2)}x`,apply:(e,t)=>e.setPlayheadRateMultiplier(t)},transpose:{label:`Transpose`,min:-12,max:12,defaultValue:0,step:1,apply:(e,t)=>e.transpose(t)},fineTune:{label:`Fine Tune`,min:-50,max:50,defaultValue:0,step:1,format:e=>`${e.toFixed(0)} cents`,apply:(e,t)=>e.fineTune(t)},grainMix:{label:`Grain Mix`,min:0,max:1,defaultValue:0,format:e=>`${Math.round(e*100)}%`,apply:(e,t)=>e.setGrainMix(t)},grainSize:{label:`Grain Size`,min:.01,max:.5,defaultValue:.1,curve:2,format:e=>`${Math.round(e*1e3)}ms`,apply:(e,t)=>e.setGrainSize(t)},grainStartRandom:{label:`Grain Start Random`,min:0,max:1,defaultValue:.1,curve:2,format:e=>`${Math.round(e*100)}%`,apply:(e,t)=>e.setGrainStartRandom(t)},grainDensity:{label:`Grain Density`,min:1,max:100,defaultValue:20,curve:2,format:e=>`${e.toFixed(+(e<10))}/s`,apply:(e,t)=>e.setGrainDensity(t)},grainShape:{label:`Grain Shape`,min:.01,max:1,defaultValue:.5,format:e=>`${Math.round(e*100)}%`,apply:(e,t)=>e.setGrainShape(t)},grainLoop:{label:`Grain Loop`,min:0,max:1,defaultValue:0,step:1,format:e=>e>=.5?`On`:`Off`,apply:(e,t)=>e.setGrainLoop(t>=.5)},grainPitch:{label:`Grain Pitch`,min:-24,max:24,defaultValue:0,step:1,allowedValues:[-24,-19,-12,-7,0,7,12,19,24],format:e=>`${e>0?`+`:``}${Math.round(e)} st`,apply:(e,t)=>e.setGrainPitch(t)},grainDetune:{label:`Grain Detune`,min:0,max:50,defaultValue:12,format:e=>`±${e.toFixed(0)} cents`,apply:(e,t)=>e.setGrainDetune(t)},grainSpread:{label:`Grain Spread`,min:0,max:1,defaultValue:.7,format:Fn,apply:(e,t)=>e.setGrainSpread(t)}}),Wn=[`pulse`,`bandlimited-sawtooth`,`supersaw`,`warm-pad`,`metallic`,`formant`,`white-noise`,`pink-noise`,`brown-noise`,`colored-noise`,`random-harmonic`,`custom-function`];function Gn(e){return Wn.includes(e)}function Kn(e,t,n={}){switch(t){case`pulse`:return qn(e,{dutyCycle:n.dutyCycle,harmonics:n.harmonics});case`bandlimited-sawtooth`:return Jn(e,{harmonics:n.harmonics,rolloff:n.rolloff});case`supersaw`:return Yn(e,{voices:n.voices,detune:n.detune,harmonics:n.harmonics});case`warm-pad`:return Xn(e,{brightness:n.brightness,harmonics:n.harmonics});case`metallic`:return Zn(e,{inharmonicity:n.inharmonicity,harmonics:n.harmonics});case`formant`:return Qn(e,{formantFreqs:n.formantFreqs,formantBandwidths:n.formantBandwidths,fundamentalFreq:n.fundamentalFreq,harmonics:n.harmonics});case`white-noise`:return er(e,{harmonics:n.harmonics,seed:n.seed});case`pink-noise`:return tr(e,{harmonics:n.harmonics,seed:n.seed});case`brown-noise`:return nr(e,{harmonics:n.harmonics,seed:n.seed});case`colored-noise`:return rr(e,{slope:n.slope,harmonics:n.harmonics,seed:n.seed});case`random-harmonic`:return ir(e,{chaos:n.chaos,harmonicDensity:n.harmonicDensity,harmonics:n.harmonics,seed:n.seed});case`custom-function`:return $n(e,n.waveFunction||(e=>Math.sin(e)),{harmonics:n.harmonics});default:throw Error(`Invalid waveform type`)}}function qn(e,t={}){let{dutyCycle:n=.5,harmonics:r=32}=t,i=new Float32Array(r+1),a=new Float32Array(r+1);for(let e=1;e<=r;e++)i[e]=2/Math.PI*Math.sin(e*Math.PI*n)/e,a[e]=0;return e.createPeriodicWave(i,a,{disableNormalization:!1})}function Jn(e,t={}){let{harmonics:n=32,rolloff:r=1}=t,i=new Float32Array(n+1),a=new Float32Array(n+1);for(let e=1;e<=n;e++)i[e]=0,a[e]=1/e*e**+(-r+1),e%2==0&&(a[e]*=-1);return e.createPeriodicWave(i,a,{disableNormalization:!1})}function Yn(e,t={}){let{voices:n=7,detune:r=25,harmonics:i=16}=t,a=new Float32Array(i+1),o=new Float32Array(i+1);for(let e=0;e<n;e++){let t=Dt(e===0?0:(e%2==1?1:-1)*Math.ceil(e/2)*(r/Math.ceil(n/2)));for(let e=1;e<=i;e++){let r=e*t;if(r<=i){let t=1/n*(1/e);o[Math.floor(r)]+=t*(e%2==1?1:-1)}}}return e.createPeriodicWave(a,o,{disableNormalization:!1})}function Xn(e,t={}){let{brightness:n=.3,harmonics:r=64}=t,i=new Float32Array(r+1),a=new Float32Array(r+1);for(let e=1;e<=r;e++){let t=1/e*Math.exp(-e*(1-n)*.1);e%2==1&&(a[e]=t),e%2==0&&e<=r/2&&(a[e]=t*.3)}return e.createPeriodicWave(i,a,{disableNormalization:!1})}function Zn(e,t={}){let{inharmonicity:n=.2,harmonics:r=32}=t,i=new Float32Array(r+1),a=new Float32Array(r+1);for(let e=1;e<=r;e++){let t=Math.sqrt(1+n*e*e),o=Math.round(e*t);if(o<=r){let t=1/(e*e);i[o]+=t*.3,a[o]+=t*.7}}return e.createPeriodicWave(i,a,{disableNormalization:!1})}function Qn(e,t={}){let{formantFreqs:n=[800,1200,2600],formantBandwidths:r=[80,120,260],fundamentalFreq:i=440,harmonics:a=64}=t,o=new Float32Array(a+1),s=new Float32Array(a+1);for(let e=1;e<=a;e++){let t=e*i,a=1/e;for(let e=0;e<n.length;e++){let i=n[e],o=r[e]||100,s=1/(1+(Math.abs(t-i)/o)**2);a*=1+s*2}s[e]=a*(e%2==1?1:-1)}return e.createPeriodicWave(o,s,{disableNormalization:!1})}function $n(e,t,n={}){let{harmonics:r=32}=n,i=new Float32Array(r+1),a=new Float32Array(r+1),o=2048,s=new Float32Array(o);for(let e=0;e<o;e++){let n=e/o*2*Math.PI;s[e]=t(n)}for(let e=1;e<=r;e++){let t=0,n=0;for(let r=0;r<o;r++){let i=r/o*2*Math.PI*e;t+=s[r]*Math.cos(i),n+=s[r]*Math.sin(i)}i[e]=t/o,a[e]=n/o}return e.createPeriodicWave(i,a,{disableNormalization:!1})}function er(e,t={}){let{harmonics:n=64,seed:r}=t,i=new Float32Array(n+1),a=new Float32Array(n+1),o=r===void 0?Math.random()*1e6:r,s=()=>(o=(o*9301+49297)%233280,o/233280);for(let e=1;e<=n;e++){let t=1/Math.sqrt(n),r=s()*2*Math.PI;i[e]=t*Math.cos(r),a[e]=t*Math.sin(r)}return e.createPeriodicWave(i,a,{disableNormalization:!1})}function tr(e,t={}){let{harmonics:n=64,seed:r}=t,i=new Float32Array(n+1),a=new Float32Array(n+1),o=r===void 0?Math.random()*1e6:r,s=()=>(o=(o*9301+49297)%233280,o/233280);for(let e=1;e<=n;e++){let t=1/Math.sqrt(e*n),r=s()*2*Math.PI;i[e]=t*Math.cos(r),a[e]=t*Math.sin(r)}return e.createPeriodicWave(i,a,{disableNormalization:!1})}function nr(e,t={}){let{harmonics:n=64,seed:r}=t,i=new Float32Array(n+1),a=new Float32Array(n+1),o=r===void 0?Math.random()*1e6:r,s=()=>(o=(o*9301+49297)%233280,o/233280);for(let e=1;e<=n;e++){let t=1/(e*Math.sqrt(n)),r=s()*2*Math.PI;i[e]=t*Math.cos(r),a[e]=t*Math.sin(r)}return e.createPeriodicWave(i,a,{disableNormalization:!1})}function rr(e,t={}){let{slope:n=0,harmonics:r=64,seed:i}=t,a=new Float32Array(r+1),o=new Float32Array(r+1),s=i===void 0?Math.random()*1e6:i,c=()=>(s=(s*9301+49297)%233280,s/233280);for(let e=1;e<=r;e++){let t=e**(n/2)/Math.sqrt(r),i=c()*2*Math.PI;a[e]=t*Math.cos(i),o[e]=t*Math.sin(i)}return e.createPeriodicWave(a,o,{disableNormalization:!1})}function ir(e,t={}){let{chaos:n=.5,harmonicDensity:r=.7,harmonics:i=32,seed:a}=t,o=new Float32Array(i+1),s=new Float32Array(i+1),c=a===void 0?Math.random()*1e6:a,l=()=>(c=(c*9301+49297)%233280,c/233280);for(let e=1;e<=i;e++)if(l()<r){let t=1/e*(1+(l()-.5)*2*n),r=l()*2*Math.PI;l()>.5?o[e]=t*Math.cos(r):s[e]=t*Math.sin(r)}return e.createPeriodicWave(o,s,{disableNormalization:!1})}var ar=new Set([`white-noise`,`pink-noise`,`brown-noise`,`colored-noise`]),or=64,sr=class{#e;#t;#n;#r=new Set;#i=null;#a=`sine`;#o=1;#s=1;#c=1;constructor(e){this.#e=e,this.#n=e.createGain(),this.#n.gain.value=0,this.#t=this.#l()}#l(e=this.now){let t=this.#e.createOscillator();return this.#a instanceof PeriodicWave?t.setPeriodicWave(this.#a):t.type=this.#a,this.#s=this.#o/this.#c,t.frequency.value=this.#s,t.connect(this.#n),t.start(e),t}retrigger(e=this.now){let t=Math.max(e,this.now),n=this.#t;return this.#t=this.#l(t),n.stop(t),n.onended=()=>n.disconnect(),this}setFrequency(e,t=this.now){this.#o=e,this.#s=e/this.#c,this.#t.frequency.setValueAtTime(this.#s,t),this.#t.detune.setValueAtTime(0,t)}setDepth(e,t=this.now){if(!Number.isFinite(e))throw TypeError(`Modulation depth must be finite`);this.#n.gain.setValueAtTime(e,t)}setWaveform(e,t){e instanceof PeriodicWave?this.setPeriodicWave(e):typeof e==`string`&&Gn(e)?(this.#a=Kn(this.#e,e,t),this.#t.setPeriodicWave(this.#a),this.#u(ar.has(e)?t?.harmonics??or:1)):(this.#a=e,this.#t.type=e,this.#u(1))}setPeriodicWave(e){this.#a=e,this.#t.setPeriodicWave(e),this.#u(1)}#u(e){e!==this.#c&&(this.#c=e,this.setFrequency(this.#o))}connect(e){this.#n.connect(e),this.#r.add(e)}disconnect(e){e?(this.#n.disconnect(e),this.#r.delete(e)):(this.#n.disconnect(),this.#r.clear())}setMusicalNote(e,t={}){let{divisor:n=1,glideTime:r=0,timestamp:i=this.now,glideFromMidiNote:a}=t,o=An(this.#e.sampleRate),s=e=>Math.min(At(e)/n,o),c=s(e),l=c*this.#c;if(r>0&&a!==void 0&&this.setFrequency(s(a)*this.#c,i),r<=0||this.#s<=0||c<=0)return this.setFrequency(l,i),this;this.#o=l;let u=100*kt(c/this.#s,0);return this.#t.detune.setTargetAtTime(u,i,r),this}storeCurrentValues=()=>{this.#i={rate:this.#o,depth:this.#n.gain.value}};getStoredValues=()=>this.#i;getPitchWobbleWaveform(){let e=new Float32Array(8),t=new Float32Array(8);e[0]=0,t[0]=0;for(let n=1;n<8;n++)e[n]=Math.random()*.5,t[n]=Math.random()*.5;return this.#e.createPeriodicWave(e,t,{disableNormalization:!0})}get now(){return this.#e.currentTime}dispose(){this.#t.stop(),this.#r.clear(),this.#i=null,this.disconnect()}},cr=-1,lr=new Map,ur=(e,t)=>{let n=`${++cr}-${e}`;return lr.set(n,t),n},dr=e=>{lr.delete(e)||console.debug(`Attempted to unregister a non-existent Node ID: `,e)};function fr(e){let t=new Map;return{sendMessage(n,r){let i=t.get(n);if(i){let t={type:n,senderId:e,...r};i.forEach(e=>e(t))}},onMessage(e,n){t.has(e)||t.set(e,new Set);let r=t.get(e);return r.add(n),()=>r.delete(n)},forwardFrom(e,t,n){let r=n||(e=>({...e})),i=t.map(t=>e.onMessage(t,e=>{let t=r(e);t!==null&&this.sendMessage(t.type,t)}));return()=>i.forEach(e=>e())}}}var pr=class{nodeId;nodeType;#e;#t=!1;#n;#r;#i;#a=new Set;#o=new Set;constructor(e,t,n,r={}){this.nodeType=n,this.nodeId=ur(n,this),this.#e=fr(this.nodeId),this.#n=e,r.createIOGains?(this.#r=new GainNode(t,{gain:1}),this.#i=new GainNode(t,{gain:1}),this.#r.connect(this.#n),this.#n.connect(this.#i)):(this.#r=e,this.#i=e),this.#t=!0}onMessage(e,t){return this.#e.onMessage(e,t)}sendUpstreamMessage(e,t){return this.#e.sendMessage(e,t),this}connect(e){let t=`input`in e?e.input:e;this.#i.connect(t),`nodeId`in e&&typeof e.nodeId==`string`&&(this.#a.add(e.nodeId),e.addIncoming?.(this.nodeId))}disconnect(e){if(e){let t=`input`in e?e.input:e;this.#i.disconnect(t),`nodeId`in e&&typeof e.nodeId==`string`&&(this.#a.delete(e.nodeId),e.removeIncoming?.(this.nodeId))}else this.#i.disconnect(),this.#a.clear()}addIncoming(e){this.#o.add(e)}removeIncoming(e){this.#o.delete(e)}get connections(){return{outgoing:Array.from(this.#a),incoming:Array.from(this.#o)}}setParam(e,t,n=this.now){if(`parameters`in this.#n){let r=this.#n.parameters.get(e);if(r){r.setValueAtTime(t,n);return}}let r=this.#n[e];r?.setValueAtTime?r.setValueAtTime(t,n):console.warn(`Parameter '${e}' not found on node`)}getAudioParam(e){return this.#n[e]||null}get audioNode(){return this.#n}get input(){return this.#r}get output(){return this.#i}get context(){return this.#n.context}get now(){return this.#n.context.currentTime}get initialized(){return this.#t}dispose(){this.disconnect(),dr(this.nodeId)}},mr=.666,hr=.666,gr=.1,_r=.35,vr={threshold:-16,knee:12,ratio:3,attack:.01,release:.25},yr={threshold:-2,ratio:20,attack:.002,release:.1,knee:2},br=class e{nodeId;nodeType=`dattorro-reverb`;#e=!1;#t;#n=new Set;#r=new Set;#i;#a=`default`;static PRESETS={room:{preDelay:1525,bandwidth:.5683,inputDiffusion1:.4666,inputDiffusion2:.5853,decay:.3226,decayDiffusion1:.6954,decayDiffusion2:.6022,damping:.6446,excursionRate:0,excursionDepth:0},church:{preDelay:0,bandwidth:.928,inputDiffusion1:.7331,inputDiffusion2:.4534,decay:.7,decayDiffusion1:.7839,decayDiffusion2:.1992,damping:.5975,excursionRate:0,excursionDepth:0},freeze:{preDelay:0,bandwidth:.999,inputDiffusion1:.75,inputDiffusion2:.625,decay:1,decayDiffusion1:.5,decayDiffusion2:.711,damping:.005,excursionRate:.3,excursionDepth:1.4},ether:{preDelay:0,bandwidth:.999,inputDiffusion1:.23,inputDiffusion2:.667,decay:.45,decayDiffusion1:.7,decayDiffusion2:.5,damping:.3,excursionRate:.85,excursionDepth:1.2},default:{preDelay:0,bandwidth:.85,inputDiffusion1:.4,inputDiffusion2:.45,decay:.1,decayDiffusion1:.5,decayDiffusion2:.45,damping:.25,excursionRate:.3,excursionDepth:.3}};constructor(e){this.nodeId=ur(this.nodeType,this),this.#t=e,this.#i=new AudioWorkletNode(e,`dattorro-reverb-processor`,{outputChannelCount:[2]}),this.setParam(`dry`,0),this.setAmountMacro(.01)}connect(e){let t=`input`in e?e.input:e;this.#i.connect(t),`nodeId`in e&&typeof e.nodeId==`string`&&(this.#n.add(e.nodeId),e.addIncoming?.(this.nodeId))}disconnect(e){if(e){let t=`input`in e?e.input:e;this.#i.disconnect(t),`nodeId`in e&&typeof e.nodeId==`string`&&(this.#n.delete(e.nodeId),e.removeIncoming?.(this.nodeId))}else this.#i.disconnect(),this.#n.clear()}addIncoming(e){this.#r.add(e)}removeIncoming(e){this.#r.delete(e)}setParam(e,t,n=this.now){isFinite(t)?e===`size`?this.setAmountMacro(t):e===`diffusion`?this.setDiffusionMacro(t):this.#i.parameters.get(e)?.setValueAtTime(t,n):console.warn(`Skipping non-finite value for ${e}:`,t)}getAudioParam(e){return e===`diffusion`?{value:this.getDiffusionMacroValue(),setValueAtTime:(e,t)=>this.setDiffusionMacro(e)}:this.#i.parameters.get(e)||null}setAmountMacro(t){if(t<0||t>1){console.warn(`Reverb amount must be 0-1 range`);return}let n=e.PRESETS[this.#a],r=Kt(t,0,1,n.decay,.93),i=Kt(t,0,1,n.excursionRate,2),a=Kt(t,0,1,n.excursionDepth,2),o=Kt(t,0,1,n.damping,.65),s=Kt(t,0,1,n.bandwidth,.2),c=Kt(t,0,1,.3,1);this.setDiffusionMacro(c),this.getAudioParam(`decay`)?.setTargetAtTime(r,this.now,.1),this.setParam(`excursionRate`,i),this.setParam(`excursionDepth`,a),this.setParam(`damping`,o),this.setParam(`bandwidth`,s)}setPreset(t=`default`,n=.5){this.#a=t;let r=e.PRESETS[t],i=this.#i.context.currentTime;Object.entries(r).forEach(([e,t])=>{let r=this.#i.parameters.get(e);r?r.linearRampToValueAtTime(t,i+n):console.warn(`Parameter '${e}' not found in reverb node`)})}setDiffusionMacro(e){let t=Math.max(.1,e*.75),n=Math.max(.1,e*.625),r=Math.min(.7,Math.max(.1,e*.6)),i=Math.max(.2,e*.4);this.setParam(`inputDiffusion1`,t),this.setParam(`inputDiffusion2`,n),this.setParam(`decayDiffusion1`,r),this.setParam(`decayDiffusion2`,i)}getDiffusionMacroValue(){return((this.getAudioParam(`inputDiffusion1`)?.value??.75)-.1)/.65}getCurrentSettings(){let e={};return Array.from(this.#i.parameters.keys()).forEach(t=>{e[t]=this.#i.parameters.get(t)?.value??0}),e}get audioNode(){return this.#i}get context(){return this.#t}get input(){return this.#i}get output(){return this.#i}get now(){return this.#i.context.currentTime}get initialized(){return this.#e}get currentPreset(){return this.#a}get connections(){return{outgoing:Array.from(this.#n),incoming:Array.from(this.#r)}}get numberOfInputs(){return this.input.numberOfInputs}get numberOfOutputs(){return this.output.numberOfOutputs}get workletInfo(){return{numberOfInputs:this.#i.numberOfInputs,numberOfOutputs:this.#i.numberOfOutputs,channelCount:this.#i.channelCount,channelCountMode:this.#i.channelCountMode}}dispose(){this.disconnect(),dr(this.nodeId)}},xr=class extends AudioWorkletNode{constructor(e,t,n){super(e,t,n),this.port.onmessage=e=>{this._onProcessorMessage&&this._onProcessorMessage(e)}}setParam(e,t,n=.005){let r=this.parameters.get(e);if(!r)return console.warn(`Parameter '${String(e)}' not found on worklet node`),this;let i=this.context.currentTime;return n>0?r.setTargetAtTime(t,i,n):r.setValueAtTime(t,i),this}getParam(e){return this.parameters.get(e)}sendProcessorMessage(e){return this.port.postMessage(e),this}_onProcessorMessage;onProcessorMessage(e){return this._onProcessorMessage=e,this}dispose(){this.disconnect(),this.port.onmessage=null,this.port.close()}};function Sr(e){return new xr(e,`feedback-delay-processor`)}function Cr(e){return new xr(e,`distortion-processor`)}function wr(e){return new xr(e,`delay-processor`)}var Tr=2.5,Er=class{nodeId;nodeType=`harmonic-feedback`;#e=!1;#t;#n;#r;#i;#a=new Set;#o=new Set;#s;#c=1;#l=!1;#u=0;#d=.999;#f=.15;#p=1;#m=.00012656238799684143;#h=2;constructor(e){this.nodeId=ur(this.nodeType,this),this.#t=e,this.#n=Sr(e),this.#r=new GainNode(e,{gain:1}),this.#i=new GainNode(e,{gain:1}),this.#r.connect(this.#n).connect(this.#i),this.setAutoGain(!0,Tr);let t=this.setPitch(60);this.#s=t,this.#e=!0}trigger(e,t={}){let{secondsFromNow:n=0,cents:r=0,glideTime:i=0,triggerDecay:a=!0}=t,o=this.now+n;return this.setPitch(e,r,o,i),a&&this.#_(),this}#g=0;setAmountMacro(e){let t=Gt(e,0,1);return this.setFeedbackAmount(t),this.#g=t,this}get currentAmount(){return this.#g}setPitch(e,t=0,n=this.now,r=0){let i=1/(At(e)*Dt(t)),a=this.#m,o=Math.max(a,i);return this.setDelay(o,n,r),o}setDelay(e,t=this.now,n=0){this.#s=e;let r=Gt(e*this.#c,this.#m,this.#h);return n<=0||!isFinite(n)?(this.getAudioParam(`delayTime`).setValueAtTime(r,t),this):(this.getAudioParam(`delayTime`).linearRampToValueAtTime(r,t+n),this)}setDelayMultiplier(e,t=this.now,n=.75){if(typeof e!=`number`||!isFinite(e)){console.warn(`setDelayMultiplier:Invalid multiplier:`,e);return}let r=Gt(e,.25,4,{warn:!0,name:`pitchDelayMultiplier`}),i=this.getAudioParam(`delayTime`);this.#c=r;let a=Gt(r*this.#s,this.#m,this.#h);return n<=0||!isFinite(n)?(i.setValueAtTime(a,t),this):(i.setTargetAtTime(a,t,n/3),this)}setFeedbackAmount(e,t=this.now){let n=qt(e,{inputRange:{min:0,max:1},outputRange:{min:Math.max(.001,this.#u),max:this.#d},curve:`power4`});return this.#n.parameters.get(`feedbackAmount`).setValueAtTime(n,t),this}setAutoGain(e,t){return this.#n.port.postMessage({type:`setAutoGain`,enabled:e,amount:t}),this}setDecay(e,t=this.now){let n=Kt(e,0,1,this.#f,this.#p);return this.getAudioParam(`decay`).setValueAtTime(n,t),this}setLowpassCutoff(e){e>16e3||e<100?console.warn(`Feedback lowpass cutoff out of bounds`):this.getAudioParam(`lowpass`).setTargetAtTime(e,this.now,.1)}#_(){this.#l&&this.#v(),this.#l=!0;let e=this.getAudioParam(`feedbackAmount`).value;return this.#n.port.postMessage({type:`triggerDecay`,baseFeedbackAmount:e}),this}#v(){return this.#l=!1,this.#n.port.postMessage({type:`stopDecay`}),this}connect(e){let t=`input`in e?e.input:e;this.#i.connect(t),`nodeId`in e&&typeof e.nodeId==`string`&&(this.#a.add(e.nodeId),e.addIncoming?.(this.nodeId))}disconnect(e){if(e){let t=`input`in e?e.input:e;this.#i.disconnect(t),`nodeId`in e&&typeof e.nodeId==`string`&&(this.#a.delete(e.nodeId),e.removeIncoming?.(this.nodeId))}else this.#i.disconnect(),this.#a.clear()}addIncoming(e){this.#o.add(e)}removeIncoming(e){this.#o.delete(e)}setParam(e,t,n=this.now){switch(e){case`feedback`:this.setFeedbackAmount(t,n);break;case`delayTime`:this.setDelay(t,n);break;case`amount`:this.setAmountMacro(t);break;case`decay`:this.setDecay(t,n);break;default:this.#n.parameters.get(e)?.setValueAtTime(t,n)}}getAudioParam(e){return this.#n.parameters.get(e)||null}get audioNode(){return this.#n}get context(){return this.#t}get now(){return this.#t.currentTime}get input(){return this.#r}get output(){return this.#i}get connections(){return{outgoing:Array.from(this.#a),incoming:Array.from(this.#o)}}get initialized(){return this.#e}get decayActive(){return this.#l}get numberOfInputs(){return this.input.numberOfInputs}get numberOfOutputs(){return this.output.numberOfOutputs}get workletInfo(){return{numberOfInputs:this.#n.numberOfInputs,numberOfOutputs:this.#n.numberOfOutputs,channelCount:this.#n.channelCount,channelCountMode:this.#n.channelCountMode}}dispose(){this.disconnect(),dr(this.nodeId)}},Dr=class{nodeId;nodeType=`InstrumentBus`;#e;#t;#n=!1;#r=null;#i=0;#a=0;#o={};#s=new Map;#c=new Map;#l=new Set;#u=new Set;constructor(e){this.nodeId=ur(this.nodeType,this),this.#t=e,this.#e=fr(this.nodeId)}createGainNode(e,t={}){let{initialGain:n=1}=t;return new pr(new GainNode(this.#t,{gain:n}),e,`gain`)}async init(){if(!this.#n)return this.#r||=(async()=>{try{let e=this.createGainNode(this.#t,{initialGain:_r}),t=this.createGainNode(this.#t,{initialGain:1}),n=this.createGainNode(this.#t,{initialGain:1}),r=this.createGainNode(this.#t,{initialGain:1});this.#i=An(this.#t.sampleRate);let i=new pr(new BiquadFilterNode(this.#t,{type:`lowpass`,Q:mr,frequency:this.#i}),this.#t,`lpf`),a=new pr(new BiquadFilterNode(this.#t,{type:`highpass`,Q:hr,frequency:20}),this.#t,`hpf`),o=new pr(new DynamicsCompressorNode(this.#t,vr),this.#t,`compressor`),s=new pr(new DynamicsCompressorNode(this.#t,yr),this.#t,`limiter`),c=new pr(Cr(this.#t),this.#t,`distortion`,{createIOGains:!0}),l=new pr(wr(this.#t),this.#t,`Delay`,{createIOGains:!1}),u=new br(this.#t),d=new Er(this.#t);this.#_({input:e,lpf:i,hpf:a,dryMix:t,wetMix:n,output:r,compressor:o,limiter:s,feedback:d,distortion:c,reverb:u,delay:l}),this.#h(`reverb`),this.#h(`delay`),this.#f(),this.#n=!0}catch{}})(),this.#r}#d=e=>{for(let t=0;t<e.length-1;t++)this.#p(e[t],e[t+1]);return this};#f(){this.#d([`input`,`hpf`,`feedback`,`dryMix`]),this.#d([`feedback`,`delay_send`,`delay`,`wetMix`]),this.#d([`delay`,`reverb_send`]),this.#d([`feedback`,`reverb_send`,`reverb`,`wetMix`]),this.#d([`wetMix`,`distortion`]),this.#p(`dryMix`,`distortion`),this.#d([`distortion`,`lpf`,`limiter`,`output`])}#p(e,t){let n=(e.endsWith(`_send`),this.getNode(e)),r=(t.endsWith(`_send`),this.getNode(t));if(!n||!r)return console.warn(`Cannot connect ${e} -> ${t}: node not found`),this;n.connect(r);let i=this.#s.get(e)||[];return i.includes(t)||(i.push(t),this.#s.set(e,i)),this}#m(e,t){let n=this.#o[e];if(!n)return this;if(t){let r=this.#o[t];if(r){n.disconnect(r);let i=this.#s.get(e)||[],a=i.indexOf(t);a>-1&&(i.splice(a,1),this.#s.set(e,i))}}else n.disconnect(),this.#s.set(e,[]);return this}#h=(e,t={})=>{let{initGain:n=0}=t,r=new pr(new GainNode(this.#t,{gain:n}),this.#t,`gain`);return this.#c.set(e,r),r};getNode(e){if(e.endsWith(`_send`)){let t=e.replace(`_send`,``);return this.#c.get(t)}return this.#o[e]}getSendNode=e=>this.#c.get(e);#g(e,t){this.#o[e]=t,this.#s.set(e,[])}#_(e){return Object.keys(e).forEach(t=>{let n=e[t];n!==void 0&&this.#g(t,n)}),this}removeNode(e){if(this.#o[e]){this.#m(e);for(let[t,n]of this.#s){let r=n.indexOf(e);r>-1&&(n.splice(r,1),this.#s.set(t,n))}delete this.#o[e],this.#s.delete(e)}return this}setTransposeSemitones(e,t){return this.#a===e||(this.#a=e,t!==null&&this.followNote(t,{timestamp:this.now,glideTime:.01,retuned:!0})),this}followNote(e,t){let{timestamp:n,glideTime:r,retuned:i=!1}=t,a=Ot(e,this.#a),o=this.getFeedback();return i?(o?.setPitch(a,0,n,r),this):(o?.trigger(a,{secondsFromNow:Math.max(0,n-this.now),glideTime:r,triggerDecay:!0}),this)}setSendAmount(e,t){let n=this.#c.get(e);if(!n)return console.warn(`Send effect ${e} not found`),this;let r=Math.max(0,Math.min(1,t));return n.setParam(`gain`,r),this}setHpfCutoff(e){let t=jn(e,this.context.sampleRate);return this.getNode(`hpf`)?.audioNode.frequency.setTargetAtTime(t,this.now,gr),this}setLpfCutoff(e){let t=jn(e,this.context.sampleRate);return this.#i=t,this.getNode(`lpf`)?.audioNode.frequency.setTargetAtTime(t,this.now,gr),this}setCompressorParams(e){let t=this.getNode(`compressor`)?.audioNode;return e.threshold!==void 0&&t.threshold.setValueAtTime(e.threshold,this.now),e.knee!==void 0&&t.knee.setValueAtTime(e.knee,this.now),e.ratio!==void 0&&t.ratio.setValueAtTime(e.ratio,this.now),e.attack!==void 0&&t.attack.setValueAtTime(e.attack,this.now),e.release!==void 0&&t.release.setValueAtTime(e.release,this.now),this}setDryWetMix(e){if(e.dry!==void 0){let t=Math.max(0,Math.min(1,e.dry));this.getNode(`dryMix`)?.setParam(`gain`,t)}if(e.wet!==void 0){let t=Math.max(0,Math.min(1,e.wet));this.getNode(`wetMix`)?.setParam(`gain`,t)}return this}setDelayTime(e){let t=Gt(e,0,5);return this.getNode(`delay`)?.setParam(`delayTime`,t),this}setDelayFeedback(e){let t=Kt(e,0,1,0,.99);return this.getNode(`delay`)?.setParam(`feedbackAmount`,t),this}setDelayCharacter(e){return this.getNode(`delay`)?.audioNode.sendProcessorMessage({type:`setCharacter`,modes:e}),this}setReverbSize(e){let t=this.getNode(`reverb`);return t&&`setAmountMacro`in t&&typeof t.setAmountMacro==`function`&&t.setAmountMacro(e),this}setReverbDecay(e){return this.getNode(`reverb`)?.setParam(`decay`,e),this}setDistortionMacro(e){let t=Gt(e,0,1);this.setDrive(t);let n=Kt(t,0,1,0,.95);this.setClippingMacro(n);let r=10**(-15*t/20);(this.getNode(`distortion`)?.output)?.gain.setTargetAtTime(r,this.now,.01)}setDrive(e){return this.getNode(`distortion`)?.setParam(`distortionDrive`,e),this}setClippingMacro(e){let t=Gt(e,0,1),n=this.getNode(`distortion`);n?.setParam(`clippingAmount`,t);let r=Kt(t,0,1,.25,.03);return n?.setParam(`clippingThreshold`,r),this}setClippingMode(e){let t=this.getNode(`distortion`);t instanceof xr&&t.sendProcessorMessage({type:`setLimitingMode`,mode:e})}setFeedbackAmount(e){let t=this.getNode(`feedback`);return t&&`setAmountMacro`in t&&typeof t.setAmountMacro==`function`&&t.setAmountMacro(e),this}setFeedbackPitchScale(e){let t=this.getNode(`feedback`);return t&&`setDelayMultiplier`in t&&typeof t.setDelayMultiplier==`function`&&t.setDelayMultiplier(e),this}setFeedbackDecay(e){return this.getNode(`feedback`)?.setDecay(e),this}setFeedbackLowpassCutoff(e){return this.getNode(`feedback`)?.setLowpassCutoff(e),this}connect(e){this.getNode(`output`).connect(e),`nodeId`in e&&typeof e.nodeId==`string`&&(this.#l.add(e.nodeId),e.addIncoming?.(this.nodeId))}disconnect(e){this.getNode(`output`).disconnect(e),e&&`nodeId`in e&&typeof e.nodeId==`string`?(this.#l.delete(e.nodeId),e.removeIncoming?.(this.nodeId)):e||this.#l.clear()}addIncoming(e){this.#u.add(e)}removeIncoming(e){this.#u.delete(e)}setParam(e,t){switch(e){case`outputLevel`:this.outputLevel=t;break;case`reverbAmount`:this.setReverbSize(t);break;case`feedbackAmount`:this.setFeedbackAmount(t);break;case`feedbackDecay`:this.setFeedbackDecay(t);break;case`drive`:this.setDrive(t);break;case`hpfCutoff`:this.setHpfCutoff(t);break;case`lpfCutoff`:this.setLpfCutoff(t);break;default:console.warn(`Parameter '${e}' not recognized on InstrumentMasterBus`)}}getAudioParam(e){switch(e){case`outputLevel`:return this.getNode(`output`).getAudioParam(`gain`);case`hpfCutoff`:return this.getNode(`hpf`)?.getAudioParam(`frequency`)||null;case`lpfCutoff`:return this.getNode(`lpf`)?.getAudioParam(`frequency`)||null;default:return null}}getInput(){return this.getNode(`input`)}getOutput(){return this.getNode(`output`)}getLpf(){return this.getNode(`lpf`)}getHpf(){return this.getNode(`hpf`)}getDryMix(){return this.getNode(`dryMix`)}getWetMix(){return this.getNode(`wetMix`)}getCompressor(){return this.getNode(`compressor`)}getLimiter(){return this.getNode(`limiter`)}getDistortion(){return this.getNode(`distortion`)}getReverb(){return this.getNode(`reverb`)}getFeedback(){return this.getNode(`feedback`)}dispose(){for(let e of Object.keys(this.#o))this.#m(e);for(let e of Object.values(this.#o))e?.dispose();for(let e of this.#c.values())e.dispose();this.#o={},this.#s.clear(),this.#c.clear(),dr(this.nodeId)}get audioNode(){return this.getNode(`output`).audioNode}get context(){return this.#t}get connections(){return{outgoing:Array.from(this.#l),incoming:Array.from(this.#u)}}get input(){return this.getNode(`input`)?.audioNode}get output(){return this.getNode(`output`)?.audioNode}get now(){return this.#t.currentTime}set outputLevel(e){let t=Math.max(0,Math.min(1,e));this.getNode(`output`).setParam(`gain`,t)}get outputLevel(){return this.getNode(`output`).getAudioParam(`gain`)?.value||0}get initialized(){return this.#n}get dryWetMix(){return{dry:this.getNode(`dryMix`)?.getAudioParam(`gain`)?.value||0,wet:this.getNode(`wetMix`)?.getAudioParam(`gain`)?.value||0}}getSendAmount(e){return this.#c.get(e)?.getAudioParam(`gain`)?.value??0}getRoutingMap(){let e={};for(let[t,n]of this.#s)e[t]=[...n];return e}debugRouting(){console.debug(`=== Bus Routing Map ===`);for(let[e,t]of this.#s)t.length>0&&console.debug(`${e} -> ${t.join(`, `)}`);console.debug(`======================`)}debugSends(){console.debug(`=== Sends ===`);for(let[e]of this.#c){let t=this.getSendAmount(e);console.debug(`${e}: Send=${t.toFixed(2)}}`)}console.debug(`=================================`)}listNodes(){return Object.keys(this.#o)}getGainStages(){return Object.fromEntries(Object.entries(this.#o).filter(([,e])=>e!==void 0).map(([e,t])=>[e,t.output]))}onMessage(e,t){return this.#e.onMessage(e,t)}};async function Or(e){let t=new Dr(e);return await t.init(),t}var kr=100;function Ar(e){let t=e?.points,n=e=>Number.isInteger(e)&&Array.isArray(t)&&e>=0&&e<t.length,r=e?.mode,i=r?.type===`once`||r?.type===`loop`||r?.type===`sustain`;if(!Array.isArray(t)||t.length<2||!i||t.some((e,n)=>!Number.isFinite(e.time)||!Number.isFinite(e.value)||e.tension!==void 0&&!(Math.abs(e.tension)<=kr)||n>0&&e.time<=t[n-1].time)||!n(e.sustainPoint)||!n(e.releasePoint))throw TypeError(`Invalid envelope`)}function jr(e,t=24){let n=[];return e.forEach((r,i)=>{n.push({time:r.time,value:r.value});let a=e[i+1],o=r.tension??0;if(!a||Math.abs(o)<.001)return;let s=1-Math.exp(-o);for(let e=1;e<t;e++){let i=e/t;n.push({time:r.time+(a.time-r.time)*i,value:r.value+(a.value-r.value)*(1-Math.exp(-o*i))/s})}}),n}var Mr=e=>e.length-1;function Nr(e,{fromIndex:t=0,toIndex:n=Mr(e),timeScale:r=1}={}){if(!Number.isFinite(r)||r<=0)throw RangeError(`Envelope time scale must be greater than zero`);return t<0||n>Mr(e)||t>=n?0:(e[n].time-e[t].time)/r}function Pr(e,t){if(!Number.isFinite(t)||t<=0)throw RangeError(`Envelope duration must be greater than zero`);if(e.length<2)return e;let n=e[0].time,r=Nr(e);return e.map((i,a)=>({...i,time:a===Mr(e)?n+t:r>0?n+(i.time-n)*(t/r):i.time}))}function Fr(e){if(!Number.isFinite(e)||e<=0)throw RangeError(`Envelope duration must be greater than zero`);return e}var Ir=4,Lr={amplitude(e=1){let t=Fr(e);return{mode:{type:`sustain`},sustainPoint:3,points:[{time:0,value:0,tension:Ir},{time:Math.min(.005,.1*t),value:1,tension:Ir},{time:.25*t,value:.75,tension:Ir},{time:.9*t,value:.5,tension:Ir},{time:t,value:0,tension:Ir}],releasePoint:3}},filter(e=1){let t=Fr(e);return{mode:{type:`once`},sustainPoint:2,points:[{time:0,value:0,tension:Ir},{time:.02*t,value:1,tension:Ir},{time:.3*t,value:.2,tension:Ir},{time:t,value:0,tension:Ir}],releasePoint:2}}};function Rr(e){return{...e,shape:{...e.shape,mode:{...e.shape.mode},points:e.shape.points.map(e=>({...e}))}}}function zr(e){if(typeof e?.enabled!=`boolean`||e.depth!==void 0&&!Number.isFinite(e.depth)||!Number.isFinite(e?.timeScale)||e.timeScale<=0||e.playbackRateSync!==void 0&&typeof e.playbackRateSync!=`boolean`||e.loopSync!==void 0&&typeof e.loopSync!=`boolean`)throw TypeError(`Invalid envelope settings`);try{Ar(e.shape)}catch{throw TypeError(`Invalid envelope settings`)}}var Br={sine:0,triangle:1,sawtooth:2,square:3,pulse:4},Vr=Object.freeze(Object.keys(Br));function Hr(e){return typeof e==`string`&&Object.hasOwn(Br,e)}var Ur=60,Wr=2e3,Gr=100,Kr=.02,qr=.6,Jr=.9,Yr=1e-6;function Xr(e,t){let n=Math.round(t/Gr),r=Math.round(t*Kr),i=Math.floor(t/Wr),a=Math.ceil(t/Ur),o=new Float32Array(r+a+1),s=new Float32Array(a+2),c=new Float32Array(Math.ceil(e.length/n)+1);if(e.length<o.length)return{periods:c,hopSamples:n};for(let t=0;t<c.length;t++){let l=t*n-(o.length>>1),u=Math.max(0,Math.min(e.length-o.length,l)),d=0;for(let t=0;t<o.length;t++)d+=e[u+t]/o.length;for(let t=0;t<o.length;t++)o[t]=e[u+t]-d;for(let e=1;e<=a+1;e++){let t=0,n=0;for(let i=0;i<r;i+=2)t+=o[i]*o[i+e],n+=o[i]*o[i]+o[i+e]*o[i+e];s[e]=n>Yr?2*t/n:0}c[t]=Zr(s,i,a)}return{periods:c,hopSamples:n}}function Zr(e,t,n){let r=1;for(;r<n&&e[r]>0;)r++;r=Math.max(r,t);let i=0;for(let t=r;t<=n;t++)Qr(e,t)&&e[t]>i&&(i=e[t]);if(i<qr)return 0;for(;!Qr(e,r)||e[r]<i*Jr;)r++;let[a,o,s]=[e[r-1],e[r],e[r+1]];return r+(a-s)/(2*(a-2*o+s)||1)}function Qr(e,t){return e[t]>0&&e[t]>=e[t-1]&&e[t]>e[t+1]}var $r=[`amp`,`pitch`,`filter`,`pan`,`loopEnd`];function ei(e){return e?$r:[`amp`,`pitch`,`pan`,`loopEnd`]}var ti=10,ni=.1;function ri(e){return{mode:{type:`once`},sustainPoint:0,points:Pr([{time:0,value:0},{time:1,value:0}],e),releasePoint:0}}function ii(e,t){return{depth:e===`filter`?.5:1,enabled:!0,timeScale:1,playbackRateSync:!1,loopSync:!1,shape:e===`amp`?Lr.amplitude(t):e===`filter`?Lr.filter(t):ri(t)}}function ai(e){return e===`amp`?`gain`:e===`pitch`?`detune`:e}var oi={amp:{scale:1,rest:1},pitch:{scale:1200,rest:0},filter:{scale:ti*1200,rest:0},pan:{scale:1,rest:0},loopEnd:{scale:ni,rest:0}};function si(e,t){let{scale:n,rest:r}=oi[e],i=t.depth??1;return{...t,base:n*r*(1-i),depth:n*i}}var ci=`square`,li=8,ui=[`am`,`hpf`,`feedback`,`lpf`],di=(e,t)=>new AudioWorkletNode(e,`sample-player-processor`,{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2],processorOptions:{voiceCount:t}}),fi=class{nodeId;nodeType=`sample-player`;context;#e;#t=!1;#n=!1;#r=null;#i=!1;envelopeConfigs=new Map;#a;#o;#s=null;#c=new Set;#l=new Set;#u=null;#d=0;#f=!1;#p=!1;#m=J.loopUntilRelease.defaultValue===1;#h=!1;#g=!1;#_=!1;#v=!1;#y;#b=0;#x=0;#S=0;#C=0;#w=null;#T=null;#E=0;#D=0;#O=J.glide.defaultValue;#k=J.loopLengthGlide.defaultValue;#A=J.loopPositionGlide.defaultValue;#j=this.#Re([0],1,5);#M=!1;#N=J.keytrackLoop.defaultValue;#P=J.loopDurationDrift.defaultValue;#F=J.grainMix.defaultValue;#I=J.grainSize.defaultValue;#L=J.grainStartRandom.defaultValue;#R=J.grainDensity.defaultValue;#z=J.grainShape.defaultValue;#B=J.grainLoop.defaultValue===1;#V=J.grainPitch.defaultValue;#H=J.grainDetune.defaultValue;#U=J.grainSpread.defaultValue;#W=J.highpassFilter.defaultValue;#G=J.lowpassFilter.defaultValue;#K=J.feedback.defaultValue;#q=J.feedbackDecay.defaultValue;#J=J.feedbackLpf.defaultValue;#Y=J.feedbackPitch.defaultValue;#X=`monophonic`;#Z=J.amMod.defaultValue;#Q=J.amModOctaveOffset.defaultValue;#$=ci;#ee;#te=!1;#ne=!1;#re=null;#ie=!0;#ae=null;#oe=`off`;#se=J.speed.defaultValue;#ce=!1;#le=!0;#ue=null;#de=[];#fe={mode:`off`};#pe=0;#me=0;#he=new Map;#ge=1;#_e;#ve=new Map;#ye=()=>{this.context.state===`closed`&&(typeof OfflineAudioContext<`u`&&this.context instanceof OfflineAudioContext||console.warn(`[SamplePlayer ${this.nodeId}] AudioContext closed; player is silent.`),this.#xe(`context:closed`,{}))};constructor(e){if(Wt(e.context,`[SamplePlayer] Constructor requires an AudioContext in options`),this.#o=[...e.voiceSignalChain??ui],new Set(this.#o).size!==this.#o.length)throw TypeError(`Voice signal chain cannot contain duplicate nodes`);if(this.#a=e.polyphony??16,!(this.#a>=1))throw RangeError(`polyphony must be at least 1`);this.nodeId=ur(`sample-player`,this),this.context=e.context,this.#e=fr(this.nodeId),this.context.addEventListener(`statechange`,this.#ye),this.#y=new GainNode(this.context,{gain:J.volume.defaultValue}),this.#s=e.audio??null}async init(){if(this.#Se(),!this.#t)return this.#r||=(async()=>{try{this.#_e=await Or(this.context),this.#n&&(this.#_e.dispose(),this.#_e=null),this.#Se();let e=di(this.context,this.#a);if(this.#ue=e,this.#de=Array.from({length:this.#a},(e,t)=>({id:`${this.nodeId}-voice-${t}`,midiNote:null,triggerId:0})),e.port.onmessage=({data:e})=>this.#we(e),this.#Ce({type:`pool:setLegato`,value:this.#fe}),this.#Ce({type:`pool:setTransposeSemitones`,value:this.#Pe}),this.#_e.setTransposeSemitones(this.#Pe,null),this.#Ce({type:`pool:setPitchKeytrack`,value:this.#ge}),this.#ae!==null&&this.#Ce({type:`voice:setInterpolation`,value:this.#ae}),this.#Ce({type:`voice:setLoopQuantizePeriods`,value:this.#j}),this.#Ce({type:`voice:setLoopEnabled`,value:this.#f}),this.#Ce({type:`voice:setStartFromLoop`,value:this.#p}),this.#Ce({type:`voice:setLoopUntilRelease`,value:this.#m}),this.#Ce({type:`voice:setLoopLengthGlide`,value:this.#k}),this.#Ce({type:`voice:setLoopPositionGlide`,value:this.#A}),this.#Ce({type:`voice:setKeytrackLoopAmount`,value:this.#N}),this.#Ve(`loopDurationDriftAmount`,this.#P),this.#Ce({type:`voice:setTimestretchMode`,value:this.#oe}),this.#Ce({type:`voice:setPlayheadRateMultiplier`,value:this.#se}),this.#Ce({type:`voice:setGrainMix`,value:this.#F}),this.#Ce({type:`voice:setGrainSize`,value:this.#I}),this.#Ce({type:`voice:setGrainStartRandom`,value:this.#L}),this.#Ce({type:`voice:setGrainDensity`,value:this.#R}),this.#Ce({type:`voice:setGrainShape`,value:this.#z}),this.#Ce({type:`voice:setGrainLoop`,value:this.#B}),this.#Ce({type:`voice:setGrainPitch`,value:this.#V}),this.#Ce({type:`voice:setGrainDetune`,value:this.#H}),this.#Ce({type:`voice:setGrainSpread`,value:this.#U}),this.#Ce({type:`voice:setEffectChain`,value:this.#o}),this.#Ce({type:`voice:setHpfCutoff`,value:this.#W,smoothingTime:0}),this.#Ce({type:`voice:setLpfCutoff`,value:this.#G,smoothingTime:0}),this.#Ce({type:`voice:setFeedbackDecay`,value:this.#q}),this.#Ce({type:`voice:setFeedbackLowpassCutoff`,value:this.#J,smoothingTime:0}),this.#Ce({type:`voice:setFeedbackPitchScale`,value:this.#Y,smoothingTime:0}),this.#Ce({type:`voice:setFeedbackAmount`,value:this.#X===`monophonic`?0:this.#K}),this.#_e.setFeedbackDecay(this.#q),this.#_e.setFeedbackLowpassCutoff(this.#J),this.#_e.setFeedbackPitchScale(this.#Y),this.#_e.setFeedbackAmount(this.#X===`polyphonic`?0:this.#K),this.#Ce({type:`voice:setAmWaveform`,value:this.#$,...this.#ee!==void 0&&{dutyCycle:this.#ee}}),this.#Ce({type:`voice:setAmOctaveOffset`,value:this.#Q}),this.#Ce({type:`voice:setAmDepth`,value:this.#Z}),this.#be(),this.#Ae(),this.#s&&!await this.loadAudio(this.#s,{skipPreProcessing:!0}))throw Error(`No usable initial audio`);this.#Se(),this.#ke(),this.#t=!0}catch(e){this.dispose();let t=e instanceof Error?e.message:String(e);throw Error(`Failed to initialize SamplePlayer: ${t}`)}})(),this.#r}#be(){this.#ue.connect(this.#_e.input),this.#_e.connect(this.#y),this.#y.connect(this.context.destination)}onMessage(e,t){return this.#e.onMessage(e,t)}#xe(e,t){return this.#e.sendMessage(e,t),this}connect(e){let t=`input`in e&&e.input?e.input:e;this.#y.connect(t),`nodeId`in e&&typeof e.nodeId==`string`&&(this.#c.add(e.nodeId),e.addIncoming?.(this.nodeId))}disconnect(e){if(e){let t=`input`in e?e.input:e;this.#y.disconnect(t),`nodeId`in e&&typeof e.nodeId==`string`&&(this.#c.delete(e.nodeId),e.removeIncoming?.(this.nodeId))}else this.#y.disconnect(),this.#c.clear()}addIncoming(e){this.#l.add(e)}removeIncoming(e){this.#l.delete(e)}get connections(){return{outgoing:Array.from(this.#c),incoming:Array.from(this.#l)}}get input(){return this.#_e.input}get output(){return this.#y}get now(){return this.context.currentTime}get initialized(){return this.#t}get disposed(){return this.#n}#Se(){if(this.#n)throw Error(`SamplePlayer is disposed`)}#Ce(e){this.#ue?.port.postMessage(e)}async flushMessages(){if(this.#Se(),!this.#t)throw Error(`SamplePlayer is not initialized`);let e=++this.#me;return new Promise((t,n)=>{this.#he.set(e,{resolve:t,reject:n}),this.#Ce({type:`flush`,id:e})})}#we(e){let{type:t,voice:n,...r}=e;if(t===`initialized`)return this.#Oe();if(t===`flushed`){this.#he.get(r.id)?.resolve(),this.#he.delete(r.id);return}if(t===`voice:loaded`)return this.#De(),this.#Ee(this.#de[this.#de.length-1],`sample:loaded`,r);let i=this.#de[n],a=i.id;switch(t){case`voice:started`:{i.midiNote!==null&&this.#Te(i);let{midiNote:e,velocity:n,timestamp:o,glideTime:s,glideFromMidiNote:c,triggerId:l}=r;Object.assign(i,{midiNote:e,triggerId:l}),this.#Fe(r,!1),this.#Ee(i,t,{voiceId:a,midiNote:e,velocity:n,timestamp:o,glideFromMidiNote:c,glideTime:s});return}case`voice:retuned`:return i.midiNote===null?void 0:(i.midiNote=r.midiNote,this.#Fe(r,!0),this.#Ee(i,t,{voiceId:a,...r}));case`voice:releasing`:return i.midiNote===null?void 0:this.#Ee(i,t,{voiceId:a,midiNote:i.midiNote});case`voice:ended`:return i.midiNote===null||r.triggerId!==i.triggerId?void 0:this.#Te(i);case`loop:range`:case`trim:range`:case`voice:position`:case`voice:grains`:{if(r.idle||i.midiNote===null||r.triggerId!==i.triggerId)return;let{triggerId:e,...n}=r;return this.#Ee(i,t,{voiceId:a,midiNote:i.midiNote,...n})}}}#Te(e){let{midiNote:t}=e;e.midiNote=null,this.#Ee(e,`voice:stopped`,{voiceId:e.id,midiNote:t})}#Ee(e,t,n){this.#e.sendMessage(t,{senderId:e.id,...n})}#De(){this.#i=!0,$r.forEach(e=>{let{shape:t}=this.getEnvelope(e);this.updateEnvelope(e,{shape:{...t,points:Pr(t.points,this.#d)}})})}#Oe(){$r.forEach(e=>this.#Ke(e,this.getEnvelope(e))),this.#Ce({type:`voice:reportPlayheadPosition`,value:this.#M}),this.#xe(`sample-player:initialized`,{})}#ke(){return this.#S=0,this.#C=this.#d,this.#He({loopStart:this.#S,loopEnd:this.#C},this.context.currentTime),this}setModulationDepth=(e,t)=>{if(e===`FM`){console.warn(`SamplePlayer: FM modulation not implemented yet`);return}let n=Gt(t,0,1,{warn:!0,name:`SamplePlayer.setModulationDepth`});this.#Z=n,this.#Ce({type:`voice:setAmDepth`,value:n})};setAMModOctaveOffset=e=>{Wt(e>=J.amModOctaveOffset.min&&e<=J.amModOctaveOffset.max,`AM modulation octave offset must be between ${J.amModOctaveOffset.min} and ${J.amModOctaveOffset.max}`),this.#Q=e,this.#Ce({type:`voice:setAmOctaveOffset`,value:e})};setModulationWaveform(e=`AM`,t=ci,n={}){if(e===`FM`){console.info(`SamplePlayer: FM modulation not implemented yet`);return}let r=ci;Hr(t)?r=t:console.warn(`SamplePlayer: AM waveform "${String(t)}" is not supported; falling back to "${ci}".`),this.#$=r,this.#ee=r===`pulse`?n.dutyCycle:void 0,this.#Ce({type:`voice:setAmWaveform`,value:r,...this.#ee!==void 0&&{dutyCycle:this.#ee}})}syncLFOsToNoteFreq(e,t){if(e===`gain-lfo`){if(t===!0)this.#w?.storeCurrentValues();else{let e=this.#w?.getStoredValues();e&&this.#w?.setFrequency(e.rate)}this.#te=t}if(e===`pitch-lfo`){if(t===!0)this.#T?.storeCurrentValues();else{let e=this.#T?.getStoredValues();e&&this.#T?.setFrequency(e.rate)}this.#ne=t}}#Ae(){let e=new sr(this.context),t=new sr(this.context);e.setWaveform(`colored-noise`,{harmonics:18,slope:-.2}),t.setWaveform(`colored-noise`,{harmonics:42,slope:-.4}),e.connect(this.#_e.input.gain);let n=this.#ue?.parameters.get(`detune`);n&&t.connect(n),this.#w=e,this.#T=t}#je=!1;#Me=null;async loadAudio(e,t){return this.#Ne(e,t)}async#Ne(e,t,n=!1){if(this.#Se(),this.#je)throw Error(`A sample load is already in progress`);this.#je=!0;let r;try{let i=e;if(i instanceof ArrayBuffer&&(i=await this.context.decodeAudioData(i.slice(0)),this.#Se()),!n&&!St(i))return console.error(`Invalid AudioBuffer provided`),null;i=await ln(i,this.context.sampleRate),this.#Se();let a=[];if(this.#le){let e=await yn(this.context,i,t);i=e.audiobuffer,this.#ie&&e.zeroCrossings&&(a=e.zeroCrossings)}if(this.#Se(),i.sampleRate!==this.context.sampleRate)return console.warn(`Sample rate mismatch - buffer: ${i.sampleRate}, context: ${this.context.sampleRate}`),null;this.releaseAll(),this.#i=!1,this.#u=i,this.#d=i.duration;let o=new Promise((e,t)=>{this.#Me=t,r=this.#e.onMessage(`sample:loaded`,()=>{e()})}),s=Array.from({length:i.numberOfChannels},(e,t)=>xt(i,t));return this.#Ce({type:`voice:setBuffer`,buffer:s,durationSeconds:i.duration}),a.length&&this.#Ce({type:`voice:setZeroCrossings`,zeroCrossings:a}),this.#ce=!1,this.#We(),this.#ke(),this.setTrimRange(0,this.#d),await o,this.#Se(),i}finally{r?.(),this.#Me=null,this.#je=!1}}async cropSample(e=this.trimStart,t=this.trimEnd,n={in:`default`,out:`default`}){this.#Se();let r=this.audiobuffer;if(!r||!Number.isFinite(e)||!Number.isFinite(t))return null;let i=Math.min(e,t),a=Math.max(e,t),o=Math.max(0,Math.floor(i*r.sampleRate)),s=Math.min(r.length,Math.ceil(a*r.sampleRate));if(s<=o)return null;let c=cn(this.context,r,o,s,n);return this.#Ne(c,{skipPreProcessing:!0},!0)}play(e,t=100,n=this.getGlideTime(),r=0){if(this.#n)return null;let i=q(t)?t:100;return q(e)?!this.#de.length||!this.#u?null:(this.#Ce({type:`pool:noteOn`,triggerId:++this.#pe,timestamp:this.now+r,midiNote:e,velocity:i,glideTime:n/li}),e):(console.warn(`Invalid midiNote: ${e}`),null)}release(e,t=0){return this.#n||this.holdEnabled||this.#_?this:this.#v?(this.#ve.set(e,(this.#ve.get(e)??0)+1),this):(this.#ve.delete(e),this.#Ce({type:`pool:noteOff`,midiNote:e,timestamp:this.now+t}),this)}releaseAll(){return this.#ve.clear(),this.#Ce({type:`pool:allNotesOff`,timestamp:this.now}),this}setPitchKeytrack(e){return Number.isFinite(e)&&(this.#ge=Math.max(-1,Math.min(1,e)),this.#Ce({type:`pool:setPitchKeytrack`,value:this.#ge})),this}getPitchKeytrack=()=>this.#ge;get#Pe(){return this.#E+this.#D/100}#Fe(e,t){let{midiNote:n,timestamp:r,glideTime:i}=e;this.#re=n,this.#Ie(Ot(n,this.#Pe),Math.max(this.now,r)),this.#_e.followNote(n,{timestamp:r,glideTime:i,retuned:t})}#Ie(e,t=this.now){this.#te&&this.#w?.setMusicalNote(e,{divisor:4,timestamp:t}),this.#ne&&this.#T?.setMusicalNote(e,{divisor:4,timestamp:t})}#Le(){let e=this.#Pe;this.#Ce({type:`pool:setTransposeSemitones`,value:e});let t=this.#re;return t!==null&&this.#Ie(Ot(t,e)),this.#_e?.setTransposeSemitones(e,t),this}transpose(e){return Number.isFinite(e)?(this.#E=e,this.#Le()):this}fineTune(e){return Number.isFinite(e)?(this.#D=e,this.#Le()):this}async commitPitch(){this.#Se();let e=this.#E,t=this.#D,n=this.#Pe;if(!this.#u||n===0)return null;let r=Tn(this.context,this.#u,n),i=await this.#Ne(r,{skipPreProcessing:!0},!0);return this.#Se(),i?(this.#E-=e,this.#D-=t,this.#Le(),this.#xe(`pitch:committed`,{semitones:n}),i):null}get transposedBySemitones(){return this.#E}get fineTuneCents(){return this.#D}#Re(e,t,n){let r=[];for(let i=t;i<=n;i++)for(let t of e){let e=(i+1)*12+t;r.push(1/At(e))}return r.sort((e,t)=>e-t)}setLoopPitchQuantization({scale:e=[0],lowestOctave:t=1,highestOctave:n=5}={}){this.#ze({scale:e,lowestOctave:t,highestOctave:n});let r=this.#Re(e,t,n);return this.#j=r,this.#Ce({type:`voice:setLoopQuantizePeriods`,value:r}),this}getLoopPitchPeriods(){return[...this.#j]}#ze({scale:e,lowestOctave:t,highestOctave:n}){if(e.length===0)throw RangeError(`Scale must contain at least one note`);if(!e.every(Number.isFinite))throw RangeError(`Scale notes must be finite, got [${e.join(`, `)}]`);if(!Number.isInteger(t)||!Number.isInteger(n))throw RangeError(`Octaves must be integers, got ${t} to ${n}`);if(t>n)throw RangeError(`lowestOctave ${t} is above highestOctave ${n}`);if(n>9)throw RangeError(`highestOctave must be at most 9, got ${n}`)}setVolume(e){return e=Gt(e,0,1),this.#y.gain.setTargetAtTime(e,this.context.currentTime,.005),this}setTrimStart(e){return this.#Be(`start`,e)}setTrimEnd(e){return this.#Be(`end`,e)}#Be(e,t){if(t=Gt(t,0,this.#d),e===`start`){if(t===this.trimStart)return this;this.#Ve(`trimStart`,t),this.#b=t}else{if(t===this.trimEnd)return this;this.#Ve(`trimEnd`,t),this.#x=t}return this}setTrimRange(e,t){let n=Gt(e,0,this.#d),r=Gt(t,0,this.#d);return n===this.trimStart&&r===this.trimEnd||(this.#He({trimStart:n,trimEnd:r}),this.#b=n,this.#x=r),this}#Ve(e,t,n){this.#He({[e]:t},n)}#He(e,t){for(let[t,n]of Object.entries(e))if(n!==void 0&&!Number.isFinite(n))throw RangeError(`${t} must be a finite number, got ${n}`);let n=this.#ue?.parameters;if(!n)return;let r=this.now,i=t??r,a=Math.max(i,r+.001);for(let[t,r]of Object.entries(e)){let e=n.get(t);e&&r!==void 0&&(e.cancelScheduledValues(i),e.setValueAtTime(r,a))}}enablePositionTracking(e){return this.#M=e,this.#Ce({type:`voice:reportPlayheadPosition`,value:e}),this}setLoopLengthGlide(e){return this.#k=e,this.#Ce({type:`voice:setLoopLengthGlide`,value:e}),this}setLoopPositionGlide(e){return this.#A=e,this.#Ce({type:`voice:setLoopPositionGlide`,value:e}),this}setGlideTime(e){return this.#O=e,this}setLegato(e){return this.#fe={...e},this.#Ce({type:`pool:setLegato`,value:this.#fe}),this}setLoopEnabled(e){return this.#h&&!e||(this.#Ce({type:`voice:setLoopEnabled`,value:e}),this.#f===e)||(this.#f=e,this.#xe(`loop:enabled`,{enabled:e})),this}setLoopLocked(e){return this.#h===e||(this.#h=e,this.setLoopEnabled(e),this.#xe(`loop:locked`,{locked:e})),this}setHoldEnabled(e){return this.#g===e||this.#_&&!e||(this.#g=e,e||this.releaseAll(),this.#xe(`hold:enabled`,{enabled:e})),this}setHoldLocked(e){return this.#_===e||(this.#_=e,e===!1&&this.releaseAll(),this.#xe(`hold:locked`,{locked:e})),this}#Ue=!1;setSustainPedal(e){if(this.#v===e)return this;if(this.#v=e,this.#h||(this.#Ue&&!e?(this.#Ue=!1,this.setLoopEnabled(!1)):e&&!this.#f&&(this.setLoopEnabled(!0),this.#Ue=!0)),!e){let e=[...this.#ve];this.#ve.clear();for(let[t,n]of e)for(let e=0;e<n;e++)this.release(t)}return this}setPlaybackDirection(e){return this.#Ce({type:`voice:setPlaybackDirection`,playbackDirection:e}),this}setLoopPingPong(e){return this.#Ce({type:`voice:setLoopPingPong`,value:e}),this}setStartFromLoop(e){return this.#p=e,this.#Ce({type:`voice:setStartFromLoop`,value:e}),this}setLoopUntilRelease(e){return this.#m=!!e,this.#Ce({type:`voice:setLoopUntilRelease`,value:this.#m}),this}setLoopDurationDriftAmount(e){return this.#Ve(`loopDurationDriftAmount`,e),this.#P=e,this}setPanDriftEnabled=e=>(this.#Ce({type:`voice:setPanDriftEnabled`,value:e}),this);setTimestretchMode=e=>(this.#oe=e,this.#We(),this.#Ce({type:`voice:setTimestretchMode`,value:e}),this);setInterpolation=e=>{if(e!==`linear`&&e!==`hermite`&&e!==`sinc`)throw RangeError(`Interpolation mode must be linear, hermite or sinc`);return this.#ae=e,this.#Ce({type:`voice:setInterpolation`,value:e}),this};#We(){let e=this.#u;if(this.#oe!==`period`||!e||this.#ce)return;let{periods:t,hopSamples:n}=Xr(xt(e,0),e.sampleRate);this.#Ce({type:`voice:setPitchPeriods`,periods:t,hopSamples:n}),this.#ce=!0}setLoopStart=e=>this.#Ge(`start`,e,this.loopEnd);setLoopEnd=e=>this.#Ge(`end`,this.loopStart,e);setLoopDuration=e=>this.#Ge(`end`,this.loopStart,this.loopStart+e);setKeytrackLoopAmount(e){let t=Math.max(0,Math.min(1,e));return this.#N=t,this.#Ce({type:`voice:setKeytrackLoopAmount`,value:t}),this}getKeytrackLoopAmount=()=>this.#N;setPlayheadRateMultiplier(e){let{min:t,max:n,defaultValue:r}=J.speed;return this.#se=Number.isFinite(e)?Math.max(t,Math.min(n,e)):r,this.#Ce({type:`voice:setPlayheadRateMultiplier`,value:this.#se}),this}getPlayheadRateMultiplier=()=>this.#se;setGrainMix(e){let{min:t,max:n,defaultValue:r}=J.grainMix;return this.#F=Number.isFinite(e)?Math.max(t,Math.min(n,e)):r,this.#Ce({type:`voice:setGrainMix`,value:this.#F}),this}getGrainMix=()=>this.#F;setGrainSize(e){let{min:t,max:n,defaultValue:r}=J.grainSize;return this.#I=Number.isFinite(e)?Math.max(t,Math.min(n,e)):r,this.#Ce({type:`voice:setGrainSize`,value:this.#I}),this}getGrainSize=()=>this.#I;setGrainStartRandom(e){let{defaultValue:t}=J.grainStartRandom;return this.#L=Number.isFinite(e)?Math.max(0,Math.min(1,e)):t,this.#Ce({type:`voice:setGrainStartRandom`,value:this.#L}),this}getGrainStartRandom=()=>this.#L;setGrainDensity(e){let{min:t,max:n,defaultValue:r}=J.grainDensity;return this.#R=Number.isFinite(e)?Math.max(t,Math.min(n,e)):r,this.#Ce({type:`voice:setGrainDensity`,value:this.#R}),this}getGrainDensity=()=>this.#R;setGrainShape(e){let{min:t,max:n,defaultValue:r}=J.grainShape;return this.#z=Number.isFinite(e)?Math.max(t,Math.min(n,e)):r,this.#Ce({type:`voice:setGrainShape`,value:this.#z}),this}getGrainShape=()=>this.#z;setGrainLoop(e){return this.#B=!!e,this.#Ce({type:`voice:setGrainLoop`,value:this.#B}),this}getGrainLoop=()=>this.#B;setGrainPitch(e){let{min:t,max:n,defaultValue:r}=J.grainPitch;return this.#V=Number.isFinite(e)?Math.max(t,Math.min(n,e)):r,this.#Ce({type:`voice:setGrainPitch`,value:this.#V}),this}getGrainPitch=()=>this.#V;setGrainDetune(e){let{min:t,max:n,defaultValue:r}=J.grainDetune;return this.#H=Number.isFinite(e)?Math.max(t,Math.min(n,e)):r,this.#Ce({type:`voice:setGrainDetune`,value:this.#H}),this}getGrainDetune=()=>this.#H;setGrainSpread(e){let{min:t,max:n,defaultValue:r}=J.grainSpread;return this.#U=Number.isFinite(e)?Math.max(t,Math.min(n,e)):r,this.#Ce({type:`voice:setGrainSpread`,value:this.#U}),this}getGrainSpread=()=>this.#U;#Ge(e,t,n){let r=Gt(e===`start`?t:n,0,this.#d),i=this.context.currentTime;if(e===`start`){if(r===this.loopStart)return this;this.#Ve(`loopStart`,r,i),this.#S=r}else{if(r===this.loopEnd)return this;this.#Ve(`loopEnd`,r,i),this.#C=r}return this}setLoopRange(e,t){let n=Gt(e,0,this.#d),r=Gt(t,0,this.#d);if(n===this.loopStart&&r===this.loopEnd)return this;let i=this.context.currentTime;return this.#He({loopStart:n,loopEnd:r},i),this.#S=n,this.#C=r,this}scrollLoopPosition(e){let t=this.loopEnd-this.loopStart;return e=Gt(e,Math.max(0,-t),this.#d-Math.max(0,t)),this.setLoopRange(e,e+t)}applyParams(e){return Object.entries(e).forEach(([e,t])=>{let n=J[e];n&&Nn(n,t)&&n.apply(this,t)}),this}getLoopLengthGlide(){return this.#k}getLoopPositionGlide(){return this.#A}getGlideTime(){return this.#O}getHpfCutoff=()=>this.#W;getLpfCutoff=()=>this.#G;getEnvelope(e){let t=this.envelopeConfigs.get(e);if(t)return Rr(t);let n=ii(e,this.sampleDuration||1);return this.envelopeConfigs.set(e,n),Rr(n)}getEnvelopeDuration(e){return Nr(this.getEnvelope(e).shape.points)}updateEnvelope(e,t){let{duration:n,durationRatio:r,...i}=t;if(r!==void 0){if(n!==void 0)throw TypeError(`Specify either duration or durationRatio`);if(!Number.isFinite(r)||r<=0)throw RangeError(`Envelope duration ratio must be finite and greater than zero`);if(this.sampleDuration<=0)throw RangeError(`Envelope duration ratio requires a loaded sample`)}let a=r===void 0?n:r*this.sampleDuration,o={...this.getEnvelope(e),...i};zr(o),a!==void 0&&(o.shape={...o.shape,points:Pr(o.shape.points,a)},zr(o));let s=Rr(o);this.envelopeConfigs.set(e,s),this.#Ke(e,s),this.#xe(`envelope:changed`,{id:e,config:Rr(s)})}resetEnvelope(e){(e?[e]:$r).forEach(e=>this.updateEnvelope(e,ii(e,this.sampleDuration||1)))}#Ke(e,t){this.envelopeIds.includes(e)&&this.#Ce({type:`voice:setEnvelope`,target:ai(e),value:t.enabled?si(e,t):null})}get envelopeIds(){return this.#de.length?ei(this.#o.includes(`lpf`)):[]}getGainStages({includeVoices:e=!0}={}){let t=Object.entries(this.#_e.getGainStages()).map(([e,t])=>[`bus.${e}`,t]);return{...e&&this.#ue&&{"voice.out":this.#ue},...Object.fromEntries(t),masterOut:this.#y}}setDistortionMacro(e){this.#_e.setDistortionMacro(e)}setDrive(e){this.#_e.setDrive(e)}setClippingMacro(e){this.#_e.setClippingMacro(e)}setDelayTime(e){this.#_e.setDelayTime(e)}setDelayFeedback(e){this.#_e.setDelayFeedback(e)}setDryWetMix=e=>{this.#_e.setDryWetMix(e)};sendToFx=(e,t)=>{this.#_e.setSendAmount(e,t)};setLpfCutoff=(e,t=`pre`)=>{this.#G=e,(t===`pre`||t===`all`)&&this.#Ce({type:`voice:setLpfCutoff`,value:e}),(t===`post`||t===`all`)&&this.#_e.setLpfCutoff(e)};setHpfCutoff=(e,t=`post`)=>{this.#W=e,t===`pre`?this.#Ce({type:`voice:setHpfCutoff`,value:e}):t===`post`&&this.#_e.setHpfCutoff(e)};setReverbAmount=e=>{this.#_e.setReverbSize(e)};setFeedbackDecay(e){this.#q=e,this.#_e?.setFeedbackDecay(e),this.#Ce({type:`voice:setFeedbackDecay`,value:e})}setFeedbackLowpassCutoff(e){this.#J=e,this.#_e?.setFeedbackLowpassCutoff(e),this.#Ce({type:`voice:setFeedbackLowpassCutoff`,value:e})}setFeedbackAmount=e=>{e=Gt(e,0,1),this.#K=e,(this.#X===`monophonic`||this.#X===`double-trouble`)&&this.#_e?.setFeedbackAmount(e),(this.#X===`polyphonic`||this.#X===`double-trouble`)&&this.#Ce({type:`voice:setFeedbackAmount`,value:e})};setFeedbackMode(e){this.#X=e;let t=e===`polyphonic`?0:this.#K,n=e===`monophonic`?0:this.#K;this.#_e?.setFeedbackAmount(t),this.#Ce({type:`voice:setFeedbackAmount`,value:n})}setFeedbackPitchScale(e){this.#Y=e,this.#_e?.setFeedbackPitchScale(e),this.#Ce({type:`voice:setFeedbackPitchScale`,value:e})}get sampleDuration(){return this.#d}get volume(){return this.#y.gain.value}set volume(e){this.#y.gain.setTargetAtTime(e,this.context.currentTime,.005)}get loopEnabled(){return this.#f}get holdEnabled(){return this.#g}setGainLFOFrequency(e){this.#w?.setFrequency(e)}setGainLFODepth(e){let t=Gt(e,0,1);this.#_e?.input.gain.setValueAtTime(_r*(1-t/2),this.now),this.#w?.setDepth(_r*t/2)}setPitchLFOFrequency(e){this.#T?.setFrequency(e)}setPitchLFODepth(e){this.#T?.setDepth(e)}get trimStart(){return this.#b}get trimEnd(){return this.#x}get startFromLoop(){return this.#p}get loopUntilRelease(){return this.#m}get loopStart(){return this.#S}get loopEnd(){return this.#C}get isLoaded(){return this.#i}get audiobuffer(){return this.#u}dispose(){if(!this.#n){this.#n=!0,this.#Me?.(Error(`SamplePlayer is disposed`));for(let e of this.#he.values())e.reject(Error(`SamplePlayer is disposed`));this.#he.clear();try{this.context.removeEventListener(`statechange`,this.#ye),this.releaseAll(),this.#ve.clear();for(let e of this.#de)e.midiNote!==null&&this.#Te(e);this.#de=[],this.#ue?.disconnect(),this.#ue?.port.close(),this.#ue=null,this.#_e&&=(this.#_e.dispose(),null),this.#w?.dispose(),this.#T?.dispose(),this.disconnect(),this.#d=0,this.#u=null,this.#t=!1,this.#i=!1,this.#ie=!1,this.#f=!1,dr(this.nodeId)}catch(e){console.error(`Error disposing Sampler ${this.nodeId}:`,e)}}}};async function pi(e={}){let t=e.context??Qt();if(!(await yt(t)).success)throw Error(`AudioWorklet is required but not supported on this browser. Please use a modern desktop browser (Chrome, Firefox, Edge) or update your mobile browser.`);let n=new fi({...e,context:t});return await n.init(),n}var mi={echoCancellation:!1,autoGainControl:!1,noiseSuppression:!1,voiceIsolation:!1};async function hi(e=mi,t=``){return navigator.mediaDevices.getUserMedia({audio:t?{...e,deviceId:{exact:t}}:e})}var{IDLE:gi,REQUESTING_INPUT:_i,MONITORING:vi,ARMED:yi,RECORDING:bi,FINALIZING:xi}={IDLE:`IDLE`,REQUESTING_INPUT:`REQUESTING_INPUT`,MONITORING:`MONITORING`,ARMED:`ARMED`,RECORDING:`RECORDING`,FINALIZING:`FINALIZING`},Si=.05;function Ci(e,t){if(!Number.isFinite(t)||t>0)throw RangeError(`${e} must be a finite dB value <= 0, got ${t}`)}function wi(e,t){let n=e.filter(e=>e<1/0).sort((e,t)=>e-t),r=n.length?n[Math.ceil(n.length*.95)-1]:-1/0,i=Math.min(0,Math.max(-60,r+t));return{noiseFloorDb:r,startThresholdDb:i,stopThresholdDb:i-6}}var Ti=class{nodeId;nodeType=`recorder`;#e;#t;#n=gi;#r=null;#i=!1;#a=0;constructor(e){this.nodeId=ur(this.nodeType,this),this.#e=e,this.#t=fr(this.nodeId)}start(e={}){return this.#o(e,`start`)}arm(e={}){return this.#o(e,`arm`)}monitor(e={}){return this.#o(e,`monitor`)}async measureNoiseFloor(e={}){let{durationMs:t=800,marginDb:n=12}=e;if(!Number.isFinite(t)||t<=0)throw RangeError(`durationMs must be a finite number > 0, got ${t}`);if(!Number.isFinite(n)||n<0)throw RangeError(`marginDb must be a finite number >= 0, got ${n}`);if(this.#r&&!this.#r.monitorOnly)throw Error(`Cannot measure noise while a take is active`);let r=++this.#a,i=this.#o({input:e.input},`monitor`,this.#r?.keepMonitoring??!1),a=this.#r;if(await i,a!==this.#r||!a?.monitorOnly||this.#n!==vi)return null;a.measure?.resolve(null);let o=await new Promise(e=>{a.measure={peaks:[],endsAt:performance.now()+t,marginDb:n,resolve:e}});return o&&r===this.#a&&!a.keepMonitoring&&a===this.#r&&a.monitorOnly&&this.cancel(),o}setStartThresholdDb(e){let t=this.#r;if(!t||!t.armed||this.#n!==yi&&this.#n!==_i)throw Error(`Start threshold can only be changed while waiting for sound`);Ci(`startThresholdDb`,e);let n=t.options.stopOnSilence;if(n&&!t.options.stopThresholdDerived&&n.thresholdDb>=e)throw RangeError(`stopOnSilence.thresholdDb must be below startThresholdDb`);return t.options.startThresholdDb=e,n&&t.options.stopThresholdDerived&&(n.thresholdDb=e-6),this}async#o(e,t,n=!0){if(this.#i)throw Error(`Recorder is disposed`);let r=t===`arm`,i=this.#r;if(i?.monitorOnly&&e.input&&e.input!==i.options.input)i.cancel(),this.#v(i);else if(i?.monitorOnly&&t!==`monitor`){if(i.options=this.#s({...e,input:i.options.input},r),i.armed=r,i.monitorOnly=!1,i.measure?.resolve(null),i.measure=void 0,this.#n===vi)try{this.#l(i)}catch(e){throw this.#_(i,e),e}return await i.ready,this}else if(i){if(this.#n===xi)return await i.result.catch(()=>{}),this.#o(e,t,n);if(t===`monitor`){if(!i.monitorOnly)throw Error(`Cannot monitor while a take is active`);i.keepMonitoring||=n}else r||(i.armed=!1,this.#n===yi&&this.#f(i));return await i.ready,this}let a=t===`monitor`?this.#s({input:e.input,metering:!0},!1):this.#s(e,r),o,s=new Promise(e=>o=e),c={options:a,armed:r,monitorOnly:t===`monitor`,keepMonitoring:t===`monitor`&&n,ready:Promise.resolve(),cancelled:s,cancel:o,chunks:[],monitoring:!1,cleanup:[]};return this.#r=c,c.ready=Promise.race([this.#c(c),s]),this.#b(_i),await c.ready,this}#s(e,t){let{input:n={type:`microphone`},mediaRecorderOptions:r}=e,i=e.startThresholdDb??(n.type===`display`?-60:-30),a=e.stopOnSilence,o=a?{thresholdDb:(typeof a==`object`?a.thresholdDb:void 0)??i-6,durationMs:(typeof a==`object`?a.durationMs:void 0)??600,trim:typeof a==`object`&&!!a.trim}:void 0;if(t&&Ci(`startThresholdDb`,i),o){Ci(`stopOnSilence.thresholdDb`,o.thresholdDb);let{durationMs:e}=o;if(!Number.isFinite(e)||e<=0)throw RangeError(`stopOnSilence.durationMs must be a finite number > 0, got ${e}`);if(t&&o.thresholdDb>=i)throw RangeError(`stopOnSilence.thresholdDb (${o.thresholdDb}) must be below startThresholdDb (${i})`)}let s=r?.mimeType;if(s&&!MediaRecorder.isTypeSupported(s))throw new DOMException(`MediaRecorder does not support ${s}`,`NotSupportedError`);if(n.type===`audio-node`&&n.node.context!==this.#e)throw Error(`audio-node input belongs to a different AudioContext than the recorder's`);if(n.type===`stream`&&!n.stream.getAudioTracks().some(e=>e.readyState===`live`))throw Error(`stream input has no live audio track`);return{...e,input:n,startThresholdDb:i,stopOnSilence:o,stopThresholdDerived:!!a&&(a===!0||a.thresholdDb===void 0)}}async#c(e){try{if(this.#e.state===`suspended`&&await this.#e.resume(),e!==this.#r)return;let t=await this.#u(e);if(e!==this.#r)return this.#y(e);e.stream=t;let n=new AbortController;if(e.cleanup.push(()=>n.abort()),t.getTracks().forEach(t=>t.addEventListener(`ended`,()=>this.#m(e),{signal:n.signal})),e.monitorOnly){this.#p(e),this.#b(vi);return}this.#l(e)}catch(t){if(e!==this.#r)return this.#y(e);throw this.#_(e,t),t}}#l(e){let t=new MediaRecorder(e.stream,e.options.mediaRecorderOptions);if(e.recorder=t,t.addEventListener(`dataavailable`,t=>e.chunks.push(t.data)),t.addEventListener(`error`,t=>{e.error=t.error??Error(`MediaRecorder error`),e===this.#r&&!e.result&&this.#_(e,e.error)}),!e.armed)return this.#d(e);this.#p(e),this.#b(yi),e===this.#r&&this.#n===yi&&this.sendMessage(`record:armed`,{thresholdDb:e.options.startThresholdDb})}async#u(e){let{input:t}=e.options;switch(t.type){case`audio-node`:{let n=this.#e.createMediaStreamDestination();return t.node.connect(n),e.cleanup.push(()=>{n.stream.getTracks().forEach(e=>e.stop());try{t.node.disconnect(n)}catch{}}),n.stream}case`stream`:return new MediaStream(t.stream.getAudioTracks());case`display`:{let n={...t.options,audio:t.options?.audio??!0,video:t.options?.video??!0,audioSelection:t.options?.audioSelection??`preferred`,systemAudio:t.options?.systemAudio??`include`,windowAudio:t.options?.windowAudio??`window`},r=await navigator.mediaDevices.getDisplayMedia(n);r.getVideoTracks().forEach(e=>e.stop());let i=r.getAudioTracks();if(e.cleanup.push(()=>i.forEach(e=>e.stop())),!i.length)throw Error(`Display capture has no audio track. Share a tab or screen with audio.`);return new MediaStream(i)}default:{let n=await hi({...mi,...t.constraints},t.deviceId);return e.cleanup.push(()=>n.getTracks().forEach(e=>e.stop())),n}}}#d(e){let t=e.recorder;e.stopped=new Promise(n=>t.addEventListener(`stop`,()=>{n(),e===this.#r&&!e.result&&this.stop().catch(()=>{})},{once:!0})),t.start(),(e.options.stopOnSilence||e.options.metering)&&this.#p(e),this.#b(bi),e===this.#r&&this.#n===bi&&this.sendMessage(`record:start`,{})}#f(e){try{this.#d(e)}catch(t){throw this.#_(e,t),t}}#p(e){if(e.monitoring)return;e.monitoring=!0;let t=this.#e.createMediaStreamSource(e.stream),n=this.#e.createAnalyser();n.fftSize=1024,t.connect(n);let r=new Float32Array(n.fftSize),i=null,a=!1,o=setInterval(()=>{let t=this.#n;if(e!==this.#r||t!==vi&&t!==yi&&t!==bi)return;n.getFloatTimeDomainData(r);let o=0,s=0;for(let e of r)o=Math.max(o,Math.abs(e)),s+=e*e;let c=o>0?20*Math.log10(o):-1/0,l=e.measure;if(l&&(l.peaks.push(c),performance.now()>=l.endsAt&&(e.measure=void 0,l.resolve(wi(l.peaks,l.marginDb)))),e.options.metering&&(this.#t.sendMessage(`record:level`,{peakDb:c,rmsDb:s>0?10*Math.log10(s/r.length):-1/0,startThresholdDb:e.monitorOnly?null:e.options.startThresholdDb,stopThresholdDb:e.options.stopOnSilence?.thresholdDb??null}),e!==this.#r))return;if(this.#n===yi){if(c>=e.options.startThresholdDb){a=!0;try{this.#f(e)}catch{}}return}let u=e.options.stopOnSilence;if(this.#n!==bi||!u)return;let d=performance.now();c>=u.thresholdDb?(i=null,a=!0):a&&(i===null?i=d:d-i>=u.durationMs&&(u.trim&&(e.trimSeconds=(d-i)/1e3-Si),this.stop().catch(()=>{})))},20);e.cleanup.push(()=>{clearInterval(o),t.disconnect(),n.disconnect()})}#m(e){e===this.#r&&e.stream.getTracks().every(e=>e.readyState===`ended`)&&(this.#n===bi?this.stop().catch(()=>{}):(this.#n===yi||this.#n===vi)&&this.#_(e,Error(`Recorder input ended`)))}stop(){let e=this.#r;return e?e.result?e.result:this.#n===bi?(e.result=Promise.race([Promise.resolve().then(()=>this.#h(e)),e.cancelled.then(()=>null)]),this.#b(xi),e.result):(this.cancel(),Promise.resolve(null)):Promise.resolve(null)}async#h(e){if(e!==this.#r)return null;let t;try{if(e.recorder.state!==`inactive`&&e.recorder.stop(),await e.stopped,e.error)throw e.error;let n=new Blob(e.chunks,{type:e.recorder.mimeType});if(this.#y(e),e!==this.#r||(t=await this.#e.decodeAudioData(await n.arrayBuffer()),e!==this.#r))return null;e.trimSeconds&&(t=this.#g(t,e.trimSeconds))}catch(t){if(e!==this.#r)return this.#y(e),null;throw this.#_(e,t),t}return this.#r=null,this.#b(gi),this.#i||this.sendMessage(`record:stop`,{duration:t.duration,buffer:t}),t}#g(e,t){let n=e.length-Math.floor(t*e.sampleRate);if(n<=0||n>=e.length)return e;let r=this.#e.createBuffer(e.numberOfChannels,n,e.sampleRate);for(let t=0;t<e.numberOfChannels;t++)r.copyToChannel(xt(e,t,0,n),t);return r}cancel(){let e=this.#r;if(!e)return!1;let{monitorOnly:t}=e;return e.cancel(),this.#v(e),!this.#i&&!t&&this.sendMessage(`record:cancelled`,{}),!0}#_(e,t){this.#v(e),this.#i||this.sendMessage(`record:error`,{error:t})}#v(e){this.#y(e),this.#r=null,this.#b(gi)}#y(e){e.recorder&&e.recorder.state!==`inactive`&&e.recorder.stop(),e.measure?.resolve(null),e.measure=void 0;for(let t of e.cleanup.splice(0))t()}#b(e){let t=this.#n;e!==t&&(this.#n=e,this.#t.sendMessage(`state-change`,{state:e,previousState:t}))}onMessage(e,t){return this.#t.onMessage(e,t)}sendMessage(e,t){this.#t.sendMessage(e,t)}dispose(){this.#i=!0,this.#r&&(this.#r.cancel(),this.#y(this.#r)),this.#r=null,this.#n=gi,dr(this.nodeId)}get isArmed(){return this.#n===yi}get isMonitoring(){return this.#n===vi}get isRecording(){return this.#n===bi}get state(){return this.#n}get initialized(){return this.#r?.recorder!==void 0}get now(){return this.#e.currentTime}};function Ei(e){return new Ti(e||Qt())}var Di={KeyZ:48,KeyS:49,KeyX:50,KeyD:51,KeyC:52,KeyV:53,KeyG:54,KeyB:55,KeyH:56,KeyN:57,KeyJ:58,KeyM:59,Comma:60,KeyL:61,Period:62,Semicolon:63,Slash:64,KeyQ:60,Digit2:61,KeyW:62,Digit3:63,KeyE:64,KeyR:65,Digit5:66,KeyT:67,Digit6:68,KeyY:69,Digit7:70,KeyU:71,KeyI:72,Digit9:73,KeyO:74,Digit0:75,KeyP:76,BracketLeft:77,Equal:78,BracketRight:79,Numpad1:60,Numpad2:62,Numpad3:64,Numpad4:65,Numpad5:67,Numpad6:69,Numpad7:71,Numpad8:72,Numpad9:74};function Oi(e){let{baseNote:t,scale:n}=e;if(n.length===0)throw RangeError(`scale must contain at least one interval`);let r=[[`KeyZ`,`KeyX`,`KeyC`,`KeyV`,`KeyB`,`KeyN`,`KeyM`,`Comma`,`Period`,`Slash`],[`KeyA`,`KeyS`,`KeyD`,`KeyF`,`KeyG`,`KeyH`,`KeyJ`,`KeyK`,`KeyL`,`Semicolon`,`Quote`,`Backslash`],[`KeyQ`,`KeyW`,`KeyE`,`KeyR`,`KeyT`,`KeyY`,`KeyU`,`KeyI`,`KeyO`,`KeyP`,`BracketLeft`,`BracketRight`],[`Digit1`,`Digit2`,`Digit3`,`Digit4`,`Digit5`,`Digit6`,`Digit7`,`Digit8`,`Digit9`,`Digit0`,`Minus`,`Equal`]],i={};return r.forEach((e,r)=>{let a=t+r*12;e.forEach((e,t)=>{let r=t%n.length,o=Math.floor(t/n.length);i[e]=a+o*12+n[r]})}),[`Numpad1`,`Numpad2`,`Numpad3`,`Numpad4`,`Numpad5`,`Numpad6`,`Numpad7`,`Numpad8`,`Numpad9`].forEach((e,r)=>{let a=r%n.length,o=Math.floor(r/n.length);i[e]=t+36+o*12+n[a]}),i}var ki=Oi({baseNote:36,scale:[0,2,4,5,7,9,11]}),Ai=Oi({baseNote:36,scale:[0,2,3,5,7,8,10]}),ji=Oi({baseNote:36,scale:[0,2,4,7,9]}),Mi=Oi({baseNote:48,scale:[0,1,2,3,4,5,6,7,8,9,10,11]}),Ni=`major`,Pi={piano:Di,major:ki,minor:Ai,pentatonic:ji,chromatic:Mi},Fi=Symbol(`store-raw`),Ii=Symbol(`store-node`),Li=Symbol(`store-has`),Ri=Symbol(`store-self`);function zi(e){let t=e[p];if(!t&&(Object.defineProperty(e,p,{value:t=new Proxy(e,qi)}),!Array.isArray(e))){let n=Object.keys(e),r=Object.getOwnPropertyDescriptors(e),i=Object.getPrototypeOf(e),a=i!==null&&typeof e==`object`&&!!e&&!Array.isArray(e)&&i!==Object.prototype;if(a){let e=Object.getOwnPropertyDescriptors(i);n.push(...Object.keys(e)),Object.assign(r,e)}for(let i=0,o=n.length;i<o;i++){let o=n[i];a&&o===`constructor`||r[o].get&&Object.defineProperty(e,o,{configurable:!0,enumerable:r[o].enumerable,get:r[o].get.bind(t)})}}return t}function Bi(e){let t;return typeof e==`object`&&!!e&&(e[p]||!(t=Object.getPrototypeOf(e))||t===Object.prototype||Array.isArray(e))}function Vi(e,t=new Set){let n,r,i,a;if(n=e!=null&&e[Fi])return n;if(!Bi(e)||t.has(e))return e;if(Array.isArray(e)){Object.isFrozen(e)?e=e.slice(0):t.add(e);for(let n=0,a=e.length;n<a;n++)i=e[n],(r=Vi(i,t))!==i&&(e[n]=r)}else{Object.isFrozen(e)?e=Object.assign({},e):t.add(e);let n=Object.keys(e),o=Object.getOwnPropertyDescriptors(e);for(let s=0,c=n.length;s<c;s++)a=n[s],o[a].get||(i=e[a],(r=Vi(i,t))!==i&&(e[a]=r))}return e}function Hi(e,t){let n=e[t];return n||Object.defineProperty(e,t,{value:n=Object.create(null)}),n}function Ui(e,t,n){if(e[t])return e[t];let[r,i]=D(n,{equals:!1,internal:!0});return r.$=i,e[t]=r}function Wi(e,t){let n=Reflect.getOwnPropertyDescriptor(e,t);return!n||n.get||!n.configurable||t===p||t===Ii||(delete n.value,delete n.writable,n.get=()=>e[p][t]),n}function Gi(e){ae()&&Ui(Hi(e,Ii),Ri)()}function Ki(e){return Gi(e),Reflect.ownKeys(e)}var qi={get(e,t,n){if(t===Fi)return e;if(t===p)return n;if(t===h)return Gi(e),n;let r=Hi(e,Ii),i=r[t],a=i?i():e[t];if(t===Ii||t===Li||t===`__proto__`)return a;if(!i){let n=Object.getOwnPropertyDescriptor(e,t);ae()&&(typeof a!=`function`||Object.prototype.hasOwnProperty.call(e,t))&&!(n&&n.get)&&(a=Ui(r,t,a)())}return Bi(a)?zi(a):a},has(e,t){return t===Fi||t===p||t===h||t===Ii||t===Li||t===`__proto__`||(ae()&&Ui(Hi(e,Li),t)(),t in e)},set(){return!0},deleteProperty(){return!0},ownKeys:Ki,getOwnPropertyDescriptor:Wi};function Ji(e,t,n,r=!1){if(t===`__proto__`||!r&&e[t]===n)return;let i=e[t],a=e.length;n===void 0?(delete e[t],e[Li]&&e[Li][t]&&i!==void 0&&e[Li][t].$()):(e[t]=n,e[Li]&&e[Li][t]&&i===void 0&&e[Li][t].$());let o=Hi(e,Ii),s;if((s=Ui(o,t,i))&&s.$(()=>n),Array.isArray(e)&&e.length!==a){for(let t=e.length;t<a;t++)(s=o[t])&&s.$();(s=Ui(o,`length`,a))&&s.$(e.length)}(s=o[Ri])&&s.$()}function Yi(e,t){let n=Object.keys(t);for(let r=0;r<n.length;r+=1){let i=n[r];Xi(i)||Ji(e,i,t[i])}}function Xi(e){return e===`__proto__`||e===`constructor`||e===`prototype`}function Zi(e,t){if(typeof t==`function`&&(t=t(e)),t=Vi(t),Array.isArray(t)){if(e===t)return;let n=0,r=t.length;for(;n<r;n++){let r=t[n];e[n]!==r&&Ji(e,n,r)}Ji(e,`length`,r)}else Yi(e,t)}function Qi(e,t,n=[]){let r,i=e;if(t.length>1){r=t.shift();let a=typeof r,o=Array.isArray(e);if(a===`string`&&(r===`__proto__`||t.length>1&&Xi(r)))return;if(Array.isArray(r)){for(let i=0;i<r.length;i++)Qi(e,[r[i]].concat(t),n);return}if(o&&a===`function`){for(let i=0;i<e.length;i++)r(e[i],i)&&Qi(e,[i].concat(t),n);return}if(o&&a===`object`){let{from:i=0,to:a=e.length-1,by:o=1}=r;for(let r=i;r<=a;r+=o)Qi(e,[r].concat(t),n);return}if(t.length>1){Qi(e[r],t,[r].concat(n));return}i=e[r],n=[r].concat(n)}let a=t[0];typeof a==`function`&&(a=a(i,n),a===i)||(r!==void 0||a!=null)&&(a=Vi(a),r===void 0||Bi(i)&&Bi(a)&&!Array.isArray(a)?Yi(i,a):Ji(e,r,a))}function $i(...[e,t]){let n=Vi(e||{}),r=Array.isArray(n),i=zi(n);function a(...e){re(()=>{r&&e.length===1?Zi(n,e[0]):Qi(n,e)})}return[i,a]}function ea(e,t){let n=Reflect.getOwnPropertyDescriptor(e,t);return!n||n.get||n.set||!n.configurable||t===p||t===Ii||(delete n.value,delete n.writable,n.get=()=>e[p][t],n.set=n=>e[p][t]=n),n}var ta={get(e,t,n){if(t===Fi)return e;if(t===p)return n;if(t===h)return Gi(e),n;let r=Hi(e,Ii),i=r[t],a=i?i():e[t];if(t===Ii||t===Li||t===`__proto__`)return a;if(!i){let i=Object.getOwnPropertyDescriptor(e,t),o=typeof a==`function`;if(ae()&&(!o||Object.prototype.hasOwnProperty.call(e,t))&&!(i&&i.get))a=Ui(r,t,a)();else if(a!=null&&o&&a===Array.prototype[t])return(...e)=>re(()=>Array.prototype[t].apply(n,e))}return Bi(a)?na(a):a},has(e,t){return t===Fi||t===p||t===h||t===Ii||t===Li||t===`__proto__`||(ae()&&Ui(Hi(e,Li),t)(),t in e)},set(e,t,n){return re(()=>Ji(e,t,Vi(n))),!0},deleteProperty(e,t){return re(()=>Ji(e,t,void 0,!0)),!0},ownKeys:Ki,getOwnPropertyDescriptor:ea};function na(e){let t=e[p];if(!t){Object.defineProperty(e,p,{value:t=new Proxy(e,ta)});let n=Object.keys(e),r=Object.getOwnPropertyDescriptors(e),i=Object.getPrototypeOf(e),a=i!==null&&typeof e==`object`&&!!e&&!Array.isArray(e)&&i!==Object.prototype;if(a){let e=i;for(;e!=null;){let t=Object.getOwnPropertyDescriptors(e);n.push(...Object.keys(t)),Object.assign(r,t),e=Object.getPrototypeOf(e)}}for(let i=0,o=n.length;i<o;i++){let o=n[i];if(!(a&&o===`constructor`)){if(r[o].get){let n=r[o].get.bind(t);Object.defineProperty(e,o,{get:n,configurable:!0})}if(r[o].set){let n=r[o].set;Object.defineProperty(e,o,{set:e=>re(()=>n.call(t,e)),configurable:!0})}}}}return t}function ra(e,t){return na(Vi(e||{}))}var ia=Symbol(`store-root`);function aa(e){return e===`__proto__`||e===`constructor`||e===`prototype`}function oa(e,t,n,r,i){if(aa(n))return;let a=t[n];if(e===a)return;let o=Array.isArray(e);if(n!==ia&&(!Bi(e)||!Bi(a)||o!==Array.isArray(a)||i&&e[i]!==a[i])){Ji(t,n,e);return}if(o){if(e.length&&a.length&&(!r||i&&e[0]&&e[0][i]!=null)){let t,n,o,s,c,l,u,d;for(o=0,s=Math.min(a.length,e.length);o<s&&(a[o]===e[o]||i&&a[o]&&e[o]&&a[o][i]&&a[o][i]===e[o][i]);o++)oa(e[o],a,o,r,i);let f=Array(e.length),p=new Map;for(s=a.length-1,c=e.length-1;s>=o&&c>=o&&(a[s]===e[c]||i&&a[s]&&e[c]&&a[s][i]&&a[s][i]===e[c][i]);s--,c--)f[c]=a[s];if(o>c||o>s){for(n=o;n<=c;n++)Ji(a,n,e[n]);for(;n<e.length;n++)Ji(a,n,f[n]),oa(e[n],a,n,r,i);a.length>e.length&&Ji(a,`length`,e.length);return}for(u=Array(c+1),n=c;n>=o;n--)l=e[n],d=i&&l?l[i]:l,t=p.get(d),u[n]=t===void 0?-1:t,p.set(d,n);for(t=o;t<=s;t++)l=a[t],d=i&&l?l[i]:l,n=p.get(d),n!==void 0&&n!==-1&&(f[n]=a[t],n=u[n],p.set(d,n));for(n=o;n<e.length;n++)n in f?(Ji(a,n,f[n]),oa(e[n],a,n,r,i)):Ji(a,n,e[n])}else for(let t=0,n=e.length;t<n;t++)oa(e[t],a,t,r,i);a.length>e.length&&Ji(a,`length`,e.length);return}let s=Object.keys(e);for(let t=0,n=s.length;t<n;t++)aa(s[t])||oa(e[s[t]],a,s[t],r,i);let c=Object.keys(a);for(let t=0,n=c.length;t<n;t++)e[c[t]]===void 0&&Ji(a,c[t],void 0)}function sa(e,t={}){let{merge:n,key:r=`id`}=t,i=Vi(e);return e=>{if(!Bi(e)||!Bi(i))return i;let t=oa(i,{[ia]:e},ia,n,r);return t===void 0?e:t}}var ca=new WeakMap,la={get(e,t){if(t===Fi)return e;let n=e[t];if(t===p||t===h||t===Ii||t===Li||t===`__proto__`)return n;let r;return Bi(n)?ca.get(n)||(ca.set(n,r=new Proxy(n,la)),r):n},set(e,t,n){return Ji(e,t,Vi(n)),!0},deleteProperty(e,t){return Ji(e,t,void 0,!0),!0}};function ua(e){return t=>{if(Bi(t)){let n;(n=ca.get(t))||ca.set(t,n=new Proxy(t,la)),e(n)}return t}}function da(e,t,n){let[r,i]=D((()=>{try{let r=localStorage.getItem(e);return r===null?t:n(JSON.parse(r))??t}catch{return t}})());return[r,(t=>{let n=i(t);try{localStorage.setItem(e,JSON.stringify(n))}catch{}return n})]}var fa=e=>t=>e.find(e=>e===t),pa=`play:working-param-draft:v1`,ma=Object.fromEntries(Object.entries(J).map(([e,t])=>[e,t.defaultValue])),[ha,ga]=$i((()=>{let e={...ma};try{let t=JSON.parse(sessionStorage.getItem(pa)??`null`);t&&Object.entries(t).forEach(([t,n])=>{t in J&&typeof n==`number`&&Number.isFinite(n)&&(e[t]=n)})}catch{}return e.loopDuration=e.loopEnd-e.loopStart,e})()),_a=()=>ha,[va,ya]=da(`sampler:loop-duration-locked`,!1,fa([!0,!1])),[ba,xa]=da(`sampler:zoom-scaled-params`,[],e=>Array.isArray(e)?[...new Set(e.filter(e=>typeof e==`string`&&e in J))]:void 0),Sa={trim:{limit:`overlap`,onLimit:`push`,allowInverted:!1},loop:{limit:`inside`,onLimit:`stop`,allowInverted:!0}},Ca=e=>{let t=ha;!Sa.trim.allowInverted&&e.trimStart>e.trimEnd&&(e.trimStart===t.trimStart?e.trimEnd=e.trimStart:e.trimStart=e.trimEnd),!Sa.loop.allowInverted&&e.loopStart>e.loopEnd&&(e.loopStart===t.loopStart?e.loopEnd=e.loopStart:e.loopStart=e.loopEnd);let n=e.trimStart!==t.trimStart||e.trimEnd!==t.trimEnd,r=e.loopStart!==t.loopStart,i=e.loopEnd!==t.loopEnd;if(!n&&!r&&!i)return;let{limit:a,onLimit:o}=n?Sa.trim:Sa.loop;if(a===`free`)return;let s=n?o===`stop`:o===`push`,c=e.trimStart>e.trimEnd,l=c?`trimEnd`:`trimStart`,u=c?`trimStart`:`trimEnd`,d=e.loopStart>e.loopEnd,f=d?`loopEnd`:`loopStart`,p=d?`loopStart`:`loopEnd`;if(s){let t=a===`overlap`?p:f,n=a===`overlap`?f:p;e[l]=Math.min(e[l],e[t]),e[u]=Math.max(e[u],e[n])}else if(a===`overlap`)e[p]=Math.max(e[p],e[l]),e[f]=Math.min(e[f],e[u]);else{let t=t=>Math.max(e[l],Math.min(e[u],t));(n||r)&&(e.loopStart=t(e.loopStart)),(n||i)&&(e.loopEnd=t(e.loopEnd))}},wa=e=>{Ca(e),e.loopDuration=e.loopEnd-e.loopStart,ga(e);try{sessionStorage.setItem(pa,JSON.stringify(ha))}catch{}},Ta=(e,t,n)=>{let r=t.end-t.start;if(r<=0)return;let i={...ha};for(let a of e){if(a===`loopDuration`)continue;let e=(i[a]-t.start)/r;i[a]=Math.max(0,Math.min(1,n.start+e*(n.end-n.start)))}e.includes(`loopDuration`)&&(i.loopEnd=Math.max(0,Math.min(1,i.loopStart+ha.loopDuration*(n.end-n.start)/r))),wa(i)},Ea=e=>{if(!Number.isFinite(e))return;let t=ha.loopDuration,n=Math.max(Math.max(0,-t),Math.min(e,1-Math.max(0,t)));wa({...ha,loopStart:n,loopEnd:n+t})},Da=(e,t)=>{if(!Number.isFinite(t)||ha[e]===t)return;if(e===`loopStart`&&va())return Ea(t);let n={...ha,[e]:t};e===`loopDuration`&&(n.loopEnd=Math.max(0,Math.min(1,n.loopStart+t))),wa(n)},Oa=()=>({..._a()}),ka=e=>{let t={...ha};Object.keys(e).forEach(n=>{n in J&&Number.isFinite(e[n])&&(t[n]=e[n])}),e.loopDuration!==void 0&&e.loopEnd===void 0&&(t.loopEnd=Math.max(0,Math.min(1,t.loopStart+t.loopDuration))),wa(t)},Aa={knob:`_knob_jgwt6_4`},ja=B(`<div data-knob role=slider><span>`),Ma=e=>{let[t,n]=D(!1),r,i=0,a=0,o=!1,s=t=>Math.max(e.min,Math.min(e.max,t)),c=(t,n=e.step)=>e.allowedValues?.length?e.allowedValues.reduce((e,n)=>Math.abs(n-t)<Math.abs(e-t)?n:e):n?Math.round(t/n)*n:t,l=(t=e.value)=>((s(t)-e.min)/(e.max-e.min))**(1/(e.curve??1)),u=t=>e.min+Math.max(0,Math.min(1,t))**+(e.curve??1)*(e.max-e.min),d=(t,n=e.step)=>{e.disabled||e.onChange(s(c(t,n)))},f=()=>l()*300-150,p=n=>{if(!t())return;n.shiftKey!==o&&(o=n.shiftKey,i=n.clientY,a=l());let r=o?e.fineStep??e.step:e.step,f=s(c(u(a+(i-n.clientY)/(o?1500:150)),r));d(f,r),e.value!==f&&(i=n.clientY,a=l())},m=e=>{t()&&(n(!1),r.hasPointerCapture(e.pointerId)&&r.releasePointerCapture(e.pointerId),window.removeEventListener(`pointermove`,p),window.removeEventListener(`pointerup`,m),window.removeEventListener(`pointercancel`,m))},h=t=>{e.disabled||(t.preventDefault(),r.focus({preventScroll:!0}),n(!0),i=t.clientY,a=l(),o=t.shiftKey,r.setPointerCapture(t.pointerId),window.addEventListener(`pointermove`,p),window.addEventListener(`pointerup`,m),window.addEventListener(`pointercancel`,m))},g=t=>{let n=[`ArrowUp`,`ArrowRight`].includes(t.key)?1:[`ArrowDown`,`ArrowLeft`].includes(t.key)?-1:0;if(t.key===`Home`)d(e.min);else if(t.key===`End`)d(e.max);else if(n){let r=e.allowedValues;if(r?.length){let t=[...r].sort((e,t)=>e-t),i=n>0?t.find(t=>t>e.value)??t.at(-1):t.findLast(t=>t<e.value)??t[0];d(i)}else{let r=(t.shiftKey?e.fineStep:void 0)??e.step;d(e.value+n*(r??(e.max-e.min)/100),r)}}else return;t.preventDefault()};return ie(()=>{r.setValue=d,r.setValueNormalized=e=>d(u(e))}),M(()=>{window.removeEventListener(`pointermove`,p),window.removeEventListener(`pointerup`,m),window.removeEventListener(`pointercancel`,m)}),(()=>{var t=ja();t.$$keydown=g,t.$$dblclick=()=>d(e.defaultValue),t.$$pointerdown=h;var n=r;return typeof n==`function`?U(n,t):r=t,O(n=>{var r=e.defaultValue,i=`${Aa.knob} ${e.class??``}`,a=e.title||``,o=e.disabled?-1:0,s=e.label,c=e.disabled,l=e.min,u=e.max,d=e.value,p=e[`aria-valuetext`],m=`${e.size??45}px`,h=`${f()}deg`;return r!==n.e&&V(t,`data-default-value`,n.e=r),i!==n.t&&H(t,n.t=i),a!==n.a&&V(t,`title`,n.a=a),o!==n.o&&V(t,`tabindex`,n.o=o),s!==n.i&&V(t,`aria-label`,n.i=s),c!==n.n&&V(t,`aria-disabled`,n.n=c),l!==n.s&&V(t,`aria-valuemin`,n.s=l),u!==n.h&&V(t,`aria-valuemax`,n.h=u),d!==n.r&&V(t,`aria-valuenow`,n.r=d),p!==n.d&&V(t,`aria-valuetext`,n.d=p),m!==n.l&&it(t,`--knob-size`,n.l=m),h!==n.u&&it(t,`--knob-rotation`,n.u=h),n},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0}),t})()};Qe([`pointerdown`,`dblclick`,`keydown`]);var Na={toggle:`_toggle_j6xd7_1`,input:`_input_j6xd7_9`},Pa=B(`<label><input type=checkbox>`);function Fa(e){let[t,n]=Le(e,[`checked`,`onChange`,`disabled`,`class`,`children`,`aria-label`]);return(()=>{var e=Pa(),r=e.firstChild;return at(e,Ie(n,{get class(){return`${Na.toggle} ${t.class??``}`},get"data-checked"(){return t.checked||void 0}}),!1,!0),r.addEventListener(`change`,e=>t.onChange(e.currentTarget.checked)),W(e,()=>t.children,null),O(e=>{var n=Na.input,i=t[`aria-label`],a=t.disabled;return n!==e.e&&H(r,e.e=n),i!==e.t&&V(r,`aria-label`,e.t=i),a!==e.a&&(r.disabled=e.a=a),e},{e:void 0,t:void 0,a:void 0}),O(()=>r.checked=t.checked),e})()}var Ia={knobContainer:`_knobContainer_1yhav_1`,knobLabel:`_knobLabel_1yhav_11`,knobValue:`_knobValue_1yhav_15`,zoomSyncToggle:`_zoomSyncToggle_1yhav_30`,zoomIcon:`_zoomIcon_1yhav_36`,lockIcon:`_lockIcon_1yhav_41`},La=B(`<span aria-hidden=true>`),Ra=B(`<span aria-hidden=true><span>⌕</span> <span>`),za=B(`<div><div></div><span>`),Ba=.4,Va=.08,Ha=.2,Y=e=>{let t=J[e.param],[n,r]=D(0),i=()=>_a()[e.param],a=0,o=(e,t,n)=>{let r=t-e,i=n-e;if(i===0)return a+=Math.abs(r),a<Ha?e:(a=0,t);a=0;let o=r*Math.max(Va,Math.min(1,Math.abs(i)/Ba));return Math.sign(o)===Math.sign(i)&&Math.abs(o)>=Math.abs(i)?n:e+o},s=t=>{e.detentAt&&!(e.param===`loopStart`&&va())&&(t=o(i(),t,e.detentAt())),Da(e.param,t)};k(()=>{let t=e.player;if(!t)return;let n=[];r(t.sampleDuration),n.push(t.onMessage(`sample:loaded`,e=>r(e.durationSeconds))),M(()=>n.forEach(e=>e()))});let c=()=>e.label??t.label,l=t.format??((e,t)=>e.toFixed(2)),u=()=>l(i(),n());return(()=>{var n=za(),r=n.firstChild,a=r.nextSibling;return W(r,c),W(n,F(Ma,{get label(){return c()},get value(){return i()},get min(){return t.min},get max(){return t.max},get defaultValue(){return t.defaultValue},get size(){return e.size},get step(){return e.step||t.step},get fineStep(){return e.fineStep},get curve(){return t.curve},get allowedValues(){return t.allowedValues},onChange:s}),a),W(a,u),W(n,F(He,{get when(){return e.param===`loopDuration`},get children(){return F(Fa,{"aria-label":`Lock loop duration`,title:`Keep duration when moving Start`,get checked(){return va()},onChange:ya,get children(){var e=La();return W(e,()=>va()?`🔒`:`🔓`),e}})}}),null),W(n,F(He,{get when(){return e.showZoomToggle},get children(){return F(Fa,{get"aria-label"(){return`${e.param} follow zoom`},title:`Follow zoom`,get checked(){return ba().includes(e.param)},onChange:t=>{let n=e.param===`loopStart`?[`loopStart`,`loopEnd`]:[e.param];xa(e=>[...e.filter(e=>!n.includes(e)),...t?n:[]])},get children(){var t=Ra(),n=t.firstChild,r=n.nextSibling.nextSibling;return W(r,()=>ba().includes(e.param)?`🔒`:`🔓`),O(e=>{var i=Ia.zoomSyncToggle,a=Ia.zoomIcon,o=Ia.lockIcon;return i!==e.e&&H(t,e.e=i),a!==e.t&&H(n,e.t=a),o!==e.a&&H(r,e.a=o),e},{e:void 0,t:void 0,a:void 0}),t}})}}),null),O(t=>{var i=e.param,o=e.layout,s=`${Ia.knobContainer} ${e.class??``}`,c=Ia.knobLabel,l=Ia.knobValue;return i!==t.e&&V(n,`data-param`,t.e=i),o!==t.t&&V(n,`data-layout`,t.t=o),s!==t.a&&H(n,t.a=s),c!==t.o&&H(r,t.o=c),l!==t.i&&H(a,t.i=l),t},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),n})()};function Ua(e){for(let t of Object.keys(J))t!==`loopDuration`&&t!==`loopStart`&&t!==`loopEnd`&&k(()=>{let n=_a()[t],r=e();r&&J[t].apply(r,n)});k(()=>{let{loopStart:t,loopEnd:n}=_a(),r=e();if(!r)return;let i=r.sampleDuration;r.setLoopRange(t*i,n*i)})}var Wa={wrapper:`_wrapper_1gunz_1`,sidebarOpen:`_sidebarOpen_1gunz_32`,open:`_open_1gunz_39`,controls:`_controls_1gunz_44`,toggle:`_toggle_1gunz_66`,button:`_button_1gunz_67`,deviceSelect:`_deviceSelect_1gunz_101`,downloadIcon:`_downloadIcon_1gunz_106`,theme:`_theme_1gunz_139`,sampleRate:`_sampleRate_1gunz_144`,sampleRateSelect:`_sampleRateSelect_1gunz_149`};function Ga(e){let t=e.length,n=e.numberOfChannels,r=e.sampleRate,i=new ArrayBuffer(44+t*n*2),a=new DataView(i),o=(e,t)=>{for(let n=0;n<t.length;n++)a.setUint8(e+n,t.charCodeAt(n))};o(0,`RIFF`),a.setUint32(4,36+t*n*2,!0),o(8,`WAVE`),o(12,`fmt `),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,n,!0),a.setUint32(24,r,!0),a.setUint32(28,r*n*2,!0),a.setUint16(32,n*2,!0),a.setUint16(34,16,!0),o(36,`data`),a.setUint32(40,t*n*2,!0);let s=Array.from({length:n},(n,r)=>{let i=new Float32Array(t);return e.copyFromChannel(i,r),i}),c=44;for(let e=0;e<t;e++)for(let t=0;t<n;t++){let n=Math.max(-1,Math.min(1,s[t][e]));a.setInt16(c,n<0?n*32768:n*32767,!0),c+=2}return i}function Ka(e){if(e.byteLength<44)return!1;let t=new Uint8Array(e);if(t[0]!==82||t[1]!==73||t[2]!==70||t[3]!==70||t[8]!==87||t[9]!==65||t[10]!==86||t[11]!==69)return!1;let n=new DataView(e),r=n.getUint32(24,!0),i=n.getUint16(22,!0),a=n.getUint16(34,!0),o=r*i*(a/8),s=n.getUint32(40,!0);return s>0&&s<=e.byteLength-44&&o>0}var qa=c(o(((e,t,n)=>{((n,r)=>{typeof e==`object`&&t!==void 0?t.exports=r():typeof define==`function`&&define.amd?define(r):(n=typeof globalThis<`u`?globalThis:n||self).Dexie=r()})(n,function(){var e=function(t,n){return(e=Object.setPrototypeOf||({__proto__:[]}instanceof Array?function(e,t){e.__proto__=t}:function(e,t){for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])}))(t,n)},t=function(){return(t=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++)for(var i in t=arguments[n])Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e}).apply(this,arguments)};function n(e,t,n){if(n||arguments.length===2)for(var r,i=0,a=t.length;i<a;i++)!r&&i in t||((r||=Array.prototype.slice.call(t,0,i))[i]=t[i]);return e.concat(r||Array.prototype.slice.call(t))}var r=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:global,i=Object.keys,a=Array.isArray;function o(e,t){return typeof t==`object`&&i(t).forEach(function(n){e[n]=t[n]}),e}typeof Promise>`u`||r.Promise||(r.Promise=Promise);var s=Object.getPrototypeOf,c={}.hasOwnProperty;function l(e,t){return c.call(e,t)}function u(e,t){typeof t==`function`&&(t=t(s(e))),(typeof Reflect>`u`?i:Reflect.ownKeys)(t).forEach(function(n){f(e,n,t[n])})}var d=Object.defineProperty;function f(e,t,n,r){d(e,t,o(n&&l(n,`get`)&&typeof n.get==`function`?{get:n.get,set:n.set,configurable:!0}:{value:n,configurable:!0,writable:!0},r))}function p(e){return{from:function(t){return e.prototype=Object.create(t.prototype),f(e.prototype,`constructor`,e),{extend:u.bind(null,e.prototype)}}}}var m=Object.getOwnPropertyDescriptor,h=[].slice;function g(e,t,n){return h.call(e,t,n)}function _(e,t){return t(e)}function v(e){if(!e)throw Error(`Assertion Failed`)}function y(e){r.setImmediate?setImmediate(e):setTimeout(e,0)}function b(e,t){if(typeof t==`string`&&l(e,t))return e[t];if(!t)return e;if(typeof t!=`string`){for(var n=[],r=0,i=t.length;r<i;++r){var a=b(e,t[r]);n.push(a)}return n}var o,s=t.indexOf(`.`);return s===-1||(o=e[t.substr(0,s)])==null?void 0:b(o,t.substr(s+1))}function x(e,t,n){if(e&&t!==void 0&&!(`isFrozen`in Object&&Object.isFrozen(e))){if(typeof t!=`string`&&`length`in t){v(typeof n!=`string`&&`length`in n);for(var r=0,i=t.length;r<i;++r)x(e,t[r],n[r])}else{var o=t.indexOf(`.`);if(o!==-1){var s=t.substr(0,o),o=t.substr(o+1);if(o===``)n===void 0?a(e)&&!isNaN(parseInt(s))?e.splice(s,1):delete e[s]:e[s]=n;else{var c=e[s];if(!c||!l(e,s)){if(n===void 0)return;c=e[s]={}}x(c,o,n)}}else n===void 0?a(e)&&!isNaN(parseInt(t))?e.splice(t,1):delete e[t]:e[t]=n}}}function S(e){var t,n={};for(t in e)l(e,t)&&(n[t]=e[t]);return n}var C=[].concat;function w(e){return C.apply([],e)}var T=`BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey`.split(`,`).concat(w([8,16,32,64].map(function(e){return[`Int`,`Uint`,`Float`].map(function(t){return t+e+`Array`})}))).filter(function(e){return r[e]}),E=new Set(T.map(function(e){return r[e]})),ee=null;function te(e){return ee=new WeakMap,e=function e(t){if(!t||typeof t!=`object`)return t;var n=ee.get(t);if(n)return n;if(a(t)){n=[],ee.set(t,n);for(var r=0,i=t.length;r<i;++r)n.push(e(t[r]))}else if(E.has(t.constructor))n=t;else{var o,c=s(t);for(o in n=c===Object.prototype?{}:Object.create(c),ee.set(t,n),t)l(t,o)&&(n[o]=e(t[o]))}return n}(e),ee=null,e}var D={}.toString;function ne(e){return D.call(e).slice(8,-1)}var O=typeof Symbol<`u`?Symbol.iterator:`@@iterator`,k=typeof O==`symbol`?function(e){var t;return e!=null&&(t=e[O])&&t.apply(e)}:function(){return null};function A(e,t){t=e.indexOf(t),0<=t&&e.splice(t,1)}var re={};function j(e){var t,n,r,i;if(arguments.length===1){if(a(e))return e.slice();if(this===re&&typeof e==`string`)return[e];if(i=k(e))for(n=[];!(r=i.next()).done;)n.push(r.value);else{if(e==null||typeof(t=e.length)!=`number`)return[e];for(n=Array(t);t--;)n[t]=e[t]}}else for(t=arguments.length,n=Array(t);t--;)n[t]=arguments[t];return n}var ie=typeof Symbol<`u`?function(e){return e[Symbol.toStringTag]===`AsyncFunction`}:function(){return!1},T=[`Unknown`,`Constraint`,`Data`,`TransactionInactive`,`ReadOnly`,`Version`,`NotFound`,`InvalidState`,`InvalidAccess`,`Abort`,`Timeout`,`QuotaExceeded`,`Syntax`,`DataClone`],M=[`Modify`,`Bulk`,`OpenFailed`,`VersionChange`,`Schema`,`Upgrade`,`InvalidTable`,`MissingAPI`,`NoSuchDatabase`,`InvalidArgument`,`SubTransaction`,`Unsupported`,`Internal`,`DatabaseClosed`,`PrematureCommit`,`ForeignAwait`].concat(T),ae={VersionChanged:`Database version changed by other database connection`,DatabaseClosed:`Database has been closed`,Abort:`Transaction aborted`,TransactionInactive:`Transaction has already completed or failed`,MissingAPI:`IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb`};function oe(e,t){this.name=e,this.message=t}function se(e,t){return e+`. Errors: `+Object.keys(t).map(function(e){return t[e].toString()}).filter(function(e,t,n){return n.indexOf(e)===t}).join(`
`)}function ce(e,t,n,r){this.failures=t,this.failedKeys=r,this.successCount=n,this.message=se(e,t)}function le(e,t){this.name=`BulkError`,this.failures=Object.keys(t).map(function(e){return t[e]}),this.failuresByPos=t,this.message=se(e,this.failures)}p(oe).from(Error).extend({toString:function(){return this.name+`: `+this.message}}),p(ce).from(oe),p(le).from(oe);var ue=M.reduce(function(e,t){return e[t]=t+`Error`,e},{}),de=oe,N=M.reduce(function(e,t){var n=t+`Error`;function r(e,r){this.name=n,e?typeof e==`string`?(this.message=`${e}${r?`
 `+r:``}`,this.inner=r||null):typeof e==`object`&&(this.message=`${e.name} ${e.message}`,this.inner=e):(this.message=ae[t]||n,this.inner=null)}return p(r).from(de),e[t]=r,e},{}),fe=(N.Syntax=SyntaxError,N.Type=TypeError,N.Range=RangeError,T.reduce(function(e,t){return e[t+`Error`]=N[t],e},{}));T=M.reduce(function(e,t){return[`Syntax`,`Type`,`Range`].indexOf(t)===-1&&(e[t+`Error`]=N[t]),e},{});function P(){}function pe(e){return e}function me(e,t){return e==null||e===pe?t:function(n){return t(e(n))}}function he(e,t){return function(){e.apply(this,arguments),t.apply(this,arguments)}}function ge(e,t){return e===P?t:function(){var n=e.apply(this,arguments),r=(n!==void 0&&(arguments[0]=n),this.onsuccess),i=this.onerror,a=(this.onsuccess=null,this.onerror=null,t.apply(this,arguments));return r&&(this.onsuccess=this.onsuccess?he(r,this.onsuccess):r),i&&(this.onerror=this.onerror?he(i,this.onerror):i),a===void 0?n:a}}function _e(e,t){return e===P?t:function(){e.apply(this,arguments);var n=this.onsuccess,r=this.onerror;this.onsuccess=this.onerror=null,t.apply(this,arguments),n&&(this.onsuccess=this.onsuccess?he(n,this.onsuccess):n),r&&(this.onerror=this.onerror?he(r,this.onerror):r)}}function ve(e,t){return e===P?t:function(){var n=e.apply(this,arguments),r=(o(arguments[0],n),this.onsuccess),i=this.onerror,a=(this.onsuccess=null,this.onerror=null,t.apply(this,arguments));return r&&(this.onsuccess=this.onsuccess?he(r,this.onsuccess):r),i&&(this.onerror=this.onerror?he(i,this.onerror):i),n===void 0?a===void 0?void 0:a:o(n,a)}}function ye(e,t){return e===P?t:function(){return!1!==t.apply(this,arguments)&&e.apply(this,arguments)}}function be(e,t){return e===P?t:function(){var n=e.apply(this,arguments);if(n&&typeof n.then==`function`){for(var r=this,i=arguments.length,a=Array(i);i--;)a[i]=arguments[i];return n.then(function(){return t.apply(r,a)})}return t.apply(this,arguments)}}T.ModifyError=ce,T.DexieError=oe,T.BulkError=le;var xe=typeof location<`u`&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function Se(e){xe=e}var Ce={},we=100,Te=typeof Promise>`u`?[]:(M=Promise.resolve(),typeof crypto<`u`&&crypto.subtle?[Te=crypto.subtle.digest(`SHA-512`,new Uint8Array([0])),s(Te),M]:[M,s(M),M]),M=Te[0],Ee=Te[1],Ee=Ee&&Ee.then,De=M&&M.constructor,Oe=!!Te[2],ke=function(e,t){Fe.push([e,t]),je&&=(queueMicrotask(We),!1)},Ae=!0,je=!0,Me=[],F=[],Ne=pe,Pe={id:`global`,global:!0,ref:0,unhandleds:[],onunhandled:P,pgp:!1,env:{},finalize:P},I=Pe,Fe=[],Ie=0,Le=[];function L(e){if(typeof this!=`object`)throw TypeError(`Promises must be constructed via new`);this._listeners=[],this._lib=!1;var t=this._PSD=I;if(typeof e!=`function`){if(e!==Ce)throw TypeError(`Not a function`);this._state=arguments[1],this._value=arguments[2],!1===this._state&&Be(this,this._value)}else this._state=null,this._value=null,++t.ref,function e(t,n){try{n(function(n){if(t._state===null){if(n===t)throw TypeError(`A promise cannot be resolved with itself.`);var r=t._lib&&Ge();n&&typeof n.then==`function`?e(t,function(e,t){n instanceof L?n._then(e,t):n.then(e,t)}):(t._state=!0,t._value=n,Ve(t)),r&&Ke()}},Be.bind(null,t))}catch(e){Be(t,e)}}(this,e)}var Re={get:function(){var e=I,t=B;function n(n,r){var i=this,a=!e.global&&(e!==I||t!==B),o=a&&!et(),s=new L(function(t,s){He(i,new ze(at(n,e,a,o),at(r,e,a,o),t,s,e))});return this._consoleTask&&(s._consoleTask=this._consoleTask),s}return n.prototype=Ce,n},set:function(e){f(this,`then`,e&&e.prototype===Ce?Re:{get:function(){return e},set:Re.set})}};function ze(e,t,n,r,i){this.onFulfilled=typeof e==`function`?e:null,this.onRejected=typeof t==`function`?t:null,this.resolve=n,this.reject=r,this.psd=i}function Be(e,t){var n,r;F.push(t),e._state===null&&(n=e._lib&&Ge(),t=Ne(t),e._state=!1,e._value=t,r=e,Me.some(function(e){return e._value===r._value})||Me.push(r),Ve(e),n)&&Ke()}function Ve(e){var t=e._listeners;e._listeners=[];for(var n=0,r=t.length;n<r;++n)He(e,t[n]);var i=e._PSD;--i.ref||i.finalize(),Ie===0&&(++Ie,ke(function(){--Ie==0&&qe()},[]))}function He(e,t){if(e._state===null)e._listeners.push(t);else{var n=e._state?t.onFulfilled:t.onRejected;if(n===null)return(e._state?t.resolve:t.reject)(e._value);++t.psd.ref,++Ie,ke(Ue,[n,e,t])}}function Ue(e,t,n){try{var r,i=t._value;!t._state&&F.length&&(F=[]),r=xe&&t._consoleTask?t._consoleTask.run(function(){return e(i)}):e(i),t._state||F.indexOf(i)!==-1||(e=>{for(var t=Me.length;t;)if(Me[--t]._value===e._value)return Me.splice(t,1)})(t),n.resolve(r)}catch(e){n.reject(e)}finally{--Ie==0&&qe(),--n.psd.ref||n.psd.finalize()}}function We(){it(Pe,function(){Ge()&&Ke()})}function Ge(){var e=Ae;return je=Ae=!1,e}function Ke(){var e,t,n;do for(;0<Fe.length;)for(e=Fe,Fe=[],n=e.length,t=0;t<n;++t){var r=e[t];r[0].apply(null,r[1])}while(0<Fe.length);je=Ae=!0}function qe(){for(var e=Me,t=(Me=[],e.forEach(function(e){e._PSD.onunhandled.call(null,e._value,e)}),Le.slice(0)),n=t.length;n;)t[--n]()}function Je(e){return new L(Ce,!1,e)}function R(e,t){var n=I;return function(){var r=Ge(),i=I;try{return nt(n,!0),e.apply(this,arguments)}catch(e){t&&t(e)}finally{nt(i,!1),r&&Ke()}}}u(L.prototype,{then:Re,_then:function(e,t){He(this,new ze(null,null,e,t,I))},catch:function(e){var t,n;return arguments.length===1?this.then(null,e):(t=e,n=arguments[1],typeof t==`function`?this.then(null,function(e){return(e instanceof t?n:Je)(e)}):this.then(null,function(e){return(e&&e.name===t?n:Je)(e)}))},finally:function(e){return this.then(function(t){return L.resolve(e()).then(function(){return t})},function(t){return L.resolve(e()).then(function(){return Je(t)})})},timeout:function(e,t){var n=this;return e<1/0?new L(function(r,i){var a=setTimeout(function(){return i(new N.Timeout(t))},e);n.then(r,i).finally(clearTimeout.bind(null,a))}):this}}),typeof Symbol<`u`&&Symbol.toStringTag&&f(L.prototype,Symbol.toStringTag,`Dexie.Promise`),Pe.env=rt(),u(L,{all:function(){var e=j.apply(null,arguments).map(H);return new L(function(t,n){e.length===0&&t([]);var r=e.length;e.forEach(function(i,a){return L.resolve(i).then(function(n){e[a]=n,--r||t(e)},n)})})},resolve:function(e){return e instanceof L?e:e&&typeof e.then==`function`?new L(function(t,n){e.then(t,n)}):new L(Ce,!0,e)},reject:Je,race:function(){var e=j.apply(null,arguments).map(H);return new L(function(t,n){e.map(function(e){return L.resolve(e).then(t,n)})})},PSD:{get:function(){return I},set:function(e){return I=e}},totalEchoes:{get:function(){return B}},newPSD:V,usePSD:it,scheduler:{get:function(){return ke},set:function(e){ke=e}},rejectionMapper:{get:function(){return Ne},set:function(e){Ne=e}},follow:function(e,t){return new L(function(n,r){return V(function(t,n){var r=I;r.unhandleds=[],r.onunhandled=n,r.finalize=he(function(){var e,r=this;e=function(){r.unhandleds.length===0?t():n(r.unhandleds[0])},Le.push(function t(){e(),Le.splice(Le.indexOf(t),1)}),++Ie,ke(function(){--Ie==0&&qe()},[])},r.finalize),e()},t,n,r)})}}),De&&(De.allSettled&&f(L,`allSettled`,function(){var e=j.apply(null,arguments).map(H);return new L(function(t){e.length===0&&t([]);var n=e.length,r=Array(n);e.forEach(function(e,i){return L.resolve(e).then(function(e){return r[i]={status:`fulfilled`,value:e}},function(e){return r[i]={status:`rejected`,reason:e}}).then(function(){return--n||t(r)})})})}),De.any&&typeof AggregateError<`u`&&f(L,`any`,function(){var e=j.apply(null,arguments).map(H);return new L(function(t,n){e.length===0&&n(AggregateError([]));var r=e.length,i=Array(r);e.forEach(function(e,a){return L.resolve(e).then(function(e){return t(e)},function(e){i[a]=e,--r||n(AggregateError(i))})})})}),De.withResolvers)&&(L.withResolvers=De.withResolvers);var z={awaits:0,echoes:0,id:0},Ye=0,Xe=[],Ze=0,B=0,Qe=0;function V(e,t,n,r){var i=I,a=Object.create(i),t=(a.parent=i,a.ref=0,a.global=!1,a.id=++Qe,Pe.env,a.env=Oe?{Promise:L,PromiseProp:{value:L,configurable:!0,writable:!0},all:L.all,race:L.race,allSettled:L.allSettled,any:L.any,resolve:L.resolve,reject:L.reject}:{},t&&o(a,t),++i.ref,a.finalize=function(){--this.parent.ref||this.parent.finalize()},it(a,e,n,r));return a.ref===0&&a.finalize(),t}function $e(){return z.id||=++Ye,++z.awaits,z.echoes+=we,z.id}function et(){return!!z.awaits&&(--z.awaits==0&&(z.id=0),z.echoes=z.awaits*we,!0)}function H(e){return z.echoes&&e&&e.constructor===De?($e(),e.then(function(e){return et(),e},function(e){return et(),W(e)})):e}function tt(){var e=Xe[Xe.length-1];Xe.pop(),nt(e,!1)}function nt(e,t){var n,i,a=I;(t?!z.echoes||Ze++&&e===I:!Ze||--Ze&&e===I)||queueMicrotask(t?function(e){++B,z.echoes&&--z.echoes!=0||(z.echoes=z.awaits=z.id=0),Xe.push(I),nt(e,!0)}.bind(null,e):tt),e!==I&&(I=e,a===Pe&&(Pe.env=rt()),Oe)&&(n=Pe.env.Promise,i=e.env,a.global||e.global)&&(Object.defineProperty(r,"Promise",i.PromiseProp),n.all=i.all,n.race=i.race,n.resolve=i.resolve,n.reject=i.reject,i.allSettled&&(n.allSettled=i.allSettled),i.any)&&(n.any=i.any)}function rt(){var e=r.Promise;return Oe?{Promise:e,PromiseProp:Object.getOwnPropertyDescriptor(r,`Promise`),all:e.all,race:e.race,allSettled:e.allSettled,any:e.any,resolve:e.resolve,reject:e.reject}:{}}function it(e,t,n,r,i){var a=I;try{return nt(e,!0),t(n,r,i)}finally{nt(a,!1)}}function at(e,t,n,r){return typeof e==`function`?function(){var i=I;n&&$e(),nt(t,!0);try{return e.apply(this,arguments)}finally{nt(i,!1),r&&queueMicrotask(et)}}:e}function U(e){Promise===De&&z.echoes===0?Ze===0?e():enqueueNativeMicroTask(e):setTimeout(e,0)}(``+Ee).indexOf(`[native code]`)===-1&&($e=et=P);var W=L.reject,ot=`￿`,st=`Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.`,ct=`String expected.`,lt=`__dbnames`,ut=`readonly`,dt=`readwrite`;function ft(e,t){return e?t?function(){return e.apply(this,arguments)&&t.apply(this,arguments)}:e:t}var pt={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function mt(e){return typeof e!=`string`||/\./.test(e)?function(e){return e}:function(t){return t[e]===void 0&&e in t&&delete(t=te(t))[e],t}}function ht(){throw N.Type(`Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.`)}function G(e,t){try{var n=gt(e),r=gt(t);if(n!==r)return n===`Array`?1:r===`Array`?-1:n===`binary`?1:r===`binary`?-1:n===`string`?1:r===`string`?-1:n===`Date`?1:r===`Date`?-1:NaN;switch(n){case`number`:case`Date`:case`string`:return t<e?1:e<t?-1:0;case`binary`:for(var i=_t(e),a=_t(t),o=i.length,s=a.length,c=o<s?o:s,l=0;l<c;++l)if(i[l]!==a[l])return i[l]<a[l]?-1:1;return o===s?0:o<s?-1:1;case`Array`:for(var u=e,d=t,f=u.length,p=d.length,m=f<p?f:p,h=0;h<m;++h){var g=G(u[h],d[h]);if(g!==0)return g}return f===p?0:f<p?-1:1}}catch{}return NaN}function gt(e){var t=typeof e;return t==`object`&&(ArrayBuffer.isView(e)||(t=ne(e))===`ArrayBuffer`)?`binary`:t}function _t(e){return e instanceof Uint8Array?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e)}function vt(e,t,n){var r=e.schema.yProps;return r?(t&&0<n.numFailures&&(t=t.filter(function(e,t){return!n.failures[t]})),Promise.all(r.map(function(n){return n=n.updatesTable,t?e.db.table(n).where(`k`).anyOf(t).delete():e.db.table(n).clear()})).then(function(){return n})):n}bt.prototype.execute=function(e){var t=this[`@@propmod`];if(t.add!==void 0){var r=t.add;if(a(r))return n(n([],a(e)?e:[],!0),r,!0).sort();if(typeof r==`number`)return(Number(e)||0)+r;if(typeof r==`bigint`)try{return BigInt(e)+r}catch{return BigInt(0)+r}throw TypeError(`Invalid term ${r}`)}if(t.remove!==void 0){var i=t.remove;if(a(i))return a(e)?e.filter(function(e){return!i.includes(e)}).sort():[];if(typeof i==`number`)return Number(e)-i;if(typeof i==`bigint`)try{return BigInt(e)-i}catch{return BigInt(0)-i}throw TypeError(`Invalid subtrahend ${i}`)}return r=(r=t.replacePrefix)?.[0],r&&typeof e==`string`&&e.startsWith(r)?t.replacePrefix[1]+e.substring(r.length):e};var yt=bt;function bt(e){this[`@@propmod`]=e}function xt(e,t){for(var n=i(t),r=n.length,a=!1,o=0;o<r;++o){var s=n[o],c=t[s],l=b(e,s);c instanceof yt?(x(e,s,c.execute(l)),a=!0):l!==c&&(x(e,s,c),a=!0)}return a}K.prototype._trans=function(e,t,n){var r=this._tx||I.trans,i=this.name,a=xe&&typeof console<`u`&&console.createTask&&console.createTask(`Dexie: ${e===`readonly`?`read`:`write`} ${this.name}`);function o(e,n,r){if(r.schema[i])return t(r.idbtrans,r);throw new N.NotFound(`Table `+i+` not part of transaction`)}var s=Ge();try{var c=r&&r.db._novip===this.db._novip?r===I.trans?r._promise(e,o,n):V(function(){return r._promise(e,o,n)},{trans:r,transless:I.transless||I}):function e(t,n,r,i){if(t.idbdb&&(t._state.openComplete||I.letThrough||t._vip)){var a=t._createTransaction(n,r,t._dbSchema);try{a.create(),t._state.PR1398_maxLoop=3}catch(a){return a.name===ue.InvalidState&&t.isOpen()&&0<--t._state.PR1398_maxLoop?(console.warn(`Dexie: Need to reopen db`),t.close({disableAutoOpen:!1}),t.open().then(function(){return e(t,n,r,i)})):W(a)}return a._promise(n,function(e,t){return V(function(){return I.trans=a,i(e,t,a)})}).then(function(e){if(n===`readwrite`)try{a.idbtrans.commit()}catch{}return n===`readonly`?e:a._completion.then(function(){return e})})}if(t._state.openComplete)return W(new N.DatabaseClosed(t._state.dbOpenError));if(!t._state.isBeingOpened){if(!t._state.autoOpen)return W(new N.DatabaseClosed);t.open().catch(P)}return t._state.dbReadyPromise.then(function(){return e(t,n,r,i)})}(this.db,e,[this.name],o);return a&&(c._consoleTask=a,c=c.catch(function(e){return console.trace(e),W(e)})),c}finally{s&&Ke()}},K.prototype.get=function(e,t){var n=this;return e&&e.constructor===Object?this.where(e).first(t):e==null?W(new N.Type(`Invalid argument to Table.get()`)):this._trans(`readonly`,function(t){return n.core.get({trans:t,key:e}).then(function(e){return n.hook.reading.fire(e)})}).then(t)},K.prototype.where=function(e){if(typeof e==`string`)return new this.db.WhereClause(this,e);if(a(e))return new this.db.WhereClause(this,`[${e.join(`+`)}]`);var t=i(e);if(t.length===1)return this.where(t[0]).equals(e[t[0]]);var n=this.schema.indexes.concat(this.schema.primKey).filter(function(e){if(e.compound&&t.every(function(t){return 0<=e.keyPath.indexOf(t)})){for(var n=0;n<t.length;++n)if(t.indexOf(e.keyPath[n])===-1)return!1;return!0}return!1}).sort(function(e,t){return e.keyPath.length-t.keyPath.length})[0];if(n&&this.db._maxKey!==ot)return s=n.keyPath.slice(0,t.length),this.where(s).equals(s.map(function(t){return e[t]}));!n&&xe&&console.warn(`The query ${JSON.stringify(e)} on ${this.name} would benefit from a compound index [${t.join(`+`)}]`);var r=this.schema.idxByName;function o(e,t){return G(e,t)===0}var s=t.reduce(function(t,n){var i=t[0],t=t[1],s=r[n],c=e[n];return[i||s,i||!s?ft(t,s&&s.multi?function(e){return e=b(e,n),a(e)&&e.some(function(e){return o(c,e)})}:function(e){return o(c,b(e,n))}):t]},[null,null]),c=s[0],s=s[1];return c?this.where(c.name).equals(e[c.keyPath]).filter(s):n?this.filter(s):this.where(t).equals(``)},K.prototype.filter=function(e){return this.toCollection().and(e)},K.prototype.count=function(e){return this.toCollection().count(e)},K.prototype.offset=function(e){return this.toCollection().offset(e)},K.prototype.limit=function(e){return this.toCollection().limit(e)},K.prototype.each=function(e){return this.toCollection().each(e)},K.prototype.toArray=function(e){return this.toCollection().toArray(e)},K.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},K.prototype.orderBy=function(e){return new this.db.Collection(new this.db.WhereClause(this,a(e)?`[${e.join(`+`)}]`:e))},K.prototype.reverse=function(){return this.toCollection().reverse()},K.prototype.mapToClass=function(t){for(var n=this.db,r=this.name,i=((this.schema.mappedClass=t).prototype instanceof ht&&(t=(t=>{var i=s,a=t;if(typeof a!=`function`&&a!==null)throw TypeError(`Class extends value `+String(a)+` is not a constructor or null`);function o(){this.constructor=i}function s(){return t!==null&&t.apply(this,arguments)||this}return e(i,a),i.prototype=a===null?Object.create(a):(o.prototype=a.prototype,new o),Object.defineProperty(s.prototype,"db",{get:function(){return n},enumerable:!1,configurable:!0}),s.prototype.table=function(){return r},s})(t)),new Set),a=t.prototype;a;a=s(a))Object.getOwnPropertyNames(a).forEach(function(e){return i.add(e)});function o(e){if(!e)return e;var n,r=Object.create(t.prototype);for(n in e)if(!i.has(n))try{r[n]=e[n]}catch{}return r}return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=o,this.hook(`reading`,o),t},K.prototype.defineClass=function(){return this.mapToClass(function(e){o(this,e)})},K.prototype.add=function(e,t){var n=this,r=this.schema.primKey,i=r.auto,a=r.keyPath,o=e;return a&&i&&(o=mt(a)(e)),this._trans(`readwrite`,function(e){return n.core.mutate({trans:e,type:`add`,keys:t==null?null:[t],values:[o]})}).then(function(e){return e.numFailures?L.reject(e.failures[0]):e.lastResult}).then(function(t){if(a)try{x(e,a,t)}catch{}return t})},K.prototype.upsert=function(e,t){var n=this,r=this.schema.primKey.keyPath;return this._trans(`readwrite`,function(i){return n.core.get({trans:i,key:e}).then(function(a){var o=a??{};return xt(o,t),r&&x(o,r,e),n.core.mutate({trans:i,type:`put`,values:[o],keys:[e],upsert:!0,updates:{keys:[e],changeSpecs:[t]}}).then(function(e){return e.numFailures?L.reject(e.failures[0]):!!a})})})},K.prototype.update=function(e,t){return typeof e!=`object`||a(e)?this.where(`:id`).equals(e).modify(t):(e=b(e,this.schema.primKey.keyPath))===void 0?W(new N.InvalidArgument(`Given object does not contain its primary key`)):this.where(`:id`).equals(e).modify(t)},K.prototype.put=function(e,t){var n=this,r=this.schema.primKey,i=r.auto,a=r.keyPath,o=e;return a&&i&&(o=mt(a)(e)),this._trans(`readwrite`,function(e){return n.core.mutate({trans:e,type:`put`,values:[o],keys:t==null?null:[t]})}).then(function(e){return e.numFailures?L.reject(e.failures[0]):e.lastResult}).then(function(t){if(a)try{x(e,a,t)}catch{}return t})},K.prototype.delete=function(e){var t=this;return this._trans(`readwrite`,function(n){return t.core.mutate({trans:n,type:`delete`,keys:[e]}).then(function(n){return vt(t,[e],n)}).then(function(e){return e.numFailures?L.reject(e.failures[0]):void 0})})},K.prototype.clear=function(){var e=this;return this._trans(`readwrite`,function(t){return e.core.mutate({trans:t,type:`deleteRange`,range:pt}).then(function(t){return vt(e,null,t)})}).then(function(e){return e.numFailures?L.reject(e.failures[0]):void 0})},K.prototype.bulkGet=function(e){var t=this;return this._trans(`readonly`,function(n){return t.core.getMany({keys:e,trans:n}).then(function(e){return e.map(function(e){return t.hook.reading.fire(e)})})})},K.prototype.bulkAdd=function(e,t,n){var r=this,i=Array.isArray(t)?t:void 0,a=(n||=i?void 0:t)?n.allKeys:void 0;return this._trans(`readwrite`,function(t){var n=r.schema.primKey,o=n.auto,n=n.keyPath;if(n&&i)throw new N.InvalidArgument(`bulkAdd(): keys argument invalid on tables with inbound keys`);if(i&&i.length!==e.length)throw new N.InvalidArgument(`Arguments objects and keys must have the same length`);var s=e.length,o=n&&o?e.map(mt(n)):e;return r.core.mutate({trans:t,type:`add`,keys:i,values:o,wantResults:a}).then(function(e){var t=e.numFailures,n=e.failures;if(t===0)return a?e.results:e.lastResult;throw new le(`${r.name}.bulkAdd(): ${t} of ${s} operations failed`,n)})})},K.prototype.bulkPut=function(e,t,n){var r=this,i=Array.isArray(t)?t:void 0,a=(n||=i?void 0:t)?n.allKeys:void 0;return this._trans(`readwrite`,function(t){var n=r.schema.primKey,o=n.auto,n=n.keyPath;if(n&&i)throw new N.InvalidArgument(`bulkPut(): keys argument invalid on tables with inbound keys`);if(i&&i.length!==e.length)throw new N.InvalidArgument(`Arguments objects and keys must have the same length`);var s=e.length,o=n&&o?e.map(mt(n)):e;return r.core.mutate({trans:t,type:`put`,keys:i,values:o,wantResults:a}).then(function(e){var t=e.numFailures,n=e.failures;if(t===0)return a?e.results:e.lastResult;throw new le(`${r.name}.bulkPut(): ${t} of ${s} operations failed`,n)})})},K.prototype.bulkUpdate=function(e){var t=this,n=this.core,r=e.map(function(e){return e.key}),i=e.map(function(e){return e.changes}),a=[];return this._trans(`readwrite`,function(o){return n.getMany({trans:o,keys:r,cache:`clone`}).then(function(s){var c=[],l=[],u=(e.forEach(function(e,n){var r=e.key,i=e.changes,o=s[n];if(o){for(var u=0,d=Object.keys(i);u<d.length;u++){var f=d[u],p=i[f];if(f===t.schema.primKey.keyPath){if(G(p,r)!==0)throw new N.Constraint(`Cannot update primary key in bulkUpdate()`)}else x(o,f,p)}a.push(n),c.push(r),l.push(o)}}),c.length);return n.mutate({trans:o,type:`put`,keys:c,values:l,updates:{keys:r,changeSpecs:i}}).then(function(e){var n=e.numFailures,r=e.failures;if(n===0)return u;for(var i=0,o=Object.keys(r);i<o.length;i++){var s,c=o[i],l=a[Number(c)];l!=null&&(s=r[c],delete r[c],r[l]=s)}throw new le(`${t.name}.bulkUpdate(): ${n} of ${u} operations failed`,r)})})})},K.prototype.bulkDelete=function(e){var t=this,n=e.length;return this._trans(`readwrite`,function(n){return t.core.mutate({trans:n,type:`delete`,keys:e}).then(function(n){return vt(t,e,n)})}).then(function(e){var r=e.numFailures,i=e.failures;if(r===0)return e.lastResult;throw new le(`${t.name}.bulkDelete(): ${r} of ${n} operations failed`,i)})};var St=K;function K(){}function Ct(e){function t(t,r){if(r){for(var i=arguments.length,a=Array(i-1);--i;)a[i-1]=arguments[i];return n[t].subscribe.apply(null,a),e}if(typeof t==`string`)return n[t]}var n={};t.addEventType=s;for(var r=1,o=arguments.length;r<o;++r)s(arguments[r]);return t;function s(e,r,o){var c,l;if(typeof e!=`object`)return r||=ye,l={subscribers:[],fire:o||=P,subscribe:function(e){l.subscribers.indexOf(e)===-1&&(l.subscribers.push(e),l.fire=r(l.fire,e))},unsubscribe:function(e){l.subscribers=l.subscribers.filter(function(t){return t!==e}),l.fire=l.subscribers.reduce(r,o)}},n[e]=t[e]=l;i(c=e).forEach(function(e){var t=c[e];if(a(t))s(e,c[e][0],c[e][1]);else{if(t!==`asap`)throw new N.InvalidArgument(`Invalid event config`);var n=s(e,pe,function(){for(var e=arguments.length,t=Array(e);e--;)t[e]=arguments[e];n.subscribers.forEach(function(e){y(function(){e.apply(null,t)})})})}})}}function wt(e,t){return p(t).from({prototype:e}),t}function Tt(e,t){return!(e.filter||e.algorithm||e.or)&&(t?e.justLimit:!e.replayFilter)}function Et(e,t){e.filter=ft(e.filter,t)}function Dt(e,t,n){var r=e.replayFilter;e.replayFilter=r?function(){return ft(r(),t())}:t,e.justLimit=n&&!r}function Ot(e,t){if(e.isPrimKey)return t.primaryKey;var n=t.getIndexByKeyPath(e.index);if(n)return n;throw new N.Schema(`KeyPath `+e.index+` on object store `+t.name+` is not indexed`)}function kt(e,t,n){var r=Ot(e,t.schema);return t.openCursor({trans:n,values:!e.keysOnly,reverse:e.dir===`prev`,unique:!!e.unique,query:{index:r,range:e.range}})}function At(e,t,n,r){var i,a,o=e.replayFilter?ft(e.filter,e.replayFilter()):e.filter;return e.or?(i={},a=function(e,n,r){var a,s;o&&!o(n,r,function(e){return n.stop(e)},function(e){return n.fail(e)})||((s=``+(a=n.primaryKey))==`[object ArrayBuffer]`&&(s=``+new Uint8Array(a)),l(i,s))||(i[s]=!0,t(e,n,r))},Promise.all([e.or._iterate(a,n),jt(kt(e,r,n),e.algorithm,a,!e.keysOnly&&e.valueMapper)])):jt(kt(e,r,n),ft(e.algorithm,o),t,!e.keysOnly&&e.valueMapper)}function jt(e,t,n,r){var i=R(r?function(e,t,i){return n(r(e),t,i)}:n);return e.then(function(e){if(e)return e.start(function(){var n=function(){return e.continue()};t&&!t(e,function(e){return n=e},function(t){e.stop(t),n=P},function(t){e.fail(t),n=P})||i(e.value,e,function(e){return n=e}),n()})})}q.prototype._read=function(e,t){var n=this._ctx;return n.error?n.table._trans(null,W.bind(null,n.error)):n.table._trans(`readonly`,e).then(t)},q.prototype._write=function(e){var t=this._ctx;return t.error?t.table._trans(null,W.bind(null,t.error)):t.table._trans(`readwrite`,e,`locked`)},q.prototype._addAlgorithm=function(e){var t=this._ctx;t.algorithm=ft(t.algorithm,e)},q.prototype._iterate=function(e,t){return At(this._ctx,e,t,this._ctx.table.core)},q.prototype.clone=function(e){var t=Object.create(this.constructor.prototype),n=Object.create(this._ctx);return e&&o(n,e),t._ctx=n,t},q.prototype.raw=function(){return this._ctx.valueMapper=null,this},q.prototype.each=function(e){var t=this._ctx;return this._read(function(n){return At(t,e,n,t.table.core)})},q.prototype.count=function(e){var t=this;return this._read(function(e){var n,r=t._ctx,i=r.table.core;return Tt(r,!0)?i.count({trans:e,query:{index:Ot(r,i.schema),range:r.range}}).then(function(e){return Math.min(e,r.limit)}):(n=0,At(r,function(){return++n,!1},e,i).then(function(){return n}))}).then(e)},q.prototype.sortBy=function(e,t){var n=e.split(`.`).reverse(),r=n[0],i=n.length-1;function a(e,t){return t?a(e[n[t]],t-1):e[r]}var o=this._ctx.dir===`next`?1:-1;function s(e,t){return G(a(e,i),a(t,i))*o}return this.toArray(function(e){return e.slice().sort(s)}).then(t)},q.prototype.toArray=function(e){var t=this;return this._read(function(e){var n,r,i,a=t._ctx;return Tt(a,!0)&&0<a.limit?(n=a.valueMapper,r=Ot(a,a.table.core.schema),a.table.core.query({trans:e,limit:a.limit,values:!0,direction:a.dir===`prev`?`prev`:void 0,query:{index:r,range:a.range}}).then(function(e){return e=e.result,n?e.map(n):e})):(i=[],At(a,function(e){return i.push(e)},e,a.table.core).then(function(){return i}))},e)},q.prototype.offset=function(e){var t=this._ctx;return e<=0||(t.offset+=e,Tt(t)?Dt(t,function(){var t=e;return function(e,n){return t===0||(t===1?--t:n(function(){e.advance(t),t=0}),!1)}}):Dt(t,function(){var t=e;return function(){return--t<0}})),this},q.prototype.limit=function(e){return this._ctx.limit=Math.min(this._ctx.limit,e),Dt(this._ctx,function(){var t=e;return function(e,n,r){return--t<=0&&n(r),0<=t}},!0),this},q.prototype.until=function(e,t){return Et(this._ctx,function(n,r,i){return!e(n.value)||(r(i),t)}),this},q.prototype.first=function(e){return this.limit(1).toArray(function(e){return e[0]}).then(e)},q.prototype.last=function(e){return this.reverse().first(e)},q.prototype.filter=function(e){var t;return Et(this._ctx,function(t){return e(t.value)}),(t=this._ctx).isMatch=ft(t.isMatch,e),this},q.prototype.and=function(e){return this.filter(e)},q.prototype.or=function(e){return new this.db.WhereClause(this._ctx.table,e,this)},q.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir===`prev`?`next`:`prev`,this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},q.prototype.desc=function(){return this.reverse()},q.prototype.eachKey=function(e){var t=this._ctx;return t.keysOnly=!t.isMatch,this.each(function(t,n){e(n.key,n)})},q.prototype.eachUniqueKey=function(e){return this._ctx.unique=`unique`,this.eachKey(e)},q.prototype.eachPrimaryKey=function(e){var t=this._ctx;return t.keysOnly=!t.isMatch,this.each(function(t,n){e(n.primaryKey,n)})},q.prototype.keys=function(e){var t=this._ctx,n=(t.keysOnly=!t.isMatch,[]);return this.each(function(e,t){n.push(t.key)}).then(function(){return n}).then(e)},q.prototype.primaryKeys=function(e){var t=this._ctx;if(Tt(t,!0)&&0<t.limit)return this._read(function(e){var n=Ot(t,t.table.core.schema);return t.table.core.query({trans:e,values:!1,limit:t.limit,direction:t.dir===`prev`?`prev`:void 0,query:{index:n,range:t.range}})}).then(function(e){return e.result}).then(e);t.keysOnly=!t.isMatch;var n=[];return this.each(function(e,t){n.push(t.primaryKey)}).then(function(){return n}).then(e)},q.prototype.uniqueKeys=function(e){return this._ctx.unique=`unique`,this.keys(e)},q.prototype.firstKey=function(e){return this.limit(1).keys(function(e){return e[0]}).then(e)},q.prototype.lastKey=function(e){return this.reverse().firstKey(e)},q.prototype.distinct=function(){var e,t=this._ctx,t=t.index&&t.table.schema.idxByName[t.index];return t&&t.multi&&(e={},Et(this._ctx,function(t){var t=t.primaryKey.toString(),n=l(e,t);return e[t]=!0,!n})),this},q.prototype.modify=function(e){var t=this,n=this._ctx;return this._write(function(r){function a(e,t){var n=t.failures;p+=e-t.numFailures;for(var r=0,a=i(n);r<a.length;r++){var o=a[r];f.push(n[o])}}var o=typeof e==`function`?e:function(t){return xt(t,e)},s=n.table.core,c=s.schema.primaryKey,l=c.outbound,u=c.extractKey,d=200,c=t.db._options.modifyChunkSize,f=(c&&(d=typeof c==`object`?c[s.name]||c[`*`]||200:c),[]),p=0,m=[],h=e===Nt;return t.clone().primaryKeys().then(function(t){function i(f){var p=Math.min(d,t.length-f),m=t.slice(f,f+p);return(h?Promise.resolve([]):s.getMany({trans:r,keys:m,cache:`immutable`})).then(function(g){var _=[],v=[],y=l?[]:null,b=h?m:[];if(!h)for(var x=0;x<p;++x){var S=g[x],C={value:te(S),primKey:t[f+x]};!1!==o.call(C,C.value,C)&&(C.value==null?b.push(t[f+x]):l||G(u(S),u(C.value))===0?(v.push(C.value),l&&y.push(t[f+x])):(b.push(t[f+x]),_.push(C.value)))}return Promise.resolve(0<_.length&&s.mutate({trans:r,type:`add`,values:_}).then(function(e){for(var t in e.failures)b.splice(parseInt(t),1);a(_.length,e)})).then(function(){return(0<v.length||c&&typeof e==`object`)&&s.mutate({trans:r,type:`put`,keys:y,values:v,criteria:c,changeSpec:typeof e!=`function`&&e,isAdditionalChunk:0<f}).then(function(e){return a(v.length,e)})}).then(function(){return(0<b.length||c&&h)&&s.mutate({trans:r,type:`delete`,keys:b,criteria:c,isAdditionalChunk:0<f}).then(function(e){return vt(n.table,b,e)}).then(function(e){return a(b.length,e)})}).then(function(){return t.length>f+p&&i(f+d)})})}var c=Tt(n)&&n.limit===1/0&&(typeof e!=`function`||h)&&{index:n.index,range:n.range};return i(0).then(function(){if(0<f.length)throw new ce(`Error modifying one or more objects`,f,p,m);return t.length})})})},q.prototype.delete=function(){var e=this._ctx,t=e.range;return!Tt(e)||e.table.schema.yProps||!e.isPrimKey&&t.type!==3?this.modify(Nt):this._write(function(n){var r=e.table.core.schema.primaryKey,i=t;return e.table.core.count({trans:n,query:{index:r,range:i}}).then(function(t){return e.table.core.mutate({trans:n,type:`deleteRange`,range:i}).then(function(e){var n=e.failures,e=e.numFailures;if(e)throw new ce(`Could not delete some values`,Object.keys(n).map(function(e){return n[e]}),t-e);return t-e})})})};var Mt=q;function q(){}var Nt=function(e,t){return t.value=null};function Pt(e,t){return e<t?-1:e===t?0:1}function Ft(e,t){return t<e?-1:e===t?0:1}function It(e,t,n){return e=e instanceof Vt?new e.Collection(e):e,e._ctx.error=new(n||TypeError)(t),e}function Lt(e){return new e.Collection(e,function(){return Bt(``)}).limit(0)}function Rt(e,t,n,r){var i,a,o,s,c,l,u,d=n.length;if(!n.every(function(e){return typeof e==`string`}))return It(e,ct);function f(e){i=e===`next`?function(e){return e.toUpperCase()}:function(e){return e.toLowerCase()},a=e===`next`?function(e){return e.toLowerCase()}:function(e){return e.toUpperCase()},o=e===`next`?Pt:Ft;var t=n.map(function(e){return{lower:a(e),upper:i(e)}}).sort(function(e,t){return o(e.lower,t.lower)});s=t.map(function(e){return e.upper}),c=t.map(function(e){return e.lower}),u=(l=e)===`next`?``:r}f(`next`);var e=new e.Collection(e,function(){return zt(s[0],c[d-1]+r)}),p=(e._ondirectionchange=function(e){f(e)},0);return e._addAlgorithm(function(e,n,r){var i=e.key;if(typeof i==`string`){var f=a(i);if(t(f,c,p))return!0;for(var m=null,h=p;h<d;++h){var g=((e,t,n,r,i,a)=>{for(var o=Math.min(e.length,r.length),s=-1,c=0;c<o;++c){var l=t[c];if(l!==r[c])return i(e[c],n[c])<0?e.substr(0,c)+n[c]+n.substr(c+1):i(e[c],r[c])<0?e.substr(0,c)+r[c]+n.substr(c+1):0<=s?e.substr(0,s)+t[s]+n.substr(s+1):null;i(e[c],l)<0&&(s=c)}return o<r.length&&a===`next`?e+n.substr(e.length):o<e.length&&a===`prev`?e.substr(0,n.length):s<0?null:e.substr(0,s)+r[s]+n.substr(s+1)})(i,f,s[h],c[h],o,l);g===null&&m===null?p=h+1:(m===null||0<o(m,g))&&(m=g)}n(m===null?r:function(){e.continue(m+u)})}return!1}),e}function zt(e,t,n,r){return{type:2,lower:e,upper:t,lowerOpen:n,upperOpen:r}}function Bt(e){return{type:1,lower:e,upper:e}}Object.defineProperty(Ht.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),Ht.prototype.between=function(e,t,n,r){n=!1!==n,r=!0===r;try{return 0<this._cmp(e,t)||this._cmp(e,t)===0&&(n||r)&&(!n||!r)?Lt(this):new this.Collection(this,function(){return zt(e,t,!n,!r)})}catch{return It(this,st)}},Ht.prototype.equals=function(e){return e==null?It(this,st):new this.Collection(this,function(){return Bt(e)})},Ht.prototype.above=function(e){return e==null?It(this,st):new this.Collection(this,function(){return zt(e,void 0,!0)})},Ht.prototype.aboveOrEqual=function(e){return e==null?It(this,st):new this.Collection(this,function(){return zt(e,void 0,!1)})},Ht.prototype.below=function(e){return e==null?It(this,st):new this.Collection(this,function(){return zt(void 0,e,!1,!0)})},Ht.prototype.belowOrEqual=function(e){return e==null?It(this,st):new this.Collection(this,function(){return zt(void 0,e)})},Ht.prototype.startsWith=function(e){return typeof e==`string`?this.between(e,e+ot,!0,!0):It(this,ct)},Ht.prototype.startsWithIgnoreCase=function(e){return e===``?this.startsWith(e):Rt(this,function(e,t){return e.indexOf(t[0])===0},[e],ot)},Ht.prototype.equalsIgnoreCase=function(e){return Rt(this,function(e,t){return e===t[0]},[e],``)},Ht.prototype.anyOfIgnoreCase=function(){var e=j.apply(re,arguments);return e.length===0?Lt(this):Rt(this,function(e,t){return t.indexOf(e)!==-1},e,``)},Ht.prototype.startsWithAnyOfIgnoreCase=function(){var e=j.apply(re,arguments);return e.length===0?Lt(this):Rt(this,function(e,t){return t.some(function(t){return e.indexOf(t)===0})},e,ot)},Ht.prototype.anyOf=function(){var e,t,n=this,r=j.apply(re,arguments),i=this._cmp;try{r.sort(i)}catch{return It(this,st)}return r.length===0?Lt(this):((e=new this.Collection(this,function(){return zt(r[0],r[r.length-1])}))._ondirectionchange=function(e){i=e===`next`?n._ascending:n._descending,r.sort(i)},t=0,e._addAlgorithm(function(e,n,a){for(var o=e.key;0<i(o,r[t]);)if(++t===r.length)return n(a),!1;return i(o,r[t])===0||(n(function(){e.continue(r[t])}),!1)}),e)},Ht.prototype.notEqual=function(e){return this.inAnyRange([[-1/0,e],[e,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},Ht.prototype.noneOf=function(){var e=j.apply(re,arguments);if(e.length===0)return new this.Collection(this);try{e.sort(this._ascending)}catch{return It(this,st)}var t=e.reduce(function(e,t){return e?e.concat([[e[e.length-1][1],t]]):[[-1/0,t]]},null);return t.push([e[e.length-1],this.db._maxKey]),this.inAnyRange(t,{includeLowers:!1,includeUppers:!1})},Ht.prototype.inAnyRange=function(e,t){var n=this,r=this._cmp,i=this._ascending,a=this._descending,o=this._min,s=this._max;if(e.length===0)return Lt(this);if(!e.every(function(e){return e[0]!==void 0&&e[1]!==void 0&&i(e[0],e[1])<=0}))return It(this,`First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower`,N.InvalidArgument);var c=!t||!1!==t.includeLowers,l=t&&!0===t.includeUppers,u,d=i;function f(e,t){return d(e[0],t[0])}try{(u=e.reduce(function(e,t){for(var n=0,i=e.length;n<i;++n){var a=e[n];if(r(t[0],a[1])<0&&0<r(t[1],a[0])){a[0]=o(a[0],t[0]),a[1]=s(a[1],t[1]);break}}return n===i&&e.push(t),e},[])).sort(f)}catch{return It(this,st)}var p=0,m=l?function(e){return 0<i(e,u[p][1])}:function(e){return 0<=i(e,u[p][1])},h=c?function(e){return 0<a(e,u[p][0])}:function(e){return 0<=a(e,u[p][0])},g=m,t=new this.Collection(this,function(){return zt(u[0][0],u[u.length-1][1],!c,!l)});return t._ondirectionchange=function(e){d=e===`next`?(g=m,i):(g=h,a),u.sort(f)},t._addAlgorithm(function(e,t,r){for(var a,o=e.key;g(o);)if(++p===u.length)return t(r),!1;return!m(a=o)&&!h(a)||(n._cmp(o,u[p][1])===0||n._cmp(o,u[p][0])===0||t(function(){d===i?e.continue(u[p][0]):e.continue(u[p][1])}),!1)}),t},Ht.prototype.startsWithAnyOf=function(){var e=j.apply(re,arguments);return e.every(function(e){return typeof e==`string`})?e.length===0?Lt(this):this.inAnyRange(e.map(function(e){return[e,e+ot]})):It(this,`startsWithAnyOf() only works with strings`)};var Vt=Ht;function Ht(){}function Ut(e){return R(function(t){return Wt(t),e(t.target.error),!1})}function Wt(e){e.stopPropagation&&e.stopPropagation(),e.preventDefault&&e.preventDefault()}var Gt=`storagemutated`,Kt=`x-storagemutated-1`,qt=Ct(null,Gt),Jt=(Yt.prototype._lock=function(){return v(!I.global),++this._reculock,this._reculock!==1||I.global||(I.lockOwnerFor=this),this},Yt.prototype._unlock=function(){if(v(!I.global),--this._reculock==0)for(I.global||(I.lockOwnerFor=null);0<this._blockedFuncs.length&&!this._locked();){var e=this._blockedFuncs.shift();try{it(e[1],e[0])}catch{}}return this},Yt.prototype._locked=function(){return this._reculock&&I.lockOwnerFor!==this},Yt.prototype.create=function(e){var t=this;if(this.mode){var n=this.db.idbdb,r=this.db._state.dbOpenError;if(v(!this.idbtrans),!e&&!n)switch(r&&r.name){case`DatabaseClosedError`:throw new N.DatabaseClosed(r);case`MissingAPIError`:throw new N.MissingAPI(r.message,r);default:throw new N.OpenFailed(r)}if(!this.active)throw new N.TransactionInactive;v(this._completion._state===null),(e=this.idbtrans=e||(this.db.core||n).transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})).onerror=R(function(n){Wt(n),t._reject(e.error)}),e.onabort=R(function(n){Wt(n),t.active&&t._reject(new N.Abort(e.error)),t.active=!1,t.on(`abort`).fire(n)}),e.oncomplete=R(function(){t.active=!1,t._resolve(),`mutatedParts`in e&&qt.storagemutated.fire(e.mutatedParts)})}return this},Yt.prototype._promise=function(e,t,n){var r,i=this;return e===`readwrite`&&this.mode!==`readwrite`?W(new N.ReadOnly(`Transaction is readonly`)):this.active?this._locked()?new L(function(r,a){i._blockedFuncs.push([function(){i._promise(e,t,n).then(r,a)},I])}):n?V(function(){var e=new L(function(e,n){i._lock();var r=t(e,n,i);r&&r.then&&r.then(e,n)});return e.finally(function(){return i._unlock()}),e._lib=!0,e}):((r=new L(function(e,n){var r=t(e,n,i);r&&r.then&&r.then(e,n)}))._lib=!0,r):W(new N.TransactionInactive)},Yt.prototype._root=function(){return this.parent?this.parent._root():this},Yt.prototype.waitFor=function(e){var t,n=this._root(),r=L.resolve(e),i=(n._waitingFor?n._waitingFor=n._waitingFor.then(function(){return r}):(n._waitingFor=r,n._waitingQueue=[],t=n.idbtrans.objectStore(n.storeNames[0]),function e(){for(++n._spinCount;n._waitingQueue.length;)n._waitingQueue.shift()();n._waitingFor&&(t.get(-1/0).onsuccess=e)}()),n._waitingFor);return new L(function(e,t){r.then(function(t){return n._waitingQueue.push(R(e.bind(null,t)))},function(e){return n._waitingQueue.push(R(t.bind(null,e)))}).finally(function(){n._waitingFor===i&&(n._waitingFor=null)})})},Yt.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new N.Abort))},Yt.prototype.table=function(e){var t=this._memoizedTables||={};if(l(t,e))return t[e];var n=this.schema[e];if(n)return(n=new this.db.Table(e,n,this)).core=this.db.core.table(e),t[e]=n;throw new N.NotFound(`Table `+e+` not part of transaction`)},Yt);function Yt(){}function Xt(e,t,n,r,i,a,o,s){return{name:e,keyPath:t,unique:n,multi:r,auto:i,compound:a,src:(n&&!o?`&`:``)+(r?`*`:``)+(i?`++`:``)+Zt(t),type:s}}function Zt(e){return typeof e==`string`?e:e?`[`+[].join.call(e,`+`)+`]`:``}function Qt(e,t,n){return{name:e,primKey:t,indexes:n,mappedClass:null,idxByName:(r=function(e){return[e.name,e]},n.reduce(function(e,t,n){return t=r(t,n),t&&(e[t[0]]=t[1]),e},{}))};var r}var $t=function(e){try{return e.only([[]]),$t=function(){return[[]]},[[]]}catch{return $t=function(){return ot},ot}};function en(e){return e==null?function(){}:typeof e==`string`?(t=e).split(`.`).length===1?function(e){return e[t]}:function(e){return b(e,t)}:function(t){return b(t,e)};var t}function tn(e){return[].slice.call(e)}var nn=0;function rn(e){return e==null?`:id`:typeof e==`string`?e:`[${e.join(`+`)}]`}function an(e,t,n){function r(e){if(e.type===3)return null;if(e.type===4)throw Error(`Cannot convert never type to IDBKeyRange`);var n=e.lower,r=e.upper,i=e.lowerOpen,e=e.upperOpen;return n===void 0?r===void 0?null:t.upperBound(r,!!e):r===void 0?t.lowerBound(n,!!i):t.bound(n,r,!!i,!!e)}function i(e){var t,n,i=e.name;return{name:i,schema:e,mutate:function(e){var t=e.trans,n=e.type,a=e.keys,o=e.values,s=e.range;return new Promise(function(e,c){e=R(e);var l=t.objectStore(i),u=l.keyPath==null,d=n===`put`||n===`add`;if(!d&&n!==`delete`&&n!==`deleteRange`)throw Error(`Invalid operation type: `+n);var f,p=(a||o||{length:1}).length;if(a&&o&&a.length!==o.length)throw Error(`Given keys array must have same length as given values array.`);if(p===0)return e({numFailures:0,failures:{},results:[],lastResult:void 0});function m(e){++_,Wt(e)}var h=[],g=[],_=0;if(n===`deleteRange`){if(s.type===4)return e({numFailures:_,failures:g,results:[],lastResult:void 0});s.type===3?h.push(f=l.clear()):h.push(f=l.delete(r(s)))}else{var u=d?u?[o,a]:[o,null]:[a,null],v=u[0],y=u[1];if(d)for(var b=0;b<p;++b)h.push(f=y&&y[b]!==void 0?l[n](v[b],y[b]):l[n](v[b])),f.onerror=m;else for(b=0;b<p;++b)h.push(f=l[n](v[b])),f.onerror=m}function x(t){t=t.target.result,h.forEach(function(e,t){return e.error!=null&&(g[t]=e.error)}),e({numFailures:_,failures:g,results:n===`delete`?a:h.map(function(e){return e.result}),lastResult:t})}f.onerror=function(e){m(e),x(e)},f.onsuccess=x})},getMany:function(e){var t=e.trans,n=e.keys;return new Promise(function(e,r){e=R(e);for(var a,o=t.objectStore(i),s=n.length,c=Array(s),l=0,u=0,d=function(t){t=t.target,c[t._pos]=t.result,++u===l&&e(c)},f=Ut(r),p=0;p<s;++p)n[p]!=null&&((a=o.get(n[p]))._pos=p,a.onsuccess=d,a.onerror=f,++l);l===0&&e(c)})},get:function(e){var t=e.trans,n=e.key;return new Promise(function(e,r){e=R(e);var a=t.objectStore(i).get(n);a.onsuccess=function(t){return e(t.target.result)},a.onerror=Ut(r)})},query:(t=c,n=l,function(e){return new Promise(function(a,o){a=R(a);var s,c,l,u,d=e.trans,f=e.values,p=e.limit,m=e.query,h=(h=e.direction)??`next`,g=p===1/0?void 0:p,_=m.index,m=m.range,d=d.objectStore(i),d=_.isPrimaryKey?d:d.index(_.name),_=r(m);if(p===0)return a({result:[]});n?(m={query:_,count:g,direction:h},(s=f?d.getAll(m):d.getAllKeys(m)).onsuccess=function(e){return a({result:e.target.result})},s.onerror=Ut(o)):t&&h===`next`?((s=f?d.getAll(_,g):d.getAllKeys(_,g)).onsuccess=function(e){return a({result:e.target.result})},s.onerror=Ut(o)):(c=0,l=!f&&`openKeyCursor`in d?d.openKeyCursor(_,h):d.openCursor(_,h),u=[],l.onsuccess=function(){var e=l.result;return!e||(u.push(f?e.value:e.primaryKey),++c===p)?a({result:u}):void e.continue()},l.onerror=Ut(o))})}),openCursor:function(e){var t=e.trans,n=e.values,a=e.query,o=e.reverse,s=e.unique;return new Promise(function(e,c){e=R(e);var l=a.index,u=a.range,d=t.objectStore(i),d=l.isPrimaryKey?d:d.index(l.name),l=o?s?`prevunique`:`prev`:s?`nextunique`:`next`,f=!n&&`openKeyCursor`in d?d.openKeyCursor(r(u),l):d.openCursor(r(u),l);f.onerror=Ut(c),f.onsuccess=R(function(n){var r,i,a,o,s=f.result;s?(s.___id=++nn,s.done=!1,r=s.continue.bind(s),i=(i=s.continuePrimaryKey)&&i.bind(s),a=s.advance.bind(s),o=function(){throw Error(`Cursor not stopped`)},s.trans=t,s.stop=s.continue=s.continuePrimaryKey=s.advance=function(){throw Error(`Cursor not started`)},s.fail=R(c),s.next=function(){var e=this,t=1;return this.start(function(){return t--?e.continue():e.stop()}).then(function(){return e})},s.start=function(e){function t(){if(f.result)try{e()}catch(e){s.fail(e)}else s.done=!0,s.start=function(){throw Error(`Cursor behind last entry`)},s.stop()}var n=new Promise(function(e,t){e=R(e),f.onerror=Ut(t),s.fail=t,s.stop=function(t){s.stop=s.continue=s.continuePrimaryKey=s.advance=o,e(t)}});return f.onsuccess=R(function(e){f.onsuccess=t,t()}),s.continue=r,s.continuePrimaryKey=i,s.advance=a,t(),n},e(s)):e(null)},c)})},count:function(e){var t=e.query,n=e.trans,a=t.index,o=t.range;return new Promise(function(e,t){var s=n.objectStore(i),s=a.isPrimaryKey?s:s.index(a.name),c=r(o),c=c?s.count(c):s.count();c.onsuccess=R(function(t){return e(t.target.result)}),c.onerror=Ut(t)})}}}o=n,s=tn((n=e).objectStoreNames),u=0<s.length?o.objectStore(s[0]):{};var o,n={schema:{name:n.name,tables:s.map(function(e){return o.objectStore(e)}).map(function(e){var t=e.keyPath,n=e.autoIncrement,r=a(t),i={},r={name:e.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:t==null,compound:r,keyPath:t,autoIncrement:n,unique:!0,extractKey:en(t)},indexes:tn(e.indexNames).map(function(t){return e.index(t)}).map(function(e){var t=e.name,n=e.unique,r=e.multiEntry,e=e.keyPath,t={name:t,compound:a(e),keyPath:e,unique:n,multiEntry:r,extractKey:en(e)};return i[rn(e)]=t}),getIndexByKeyPath:function(e){return i[rn(e)]}};return i[`:id`]=r.primaryKey,t!=null&&(i[rn(t)]=r.primaryKey),r})},hasGetAll:0<s.length&&`getAll`in u&&!(typeof navigator<`u`&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:`getAllRecords`in u},s=n.schema,c=n.hasGetAll,l=n.hasIdb3Features,u=s.tables.map(i),d={};return u.forEach(function(e){return d[e.name]=e}),{stack:`dbcore`,transaction:e.transaction.bind(e),table:function(e){if(d[e])return d[e];throw Error(`Table '${e}' not found`)},MIN_KEY:-1/0,MAX_KEY:$t(t),schema:s}}function on(e,n,r,i){return r=r.IDBKeyRange,n=an(n,r,i),{dbcore:e.dbcore.reduce(function(e,n){return n=n.create,t(t({},e),n(e))},n)}}function sn(e,t){var n=t.db,n=on(e._middlewares,n,e._deps,t);e.core=n.dbcore,e.tables.forEach(function(t){var n=t.name;e.core.schema.tables.some(function(e){return e.name===n})&&(t.core=e.core.table(n),e[n]instanceof e.Table)&&(e[n].core=t.core)})}function cn(e,t,n,r){n.forEach(function(n){var i=r[n];t.forEach(function(t){var r=function e(t,n){return m(t,n)||(t=s(t))&&e(t,n)}(t,n);(!r||`value`in r&&r.value===void 0)&&(t===e.Transaction.prototype||t instanceof e.Transaction?f(t,n,{get:function(){return this.table(n)},set:function(e){d(this,n,{value:e,writable:!0,configurable:!0,enumerable:!0})}}):t[n]=new e.Table(n,i))})})}function ln(e,t){t.forEach(function(t){for(var n in t)t[n]instanceof e.Table&&delete t[n]})}function un(e,t){return e._cfg.version-t._cfg.version}function dn(e,t,n,r){var a=e._dbSchema,o=(n.objectStoreNames.contains(`$meta`)&&!a.$meta&&(a.$meta=Qt(`$meta`,yn(``)[0],[]),e._storeNames.push(`$meta`)),e._createTransaction(`readwrite`,e._storeNames,a)),s=(o.create(n),o._completion.catch(r),o._reject.bind(o)),c=I.transless||I;V(function(){if(I.trans=o,I.transless=c,t!==0)return sn(e,n),l=t,((r=o).storeNames.includes(`$meta`)?r.table(`$meta`).get(`version`).then(function(e){return e??l}):L.resolve(l)).then(function(t){var r=e,a=t,s=o,c=n,l=[],t=r._versions,u=r._dbSchema=_n(0,r.idbdb,c);return(t=t.filter(function(e){return e._cfg.version>=a})).length===0?L.resolve():(t.forEach(function(e){l.push(function(){var t,n,o,l=u,d=e._cfg.dbschema,f=(vn(r,l,c),vn(r,d,c),u=r._dbSchema=d,pn(l,d)),p=(f.add.forEach(function(e){mn(c,e[0],e[1].primKey,e[1].indexes)}),f.change.forEach(function(e){if(e.recreate)throw new N.Upgrade(`Not yet support for changing primary key`);var t=c.objectStore(e.name);e.add.forEach(function(e){return gn(t,e)}),e.change.forEach(function(e){t.deleteIndex(e.name),gn(t,e)}),e.del.forEach(function(e){return t.deleteIndex(e)})}),e._cfg.contentUpgrade);if(p&&e._cfg.version>a)return sn(r,c),s._memoizedTables={},t=S(d),f.del.forEach(function(e){t[e]=l[e]}),ln(r,[r.Transaction.prototype]),cn(r,[r.Transaction.prototype],i(t),t),s.schema=t,(n=ie(p))&&$e(),d=L.follow(function(){var e;(o=p(s))&&n&&(e=et.bind(null,null),o.then(e,e))}),o&&typeof o.then==`function`?L.resolve(o):d.then(function(){return o})}),l.push(function(t){var n=e._cfg.dbschema,i=t;[].slice.call(i.db.objectStoreNames).forEach(function(e){return n[e]==null&&i.db.deleteObjectStore(e)}),ln(r,[r.Transaction.prototype]),cn(r,[r.Transaction.prototype],r._storeNames,r._dbSchema),s.schema=r._dbSchema}),l.push(function(t){r.idbdb.objectStoreNames.contains(`$meta`)&&(Math.ceil(r.idbdb.version/10)===e._cfg.version?(r.idbdb.deleteObjectStore(`$meta`),delete r._dbSchema.$meta,r._storeNames=r._storeNames.filter(function(e){return e!==`$meta`})):t.objectStore(`$meta`).put(e._cfg.version,`version`))})}),function e(){return l.length?L.resolve(l.shift()(s.idbtrans)).then(e):L.resolve()}().then(function(){hn(u,c)}))}).catch(s);var r,l;i(a).forEach(function(e){mn(n,e,a[e].primKey,a[e].indexes)}),sn(e,n),L.follow(function(){return e.on.populate.fire(o)}).catch(s)})}function fn(e,t){hn(e._dbSchema,t),t.db.version%10!=0||t.objectStoreNames.contains(`$meta`)||t.db.createObjectStore(`$meta`).add(Math.ceil(t.db.version/10-1),`version`);var n=_n(0,e.idbdb,t);vn(e,e._dbSchema,t);for(var r=0,i=pn(n,e._dbSchema).change;r<i.length;r++){var a=(e=>{if(e.change.length||e.recreate)return console.warn(`Unable to patch indexes of table ${e.name} because it has changes on the type of index or primary key.`),{value:void 0};var n=t.objectStore(e.name);e.add.forEach(function(t){xe&&console.debug(`Dexie upgrade patch: Creating missing index ${e.name}.${t.src}`),gn(n,t)})})(i[r]);if(typeof a==`object`)return a.value}}function pn(e,t){var n,r={del:[],add:[],change:[]};for(n in e)t[n]||r.del.push(n);for(n in t){var i=e[n],a=t[n];if(i){var o={name:n,def:a,recreate:!1,del:[],add:[],change:[]};if(``+(i.primKey.keyPath||``)!=``+(a.primKey.keyPath||``)||i.primKey.auto!==a.primKey.auto)o.recreate=!0,r.change.push(o);else{var s=i.idxByName,c=a.idxByName,l=void 0;for(l in s)c[l]||o.del.push(l);for(l in c){var u=s[l],d=c[l];u?u.src!==d.src&&o.change.push(d):o.add.push(d)}(0<o.del.length||0<o.add.length||0<o.change.length)&&r.change.push(o)}}else r.add.push([n,a])}return r}function mn(e,t,n,r){var i=e.db.createObjectStore(t,n.keyPath?{keyPath:n.keyPath,autoIncrement:n.auto}:{autoIncrement:n.auto});r.forEach(function(e){return gn(i,e)})}function hn(e,t){i(e).forEach(function(n){t.db.objectStoreNames.contains(n)||(xe&&console.debug(`Dexie: Creating missing table`,n),mn(t,n,e[n].primKey,e[n].indexes))})}function gn(e,t){e.createIndex(t.name,t.keyPath,{unique:t.unique,multiEntry:t.multi})}function _n(e,t,n){var r={};return g(t.objectStoreNames,0).forEach(function(e){for(var t=n.objectStore(e),i=Xt(Zt(c=t.keyPath),c||``,!0,!1,!!t.autoIncrement,c&&typeof c!=`string`,!0),a=[],o=0;o<t.indexNames.length;++o){var s=t.index(t.indexNames[o]),c=s.keyPath,s=Xt(s.name,c,!!s.unique,!!s.multiEntry,!1,c&&typeof c!=`string`,!1);a.push(s)}r[e]=Qt(e,i,a)}),r}function vn(e,t,n){for(var i=n.db.objectStoreNames,a=0;a<i.length;++a){var o=i[a],s=n.objectStore(o);e._hasGetAll=`getAll`in s;for(var c=0;c<s.indexNames.length;++c){var l,u=s.indexNames[c],d=s.index(u).keyPath,d=typeof d==`string`?d:`[`+g(d).join(`+`)+`]`;t[o]&&(l=t[o].idxByName[d])&&(l.name=u,delete t[o].idxByName[d],t[o].idxByName[u]=l)}}typeof navigator<`u`&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&r.WorkerGlobalScope&&r instanceof r.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(e._hasGetAll=!1)}function yn(e){return e.split(`,`).map(function(e,t){var n=e.split(`:`),r=(r=n[1])?.trim(),n=(e=n[0].trim()).replace(/([&*]|\+\+)/g,``),i=/^\[/.test(n)?n.match(/^\[(.*)\]$/)[1].split(`+`):n;return Xt(n,i||null,/\&/.test(e),/\*/.test(e),/\+\+/.test(e),a(i),t===0,r)})}xn.prototype._createTableSchema=Qt,xn.prototype._parseIndexSyntax=yn,xn.prototype._parseStoresSpec=function(e,t){var n=this;i(e).forEach(function(r){if(e[r]!==null){var i=n._parseIndexSyntax(e[r]),a=i.shift();if(!a)throw new N.Schema(`Invalid schema for table `+r+`: `+e[r]);if(a.unique=!0,a.multi)throw new N.Schema(`Primary key cannot be multiEntry*`);i.forEach(function(e){if(e.auto)throw new N.Schema(`Only primary key can be marked as autoIncrement (++)`);if(!e.keyPath)throw new N.Schema(`Index must have a name and cannot be an empty string`)}),a=n._createTableSchema(r,a,i),t[r]=a}})},xn.prototype.stores=function(e){var t=this.db,e=(this._cfg.storesSource=this._cfg.storesSource?o(this._cfg.storesSource,e):e,t._versions),n={},r={};return e.forEach(function(e){o(n,e._cfg.storesSource),r=e._cfg.dbschema={},e._parseStoresSpec(n,r)}),t._dbSchema=r,ln(t,[t._allTables,t,t.Transaction.prototype]),cn(t,[t._allTables,t,t.Transaction.prototype,this._cfg.tables],i(r),r),t._storeNames=i(r),this},xn.prototype.upgrade=function(e){return this._cfg.contentUpgrade=be(this._cfg.contentUpgrade||P,e),this};var bn=xn;function xn(){}var Sn=(()=>{var e,t,n;return typeof FinalizationRegistry<`u`&&typeof WeakRef<`u`?(e=new Set,t=new FinalizationRegistry(function(t){e.delete(t)}),{toArray:function(){return Array.from(e).map(function(e){return e.deref()}).filter(function(e){return e!==void 0})},add:function(n){var r=new WeakRef(n._novip);e.add(r),t.register(n._novip,r,r),e.size>n._options.maxConnections&&(r=e.values().next().value,e.delete(r),t.unregister(r))},remove:function(n){if(n)for(var r=e.values(),i=r.next();!i.done;){var a=i.value;if(a.deref()===n._novip)return e.delete(a),void t.unregister(a);i=r.next()}}}):(n=[],{toArray:function(){return n},add:function(e){n.push(e._novip)},remove:function(e){e&&(e=n.indexOf(e._novip))!==-1&&n.splice(e,1)}})})();function Cn(e,t){var n=e._dbNamesDB;return n||(n=e._dbNamesDB=new sr(lt,{addons:[],indexedDB:e,IDBKeyRange:t})).version(1).stores({dbnames:`name`}),n.table(`dbnames`)}function wn(e){return e&&typeof e.databases==`function`}function Tn(e){return V(function(){return I.letThrough=!0,e()})}function En(e){return!(`from`in e)}var Dn=function(e,t){var n;if(!this)return n=new Dn,e&&`d`in e&&o(n,e),n;o(this,arguments.length?{d:1,from:e,to:1<arguments.length?t:e}:{d:0})};function On(e,t,n){var r=G(t,n);if(!isNaN(r)){if(0<r)throw RangeError();if(En(e))return o(e,{from:t,to:n,d:1});var r=e.l,i=e.r;if(G(n,e.from)<0)return r?On(r,t,n):e.l={from:t,to:n,d:1,l:null,r:null},Mn(e);if(0<G(t,e.to))return i?On(i,t,n):e.r={from:t,to:n,d:1,l:null,r:null},Mn(e);G(t,e.from)<0&&(e.from=t,e.l=null,e.d=i?i.d+1:1),0<G(n,e.to)&&(e.to=n,e.r=null,e.d=e.l?e.l.d+1:1),t=!e.r,r&&!e.l&&kn(e,r),i&&t&&kn(e,i)}}function kn(e,t){En(t)||function e(t,n){var r=n.from,i=n.l,a=n.r;On(t,r,n.to),i&&e(t,i),a&&e(t,a)}(e,t)}function An(e,t){var n=jn(t),r=n.next();if(!r.done)for(var i=r.value,a=jn(e),o=a.next(i.from),s=o.value;!r.done&&!o.done;){if(G(s.from,i.to)<=0&&0<=G(s.to,i.from))return!0;G(i.from,s.from)<0?i=(r=n.next(s.from)).value:s=(o=a.next(i.from)).value}return!1}function jn(e){var t=En(e)?null:{s:0,n:e};return{next:function(e){for(var n=0<arguments.length;t;)switch(t.s){case 0:if(t.s=1,n)for(;t.n.l&&G(e,t.n.from)<0;)t={up:t,n:t.n.l,s:1};else for(;t.n.l;)t={up:t,n:t.n.l,s:1};case 1:if(t.s=2,!n||G(e,t.n.to)<=0)return{value:t.n,done:!1};case 2:if(t.n.r){t.s=3,t={up:t,n:t.n.r,s:0};continue}case 3:t=t.up}return{done:!0}}}}function Mn(e){var n,r,i,a=((a=e.r)?.d||0)-((a=e.l)?.d||0),a=1<a?`r`:a<-1?`l`:``;a&&(n=a==`r`?`l`:`r`,r=t({},e),i=e[a],e.from=i.from,e.to=i.to,e[a]=i[a],r[a]=i[n],(e[n]=r).d=Nn(r)),e.d=Nn(e)}function Nn(e){var t=e.r,e=e.l;return(t?e?Math.max(t.d,e.d):t.d:e?e.d:0)+1}function Pn(e,t){return i(t).forEach(function(n){e[n]?kn(e[n],t[n]):e[n]=function e(t){var n,r,i={};for(n in t)l(t,n)&&(r=t[n],i[n]=!r||typeof r!=`object`||E.has(r.constructor)?r:e(r));return i}(t[n])}),e}function Fn(e,t){return e.all||t.all||Object.keys(e).some(function(n){return t[n]&&An(t[n],e[n])})}u(Dn.prototype,((M={add:function(e){return kn(this,e),this},addKey:function(e){return On(this,e,e),this},addKeys:function(e){var t=this;return e.forEach(function(e){return On(t,e,e)}),this},hasKey:function(e){var t=jn(this).next(e).value;return t&&G(t.from,e)<=0&&0<=G(t.to,e)}})[O]=function(){return jn(this)},M));var In={},Ln={},Rn=!1;function zn(e){Pn(Ln,e),Rn||(Rn=!0,setTimeout(function(){Rn=!1,Bn(Ln,!(Ln={}))},0))}function Bn(e,t){t===void 0&&(t=!1);var n=new Set;if(e.all)for(var r=0,i=Object.values(In);r<i.length;r++)Vn(s=i[r],e,n,t);else for(var a in e){var o,s,a=/^idb\:\/\/(.*)\/(.*)\//.exec(a);a&&(o=a[1],a=a[2],s=In[`idb://${o}/${a}`])&&Vn(s,e,n,t)}n.forEach(function(e){return e()})}function Vn(e,t,n,r){for(var i=[],a=0,o=Object.entries(e.queries.query);a<o.length;a++){for(var s=o[a],c=s[0],l=[],u=0,d=s[1];u<d.length;u++){var f=d[u];Fn(t,f.obsSet)?f.subscribers.forEach(function(e){return n.add(e)}):r&&l.push(f)}r&&i.push([c,l])}if(r)for(var p=0,m=i;p<m.length;p++){var h=m[p],c=h[0],l=h[1];e.queries.query[c]=l}}function Hn(e){var t=e._state,n=e._deps.indexedDB;if(t.isBeingOpened||e.idbdb)return t.dbReadyPromise.then(function(){return t.dbOpenError?W(t.dbOpenError):e});t.isBeingOpened=!0,t.dbOpenError=null,t.openComplete=!1;var r=t.openCanceller,a=Math.round(10*e.verno),o=!1;function s(){if(t.openCanceller!==r)throw new N.DatabaseClosed(`db.open() was cancelled`)}function c(){return new L(function(r,l){if(s(),!n)throw new N.MissingAPI;var u=e.name,p=t.autoSchema||!a?n.open(u):n.open(u,a);if(!p)throw new N.MissingAPI;p.onerror=Ut(l),p.onblocked=R(e._fireOnBlocked),p.onupgradeneeded=R(function(r){var i;d=p.transaction,t.autoSchema&&!e._options.allowEmptyDB?(p.onerror=Wt,d.abort(),p.result.close(),(i=n.deleteDatabase(u)).onsuccess=i.onerror=R(function(){l(new N.NoSuchDatabase(`Database ${u} doesnt exist`))})):(d.onerror=Ut(l),i=r.oldVersion>2**62?0:r.oldVersion,f=i<1,e.idbdb=p.result,o&&fn(e,d),dn(e,i/10,d,l))},l),p.onsuccess=R(function(){d=null;var n,s,l,m,h,_,v=e.idbdb=p.result,y=g(v.objectStoreNames);if(0<y.length)try{var b=v.transaction((h=y).length===1?h[0]:h,`readonly`);if(t.autoSchema)_=v,m=b,(l=e).verno=_.version/10,m=l._dbSchema=_n(0,_,m),l._storeNames=g(_.objectStoreNames,0),cn(l,[l._allTables],i(m),m);else if(vn(e,e._dbSchema,b),s=b,((s=pn(_n(0,(n=e).idbdb,s),n._dbSchema)).add.length||s.change.some(function(e){return e.add.length||e.change.length}))&&!o)return console.warn(`Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this.`),v.close(),a=v.version+1,o=!0,r(c());sn(e,b)}catch{}Sn.add(e),v.onversionchange=R(function(n){t.vcFired=!0,e.on(`versionchange`).fire(n)}),v.onclose=R(function(){e.close({disableAutoOpen:!1})}),f&&(y=e._deps,h=u,wn(_=y.indexedDB)||h===lt||Cn(_,y.IDBKeyRange).put({name:h}).catch(P)),r()},l)}).catch(function(e){switch(e?.name){case`UnknownError`:if(0<t.PR1398_maxLoop)return t.PR1398_maxLoop--,console.warn(`Dexie: Workaround for Chrome UnknownError on open()`),c();break;case`VersionError`:if(0<a)return a=0,c()}return L.reject(e)})}var l,u=t.dbReadyResolve,d=null,f=!1;return L.race([r,(typeof navigator>`u`?L.resolve():!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent)&&indexedDB.databases?new Promise(function(e){function t(){return indexedDB.databases().finally(e)}l=setInterval(t,100),t()}).finally(function(){return clearInterval(l)}):Promise.resolve()).then(c)]).then(function(){return s(),t.onReadyBeingFired=[],L.resolve(Tn(function(){return e.on.ready.fire(e.vip)})).then(function n(){var r;if(0<t.onReadyBeingFired.length)return r=t.onReadyBeingFired.reduce(be,P),t.onReadyBeingFired=[],L.resolve(Tn(function(){return r(e.vip)})).then(n)})}).finally(function(){t.openCanceller===r&&(t.onReadyBeingFired=null,t.isBeingOpened=!1)}).catch(function(n){t.dbOpenError=n;try{d&&d.abort()}catch{}return r===t.openCanceller&&e._close(),W(n)}).finally(function(){t.openComplete=!0,u()}).then(function(){var t;return f&&(t={},e.tables.forEach(function(n){n.schema.indexes.forEach(function(r){r.name&&(t[`idb://${e.name}/${n.name}/${r.name}`]=new Dn(-1/0,[[[]]]))}),t[`idb://${e.name}/${n.name}/`]=t[`idb://${e.name}/${n.name}/:dels`]=new Dn(-1/0,[[[]]])}),qt(Gt).fire(t),Bn(t,!0)),e})}function Un(e){function t(t){return e.next(t)}var n=i(t),r=i(function(t){return e.throw(t)});function i(e){return function(t){var t=e(t),i=t.value;return t.done?i:i&&typeof i.then==`function`?i.then(n,r):a(i)?Promise.all(i).then(n,r):n(i)}}return i(t)()}function J(e,t,n){for(var r=a(e)?e.slice():[e],i=0;i<n;++i)r.push(t);return r}var Wn={stack:`dbcore`,name:`VirtualIndexMiddleware`,level:1,create:function(e){return t(t({},e),{table:function(n){var r=e.table(n),n=r.schema,i=Object.create(null),a=[];function o(e,n,r){var s=rn(e),c=i[s]=i[s]||[],l=e==null?0:typeof e==`string`?1:e.length,u=0<n,s=t(t({},r),{name:u?`${s}(virtual-from:${r.name})`:r.name,lowLevelIndex:r,isVirtual:u,keyTail:n,keyLength:l,extractKey:en(e),unique:!u&&r.unique});return c.push(s),s.isPrimaryKey||a.push(s),1<l&&o(l===2?e[0]:e.slice(0,l-1),n+1,r),c.sort(function(e,t){return e.keyTail-t.keyTail}),s}var s=o(n.primaryKey.keyPath,0,n.primaryKey);i[`:id`]=[s];for(var c=0,l=n.indexes;c<l.length;c++){var u=l[c];o(u.keyPath,0,u)}function d(n){var r,i=n.query.index;return i.isVirtual?t(t({},n),{query:{index:i.lowLevelIndex,range:(r=n.query.range,i=i.keyTail,{type:r.type===1?2:r.type,lower:J(r.lower,r.lowerOpen?e.MAX_KEY:e.MIN_KEY,i),lowerOpen:!0,upper:J(r.upper,r.upperOpen?e.MIN_KEY:e.MAX_KEY,i),upperOpen:!0})}}):n}return t(t({},r),{schema:t(t({},n),{primaryKey:s,indexes:a,getIndexByKeyPath:function(e){return(e=i[rn(e)])&&e[0]}}),count:function(e){return r.count(d(e))},query:function(e){return r.query(d(e))},openCursor:function(t){var n=t.query.index,i=n.keyTail,a=n.keyLength;return n.isVirtual?r.openCursor(d(t)).then(function(e){return e&&o(e)}):r.openCursor(t);function o(n){return Object.create(n,{continue:{value:function(r){r==null?t.unique?n.continue(n.key.slice(0,a).concat(t.reverse?e.MIN_KEY:e.MAX_KEY,i)):n.continue():n.continue(J(r,t.reverse?e.MAX_KEY:e.MIN_KEY,i))}},continuePrimaryKey:{value:function(t,r){n.continuePrimaryKey(J(t,e.MAX_KEY,i),r)}},primaryKey:{get:function(){return n.primaryKey}},key:{get:function(){var e=n.key;return a===1?e[0]:e.slice(0,a)}},value:{get:function(){return n.value}}})}}})}})}};function Gn(e,t,n,r){return n||={},r||=``,i(e).forEach(function(i){var a,o,s;l(t,i)?(a=e[i],o=t[i],typeof a==`object`&&typeof o==`object`&&a&&o?(s=ne(a))===ne(o)?s===`Object`?Gn(a,o,n,r+i+`.`):a!==o&&(n[r+i]=t[i]):n[r+i]=t[i]:a!==o&&(n[r+i]=t[i])):n[r+i]=void 0}),i(t).forEach(function(i){l(e,i)||(n[r+i]=t[i])}),n}function Kn(e,t){return t.type===`delete`?t.keys:t.keys||t.values.map(e.extractKey)}var qn={stack:`dbcore`,name:`HooksMiddleware`,level:2,create:function(e){return t(t({},e),{table:function(r){var i=e.table(r),a=i.schema.primaryKey;return t(t({},i),{mutate:function(e){var o=I.trans,s=o.table(r).hook,c=s.deleting,u=s.creating,d=s.updating;switch(e.type){case`add`:if(u.fire===P)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`put`:if(u.fire===P&&d.fire===P)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`delete`:if(c.fire===P)break;return o._promise(`readwrite`,function(){return f(e)},!0);case`deleteRange`:if(c.fire===P)break;return o._promise(`readwrite`,function(){return function e(n,r,o){return i.query({trans:n,values:!1,query:{index:a,range:r},limit:o}).then(function(i){var a=i.result;return f({type:`delete`,keys:a,trans:n}).then(function(i){return 0<i.numFailures?Promise.reject(i.failures[0]):a.length<o?{failures:[],numFailures:0,lastResult:void 0}:e(n,t(t({},r),{lower:a[a.length-1],lowerOpen:!0}),o)})})}(e.trans,e.range,1e4)},!0)}return i.mutate(e);function f(e){var r,o,s,f=I.trans,p=e.keys||Kn(a,e);if(p)return(e=e.type===`add`||e.type===`put`?t(t({},e),{keys:p}):t({},e)).type!==`delete`&&(e.values=n([],e.values,!0)),e.keys&&(e.keys=n([],e.keys,!0)),r=i,s=p,((o=e).type===`add`?Promise.resolve([]):r.getMany({trans:o.trans,keys:s,cache:`immutable`})).then(function(t){var n=p.map(function(n,r){var i,o,s,p=t[r],m={onerror:null,onsuccess:null};return e.type===`delete`?c.fire.call(m,n,p,f):e.type===`add`||p===void 0?(i=u.fire.call(m,n,e.values[r],f),n==null&&i!=null&&(e.keys[r]=n=i,a.outbound||x(e.values[r],a.keyPath,n))):(i=Gn(p,e.values[r]),(o=d.fire.call(m,i,n,p,f))&&(s=e.values[r],Object.keys(o).forEach(function(e){l(s,e)?s[e]=o[e]:x(s,e,o[e])}))),m});return i.mutate(e).then(function(r){for(var i=r.failures,a=r.results,o=r.numFailures,r=r.lastResult,s=0;s<p.length;++s){var c=(a||p)[s],l=n[s];c==null?l.onerror&&l.onerror(i[s]):l.onsuccess&&l.onsuccess(e.type===`put`&&t[s]?e.values[s]:c)}return{failures:i,results:a,numFailures:o,lastResult:r}}).catch(function(e){return n.forEach(function(t){return t.onerror&&t.onerror(e)}),Promise.reject(e)})});throw Error(`Keys missing`)}}})}})}};function Jn(e,t,n){try{if(!t||t.keys.length<e.length)return null;for(var r=[],i=0,a=0;i<t.keys.length&&a<e.length;++i)G(t.keys[i],e[a])===0&&(r.push(n?te(t.values[i]):t.values[i]),++a);return r.length===e.length?r:null}catch{return null}}var Yn={stack:`dbcore`,level:-1,create:function(e){return{table:function(n){var r=e.table(n);return t(t({},r),{getMany:function(e){var t;return e.cache?(t=Jn(e.keys,e.trans._cache,e.cache===`clone`))?L.resolve(t):r.getMany(e).then(function(t){return e.trans._cache={keys:e.keys,values:e.cache===`clone`?te(t):t},t}):r.getMany(e)},mutate:function(e){return e.type!==`add`&&(e.trans._cache=null),r.mutate(e)}})}}}};function Xn(e,t){return e.trans.mode===`readonly`&&!!e.subscr&&!e.trans.explicit&&e.trans.db._options.cache!==`disabled`&&!t.schema.primaryKey.outbound}function Zn(e,t){switch(e){case`query`:return t.values&&!t.unique;case`get`:case`getMany`:case`count`:case`openCursor`:return!1}}var Qn={stack:`dbcore`,level:0,name:`Observability`,create:function(e){var n=e.schema.name,r=new Dn(e.MIN_KEY,e.MAX_KEY);return t(t({},e),{transaction:function(t,n,r){if(I.subscr&&n!==`readonly`)throw new N.ReadOnly(`Readwrite transaction in liveQuery context. Querier source: ${I.querier}`);return e.transaction(t,n,r)},table:function(o){function s(t){var t=t.query;return[t.index,new Dn((t=t.range).lower??e.MIN_KEY,t.upper??e.MAX_KEY)]}var c=e.table(o),l=c.schema,u=l.primaryKey,d=l.indexes,f=u.extractKey,p=u.outbound,m=u.autoIncrement&&d.filter(function(e){return e.compound&&e.keyPath.includes(u.keyPath)}),h=t(t({},c),{mutate:function(t){function i(e){return e=`idb://${n}/${o}/${e}`,h[e]||(h[e]=new Dn)}var s,d,f,p=t.trans,h=t.mutatedParts||={},g=i(``),_=i(`:dels`),v=t.type,y=t.type===`deleteRange`?[t.range]:t.type===`delete`?[t.keys]:t.values.length<50?[Kn(u,t).filter(function(e){return e}),t.values]:[],b=y[0],y=y[1],x=t.trans._cache;return a(b)?(g.addKeys(b),(v=v===`delete`||b.length===y.length?Jn(b,x):null)||_.addKeys(b),(v||y)&&(s=i,d=v,f=y,l.indexes.forEach(function(e){var t=s(e.name||``);function n(t){return t==null?null:e.extractKey(t)}function r(n){e.multiEntry&&a(n)?n.forEach(function(e){return t.addKey(e)}):t.addKey(n)}(d||f).forEach(function(e,t){var i=d&&n(d[t]),t=f&&n(f[t]);G(i,t)!==0&&(i!=null&&r(i),t!=null)&&r(t)})}))):b?(y={from:(x=b.lower)??e.MIN_KEY,to:(v=b.upper)??e.MAX_KEY},_.add(y),g.add(y)):(g.add(r),_.add(r),l.indexes.forEach(function(e){return i(e.name).add(r)})),c.mutate(t).then(function(e){return!b||t.type!==`add`&&t.type!==`put`||(g.addKeys(e.results),m&&m.forEach(function(n){for(var r=t.values.map(function(e){return n.extractKey(e)}),a=n.keyPath.findIndex(function(e){return e===u.keyPath}),o=0,s=e.results.length;o<s;++o)r[o][a]=e.results[o];i(n.name).addKeys(r)})),p.mutatedParts=Pn(p.mutatedParts||{},h),e})}}),g={get:function(e){return[u,new Dn(e.key)]},getMany:function(e){return[u,new Dn().addKeys(e.keys)]},count:s,query:s,openCursor:s};return i(g).forEach(function(e){h[e]=function(i){var a=I.subscr,s=!!a,l=Xn(I,c)&&Zn(e,i)?i.obsSet={}:a;if(s){var u,a=function(e){return e=`idb://${n}/${o}/${e}`,l[e]||(l[e]=new Dn)},d=a(``),m=a(`:dels`),s=g[e](i),h=s[0],s=s[1];if((e===`query`&&h.isPrimaryKey&&!i.values?m:a(h.name||``)).add(s),!h.isPrimaryKey){if(e!==`count`)return u=e===`query`&&p&&i.values&&c.query(t(t({},i),{values:!1})),c[e].apply(this,arguments).then(function(t){if(e===`query`){if(p&&i.values)return u.then(function(e){return e=e.result,d.addKeys(e),t});var n=i.values?t.result.map(f):t.result;(i.values?d:m).addKeys(n)}else{var r,a;if(e===`openCursor`)return a=i.values,(r=t)&&Object.create(r,{key:{get:function(){return m.addKey(r.primaryKey),r.key}},primaryKey:{get:function(){var e=r.primaryKey;return m.addKey(e),e}},value:{get:function(){return a&&d.addKey(r.primaryKey),r.value}}})}return t});m.add(r)}}return c[e].apply(this,arguments)}}),h}})}};function $n(e,n,r){var i;return r.numFailures===0?n:n.type===`deleteRange`||(i=n.keys?n.keys.length:`values`in n&&n.values?n.values.length:1,r.numFailures===i)?null:(i=t({},n),a(i.keys)&&(i.keys=i.keys.filter(function(e,t){return!(t in r.failures)})),`values`in i&&a(i.values)&&(i.values=i.values.filter(function(e,t){return!(t in r.failures)})),i)}function er(e,t){return n=e,((r=t).lower===void 0||(r.lowerOpen?0<G(n,r.lower):0<=G(n,r.lower)))&&(n=e,(r=t).upper===void 0||(r.upperOpen?G(n,r.upper)<0:G(n,r.upper)<=0));var n,r}function tr(e,t,n,r,i,o){var s,c,l,u,d,f,p;return!n||n.length===0||(s=t.query.index,c=s.multiEntry,l=t.query.range,u=r.schema.primaryKey.extractKey,d=s.extractKey,f=(s.lowLevelIndex||s).extractKey,(r=n.reduce(function(e,n){var r=e,i=[];if(n.type===`add`||n.type===`put`)for(var o=new Dn,s=n.values.length-1;0<=s;--s){var f,p=n.values[s],m=u(p);!o.hasKey(m)&&(f=d(p),c&&a(f)?f.some(function(e){return er(e,l)}):er(f,l))&&(o.addKey(m),i.push(p))}switch(n.type){case`add`:var h=new Dn().addKeys(t.values?e.map(function(e){return u(e)}):e),r=e.concat(t.values?i.filter(function(e){return e=u(e),!h.hasKey(e)&&(h.addKey(e),!0)}):i.map(function(e){return u(e)}).filter(function(e){return!h.hasKey(e)&&(h.addKey(e),!0)}));break;case`put`:var g=new Dn().addKeys(n.values.map(function(e){return u(e)}));r=e.filter(function(e){return!g.hasKey(t.values?u(e):e)}).concat(t.values?i:i.map(function(e){return u(e)}));break;case`delete`:var _=new Dn().addKeys(n.keys);r=e.filter(function(e){return!_.hasKey(t.values?u(e):e)});break;case`deleteRange`:var v=n.range;r=e.filter(function(e){return!er(u(e),v)})}return r},e))===e)?e:(p=function(e,t){return G(f(e),f(t))||G(u(e),u(t))},r.sort(t.direction===`prev`||t.direction===`prevunique`?function(e,t){return p(t,e)}:p),t.limit&&t.limit<1/0&&(r.length>t.limit?r.length=t.limit:e.length===t.limit&&r.length<t.limit&&(i.dirty=!0)),o?Object.freeze(r):r)}function nr(e,t){return G(e.lower,t.lower)===0&&G(e.upper,t.upper)===0&&!!e.lowerOpen==!!t.lowerOpen&&!!e.upperOpen==!!t.upperOpen}function rr(e,t){return((e,t,n,r)=>{if(e===void 0)return t===void 0?0:-1;if(t===void 0)return 1;if((e=G(e,t))===0){if(n&&r)return 0;if(n)return 1;if(r)return-1}return e})(e.lower,t.lower,e.lowerOpen,t.lowerOpen)<=0&&0<=((e,t,n,r)=>{if(e===void 0)return t===void 0?0:1;if(t===void 0)return-1;if((e=G(e,t))===0){if(n&&r)return 0;if(n)return-1;if(r)return 1}return e})(e.upper,t.upper,e.upperOpen,t.upperOpen)}function ir(e,t,n,r){e.subscribers.add(n),r.addEventListener(`abort`,function(){var r,i;e.subscribers.delete(n),e.subscribers.size===0&&(r=e,i=t,setTimeout(function(){r.subscribers.size===0&&A(i,r)},3e3))})}var ar={stack:`dbcore`,level:0,name:`Cache`,create:function(e){var n=e.schema.name;return t(t({},e),{transaction:function(t,r,i){var a,o,s=e.transaction(t,r,i);return r===`readwrite`&&(i=(a=new AbortController).signal,s.addEventListener(`abort`,(o=function(i){return function(){if(a.abort(),r===`readwrite`){for(var o=new Set,c=0,l=t;c<l.length;c++){var u=l[c],d=In[`idb://${n}/${u}`];if(d){var f=e.table(u),p=d.optimisticOps.filter(function(e){return e.trans===s});if(s._explicit&&i&&s.mutatedParts)for(var m=0,h=Object.values(d.queries.query);m<h.length;m++)for(var g=0,_=(b=h[m]).slice();g<_.length;g++)Fn((x=_[g]).obsSet,s.mutatedParts)&&(A(b,x),x.subscribers.forEach(function(e){return o.add(e)}));else if(0<p.length){d.optimisticOps=d.optimisticOps.filter(function(e){return e.trans!==s});for(var v=0,y=Object.values(d.queries.query);v<y.length;v++)for(var b,x,S,C=0,w=(b=y[v]).slice();C<w.length;C++)(x=w[C]).res!=null&&s.mutatedParts&&(i&&!x.dirty?(S=Object.isFrozen(x.res),S=tr(x.res,x.req,p,f,x,S),x.dirty?(A(b,x),x.subscribers.forEach(function(e){return o.add(e)})):S!==x.res&&(x.res=S,x.promise=L.resolve({result:S}))):(x.dirty&&A(b,x),x.subscribers.forEach(function(e){return o.add(e)})))}}}o.forEach(function(e){return e()})}}})(!1),{signal:i}),s.addEventListener(`error`,o(!1),{signal:i}),s.addEventListener(`complete`,o(!0),{signal:i})),s},table:function(r){var i=e.table(r),a=i.schema.primaryKey;return t(t({},i),{mutate:function(e){var o,s=I.trans;return!a.outbound&&s.db._options.cache!==`disabled`&&!s.explicit&&s.idbtrans.mode===`readwrite`&&(o=In[`idb://${n}/${r}`])?(s=i.mutate(e),e.type!==`add`&&e.type!==`put`||!(50<=e.values.length||Kn(a,e).some(function(e){return e==null}))?(o.optimisticOps.push(e),e.mutatedParts&&zn(e.mutatedParts),s.then(function(t){0<t.numFailures&&(A(o.optimisticOps,e),(t=$n(0,e,t))&&o.optimisticOps.push(t),e.mutatedParts)&&zn(e.mutatedParts)}),s.catch(function(){A(o.optimisticOps,e),e.mutatedParts&&zn(e.mutatedParts)})):s.then(function(n){var r=$n(0,t(t({},e),{values:e.values.map(function(e,r){var i;return n.failures[r]?e:(x(i=(i=a.keyPath)!=null&&i.includes(`.`)?te(e):t({},e),a.keyPath,n.results[r]),i)})}),n);o.optimisticOps.push(r),queueMicrotask(function(){return e.mutatedParts&&zn(e.mutatedParts)})}),s):i.mutate(e)},query:function(e){var t,a,o,s,c,l,u;return Xn(I,i)&&Zn(`query`,e)?(t=(o=I.trans)?.db._options.cache===`immutable`,a=(o=I).requery,o=o.signal,l=((e,t,n,r)=>{var i=In[`idb://${e}/${t}`];if(!i)return[];if(!(e=i.queries[n]))return[null,!1,i,null];var a=e[(r.query?r.query.index.name:null)||``];if(!a)return[null,!1,i,null];var o=(s=r.direction)??`next`,s=a.find(function(e){return e.req.limit===r.limit&&e.req.values===r.values&&(e.req.direction??`next`)===o&&nr(e.req.query.range,r.query.range)});return s?[s,!0,i,a]:[a.find(function(e){return(`limit`in e.req?e.req.limit:1/0)>=r.limit&&(e.req.direction??`next`)===o&&(!r.values||e.req.values)&&rr(e.req.query.range,r.query.range)}),!1,i,a]})(n,r,`query`,e),u=l[0],s=l[2],c=l[3],u&&l[1]?u.obsSet=e.obsSet:(l=i.query(e).then(function(e){var n=e.result;if(u&&(u.res=n),t){for(var r=0,i=n.length;r<i;++r)Object.freeze(n[r]);Object.freeze(n)}return e}).catch(function(e){return c&&u&&A(c,u),Promise.reject(e)}),u={obsSet:e.obsSet,promise:l,subscribers:new Set,type:`query`,req:e,dirty:!1},c?c.push(u):(c=[u],(s||=In[`idb://${n}/${r}`]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}).queries.query[e.query.index.name||``]=c)),ir(u,c,a,o),u.promise.then(function(n){return n=tr(n.result,e,s?.optimisticOps,i,u,t),{result:t?n:te(n)}})):i.query(e)}})}})}};function or(e,t){return new Proxy(e,{get:function(e,n,r){return n===`db`?t:Reflect.get(e,n,r)}})}cr.prototype.version=function(e){if(isNaN(e)||e<.1)throw new N.Type(`Given version is not a positive number`);if(e=Math.round(10*e)/10,this.idbdb||this._state.isBeingOpened)throw new N.Schema(`Cannot add version when database is open`);this.verno=Math.max(this.verno,e);var t=this._versions,n=t.filter(function(t){return t._cfg.version===e})[0];return n||(n=new this.Version(e),t.push(n),t.sort(un),n.stores({}),this._state.autoSchema=!1),n},cr.prototype._whenReady=function(e){var t=this;return this.idbdb&&(this._state.openComplete||I.letThrough||this._vip)?e():new L(function(e,n){if(t._state.openComplete)return n(new N.DatabaseClosed(t._state.dbOpenError));if(!t._state.isBeingOpened){if(!t._state.autoOpen)return void n(new N.DatabaseClosed);t.open().catch(P)}t._state.dbReadyPromise.then(e,n)}).then(e)},cr.prototype.use=function(e){var t=e.stack,n=e.create,r=e.level,e=e.name,i=(e&&this.unuse({stack:t,name:e}),this._middlewares[t]||(this._middlewares[t]=[]));return i.push({stack:t,create:n,level:r??10,name:e}),i.sort(function(e,t){return e.level-t.level}),this},cr.prototype.unuse=function(e){var t=e.stack,n=e.name,r=e.create;return t&&this._middlewares[t]&&(this._middlewares[t]=this._middlewares[t].filter(function(e){return r?e.create!==r:!!n&&e.name!==n})),this},cr.prototype.open=function(){var e=this;return it(Pe,function(){return Hn(e)})},cr.prototype._close=function(){this.on.close.fire(new CustomEvent(`close`));var e=this._state;if(Sn.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}e.isBeingOpened||(e.dbReadyPromise=new L(function(t){e.dbReadyResolve=t}),e.openCanceller=new L(function(t,n){e.cancelOpen=n}))},cr.prototype.close=function(e){var e=(e===void 0?{disableAutoOpen:!0}:e).disableAutoOpen,t=this._state;e?(t.isBeingOpened&&t.cancelOpen(new N.DatabaseClosed),this._close(),t.autoOpen=!1,t.dbOpenError=new N.DatabaseClosed):(this._close(),t.autoOpen=this._options.autoOpen||t.isBeingOpened,t.openComplete=!1,t.dbOpenError=null)},cr.prototype.delete=function(e){var t=this,n=(e===void 0&&(e={disableAutoOpen:!0}),0<arguments.length&&typeof arguments[0]!=`object`),r=this._state;return new L(function(i,a){function o(){t.close(e);var n=t._deps.indexedDB.deleteDatabase(t.name);n.onsuccess=R(function(){var e=t._deps,n=t.name,r;wn(r=e.indexedDB)||n===lt||Cn(r,e.IDBKeyRange).delete(n).catch(P),i()}),n.onerror=Ut(a),n.onblocked=t._fireOnBlocked}if(n)throw new N.InvalidArgument(`Invalid closeOptions argument to db.delete()`);r.isBeingOpened?r.dbReadyPromise.then(o):o()})},cr.prototype.backendDB=function(){return this.idbdb},cr.prototype.isOpen=function(){return this.idbdb!==null},cr.prototype.hasBeenClosed=function(){var e=this._state.dbOpenError;return e&&e.name===`DatabaseClosed`},cr.prototype.hasFailed=function(){return this._state.dbOpenError!==null},cr.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(cr.prototype,"tables",{get:function(){var e=this;return i(this._allTables).map(function(t){return e._allTables[t]})},enumerable:!1,configurable:!0}),cr.prototype.transaction=function(){var e=function(e,t,n){var r=arguments.length;if(r<2)throw new N.InvalidArgument(`Too few arguments`);for(var i=Array(r-1);--r;)i[r-1]=arguments[r];return n=i.pop(),[e,w(i),n]}.apply(this,arguments);return this._transaction.apply(this,e)},cr.prototype._transaction=function(e,t,n){var r,i,a=this,o=I.trans,s=(o&&o.db===this&&e.indexOf(`!`)===-1||(o=null),e.indexOf(`?`)!==-1);e=e.replace(`!`,``).replace(`?`,``);try{if(i=t.map(function(e){if(e=e instanceof a.Table?e.name:e,typeof e!=`string`)throw TypeError(`Invalid table argument to Dexie.transaction(). Only Table or String are allowed`);return e}),e==`r`||e===ut)r=ut;else{if(e!=`rw`&&e!=dt)throw new N.InvalidArgument(`Invalid transaction mode: `+e);r=dt}if(o){if(o.mode===ut&&r===dt){if(!s)throw new N.SubTransaction(`Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY`);o=null}o&&i.forEach(function(e){if(o&&o.storeNames.indexOf(e)===-1){if(!s)throw new N.SubTransaction(`Table `+e+` not included in parent transaction.`);o=null}}),s&&o&&!o.active&&(o=null)}}catch(e){return o?o._promise(null,function(t,n){n(e)}):W(e)}var c=function e(t,n,r,i,a){return L.resolve().then(function(){var o=I.transless||I,s=t._createTransaction(n,r,t._dbSchema,i),o=(s.explicit=!0,{trans:s,transless:o});if(i)s.idbtrans=i.idbtrans;else try{s.create(),s.idbtrans._explicit=!0,t._state.PR1398_maxLoop=3}catch(i){return i.name===ue.InvalidState&&t.isOpen()&&0<--t._state.PR1398_maxLoop?(console.warn(`Dexie: Need to reopen db`),t.close({disableAutoOpen:!1}),t.open().then(function(){return e(t,n,r,null,a)})):W(i)}var c,l=ie(a),o=(l&&$e(),L.follow(function(){var e;(c=a.call(s,s))&&(l?(e=et.bind(null,null),c.then(e,e)):typeof c.next==`function`&&typeof c.throw==`function`&&(c=Un(c)))},o));return(c&&typeof c.then==`function`?L.resolve(c).then(function(e){return s.active?e:W(new N.PrematureCommit(`Transaction committed too early. See http://bit.ly/2kdckMn`))}):o.then(function(){return c})).then(function(e){return i&&s._resolve(),s._completion.then(function(){return e})}).catch(function(e){return s._reject(e),W(e)})})}.bind(null,this,r,i,o,n);return o?o._promise(r,c,`lock`):I.trans?it(I.transless,function(){return a._whenReady(c)}):this._whenReady(c)},cr.prototype.table=function(e){if(l(this._allTables,e))return this._allTables[e];throw new N.InvalidTable(`Table ${e} does not exist`)};var sr=cr;function cr(e,n){var r,i,a,o,s,c=this,l=(this._middlewares={},this.verno=0,cr.dependencies),l=(this._options=n=t({addons:cr.addons,autoOpen:!0,indexedDB:l.indexedDB,IDBKeyRange:l.IDBKeyRange,cache:`cloned`,maxConnections:1e3},n),this._deps={indexedDB:n.indexedDB,IDBKeyRange:n.IDBKeyRange},n.addons),u=(this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this,{dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:P,dbReadyPromise:null,cancelOpen:P,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:n.autoOpen}),d=(u.dbReadyPromise=new L(function(e){u.dbReadyResolve=e}),u.openCanceller=new L(function(e,t){u.cancelOpen=t}),this._state=u,this.name=e,this.on=Ct(this,`populate`,`blocked`,`versionchange`,`close`,{ready:[be,P]}),this.once=function(e,t){var n=function(){var r=[...arguments];c.on(e).unsubscribe(n),t.apply(c,r)};return c.on(e,n)},this.on.ready.subscribe=_(this.on.ready.subscribe,function(e){return function(t,n){cr.vip(function(){var r,i=c._state;i.openComplete?(i.dbOpenError||L.resolve().then(t),n&&e(t)):i.onReadyBeingFired?(i.onReadyBeingFired.push(t),n&&e(t)):(e(t),r=c,n||e(function e(){r.on.ready.unsubscribe(t),r.on.ready.unsubscribe(e)}))})}}),this.Collection=(r=this,wt(Mt.prototype,function(e,t){this.db=r;var n=pt,i=null;if(t)try{n=t()}catch(e){i=e}var t=e._ctx,e=t.table,a=e.hook.reading.fire;this._ctx={table:e,index:t.index,isPrimKey:!t.index||e.schema.primKey.keyPath&&t.index===e.schema.primKey.name,range:n,keysOnly:!1,dir:`next`,unique:``,algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:i,or:t.or,valueMapper:a===pe?null:a}})),this.Table=(i=this,wt(St.prototype,function(e,t,n){this.db=i,this._tx=n,this.name=e,this.schema=t,this.hook=i._allTables[e]?i._allTables[e].hook:Ct(null,{creating:[ge,P],reading:[me,pe],updating:[ve,P],deleting:[_e,P]})})),this.Transaction=(a=this,wt(Jt.prototype,function(e,t,n,r,i){var o=this;e!==`readonly`&&t.forEach(function(e){e=(e=n[e])?.yProps,e&&(t=t.concat(e.map(function(e){return e.updatesTable})))}),this.db=a,this.mode=e,this.storeNames=t,this.schema=n,this.chromeTransactionDurability=r,this.idbtrans=null,this.on=Ct(this,`complete`,`error`,`abort`),this.parent=i||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new L(function(e,t){o._resolve=e,o._reject=t}),this._completion.then(function(){o.active=!1,o.on.complete.fire()},function(e){var t=o.active;return o.active=!1,o.on.error.fire(e),o.parent?o.parent._reject(e):t&&o.idbtrans&&o.idbtrans.abort(),W(e)})})),this.Version=(o=this,wt(bn.prototype,function(e){this.db=o,this._cfg={version:e,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})),this.WhereClause=(s=this,wt(Vt.prototype,function(e,t,n){if(this.db=s,this._ctx={table:e,index:t===`:id`?null:t,or:n},this._cmp=this._ascending=G,this._descending=function(e,t){return G(t,e)},this._max=function(e,t){return 0<G(e,t)?e:t},this._min=function(e,t){return G(e,t)<0?e:t},this._IDBKeyRange=s._deps.IDBKeyRange,!this._IDBKeyRange)throw new N.MissingAPI})),this.on(`versionchange`,function(e){0<e.newVersion?console.warn(`Another connection wants to upgrade database '${c.name}'. Closing db now to resume the upgrade.`):console.warn(`Another connection wants to delete database '${c.name}'. Closing db now to resume the delete request.`),c.close({disableAutoOpen:!1})}),this.on(`blocked`,function(e){!e.newVersion||e.newVersion<e.oldVersion?console.warn(`Dexie.delete('${c.name}') was blocked`):console.warn(`Upgrade '${c.name}' blocked by other connection holding version ${e.oldVersion/10}`)}),this._maxKey=$t(n.IDBKeyRange),this._createTransaction=function(e,t,n,r){return new c.Transaction(e,t,n,c._options.chromeTransactionDurability,r)},this._fireOnBlocked=function(e){c.on(`blocked`).fire(e),Sn.toArray().filter(function(e){return e.name===c.name&&e!==c&&!e._state.vcFired}).map(function(t){return t.on(`versionchange`).fire(e)})},this.use(Yn),this.use(ar),this.use(Qn),this.use(Wn),this.use(qn),new Proxy(this,{get:function(e,t,n){var r;return t===`_vip`||(t===`table`?function(e){return or(c.table(e),d)}:(r=Reflect.get(e,t,n))instanceof St?or(r,d):t===`tables`?r.map(function(e){return or(e,d)}):t===`_createTransaction`?function(){return or(r.apply(this,arguments),d)}:r)}}));this.vip=d,l.forEach(function(e){return e(c)})}var lr,Ee=typeof Symbol<`u`&&`observable`in Symbol?Symbol.observable:`@@observable`,ur=(dr.prototype.subscribe=function(e,t,n){return this._subscribe(e&&typeof e!=`function`?e:{next:e,error:t,complete:n})},dr.prototype[Ee]=function(){return this},dr);function dr(e){this._subscribe=e}try{lr={indexedDB:r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB,IDBKeyRange:r.IDBKeyRange||r.webkitIDBKeyRange}}catch{lr={indexedDB:null,IDBKeyRange:null}}function fr(e){var t,n=!1,r=new ur(function(r){var i=ie(e),a,o=!1,s={},c={},l={get closed(){return o},unsubscribe:function(){o||(o=!0,a&&a.abort(),u&&qt.storagemutated.unsubscribe(p))}},u=(r.start&&r.start(l),!1),d=function(){return U(m)};function f(){return Fn(c,s)}var p=function(e){Pn(s,e),f()&&d()},m=function(){var l,m,h;!o&&lr.indexedDB&&(s={},l={},a&&a.abort(),a=new AbortController,h=(t=>{var n=Ge();try{i&&$e();var r=V(e,t);return r=i?r.finally(et):r}finally{n&&Ke()}})(m={subscr:l,signal:a.signal,requery:d,querier:e,trans:null}),u||=(qt.storagemutated.subscribe(p),!0),Promise.resolve(h).then(function(e){n=!0,t=e,o||m.signal.aborted||(f()||(c=l,f())?d():(s={},U(function(){return!o&&r.next&&r.next(e)})))},function(e){n=!1,[`DatabaseClosedError`,`AbortError`].includes(e?.name)||o||U(function(){o||r.error&&r.error(e)})}))};return setTimeout(d,0),l});return r.hasValue=function(){return n},r.getValue=function(){return t},r}var pr=sr;function mr(e){var t=gr;try{gr=!0,qt.storagemutated.fire(e),Bn(e,!0)}finally{gr=t}}u(pr,t(t({},T),{delete:function(e){return new pr(e,{addons:[]}).delete()},exists:function(e){return new pr(e,{addons:[]}).open().then(function(e){return e.close(),!0}).catch(`NoSuchDatabaseError`,function(){return!1})},getDatabaseNames:function(e){try{return t=pr.dependencies,n=t.indexedDB,t=t.IDBKeyRange,(wn(n)?Promise.resolve(n.databases()).then(function(e){return e.map(function(e){return e.name}).filter(function(e){return e!==lt})}):Cn(n,t).toCollection().primaryKeys()).then(e)}catch{return W(new N.MissingAPI)}var t,n},defineClass:function(){return function(e){o(this,e)}},ignoreTransaction:function(e){return I.trans?it(I.transless||Pe,e):e()},vip:Tn,async:function(e){return function(){try{var t=Un(e.apply(this,arguments));return t&&typeof t.then==`function`?t:L.resolve(t)}catch(e){return W(e)}}},spawn:function(e,t,n){try{var r=Un(e.apply(n,t||[]));return r&&typeof r.then==`function`?r:L.resolve(r)}catch(e){return W(e)}},currentTransaction:{get:function(){return I.trans||null}},waitFor:function(e,t){return e=L.resolve(typeof e==`function`?pr.ignoreTransaction(e):e).timeout(t||6e4),I.trans?I.trans.waitFor(e):e},Promise:L,debug:{get:function(){return xe},set:function(e){Se(e)}},derive:p,extend:o,props:u,override:_,Events:Ct,on:qt,liveQuery:fr,extendObservabilitySet:Pn,getByKeyPath:b,setByKeyPath:x,delByKeyPath:function(e,t){typeof t==`string`?x(e,t,void 0):`length`in t&&[].map.call(t,function(t){x(e,t,void 0)})},shallowClone:S,deepClone:te,getObjectDiff:Gn,cmp:G,asap:y,minKey:-1/0,addons:[],connections:{get:Sn.toArray},errnames:ue,dependencies:lr,cache:In,semVer:`4.4.6`,version:`4.4.6`.split(`.`).map(function(e){return parseInt(e)}).reduce(function(e,t,n){return e+t/10**(2*n)})})),pr.maxKey=$t(pr.dependencies.IDBKeyRange),typeof dispatchEvent<`u`&&typeof addEventListener<`u`&&(qt(Gt,function(e){gr||=(e=new CustomEvent(Kt,{detail:e}),gr=!0,dispatchEvent(e),!1)}),addEventListener(Kt,function(e){e=e.detail,gr||mr(e)}));var hr,gr=!1,_r=function(){};return typeof BroadcastChannel<`u`&&((_r=function(){(hr=new BroadcastChannel(Kt)).onmessage=function(e){return e.data&&mr(e.data)}})(),typeof hr.unref==`function`&&hr.unref(),qt(Gt,function(e){gr||hr.postMessage(e)})),typeof addEventListener<`u`&&(addEventListener(`pagehide`,function(e){if(!sr.disableBfCache&&e.persisted){xe&&console.debug(`Dexie: handling persisted pagehide`),hr?.close();for(var t=0,n=Sn.toArray();t<n.length;t++)n[t].close({disableAutoOpen:!1})}}),addEventListener(`pageshow`,function(e){!sr.disableBfCache&&e.persisted&&(xe&&console.debug(`Dexie: handling persisted pageshow`),_r(),mr({all:new Dn(-1/0,[[]])}))})),L.rejectionMapper=function(e,t){return!e||e instanceof oe||e instanceof TypeError||e instanceof SyntaxError||!e.name||!fe[e.name]?e:(t=new fe[e.name](t||e.message,e),`stack`in e&&f(t,`stack`,{get:function(){return this.inner.stack}}),t)},Se(xe),t(sr,Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:1e3,Dexie:sr,Entity:ht,PropModification:yt,RangeSet:Dn,add:function(e){return new yt({add:e})},cmp:G,default:sr,liveQuery:fr,mergeRanges:kn,rangesOverlap:An,remove:function(e){return new yt({remove:e})},replacePrefix:function(e,t){return new yt({replacePrefix:[e,t]})}}),{default:sr}),sr})}))(),1),Ja=Symbol.for(`Dexie`),Ya=globalThis[Ja]||(globalThis[Ja]=qa.default);if(qa.default.semVer!==Ya.semVer)throw Error(`Two different versions of Dexie loaded in the same app: ${qa.default.semVer} and ${Ya.semVer}`);var{liveQuery:Xa,mergeRanges:Za,rangesOverlap:Qa,RangeSet:$a,cmp:eo,Entity:to,PropModification:no,replacePrefix:ro,add:io,remove:ao,DexieYProvider:oo}=Ya,so=new class extends Ya{constructor(){super(`SampleDatabase`),this.version(7).stores({instruments:`++id, name, createdAt`,workingSample:`id`})}},co=`current`,lo=`Instrument `,uo=`Default`,fo=new Set,po=e=>(fo.add(e),()=>fo.delete(e)),mo=()=>fo.forEach(e=>e()),ho=async()=>{let e=await fetch(`./audio/init_sample.webm`);if(!e.ok)throw Error(`Failed to fetch app default sample: ${e.status} ${e.statusText}`);return e.arrayBuffer()},go=async()=>{let e=(await so.instruments.orderBy(`createdAt`).reverse().toArray()).flatMap(e=>e.id===void 0?[]:[{ref:{kind:`saved`,id:e.id},name:e.name,createdAt:e.createdAt}]);return[{ref:{kind:`builtin`},name:uo},...e]},_o=async e=>{if(e.kind===`builtin`)return{ref:e,name:uo,sample:await ho()};let t=await so.instruments.get(e.id);if(!t)throw Error(`Saved instrument ${e.id} no longer exists`);if(!Ka(t.sample))throw Error(`Saved instrument “${t.name}” has unusable audio data`);return{ref:e,name:t.name,sample:t.sample,params:t.params,envelopes:t.envelopes}},vo=async()=>{let e=new Set(await so.instruments.where(`name`).startsWith(lo).keys()),t=1;for(;e.has(`${lo}${t}`);)t+=1;return`${lo}${t}`},yo=async({id:e,name:t,sample:n,params:r,envelopes:i})=>{let a={name:t,sample:Ga(n),params:r,...i===void 0?{}:{envelopes:i}},o;if(e===void 0)o=await so.instruments.add({...a,createdAt:new Date});else{if(!await so.instruments.update(e,a))throw Error(`Saved instrument ${e} no longer exists`);o=e}return mo(),o},bo=async e=>{await so.instruments.delete(e),mo()},xo=async()=>{let e=await so.workingSample.get(co);if(e){if(Ka(e.sample)&&new Uint8Array(e.sample,44,new DataView(e.sample).getUint32(40,!0)).some(e=>e!==0))return{sample:e.sample,ref:e.ref};try{await so.workingSample.delete(co)}catch(e){console.error(`Failed to remove invalid working sample:`,e)}}},So=async(e,t=null)=>{await so.workingSample.put({id:co,sample:Ga(e),ref:t})},Co=(e,t)=>{let n=n=>{n.composedPath().includes(e)||t()(n)};document.addEventListener(`pointerdown`,n,!0),M(()=>document.removeEventListener(`pointerdown`,n,!0))},wo={region:`_region_1h0h0_1`,list:`_list_1h0h0_9`,toast:`_toast_1h0h0_18`,"toast-in":`_toast-in_1h0h0_1`,success:`_success_1h0h0_35`,error:`_error_1h0h0_39`,info:`_info_1h0h0_43`,close:`_close_1h0h0_47`},To=B(`<div role=status aria-live=polite aria-atomic=false><ol>`),Eo=B(`<li><span></span><button type=button aria-label="Dismiss notification">×`),[Do,Oo]=D([]),ko=new Map,Ao={info:wo.info,success:wo.success,error:wo.error},jo=0,Mo=e=>{let t=ko.get(e);t!==void 0&&(clearTimeout(t),ko.delete(e)),Oo(t=>t.filter(t=>t.id!==e))},No=(e,t={})=>{let n=++jo,r=t.duration??3e3;return Oo(r=>[...r,{id:n,message:e,kind:t.kind??`info`}]),r>0&&ko.set(n,setTimeout(()=>Mo(n),r)),()=>Mo(n)},Po=()=>{ko.forEach(clearTimeout),ko.clear(),Oo([])},Fo=()=>(M(Po),F(_t,{get children(){var e=To(),t=e.firstChild;return W(t,F(Be,{get each(){return Do()},children:e=>(()=>{var t=Eo(),n=t.firstChild,r=n.nextSibling;return W(n,()=>e.message),r.$$click=()=>Mo(e.id),O(n=>{var i=`${wo.toast} ${Ao[e.kind]}`,a=wo.close;return i!==n.e&&H(t,n.e=i),a!==n.t&&H(r,n.t=a),n},{e:void 0,t:void 0}),t})()})),O(n=>{var r=wo.region,i=wo.list;return r!==n.e&&H(e,n.e=r),i!==n.t&&H(t,n.t=i),n},{e:void 0,t:void 0}),e}}));Qe([`click`]);var Io=B(`<svg xmlns=http://www.w3.org/2000/svg viewBox="0 0 24 24"width=20 height=20 fill=currentColor stroke=currentColor><path d="m23.65 4.4-4.2-4.2a.68.68 0 0 0-.48-.2H.675A.675.675 0 0 0 0 .675v22.5A.675.675 0 0 0 .675 24h22.5a.675.675 0 0 0 .675-.675V4.875a.675.675 0 0 0-.2-.475zM3.16 2.85a.487.487 0 0 1 .487-.487h13.24a.487.487 0 0 1 .487.487v6.44a.487.487 0 0 1-.487.487H3.647a.487.487 0 0 1-.487-.487V2.85zm17.53 17.52a.6.6 0 0 1-.6.6H3.765a.6.6 0 0 1-.6-.6v-7.88a.6.6 0 0 1 .6-.6h16.325a.6.6 0 0 1 .6.6v7.94z"></path><path d="M14.29 3.21h2.02v5.73h-2.02zM4.89 14.38H19.51v.675H4.89zM4.89 17.74H19.51v.675H4.89z">`),Lo=B(`<button type=button>`),Ro=B(`<div class=save-popup><span class=save-popup-header>Save Instrument</span><input title="Instrument Name"type=text placeholder="Instrument Name"><div class=save-popup-buttons><button></button><button>Cancel`),zo=B(`<button>Save as new`),Bo=()=>Io(),Vo=e=>{let t=()=>{let t=e.instrument?.ref;return t?.kind===`saved`?t.id:void 0},[n,r]=D(!1),[i,a]=D(!1),[o,s]=D(``),c,l=async()=>{let t=e.instrument;if(e.sample)try{let n=t?.ref.kind===`saved`?t.name:await vo();if(e.instrument!==t)return;s(n),a(!0)}catch(e){console.error(`Failed to open save prompt:`,e),No(`Could not prepare an instrument name. Please try again.`,{kind:`error`})}},u=()=>{a(!1),s(``)},d=async(i=!1,c=o())=>{let l=e.sample,u=e.instrument,d=e.player;if(!l||!d||n())return;let f=c.trim();if(f.length===0)alert(`Please enter a name.`);else{r(!0);try{let n=await yo({id:i?void 0:t(),name:f,sample:l,params:Oa(),envelopes:Object.fromEntries(d.envelopeIds.map(e=>[e,d.getEnvelope(e)]))});No(`Saved “${f}”`,{kind:`success`}),e.sample===l&&e.instrument===u&&(a(!1),s(``),e.onSavedCallback?.({ref:{kind:`saved`,id:n},name:f}))}catch(e){console.error(`Save failed:`,e),No(`Could not save instrument. Please try again.`,{kind:`error`,duration:5e3})}finally{r(!1)}}},f=e=>{e.stopPropagation(),e.key===`Enter`?d():e.key===`Escape`&&u()},p=t=>{t.key.toLowerCase()!==`s`||!t.metaKey&&!t.ctrlKey||t.altKey||(t.preventDefault(),t.stopPropagation(),!e.sample||e.disabled||n()||(t.shiftKey?l():i()?d():e.instrument?.ref.kind===`saved`?d(!1,e.instrument.name):l()))};return ie(()=>document.addEventListener(`keydown`,p,!0)),M(()=>document.removeEventListener(`keydown`,p,!0)),k(()=>{i()&&c&&c.focus()}),[(()=>{var r=Lo();return r.$$click=()=>void l(),W(r,F(Bo,{})),O(i=>{var a=e.class||``,o=e.disabled||n(),s=t()===void 0?`Save instrument`:`Save changes to ${e.instrument?.name}`;return a!==i.e&&H(r,i.e=a),o!==i.t&&(r.disabled=i.t=o),s!==i.a&&V(r,`title`,i.a=s),i},{e:void 0,t:void 0,a:void 0}),r})(),z(()=>z(()=>!!i())()&&F(_t,{get children(){var e=Ro(),r=e.firstChild.nextSibling,i=r.nextSibling,a=i.firstChild,l=a.nextSibling;U(Co,e,()=>u),r.$$keydown=f,r.$$input=e=>s(e.target.value);var p=c;return typeof p==`function`?U(p,r):c=r,a.$$click=()=>void d(),W(a,(()=>{var e=z(()=>!!n());return()=>e()?`Saving...`:t()===void 0?`Save`:`Update`})()),W(i,(()=>{var e=z(()=>t()!==void 0);return()=>e()&&(()=>{var e=zo();return e.$$click=()=>void d(!0),O(()=>e.disabled=n()),e})()})(),l),l.$$click=u,O(()=>a.disabled=n()),O(()=>r.value=o()),e}}))]};Qe([`click`,`input`,`keydown`]);var Ho=B(`<svg xmlns=http://www.w3.org/2000/svg viewBox="45 34.7 360 277.6"><path d="m172.1 40.7-3 2.8-10.3 68.3c-5.7 37.5-10.6 67.4-11 66.5-.4-1-2.5-17.6-4.8-36.8-2.2-19.3-4.3-36.8-4.6-38.9-.8-5.3-4.3-8.6-8.9-8.6-6.5 0-7.3 1.6-16 34.2-4.4 16.4-8.2 29.8-8.5 29.8-.3 0-1.3-4.6-2.3-10.2-2.1-12.3-3.8-14.8-10.3-14.8-5.1 0-5.3.2-15.2 17.1l-6.7 11.4-14.9.5c-14.7.5-14.8.5-17.2 3.3-4.1 4.8-2.6 10.9 3.3 13.3 4.8 2.1 36.1 1.7 38.6-.5.9-.7 3-3.6 4.6-6.3 3.4-6 3-6.9 6.6 14.2 3.2 19 3.9 20.9 8.2 22.6 2.8 1.2 3.8 1.2 6.8 0 2-.9 3.9-2.6 4.4-3.9.6-1.4 4-13.8 7.7-27.6s7-25.1 7.4-25.1c.3 0 3.2 22.2 6.4 49.2 3.2 27.1 6.3 50.2 6.9 51.3 2.7 5.2 9.8 6.2 13.7 2 2.5-2.6 4.9-17.1 20.7-122.5 2.1-14.4 2.9-17.8 3.5-15.5.8 2.9 22.8 176.9 22.8 180 0 3 4.7 6.5 8.5 6.5 4.7 0 7-1.3 8.3-4.7.6-1.5 6.1-32.4 12.4-68.5 6.2-36.1 11.6-65.2 11.9-64.5.4.7 4.1 16.2 8.3 34.6 4.2 18.4 8.1 34.2 8.7 35.2 2.1 4 8.6 5.2 12.6 2.4 1.3-.9 2.7-3.2 3.3-5.3.6-2 5.3-26.9 10.5-55.2 5.3-28.3 9.9-52.3 10.3-53.3.4-1.1 4.5 22 10.1 56.5 16.6 103.1 15.4 96.8 18.6 99.6 4.9 4.2 12.6 1.3 14-5.2.4-2.1 14.5-101.5 14.5-103.2.1-.5 1.1 1.1 2.3 3.6 3.4 6.9 4.2 7.1 28.5 6.8l21.4-.3 2.4-2.8c3.3-3.9 3.1-8.1-.5-11.8l-2.9-2.9h-34l-6.2-18.8c-6.7-20.1-8.5-23.2-14.1-23.2-2 0-4 1-5.8 2.7-2.6 2.7-2.9 4.1-8.6 45.1-3.7 26.6-6.2 41.5-6.7 40-.4-1.3-3.9-22.3-7.8-46.8-16.3-101.5-15.7-98.3-18.6-100.8-3.5-3.1-8.8-3-11.8.3-1.7 1.8-2.7 5-4 12.2-3.9 22.1-20.6 110.7-20.9 111-.2.1-3.6-14-7.6-31.5-9.1-40-9.6-41.8-12.3-43.7-4.1-2.8-10.6-1.6-12.7 2.4-.6 1-5.6 28.1-11.1 60.2s-10.2 58.8-10.4 59.4c-.5 1.6-1-2.2-12.6-95-6-48.4-11.2-89.5-11.6-91.4-1.3-7.7-8.8-10.5-14.3-5.4z">`);function Uo(e){return(()=>{var t=Ho();return at(t,e,!0,!0),t})()}var Wo=B(`<button type=button>`);function Go(e){let[t,n]=D(!1),r=e=>{n(e===`dark`),document.documentElement.setAttribute(`data-theme`,e)};ie(()=>{let t=localStorage.getItem(`theme`);t===`light`||t===`dark`?r(t):e.defaultTheme===`dark`||e.defaultTheme===`light`?r(e.defaultTheme):r(window.matchMedia(`(prefers-color-scheme: light)`).matches?`light`:`dark`)});function i(){let e=t()?`light`:`dark`;r(e),localStorage.setItem(`theme`,e)}return(()=>{var n=Wo();return n.$$click=i,W(n,()=>t()?`🌙`:`☀️`),O(r=>{var i=e.class,a=!!t(),o=`Switch to ${t()?`light`:`dark`} mode`;return i!==r.e&&H(n,r.e=i),a!==r.t&&n.classList.toggle(`dark`,r.t=a),o!==r.a&&V(n,`aria-label`,r.a=o),r},{e:void 0,t:void 0,a:void 0}),n})()}Qe([`click`]);var Ko={container:`_container_rmjjg_1`,select:`_select_rmjjg_20`,icon:`_icon_rmjjg_39`},qo=B(`<div id=tooltip-portal role=tooltip style="position:fixed;pointer-events:none;z-index:2147483646;top:var(--y);left:var(--x);width:max-content;max-width:calc(100vw - 10px);max-height:calc(100vh - 10px);overflow:hidden;box-sizing:border-box;display:none;">`),Jo=B(`<div style="margin:3px;border-radius:3px;padding:6px;box-shadow:0 0 7px 1px rgba(0, 0, 0, 0.05);color:snow;background:#282828;border:1px solid grey;font-size:0.8rem;text-transform:capitalize;">`),Yo=ra({open:!1,position:`top`,content:null,currentTitle:null}),Xo=`tooltip-portal`,Zo,Qo=null,$o=null,es=te(()=>(()=>{var e=qo(),t=Zo;return typeof t==`function`?U(t,e):Zo=e,W(e,()=>Yo.content),e})());queueMicrotask(()=>{W(document.body,es)});var ts=te(()=>(()=>{var e=Jo();return W(e,()=>Yo.currentTitle),e})());function ns(e,t){let n,r,i=t?t():``,a=typeof i==`string`?i:`top`;ie(()=>{Array.isArray(i)?i.length===1?(n=i[0],a=`top`):(n=i[1],a=i[0],r=i[2]):n=e.title||e.getAttribute(`title`)||``,e.removeAttribute(`title`)});function o(){as(e,a,n,r)}function s(e){e.target instanceof Element&&e.target.matches(`:focus-visible`)&&o()}e.addEventListener(`mouseenter`,o),e.addEventListener(`mouseleave`,is),e.addEventListener(`mousedown`,is),e.addEventListener(`focusin`,s),e.addEventListener(`focusout`,is),M(()=>{is(),e.removeEventListener(`mouseenter`,o),e.removeEventListener(`mouseleave`,is),e.removeEventListener(`mousedown`,is),e.removeEventListener(`focusin`,s),e.removeEventListener(`focusout`,is)})}function rs(e){e.target==e.currentTarget&&is()}addEventListener(`blur`,rs);function is(){Yo.open=!1,Zo.style.setProperty(`display`,`none`),Qo&&($o===null?Qo.removeAttribute(`aria-describedby`):Qo.setAttribute(`aria-describedby`,$o),Qo=null,$o=null)}function as(e,t,n,r){if(!Yo.open){let i=t||`top`,a=typeof n==`function`?n():e.title||e.getAttribute(`title`)||n||``;e.removeAttribute(`title`),r===void 0?(Yo.currentTitle=a,Yo.content=ts):Yo.content=r(a,i),Yo.position=i,Yo.open=!0,Zo.style.setProperty(`display`,`block`),Qo=e,$o=e.getAttribute(`aria-describedby`),e.setAttribute(`aria-describedby`,[$o,Xo].filter(Boolean).join(` `));let o=Zo.getBoundingClientRect(),s=e.getBoundingClientRect(),c,l;switch(i){case`bottom`:c=s.left+(s.width/2-o.width/2),l=s.bottom;break;case`bottom-left`:c=s.left-o.width,l=s.bottom;break;case`bottom-left-overlap`:c=s.width+s.left-o.width,l=s.bottom;break;case`bottom-right`:c=s.right,l=s.bottom;break;case`bottom-right-overlap`:c=s.right-s.width,l=s.bottom;break;case`top-left`:c=s.left-o.width,l=s.top-o.height;break;case`top-left-overlap`:c=s.width+s.left-o.width,l=s.top-o.height;break;case`top-right`:c=s.right,l=s.top-o.height;break;case`top-right-overlap`:c=s.right-s.width,l=s.top-o.height;break;case`left`:c=s.left-o.width,l=s.top+(s.height/2-o.height/2);break;case`right`:c=s.right,l=s.top+(s.height/2-o.height/2);break;default:c=s.left+(s.width/2-o.width/2),l=s.top-o.height}c+o.width<=s.left||c>=s.right||l+o.height<=s.top||l>=s.bottom||(l=s.top-o.height,l<5&&(l=s.bottom),c=s.left,c<5&&(c=s.right-o.width)),c=Math.max(5,Math.min(c,innerWidth-o.width-5)),l=Math.max(5,Math.min(l,innerHeight-o.height-5)),Zo.style.setProperty(`--x`,(c|0)+`px`),Zo.style.setProperty(`--y`,(l|0)+`px`)}}var os=B(`<div><select aria-label="Audio input device"><option value>System Default Input</option></select><div><svg aria-hidden=true viewBox="0 0 24 24"width=20 height=20 fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><path d="M12 19v3">`),ss=B(`<option>`),cs=e=>{let[t,n]=D([]),r=async()=>n(await nn()),i=async()=>{if(await r(),t().length>0&&t().every(e=>!e.label))try{(await navigator.mediaDevices.getUserMedia({audio:!0})).getTracks().forEach(e=>e.stop()),await r()}catch{}};ie(()=>{r(),navigator.mediaDevices.addEventListener(`devicechange`,r),M(()=>navigator.mediaDevices.removeEventListener(`devicechange`,r))});let a=A(()=>e.value?t().find(t=>t.deviceId===e.value)?.label||`Audio input device`:`System Default Input`),o=t=>e.onChange(t==="default"?``:t);return(()=>{var n=os(),r=n.firstChild,s=r.firstChild,c=r.nextSibling;return r.addEventListener(`change`,e=>o(e.currentTarget.value)),r.addEventListener(`focus`,i),U(ns,r,()=>[`bottom`,a]),W(r,F(Be,{get each(){return t().filter(e=>e.deviceId!=="default")},children:(t,n)=>(()=>{var r=ss();return W(r,()=>t.label||`Input ${n()+1}`),O(()=>r.selected=e.value===t.deviceId),O(()=>r.value=t.deviceId),r})()}),null),O(t=>{var i=`${Ko.container} ${e.class??``}`,a=Ko.select,o=e.disabled,l=!e.value,u=Ko.icon;return i!==t.e&&H(n,t.e=i),a!==t.t&&H(r,t.t=a),o!==t.a&&(r.disabled=t.a=o),l!==t.o&&(s.selected=t.o=l),u!==t.i&&H(c,t.i=u),t},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),O(()=>r.value=e.value),n})()},ls=B(`<div><select aria-label="Audio output device"><option value>System Default Output</option></select><div><svg aria-hidden=true viewBox="0 0 24 24"width=20 height=20 fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M11 5 6 9H3v6h3l5 4z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M18.5 5.5a9 9 0 0 1 0 13">`),us=B(`<option>`),ds=`audio:output-device`,fs=()=>{try{return localStorage.getItem(ds)??``}catch{return``}},ps=e=>{try{e?localStorage.setItem(ds,e):localStorage.removeItem(ds)}catch{}},ms=e=>e.length>0&&e.every(e=>!e.label),hs=e=>e.filter(e=>e.deviceId&&e.deviceId!=="default"),gs=e=>{let[t,n]=D([]),[r,i]=D(``),a=async e=>{try{await rn(e),i(e),ps(e)}catch(e){console.error(`Failed to set output device`,e);let t=an();i(t),ps(t)}},o=async e=>{let t=r()||fs();t&&(hs(e).some(e=>e.deviceId===t)?an()!==t&&await a(t):ms(e)||(i(``),ps(``),await rn(``).catch(e=>console.error(`Failed to restore default output device`,e))))},s=async()=>{let e=await tn();return n(e),await o(e),e},c=async()=>{if(ms(await s()))try{(await navigator.mediaDevices.getUserMedia({audio:!0})).getTracks().forEach(e=>e.stop()),await s()}catch{}};ie(()=>{if(!en())return;let e=()=>void s().catch(e=>console.error(`Failed to list output devices`,e));e(),navigator.mediaDevices.addEventListener(`devicechange`,e),M(()=>navigator.mediaDevices.removeEventListener(`devicechange`,e))});let l=A(()=>r()?t().find(e=>e.deviceId===r())?.label||`Audio output device`:`System Default Output`);return F(He,{get when(){return en()},get children(){var n=ls(),i=n.firstChild,o=i.firstChild,s=i.nextSibling;return i.addEventListener(`change`,e=>void a(e.currentTarget.value)),i.addEventListener(`focus`,()=>void c()),W(i,F(Be,{get each(){return hs(t())},children:(e,t)=>(()=>{var n=us();return W(n,()=>e.label||`Output ${t()+1}`),O(()=>n.selected=r()===e.deviceId),O(()=>n.value=e.deviceId),n})()}),null),O(t=>{var a=`${Ko.container} ${e.class??``}`,c=e.title,u=e.title??l(),d=e.disabled,f=Ko.select,p=!r(),m=Ko.icon;return a!==t.e&&H(n,t.e=a),c!==t.t&&V(n,`title`,t.t=c),u!==t.a&&V(i,`title`,t.a=u),d!==t.o&&(i.disabled=t.o=d),f!==t.i&&H(i,t.i=f),p!==t.n&&(o.selected=t.n=p),m!==t.s&&H(s,t.s=m),t},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),O(()=>i.value=r()),n}})},_s=class e{constructor(e=!1){this.eventMap={},this.eventsSuspended=e==1}addListener(t,n,r={}){if(typeof t==`string`&&t.length<1||t instanceof String&&t.length<1||typeof t!=`string`&&!(t instanceof String)&&t!==e.ANY_EVENT)throw TypeError(`The 'event' parameter must be a string or EventEmitter.ANY_EVENT.`);if(typeof n!=`function`)throw TypeError(`The callback must be a function.`);let i=new vs(t,this,n,r);return this.eventMap[t]||(this.eventMap[t]=[]),r.prepend?this.eventMap[t].unshift(i):this.eventMap[t].push(i),i}addOneTimeListener(e,t,n={}){n.remaining=1,this.addListener(e,t,n)}static get ANY_EVENT(){return Symbol.for(`Any event`)}hasListener(t,n){return t===void 0?this.eventMap[e.ANY_EVENT]&&this.eventMap[e.ANY_EVENT].length>0?!0:Object.entries(this.eventMap).some(([,e])=>e.length>0):this.eventMap[t]&&this.eventMap[t].length>0?n instanceof vs?this.eventMap[t].filter(e=>e===n).length>0:typeof n==`function`?this.eventMap[t].filter(e=>e.callback===n).length>0:n==null:!1}get eventNames(){return Object.keys(this.eventMap)}getListeners(e){return this.eventMap[e]||[]}suspendEvent(e){this.getListeners(e).forEach(e=>{e.suspended=!0})}unsuspendEvent(e){this.getListeners(e).forEach(e=>{e.suspended=!1})}getListenerCount(e){return this.getListeners(e).length}emit(t,...n){if(typeof t!=`string`&&!(t instanceof String))throw TypeError(`The 'event' parameter must be a string.`);if(this.eventsSuspended)return;let r=[],i=this.eventMap[e.ANY_EVENT]||[];return this.eventMap[t]&&(i=i.concat(this.eventMap[t])),i.forEach(e=>{if(e.suspended)return;let t=[...n];Array.isArray(e.arguments)&&(t=t.concat(e.arguments)),e.remaining>0&&(r.push(e.callback.apply(e.context,t)),e.count++),--e.remaining<1&&e.remove()}),r}removeListener(e,t,n={}){if(e===void 0){this.eventMap={};return}if(!this.eventMap[e])return;let r=this.eventMap[e].filter(e=>t&&e.callback!==t||n.remaining&&n.remaining!==e.remaining||n.context&&n.context!==e.context);r.length?this.eventMap[e]=r:delete this.eventMap[e]}async waitFor(e,t={}){return t.duration=parseInt(t.duration),(isNaN(t.duration)||t.duration<=0)&&(t.duration=1/0),new Promise((n,r)=>{let i,a=this.addListener(e,()=>{clearTimeout(i),n()},{remaining:1});t.duration!==1/0&&(i=setTimeout(()=>{a.remove(),r(`The duration expired before the event was emitted.`)},t.duration))})}get eventCount(){return Object.keys(this.eventMap).length}},vs=class{constructor(e,t,n,r={}){if(typeof e!=`string`&&!(e instanceof String)&&e!==_s.ANY_EVENT)throw TypeError(`The 'event' parameter must be a string or EventEmitter.ANY_EVENT.`);if(!t)throw ReferenceError(`The 'target' parameter is mandatory.`);if(typeof n!=`function`)throw TypeError(`The 'callback' must be a function.`);r.arguments!==void 0&&!Array.isArray(r.arguments)&&(r.arguments=[r.arguments]),r=Object.assign({context:t,remaining:1/0,arguments:void 0,duration:1/0},r),r.duration!==1/0&&setTimeout(()=>this.remove(),r.duration),this.arguments=r.arguments,this.callback=n,this.context=r.context,this.count=0,this.event=e,this.remaining=parseInt(r.remaining)>=1?parseInt(r.remaining):1/0,this.suspended=!1,this.target=t}remove(){this.target.removeListener(this.event,this.callback,{context:this.context,remaining:this.remaining})}},X=class e{static get MIDI_CHANNEL_MESSAGES(){return this.validation&&console.warn(`The MIDI_CHANNEL_MESSAGES enum has been deprecated. Use the Enumerations.CHANNEL_MESSAGES enum instead.`),e.CHANNEL_MESSAGES}static get CHANNEL_MESSAGES(){return{noteoff:8,noteon:9,keyaftertouch:10,controlchange:11,programchange:12,channelaftertouch:13,pitchbend:14}}static get CHANNEL_NUMBERS(){return[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]}static get MIDI_CHANNEL_NUMBERS(){return this.validation&&console.warn(`The MIDI_CHANNEL_NUMBERS array has been deprecated. Use the Enumerations.CHANNEL_NUMBERS array instead.`),[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]}static get CHANNEL_MODE_MESSAGES(){return{allsoundoff:120,resetallcontrollers:121,localcontrol:122,allnotesoff:123,omnimodeoff:124,omnimodeon:125,monomodeon:126,polymodeon:127}}static get MIDI_CHANNEL_MODE_MESSAGES(){return this.validation&&console.warn(`The MIDI_CHANNEL_MODE_MESSAGES enum has been deprecated. Use the Enumerations.CHANNEL_MODE_MESSAGES enum instead.`),e.CHANNEL_MODE_MESSAGES}static get MIDI_CONTROL_CHANGE_MESSAGES(){return this.validation&&console.warn(`The MIDI_CONTROL_CHANGE_MESSAGES enum has been deprecated. Use the Enumerations.CONTROL_CHANGE_MESSAGES array instead.`),{bankselectcoarse:0,modulationwheelcoarse:1,breathcontrollercoarse:2,controller3:3,footcontrollercoarse:4,portamentotimecoarse:5,dataentrycoarse:6,volumecoarse:7,balancecoarse:8,controller9:9,pancoarse:10,expressioncoarse:11,effectcontrol1coarse:12,effectcontrol2coarse:13,controller14:14,controller15:15,generalpurposeslider1:16,generalpurposeslider2:17,generalpurposeslider3:18,generalpurposeslider4:19,controller20:20,controller21:21,controller22:22,controller23:23,controller24:24,controller25:25,controller26:26,controller27:27,controller28:28,controller29:29,controller30:30,controller31:31,bankselectfine:32,modulationwheelfine:33,breathcontrollerfine:34,controller35:35,footcontrollerfine:36,portamentotimefine:37,dataentryfine:38,volumefine:39,balancefine:40,controller41:41,panfine:42,expressionfine:43,effectcontrol1fine:44,effectcontrol2fine:45,controller46:46,controller47:47,controller48:48,controller49:49,controller50:50,controller51:51,controller52:52,controller53:53,controller54:54,controller55:55,controller56:56,controller57:57,controller58:58,controller59:59,controller60:60,controller61:61,controller62:62,controller63:63,holdpedal:64,portamento:65,sustenutopedal:66,softpedal:67,legatopedal:68,hold2pedal:69,soundvariation:70,resonance:71,soundreleasetime:72,soundattacktime:73,brightness:74,soundcontrol6:75,soundcontrol7:76,soundcontrol8:77,soundcontrol9:78,soundcontrol10:79,generalpurposebutton1:80,generalpurposebutton2:81,generalpurposebutton3:82,generalpurposebutton4:83,controller84:84,controller85:85,controller86:86,controller87:87,controller88:88,controller89:89,controller90:90,reverblevel:91,tremololevel:92,choruslevel:93,celestelevel:94,phaserlevel:95,databuttonincrement:96,databuttondecrement:97,nonregisteredparametercoarse:98,nonregisteredparameterfine:99,registeredparametercoarse:100,registeredparameterfine:101,controller102:102,controller103:103,controller104:104,controller105:105,controller106:106,controller107:107,controller108:108,controller109:109,controller110:110,controller111:111,controller112:112,controller113:113,controller114:114,controller115:115,controller116:116,controller117:117,controller118:118,controller119:119,allsoundoff:120,resetallcontrollers:121,localcontrol:122,allnotesoff:123,omnimodeoff:124,omnimodeon:125,monomodeon:126,polymodeon:127}}static get CONTROL_CHANGE_MESSAGES(){return[{number:0,name:`bankselectcoarse`,description:`Bank Select (Coarse)`,position:`msb`},{number:1,name:`modulationwheelcoarse`,description:`Modulation Wheel (Coarse)`,position:`msb`},{number:2,name:`breathcontrollercoarse`,description:`Breath Controller (Coarse)`,position:`msb`},{number:3,name:`controller3`,description:`Undefined`,position:`msb`},{number:4,name:`footcontrollercoarse`,description:`Foot Controller (Coarse)`,position:`msb`},{number:5,name:`portamentotimecoarse`,description:`Portamento Time (Coarse)`,position:`msb`},{number:6,name:`dataentrycoarse`,description:`Data Entry (Coarse)`,position:`msb`},{number:7,name:`volumecoarse`,description:`Channel Volume (Coarse)`,position:`msb`},{number:8,name:`balancecoarse`,description:`Balance (Coarse)`,position:`msb`},{number:9,name:`controller9`,description:`Controller 9 (Coarse)`,position:`msb`},{number:10,name:`pancoarse`,description:`Pan (Coarse)`,position:`msb`},{number:11,name:`expressioncoarse`,description:`Expression Controller (Coarse)`,position:`msb`},{number:12,name:`effectcontrol1coarse`,description:`Effect Control 1 (Coarse)`,position:`msb`},{number:13,name:`effectcontrol2coarse`,description:`Effect Control 2 (Coarse)`,position:`msb`},{number:14,name:`controller14`,description:`Undefined`,position:`msb`},{number:15,name:`controller15`,description:`Undefined`,position:`msb`},{number:16,name:`generalpurposecontroller1`,description:`General Purpose Controller 1 (Coarse)`,position:`msb`},{number:17,name:`generalpurposecontroller2`,description:`General Purpose Controller 2 (Coarse)`,position:`msb`},{number:18,name:`generalpurposecontroller3`,description:`General Purpose Controller 3 (Coarse)`,position:`msb`},{number:19,name:`generalpurposecontroller4`,description:`General Purpose Controller 4 (Coarse)`,position:`msb`},{number:20,name:`controller20`,description:`Undefined`,position:`msb`},{number:21,name:`controller21`,description:`Undefined`,position:`msb`},{number:22,name:`controller22`,description:`Undefined`,position:`msb`},{number:23,name:`controller23`,description:`Undefined`,position:`msb`},{number:24,name:`controller24`,description:`Undefined`,position:`msb`},{number:25,name:`controller25`,description:`Undefined`,position:`msb`},{number:26,name:`controller26`,description:`Undefined`,position:`msb`},{number:27,name:`controller27`,description:`Undefined`,position:`msb`},{number:28,name:`controller28`,description:`Undefined`,position:`msb`},{number:29,name:`controller29`,description:`Undefined`,position:`msb`},{number:30,name:`controller30`,description:`Undefined`,position:`msb`},{number:31,name:`controller31`,description:`Undefined`,position:`msb`},{number:32,name:`bankselectfine`,description:`Bank Select (Fine)`,position:`lsb`},{number:33,name:`modulationwheelfine`,description:`Modulation Wheel (Fine)`,position:`lsb`},{number:34,name:`breathcontrollerfine`,description:`Breath Controller (Fine)`,position:`lsb`},{number:35,name:`controller35`,description:`Undefined`,position:`lsb`},{number:36,name:`footcontrollerfine`,description:`Foot Controller (Fine)`,position:`lsb`},{number:37,name:`portamentotimefine`,description:`Portamento Time (Fine)`,position:`lsb`},{number:38,name:`dataentryfine`,description:`Data Entry (Fine)`,position:`lsb`},{number:39,name:`channelvolumefine`,description:`Channel Volume (Fine)`,position:`lsb`},{number:40,name:`balancefine`,description:`Balance (Fine)`,position:`lsb`},{number:41,name:`controller41`,description:`Undefined`,position:`lsb`},{number:42,name:`panfine`,description:`Pan (Fine)`,position:`lsb`},{number:43,name:`expressionfine`,description:`Expression Controller (Fine)`,position:`lsb`},{number:44,name:`effectcontrol1fine`,description:`Effect control 1 (Fine)`,position:`lsb`},{number:45,name:`effectcontrol2fine`,description:`Effect control 2 (Fine)`,position:`lsb`},{number:46,name:`controller46`,description:`Undefined`,position:`lsb`},{number:47,name:`controller47`,description:`Undefined`,position:`lsb`},{number:48,name:`controller48`,description:`General Purpose Controller 1 (Fine)`,position:`lsb`},{number:49,name:`controller49`,description:`General Purpose Controller 2 (Fine)`,position:`lsb`},{number:50,name:`controller50`,description:`General Purpose Controller 3 (Fine)`,position:`lsb`},{number:51,name:`controller51`,description:`General Purpose Controller 4 (Fine)`,position:`lsb`},{number:52,name:`controller52`,description:`Undefined`,position:`lsb`},{number:53,name:`controller53`,description:`Undefined`,position:`lsb`},{number:54,name:`controller54`,description:`Undefined`,position:`lsb`},{number:55,name:`controller55`,description:`Undefined`,position:`lsb`},{number:56,name:`controller56`,description:`Undefined`,position:`lsb`},{number:57,name:`controller57`,description:`Undefined`,position:`lsb`},{number:58,name:`controller58`,description:`Undefined`,position:`lsb`},{number:59,name:`controller59`,description:`Undefined`,position:`lsb`},{number:60,name:`controller60`,description:`Undefined`,position:`lsb`},{number:61,name:`controller61`,description:`Undefined`,position:`lsb`},{number:62,name:`controller62`,description:`Undefined`,position:`lsb`},{number:63,name:`controller63`,description:`Undefined`,position:`lsb`},{number:64,name:`damperpedal`,description:`Damper Pedal On/Off`},{number:65,name:`portamento`,description:`Portamento On/Off`},{number:66,name:`sostenuto`,description:`Sostenuto On/Off`},{number:67,name:`softpedal`,description:`Soft Pedal On/Off`},{number:68,name:`legatopedal`,description:`Legato Pedal On/Off`},{number:69,name:`hold2`,description:`Hold 2 On/Off`},{number:70,name:`soundvariation`,description:`Sound Variation`,position:`lsb`},{number:71,name:`resonance`,description:`Resonance`,position:`lsb`},{number:72,name:`releasetime`,description:`Release Time`,position:`lsb`},{number:73,name:`attacktime`,description:`Attack Time`,position:`lsb`},{number:74,name:`brightness`,description:`Brightness`,position:`lsb`},{number:75,name:`decaytime`,description:`Decay Time`,position:`lsb`},{number:76,name:`vibratorate`,description:`Vibrato Rate`,position:`lsb`},{number:77,name:`vibratodepth`,description:`Vibrato Depth`,position:`lsb`},{number:78,name:`vibratodelay`,description:`Vibrato Delay`,position:`lsb`},{number:79,name:`controller79`,description:`Undefined`,position:`lsb`},{number:80,name:`generalpurposecontroller5`,description:`General Purpose Controller 5`,position:`lsb`},{number:81,name:`generalpurposecontroller6`,description:`General Purpose Controller 6`,position:`lsb`},{number:82,name:`generalpurposecontroller7`,description:`General Purpose Controller 7`,position:`lsb`},{number:83,name:`generalpurposecontroller8`,description:`General Purpose Controller 8`,position:`lsb`},{number:84,name:`portamentocontrol`,description:`Portamento Control`,position:`lsb`},{number:85,name:`controller85`,description:`Undefined`},{number:86,name:`controller86`,description:`Undefined`},{number:87,name:`controller87`,description:`Undefined`},{number:88,name:`highresolutionvelocityprefix`,description:`High Resolution Velocity Prefix`,position:`lsb`},{number:89,name:`controller89`,description:`Undefined`},{number:90,name:`controller90`,description:`Undefined`},{number:91,name:`effect1depth`,description:`Effects 1 Depth (Reverb Send Level)`},{number:92,name:`effect2depth`,description:`Effects 2 Depth`},{number:93,name:`effect3depth`,description:`Effects 3 Depth (Chorus Send Level)`},{number:94,name:`effect4depth`,description:`Effects 4 Depth`},{number:95,name:`effect5depth`,description:`Effects 5 Depth`},{number:96,name:`dataincrement`,description:`Data Increment`},{number:97,name:`datadecrement`,description:`Data Decrement`},{number:98,name:`nonregisteredparameterfine`,description:`Non-Registered Parameter Number (Fine)`,position:`lsb`},{number:99,name:`nonregisteredparametercoarse`,description:`Non-Registered Parameter Number (Coarse)`,position:`msb`},{number:100,name:`registeredparameterfine`,description:`Registered Parameter Number (Fine)`,position:`lsb`},{number:101,name:`registeredparametercoarse`,description:`Registered Parameter Number (Coarse)`,position:`msb`},{number:102,name:`controller102`,description:`Undefined`},{number:103,name:`controller103`,description:`Undefined`},{number:104,name:`controller104`,description:`Undefined`},{number:105,name:`controller105`,description:`Undefined`},{number:106,name:`controller106`,description:`Undefined`},{number:107,name:`controller107`,description:`Undefined`},{number:108,name:`controller108`,description:`Undefined`},{number:109,name:`controller109`,description:`Undefined`},{number:110,name:`controller110`,description:`Undefined`},{number:111,name:`controller111`,description:`Undefined`},{number:112,name:`controller112`,description:`Undefined`},{number:113,name:`controller113`,description:`Undefined`},{number:114,name:`controller114`,description:`Undefined`},{number:115,name:`controller115`,description:`Undefined`},{number:116,name:`controller116`,description:`Undefined`},{number:117,name:`controller117`,description:`Undefined`},{number:118,name:`controller118`,description:`Undefined`},{number:119,name:`controller119`,description:`Undefined`},{number:120,name:`allsoundoff`,description:`All Sound Off`},{number:121,name:`resetallcontrollers`,description:`Reset All Controllers`},{number:122,name:`localcontrol`,description:`Local Control On/Off`},{number:123,name:`allnotesoff`,description:`All Notes Off`},{number:124,name:`omnimodeoff`,description:`Omni Mode Off`},{number:125,name:`omnimodeon`,description:`Omni Mode On`},{number:126,name:`monomodeon`,description:`Mono Mode On`},{number:127,name:`polymodeon`,description:`Poly Mode On`}]}static get REGISTERED_PARAMETERS(){return{pitchbendrange:[0,0],channelfinetuning:[0,1],channelcoarsetuning:[0,2],tuningprogram:[0,3],tuningbank:[0,4],modulationrange:[0,5],azimuthangle:[61,0],elevationangle:[61,1],gain:[61,2],distanceratio:[61,3],maximumdistance:[61,4],maximumdistancegain:[61,5],referencedistanceratio:[61,6],panspreadangle:[61,7],rollangle:[61,8]}}static get MIDI_REGISTERED_PARAMETERS(){return this.validation&&console.warn(`The MIDI_REGISTERED_PARAMETERS enum has been deprecated. Use the Enumerations.REGISTERED_PARAMETERS enum instead.`),e.MIDI_REGISTERED_PARAMETERS}static get SYSTEM_MESSAGES(){return{sysex:240,timecode:241,songposition:242,songselect:243,tunerequest:246,tuningrequest:246,sysexend:247,clock:248,start:250,continue:251,stop:252,activesensing:254,reset:255,midimessage:0,unknownsystemmessage:-1}}static get MIDI_SYSTEM_MESSAGES(){return this.validation&&console.warn(`The MIDI_SYSTEM_MESSAGES enum has been deprecated. Use the Enumerations.SYSTEM_MESSAGES enum instead.`),e.SYSTEM_MESSAGES}static get CHANNEL_EVENTS(){return`noteoff.controlchange.noteon.keyaftertouch.programchange.channelaftertouch.pitchbend.allnotesoff.allsoundoff.localcontrol.monomode.omnimode.resetallcontrollers.nrpn.nrpn-dataentrycoarse.nrpn-dataentryfine.nrpn-dataincrement.nrpn-datadecrement.rpn.rpn-dataentrycoarse.rpn-dataentryfine.rpn-dataincrement.rpn-datadecrement.nrpn-databuttonincrement.nrpn-databuttondecrement.rpn-databuttonincrement.rpn-databuttondecrement`.split(`.`)}},ys=class{constructor(e,t={}){this.duration=Q.defaults.note.duration,this.attack=Q.defaults.note.attack,this.release=Q.defaults.note.release,t.duration!=null&&(this.duration=t.duration),t.attack!=null&&(this.attack=t.attack),t.rawAttack!=null&&(this.attack=Z.from7bitToFloat(t.rawAttack)),t.release!=null&&(this.release=t.release),t.rawRelease!=null&&(this.release=Z.from7bitToFloat(t.rawRelease)),this.identifier=Number.isInteger(e)?Z.toNoteIdentifier(e):e}get identifier(){return this._name+(this._accidental||``)+this._octave}set identifier(e){let t=Z.getNoteDetails(e);if(Q.validation&&!e)throw Error(`Invalid note identifier`);this._name=t.name,this._accidental=t.accidental,this._octave=t.octave}get name(){return this._name}set name(e){if(Q.validation&&(e=e.toUpperCase(),![`C`,`D`,`E`,`F`,`G`,`A`,`B`].includes(e)))throw Error(`Invalid name value`);this._name=e}get accidental(){return this._accidental}set accidental(e){if(Q.validation&&(e=e.toLowerCase(),![`#`,`##`,`b`,`bb`].includes(e)))throw Error(`Invalid accidental value`);this._accidental=e}get octave(){return this._octave}set octave(e){if(Q.validation&&(e=parseInt(e),isNaN(e)))throw Error(`Invalid octave value`);this._octave=e}get duration(){return this._duration}set duration(e){if(Q.validation&&(e=parseFloat(e),isNaN(e)||e===null||e<0))throw RangeError(`Invalid duration value.`);this._duration=e}get attack(){return this._attack}set attack(e){if(Q.validation&&(e=parseFloat(e),isNaN(e)||!(e>=0&&e<=1)))throw RangeError(`Invalid attack value.`);this._attack=e}get release(){return this._release}set release(e){if(Q.validation&&(e=parseFloat(e),isNaN(e)||!(e>=0&&e<=1)))throw RangeError(`Invalid release value.`);this._release=e}get rawAttack(){return Z.fromFloatTo7Bit(this._attack)}set rawAttack(e){this._attack=Z.from7bitToFloat(e)}get rawRelease(){return Z.fromFloatTo7Bit(this._release)}set rawRelease(e){this._release=Z.from7bitToFloat(e)}get number(){return Z.toNoteNumber(this.identifier)}getOffsetNumber(e=0,t=0){return Q.validation&&(e=parseInt(e)||0,t=parseInt(t)||0),Math.min(Math.max(this.number+e*12+t,0),127)}},Z=class{static toNoteNumber(e,t=0){if(t=t==null?0:parseInt(t),isNaN(t))throw RangeError(`Invalid 'octaveOffset' value`);typeof e!=`string`&&(e=``);let n=this.getNoteDetails(e);if(!n)throw TypeError(`Invalid note identifier`);let r={C:0,D:2,E:4,F:5,G:7,A:9,B:11},i=(n.octave+1+t)*12;if(i+=r[n.name],n.accidental&&(n.accidental.startsWith(`b`)?i-=n.accidental.length:i+=n.accidental.length),i<0||i>127)throw RangeError(`Invalid octaveOffset value`);return i}static getNoteDetails(e){Number.isInteger(e)&&(e=this.toNoteIdentifier(e));let t=e.match(/^([CDEFGAB])(#{0,2}|b{0,2})(-?\d+)$/i);if(!t)throw TypeError(`Invalid note identifier`);let n=t[1].toUpperCase(),r=parseInt(t[3]),i=t[2].toLowerCase();return i=i===``?void 0:i,{accidental:i,identifier:n+(i||``)+r,name:n,octave:r}}static sanitizeChannels(e){let t;if(Q.validation){if(e===`all`)t=[`all`];else if(e===`none`)return[]}return t=Array.isArray(e)?e:[e],t.indexOf(`all`)>-1&&(t=X.MIDI_CHANNEL_NUMBERS),t.map(function(e){return parseInt(e)}).filter(function(e){return e>=1&&e<=16})}static toTimestamp(e){let t=!1,n=parseFloat(e);return!isNaN(n)&&(typeof e==`string`&&e.substring(0,1)===`+`?n>=0&&(t=Q.time+n):n>=0&&(t=n),t)}static guessNoteNumber(e,t){t=parseInt(t)||0;let n=!1;if(Number.isInteger(e)&&e>=0&&e<=127)n=parseInt(e);else if(parseInt(e)>=0&&parseInt(e)<=127)n=parseInt(e);else if(typeof e==`string`||e instanceof String)try{n=this.toNoteNumber(e.trim(),t)}catch{return!1}return n}static toNoteIdentifier(e,t){if(e=parseInt(e),isNaN(e)||e<0||e>127)throw RangeError(`Invalid note number`);if(t=t==null?0:parseInt(t),isNaN(t))throw RangeError(`Invalid octaveOffset value`);let n=[`C`,`C#`,`D`,`D#`,`E`,`F`,`F#`,`G`,`G#`,`A`,`A#`,`B`],r=Math.floor(e/12-1)+t;return n[e%12]+r.toString()}static buildNote(e,t={}){if(t.octaveOffset=parseInt(t.octaveOffset)||0,e instanceof ys)return e;let n=this.guessNoteNumber(e,t.octaveOffset);if(n===!1)throw TypeError(`The input could not be parsed as a note (${e})`);return t.octaveOffset=void 0,new ys(n,t)}static buildNoteArray(e,t={}){let n=[];return Array.isArray(e)||(e=[e]),e.forEach(e=>{n.push(this.buildNote(e,t))}),n}static from7bitToFloat(e){return e===1/0&&(e=127),e=parseInt(e)||0,Math.min(Math.max(e/127,0),1)}static fromFloatTo7Bit(e){return e===1/0&&(e=1),e=parseFloat(e)||0,Math.min(Math.max(Math.round(e*127),0),127)}static fromMsbLsbToFloat(e,t=0){Q.validation&&(e=Math.min(Math.max(parseInt(e)||0,0),127),t=Math.min(Math.max(parseInt(t)||0,0),127));let n=((e<<7)+t)/16383;return Math.min(Math.max(n,0),1)}static fromFloatToMsbLsb(e){Q.validation&&(e=Math.min(Math.max(parseFloat(e)||0,0),1));let t=Math.round(e*16383);return{msb:t>>7,lsb:t&127}}static offsetNumber(e,t=0,n=0){if(Q.validation){if(e=parseInt(e),isNaN(e))throw Error(`Invalid note number`);t=parseInt(t)||0,n=parseInt(n)||0}return Math.min(Math.max(e+t*12+n,0),127)}static getPropertyByValue(e,t){return Object.keys(e).find(n=>e[n]===t)}static getCcNameByNumber(e){if(!(Q.validation&&(e=parseInt(e),!(e>=0&&e<=127))))return X.CONTROL_CHANGE_MESSAGES[e].name}static getCcNumberByName(e){let t=X.CONTROL_CHANGE_MESSAGES.find(t=>t.name===e);return t?t.number:X.MIDI_CONTROL_CHANGE_MESSAGES[e]}static getChannelModeByNumber(e){if(!(e>=120&&e<=127))return!1;for(let t in X.CHANNEL_MODE_MESSAGES)if(X.CHANNEL_MODE_MESSAGES.hasOwnProperty(t)&&e===X.CHANNEL_MODE_MESSAGES[t])return t;return!1}static get isNode(){return typeof process<`u`&&process.versions!=null&&process.versions.node!=null}static get isBrowser(){return typeof window<`u`&&window.document!==void 0}},bs=class extends _s{constructor(e,t){super(),this._output=e,this._number=t,this._octaveOffset=0}destroy(){this._output=null,this._number=null,this._octaveOffset=0,this.removeListener()}send(e,t={time:0}){return this.output.send(e,t),this}sendKeyAftertouch(e,t,n={}){if(Q.validation){if(n.useRawValue&&(n.rawValue=n.useRawValue),isNaN(parseFloat(t)))throw RangeError(`Invalid key aftertouch value.`);if(n.rawValue){if(!(t>=0&&t<=127&&Number.isInteger(t)))throw RangeError(`Key aftertouch raw value must be an integer between 0 and 127.`)}else if(!(t>=0&&t<=1))throw RangeError(`Key aftertouch value must be a float between 0 and 1.`)}n.rawValue||(t=Z.fromFloatTo7Bit(t));let r=Q.octaveOffset+this.output.octaveOffset+this.octaveOffset;return Array.isArray(e)||(e=[e]),Z.buildNoteArray(e).forEach(e=>{this.send([(X.CHANNEL_MESSAGES.keyaftertouch<<4)+(this.number-1),e.getOffsetNumber(r),t],{time:Z.toTimestamp(n.time)})}),this}sendControlChange(e,t,n={}){if(typeof e==`string`&&(e=Z.getCcNumberByName(e)),Array.isArray(t)||(t=[t]),Q.validation){if(e===void 0)throw TypeError(`Control change must be identified with a valid name or an integer between 0 and 127.`);if(!Number.isInteger(e)||!(e>=0&&e<=127))throw TypeError(`Control change number must be an integer between 0 and 127.`);if(t=t.map(e=>{let t=Math.min(Math.max(parseInt(e),0),127);if(isNaN(t))throw TypeError(`Values must be integers between 0 and 127`);return t}),t.length===2&&e>=32)throw TypeError(`To use a value array, the controller must be between 0 and 31`)}return t.forEach((r,i)=>{this.send([(X.CHANNEL_MESSAGES.controlchange<<4)+(this.number-1),e+i*32,t[i]],{time:Z.toTimestamp(n.time)})}),this}_selectNonRegisteredParameter(e,t={}){return this.sendControlChange(99,e[0],t),this.sendControlChange(98,e[1],t),this}_deselectRegisteredParameter(e={}){return this.sendControlChange(101,127,e),this.sendControlChange(100,127,e),this}_deselectNonRegisteredParameter(e={}){return this.sendControlChange(101,127,e),this.sendControlChange(100,127,e),this}_selectRegisteredParameter(e,t={}){return this.sendControlChange(101,e[0],t),this.sendControlChange(100,e[1],t),this}_setCurrentParameter(e,t={}){return e=[].concat(e),this.sendControlChange(6,e[0],t),e.length<2||this.sendControlChange(38,e[1],t),this}sendRpnDecrement(e,t={}){if(Array.isArray(e)||(e=X.REGISTERED_PARAMETERS[e]),Q.validation){if(e===void 0)throw TypeError(`The specified registered parameter is invalid.`);let t=!1;if(Object.getOwnPropertyNames(X.REGISTERED_PARAMETERS).forEach(n=>{X.REGISTERED_PARAMETERS[n][0]===e[0]&&X.REGISTERED_PARAMETERS[n][1]===e[1]&&(t=!0)}),!t)throw TypeError(`The specified registered parameter is invalid.`)}return this._selectRegisteredParameter(e,t),this.sendControlChange(97,0,t),this._deselectRegisteredParameter(t),this}sendRpnIncrement(e,t={}){if(Array.isArray(e)||(e=X.REGISTERED_PARAMETERS[e]),Q.validation){if(e===void 0)throw TypeError(`The specified registered parameter is invalid.`);let t=!1;if(Object.getOwnPropertyNames(X.REGISTERED_PARAMETERS).forEach(n=>{X.REGISTERED_PARAMETERS[n][0]===e[0]&&X.REGISTERED_PARAMETERS[n][1]===e[1]&&(t=!0)}),!t)throw TypeError(`The specified registered parameter is invalid.`)}return this._selectRegisteredParameter(e,t),this.sendControlChange(96,0,t),this._deselectRegisteredParameter(t),this}playNote(e,t={}){this.sendNoteOn(e,t);let n=Array.isArray(e)?e:[e];for(let e of n)if(parseInt(e.duration)>0){let n={time:(Z.toTimestamp(t.time)||Q.time)+parseInt(e.duration),release:e.release,rawRelease:e.rawRelease};this.sendNoteOff(e,n)}else if(parseInt(t.duration)>0){let n={time:(Z.toTimestamp(t.time)||Q.time)+parseInt(t.duration),release:t.release,rawRelease:t.rawRelease};this.sendNoteOff(e,n)}return this}sendNoteOff(e,t={}){if(Q.validation){if(t.rawRelease!=null&&!(t.rawRelease>=0&&t.rawRelease<=127))throw RangeError(`The 'rawRelease' option must be an integer between 0 and 127`);if(t.release!=null&&!(t.release>=0&&t.release<=1))throw RangeError(`The 'release' option must be an number between 0 and 1`);t.rawVelocity&&(t.rawRelease=t.velocity,console.warn(`The 'rawVelocity' option is deprecated. Use 'rawRelease' instead.`)),t.velocity&&(t.release=t.velocity,console.warn(`The 'velocity' option is deprecated. Use 'attack' instead.`))}let n=64;t.rawRelease==null?isNaN(t.release)||(n=Math.round(t.release*127)):n=t.rawRelease;let r=Q.octaveOffset+this.output.octaveOffset+this.octaveOffset;return Z.buildNoteArray(e,{rawRelease:parseInt(n)}).forEach(e=>{this.send([(X.CHANNEL_MESSAGES.noteoff<<4)+(this.number-1),e.getOffsetNumber(r),e.rawRelease],{time:Z.toTimestamp(t.time)})}),this}stopNote(e,t={}){return this.sendNoteOff(e,t)}sendNoteOn(e,t={}){if(Q.validation){if(t.rawAttack!=null&&!(t.rawAttack>=0&&t.rawAttack<=127))throw RangeError(`The 'rawAttack' option must be an integer between 0 and 127`);if(t.attack!=null&&!(t.attack>=0&&t.attack<=1))throw RangeError(`The 'attack' option must be an number between 0 and 1`);t.rawVelocity&&(t.rawAttack=t.velocity,t.rawRelease=t.release,console.warn(`The 'rawVelocity' option is deprecated. Use 'rawAttack' or 'rawRelease'.`)),t.velocity&&(t.attack=t.velocity,console.warn(`The 'velocity' option is deprecated. Use 'attack' instead.`))}let n=64;t.rawAttack==null?isNaN(t.attack)||(n=Math.round(t.attack*127)):n=t.rawAttack;let r=Q.octaveOffset+this.output.octaveOffset+this.octaveOffset;return Z.buildNoteArray(e,{rawAttack:n}).forEach(e=>{this.send([(X.CHANNEL_MESSAGES.noteon<<4)+(this.number-1),e.getOffsetNumber(r),e.rawAttack],{time:Z.toTimestamp(t.time)})}),this}sendChannelMode(e,t=0,n={}){if(typeof e==`string`&&(e=X.CHANNEL_MODE_MESSAGES[e]),Q.validation){if(e===void 0)throw TypeError(`Invalid channel mode message name or number.`);if(isNaN(e)||!(e>=120&&e<=127))throw TypeError(`Invalid channel mode message number.`);if(isNaN(parseInt(t))||t<0||t>127)throw RangeError(`Value must be an integer between 0 and 127.`)}return this.send([(X.CHANNEL_MESSAGES.controlchange<<4)+(this.number-1),e,t],{time:Z.toTimestamp(n.time)}),this}sendOmniMode(e,t={}){return e===void 0||e?this.sendChannelMode(`omnimodeon`,0,t):this.sendChannelMode(`omnimodeoff`,0,t),this}sendChannelAftertouch(e,t={}){if(Q.validation){if(isNaN(parseFloat(e)))throw RangeError(`Invalid channel aftertouch value.`);if(t.rawValue){if(!(e>=0&&e<=127&&Number.isInteger(e)))throw RangeError(`Channel aftertouch raw value must be an integer between 0 and 127.`)}else if(!(e>=0&&e<=1))throw RangeError(`Channel aftertouch value must be a float between 0 and 1.`)}return t.rawValue||(e=Z.fromFloatTo7Bit(e)),this.send([(X.CHANNEL_MESSAGES.channelaftertouch<<4)+(this.number-1),Math.round(e)],{time:Z.toTimestamp(t.time)}),this}sendMasterTuning(e,t={}){if(e=parseFloat(e)||0,Q.validation&&!(e>-65&&e<64))throw RangeError(`The value must be a decimal number larger than -65 and smaller than 64.`);let n=Math.floor(e)+64,r=e-Math.floor(e);r=Math.round((r+1)/2*16383);let i=r>>7&127,a=r&127;return this.sendRpnValue(`channelcoarsetuning`,n,t),this.sendRpnValue(`channelfinetuning`,[i,a],t),this}sendModulationRange(e,t,n={}){if(Q.validation){if(!Number.isInteger(e)||!(e>=0&&e<=127))throw RangeError(`The semitones value must be an integer between 0 and 127.`);if(t!=null&&(!Number.isInteger(t)||!(t>=0&&t<=127)))throw RangeError(`If specified, the cents value must be an integer between 0 and 127.`)}return t>=0&&t<=127||(t=0),this.sendRpnValue(`modulationrange`,[e,t],n),this}sendNrpnValue(e,t,n={}){if(t=[].concat(t),Q.validation){if(!Array.isArray(e)||!Number.isInteger(e[0])||!Number.isInteger(e[1]))throw TypeError(`The specified NRPN is invalid.`);if(!(e[0]>=0&&e[0]<=127))throw RangeError(`The first byte of the NRPN must be between 0 and 127.`);if(!(e[1]>=0&&e[1]<=127))throw RangeError(`The second byte of the NRPN must be between 0 and 127.`);t.forEach(e=>{if(!(e>=0&&e<=127))throw RangeError(`The data bytes of the NRPN must be between 0 and 127.`)})}return this._selectNonRegisteredParameter(e,n),this._setCurrentParameter(t,n),this._deselectNonRegisteredParameter(n),this}sendPitchBend(e,t={}){if(Q.validation){if(t.rawValue&&Array.isArray(e)){if(!(e[0]>=0&&e[0]<=127))throw RangeError(`The pitch bend MSB must be an integer between 0 and 127.`);if(!(e[1]>=0&&e[1]<=127))throw RangeError(`The pitch bend LSB must be an integer between 0 and 127.`)}else if(t.rawValue&&!Array.isArray(e)){if(!(e>=0&&e<=127))throw RangeError(`The pitch bend MSB must be an integer between 0 and 127.`)}else{if(isNaN(e)||e===null)throw RangeError(`Invalid pitch bend value.`);if(!(e>=-1&&e<=1))throw RangeError(`The pitch bend value must be a float between -1 and 1.`)}}let n=0,r=0;if(t.rawValue&&Array.isArray(e))n=e[0],r=e[1];else if(t.rawValue&&!Array.isArray(e))n=e;else{let t=Z.fromFloatToMsbLsb((e+1)/2);n=t.msb,r=t.lsb}return this.send([(X.CHANNEL_MESSAGES.pitchbend<<4)+(this.number-1),r,n],{time:Z.toTimestamp(t.time)}),this}sendPitchBendRange(e,t,n={}){if(Q.validation){if(!Number.isInteger(e)||!(e>=0&&e<=127))throw RangeError(`The semitones value must be an integer between 0 and 127.`);if(!Number.isInteger(t)||!(t>=0&&t<=127))throw RangeError(`The cents value must be an integer between 0 and 127.`)}return this.sendRpnValue(`pitchbendrange`,[e,t],n),this}sendProgramChange(e,t={}){if(e=parseInt(e)||0,Q.validation&&!(e>=0&&e<=127))throw RangeError(`The program number must be between 0 and 127.`);return this.send([(X.CHANNEL_MESSAGES.programchange<<4)+(this.number-1),e],{time:Z.toTimestamp(t.time)}),this}sendRpnValue(e,t,n={}){if(Array.isArray(e)||(e=X.REGISTERED_PARAMETERS[e]),Q.validation){if(!Number.isInteger(e[0])||!Number.isInteger(e[1]))throw TypeError(`The specified NRPN is invalid.`);if(!(e[0]>=0&&e[0]<=127))throw RangeError(`The first byte of the RPN must be between 0 and 127.`);if(!(e[1]>=0&&e[1]<=127))throw RangeError(`The second byte of the RPN must be between 0 and 127.`);[].concat(t).forEach(e=>{if(!(e>=0&&e<=127))throw RangeError(`The data bytes of the RPN must be between 0 and 127.`)})}return this._selectRegisteredParameter(e,n),this._setCurrentParameter(t,n),this._deselectRegisteredParameter(n),this}sendTuningBank(e,t={}){if(Q.validation&&(!Number.isInteger(e)||!(e>=0&&e<=127)))throw RangeError(`The tuning bank number must be between 0 and 127.`);return this.sendRpnValue(`tuningbank`,e,t),this}sendTuningProgram(e,t={}){if(Q.validation&&(!Number.isInteger(e)||!(e>=0&&e<=127)))throw RangeError(`The tuning program number must be between 0 and 127.`);return this.sendRpnValue(`tuningprogram`,e,t),this}sendLocalControl(e,t={}){return e?this.sendChannelMode(`localcontrol`,127,t):this.sendChannelMode(`localcontrol`,0,t)}sendAllNotesOff(e={}){return this.sendChannelMode(`allnotesoff`,0,e)}sendAllSoundOff(e={}){return this.sendChannelMode(`allsoundoff`,0,e)}sendResetAllControllers(e={}){return this.sendChannelMode(`resetallcontrollers`,0,e)}sendPolyphonicMode(e,t={}){return e===`mono`?this.sendChannelMode(`monomodeon`,0,t):this.sendChannelMode(`polymodeon`,0,t)}get octaveOffset(){return this._octaveOffset}set octaveOffset(e){if(this.validation&&(e=parseInt(e),isNaN(e)))throw TypeError(`The 'octaveOffset' property must be an integer.`);this._octaveOffset=e}get output(){return this._output}get number(){return this._number}},xs=class extends _s{constructor(e){super(),this._midiOutput=e,this._octaveOffset=0,this.channels=[];for(let e=1;e<=16;e++)this.channels[e]=new bs(this,e);this._midiOutput.onstatechange=this._onStateChange.bind(this)}async destroy(){this.removeListener(),this.channels.forEach(e=>e.destroy()),this.channels=[],this._midiOutput&&(this._midiOutput.onstatechange=null),await this.close(),this._midiOutput=null}_onStateChange(e){let t={timestamp:Q.time};e.port.connection===`open`?(t.type=`opened`,t.target=this,t.port=t.target,this.emit(`opened`,t)):e.port.connection===`closed`&&e.port.state===`connected`?(t.type=`closed`,t.target=this,t.port=t.target,this.emit(`closed`,t)):e.port.connection===`closed`&&e.port.state===`disconnected`?(t.type=`disconnected`,t.port={connection:e.port.connection,id:e.port.id,manufacturer:e.port.manufacturer,name:e.port.name,state:e.port.state,type:e.port.type},this.emit(`disconnected`,t)):e.port.connection===`pending`&&e.port.state===`disconnected`||console.warn(`This statechange event was not caught:`,e.port.connection,e.port.state)}async open(){try{return await this._midiOutput.open(),Promise.resolve(this)}catch(e){return Promise.reject(e)}}async close(){this._midiOutput?await this._midiOutput.close():await Promise.resolve()}send(e,t={time:0},n=0){if(e instanceof ws&&(e=Z.isNode?e.data:e.rawData),e instanceof Uint8Array&&Z.isNode&&(e=Array.from(e)),Q.validation){if(!Array.isArray(e)&&!(e instanceof Uint8Array)&&(e=[e],Array.isArray(t)&&(e=e.concat(t)),t=isNaN(n)?{time:0}:{time:n}),!(parseInt(e[0])>=128&&parseInt(e[0])<=255))throw RangeError(`The first byte (status) must be an integer between 128 and 255.`);e.slice(1).forEach(e=>{if(e=parseInt(e),!(e>=0&&e<=255))throw RangeError(`Data bytes must be integers between 0 and 255.`)}),t||={time:0}}return this._midiOutput.send(e,Z.toTimestamp(t.time)),this}sendSysex(e,t=[],n={}){if(e=[].concat(e),t instanceof Uint8Array){let r=new Uint8Array(1+e.length+t.length+1);r[0]=X.SYSTEM_MESSAGES.sysex,r.set(Uint8Array.from(e),1),r.set(t,1+e.length),r[r.length-1]=X.SYSTEM_MESSAGES.sysexend,this.send(r,{time:n.time})}else{let r=e.concat(t,X.SYSTEM_MESSAGES.sysexend);this.send([X.SYSTEM_MESSAGES.sysex].concat(r),{time:n.time})}return this}clear(){return this._midiOutput.clear?this._midiOutput.clear():Q.validation&&console.warn(`The 'clear()' method has not yet been implemented in your environment.`),this}sendTimecodeQuarterFrame(e,t={}){if(Q.validation&&(e=parseInt(e),isNaN(e)||!(e>=0&&e<=127)))throw RangeError(`The value must be an integer between 0 and 127.`);return this.send([X.SYSTEM_MESSAGES.timecode,e],{time:t.time}),this}sendSongPosition(e=0,t={}){e=Math.floor(e)||0;var n=e>>7&127,r=e&127;return this.send([X.SYSTEM_MESSAGES.songposition,n,r],{time:t.time}),this}sendSongSelect(e=0,t={}){if(Q.validation&&(e=parseInt(e),isNaN(e)||!(e>=0&&e<=127)))throw RangeError(`The program value must be between 0 and 127`);return this.send([X.SYSTEM_MESSAGES.songselect,e],{time:t.time}),this}sendTuneRequest(e={}){return this.send([X.SYSTEM_MESSAGES.tunerequest],{time:e.time}),this}sendClock(e={}){return this.send([X.SYSTEM_MESSAGES.clock],{time:e.time}),this}sendStart(e={}){return this.send([X.SYSTEM_MESSAGES.start],{time:e.time}),this}sendContinue(e={}){return this.send([X.SYSTEM_MESSAGES.continue],{time:e.time}),this}sendStop(e={}){return this.send([X.SYSTEM_MESSAGES.stop],{time:e.time}),this}sendActiveSensing(e={}){return this.send([X.SYSTEM_MESSAGES.activesensing],{time:e.time}),this}sendReset(e={}){return this.send([X.SYSTEM_MESSAGES.reset],{time:e.time}),this}sendTuningRequest(e={}){return Q.validation&&console.warn(`The sendTuningRequest() method has been deprecated. Use sendTuningRequest() instead.`),this.sendTuneRequest(e)}sendKeyAftertouch(e,t,n={}){return n.channels??=X.MIDI_CHANNEL_NUMBERS,Z.sanitizeChannels(n.channels).forEach(r=>{this.channels[r].sendKeyAftertouch(e,t,n)}),this}sendControlChange(e,t,n={},r={}){if(Q.validation&&(Array.isArray(n)||Number.isInteger(n)||n===`all`)){let e=n;n=r,n.channels=e,n.channels===`all`&&(n.channels=X.MIDI_CHANNEL_NUMBERS)}return n.channels??(n.channels=X.MIDI_CHANNEL_NUMBERS),Z.sanitizeChannels(n.channels).forEach(r=>{this.channels[r].sendControlChange(e,t,n)}),this}sendPitchBendRange(e=0,t=0,n={}){return n.channels??=X.MIDI_CHANNEL_NUMBERS,Z.sanitizeChannels(n.channels).forEach(r=>{this.channels[r].sendPitchBendRange(e,t,n)}),this}setPitchBendRange(e=0,t=0,n=`all`,r={}){return Q.validation&&(console.warn(`The setPitchBendRange() method is deprecated. Use sendPitchBendRange() instead.`),r.channels=n,r.channels===`all`&&(r.channels=X.MIDI_CHANNEL_NUMBERS)),this.sendPitchBendRange(e,t,r)}sendRpnValue(e,t,n={}){return n.channels??=X.MIDI_CHANNEL_NUMBERS,Z.sanitizeChannels(n.channels).forEach(r=>{this.channels[r].sendRpnValue(e,t,n)}),this}setRegisteredParameter(e,t=[],n=`all`,r={}){return Q.validation&&(console.warn(`The setRegisteredParameter() method is deprecated. Use sendRpnValue() instead.`),r.channels=n,r.channels===`all`&&(r.channels=X.MIDI_CHANNEL_NUMBERS)),this.sendRpnValue(e,t,r)}sendChannelAftertouch(e,t={},n={}){if(Q.validation&&(Array.isArray(t)||Number.isInteger(t)||t===`all`)){let e=t;t=n,t.channels=e,t.channels===`all`&&(t.channels=X.MIDI_CHANNEL_NUMBERS)}return t.channels??(t.channels=X.MIDI_CHANNEL_NUMBERS),Z.sanitizeChannels(t.channels).forEach(n=>{this.channels[n].sendChannelAftertouch(e,t)}),this}sendPitchBend(e,t={},n={}){if(Q.validation&&(Array.isArray(t)||Number.isInteger(t)||t===`all`)){let e=t;t=n,t.channels=e,t.channels===`all`&&(t.channels=X.MIDI_CHANNEL_NUMBERS)}return t.channels??(t.channels=X.MIDI_CHANNEL_NUMBERS),Z.sanitizeChannels(t.channels).forEach(n=>{this.channels[n].sendPitchBend(e,t)}),this}sendProgramChange(e=0,t={},n={}){if(Q.validation&&(Array.isArray(t)||Number.isInteger(t)||t===`all`)){let e=t;t=n,t.channels=e,t.channels===`all`&&(t.channels=X.MIDI_CHANNEL_NUMBERS)}return t.channels??(t.channels=X.MIDI_CHANNEL_NUMBERS),Z.sanitizeChannels(t.channels).forEach(n=>{this.channels[n].sendProgramChange(e,t)}),this}sendModulationRange(e,t,n={}){return n.channels??=X.MIDI_CHANNEL_NUMBERS,Z.sanitizeChannels(n.channels).forEach(r=>{this.channels[r].sendModulationRange(e,t,n)}),this}setModulationRange(e=0,t=0,n=`all`,r={}){return Q.validation&&(console.warn(`The setModulationRange() method is deprecated. Use sendModulationRange() instead.`),r.channels=n,r.channels===`all`&&(r.channels=X.MIDI_CHANNEL_NUMBERS)),this.sendModulationRange(e,t,r)}sendMasterTuning(e,t={}){return t.channels??=X.MIDI_CHANNEL_NUMBERS,Z.sanitizeChannels(t.channels).forEach(n=>{this.channels[n].sendMasterTuning(e,t)}),this}setMasterTuning(e,t={},n={}){return Q.validation&&(console.warn(`The setMasterTuning() method is deprecated. Use sendMasterTuning() instead.`),n.channels=t,n.channels===`all`&&(n.channels=X.MIDI_CHANNEL_NUMBERS)),this.sendMasterTuning(e,n)}sendTuningProgram(e,t={}){return t.channels??=X.MIDI_CHANNEL_NUMBERS,Z.sanitizeChannels(t.channels).forEach(n=>{this.channels[n].sendTuningProgram(e,t)}),this}setTuningProgram(e,t=`all`,n={}){return Q.validation&&(console.warn(`The setTuningProgram() method is deprecated. Use sendTuningProgram() instead.`),n.channels=t,n.channels===`all`&&(n.channels=X.MIDI_CHANNEL_NUMBERS)),this.sendTuningProgram(e,n)}sendTuningBank(e=0,t={}){return t.channels??=X.MIDI_CHANNEL_NUMBERS,Z.sanitizeChannels(t.channels).forEach(n=>{this.channels[n].sendTuningBank(e,t)}),this}setTuningBank(e,t=`all`,n={}){return Q.validation&&(console.warn(`The setTuningBank() method is deprecated. Use sendTuningBank() instead.`),n.channels=t,n.channels===`all`&&(n.channels=X.MIDI_CHANNEL_NUMBERS)),this.sendTuningBank(e,n)}sendChannelMode(e,t=0,n={},r={}){if(Q.validation&&(Array.isArray(n)||Number.isInteger(n)||n===`all`)){let e=n;n=r,n.channels=e,n.channels===`all`&&(n.channels=X.MIDI_CHANNEL_NUMBERS)}return n.channels??(n.channels=X.MIDI_CHANNEL_NUMBERS),Z.sanitizeChannels(n.channels).forEach(r=>{this.channels[r].sendChannelMode(e,t,n)}),this}sendAllSoundOff(e={}){return e.channels??=X.MIDI_CHANNEL_NUMBERS,Z.sanitizeChannels(e.channels).forEach(t=>{this.channels[t].sendAllSoundOff(e)}),this}sendAllNotesOff(e={}){return e.channels??=X.MIDI_CHANNEL_NUMBERS,Z.sanitizeChannels(e.channels).forEach(t=>{this.channels[t].sendAllNotesOff(e)}),this}sendResetAllControllers(e={},t={}){if(Q.validation&&(Array.isArray(e)||Number.isInteger(e)||e===`all`)){let n=e;e=t,e.channels=n,e.channels===`all`&&(e.channels=X.MIDI_CHANNEL_NUMBERS)}return e.channels??(e.channels=X.MIDI_CHANNEL_NUMBERS),Z.sanitizeChannels(e.channels).forEach(t=>{this.channels[t].sendResetAllControllers(e)}),this}sendPolyphonicMode(e,t={},n={}){if(Q.validation&&(Array.isArray(t)||Number.isInteger(t)||t===`all`)){let e=t;t=n,t.channels=e,t.channels===`all`&&(t.channels=X.MIDI_CHANNEL_NUMBERS)}return t.channels??(t.channels=X.MIDI_CHANNEL_NUMBERS),Z.sanitizeChannels(t.channels).forEach(n=>{this.channels[n].sendPolyphonicMode(e,t)}),this}sendLocalControl(e,t={},n={}){if(Q.validation&&(Array.isArray(t)||Number.isInteger(t)||t===`all`)){let e=t;t=n,t.channels=e,t.channels===`all`&&(t.channels=X.MIDI_CHANNEL_NUMBERS)}return t.channels??(t.channels=X.MIDI_CHANNEL_NUMBERS),Z.sanitizeChannels(t.channels).forEach(n=>{this.channels[n].sendLocalControl(e,t)}),this}sendOmniMode(e,t={},n={}){if(Q.validation&&(Array.isArray(t)||Number.isInteger(t)||t===`all`)){let e=t;t=n,t.channels=e,t.channels===`all`&&(t.channels=X.MIDI_CHANNEL_NUMBERS)}return t.channels??(t.channels=X.MIDI_CHANNEL_NUMBERS),Z.sanitizeChannels(t.channels).forEach(n=>{this.channels[n].sendOmniMode(e,t)}),this}sendNrpnValue(e,t,n={}){return n.channels??=X.MIDI_CHANNEL_NUMBERS,Z.sanitizeChannels(n.channels).forEach(r=>{this.channels[r].sendNrpnValue(e,t,n)}),this}setNonRegisteredParameter(e,t=[],n=`all`,r={}){return Q.validation&&(console.warn(`The setNonRegisteredParameter() method is deprecated. Use sendNrpnValue() instead.`),r.channels=n,r.channels===`all`&&(r.channels=X.MIDI_CHANNEL_NUMBERS)),this.sendNrpnValue(e,t,r)}sendRpnIncrement(e,t={}){return t.channels??=X.MIDI_CHANNEL_NUMBERS,Z.sanitizeChannels(t.channels).forEach(n=>{this.channels[n].sendRpnIncrement(e,t)}),this}incrementRegisteredParameter(e,t=`all`,n={}){return Q.validation&&(console.warn(`The incrementRegisteredParameter() method is deprecated. Use sendRpnIncrement() instead.`),n.channels=t,n.channels===`all`&&(n.channels=X.MIDI_CHANNEL_NUMBERS)),this.sendRpnIncrement(e,n)}sendRpnDecrement(e,t={}){return t.channels??=X.MIDI_CHANNEL_NUMBERS,Z.sanitizeChannels(t.channels).forEach(n=>{this.channels[n].sendRpnDecrement(e,t)}),this}decrementRegisteredParameter(e,t=`all`,n={}){return Q.validation&&(console.warn(`The decrementRegisteredParameter() method is deprecated. Use sendRpnDecrement() instead.`),n.channels=t,n.channels===`all`&&(n.channels=X.MIDI_CHANNEL_NUMBERS)),this.sendRpnDecrement(e,n)}sendNoteOff(e,t={},n={}){if(Q.validation&&(Array.isArray(t)||Number.isInteger(t)||t===`all`)){let e=t;t=n,t.channels=e,t.channels===`all`&&(t.channels=X.MIDI_CHANNEL_NUMBERS)}return t.channels??(t.channels=X.MIDI_CHANNEL_NUMBERS),Z.sanitizeChannels(t.channels).forEach(n=>{this.channels[n].sendNoteOff(e,t)}),this}stopNote(e,t){return this.sendNoteOff(e,t)}playNote(e,t={},n={}){if(Q.validation&&(t.rawVelocity&&console.warn(`The 'rawVelocity' option is deprecated. Use 'rawAttack' instead.`),t.velocity&&console.warn(`The 'velocity' option is deprecated. Use 'velocity' instead.`),Array.isArray(t)||Number.isInteger(t)||t===`all`)){let e=t;t=n,t.channels=e,t.channels===`all`&&(t.channels=X.MIDI_CHANNEL_NUMBERS)}return t.channels??(t.channels=X.MIDI_CHANNEL_NUMBERS),Z.sanitizeChannels(t.channels).forEach(n=>{this.channels[n].playNote(e,t)}),this}sendNoteOn(e,t={},n={}){if(Q.validation&&(Array.isArray(t)||Number.isInteger(t)||t===`all`)){let e=t;t=n,t.channels=e,t.channels===`all`&&(t.channels=X.MIDI_CHANNEL_NUMBERS)}return t.channels??(t.channels=X.MIDI_CHANNEL_NUMBERS),Z.sanitizeChannels(t.channels).forEach(n=>{this.channels[n].sendNoteOn(e,t)}),this}get name(){return this._midiOutput.name}get id(){return this._midiOutput.id}get connection(){return this._midiOutput.connection}get manufacturer(){return this._midiOutput.manufacturer}get state(){return this._midiOutput.state}get type(){return this._midiOutput.type}get octaveOffset(){return this._octaveOffset}set octaveOffset(e){if(this.validation&&(e=parseInt(e),isNaN(e)))throw TypeError(`The 'octaveOffset' property must be an integer.`);this._octaveOffset=e}},Ss=class{constructor(e=[],t={}){this.destinations=[],this.types=[...Object.keys(X.SYSTEM_MESSAGES),...Object.keys(X.CHANNEL_MESSAGES)],this.channels=X.MIDI_CHANNEL_NUMBERS,this.suspended=!1,Array.isArray(e)||(e=[e]),t.types&&!Array.isArray(t.types)&&(t.types=[t.types]),t.channels&&!Array.isArray(t.channels)&&(t.channels=[t.channels]),Q.validation&&(e.forEach(e=>{if(!(e instanceof xs))throw TypeError(`Destinations must be of type 'Output'.`)}),t.types!==void 0&&t.types.forEach(e=>{if(!X.SYSTEM_MESSAGES.hasOwnProperty(e)&&!X.CHANNEL_MESSAGES.hasOwnProperty(e))throw TypeError(`Type must be a valid message type.`)}),t.channels!==void 0&&t.channels.forEach(e=>{if(!X.MIDI_CHANNEL_NUMBERS.includes(e))throw TypeError(`MIDI channel must be between 1 and 16.`)})),this.destinations=e,t.types&&(this.types=t.types),t.channels&&(this.channels=t.channels)}forward(e){this.suspended||this.types.includes(e.type)&&(!e.channel||this.channels.includes(e.channel))&&this.destinations.forEach(t=>{(!Q.validation||t instanceof xs)&&t.send(e)})}},Cs=class extends _s{constructor(e,t){super(),this._input=e,this._number=t,this._octaveOffset=0,this._nrpnBuffer=[],this._rpnBuffer=[],this.parameterNumberEventsEnabled=!0,this.notesState=Array(128).fill(!1)}destroy(){this._input=null,this._number=null,this._octaveOffset=0,this._nrpnBuffer=[],this.notesState=Array(128).fill(!1),this.parameterNumberEventsEnabled=!1,this.removeListener()}_processMidiMessageEvent(e){let t=Object.assign({},e);t.port=this.input,t.target=this,t.type=`midimessage`,this.emit(t.type,t),this._parseEventForStandardMessages(t)}_parseEventForStandardMessages(e){let t=Object.assign({},e);t.type=t.message.type||`unknownmessage`;let n=e.message.dataBytes[0],r=e.message.dataBytes[1];if(t.type===`noteoff`||t.type===`noteon`&&r===0)this.notesState[n]=!1,t.type=`noteoff`,t.note=new ys(Z.offsetNumber(n,this.octaveOffset+this.input.octaveOffset+Q.octaveOffset),{rawAttack:0,rawRelease:r}),t.value=Z.from7bitToFloat(r),t.rawValue=r,t.velocity=t.note.release,t.rawVelocity=t.note.rawRelease;else if(t.type===`noteon`)this.notesState[n]=!0,t.note=new ys(Z.offsetNumber(n,this.octaveOffset+this.input.octaveOffset+Q.octaveOffset),{rawAttack:r}),t.value=Z.from7bitToFloat(r),t.rawValue=r,t.velocity=t.note.attack,t.rawVelocity=t.note.rawAttack;else if(t.type===`keyaftertouch`)t.note=new ys(Z.offsetNumber(n,this.octaveOffset+this.input.octaveOffset+Q.octaveOffset)),t.value=Z.from7bitToFloat(r),t.rawValue=r,t.identifier=t.note.identifier,t.key=t.note.number,t.rawKey=n;else if(t.type===`controlchange`){t.controller={number:n,name:X.CONTROL_CHANGE_MESSAGES[n].name,description:X.CONTROL_CHANGE_MESSAGES[n].description,position:X.CONTROL_CHANGE_MESSAGES[n].position},t.subtype=t.controller.name||`controller`+n,t.value=Z.from7bitToFloat(r),t.rawValue=r;let e=Object.assign({},t);e.type=`${t.type}-controller${n}`,delete e.subtype,this.emit(e.type,e);let i=Object.assign({},t);i.type=`${t.type}-`+X.CONTROL_CHANGE_MESSAGES[n].name,delete i.subtype,i.type.indexOf(`controller`)!==0&&this.emit(i.type,i),t.message.dataBytes[0]>=120&&this._parseChannelModeMessage(t),this.parameterNumberEventsEnabled&&this._isRpnOrNrpnController(t.message.dataBytes[0])&&this._parseEventForParameterNumber(t)}else t.type===`programchange`?(t.value=n,t.rawValue=t.value):t.type===`channelaftertouch`?(t.value=Z.from7bitToFloat(n),t.rawValue=n):t.type===`pitchbend`?(t.value=((r<<7)+n-8192)/8192,t.rawValue=(r<<7)+n):t.type=`unknownmessage`;this.emit(t.type,t)}_parseChannelModeMessage(e){let t=Object.assign({},e);t.type=t.controller.name,t.type===`localcontrol`&&(t.value=t.message.data[2]===127,t.rawValue=t.message.data[2]),t.type===`omnimodeon`?(t.type=`omnimode`,t.value=!0,t.rawValue=t.message.data[2]):t.type===`omnimodeoff`&&(t.type=`omnimode`,t.value=!1,t.rawValue=t.message.data[2]),t.type===`monomodeon`?(t.type=`monomode`,t.value=!0,t.rawValue=t.message.data[2]):t.type===`polymodeon`&&(t.type=`monomode`,t.value=!1,t.rawValue=t.message.data[2]),this.emit(t.type,t)}_parseEventForParameterNumber(e){let t=e.message.dataBytes[0],n=e.message.dataBytes[1];t===99||t===101?(this._nrpnBuffer=[],this._rpnBuffer=[],t===99?this._nrpnBuffer=[e.message]:n!==127&&(this._rpnBuffer=[e.message])):t===98||t===100?t===98?(this._rpnBuffer=[],this._nrpnBuffer.length===1?this._nrpnBuffer.push(e.message):this._nrpnBuffer=[]):(this._nrpnBuffer=[],this._rpnBuffer.length===1&&n!==127?this._rpnBuffer.push(e.message):this._rpnBuffer=[]):(t===6||t===38||t===96||t===97)&&(this._rpnBuffer.length===2?this._dispatchParameterNumberEvent(`rpn`,this._rpnBuffer[0].dataBytes[1],this._rpnBuffer[1].dataBytes[1],e):this._nrpnBuffer.length===2?this._dispatchParameterNumberEvent(`nrpn`,this._nrpnBuffer[0].dataBytes[1],this._nrpnBuffer[1].dataBytes[1],e):(this._nrpnBuffer=[],this._rpnBuffer=[]))}_isRpnOrNrpnController(e){return e===6||e===38||e===96||e===97||e===98||e===99||e===100||e===101}_dispatchParameterNumberEvent(e,t,n,r){e=e===`nrpn`?`nrpn`:`rpn`;let i={target:r.target,timestamp:r.timestamp,message:r.message,parameterMsb:t,parameterLsb:n,value:Z.from7bitToFloat(r.message.dataBytes[1]),rawValue:r.message.dataBytes[1]};i.parameter=e===`rpn`?Object.keys(X.REGISTERED_PARAMETERS).find(e=>X.REGISTERED_PARAMETERS[e][0]===t&&X.REGISTERED_PARAMETERS[e][1]===n):(t<<7)+n;let a=X.CONTROL_CHANGE_MESSAGES[r.message.dataBytes[0]].name;i.type=`${e}-${a}`,this.emit(i.type,i);let o=Object.assign({},i);o.type===`nrpn-dataincrement`?o.type=`nrpn-databuttonincrement`:o.type===`nrpn-datadecrement`?o.type=`nrpn-databuttondecrement`:o.type===`rpn-dataincrement`?o.type=`rpn-databuttonincrement`:o.type===`rpn-datadecrement`&&(o.type=`rpn-databuttondecrement`),this.emit(o.type,o),i.type=e,i.subtype=a,this.emit(i.type,i)}getChannelModeByNumber(e){return Q.validation&&(console.warn(`The 'getChannelModeByNumber()' method has been moved to the 'Utilities' class.`),e=Math.floor(e)),Z.getChannelModeByNumber(e)}getCcNameByNumber(e){if(Q.validation&&(console.warn(`The 'getCcNameByNumber()' method has been moved to the 'Utilities' class.`),e=parseInt(e),!(e>=0&&e<=127)))throw RangeError(`Invalid control change number.`);return Z.getCcNameByNumber(e)}getNoteState(e){e instanceof ys&&(e=e.identifier);let t=Z.guessNoteNumber(e,Q.octaveOffset+this.input.octaveOffset+this.octaveOffset);return this.notesState[t]}get octaveOffset(){return this._octaveOffset}set octaveOffset(e){if(this.validation&&(e=parseInt(e),isNaN(e)))throw TypeError(`The 'octaveOffset' property must be an integer.`);this._octaveOffset=e}get input(){return this._input}get number(){return this._number}get nrpnEventsEnabled(){return this.parameterNumberEventsEnabled}set nrpnEventsEnabled(e){this.validation&&(e=!!e),this.parameterNumberEventsEnabled=e}},ws=class{constructor(e){this.rawData=e,this.data=Array.from(this.rawData),this.statusByte=this.rawData[0],this.rawDataBytes=this.rawData.slice(1),this.dataBytes=this.data.slice(1),this.isChannelMessage=!1,this.isSystemMessage=!1,this.command=void 0,this.channel=void 0,this.manufacturerId=void 0,this.type=void 0,this.statusByte<240?(this.isChannelMessage=!0,this.command=this.statusByte>>4,this.channel=(this.statusByte&15)+1):(this.isSystemMessage=!0,this.command=this.statusByte),this.isChannelMessage?this.type=Z.getPropertyByValue(X.CHANNEL_MESSAGES,this.command):this.isSystemMessage&&(this.type=Z.getPropertyByValue(X.SYSTEM_MESSAGES,this.command)),this.statusByte===X.SYSTEM_MESSAGES.sysex&&(this.dataBytes[0]===0?(this.manufacturerId=this.dataBytes.slice(0,3),this.dataBytes=this.dataBytes.slice(3,this.rawDataBytes.length-1),this.rawDataBytes=this.rawDataBytes.slice(3,this.rawDataBytes.length-1)):(this.manufacturerId=[this.dataBytes[0]],this.dataBytes=this.dataBytes.slice(1,this.dataBytes.length-1),this.rawDataBytes=this.rawDataBytes.slice(1,this.rawDataBytes.length-1)))}},Ts=class extends _s{constructor(e){super(),this._midiInput=e,this._octaveOffset=0,this.channels=[];for(let e=1;e<=16;e++)this.channels[e]=new Cs(this,e);this._forwarders=[],this._midiInput.onstatechange=this._onStateChange.bind(this),this._midiInput.onmidimessage=this._onMidiMessage.bind(this)}async destroy(){this.removeListener(),this.channels.forEach(e=>e.destroy()),this.channels=[],this._forwarders=[],this._midiInput&&(this._midiInput.onstatechange=null,this._midiInput.onmidimessage=null),await this.close(),this._midiInput=null}_onStateChange(e){let t={timestamp:Q.time,target:this,port:this};e.port.connection===`open`?(t.type=`opened`,this.emit(`opened`,t)):e.port.connection===`closed`&&e.port.state===`connected`?(t.type=`closed`,this.emit(`closed`,t)):e.port.connection===`closed`&&e.port.state===`disconnected`?(t.type=`disconnected`,t.port={connection:e.port.connection,id:e.port.id,manufacturer:e.port.manufacturer,name:e.port.name,state:e.port.state,type:e.port.type},this.emit(`disconnected`,t)):e.port.connection===`pending`&&e.port.state===`disconnected`||console.warn(`This statechange event was not caught: `,e.port.connection,e.port.state)}_onMidiMessage(e){let t=new ws(e.data),n={port:this,target:this,message:t,timestamp:e.timeStamp,type:`midimessage`,data:t.data,rawData:t.data,statusByte:t.data[0],dataBytes:t.dataBytes};this.emit(`midimessage`,n),t.isSystemMessage?this._parseEvent(n):t.isChannelMessage&&this.channels[t.channel]._processMidiMessageEvent(n),this._forwarders.forEach(e=>e.forward(t))}_parseEvent(e){let t=Object.assign({},e);t.type=t.message.type||`unknownmessage`,t.type===`songselect`&&(t.song=e.data[1]+1,t.value=e.data[1],t.rawValue=t.value),this.emit(t.type,t),t.type===`unknownmessage`&&this.emit(`unknownmidimessage`,Object.assign({},t,{type:`unknownmidimessage`}))}async open(){try{await this._midiInput.open()}catch(e){return Promise.reject(e)}return Promise.resolve(this)}async close(){if(!this._midiInput)return Promise.resolve(this);try{await this._midiInput.close()}catch(e){return Promise.reject(e)}return Promise.resolve(this)}getChannelModeByNumber(){Q.validation&&console.warn(`The 'getChannelModeByNumber()' method has been moved to the 'Utilities' class.`)}addListener(e,t,n={}){if(Q.validation&&typeof n==`function`){let e=t==null?void 0:[].concat(t);t=n,n={channels:e}}if(X.CHANNEL_EVENTS.includes(e)){n.channels===void 0&&(n.channels=X.MIDI_CHANNEL_NUMBERS);let r=[];return Z.sanitizeChannels(n.channels).forEach(i=>{r.push(this.channels[i].addListener(e,t,n))}),r}return super.addListener(e,t,n)}addOneTimeListener(e,t,n={}){return n.remaining=1,this.addListener(e,t,n)}on(e,t,n,r){return this.addListener(e,t,n,r)}hasListener(e,t,n={}){if(Q.validation&&typeof n==`function`){let e=[].concat(t);t=n,n={channels:e}}return X.CHANNEL_EVENTS.includes(e)?(n.channels===void 0&&(n.channels=X.MIDI_CHANNEL_NUMBERS),Z.sanitizeChannels(n.channels).every(n=>this.channels[n].hasListener(e,t))):super.hasListener(e,t)}removeListener(e,t,n={}){if(Q.validation&&typeof n==`function`){let e=[].concat(t);t=n,n={channels:e}}if(n.channels===void 0&&(n.channels=X.MIDI_CHANNEL_NUMBERS),e==null)return Z.sanitizeChannels(n.channels).forEach(e=>{this.channels[e]&&this.channels[e].removeListener()}),super.removeListener();X.CHANNEL_EVENTS.includes(e)?Z.sanitizeChannels(n.channels).forEach(r=>{this.channels[r].removeListener(e,t,n)}):super.removeListener(e,t,n)}addForwarder(e,t={}){let n;return n=e instanceof Ss?e:new Ss(e,t),this._forwarders.push(n),n}removeForwarder(e){this._forwarders=this._forwarders.filter(t=>t!==e)}hasForwarder(e){return this._forwarders.includes(e)}get name(){return this._midiInput.name}get id(){return this._midiInput.id}get connection(){return this._midiInput.connection}get manufacturer(){return this._midiInput.manufacturer}get octaveOffset(){return this._octaveOffset}set octaveOffset(e){if(this.validation&&(e=parseInt(e),isNaN(e)))throw TypeError(`The 'octaveOffset' property must be an integer.`);this._octaveOffset=e}get state(){return this._midiInput.state}get type(){return this._midiInput.type}get nrpnEventsEnabled(){return Q.validation&&console.warn(`The 'nrpnEventsEnabled' property has been moved to the 'InputChannel' class.`),!1}},Q=new class extends _s{constructor(){super(),this.defaults={note:{attack:Z.from7bitToFloat(64),release:Z.from7bitToFloat(64),duration:1/0}},this.interface=null,this.validation=!0,this._inputs=[],this._disconnectedInputs=[],this._outputs=[],this._disconnectedOutputs=[],this._stateChangeQueue=[],this._octaveOffset=0}async enable(e={},t=!1){if(Z.isNode)try{window.navigator}catch{let e=await Object.getPrototypeOf(async function(){}).constructor(`
        let jzz = await import("jzz");
        return jzz.default;
        `)();global.navigator||(global.navigator={}),Object.assign(global.navigator,e)}if(this.validation=e.validation!==!1,this.validation&&(typeof e==`function`&&(e={callback:e,sysex:t}),t&&(e.sysex=!0)),this.enabled)return typeof e.callback==`function`&&e.callback(),Promise.resolve();let n={timestamp:this.time,target:this,type:`error`,error:void 0},r={timestamp:this.time,target:this,type:`midiaccessgranted`},i={timestamp:this.time,target:this,type:`enabled`};try{this.interface=typeof e.requestMIDIAccessFunction==`function`?await e.requestMIDIAccessFunction({sysex:e.sysex,software:e.software}):await navigator.requestMIDIAccess({sysex:e.sysex,software:e.software})}catch(t){return n.error=t,this.emit(`error`,n),typeof e.callback==`function`&&e.callback(t),Promise.reject(t)}this.emit(`midiaccessgranted`,r),this.interface.onstatechange=this._onInterfaceStateChange.bind(this);try{await this._updateInputsAndOutputs()}catch(t){return n.error=t,this.emit(`error`,n),typeof e.callback==`function`&&e.callback(t),Promise.reject(t)}return this.emit(`enabled`,i),typeof e.callback==`function`&&e.callback(),Promise.resolve(this)}async disable(){return this.interface&&(this.interface.onstatechange=void 0),this._destroyInputsAndOutputs().then(()=>{navigator&&typeof navigator.close==`function`&&navigator.close(),this.interface=null;let e={timestamp:this.time,target:this,type:`disabled`};this.emit(`disabled`,e),this.removeListener()})}getInputById(e,t={disconnected:!1}){if(this.validation){if(!this.enabled)throw Error(`WebMidi is not enabled.`);if(!e)return}if(t.disconnected){for(let t=0;t<this._disconnectedInputs.length;t++)if(this._disconnectedInputs[t]._midiInput&&this._disconnectedInputs[t].id===e.toString())return this._disconnectedInputs[t]}else for(let t=0;t<this.inputs.length;t++)if(this.inputs[t]._midiInput&&this.inputs[t].id===e.toString())return this.inputs[t]}getInputByName(e,t={disconnected:!1}){if(this.validation){if(!this.enabled)throw Error(`WebMidi is not enabled.`);if(!e)return;e=e.toString()}if(t.disconnected){for(let t=0;t<this._disconnectedInputs.length;t++)if(~this._disconnectedInputs[t].name.indexOf(e))return this._disconnectedInputs[t]}else for(let t=0;t<this.inputs.length;t++)if(~this.inputs[t].name.indexOf(e))return this.inputs[t]}getOutputByName(e,t={disconnected:!1}){if(this.validation){if(!this.enabled)throw Error(`WebMidi is not enabled.`);if(!e)return;e=e.toString()}if(t.disconnected){for(let t=0;t<this._disconnectedOutputs.length;t++)if(~this._disconnectedOutputs[t].name.indexOf(e))return this._disconnectedOutputs[t]}else for(let t=0;t<this.outputs.length;t++)if(~this.outputs[t].name.indexOf(e))return this.outputs[t]}getOutputById(e,t={disconnected:!1}){if(this.validation){if(!this.enabled)throw Error(`WebMidi is not enabled.`);if(!e)return}if(t.disconnected){for(let t=0;t<this._disconnectedOutputs.length;t++)if(this._disconnectedOutputs[t]._midiOutput&&this._disconnectedOutputs[t].id===e.toString())return this._disconnectedOutputs[t]}else for(let t=0;t<this.outputs.length;t++)if(this.outputs[t]._midiOutput&&this.outputs[t].id===e.toString())return this.outputs[t]}noteNameToNumber(e){return this.validation&&console.warn(`The noteNameToNumber() method is deprecated. Use Utilities.toNoteNumber() instead.`),Z.toNoteNumber(e,this.octaveOffset)}getOctave(e){return this.validation&&(console.warn(`The getOctave()is deprecated. Use Utilities.getNoteDetails() instead`),e=parseInt(e)),!isNaN(e)&&e>=0&&e<=127&&Z.getNoteDetails(Z.offsetNumber(e,this.octaveOffset)).octave}sanitizeChannels(e){return this.validation&&console.warn(`The sanitizeChannels() method has been moved to the utilities class.`),Z.sanitizeChannels(e)}toMIDIChannels(e){return this.validation&&console.warn(`The toMIDIChannels() method has been deprecated. Use Utilities.sanitizeChannels() instead.`),Z.sanitizeChannels(e)}guessNoteNumber(e){return this.validation&&console.warn(`The guessNoteNumber() method has been deprecated. Use Utilities.guessNoteNumber() instead.`),Z.guessNoteNumber(e,this.octaveOffset)}getValidNoteArray(e,t={}){return this.validation&&console.warn(`The getValidNoteArray() method has been moved to the Utilities.buildNoteArray()`),Z.buildNoteArray(e,t)}convertToTimestamp(e){return this.validation&&console.warn(`The convertToTimestamp() method has been moved to Utilities.toTimestamp().`),Z.toTimestamp(e)}async _destroyInputsAndOutputs(){let e=[];return this.inputs.forEach(t=>e.push(t.destroy())),this.outputs.forEach(t=>e.push(t.destroy())),Promise.all(e).then(()=>{this._inputs=[],this._outputs=[]})}_onInterfaceStateChange(e){if(!this.enabled)return;this._updateInputsAndOutputs();let t={timestamp:e.timeStamp,type:e.port.state,target:this};if(e.port.state===`connected`&&e.port.connection===`open`){e.port.type===`output`?t.port=this.getOutputById(e.port.id):e.port.type===`input`&&(t.port=this.getInputById(e.port.id)),this.emit(e.port.state,t);let n=Object.assign({},t);n.type=`portschanged`,this.emit(n.type,n)}else if(e.port.state===`disconnected`&&e.port.connection===`pending`){e.port.type===`input`?t.port=this.getInputById(e.port.id,{disconnected:!0}):e.port.type===`output`&&(t.port=this.getOutputById(e.port.id,{disconnected:!0})),this.emit(e.port.state,t);let n=Object.assign({},t);n.type=`portschanged`,this.emit(n.type,n)}}async _updateInputsAndOutputs(){return Promise.all([this._updateInputs(),this._updateOutputs()])}async _updateInputs(){if(!this.interface)return;for(let e=this._inputs.length-1;e>=0;e--){let t=this._inputs[e];Array.from(this.interface.inputs.values()).find(e=>e===t._midiInput)||(this._disconnectedInputs.push(t),this._inputs.splice(e,1))}let e=[];return this.interface.inputs.forEach(t=>{if(!this._inputs.find(e=>e._midiInput===t)){let n=this._disconnectedInputs.find(e=>e._midiInput===t);n||=new Ts(t),this._inputs.push(n),e.push(n.open())}}),Promise.all(e)}async _updateOutputs(){if(!this.interface)return;for(let e=this._outputs.length-1;e>=0;e--){let t=this._outputs[e];Array.from(this.interface.outputs.values()).find(e=>e===t._midiOutput)||(this._disconnectedOutputs.push(t),this._outputs.splice(e,1))}let e=[];return this.interface.outputs.forEach(t=>{if(!this._outputs.find(e=>e._midiOutput===t)){let n=this._disconnectedOutputs.find(e=>e._midiOutput===t);n||=new xs(t),this._outputs.push(n),e.push(n.open())}}),Promise.all(e)}get enabled(){return this.interface!==null}get inputs(){return this._inputs}get isNode(){return this.validation&&console.warn(`WebMidi.isNode has been deprecated. Use Utilities.isNode instead.`),Z.isNode}get isBrowser(){return this.validation&&console.warn(`WebMidi.isBrowser has been deprecated. Use Utilities.isBrowser instead.`),Z.isBrowser}get octaveOffset(){return this._octaveOffset}set octaveOffset(e){if(this.validation&&(e=parseInt(e),isNaN(e)))throw TypeError(`The 'octaveOffset' property must be an integer.`);this._octaveOffset=e}get outputs(){return this._outputs}get supported(){return typeof navigator<`u`&&!!navigator.requestMIDIAccess}get sysexEnabled(){return!!(this.interface&&this.interface.sysexEnabled)}get time(){return performance.now()}get version(){return`3.3.1`}get flavour(){return`esm`}get CHANNEL_EVENTS(){return this.validation&&console.warn(`The CHANNEL_EVENTS enum has been moved to Enumerations.CHANNEL_EVENTS.`),X.CHANNEL_EVENTS}get MIDI_SYSTEM_MESSAGES(){return this.validation&&console.warn(`The MIDI_SYSTEM_MESSAGES enum has been moved to Enumerations.SYSTEM_MESSAGES.`),X.SYSTEM_MESSAGES}get MIDI_CHANNEL_MODE_MESSAGES(){return this.validation&&console.warn(`The MIDI_CHANNEL_MODE_MESSAGES enum has been moved to Enumerations.CHANNEL_MODE_MESSAGES.`),X.CHANNEL_MODE_MESSAGES}get MIDI_CONTROL_CHANGE_MESSAGES(){return this.validation&&console.warn(`The MIDI_CONTROL_CHANGE_MESSAGES enum has been replaced by the Enumerations.CONTROL_CHANGE_MESSAGES array.`),X.MIDI_CONTROL_CHANGE_MESSAGES}get MIDI_REGISTERED_PARAMETER(){return this.validation&&console.warn(`The MIDI_REGISTERED_PARAMETER enum has been moved to Enumerations.REGISTERED_PARAMETERS.`),X.REGISTERED_PARAMETERS}get NOTES(){return this.validation&&console.warn(`The NOTES enum has been deprecated.`),[`C`,`C#`,`D`,`D#`,`E`,`F`,`F#`,`G`,`G#`,`A`,`A#`,`B`]}};Q.constructor=null;function Es(){return typeof navigator<`u`&&typeof navigator.requestMIDIAccess==`function`}function Ds(){let e=navigator.userAgent,t=/Chrome/.test(e)&&/Google Inc/.test(navigator.vendor||``),n=/Edg/.test(e),r=/OPR/.test(e),i=/Safari/.test(e)&&!/Chrome/.test(e),a=/Firefox/.test(e),o=`Unknown`;t?o=`Chrome`:n?o=`Edge`:r?o=`Opera`:i?o=`Safari`:a&&(o=`Firefox`);let s=Es(),c=``;return s||(c=i?`Safari doesn't support Web MIDI API. Use Chrome, Edge, or Opera for MIDI functionality.`:a?`Firefox has limited Web MIDI API support. Use Chrome, Edge, or Opera for full MIDI functionality.`:`Web MIDI API not supported in this browser.`),{supported:s,browserName:o,message:c}}var Os=new class{#e=!1;#t=new Set;#n=new Set;#r=new Set;#i=new Set;async init(){if(this.#e)return!0;if(!Es()){let{browserName:e,message:t}=Ds();return console.warn(`InputController: ${t} (Browser: ${e})`),!1}try{await Q.enable()}catch(e){return console.warn(`InputController: WebMIDI enable failed`,e),!1}return Q.enabled?(this.#e=!0,this.#a(),!0):(console.warn(`InputController: WebMIDI not enabled`),!1)}onNoteOn(e){return this.#t.add(e),()=>this.#t.delete(e)}onNoteOff(e){return this.#n.add(e),()=>this.#n.delete(e)}onControlChange(e){return this.#r.add(e),()=>this.#r.delete(e)}onSustainPedal(e){return this.#i.add(e),()=>this.#i.delete(e)}registerControlTarget(e,t){let n=Array.isArray(e)?e:[e],r=Array.isArray(t.controller)?t.controller:[t.controller],i=t.channel??`all`,a=t.transformValue??(e=>e.normalizedValue);return this.onControlChange(e=>{if(!r.includes(e.controller)||!this.#l(i,e.channel))return;let t=a(e);n.forEach(n=>{typeof n==`function`?n(t,e):`onControlChange`in n?n.onControlChange(t,e):`setValueNormalized`in n&&n.setValueNormalized?n.setValueNormalized(t):`setValue`in n&&n.setValue&&n.setValue(t)})})}registerSustainPedalTarget(e,t=`all`){return this.onSustainPedal(n=>{this.#l(t,n.channel)&&e.setSustainPedal(n.pressed)})}get initialized(){return this.#e}#a(){Q.inputs.forEach(e=>{e&&(e.addListener(`noteon`,e=>{this.#o(this.#t,e,`noteon`)}),e.addListener(`noteoff`,e=>{this.#o(this.#n,e,`noteoff`)}),e.addListener(`controlchange`,e=>{(e.controller?.number??e.controller?.value??0)===64?this.#c(e):this.#s(e)}))})}#o(e,t,n){if(!e.size)return;let r={type:n,note:t.note?.number??0,velocity:t.note?.rawAttack??(typeof t.velocity==`number`?t.velocity:t.note?.attack??0),channel:t.message?.channel??1,raw:t};e.forEach(e=>e(r))}#s(e){if(!this.#r.size)return;let t={type:`controlchange`,controller:e.controller?.number??e.controller?.value??(typeof e.controller==`number`?e.controller:0),normalizedValue:typeof e.value==`number`?e.value:typeof e.rawValue==`number`?e.rawValue/127:0,midiValue:typeof e.rawValue==`number`?e.rawValue:typeof e.value==`number`?Math.round(e.value*127):0,channel:e.message?.channel??1,raw:e};this.#r.forEach(e=>e(t))}#c(e){if(!this.#i.size)return;let t={type:`sustainpedal`,pressed:(typeof e.rawValue==`number`?e.rawValue:typeof e.value==`number`?Math.round(e.value*127):0)>=64,channel:e.message?.channel??1,raw:e};this.#i.forEach(e=>e(t))}#l(e,t){return e===`all`||typeof t==`number`&&e===t}},ks=new Set;function As(e,t,n=100,r=performance.now()){e.play(t,n),ks.forEach(e=>e({note:t,velocity:n,time:r}))}function js(e,t,n=performance.now()){e.release(t),ks.forEach(e=>e({note:t,velocity:0,time:n}))}function Ms(e){return ks.add(e),()=>ks.delete(e)}var Ns=null,Ps=null,Fs=[],Is=!1,Ls,Rs=null,zs=!1,Bs=[],Vs=null,Hs=null,Us=null,Ws=new Map,Gs=`all`,Ks=()=>document.querySelectorAll(`.midi-learn-highlight`).forEach(e=>e.classList.remove(`midi-learn-highlight`)),qs=e=>{zs&&e.target instanceof Element&&e.target.closest(`[data-knob]`)&&e.stopPropagation()},Js=()=>{if(!Rs)return;Ns?.(),Ps?.();let e=Rs,t=e=>Gs===`all`||e.channel===Gs,n=Os.onNoteOn(n=>{let r=e();if(!r||!t(n))return;let i=Math.max(0,Math.min(127,n.velocity??0));As(r,n.note,i,n.raw?.timestamp)}),r=Os.onNoteOff(n=>{let r=e();r&&t(n)&&js(r,n.note,n.raw?.timestamp)});Ns=()=>{n(),r()},Ps=Os.registerSustainPedalTarget({setSustainPedal:t=>{let n=e();n&&n.setSustainPedal(t)}},Gs)};function Ys(e){let t=e.controller,n=e.midiValue;if(zs&&Bs.length>0&&n>0){let e=Bs.map(e=>e.title||`knob`).join(`, `);`${t}${e}`;let n=Ws.get(t);n&&n();let r=Os.registerControlTarget(Bs,{controller:t});Ws.set(t,r),Fs.push(r),document.dispatchEvent(new CustomEvent(`midi:mapping`,{detail:{message:`MIDI CC${t} mapped to ${e}`}})),Bs=[],Ks(),Zs(!0)}}function Xs(){zs=!zs,zs?(document.body.classList.add(`midi-learn-active`),Zs(!0),document.dispatchEvent(new CustomEvent(`midi:learn`,{detail:{message:`MIDI Learn mode activated - Click on a knob (hold Shift for multiple)`}}))):(Bs=[],Ks(),document.body.classList.remove(`midi-learn-active`),Zs(!1),document.dispatchEvent(new CustomEvent(`midi:learn`,{detail:{message:`MIDI Learn mode deactivated`}})))}function Zs(e){let t=document.querySelector(`.midi-learn-status`);if(t||(t=document.createElement(`div`),t.className=`midi-learn-status`,document.body.appendChild(t)),e){let e=Bs.length;e>0?t.textContent=e>1?`MIDI Learn: ${e} knobs selected. Move a controller to map.`:`MIDI Learn: Move a controller knob to map`:t.textContent=`MIDI Learn: Click on a knob to select (Shift+click for multiple)`,t.classList.add(`active`),t.classList.remove(`inactive`)}else t.classList.add(`inactive`),t.classList.remove(`active`)}function Qs(e,t=!1){zs=!0,t&&Bs.length>0?Bs.includes(e)?(Bs=Bs.filter(t=>t!==e),e.classList.remove(`midi-learn-highlight`)):(Bs.push(e),e.classList.add(`midi-learn-highlight`)):(Ks(),Bs=[e],e.classList.add(`midi-learn-highlight`)),Zs(!0),`${Bs.length}`}async function $s(e){if(Is)return!0;if(!await Os.init())return!1;if(Rs=e.getSamplePlayer,Gs=e.inputChannel||`all`,Js(),(e.knobMappings||e.midiLearnEnabled)&&(Hs=setTimeout(()=>{if(Hs=null,e.knobMappings?.forEach(({cc:e,selector:t,name:n})=>{let r=document.querySelector(t)?.querySelector(`[data-knob]`);if(r){let t=Os.registerControlTarget(r,{controller:e});Fs.push(t),Ws.set(e,t),`${e}${n}`}}),e.midiLearnEnabled){let e=new AbortController;Us=e,document.addEventListener(`pointerdown`,qs,{capture:!0,signal:e.signal}),document.querySelectorAll(`[data-knob]`).forEach(t=>{t.addEventListener(`click`,(e=>{if(zs){let n=e.shiftKey;Qs(t,n),e.stopPropagation()}}),{signal:e.signal})})}},500)),e.midiLearnEnabled){let e=Os.onControlChange(Ys);Fs.push(e),Vs=e=>{e.repeat||((e.key===`M`||e.key===`m`)&&e.shiftKey&&e.metaKey?(e.preventDefault(),Xs()):e.key===`Escape`&&zs&&Xs())},document.addEventListener(`keydown`,Vs)}return Is=!0,Ls=e.onStateChange,Ls?.(!0),!0}function ec(){if(!Is)return;Ns?.(),Ns=null,Ps?.(),Ps=null,Hs!==null&&(clearTimeout(Hs),Hs=null),Fs.forEach(e=>e()),Fs=[],Us?.abort(),Us=null,Vs&&=(document.removeEventListener(`keydown`,Vs),null),zs=!1,Bs=[],Ks();let e=document.querySelector(`.midi-learn-status`);e&&e.remove(),document.body.classList.remove(`midi-learn-active`),Ws.clear(),Rs=null,Is=!1,Ls?.(!1),Ls=void 0}function tc(e){if(e===Gs||(Gs=e,!Is))return;let t=Rs?.();t?.setSustainPedal(!1),t?.releaseAll(),Js()}var nc=B(`<div><select aria-label="MIDI note channel"title="MIDI note channel"><option value=all>Notes: All channels</option></select><div><svg xmlns=http://www.w3.org/2000/svg aria-hidden=true viewBox="0 5 24 14"width=20 height=20 fill=currentColor stroke=none stroke-width=1 stroke-linecap=round stroke-linejoin=round><path d="M 21.775 5 L 24 5 L 24 18.998 L 21.775 18.998 L 21.775 5 Z M 13.213 5 L 19.719 5 C 20.379 5 20.764 5.891 20.764 6.948 L 20.764 17.262 C 20.764 18.575 20.414 18.998 19.652 18.998 L 13.213 18.998 L 13.213 10.106 L 15.438 10.106 L 15.438 15.577 L 18.573 15.577 L 18.573 8.159 L 13.213 8.159 L 13.213 5 Z M 9.978 5 L 12.168 5 L 12.168 18.998 L 9.978 18.998 L 9.978 5 Z M 0 5 L 7.854 5 C 8.514 5 8.899 5.891 8.899 6.948 L 8.899 19 L 6.708 19 L 6.708 8.524 L 5.427 8.524 L 5.427 18.997 L 3.438 18.997 L 3.438 8.525 L 2.191 8.525 L 2.191 18.998 L 0 18.998 L 0 5 Z">`),rc=B(`<option>Notes: Channel `),ic=`midi-input-channel`,ac=()=>{try{let e=localStorage.getItem(ic),t=Number(e);return Number.isInteger(t)&&t>=1&&t<=16?t:`all`}catch{return`all`}},oc=e=>{let[t,n]=D(ac());return(()=>{var r=nc(),i=r.firstChild;i.firstChild;var a=i.nextSibling;return i.addEventListener(`change`,e=>{let t=e.currentTarget.value===`all`?`all`:Number(e.currentTarget.value);n(t),tc(t);try{localStorage.setItem(ic,String(t))}catch{}}),W(i,()=>Array.from({length:16},(e,t)=>(()=>{var e=rc();return e.firstChild,e.value=t+1,W(e,t+1,null),e})()),null),O(t=>{var n=`${Ko.container} ${e.class??``}`,o=Ko.select,s=Ko.icon;return n!==t.e&&H(r,t.e=n),o!==t.t&&H(i,t.t=o),s!==t.a&&H(a,t.a=s),t},{e:void 0,t:void 0,a:void 0}),O(()=>i.value=t()),r})()},sc=new Map,cc=e=>`flag:${e}`,lc=e=>{try{let t=localStorage.getItem(cc(e));if(t!==null)return t===`1`}catch{}return!1};function uc(e,t){let n=sc.get(e);if(!n){let[r,i]=D(lc(e));n={label:t,on:r,set:i},sc.set(e,n)}return n.on}function dc(e,t){if(typeof t!=`boolean`)throw Error(`on must be a boolean.`);let n=sc.get(e);if(!n)throw Error(`Unknown feature flag "${e}". Known: ${[...sc.keys()].join(`, `)}.`);try{localStorage.setItem(cc(e),t?`1`:`0`)}catch{}return n.set(t),`${n.label} ${t?`on`:`off`}.`}function fc(){return[...sc].map(([e,{label:t,on:n}])=>({name:e,label:t,on:n()}))}Object.assign(window,{setFeatureFlag:dc,listFeatureFlags:fc});try{localStorage.removeItem(`audiopipe`)}catch{}var pc=uc(`audiopipe`,`AudioPipe`),mc;function hc(e){mc=e}async function gc(e=!0){if(!e)return mc?.disconnect(),`AudioPipe disconnected.`;if(!mc)throw Error(`The sampler is still loading.`);return await mc.connect(),`AudioPipe connected.`}Object.assign(window,{enableAudioPipe:gc});var[_c,vc]=da(`recorder:input-source`,`audio-input`,fa([`audio-input`,`share`,`resample`])),[yc,bc]=da(`recorder:input-device`,``,e=>typeof e==`string`?e:void 0),[xc,Sc]=da(`recorder:threshold-db`,void 0,e=>typeof e==`number`&&Number.isFinite(e)?Math.max(-60,Math.min(0,e)):void 0),Cc=B(`<div><button type=button title="Toggle Toolbar"><svg width=20 height=20 stroke=10 viewBox="0 0 24 24"fill=currentColor><path d="M3 6h18v2H3V6m0 5h18v2H3v-2m0 5h18v2H3v-2Z"></path></svg></button><div><button type=button title="View saved instruments"></button><button type=button title="Download sample"aria-label="Download sample"><span aria-hidden=true></span></button><label><span>kHz</span><select aria-label="Sample rate"title="Temporary sample-rate control; interrupts playback"><option value=44100>44.1</option><option value=48000>48`),wc=e=>{let[t,n]=D(!1),r=()=>{let t=e.sample;if(t)try{let e=document.createElement(`a`),n=URL.createObjectURL(new Blob([Ga(t)],{type:`audio/wav`}));e.href=n,e.download=`sample.wav`,setTimeout(()=>URL.revokeObjectURL(n),1e3),e.click()}catch(e){console.error(`Failed to download sample:`,e),No(`Could not download sample`,{kind:`error`})}};return(()=>{var i=Cc(),a=i.firstChild,o=a.nextSibling,s=o.firstChild,c=s.nextSibling,l=c.firstChild,u=c.nextSibling,d=u.firstChild.nextSibling;return a.$$click=()=>n(!t()),tt(s,`click`,e.onOpenLibrary,!0),W(s,F(Uo,{fill:`white`,stroke:`white`,"stroke-width":6,width:30,height:30})),W(o,F(Vo,{get sample(){return e.sample},get player(){return e.player},get instrument(){return e.instrument},get disabled(){return!e.sampleLoaded},get class(){return Wa.button},get onSavedCallback(){return e.onSaved}}),c),c.$$click=r,W(o,F(Go,{get class(){return`${Wa.button} ${Wa.theme}`},defaultTheme:`light`}),u),W(o,F(cs,{get class(){return`${Wa.button} ${Wa.deviceSelect}`},get disabled(){return _c()!==`audio-input`},get value(){return yc()},onChange:bc}),u),W(o,F(gs,{get class(){return`${Wa.button} ${Wa.deviceSelect}`},get disabled(){return e.audioPipeActive},get title(){return e.audioPipeActive?`DAW output active; turn it off to use this device.`:void 0}}),u),W(o,F(oc,{get class(){return`${Wa.button} ${Wa.deviceSelect}`}}),u),W(o,F(He,{get when(){return pc()},get children(){return F(Fa,{get class(){return Wa.button},get style(){return{opacity:e.audioPipeActive?1:.5}},"aria-label":`AudioPipe`,get checked(){return e.audioPipeActive},get disabled(){return!e.player},onChange:e=>void gc(e).catch(()=>{}),children:`DAW`})}}),u),d.addEventListener(`change`,t=>void e.onSampleRateChange(Number(t.currentTarget.value))),O(n=>{var r=Wa.wrapper,f={[Wa.open]:t(),[Wa.sidebarOpen]:e.sidebarOpen},p=Wa.toggle,m=Wa.controls,h={[Wa.open]:t()},g=Wa.button,_=Wa.button,v=!e.sample||!e.sampleLoaded||e.instrumentLoading,y=Wa.downloadIcon,b=`${Wa.button} ${Wa.sampleRate}`,x=!e.player||e.instrumentLoading,S=Wa.sampleRateSelect;return r!==n.e&&H(i,n.e=r),n.t=nt(i,f,n.t),p!==n.a&&H(a,n.a=p),m!==n.o&&H(o,n.o=m),n.i=nt(o,h,n.i),g!==n.n&&H(s,n.n=g),_!==n.s&&H(c,n.s=_),v!==n.h&&(c.disabled=n.h=v),y!==n.r&&H(l,n.r=y),b!==n.d&&H(u,n.d=b),x!==n.l&&(d.disabled=n.l=x),S!==n.u&&H(d,n.u=S),n},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0}),O(()=>d.value=e.player?.context.sampleRate??44100),i})()};Qe([`click`]);var Tc=(e,t)=>{let n=[`.env-group, .record-group, .space-group`,`.sample-group, .color-group`,`.loop-group, .trim-group, .filter-group, .amp-lfo-group, .pitch-lfo-group`,`.toggle-group, .keyboard-group`][t-1];if(!n)return;let r=e.querySelectorAll(n);if(r.length===0)return;let i=Array.from(r).every(e=>e.classList.contains(`collapsed`));r.forEach(e=>e.classList.toggle(`collapsed`,!i))},Ec=(e,t)=>{if(!(t instanceof Element))return;let n=t.closest(`.expandable-legend`);n&&n.closest(`.control-group`)?.classList.toggle(`collapsed`);let r=t.closest(`.row-collapse-icon`);if(r){let t=Number.parseInt(r.getAttribute(`data-row`)??``,10);Number.isFinite(t)&&t>0&&Tc(e,t)}},Dc=e=>{let t=()=>{e.style.zoom=`1`;let t=e.getBoundingClientRect(),n=t.top+window.scrollY,r=document.documentElement,i=Math.min(1,r.clientWidth/t.width,(r.clientHeight-2*n)/t.height);e.style.zoom=String(Math.floor(i*100)/100)},n=new ResizeObserver(t);n.observe(e),window.addEventListener(`resize`,t),M(()=>{n.disconnect(),window.removeEventListener(`resize`,t)})},Oc=e=>{let[t,n]=D(!1),r=e=>!!e.dataTransfer?.types.includes(`Files`),i=e=>{r(e)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`,n(!0))},a=e=>{e.relatedTarget===null&&n(!1)},o=t=>{r(t)&&(t.preventDefault(),n(!1),e([...t.dataTransfer?.files??[]]))};return ie(()=>{window.addEventListener(`dragover`,i),window.addEventListener(`dragleave`,a),window.addEventListener(`drop`,o)}),M(()=>{window.removeEventListener(`dragover`,i),window.removeEventListener(`dragleave`,a),window.removeEventListener(`drop`,o)}),t},kc=()=>No(`MIDI initialization failed - Check if MIDI devices are connected`,{kind:`error`,duration:4e3}),Ac=e=>{let t=(e=>{e.detail?.message&&No(e.detail.message)});ie(()=>{$s({getSamplePlayer:e,inputChannel:ac(),midiLearnEnabled:!0,knobMappings:[{cc:15,selector:`[data-param="highpassFilter"]`,name:`HPF`},{cc:73,selector:`[data-param="lowpassFilter"]`,name:`LPF`}]}).then(e=>{if(e){No(`MIDI enabled - Press Cmd+Shift+M to access MIDI Learn`);return}let{supported:t,message:n}=Ds();t?kc():No(`MIDI not available - ${n}`,{duration:5e3}),console.warn(`MIDI initialization failed`)}).catch(e=>{console.error(`MIDI initialization failed:`,e),kc()}),document.addEventListener(`midi:learn`,t),document.addEventListener(`midi:mapping`,t)}),M(()=>{document.removeEventListener(`midi:learn`,t),document.removeEventListener(`midi:mapping`,t),ec()})},[$,jc]=D(null),Mc=()=>j($);function Nc(e){let t=e.context;if(!(t instanceof AudioContext))throw Error(`This operation requires a real-time AudioContext`);return t}var[Pc,Fc]=D(!1),Ic=.1,Lc=25;function Rc(){let e=[],t,n=Ms(({note:n,velocity:r,time:i})=>{(t!==void 0||r!==0)&&(t??=i,e.push({time:(i-t)/1e3,note:n,velocity:r}))});return()=>(n(),t===void 0?null:zc(e,(performance.now()-t)/1e3))}function zc(e,t){let n=e.toSorted((e,t)=>e.time-t.time),r=new Set;for(let{note:e,velocity:t}of n)t>0?r.add(e):r.delete(e);let i=[...r].map(e=>({time:t,note:e,velocity:0}));return{events:[...n,...i],length:t}}function Bc(e,t){let{events:n,length:r}=t;if(!n.length||r<=0)return()=>{};let i=()=>e.context.currentTime,a=i(),o=0,s=()=>{let t=i()+Ic;for(;a+n[o].time<=t;){let{time:t,note:s,velocity:c}=n[o],l=a+t-i();c===0?e.release(s,Math.max(0,l)):l>=-.1&&e.play(s,c,void 0,Math.max(0,l)),++o===n.length&&(o=0,a+=r)}};s();let c=setInterval(s,Lc);return()=>{clearInterval(c),e.releaseAll()}}var Vc=5e5;function Hc(e){let t=new DataView(e),n=t=>String.fromCharCode(...new Uint8Array(e,t,4));if(t.byteLength<14||n(0)!==`MThd`)throw Error(`Not a MIDI file`);if(t.getUint16(8)===2)throw Error(`Format-2 MIDI files are not supported`);let r=t.getUint16(10),i=t.getUint16(12);if(i&32768)throw Error(`SMPTE-timed MIDI files are not supported`);let a=[],o=[],s=0,c=8+t.getUint32(4),l=0,u=0,d=()=>{if(c>=l)throw Error(`Truncated MIDI track`);return t.getUint8(c++)},f=()=>{let e=0,t;do t=d(),e=e<<7|t&127;while(t&128);return e};for(;c+8<=t.byteLength;){let e=n(c)===`MTrk`,r=c+8+t.getUint32(c+4);if(r>t.byteLength)throw Error(`Truncated MIDI track`);e&&u++,c+=8,l=r;let i=0,p=0;for(;e&&c<r;){i+=f();let e=d();if(e===255){let e=d(),n=f();if(c+n>r)throw Error(`Truncated MIDI track`);e===81&&n===3&&o.push({tick:i,usPerQuarter:t.getUint8(c)<<16|t.getUint16(c+1)}),c+=n;continue}if(e===240||e===247){let e=f();if(c+e>r)throw Error(`Truncated MIDI track`);c+=e;continue}if(e&128)p=e;else{if(p===0)throw Error(`Missing MIDI status byte`);c--}let n=p&240,s=d();if(n===192||n===208)continue;let l=d();(n===144||n===128)&&a.push({time:i,note:s,velocity:n===144?l:0})}s=Math.max(s,i),c=r}if(u!==r)throw Error(`MIDI track count does not match header`);if(!a.length)return null;let p=Uc(o,i);return zc(a.map(e=>({...e,time:p(e.time)})),p(s))}function Uc(e,t){let n=e.toSorted((e,t)=>e.tick-t.tick);return e=>{let r=0,i=0,a=Vc;for(let o of n){if(o.tick>=e)break;r+=(o.tick-i)*a/t/1e6,i=o.tick,a=o.usPerQuarter}return r+(e-i)*a/t/1e6}}var[Wc,Gc]=D(`idle`),Kc=Wc,qc=null,Jc,Yc,Xc=0,Zc=`./midi/NeverGonnaGiveYouUp.mid`;function Qc(){if(Yc){Yc(),Yc=void 0,Gc(`idle`);return}let e=Mc();e&&(qc?(Yc=Bc(e,qc),Gc(`playing`)):tl().catch(e=>console.warn(`Could not load default MIDI:`,e)))}function $c(){if(Jc){let e=Jc();Jc=void 0,Gc(`idle`),e&&(qc=e,Qc())}else Yc&&Qc(),Jc=Rc(),Gc(`recording`)}function el(){Xc++,Jc?.(),Jc=void 0,Yc?.(),Yc=void 0,Gc(`idle`)}async function tl(e=Zc){if(e===null)return el(),`Stopped.`;if(!Mc())throw Error(`Sampler is not ready.`);let t=++Xc,n;try{if(typeof e==`string`){let t=await fetch(e);if(!t.ok)throw Error(`Could not fetch ${e}: ${t.status}`);n=await t.arrayBuffer()}else n=await e.arrayBuffer()}catch(e){if(t!==Xc)return`MIDI load cancelled.`;throw e}if(t!==Xc)return`MIDI load cancelled.`;let r=Hc(n);if(!r)throw Error(`The MIDI file has no notes.`);let i=r.events.filter(({velocity:e})=>e>0).length;if(i===0||r.length<=0)throw Error(`The MIDI file has no notes.`);return el(),qc=r,Qc(),`Looping ${i} notes, ${r.length.toFixed(1)}s long.`}Object.assign(window,{playMidiFile:tl});var nl=B(`<div style=justify-content:center;gap:0.5rem;padding:0.5rem><button type=button style=border-radius:4px></button><button type=button style=border-radius:4px></button><button type=button style=border-radius:4px>MIDI file</button><input type=file accept=.mid,.midi,audio/midi aria-label="Load MIDI file"hidden>`),rl=uc(`sequence`,`Sequence recorder`),il=e=>{let t,n=e=>{let t=e.currentTarget,n=t.files?.[0];t.value=``,n&&tl(n).catch(e=>console.warn(`Could not load ${n.name}:`,e))};return M(el),(()=>{var r=nl(),i=r.firstChild,a=i.nextSibling,o=a.nextSibling,s=o.nextSibling;tt(i,`click`,$c,!0),W(i,()=>Kc()===`recording`?`Stop rec`:`Rec`),tt(a,`click`,Qc,!0),W(a,()=>Kc()===`playing`?`Stop`:`Play`),o.$$click=()=>t.click(),s.addEventListener(`change`,n);var c=t;return typeof c==`function`?U(c,s):t=s,O(t=>{var n=e.class,s=rl()?`flex`:`none`,c=Kc()===`recording`,l=Kc()===`recording`?`red`:void 0,u=Kc()===`recording`,d=Kc()===`playing`?`green`:void 0,f=Kc()===`recording`;return n!==t.e&&H(r,t.e=n),s!==t.t&&it(r,`display`,t.t=s),c!==t.a&&V(i,`aria-pressed`,t.a=c),l!==t.o&&it(i,`background`,t.o=l),u!==t.i&&(a.disabled=t.i=u),d!==t.n&&it(a,`background`,t.n=d),f!==t.s&&(o.disabled=t.s=f),t},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),r})()};Qe([`click`]);var al=c(o(((e,t)=>{function n(e){if(this.size=e|0,this.size<=1||this.size&this.size-1)throw Error(`FFT size must be a power of two and bigger than 1`);this._csize=e<<1;for(var t=Array(this.size*2),n=0;n<t.length;n+=2){let e=Math.PI*n/this.size;t[n]=Math.cos(e),t[n+1]=-Math.sin(e)}this.table=t;for(var r=0,i=1;this.size>i;i<<=1)r++;this._width=r%2==0?r-1:r,this._bitrev=Array(1<<this._width);for(var a=0;a<this._bitrev.length;a++){this._bitrev[a]=0;for(var o=0;o<this._width;o+=2){var s=this._width-o-2;this._bitrev[a]|=(a>>>o&3)<<s}}this._out=null,this._data=null,this._inv=0}t.exports=n,n.prototype.fromComplexArray=function(e,t){for(var n=t||Array(e.length>>>1),r=0;r<e.length;r+=2)n[r>>>1]=e[r];return n},n.prototype.createComplexArray=function(){let e=Array(this._csize);for(var t=0;t<e.length;t++)e[t]=0;return e},n.prototype.toComplexArray=function(e,t){for(var n=t||this.createComplexArray(),r=0;r<n.length;r+=2)n[r]=e[r>>>1],n[r+1]=0;return n},n.prototype.completeSpectrum=function(e){for(var t=this._csize,n=t>>>1,r=2;r<n;r+=2)e[t-r]=e[r],e[t-r+1]=-e[r+1]},n.prototype.transform=function(e,t){if(e===t)throw Error(`Input and output buffers must be different`);this._out=e,this._data=t,this._inv=0,this._transform4(),this._out=null,this._data=null},n.prototype.realTransform=function(e,t){if(e===t)throw Error(`Input and output buffers must be different`);this._out=e,this._data=t,this._inv=0,this._realTransform4(),this._out=null,this._data=null},n.prototype.inverseTransform=function(e,t){if(e===t)throw Error(`Input and output buffers must be different`);this._out=e,this._data=t,this._inv=1,this._transform4();for(var n=0;n<e.length;n++)e[n]/=this.size;this._out=null,this._data=null},n.prototype._transform4=function(){var e=this._out,t=this._csize,n=1<<this._width,r=t/n<<1,i,a,o=this._bitrev;if(r===4)for(i=0,a=0;i<t;i+=r,a++){let e=o[a];this._singleTransform2(i,e,n)}else for(i=0,a=0;i<t;i+=r,a++){let e=o[a];this._singleTransform4(i,e,n)}var s=this._inv?-1:1,c=this.table;for(n>>=2;n>=2;n>>=2){r=t/n<<1;var l=r>>>2;for(i=0;i<t;i+=r)for(var u=i+l,d=i,f=0;d<u;d+=2,f+=n){let t=d,n=t+l,r=n+l,i=r+l,a=e[t],o=e[t+1],u=e[n],p=e[n+1],m=e[r],h=e[r+1],g=e[i],_=e[i+1],v=a,y=o,b=c[f],x=s*c[f+1],S=u*b-p*x,C=u*x+p*b,w=c[2*f],T=s*c[2*f+1],E=m*w-h*T,ee=m*T+h*w,te=c[3*f],D=s*c[3*f+1],ne=g*te-_*D,O=g*D+_*te,k=v+E,A=y+ee,re=v-E,j=y-ee,ie=S+ne,M=C+O,ae=s*(S-ne),oe=s*(C-O),se=k+ie,ce=A+M,le=k-ie,ue=A-M,de=re+oe,N=j-ae,fe=re-oe,P=j+ae;e[t]=se,e[t+1]=ce,e[n]=de,e[n+1]=N,e[r]=le,e[r+1]=ue,e[i]=fe,e[i+1]=P}}},n.prototype._singleTransform2=function(e,t,n){let r=this._out,i=this._data,a=i[t],o=i[t+1],s=i[t+n],c=i[t+n+1],l=a+s,u=o+c,d=a-s,f=o-c;r[e]=l,r[e+1]=u,r[e+2]=d,r[e+3]=f},n.prototype._singleTransform4=function(e,t,n){let r=this._out,i=this._data,a=this._inv?-1:1,o=n*2,s=n*3,c=i[t],l=i[t+1],u=i[t+n],d=i[t+n+1],f=i[t+o],p=i[t+o+1],m=i[t+s],h=i[t+s+1],g=c+f,_=l+p,v=c-f,y=l-p,b=u+m,x=d+h,S=a*(u-m),C=a*(d-h),w=g+b,T=_+x,E=v+C,ee=y-S,te=g-b,D=_-x,ne=v-C,O=y+S;r[e]=w,r[e+1]=T,r[e+2]=E,r[e+3]=ee,r[e+4]=te,r[e+5]=D,r[e+6]=ne,r[e+7]=O},n.prototype._realTransform4=function(){var e=this._out,t=this._csize,n=1<<this._width,r=t/n<<1,i,a,o=this._bitrev;if(r===4)for(i=0,a=0;i<t;i+=r,a++){let e=o[a];this._singleRealTransform2(i,e>>>1,n>>>1)}else for(i=0,a=0;i<t;i+=r,a++){let e=o[a];this._singleRealTransform4(i,e>>>1,n>>>1)}var s=this._inv?-1:1,c=this.table;for(n>>=2;n>=2;n>>=2){r=t/n<<1;var l=r>>>1,u=l>>>1,d=u>>>1;for(i=0;i<t;i+=r)for(var f=0,p=0;f<=d;f+=2,p+=n){var m=i+f,h=m+u,g=h+u,_=g+u,v=e[m],y=e[m+1],b=e[h],x=e[h+1],S=e[g],C=e[g+1],w=e[_],T=e[_+1],E=v,ee=y,te=c[p],D=s*c[p+1],ne=b*te-x*D,O=b*D+x*te,k=c[2*p],A=s*c[2*p+1],re=S*k-C*A,j=S*A+C*k,ie=c[3*p],M=s*c[3*p+1],ae=w*ie-T*M,oe=w*M+T*ie,se=E+re,ce=ee+j,le=E-re,ue=ee-j,de=ne+ae,N=O+oe,fe=s*(ne-ae),P=s*(O-oe),pe=se+de,me=ce+N,he=le+P,ge=ue-fe;if(e[m]=pe,e[m+1]=me,e[h]=he,e[h+1]=ge,f===0){var _e=se-de,ve=ce-N;e[g]=_e,e[g+1]=ve}else if(f!==d){var ye=le,be=-ue,xe=se,Se=-ce,Ce=-s*P,we=-s*fe,Te=-s*N,Ee=-s*de,De=ye+Ce,Oe=be+we,ke=xe+Ee,Ae=Se-Te,je=i+u-f,Me=i+l-f;e[je]=De,e[je+1]=Oe,e[Me]=ke,e[Me+1]=Ae}}}},n.prototype._singleRealTransform2=function(e,t,n){let r=this._out,i=this._data,a=i[t],o=i[t+n],s=a+o,c=a-o;r[e]=s,r[e+1]=0,r[e+2]=c,r[e+3]=0},n.prototype._singleRealTransform4=function(e,t,n){let r=this._out,i=this._data,a=this._inv?-1:1,o=n*2,s=n*3,c=i[t],l=i[t+n],u=i[t+o],d=i[t+s],f=c+u,p=c-u,m=l+d,h=a*(l-d),g=f+m,_=p,v=-h,y=f-m,b=p,x=h;r[e]=g,r[e+1]=0,r[e+2]=_,r[e+3]=v,r[e+4]=y,r[e+5]=0,r[e+6]=b,r[e+7]=x}}))(),1),ol=class e{_inputLength;_fft;_bufferSupplier;_paddedInputBuffer;_transformBuffer;_inverseBuffer;static forFloat32Array(t){return new e(t,e=>new Float32Array(e))}static forFloat64Array(t){return new e(t,e=>new Float64Array(e))}static forNumberArray(t){return new e(t,e=>Array(e))}constructor(e,t){if(e<1)throw Error(`Input length must be at least one`);this._inputLength=e,this._fft=new al.default(ul(2*e)),this._bufferSupplier=t,this._paddedInputBuffer=this._bufferSupplier(this._fft.size),this._transformBuffer=this._bufferSupplier(2*this._fft.size),this._inverseBuffer=this._bufferSupplier(2*this._fft.size)}get inputLength(){return this._inputLength}autocorrelate(e,t=this._bufferSupplier(e.length)){if(e.length!==this._inputLength)throw Error(`Input must have length ${this._inputLength} but had length ${e.length}`);for(let t=0;t<e.length;t++)this._paddedInputBuffer[t]=e[t];for(let t=e.length;t<this._paddedInputBuffer.length;t++)this._paddedInputBuffer[t]=0;this._fft.realTransform(this._transformBuffer,this._paddedInputBuffer),this._fft.completeSpectrum(this._transformBuffer);let n=this._transformBuffer;for(let e=0;e<n.length;e+=2)n[e]=n[e]*n[e]+n[e+1]*n[e+1],n[e+1]=0;this._fft.inverseTransform(this._inverseBuffer,this._transformBuffer);for(let n=0;n<e.length;n++)t[n]=this._inverseBuffer[2*n];return t}};function sl(e){let t=[],n=!1,r=-1/0,i=-1;for(let a=1;a<e.length-1;a++)e[a-1]<=0&&e[a]>0?(n=!0,i=a,r=e[a]):e[a-1]>0&&e[a]<=0?(n=!1,i!==-1&&t.push(i)):n&&e[a]>r&&(r=e[a],i=a);return t}function cl(e,t){let[n,r,i]=[e-1,e,e+1],[a,o,s]=[t[n],t[r],t[i]],c=a/2-o+s/2,l=-(a/2)*(r+i)+o*(n+i)-s/2*(n+r),u=a*r*i/2-o*n*i+s*n*r/2,d=-l/(2*c);return[d,c*d*d+l*d+u]}var ll=class e{_autocorrelator;_nsdfBuffer;_clarityThreshold=.9;_minVolumeAbsolute=0;_maxInputAmplitude=1;static forFloat32Array(t){return new e(t,e=>new Float32Array(e))}static forFloat64Array(t){return new e(t,e=>new Float64Array(e))}static forNumberArray(t){return new e(t,e=>Array(e))}constructor(e,t){this._autocorrelator=new ol(e,t),this._nsdfBuffer=t(e)}get inputLength(){return this._autocorrelator.inputLength}set clarityThreshold(e){if(!Number.isFinite(e)||e<=0||e>1)throw Error(`clarityThreshold must be a number in the range (0, 1]`);this._clarityThreshold=e}set minVolumeAbsolute(e){if(!Number.isFinite(e)||e<0||e>this._maxInputAmplitude)throw Error(`minVolumeAbsolute must be a number in the range [0, ${this._maxInputAmplitude}]`);this._minVolumeAbsolute=e}set minVolumeDecibels(e){if(!Number.isFinite(e)||e>0)throw Error(`minVolumeDecibels must be a number <= 0`);this._minVolumeAbsolute=this._maxInputAmplitude*10**(e/10)}set maxInputAmplitude(e){if(!Number.isFinite(e)||e<=0)throw Error(`maxInputAmplitude must be a number > 0`);this._maxInputAmplitude=e}findPitch(e,t){if(this._belowMinimumVolume(e))return[0,0];this._nsdf(e);let n=sl(this._nsdfBuffer);if(n.length===0)return[0,0];let r=Math.max(...n.map(e=>this._nsdfBuffer[e])),[i,a]=cl(n.find(e=>this._nsdfBuffer[e]>=this._clarityThreshold*r),this._nsdfBuffer);return[t/i,Math.min(a,1)]}_belowMinimumVolume(e){if(this._minVolumeAbsolute===0)return!1;let t=0;for(let n=0;n<e.length;n++)t+=e[n]**2;return Math.sqrt(t/e.length)<this._minVolumeAbsolute}_nsdf(e){this._autocorrelator.autocorrelate(e,this._nsdfBuffer);let t=2*this._nsdfBuffer[0],n=0;for(;n<this._nsdfBuffer.length&&t>0;n++)this._nsdfBuffer[n]=2*this._nsdfBuffer[n]/t,t-=e[n]**2+e[e.length-n-1]**2;for(;n<this._nsdfBuffer.length;n++)this._nsdfBuffer[n]=0}};function ul(e){return e--,e|=e>>1,e|=e>>2,e|=e>>4,e|=e>>8,e|=e>>16,e++,e}var dl=[`C`,`C♯`,`D`,`D♯`,`E`,`F`,`F♯`,`G`,`G♯`,`A`,`A♯`,`B`];function fl(e){if(e===null||!Number.isFinite(e)||e<=0)return null;let t=69+12*Math.log2(e/440),n=Math.round(t);return{note:dl[(n%12+12)%12],octave:Math.floor(n/12)-1,cents:(t-n)*100}}function pl(e){let[t,n]=D(null),[r,i]=D(!1);return ne(()=>{let t=fl(e());if(t)n(t),i(!0);else{let e=setTimeout(()=>i(!1),150);M(()=>clearTimeout(e))}}),{reading:t,visible:r}}var ml={tuner:`_tuner_15y1j_1`,column:`_column_15y1j_13`,note:`_note_15y1j_17`,scale:`_scale_15y1j_32`,track:`_track_15y1j_42`,marker:`_marker_15y1j_66`,inTune:`_inTune_15y1j_80`,silent:`_silent_15y1j_85`},hl=B(`<output aria-live=off><span><sub></sub></span><span aria-hidden=true>♭<span><span></span></span>♯`);function gl(e){let t=pl(()=>e.frequency),n=()=>{let e=t.reading();if(!e||!t.visible())return`Tuner: no pitch detected`;let n=Math.round(Math.abs(e.cents));return`${e.note}${e.octave}, ${Math.abs(e.cents)<=3?`in tune`:`${n} cents ${e.cents<0?`flat`:`sharp`}`}`};return(()=>{var r=hl(),i=r.firstChild,a=i.firstChild,o=i.nextSibling,s=o.firstChild.nextSibling,c=s.firstChild;return W(i,()=>t.reading()?.note,a),W(a,()=>t.reading()?.octave),O(a=>{var l=ml.tuner,u={[ml.column]:e.layout===`column`,[ml.silent]:!t.visible()},d=e.width,f=n(),p=n(),m=ml.note,h=ml.scale,g=ml.track,_=ml.marker,v={[ml.inTune]:Math.abs(t.reading()?.cents??1/0)<=3},y=`${50+(t.reading()?.cents??0)}%`;return l!==a.e&&H(r,a.e=l),a.t=nt(r,u,a.t),d!==a.a&&it(r,`width`,a.a=d),f!==a.o&&V(r,`aria-label`,a.o=f),p!==a.i&&V(r,`title`,a.i=p),m!==a.n&&H(i,a.n=m),h!==a.s&&H(o,a.s=h),g!==a.h&&H(s,a.h=g),_!==a.r&&H(c,a.r=_),a.d=nt(c,v,a.d),y!==a.l&&it(c,`left`,a.l=y),a},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0}),r})()}var _l=.82,vl=10**(-35/20),yl=75;function bl(e){let t=e.source.context,n=new AnalyserNode(t,{fftSize:2048});e.source.connect(n);let r=new Float32Array(n.fftSize),i=ll.forFloat32Array(r.length),a=[],o=0,[s,c]=D(null),l=requestAnimationFrame(function e(s){n.getFloatTimeDomainData(r);let u=0;for(let e of r)u+=e*e;if(Math.sqrt(u/r.length)>=vl){let[e,n]=i.findPitch(r,t.sampleRate);n>=_l&&Number.isFinite(e)&&e>0&&a.push(e)}s-o>=yl&&(o=s,c(a.length?a.sort((e,t)=>e-t)[a.length>>1]:null),a=[]),l=requestAnimationFrame(e)});return M(()=>{cancelAnimationFrame(l);try{e.source.disconnect(n)}catch{}}),F(gl,{get frequency(){return s()},get layout(){return e.layout},get width(){return e.width}})}var xl=Object.entries(J);function Sl(e){let t=new AbortController,n=document.modelContext;if(!n)return()=>{};let r={signal:t.signal},i=e=>{t.signal.aborted||console.error(`WebMCP registerTool failed`,e)};return n.registerTool({name:`inspect_sampler`,description:`Read the current sampler readiness, sample, instrument, and parameter state.`,inputSchema:{type:`object`,properties:{}},annotations:{readOnlyHint:!0},execute:()=>JSON.stringify(e())},r).catch(i),n.registerTool({name:`play_note`,description:`Play a MIDI note on the current sampler. Starts the note only; it is not released.`,inputSchema:{type:`object`,properties:{midiNote:{type:`number`,description:`MIDI note number to play.`},velocity:{type:`number`,description:`Optional MIDI velocity.`},glideTime:{type:`number`,description:`Optional glide time in seconds.`}},required:[`midiNote`]},execute:({midiNote:e,velocity:t,glideTime:n})=>{let r=Mc();if(!r)throw Error(`Sampler is not ready.`);return As({play:(e,t)=>r.play(e,t,n),release:e=>r.release(e)},e,t),`Playing ${e}.`}},r).catch(i),n.registerTool({name:`set_sampler_param`,description:`Set a sampler parameter, same as turning its knob. Returns the value in effect.`,inputSchema:{type:`object`,properties:{param:{type:`string`,enum:xl.map(([e])=>e),description:xl.map(([e,t])=>`${e} (${t.min}..${t.max})`).join(`, `)},value:{type:`number`}},required:[`param`,`value`]},execute:({param:e,value:t})=>{if(!xl.some(([t])=>t===e))throw Error(`Unknown param "${e}".`);let n=e,{min:r,max:i,allowedValues:a}=J[n];if(!(t>=r&&t<=i))throw Error(`${n} must be in ${r}..${i}.`);if(a&&!a.includes(t))throw Error(`${n} must be one of ${a.join(`, `)}.`);return Da(n,t),`${n} = ${_a()[n]}`}},r).catch(i),n.registerTool({name:`list_feature_flags`,description:`List feature flag names, labels, and current on/off values.`,inputSchema:{type:`object`,properties:{}},annotations:{readOnlyHint:!0},execute:()=>JSON.stringify(fc())},r).catch(i),n.registerTool({name:`set_feature_flag`,description:`Turn an unreleased feature on or off. Persists in this browser. Flags: ${fc().map(({name:e,label:t})=>`${e} (${t})`).join(`, `)}.`,inputSchema:{type:`object`,properties:{name:{type:`string`,enum:fc().map(({name:e})=>e)},on:{type:`boolean`}},required:[`name`,`on`]},execute:({name:e,on:t})=>dc(e,t)},r).catch(i),n.registerTool({name:`play_midi_file`,description:`Load a MIDI file and loop it on the sampler, timed by the file's tempo. Omit url to play the bundled example; pass null to stop. Bundled example: ${Zc}`,inputSchema:{type:`object`,properties:{url:{type:[`string`,`null`],description:`URL of a .mid file, relative to the app; null stops playback.`}}},execute:({url:e})=>{if(e!=null&&typeof e!=`string`)throw Error(`url must be a string or null.`);return tl(e)}},r).catch(i),()=>t.abort()}var Cl=B(`<div><div class=sidebar-content>`),wl=B(`<div class=sidebar-header><h3></h3><button type=button class=close-button>×`),Tl=e=>{k(()=>{let t=t=>{t.key===`Escape`&&e.isOpen&&e.onClose()};e.isOpen&&(document.addEventListener(`keydown`,t),M(()=>{document.removeEventListener(`keydown`,t)}))});let t=()=>e.isOpen;return(()=>{var n=Cl(),r=n.firstChild;return U(Co,n,()=>e.onClose),W(n,(()=>{var t=z(()=>!!e.title);return()=>t()&&(()=>{var t=wl(),n=t.firstChild,r=n.nextSibling;return W(n,()=>e.title),tt(r,`click`,e.onClose,!0),t})()})(),r),W(r,()=>e.children),O(()=>H(n,`sidebar ${t()?`sidebar-open`:`sidebar-closed`}`)),n})()};Qe([`click`]);var El=B(`<div class=accordion>`),Dl=B(`<div class=accordion-section><div>`),Ol=B(`<button type=button>`),kl=e=>{let[t,n]=D(e.openSectionId||e.sections[0]?.id);k(()=>{e.openSectionId&&e.openSectionId!==t()&&n(e.openSectionId)});let r=r=>{r!==t()&&n(r),e.onSectionChange?.(r)};return(()=>{var n=El();return W(n,F(Be,{get each(){return e.sections},children:e=>(()=>{var n=Dl(),i=n.firstChild;return W(n,(()=>{var n=z(()=>!!e.title);return()=>n()&&(()=>{var n=Ol();return n.$$click=()=>r(e.id),W(n,()=>e.title),O(r=>{var i=`accordion-header${t()===e.id?` open`:``}`,a=t()===e.id;return i!==r.e&&H(n,r.e=i),a!==r.t&&V(n,`aria-expanded`,r.t=a),r},{e:void 0,t:void 0}),n})()})(),i),W(i,()=>e.content),O(n=>{var r=`accordion-panel${t()===e.id?` open`:``}`,a=t()===e.id?`block`:`none`;return r!==n.e&&H(i,n.e=r),a!==n.t&&it(i,`display`,n.t=a),n},{e:void 0,t:void 0}),n})()})),n})()};Qe([`click`]);var Al=B(`<div>`),jl=B(`<div>Loading...`),Ml=B(`<div class=instrument-item><button type=button class=instrument-select-button><span class=instrument-info><span class=instrument-name></span><span class=instrument-date>`),Nl=B(`<button type=button class=delete-button><svg width=16 height=16 viewBox="0 0 24 24"fill=currentColor aria-hidden=true><path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z">`),Pl=e=>{let[t,n]=D([]),r=t=>{let n=e.loadedRef;return n?.kind===`saved`&&t.kind===`saved`?n.id===t.id:n?.kind===t.kind},[i,a]=D(!1),o=0,s=async()=>{let e=++o;a(!0);try{let t=await go();e===o&&n(t)}catch(e){console.error(`Failed to load instruments:`,e)}finally{e===o&&a(!1)}};ie(()=>{s(),M(po(()=>void s()))});let c=async(t,n)=>{if(n.stopPropagation(),t.ref.kind!==`saved`)return;let{id:r}=t.ref;try{await bo(r),e.onInstrumentDeleted?.(r)}catch(e){console.error(`Failed to delete instrument:`,e)}},l=(t,n)=>{(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),e.onInstrumentSelect(t))};return(()=>{var n=Al();return W(n,(()=>{var n=z(()=>!!i());return()=>n()?jl():F(Be,{get each(){return t()},children:t=>(()=>{var n=Ml(),i=n.firstChild,a=i.firstChild.firstChild,o=a.nextSibling;return i.$$keydown=e=>l(t,e),i.$$click=()=>e.onInstrumentSelect(t),W(a,()=>t.name),W(o,()=>t.createdAt?.toLocaleDateString()??`Built in`),W(n,(()=>{var e=z(()=>t.ref.kind===`saved`);return()=>e()&&(()=>{var e=Nl();return e.$$click=e=>c(t,e),O(n=>{var r=`Delete ${t.name}`,i=`Delete ${t.name}`;return r!==n.e&&V(e,`title`,n.e=r),i!==n.t&&V(e,`aria-label`,n.t=i),n},{e:void 0,t:void 0}),e})()})(),null),O(()=>V(i,`aria-current`,r(t.ref))),n})()})})()),n})()};Qe([`click`,`keydown`]);var Fl=B(`<div class=row-collapse-icon data-row=1 style=grid-area:space>`),Il=B(`<div class=row-collapse-icon data-row=2 style=grid-area:color>`),Ll=B(`<div class=row-collapse-icon data-row=3 style=grid-area:lfo>`),Rl=B(`<div class=row-collapse-icon data-row=4 style=grid-area:keyboard>`),zl=()=>[Fl(),Il(),Ll(),Rl()],Bl={panel:`_panel_vz1g3_1`,title:`_title_vz1g3_18`,status:`_status_vz1g3_23`,stats:`_stats_vz1g3_27`,error:`_error_vz1g3_31`},Vl=B(`<section aria-label="AudioPipe diagnostics"><strong>AudioPipe:</strong><span role=status>`),Hl=B(`<small>Queue <!> ms · Buffer <!> frames · Underruns <!> · Overruns <!> · Gaps <!> · Sender drops <!> · `);function Ul(e){let t=()=>e.state();return F(He,{get when(){return t().status!==`idle`},get children(){var e=Vl(),n=e.firstChild,r=n.nextSibling;return W(r,(()=>{var e=z(()=>t().status===`connected`);return()=>e()?`Sending to Live · browser muted`:z(()=>t().status===`connecting`)()?`Connecting…`:t().message})()),W(e,F(He,{get when(){return t().stats},children:e=>(()=>{var n=Hl(),r=n.firstChild.nextSibling,i=r.nextSibling.nextSibling,a=i.nextSibling.nextSibling,o=a.nextSibling.nextSibling,s=o.nextSibling.nextSibling,c=s.nextSibling.nextSibling;return c.nextSibling,W(n,()=>(e().queueFrames/e().sampleRate*1e3).toFixed(1),r),W(n,()=>e().targetFrames,i),W(n,()=>e().underruns,a),W(n,()=>e().overruns,o),W(n,()=>e().gaps,s),W(n,()=>t().dropped??0,c),W(n,()=>e().callbacks?`DAW processing`:`DAW is not processing — check monitoring`,null),O(()=>H(n,Bl.stats)),n})()}),null),O(i=>{var a=Bl.panel,o=Bl.title,s=t().status===`error`?Bl.error:Bl.status;return a!==i.e&&H(e,i.e=a),o!==i.t&&H(n,i.t=o),s!==i.a&&H(r,i.a=s),i},{e:void 0,t:void 0,a:void 0}),e}})}var Wl=new URL(`sender.worklet-CD-Y9TLt.js`,import.meta.url).href,Gl=new WeakMap,Kl=class{constructor(e,t,n,r){this.context=e,this.source=t,this.onState=n,this.onControlMessage=r,this.disposed=!1,this.state={status:`idle`}}async connect(e=`ws://127.0.0.1:18765/audio`){if(this.disposed)throw Error(`AudioPipe has been disposed.`);this.disconnect();let t=new URL(e);if(t.protocol!==`ws:`||![`localhost`,`127.0.0.1`].includes(t.hostname))throw Error(`This prototype only connects to localhost.`);let n={closed:!1,muted:!1};this.session=n,this.publish({status:`connecting`});try{if(await this.context.resume(),n.closed)return;let t=Gl.get(this.context);if(t||(t=this.context.audioWorklet.addModule(Wl),Gl.set(this.context,t),t.catch(()=>Gl.delete(this.context))),await t,n.closed)return;n.node=new AudioWorkletNode(this.context,`audio-pipe-sender`,{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[2],channelCount:2,channelCountMode:`explicit`}),n.worker=new Worker(new URL(new URL(`sender.worker-S6L5n2fO.js`,import.meta.url).href,``+import.meta.url),{type:`module`});let r=new MessageChannel;n.node.port.postMessage({port:r.port1},[r.port1]),n.node.port.onmessage=({data:e})=>{n.closed||this.publish({...this.state,dropped:e.dropped})},await new Promise((t,i)=>{n.reject=i;let a=e=>this.fail(n,e);n.timer=setTimeout(()=>a(`AudioPipe did not respond within 5 seconds.`),5e3),n.worker.onerror=()=>a(`AudioPipe sender failed to start.`),n.node.onprocessorerror=()=>a(`AudioPipe audio sender stopped.`),n.worker.onmessage=({data:e})=>{if(!n.closed){if(e.type===`error`)a(e.message);else if(e.type===`ready`)try{this.source.disconnect(this.context.destination),n.muted=!0,this.source.connect(n.node),n.node.connect(this.context.destination),clearTimeout(n.timer),n.reject=void 0,this.publish({status:`connected`,dropped:0}),t()}catch(e){a(e instanceof Error?e.message:String(e))}else e.type===`stats`?this.publish({...this.state,stats:e}):this.onControlMessage?.(e)}},n.worker.postMessage({type:`start`,url:e,sampleRate:this.context.sampleRate,port:r.port2},[r.port2])})}catch(e){throw n.closed||this.fail(n,e instanceof Error?e.message:String(e)),e}}disconnect(){this.session&&this.release(this.session),this.publish({status:`idle`})}dispose(){this.disconnect(),this.disposed=!0}fail(e,t){e.closed||(this.release(e,t),this.publish({status:`error`,message:t}))}release(e,t=`Connection cancelled.`){if(e.closed=!0,clearTimeout(e.timer),e.worker?.terminate(),e.node){try{this.source.disconnect(e.node)}catch{}e.node.disconnect(),e.node.port.close()}e.muted&&this.context.state!==`closed`&&(this.source.connect(this.context.destination),e.muted=!1),e.reject?.(Error(t)),e.reject=void 0,this.session===e&&(this.session=void 0);try{this.onControlMessage?.(null)}catch(e){console.error(`AudioPipe control reset failed:`,e)}}publish(e){this.state=e,this.onState(e)}},ql=class{constructor(e){this.getTarget=e,this.held=new Map}receive(e){if(e===null)this.reset();else if(e&&typeof e==`object`&&`type`in e&&e.type===`midi`&&(`reset`in e&&e.reset===!0&&this.reset(),`notes`in e&&Array.isArray(e.notes))){for(let t of e.notes)if(!(!t||typeof t.on!=`boolean`||!Number.isInteger(t.note)||t.note<0||t.note>127||!Number.isInteger(t.velocity)||t.velocity<0||t.velocity>127)){if(t.on&&t.velocity>0){let e=this.getTarget();if(!e)continue;let n=this.held.get(t.note);n&&n.target!==e&&js(n.target,t.note),As(e,t.note,t.velocity),this.held.set(t.note,{target:e,count:n?.target===e?n.count+1:1})}else{let e=this.held.get(t.note);if(!e||--e.count>0)continue;this.held.delete(t.note),js(e.target,t.note)}}}}reset(){let e=[...this.held];this.held.clear();for(let[t,{target:n}]of e)js(n,t)}};function Jl(e,t){let[n,r]=D({status:`idle`}),i=new ql(t),a;return k(()=>{let t=e();if(!t)return;let n=new Kl(t.context,t,e=>{e.status===`error`&&e.message&&No(e.message,{kind:`error`}),r(e)},e=>i.receive(e));a=n,hc(n),M(()=>{n.dispose(),a===n&&(a=void 0,hc(void 0))})}),k(()=>{pc()||a?.disconnect()}),{state:n,active:()=>n().status===`connecting`||n().status===`connected`}}var Yl={disabled:`_disabled_1466i_1`,toggle:`_toggle_1466i_8`,input:`_input_1466i_18`,container:`_container_1466i_25`,switch:`_switch_1466i_32`,enabled:`_enabled_1466i_56`,label:`_label_1466i_64`},Xl={button:`_button_jtsyb_3`,off:`_off_jtsyb_21`,input:`_input_jtsyb_29`,disabled:`_disabled_jtsyb_47`},Zl=B(`<svg xmlns=http://www.w3.org/2000/svg viewBox="0 1.6 24 20.747"fill=currentColor><path d="M 1.412 11.973 C 1.412 15.085 3.827 17.616 6.795 17.616 L 6.795 19.026 C 3.048 19.026 0 15.862 0 11.973 C 0 8.084 3.048 4.919 6.795 4.919 L 12.765 4.919 L 10.441 2.597 L 11.44 1.6 L 15.469 5.625 L 11.441 9.651 L 10.441 8.652 L 12.767 6.33 L 6.795 6.33 C 3.827 6.33 1.412 8.861 1.412 11.973 Z M 17.205 4.919 L 17.205 6.33 C 20.173 6.33 22.588 8.861 22.588 11.973 C 22.588 15.085 20.173 17.616 17.205 17.616 L 11.233 17.616 L 13.557 15.294 L 12.559 14.296 L 8.531 18.321 L 12.56 22.347 L 13.559 21.35 L 11.233 19.026 L 17.204 19.026 C 20.952 19.026 24 15.862 24 11.973 C 24 8.084 20.952 4.919 17.205 4.919 Z">`),Ql=B(`<svg xmlns=http://www.w3.org/2000/svg viewBox="4 0 16 24"fill=currentColor><path d="M 14.667 2 L 20 2 L 20 22 L 14.667 22 L 14.667 2 Z M 4 2 L 9.333 2 L 9.333 22 L 4 22 L 4 2 Z">`),$l=B(`<svg xmlns=http://www.w3.org/2000/svg viewBox="4 0 16 24"fill=currentColor><path d="M 12 0 L 12 14.067 C 11.213 13.613 10.307 13.333 9.333 13.333 C 6.387 13.333 4 15.72 4 18.667 C 4 21.613 6.387 24 9.333 24 C 12.28 24 14.667 21.613 14.667 18.667 L 14.667 5.333 L 20 5.333 L 20 0 L 12 0 Z">`),eu=B(`<svg xmlns=http://www.w3.org/2000/svg viewBox="0 0 24 24"fill=currentColor><path d="M 34.241 44.441 H 47.535 L 44.848 38.728 L 56.716 46.728 L 44.848 54.728 L 47.535 49.016 H 34.241 V 44.441 Z"transform="matrix(1, -0.000377, 0.000377, 1, -33.6977, -33.24232)">`),tu=B(`<svg xmlns=http://www.w3.org/2000/svg viewBox="0 0 24 24"fill=currentColor><path d="M -34.241 -33.015 H -20.947 L -23.634 -38.728 L -11.766 -30.728 L -23.634 -22.728 L -20.947 -28.441 H -34.241 V -33.015 Z"transform="matrix(-1, -0.000377, -0.000377, 1, -10.84163, 44.18786)">`),nu=B(`<svg xmlns=http://www.w3.org/2000/svg viewBox="0 0 24 24"><g transform="translate(-3.6 -3.6) scale(1.3)"><ellipse cx=6.72 cy=15.6 rx=2.64 ry=1.92 transform="rotate(-20 6.72 15.6)"fill=currentColor></ellipse><rect x=8.76 y=5.28 width=0.72 height=10.32 fill=currentColor></rect><ellipse cx=16.32 cy=13.2 rx=2.64 ry=1.92 transform="rotate(-20 16.32 13.2)"fill=currentColor></ellipse><rect x=18.36 y=2.88 width=0.72 height=10.32 fill=currentColor></rect><path d="M 6.24 18.72 Q 12 22.08 17.28 16.32"fill=none stroke=currentColor stroke-width=0.84 stroke-linecap=round>`),ru=B(`<label><input type=checkbox><span aria-hidden=true><span></span></span><span>`),iu=B(`<button type=button>`),au=()=>Zl(),ou=()=>Ql(),su=()=>$l(),cu=()=>eu(),lu=()=>tu(),uu=()=>nu(),du={timestretch:{label:`Timestretch`,defaultValue:!1,render:e=>e?`Warp`:`RePitch`,apply:(e,t)=>e.setTimestretchMode(t?`period`:`off`)},panDrift:{label:`Pan drift`,defaultValue:!0,render:e=>e?`◐`:`○`,apply:(e,t)=>e.setPanDriftEnabled(t)},feedbackMode:{label:`Feedback mode`,defaultValue:!0,render:e=>e?`Poly`:`Mono`,apply:(e,t)=>e.setFeedbackMode(t?`polyphonic`:`monophonic`)},gainLFOSync:{label:`Amp LFO sync`,defaultValue:!1,render:e=>e?`Sync`:`Free`,apply:(e,t)=>e.syncLFOsToNoteFreq(`gain-lfo`,t)},pitchLFOSync:{label:`Pitch LFO sync`,defaultValue:!1,render:e=>e?`Sync`:`Free`,apply:(e,t)=>e.syncLFOsToNoteFreq(`pitch-lfo`,t)},playbackDirection:{label:`Toggle Playback Direction`,defaultValue:!1,render:e=>F(e?lu:cu,{}),apply:(e,t)=>e.setPlaybackDirection(t?`reverse`:`forward`),dimWhenOff:!1},loopLock:{label:`Toggle Loop Locked`,defaultValue:!1,render:()=>F(au,{}),apply:(e,t)=>e.setLoopLocked(t)},pingPong:{label:`Ping-pong loop`,defaultValue:!1,render:()=>`⇄`,apply:(e,t)=>e.setLoopPingPong(t)},startFromLoop:{label:`Start from loop`,defaultValue:!1,render:()=>`⇥`,apply:(e,t)=>e.setStartFromLoop(t),tooltip:`Start notes from the loop start instead of the trim start`},loopUntilRelease:{label:`Loop until release`,storedParam:`loopUntilRelease`,render:()=>`↦`,tooltip:`Exit the loop on note release and play through to the trim end`},legato:{label:`Toggle Legato`,defaultValue:!1,render:()=>F(uu,{}),apply:(e,t)=>e.setLegato(t?{mode:`always`,interval:[-6,6],glide:`legato`}:{mode:`off`,glide:`always`})},holdLock:{label:`Toggle Hold Locked`,defaultValue:!1,render:()=>F(ou,{}),apply:(e,t)=>e.setHoldLocked(t)},pitch:{label:`Toggle Pitch`,storedParam:`pitchKeytrack`,render:()=>F(su,{})}},fu=e=>{let t=du[e.param];if(`storedParam`in t){let{storedParam:e}=t;return{descriptor:t,enabled:()=>_a()[e]!==0,setEnabled:t=>Da(e,+!!t)}}let[n,r]=D(t.defaultValue);return k(()=>{let r=e.player;r&&t.apply(r,n())}),{descriptor:t,enabled:n,setEnabled:r}},pu=e=>{let{descriptor:t,enabled:n,setEnabled:r}=fu(e);return(()=>{var i=ru(),a=i.firstChild,o=a.nextSibling,s=o.firstChild,c=o.nextSibling;return a.$$input=e=>r(e.currentTarget.checked),W(c,()=>t.render(n())),O(r=>{var l=`${Yl.toggle} ${n()?Yl.enabled:``} ${e.player?``:Yl.disabled} ${e.class||``}`,u=t.label,d=Yl.input,f=t.label,p=!e.player,m=Yl.container,h=Yl.switch,g=Yl.label;return l!==r.e&&H(i,r.e=l),u!==r.t&&V(i,`title`,r.t=u),d!==r.a&&H(a,r.a=d),f!==r.o&&V(a,`aria-label`,r.o=f),p!==r.i&&(a.disabled=r.i=p),m!==r.n&&H(o,r.n=m),h!==r.s&&H(s,r.s=h),g!==r.h&&H(c,r.h=g),r},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),O(()=>a.checked=n()),i})()},mu=e=>{let{descriptor:t,enabled:n,setEnabled:r}=fu(e);return(()=>{var i=iu();return i.$$click=()=>r(!n()),U(e=>{let n=t.tooltip;n&&ns(e,()=>[`top`,n])},i),W(i,()=>t.render(n())),O(r=>{var a=t.label,o=t.label,s=n(),c=!e.player,l=`${Xl.button} ${n()||t.dimWhenOff===!1?``:Xl.off} ${e.player?``:Xl.disabled} ${e.class||``}`;return a!==r.e&&V(i,`title`,r.e=a),o!==r.t&&V(i,`aria-label`,r.t=o),s!==r.a&&V(i,`aria-pressed`,r.a=s),c!==r.o&&(i.disabled=r.o=c),l!==r.i&&H(i,r.i=l),r},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),i})()};Qe([`input`,`click`]);var hu={group:`_group_14d9s_1`,option:`_option_14d9s_6`,hideInput:`_hideInput_14d9s_13`},gu=B(`<div role=radiogroup>`),_u=B(`<label><input type=radio>`);function vu(e){let[t,n]=Le(e,[`options`,`value`,`onChange`,`name`,`disabled`,`class`,`hideInput`]),r=Re();return(()=>{var e=gu();return at(e,Ie({get class(){return`${hu.group} ${t.hideInput?hu.hideInput:``} ${t.class??``}`}},n),!1,!0),W(e,F(Be,{get each(){return t.options},children:e=>(()=>{var n=_u(),i=n.firstChild;return at(n,Ie(()=>e.attrs,{get class(){return`${hu.option} ${e.attrs?.class??``}`},get"data-checked"(){return t.value===e.value||void 0}}),!1,!0),i.addEventListener(`change`,()=>t.onChange(e.value)),W(n,()=>e.label,null),O(n=>{var a=t.name??r,o=e.ariaLabel,s=t.disabled||e.disabled;return a!==n.e&&V(i,`name`,n.e=a),o!==n.t&&V(i,`aria-label`,n.t=o),s!==n.a&&(i.disabled=n.a=s),n},{e:void 0,t:void 0,a:void 0}),O(()=>i.value=e.value),O(()=>i.checked=t.value===e.value),n})()})),e})()}var yu={bar:`_bar_18lr5_1`,modeSelector:`_modeSelector_18lr5_18`,toggles:`_toggles_18lr5_29`,pointRoleSelectors:`_pointRoleSelectors_18lr5_30`,knobsSection:`_knobsSection_18lr5_37`,envKnobContainer:`_envKnobContainer_18lr5_44`,value:`_value_18lr5_50`,toggle:`_toggle_18lr5_29`,dot:`_dot_18lr5_65`,resetButton:`_resetButton_18lr5_72`},bu=B(`<span>`),xu=B(`<div><select aria-label="Select Envelope"></select><div></div><div><div><output></output></div><div><output>×</output></div><div><output>%</output></div></div><button type=button aria-label="Reset envelope">↺ `),Su=B(`<option>`),Cu=B(`<select aria-label="Sustain point">`),wu=B(`<div><select aria-label="Release point">`),Tu=e=>(()=>{var t=xu(),n=t.firstChild,r=n.nextSibling,i=r.nextSibling,a=i.firstChild,o=a.firstChild,s=a.nextSibling,c=s.firstChild,l=c.firstChild,u=s.nextSibling,d=u.firstChild,f=d.firstChild,p=i.nextSibling;return n.addEventListener(`change`,t=>e.onIdChange(t.currentTarget.value)),W(n,F(Be,{get each(){return e.envIds},children:t=>(()=>{var n=Su();return n.value=t,W(n,t),O(()=>n.selected=t===e.envId),n})()})),W(r,F(Fa,{ref:e=>ns(e,()=>[`Enabled`]),"aria-label":`Envelope enabled`,get class(){return yu.toggle},get checked(){return e.state?.enabled??!1},get disabled(){return!e.state},onChange:t=>e.onUpdate(e=>({...e,enabled:t})),get children(){var e=bu();return O(()=>H(e,yu.dot)),e}}),null),W(r,F(vu,{"aria-label":`Envelope mode`,hideInput:!0,get class(){return yu.modeSelector},options:[{value:`once`,label:`▶`,ariaLabel:`One-Shot`,attrs:{ref:e=>ns(e,()=>[`Play: One-Shot`])}},{value:`sustain`,label:`▶│`,ariaLabel:`Sustain`,attrs:{ref:e=>ns(e,()=>[`Play: Sustain`])}},{value:`loop`,label:`∞`,ariaLabel:`Loop`,attrs:{ref:e=>ns(e,()=>[`Play: Loop`])}}],get value(){return e.state?.shape.mode.type??`sustain`},get disabled(){return!e.state},onChange:t=>e.onUpdate(e=>({...e,shape:{...e.shape,mode:{type:t}}}))}),null),W(r,F(Fa,{ref:e=>ns(e,()=>[`Rate sync`]),"aria-label":`Envelope rate sync`,get class(){return yu.toggle},get checked(){return e.state?.playbackRateSync??!1},get disabled(){return!e.state},onChange:t=>e.onUpdate(e=>({...e,playbackRateSync:t})),children:`⇋`}),null),W(r,F(Fa,{ref:e=>ns(e,()=>[`Loop relative`]),"aria-label":`Envelope loop relative`,get class(){return yu.toggle},get checked(){return e.state?.loopSync??!1},get disabled(){return!e.state},onChange:t=>e.onUpdate(e=>({...e,loopSync:t})),children:`R`}),null),W(t,F(He,{get when(){return e.state?.shape},children:t=>(()=>{var n=wu(),r=n.firstChild;return W(n,F(He,{get when(){return t().mode.type===`sustain`},get children(){var n=Cu();return n.addEventListener(`change`,t=>e.onUpdate(e=>({...e,shape:{...e.shape,sustainPoint:Number(t.currentTarget.value)}}))),U(ns,n,()=>[`Sustain Point`]),W(n,F(Be,{get each(){return t().points},children:(e,n)=>(()=>{var e=Su();return W(e,n),O(()=>e.selected=n()===t().sustainPoint),O(()=>e.value=String(n())),e})()})),O(()=>n.value=String(t().sustainPoint)),n}}),r),r.addEventListener(`change`,t=>e.onUpdate(e=>({...e,shape:{...e.shape,releasePoint:Number(t.currentTarget.value)}}))),U(ns,r,()=>[`Release Point`]),W(r,F(Be,{get each(){return t().points},children:(e,n)=>(()=>{var e=Su();return W(e,n),O(()=>e.selected=n()===t().releasePoint),O(()=>e.value=String(n())),e})()})),O(()=>H(n,yu.pointRoleSelectors)),O(()=>r.value=String(t().releasePoint)),n})()}),i),U(ns,a,()=>[`Envelope duration in milliseconds`]),W(a,F(Ma,{label:`Envelope duration`,get"aria-valuetext"(){return`${Math.round(e.durationRatio*e.sampleDuration*1e3)} ms`},get class(){return yu.speedKnob},get value(){return e.durationRatio},get min(){return Math.min(.005/e.sampleDuration,1)},get max(){return Math.max(1/e.sampleDuration,1)},defaultValue:1,size:28,get disabled(){return!e.state},get onChange(){return e.onDurationRatioChange}}),o),W(o,()=>Math.round(e.durationRatio*e.sampleDuration*1e3)),U(ns,s,()=>[`Envelope time multiplier`]),W(s,F(Ma,{label:`Envelope speed`,"aria-label":`Envelope speed`,get class(){return yu.speedKnob},get value(){return e.state?.timeScale??1},min:.1,max:16,step:.5,defaultValue:1,size:28,get disabled(){return!e.state},onChange:t=>e.onUpdate(e=>({...e,timeScale:t}))}),c),W(c,()=>e.state?.timeScale.toFixed(1)??`1.0`,l),U(ns,u,()=>[`Envelope depth`]),W(u,F(Ma,{label:`Envelope depth`,"aria-label":`Envelope depth`,get class(){return yu.speedKnob},get value(){return e.state?.depth??1},min:0,max:1,step:.01,defaultValue:1,size:28,get disabled(){return!e.state},onChange:t=>e.onUpdate(e=>({...e,depth:t}))}),d),W(d,()=>Math.round((e.state?.depth??1)*100),f),p.$$click=()=>e.onReset(),U(ns,p,()=>[()=>`Reset ${e.envId} envelope`]),O(n=>{var l=yu.bar,f=yu.toggles,m=yu.knobsSection,h=yu.envKnobContainer,g=yu.value,_=`${yu.envKnobContainer}`,v=yu.value,y=`${yu.envKnobContainer}`,b=yu.value,x=yu.resetButton,S=!e.state;return l!==n.e&&H(t,n.e=l),f!==n.t&&H(r,n.t=f),m!==n.a&&H(i,n.a=m),h!==n.o&&H(a,n.o=h),g!==n.i&&H(o,n.i=g),_!==n.n&&H(s,n.n=_),v!==n.s&&H(c,n.s=v),y!==n.h&&H(u,n.h=y),b!==n.r&&H(d,n.r=b),x!==n.d&&H(p,n.d=x),S!==n.l&&(p.disabled=n.l=S),n},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0}),O(()=>n.value=e.envId),t})();Qe([`click`]);var Eu=e=>e===`pitch`||e===`pan`?{range:[-1,1],snapTo:[0]}:{range:[0,1],snapTo:[]};function Du(e,t,n){let r=e,i=n;for(let n of t){let t=Math.abs(n-e);t<=i&&(r=n,i=t)}return r}var Ou=(e,t,n)=>Math.min(n,Math.max(t,e)),ku=.001;function Au(e,t,n,[r,i]=[0,1]){let{points:a,sustainPoint:o,releasePoint:s}=e.shape,c=a[0]?.time??0,l={time:Ou(t,c,a.at(-1)?.time??c),value:Ou(n,r,i)};if(a.some(e=>Math.abs(e.time-l.time)<ku))return e;let u=a.findIndex(e=>e.time>l.time),d=u===-1?a.length:u,f=[...a];f.splice(d,0,l);let p=a[d-1];if(p?.tension){let e=(l.time-p.time)/(a[d].time-p.time);f[d-1]={...p,tension:p.tension*e},f[d]={...l,tension:p.tension*(1-e)}}return{...e,shape:{...e.shape,points:f,sustainPoint:o>=d?o+1:o,releasePoint:s>=d?s+1:s}}}function ju(e,t){let{points:n,sustainPoint:r,releasePoint:i}=e.shape;if(!Number.isInteger(t)||n.length<=2||t<=0||t>=n.length-1)return e;let a=n.filter((e,n)=>n!==t),o=e=>e===t?Math.min(t,a.length-2):e>t?e-1:e;return{...e,shape:{...e.shape,points:a,sustainPoint:o(r),releasePoint:o(i)}}}function Mu(e,t,n,r,[i,a]=[0,1]){let{points:o}=e.shape;if(!Number.isInteger(t)||t<0||t>=o.length)return e;let s=o[t],c=(o[t-1]?.time??-1/0)+ku,l=(o[t+1]?.time??1/0)-ku,u=t===0||t===o.length-1||c>l?s.time:Ou(n,c,l),d=Ou(r,i,a);if(s.time===u&&s.value===d)return e;let f=[...o];return f[t]={...s,time:u,value:d},{...e,shape:{...e.shape,points:f}}}var Nu=10;function Pu(e,t,n,r){let{points:i}=e.shape,a=i[t],o=i[t+1];if(!a||!o||a.value===o.value)return e;let s=1/(1+Math.exp(-n/2))+r/(o.value-a.value),c=s<=0?-10:s>=1?Nu:Ou(2*Math.log(s/(1-s)),-10,Nu);if(c===(a.tension??0))return e;let l=[...i];return l[t]={...a,tension:c},{...e,shape:{...e.shape,points:l}}}var Fu={svg:`_svg_x60pa_1`,envelopePath:`_envelopePath_x60pa_21`,fillArea:`_fillArea_x60pa_27`,point:`_point_x60pa_33`,snapLine:`_snapLine_x60pa_42`,dragging:`_dragging_x60pa_49`},Iu=B(`<svg preserveAspectRatio=none><polyline fill=none stroke=currentColor stroke-width=2 vector-effect=non-scaling-stroke>`),Lu=B(`<svg><line x1=0 vector-effect=non-scaling-stroke></svg>`,!1,!0,!1),Ru=B(`<svg><rect width=10 height=10 vector-effect=non-scaling-stroke><title></svg>`,!1,!0,!1),zu=10,Bu=6,Vu=e=>{let[t,n]=D(null),r,i=()=>e.allowAddRemovePoints!==!1,a=()=>e.state.shape.points.at(-1)?.time||1,o=()=>t()?.maxTime??a(),s=()=>e.axis.range,c=t=>t/o()*e.dimensions.width,l=t=>{let[n,r]=s(),i=r-n||1;return e.dimensions.height*(1-(t-n)/i)},u=()=>{let e=j(t)?.pointerId;n(null),r&&e!==void 0&&r.hasPointerCapture(e)&&r.releasePointerCapture(e)};k(()=>{e.resetToken,u()}),M(u),ie(()=>{let e=r.parentElement;e.addEventListener(`dblclick`,p),e.addEventListener(`pointerdown`,_,!0),M(()=>{e.removeEventListener(`dblclick`,p),e.removeEventListener(`pointerdown`,_,!0)})});let d=t=>{let n=r.getBoundingClientRect(),[i,a]=s(),c=i+(1-(t.clientY-n.top)/n.height)*(a-i);return{time:(t.clientX-n.left)/n.width*o(),value:Du(c,e.axis.snapTo,Bu/n.height*(a-i))}},f=e=>{let t=e instanceof Element?e.closest(`[data-point]`):null;if(!t)return null;let n=t.getAttribute(`data-point`),r=Number(n);if(n===null||!Number.isInteger(r)||r<0)console.error(`PointEnvelopeEditor: point handle has an invalid data-point attribute`,n);else return r},p=t=>{if(!i()||t.altKey)return;let n=document.elementFromPoint(t.clientX,t.clientY),r=f(n);if(r===void 0)return;if(r!==null){let t=ju(e.state,r);t!==e.state&&e.onChange(t);return}if(n!==t.currentTarget)return;let{time:a,value:o}=d(t);e.onChange(Au(e.state,a,o,s()))},m=n=>{let i=t();if(!i||n.pointerId!==i.pointerId)return;let{bend:a,pointIndex:o}=i;if(a){let[t,i]=s(),c=(a.clientY-n.clientY)/r.getBoundingClientRect().height*(i-t),l=Pu(e.state,o,a.tension,c);l!==e.state&&e.onChange(l);return}let{time:c,value:l}=d(n),u=Mu(e.state,o,c,l,s());u!==e.state&&e.onChange(u)},h=e=>{e.pointerId===t()?.pointerId&&u()},g=e=>{if(!e.isPrimary||e.button!==0)return;let t=f(e.target);t!=null&&(n({pointerId:e.pointerId,pointIndex:t,maxTime:a()}),r.setPointerCapture(e.pointerId))},_=t=>{if(!t.altKey||!t.isPrimary||t.button!==0||f(t.target)!==null)return;let{time:i}=d(t),{points:o}=e.state.shape,s=o.findIndex((e,t)=>i>=e.time&&i<(o[t+1]?.time??-1/0));s!==-1&&(t.stopImmediatePropagation(),t.preventDefault(),n({pointerId:t.pointerId,pointIndex:s,maxTime:a(),bend:{clientY:t.clientY,tension:o[s].tension??0}}),r.setPointerCapture(t.pointerId))},v=t=>{let n=e.state.shape.mode.type===`sustain`&&t===e.state.shape.sustainPoint,r=t===e.state.shape.releasePoint;return n&&r?`sustain-release`:n?`sustain`:r?`release`:`normal`},y=e=>{let t=v(e);return t===`sustain-release`?`Point ${e}: sustain and release`:t===`sustain`?`Point ${e}: sustain`:t===`release`?`Point ${e}: release`:`Point ${e}`};return(()=>{var n=Iu(),i=n.firstChild;n.addEventListener(`lostpointercapture`,h),n.addEventListener(`pointercancel`,h),n.$$pointerup=h,n.$$pointermove=m,n.$$pointerdown=g;var a=r;return typeof a==`function`?U(a,n):r=n,W(n,F(Be,{get each(){return e.axis.snapTo},children:t=>(()=>{var n=Lu();return O(r=>{var i=Fu.snapLine,a=e.dimensions.width,o=l(t),s=l(t);return i!==r.e&&V(n,`class`,r.e=i),a!==r.t&&V(n,`x2`,r.t=a),o!==r.a&&V(n,`y1`,r.a=o),s!==r.o&&V(n,`y2`,r.o=s),r},{e:void 0,t:void 0,a:void 0,o:void 0}),n})()}),i),W(n,F(Be,{get each(){return e.state.shape.points},children:(e,t)=>(()=>{var n=Ru(),r=n.firstChild;return W(r,()=>y(t())),O(r=>{var i=Fu.point,a=t(),o=v(t()),s=c(e.time)-zu/2,u=l(e.value)-zu/2;return i!==r.e&&V(n,`class`,r.e=i),a!==r.t&&V(n,`data-point`,r.t=a),o!==r.a&&V(n,`data-role`,r.a=o),s!==r.o&&V(n,`x`,r.o=s),u!==r.i&&V(n,`y`,r.i=u),r},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),n})()}),null),O(r=>{var a=`${Fu.svg} ${t()?Fu.dragging:``}`,o=`0 0 ${e.dimensions.width} ${e.dimensions.height}`,s=e.dimensions.width,u=e.dimensions.height,d=Fu.envelopePath+` `+Fu.fillArea,f=jr(e.state.shape.points).map(e=>`${c(e.time)},${l(e.value)}`).join(` `);return a!==r.e&&V(n,`class`,r.e=a),o!==r.t&&V(n,`viewBox`,r.t=o),s!==r.a&&V(n,`width`,r.a=s),u!==r.o&&V(n,`height`,r.o=u),d!==r.i&&V(i,`class`,r.i=d),f!==r.n&&V(i,`points`,r.n=f),r},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),n})()};Qe([`pointerdown`,`pointermove`,`pointerup`]);function Hu(e){let[t,n]=da(`envelopes:selected`,`amp`,e=>typeof e==`string`&&e?e:void 0),[r,i]=D(null),[a,o]=D(1),[s,c]=D([]),[l,u]=D(0),d=(e,t)=>{if(o(e?.sampleDuration||1),!e)return c([]),i(null);let r=e.envelopeIds;if(c(r),!r.includes(t))return r.length?n(r[0]):i(null);i(e.getEnvelope(t))};k(()=>{let n=e(),r=t();if(u(e=>e+1),d(n,r),!n)return;let a=n.onMessage(`envelope:changed`,e=>{e.id===r&&i(e.config)}),o=n.onMessage(`sample:loaded`,()=>d(n,r));M(()=>{a(),o()})});let f=n=>{let a=e();if(!a)return;let o=r();i(n);try{a.updateEnvelope(t(),n)}catch(e){i(o),console.error(`createEnvelopeEditor: failed to apply ${t()} settings`,e)}};return{envId:t,setEnvId:n,envIds:s,state:r,sampleDuration:a,durationRatio:()=>r()?(e()?.getEnvelopeDuration(t())??a())/a():1,enabledState:()=>{let e=r();return e?.enabled?e:void 0},axis:()=>Eu(t()),resetToken:l,commit:f,update:e=>{let t=r();t&&f(e(t))},setDurationRatio:n=>{let r=e();r&&r.sampleDuration>0&&r.updateEnvelope(t(),{durationRatio:n})},reset:()=>{u(e=>e+1),e()?.resetEnvelope(t())}}}var Uu={waveform:`_waveform_og5o5_1`,highlight:`_highlight_og5o5_15`},Wu=B(`<svg><mask maskUnits=userSpaceOnUse y=0 height=1 style=mask-type:luminance></svg>`,!1,!0,!1),Gu=B(`<svg><path vector-effect=non-scaling-stroke></svg>`,!1,!0,!1),Ku=B(`<svg x=0 y=0 preserveAspectRatio=none pointer-events=none aria-hidden=true><path vector-effect=non-scaling-stroke>`),qu=B(`<svg><rect y=0 height=1 fill=white></svg>`,!1,!0,!1),Ju=14400,Yu=1200,Xu=e=>Math.max(-1,Math.min(1,e)),Zu=(e=0,t=1)=>{let n=Number.isFinite(e)?Math.max(0,Math.min(1,e)):0,r=Number.isFinite(t)?Math.max(0,Math.min(1,t)):1;return n<r?{start:n,end:r}:{start:0,end:1}},Qu=(e=Yu)=>Number.isFinite(e)?Math.max(1,Math.floor(e)):Yu;function $u(e,t=Yu,n=0,r=1){if(!e.length||!e.numberOfChannels)return[];let i=Zu(n,r),a=Math.floor(i.start*e.length),o=Math.ceil(i.end*e.length)-a,s=Math.min(o,Qu(t)),c=Array.from({length:e.numberOfChannels},(t,n)=>e.getChannelData(n));return Array.from({length:s},(e,t)=>{let n=a+Math.floor(t*o/s),r=a+Math.floor((t+1)*o/s),i=1,l=-1;for(let e of c)for(let t=n;t<r;t+=1){let n=Xu(e[t]??0);i=Math.min(i,n),l=Math.max(l,n)}return{min:i,max:l}})}var ed=e=>(1-e)/2,td=(e,t,n)=>e.map((r,i)=>{let a=t+(i+.5)/e.length*(n-t);return`${i?`L`:`M`}${a} ${ed(r.max)}V${ed(r.min)}`}).join(``);function nd(e,t=Yu,n=0,r=1){if(!e.length||!e.numberOfChannels)return``;let i=Zu(n,r),a=Math.floor(i.start*e.length),o=Math.ceil(i.end*e.length);if(o-a>Ju)return td($u(e,t,i.start,i.end),i.start,i.end);let s=Math.max(0,a-1),c=Math.min(e.length-1,o);return Array.from({length:e.numberOfChannels},(t,n)=>{let r=e.getChannelData(n),i=[];for(let t=s;t<=c;t+=1){let n=ed(Xu(r[t]??0));i.push(`${t===s?`M`:`L`}${t/e.length} ${n}`)}return c===e.length-1&&i.push(`L1 ${ed(Xu(r[c]??0))}`),i.join(``)}).join(``)}var rd=e=>{let t=A(()=>Zu(e.start,e.end)),n=A(()=>{let n=e.buffer,{start:r,end:i}=t();return n?nd(n,e.peakCount,r,i):``}),r=de(()=>e.children),i=Re();return(()=>{var a=Ku(),o=a.firstChild,s=e.ref;return typeof s==`function`?U(s,a):e.ref=a,W(a,F(He,{get when(){return e.highlights?.length},get children(){return[(()=>{var n=Wu();return V(n,`id`,i),W(n,F(Ve,{get each(){return e.highlights},children:e=>(()=>{var t=qu();return O(n=>{var r=e().start,i=e().end-e().start;return r!==n.e&&V(t,`x`,n.e=r),i!==n.t&&V(t,`width`,n.t=i),n},{e:void 0,t:void 0}),t})()})),O(e=>{var r=t().start,i=t().end-t().start;return r!==e.e&&V(n,`x`,e.e=r),i!==e.t&&V(n,`width`,e.t=i),e},{e:void 0,t:void 0}),n})(),(()=>{var e=Gu();return V(e,`mask`,`url(#${i})`),O(t=>{var r=Uu.highlight,i=n();return r!==t.e&&V(e,`class`,t.e=r),i!==t.t&&V(e,`d`,t.t=i),t},{e:void 0,t:void 0}),e})()]}}),null),W(a,r,null),O(r=>{var i=`${Uu.waveform} ${e.class??``}`,s=e.dimensions.width,c=e.dimensions.height,l=`${t().start} 0 ${t().end-t().start} 1`,u=n();return i!==r.e&&V(a,`class`,r.e=i),s!==r.t&&V(a,`width`,r.t=s),c!==r.a&&V(a,`height`,r.a=c),l!==r.o&&V(a,`viewBox`,r.o=l),u!==r.i&&V(o,`d`,r.i=u),r},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),a})()},id={frame:`_frame_75aky_1`,layers:`_layers_75aky_9`},ad=B(`<div><div>`),od=e=>(()=>{var t=ad(),n=t.firstChild,r=e.ref;return typeof r==`function`?U(r,n):e.ref=n,W(n,()=>e.children),O(r=>{var i=id.frame,a=id.layers,o=`${e.dimensions.height}px`;return i!==r.e&&H(t,r.e=i),a!==r.t&&H(n,r.t=a),o!==r.a&&it(n,`height`,r.a=o),r},{e:void 0,t:void 0,a:void 0}),t})(),sd=384,cd=e=>e?Math.min(1,sd/e):1/100;function ld(e,t,n,r=cd()){if(!Number.isFinite(t)||!Number.isFinite(n)||n<=0)return e;t=Math.max(0,Math.min(1,t));let i=e.end-e.start,a=Math.max(r,Math.min(1,i*n)),o=e.start+t*i,s=Math.max(0,Math.min(1-a,o-t*a));return{start:s,end:s+a}}function ud(e){let[t,n]=D({start:0,end:1}),r=r=>{let i=t();(r.start!==i.start||r.end!==i.end)&&(n(r),e.onChange?.(r,i))};return{range:t,attach:n=>{let i=!1,a=1,o=null,s=null,c=()=>{let e=s?.pointerId;s=null,e!==void 0&&n.hasPointerCapture(e)&&n.releasePointerCapture(e)},l=(t,n)=>{let r=e.viewport();if(!r||!Number.isFinite(t)||!Number.isFinite(n))return null;let i=r.getBoundingClientRect();return i.width>0&&i.height>0&&t>=i.left&&t<=i.right&&n>=i.top&&n<=i.bottom?r:null},u=(n,i,a)=>{if(!Number.isFinite(a)||a<=0)return;let o=n.getBoundingClientRect();if(!o.width)return;let s=Math.max(0,Math.min(1,(i-o.left)/o.width));r(ld(t(),s,a,cd(e.sampleCount?.())))},d=e=>{if(!e.isPrimary){c();return}if(e.button!==0||i||t().end-t().start>=1||e.target instanceof Element&&e.target.closest(`[data-point]`))return;let n=l(e.clientX,e.clientY);n&&(s={pointerId:e.pointerId,x:e.clientX,width:n.getBoundingClientRect().width,range:t()})},f=e=>{if(!s||e.pointerId!==s.pointerId)return;if(!(e.buttons&1)){c();return}if(!n.hasPointerCapture(e.pointerId)){if(Math.abs(e.clientX-s.x)<4)return;n.setPointerCapture(e.pointerId)}let t=s.range.end-s.range.start,i=(e.clientX-s.x)/s.width*t,a=Math.max(0,Math.min(1-t,s.range.start-i));r({start:a,end:a+t})},p=e=>{e.pointerId===s?.pointerId&&c()},m=e=>{e.target===n&&p(e)},h=e=>{let n=l(e.clientX,e.clientY);if(!n)return;if(!e.ctrlKey){let a=t(),o=a.end-a.start;if(o>=1||!e.deltaX||(e.preventDefault(),i))return;c();let s=n.getBoundingClientRect().width,l=e.deltaMode===1?16:e.deltaMode===2?s:1,u=Math.max(0,Math.min(1-o,a.start+e.deltaX*l/s*o));r({start:u,end:u+o});return}if(e.preventDefault(),i)return;c();let a=e.deltaMode===1?16:e.deltaMode===2?n.clientHeight:1;u(n,e.clientX,Math.exp(e.deltaY*a*.01))},g=e=>{let t=e;o=l(t.clientX,t.clientY),o&&(c(),e.preventDefault(),i=!0,a=1)},_=e=>{if(!i||!o)return;e.preventDefault();let t=e;!Number.isFinite(t.scale)||t.scale<=0||(u(o,t.clientX,a/t.scale),a=t.scale)},v=e=>{i&&e.preventDefault(),i=!1,o=null};n.addEventListener(`pointerdown`,d),n.addEventListener(`pointermove`,f),n.addEventListener(`pointerup`,p),n.addEventListener(`pointercancel`,p),n.addEventListener(`lostpointercapture`,m),n.addEventListener(`wheel`,h,{passive:!1}),n.addEventListener(`gesturestart`,g,{passive:!1}),n.addEventListener(`gesturechange`,_,{passive:!1}),n.addEventListener(`gestureend`,v,{passive:!1}),M(()=>{c(),n.removeEventListener(`pointerdown`,d),n.removeEventListener(`pointermove`,f),n.removeEventListener(`pointerup`,p),n.removeEventListener(`pointercancel`,p),n.removeEventListener(`lostpointercapture`,m),n.removeEventListener(`wheel`,h),n.removeEventListener(`gesturestart`,g),n.removeEventListener(`gesturechange`,_),n.removeEventListener(`gestureend`,v)})},reset:()=>r({start:0,end:1}),resetViewport:()=>n({start:0,end:1})}}var dd=B(`<select aria-label="Keyboard keymap"title="Select Keyboard Keymap">`),fd=B(`<option>`),pd=[{value:`piano`,label:`Piano`},{value:`major`,label:`Major`},{value:`minor`,label:`Minor`},{value:`pentatonic`,label:`Pentatonic`},{value:`chromatic`,label:`Chromatic`}],md=e=>(()=>{var t=dd();return t.addEventListener(`change`,t=>e.onChange(t.currentTarget.value)),W(t,F(Be,{each:pd,children:e=>(()=>{var t=fd();return W(t,()=>e.label),O(()=>t.value=e.value),t})()})),O(()=>t.value=e.value),t})();if(window.customElements){class e extends HTMLElement{constructor(){super(),this.addEventListener(`mousedown`,this.pointerdown,{passive:!1}),this.addEventListener(`touchstart`,this.pointerdown,{passive:!1}),this.addEventListener(`wheel`,this.wheel,{passive:!1}),this.addEventListener(`mouseover`,this.pointerover),this.addEventListener(`mouseout`,this.pointerout),this.hover=this.drag=0,this.basestyle=`
.webaudioctrl-tooltip{
  display:inline-block;
  position:absolute;
  margin:0 -1000px;
  z-index: 999;
  background:#eee;
  color:#000;
  border:1px solid #666;
  border-radius:4px;
  padding:5px 10px;
  text-align:center;
  left:0; top:0;
  font-size:11px;
  opacity:0;
  visibility:hidden;
}
`}sendEvent(e){let t=document.createEvent(`HTMLEvents`);t.initEvent(e,!1,!0),this.dispatchEvent(t)}getAttr(e,t){let n=this.getAttribute(e);return n==null?t:typeof t==`number`?n==`true`?1:(n=+n,isNaN(n)?0:n):n}showtip(e){this.ttframe&&(this.ttframe.style.opacity=0,this.ttframe.style.visibility=`hidden`)}pointerover(e){this.hover=1,this.showtip(.6)}pointerout(e){this.hover=0,this.showtip(0)}wheel(e){}pointerdown(e){}}customElements.define(`webaudio-keyboard`,class extends e{connectedCallback(){let e;e=this.attachShadow?this.attachShadow({mode:`open`}):this,e.innerHTML=`<style>
${this.basestyle}
:host{
  display:inline-block;
  position:relative;
  margin:0;
  padding:0;
  font-family: sans-serif;
  font-size: 11px;
}
.webaudio-keyboard-body{
  display:inline-block;
  margin:0;
  padding:0;
  vertical-align:bottom;
}
</style>
<canvas class='webaudio-keyboard-body' tabindex='1' touch-action='none'></canvas><div class='webaudioctrl-tooltip'></div>
`,this.elem=this.cv=e.childNodes[2],this.ttframe=e.childNodes[3],this.ctx=this.cv.getContext(`2d`),this._values=[],this.enable=this.getAttr(`enable`,1),this._width=this.getAttr(`width`,480),this.hasOwnProperty(`width`)||Object.defineProperty(this,"width",{get:()=>this._width,set:e=>{this._width=e,this.setupImage()}}),this._height=this.getAttr(`height`,128),this.hasOwnProperty(`height`)||Object.defineProperty(this,"height",{get:()=>this._height,set:e=>{this._height=e,this.setupImage()}}),this._min=this.getAttr(`min`,0),this.hasOwnProperty(`min`)||Object.defineProperty(this,"min",{get:()=>this._min,set:e=>{this._min=+e,this.setupImage()}}),this._keys=this.getAttr(`keys`,25),this.hasOwnProperty(`keys`)||Object.defineProperty(this,"keys",{get:()=>this._keys,set:e=>{this._keys=+e,this.setupImage()}}),this._colors=this.getAttr(`colors`,`#222;#eee;#ccc;#333;#000;#e88;#c44;#c33;#800`),this.hasOwnProperty(`colors`)||Object.defineProperty(this,"colors",{get:()=>this._colors,set:e=>{this._colors=e,this.setupImage()}}),this.press=0,this.setupImage(),this.digits=0}disconnectedCallback(){this._removePointerListeners?.()}setupImage(){this.cv.style.width=this.width+`px`,this.cv.style.height=this.height+`px`,this.bheight=this.height*.55,this.kp=[0,7/12,1,21/12,2,3,42/12,4,56/12,5,70/12,6],this.kf=[0,1,0,1,0,0,1,0,1,0,1,0],this.ko=[0,0,14/12-1,0,28/12-2,35/12-3,0,49/12-4,0,63/12-5,0,77/12-6],this.kn=[0,2,4,5,7,9,11],this.coltab=this.colors.split(`;`),this.cv.width=this.width,this.cv.height=this.height,this.cv.style.width=this.width+`px`,this.cv.style.height=this.height+`px`,this.style.height=this.height+`px`,this.bheight=this.height*.55,this.max=this.min+this.keys-1,this.dispvalues=[],this.valuesold=[],this.kf[this.min%12]&&--this.min,this.kf[this.max%12]&&++this.max,this.redraw()}redraw(){function e(e,t,n,r,i,a,o,s){if(s){let i=e.createLinearGradient(t,n,t+r,n);i.addColorStop(0,o),i.addColorStop(1,s),e.fillStyle=i}else e.fillStyle=o;e.beginPath(),e.moveTo(t,n),e.lineTo(t+r,n),e.lineTo(t+r,n+i-a),e.quadraticCurveTo(t+r,n+i,t+r-a,n+i),e.lineTo(t+a,n+i),e.quadraticCurveTo(t,n+i,t,n+i-a),e.lineTo(t,n),e.fill()}this.ctx.fillStyle=this.coltab[0],this.ctx.fillRect(0,0,this.width,this.height);let t=7*(this.min/12|0)+this.kp[this.min%12],n=7*(this.max/12|0)+this.kp[this.max%12]-t;this.wwidth=(this.width-1)/(n+1),this.bwidth=this.wwidth*7/12;let r=this.bheight,i=Math.min(8,this.wwidth*.2);for(let t=this.min,n=0;t<=this.max;++t)if(this.kf[t%12]==0){let r=this.wwidth*n+++1;this.dispvalues.indexOf(t)>=0?e(this.ctx,r,1,this.wwidth-1,this.height-2,i,this.coltab[5],this.coltab[6]):e(this.ctx,r,1,this.wwidth-1,this.height-2,i,this.coltab[1],this.coltab[2])}i=Math.min(8,this.bwidth*.3);for(let t=this.min;t<this.max;++t)if(this.kf[t%12]){let n=this.wwidth*this.ko[this.min%12]+this.bwidth*(t-this.min)+1;this.dispvalues.indexOf(t)>=0?e(this.ctx,n,1,this.bwidth,r,i,this.coltab[7],this.coltab[8]):e(this.ctx,n,1,this.bwidth,r,i,this.coltab[3],this.coltab[4]),this.ctx.strokeStyle=this.coltab[0],this.ctx.stroke()}}_setValue(e){return this.step&&(e=Math.round((e-this.min)/this.step)*this.step+this.min),this._value=Math.min(this.max,Math.max(this.min,e)),this._value==this.oldvalue?0:(this.oldvalue=this._value,this.redraw(),this.showtip(0),1)}setValue(e,t){this._setValue(e)&&t&&(this.sendEvent(`input`),this.sendEvent(`change`))}wheel(e){}pointerdown(e){this._removePointerListeners?.(),this.cv.focus(),this.enable&&++this.press;let t=e=>{if(!this.enable)return;let t=this.getBoundingClientRect(),n=[],r;r=e.touches?e.targetTouches:this.press?[e]:[],r.length>0&&(this.drag=1);for(let e=0;e<r.length;++e){let i=this.height/t.height,a=(r[e].clientX-t.left)*i,o=(r[e].clientY-t.top)*i,s,c,l;o>=0&&o<this.height&&(o<this.bheight?(s=a-this.wwidth*this.ko[this.min%12],c=this.min+(s/this.bwidth|0)):(c=a/this.wwidth|0,l=this.kp[this.min%12],c+=l,c=this.min+(c/7|0)*12+this.kn[c%7]-this.kn[l%7]),c>=this.min&&c<=this.max&&n.push(c))}n.sort(),this.values=n,this.sendevent(),this.redraw()},n=e=>{this.enable&&(this.press=e.touches?e.touches.length:0,t(e),this.sendevent(),this.press==0&&i(),this.redraw()),this.drag=0,e.preventDefault()},r=e=>{e.preventDefault()},i=()=>{window.removeEventListener(`mousemove`,t),window.removeEventListener(`touchmove`,t,{passive:!1}),window.removeEventListener(`mouseup`,n),window.removeEventListener(`touchend`,n),window.removeEventListener(`touchcancel`,n),document.body.removeEventListener(`touchstart`,r,{passive:!1}),this._removePointerListeners===i&&(this._removePointerListeners=null)};this._removePointerListeners=i,window.addEventListener(`mousemove`,t),window.addEventListener(`touchmove`,t,{passive:!1}),window.addEventListener(`mouseup`,n),window.addEventListener(`touchend`,n),window.addEventListener(`touchcancel`,n),document.body.addEventListener(`touchstart`,r,{passive:!1}),t(e),e.preventDefault(),e.stopPropagation()}sendevent(){let e=[];for(let t=0,n=this.valuesold.length;t<n;++t)this.values.indexOf(this.valuesold[t])<0&&e.push([0,this.valuesold[t]]);for(let t=0,n=this.values.length;t<n;++t)this.valuesold.indexOf(this.values[t])<0&&e.push([1,this.values[t]]);if(e.length){this.valuesold=this.values;for(let t=0;t<e.length;++t){this.setdispvalues(e[t][0],e[t][1]);let n=document.createEvent(`HTMLEvents`);n.initEvent(`pointer`,!0,!0),n.note=e[t],this.dispatchEvent(n)}}}setdispvalues(e,t){let n=this.dispvalues.indexOf(t);e?n<0&&this.dispvalues.push(t):n>=0&&this.dispvalues.splice(n,1)}setNote(e,t,n,r){let i=n&&r-n.currentTime;i>0?setTimeout(()=>{this.setNote(e,t)},i*1e3):(this.setdispvalues(e,t),this.redraw())}})}var hd=B(`<div id=piano-keyboard class="piano-keyboard piano-keyboard-control"><webaudio-keyboard>`,!0,!1,!1),gd=25,_d=e=>{let t,n,[r,i]=D(300),a=new Set,o=()=>{let t=Object.values(e.keymap);return{min:(t.length?Math.min(...t):48)+e.octaveOffset*12,keys:gd}},s=t=>{let[n,r]=t.note;e.player&&(n===1?As(e.player,r,100,t.timeStamp):js(e.player,r,t.timeStamp))};return ie(()=>{t.addEventListener(`pointer`,s);let e=new ResizeObserver(([e])=>{let t=Math.floor(e.contentRect.width);t>0&&i(t)});e.observe(n),M(()=>{t.removeEventListener(`pointer`,s),e.disconnect()})}),k(()=>{let{min:n,keys:i}=o();t.width=r(),t.height=e.height??60,t.min=n,t.keys=i,a=new Set}),k(()=>{o();let n=new Set(e.pressedNotes);for(let e of a)n.has(e)||t.setNote(0,e);for(let e of n)a.has(e)||t.setNote(1,e);a=n}),(()=>{var e=hd(),r=e.firstChild,i=n;typeof i==`function`?U(i,e):n=e;var a=t;return typeof a==`function`?U(a,r):t=r,r._$owner=oe(),e})()},vd=B(`<select aria-label="Scale root note"title="Select Scale Root Note">`),yd=B(`<option>`),bd=[`C`,`C#`,`D`,`D#`,`E`,`F`,`F#`,`G`,`G#`,`A`,`A#`,`B`],xd=e=>(()=>{var t=vd();return t.addEventListener(`change`,t=>e.onChange(t.currentTarget.value)),W(t,F(Be,{each:bd,children:e=>(()=>{var t=yd();return t.value=e,W(t,e),t})()})),O(()=>t.value=e.value),t})(),Sd=B(`<div class=sampler-status role=status aria-live=polite aria-atomic=true style=font-family:monospace;font-size:12px>`),Cd=e=>(()=>{var t=Sd();return W(t,(()=>{var t=z(()=>!!e.error);return()=>t()?`Error: ${e.error}`:z(()=>!e.audioInitialized)()?`Click to start`:e.sampleLoaded?`Sample loaded`:`Initialized`})()),t})(),wd=e=>e instanceof HTMLElement?e.isContentEditable||e instanceof HTMLTextAreaElement?!0:e instanceof HTMLInputElement&&[`text`,`search`,`email`,`password`,`url`,`tel`].includes(e.type):!1,Td=({player:e,keymap:t,octaveOffset:n,setOctaveOffset:r})=>{let[i,a]=D(new Set),[o,s]=D(!1),[c,l]=D(!1),u=new Map,d=!1,f=!1,p=()=>{a(new Set([...u.values()].map(({note:e})=>e)))},m=()=>{let t=o()||d,n=c()||d||f;if(u.size===0&&!t&&!n)return;let r=new Set,i=e();i&&r.add(i);for(let e of u.values())r.add(e.player);for(let e of r)t&&e.setLoopEnabled(!1),n&&e.setHoldEnabled(!1);for(let e of u.values())js(e.player,e.note);u.clear(),p(),d=!1,f=!1,s(!1),l(!1)},h=i=>{if(wd(i.target)||i.metaKey||i.ctrlKey||i.altKey)return;let a=t()[i.code];if((i.code===`Backquote`||i.code===`Space`||a!==void 0)&&(i.preventDefault(),i.target instanceof HTMLElement&&i.target.blur()),i.repeat)return;if(i.code===`Backquote`){let e=i.shiftKey?1:-1;r(t=>Math.max(-3,Math.min(3,t+e)))}let o=e();if(!o)return;i.code===`Space`?(i.stopPropagation(),d=!0):i.code===`ShiftRight`&&(f=!0);let c=(i.code===`CapsLock`||i.getModifierState(`CapsLock`))!==d,m=f!==d;if(s(c),l(m),o.setLoopEnabled(c),o.setHoldEnabled(m),a===void 0||u.has(i.code))return;let h=a+n()*12;u.set(i.code,{note:h,player:o}),p(),As(o,h,100,i.timeStamp)},g=t=>{let n=u.get(t.code);if(n&&(js(n.player,n.note,t.timeStamp),u.delete(t.code),p()),wd(t.target))return;let r=e();if(r){if(t.code===`CapsLock`)s(!1),r.setLoopEnabled(!1);else if(t.code===`ShiftRight`){f=!1;let e=f!==d;l(e),r.setHoldEnabled(e)}else if(t.code===`Space`){d=!1;let e=t.getModifierState(`CapsLock`),n=f;s(e),l(n),r.setLoopEnabled(e),r.setHoldEnabled(n)}}};return ie(()=>{document.addEventListener(`keydown`,h),document.addEventListener(`keyup`,g),window.addEventListener(`blur`,m)}),M(()=>{document.removeEventListener(`keydown`,h),document.removeEventListener(`keyup`,g),window.removeEventListener(`blur`,m),m()}),{pressedNotes:i,loopEnabled:o,holdEnabled:c,releasePressedNotes:m}},Ed=B(`<svg xmlns=http://www.w3.org/2000/svg viewBox="0 0 24 24"stroke-width=2 fill=none stroke=currentColor><path d="M 12 0.75 L 12 16.084 M 24 15.334 L 24 20.444 C 24 21.856 22.857 23 21.444 23 L 2.667 23 C 1.254 23 0 21.856 0 20.444 L 0 15.334 M 5.339 7.14 L 12 0.75 L 18.661 7.14">`),Dd=B(`<label><input type=file accept=audio/* aria-label="Upload Sample">`),Od=()=>Ed(),kd=e=>{let t=t=>{let n=t.currentTarget,r=n.files?.[0];n.value=``,r&&e.onFile(r)};return(()=>{var n=Dd(),r=n.firstChild;return U(ns,n,()=>[`Upload Sample`]),r.addEventListener(`change`,t),W(n,F(Od,{}),null),O(t=>{var i=`${Xl.button} ${e.disabled?Xl.disabled:``} ${e.class||``}`,a=e.disabled,o=Xl.input;return i!==t.e&&H(n,t.e=i),a!==t.t&&(r.disabled=t.t=a),o!==t.a&&H(r,t.a=o),t},{e:void 0,t:void 0,a:void 0}),n})()},Ad=B(`<fieldset id=sample-group class="control-group sample-group"><legend aria-hidden=true>&nbsp;</legend><div class="expandable-content knob-grid"><div class=flex-col><button class=reset-button aria-label="Reset Knobs"><svg xmlns=http://www.w3.org/2000/svg viewBox="0 0 256 256"fill=none><path d="M139.141 232.184c78.736 0 127.946-85.236 88.579-153.424-39.369-68.187-137.789-68.187-177.158 0A102.125 102.125 0 0 0 43.71 93.1m62.258-5.371c-14.966 5.594-35.547 10.026-48.737 19.272-2.137 1.497-26.015 16.195-26.049 13.991C27.503 98.21 13.21 75.873 13.21 52.583">`),jd=e=>(()=>{var t=Ad(),n=t.firstChild.nextSibling,r=n.firstChild,i=r.firstChild;return W(n,F(Y,{param:`volume`,get player(){return e.player}}),r),W(r,F(kd,{get onFile(){return e.onFile},get disabled(){return!e.player}}),i),i.$$click=()=>ka(ma),U(ns,i,()=>[`Reset Knobs`]),O(()=>i.disabled=!e.sampleLoaded),t})();Qe([`click`]);var Md={},Nd=e=>_c()===`resample`?{type:`audio-node`,node:e.output}:_c()===`share`?{type:`display`,options:{video:{displaySurface:`monitor`}}}:{type:`microphone`,deviceId:yc()||void 0},Pd=async(e,t)=>{let n=Nd(e),r=n.type===`microphone`?n.deviceId:void 0;try{return await t(n)}catch(n){if(n?.name!==`OverconstrainedError`||!r||yc()!==r)throw n;return bc(``),t(Nd(e))}},Fd=48,Id=e=>{let t=e.getChannelData(0),n=Math.max(1,Math.floor(t.length/Fd));return Array.from({length:Fd},(e,r)=>{let i=0;for(let e=r*n;e<Math.min(t.length,(r+1)*n);e+=4)i=Math.max(i,Math.abs(t[e]));return i})},Ld=(e,t)=>{let[n,r]=D(`IDLE`),[i,a]=D(),o=()=>xc()??i(),[s,c]=D(-1/0),[l,u]=D(!1),[d,f]=D(null),[p,m]=D([]),h=null,g=()=>n()===`REQUESTING_INPUT`||n()===`FINALIZING`;k(()=>{let n=e();if(!n)return;let i=Ei(Nc(n));h=i,i.onMessage(`state-change`,({state:e})=>{r(e),e===`RECORDING`&&m([]),e===`IDLE`&&c(-1/0)}),i.onMessage(`record:armed`,({thresholdDb:e})=>a(e)),i.onMessage(`record:level`,({peakDb:e})=>{c(e),i.state===`RECORDING`&&m(t=>[...t.slice(-47),10**(e/20)])}),i.onMessage(`record:stop`,({buffer:e})=>{f(e),m(Id(e)),n.disposed||t(e,Md)}),i.onMessage(`record:error`,({error:e})=>console.error(`Recording failed:`,e)),M(()=>{i.dispose(),h===i&&(h=null),r(`IDLE`),c(-1/0),f(null),m([])})});let _=async()=>{let t=e(),n=h;if(n&&t)try{switch(n.state){case`IDLE`:case`MONITORING`:await Pd(t,e=>n.arm({input:e,startThresholdDb:o(),stopOnSilence:!0,metering:!0}));break;case`ARMED`:await n.start();break;case`RECORDING`:await n.stop()}}catch(e){console.error(`Recording failed:`,e)}},v=e=>{Sc(e),h?.state===`ARMED`&&h.setStartThresholdDb(e)},y=async()=>{let t=e(),n=h;if(n&&t&&!l()){u(!0);try{let e=await Pd(t,e=>n.measureNoiseFloor({input:e}));e&&v(Math.round(e.startThresholdDb))}catch(e){console.error(`Measuring noise floor failed:`,e)}finally{u(!1)}}},b=e=>{e.key===`Escape`&&h?.cancel()};return document.addEventListener(`keydown`,b),M(()=>document.removeEventListener(`keydown`,b)),{state:n,busy:g,threshold:o,peak:s,measuring:l,take:d,wave:p,pressRecord:_,setThresholdDb:v,measure:y}},Rd={button:`_button_1jlyq_3`,pulse:`_pulse_1jlyq_1`},zd=B(`<button type=button aria-label="Record Sample"><i>`),Bd=e=>(()=>{var t=zd();return t.$$click=()=>void e.recorder.pressRecord(),U(ns,t,()=>[`top`,`Arm recording · Esc cancels`]),O(n=>{var r=Rd.button,i=e.recorder.state(),a=e.disabled||e.recorder.busy();return r!==n.e&&H(t,n.e=r),i!==n.t&&V(t,`data-state`,n.t=i),a!==n.a&&(t.disabled=n.a=a),n},{e:void 0,t:void 0,a:void 0}),t})();Qe([`click`]);var Vd={meter:`_meter_z9and_3`},Hd=B(`<input type=range max=0 step=1 aria-label="Recording start threshold"title="Sensitivity: how loud a sound must be to start recording">`),Ud=e=>{let t=()=>e.recorder.threshold()??-30,n=()=>(1-Math.max(-60,Math.min(0,e.recorder.peak()))/-60)*100;return(()=>{var r=Hd();return r.$$input=t=>e.recorder.setThresholdDb(t.currentTarget.valueAsNumber),U(ns,r,()=>[`bottom`,`Gain threshold to start recording`]),V(r,`min`,-60),O(i=>{var a=Vd.meter,o=`${n()}%`,s=`${t()} dB`,c=e.disabled||e.recorder.state()===`RECORDING`;return a!==i.e&&H(r,i.e=a),o!==i.t&&it(r,`--level`,i.t=o),s!==i.a&&V(r,`aria-valuetext`,i.a=s),c!==i.o&&(r.disabled=i.o=c),i},{e:void 0,t:void 0,a:void 0,o:void 0}),O(()=>r.value=t()),r})()};Qe([`input`]);var Wd={wave:`_wave_9vewi_1`},Gd=B(`<svg viewBox="0 0 100 24"preserveAspectRatio=none aria-hidden=true><path>`),Kd=e=>(()=>{var t=Gd(),n=t.firstChild;return O(r=>{var i=Wd.wave,a=e.recorder.wave().map((e,t,n)=>`M${t*100/n.length},${12-Math.max(.5,e*12)}v${Math.max(1,e*24)}`).join(` `);return i!==r.e&&V(t,`class`,r.e=i),a!==r.t&&V(n,`d`,r.t=a),r},{e:void 0,t:void 0}),t})(),qd={button:`_button_ft9bn_1`},Jd=B(`<button type=button aria-label=Auto>Ⓐ`),Yd=e=>(()=>{var t=Jd();return t.$$click=()=>void e.recorder.measure(),U(ns,t,()=>[`right`,`Auto threshold`]),O(n=>{var r=qd.button,i=e.disabled||e.recorder.measuring()||e.recorder.state()!==`IDLE`;return r!==n.e&&H(t,n.e=r),i!==n.t&&(t.disabled=n.t=i),n},{e:void 0,t:void 0}),t})();Qe([`click`]);var Xd={button:`_button_14fzn_1`},Zd=B(`<button type=button title="Preview the last take"><i>`),Qd=e=>{let[t,n]=D(null),r=0,i=()=>{r++,t()?.stop(),n(null)},a=async()=>{let i=e.player,a=e.recorder.take();if(!i||!a)return;let o=Nc(i),s=++r;if(await o.resume(),s!==r)return;let c=new AudioBufferSourceNode(o,{buffer:a});c.connect(o.destination),c.onended=()=>{c.disconnect(),t()===c&&n(null)},c.start(),n(c)};return k(()=>{e.recorder.state()===`IDLE`&&e.recorder.take()||i()}),M(i),(()=>{var n=Zd();return n.$$click=()=>t()?i():void a(),O(r=>{var i=Xd.button,a=t()!==null,o=t()?`Stop take`:`Play take`,s=!e.recorder.take()||e.recorder.state()!==`IDLE`;return i!==r.e&&H(n,r.e=i),a!==r.t&&V(n,`data-playing`,r.t=a),o!==r.a&&V(n,`aria-label`,r.a=o),s!==r.o&&(n.disabled=r.o=s),r},{e:void 0,t:void 0,a:void 0,o:void 0}),n})()};Qe([`click`]);var $d=B(`<select aria-label="Audio input source">`),ef=B(`<option>`),tf=[{value:`audio-input`,label:`Device`},{value:`share`,label:`Share`},{value:`resample`,label:`ReSample`}],nf=e=>(()=>{var t=$d();return t.addEventListener(`change`,t=>e.onChange(t.currentTarget.value)),U(ns,t,()=>[`bottom`,`Choose source`]),W(t,F(Be,{each:tf,children:e=>(()=>{var t=ef();return W(t,()=>e.label),O(()=>t.value=e.value),t})()})),O(()=>H(t,e.class)),O(()=>t.value=e.value),t})(),rf={recorder:`_recorder_1xieu_3`,buttons:`_buttons_1xieu_15`,row:`_row_1xieu_22`,source:`_source_1xieu_30`,device:`_device_1xieu_42`},af=B(`<div role=group aria-label="Sample recorder"><div></div><div></div><div>`),of=!1,sf=e=>{let t=Ld(()=>e.player,(t,n)=>e.loadTake(t,n));return(()=>{var n=af(),r=n.firstChild,i=r.nextSibling,a=i.nextSibling;return W(r,F(Bd,{recorder:t,get disabled(){return!e.player}}),null),W(r,F(Qd,{recorder:t,get player(){return e.player}}),null),W(n,F(He,{get when(){return of},get children(){return F(Kd,{recorder:t})}}),i),W(i,F(Ud,{recorder:t,get disabled(){return!e.player}}),null),W(i,F(Yd,{recorder:t,get disabled(){return!e.player}}),null),W(a,F(nf,{get class(){return rf.source},get value(){return _c()},onChange:vc}),null),W(a,F(cs,{get class(){return rf.device},get disabled(){return _c()!==`audio-input`},get value(){return yc()},onChange:bc}),null),O(e=>{var t=rf.recorder,o=rf.buttons,s=rf.row,c=rf.row;return t!==e.e&&H(n,e.e=t),o!==e.t&&H(r,e.t=o),s!==e.a&&H(i,e.a=s),c!==e.o&&H(a,e.o=c),e},{e:void 0,t:void 0,a:void 0,o:void 0}),n})()},cf=B(`<fieldset id=record-group class="control-group record-group"><legend class=expandable-legend>Record</legend><div class="expandable-content flex-col">`),lf=e=>(()=>{var t=cf(),n=t.firstChild.nextSibling;return W(n,F(sf,{get player(){return e.player},get loadTake(){return e.loadTake}})),t})(),uf=new URL(`sine-UjApZfR_.svg`,import.meta.url).href,df=`data:image/svg+xml,%3csvg%20id='sawtooth'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20512%20512'%20width='512px'%20height='512px'%20%3e%3cpath%20fill='none'%20stroke='currentColor'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='30'%20d='M38.4%20256h102.4c4.8-19.836%204.8-30.353%209.6-30.353s4.8-9.49%209.6-9.49%204.8-20.129%209.6-20.129%204.8-21.232%209.6-21.232%204.8-19.355%209.6-19.355%204.8-19.29%209.6-19.29%204.8-21.767%209.6-21.767%204.8-20.04%209.6-20.04%204.8-17.076%209.6-17.076S232%2051.2%20236.8%2051.2s4.8%2085.445%209.6%2085.445%204.8%2079.187%209.6%2079.187%204.8%2080.336%209.6%2080.336%204.8%2079.187%209.6%2079.187%204.8%2085.445%209.6%2085.445%204.8-26.068%209.6-26.068%204.8-17.076%209.6-17.076%204.8-20.04%209.6-20.04%204.8-21.766%209.6-21.766%204.8-19.29%209.6-19.29%204.8-19.356%209.6-19.356%204.8-21.232%209.6-21.232%204.8-10.167%209.6-10.167%204.8-9.334%209.6-9.334V256h102.4'%20/%3e%3cpath%20fill='currentColor'%20fill-rule='evenodd'%20d='M460.115%20211.57a27.832%2027.832%200%200%201-19.222-7.7%2042.602%2042.602%200%200%200%200-40.67c2.59-2.45%205.642-4.48%209.03-5.81-7.357%2010.57-3.367%2025.62%208.19%2031.08%2011.263%205.39%2024.983-.63%2028.868-12.46%204.9%2017.64-8.547%2035.56-26.866%2035.56m14.007-42.07c0%207-14.007%207-14.007%200%200-7.07%2014.007-7.07%2014.007%200m-50.806%2034.37c-12.67%2012.04-33.621%209.38-42.917-5.46-9.226-14.63-2.576-34.65%2013.503-41.02-7.154%2010.29-3.598%2024.85%207.399%2030.73%2011.291%205.95%2025.683.07%2029.666-12.11a27.986%2027.986%200%200%201-7.651%2027.86m-12.215-41.44c7%200%207%2014.07%200%2014.07s-7-14.07%200-14.07m49.014-21.07c-10.773%200-20.573%204.13-28.007%2010.85-26.6-23.94-70.021-4.34-70.021%2031.29s43.421%2055.3%2070.021%2031.36c22.288%2020.02%2058.807%2010.08%2067.991-18.34%208.631-26.81-11.942-55.16-39.984-55.16'%20/%3e%3c/svg%3e`,ff=new URL(`triangle-kzua2zn5.svg`,import.meta.url).href,pf=`data:image/svg+xml,%3csvg%20id='square'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20512%20512'%20width='512px'%20height='512px'%20%3e%3cpath%20fill='none'%20stroke='currentColor'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='30'%20d='M38.4%20256h102.4c4.8-137.258%204.8-152.55%209.6-152.55s4.8-9.063%209.6-9.063%204.8-40.953%209.6-40.953%204.8-.112%209.6-.112%204.8%202.36%209.6%202.36%204.8-.55%209.6-.55%204.8-1.73%209.6-1.73%204.8%201.15%209.6%201.15%204.8%202.148%209.6%202.148%204.8-5.5%209.6-5.5%204.8%2085.22%209.6%2085.22%204.8%2079.777%209.6%2079.777%204.8%2079.606%209.6%2079.606%204.8%2079.776%209.6%2079.776%204.8%2085.221%209.6%2085.221%204.8-5.5%209.6-5.5%204.8%202.147%209.6%202.147%204.8%201.15%209.6%201.15%204.8-1.73%209.6-1.73%204.8-.55%209.6-.55%204.8%202.36%209.6%202.36%204.8-.11%209.6-.11%204.8-.55%209.6-.55%204.8%201.382%209.6%201.382V256h102.4'%20/%3e%3cpath%20fill='currentColor'%20fill-rule='evenodd'%20d='M460.115%20211.57a27.832%2027.832%200%200%201-19.222-7.7%2042.602%2042.602%200%200%200%200-40.67c2.59-2.45%205.642-4.48%209.03-5.81-7.357%2010.57-3.367%2025.62%208.19%2031.08%2011.263%205.39%2024.983-.63%2028.868-12.46%204.9%2017.64-8.547%2035.56-26.866%2035.56m14.007-42.07c0%207-14.007%207-14.007%200%200-7.07%2014.007-7.07%2014.007%200m-50.806%2034.37c-12.67%2012.04-33.621%209.38-42.917-5.46-9.226-14.63-2.576-34.65%2013.503-41.02-7.154%2010.29-3.598%2024.85%207.399%2030.73%2011.291%205.95%2025.683.07%2029.666-12.11a27.986%2027.986%200%200%201-7.651%2027.86m-12.215-41.44c7%200%207%2014.07%200%2014.07s-7-14.07%200-14.07m49.014-21.07c-10.773%200-20.573%204.13-28.007%2010.85-26.6-23.94-70.021-4.34-70.021%2031.29s43.421%2055.3%2070.021%2031.36c22.288%2020.02%2058.807%2010.08%2067.991-18.34%208.631-26.81-11.942-55.16-39.984-55.16'%20/%3e%3c/svg%3e`,mf=`data:image/svg+xml,%3csvg%20id='bl-saw'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20512%20512'%20width='512px'%20height='512px'%20%3e%3cpath%20fill='none'%20stroke='currentColor'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='30'%20d='M38.4%20256h102.4c4.8-19.836%204.8-30.353%209.6-30.353s4.8-9.49%209.6-9.49%204.8-20.129%209.6-20.129%204.8-21.232%209.6-21.232%204.8-19.355%209.6-19.355%204.8-19.29%209.6-19.29%204.8-21.767%209.6-21.767%204.8-20.04%209.6-20.04%204.8-17.076%209.6-17.076S232%2051.2%20236.8%2051.2s4.8%2085.445%209.6%2085.445%204.8%2079.187%209.6%2079.187%204.8%2080.336%209.6%2080.336%204.8%2079.187%209.6%2079.187%204.8%2085.445%209.6%2085.445%204.8-26.068%209.6-26.068%204.8-17.076%209.6-17.076%204.8-20.04%209.6-20.04%204.8-21.766%209.6-21.766%204.8-19.29%209.6-19.29%204.8-19.356%209.6-19.356%204.8-21.232%209.6-21.232%204.8-10.167%209.6-10.167%204.8-9.334%209.6-9.334V256h102.4'%20/%3e%3cpath%20fill='currentColor'%20fill-rule='evenodd'%20d='M460.115%20211.57a27.832%2027.832%200%200%201-19.222-7.7%2042.602%2042.602%200%200%200%200-40.67c2.59-2.45%205.642-4.48%209.03-5.81-7.357%2010.57-3.367%2025.62%208.19%2031.08%2011.263%205.39%2024.983-.63%2028.868-12.46%204.9%2017.64-8.547%2035.56-26.866%2035.56m14.007-42.07c0%207-14.007%207-14.007%200%200-7.07%2014.007-7.07%2014.007%200m-50.806%2034.37c-12.67%2012.04-33.621%209.38-42.917-5.46-9.226-14.63-2.576-34.65%2013.503-41.02-7.154%2010.29-3.598%2024.85%207.399%2030.73%2011.291%205.95%2025.683.07%2029.666-12.11a27.986%2027.986%200%200%201-7.651%2027.86m-12.215-41.44c7%200%207%2014.07%200%2014.07s-7-14.07%200-14.07m49.014-21.07c-10.773%200-20.573%204.13-28.007%2010.85-26.6-23.94-70.021-4.34-70.021%2031.29s43.421%2055.3%2070.021%2031.36c22.288%2020.02%2058.807%2010.08%2067.991-18.34%208.631-26.81-11.942-55.16-39.984-55.16'%20/%3e%3c/svg%3e`,hf=`data:image/svg+xml,%3csvg%20id='brown-noise'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20512%20512'%20width='512px'%20height='512px'%20%3e%3cpath%20fill='none'%20stroke='currentColor'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='30'%20d='M38.4%20256h102.4c4.608-67.044%204.608-61.999%209.216-61.999s4.608-5.106%209.216-5.106%204.608%205.05%209.216%205.05%204.608-33.954%209.216-33.954%204.608-14.743%209.216-14.743%204.608-.953%209.216-.953%204.608%204.573%209.216%204.573%204.608%2016.185%209.216%2016.185%204.608%2022.815%209.216%2022.815%204.608%208.932%209.216%208.932%204.608%2013.205%209.216%2013.205%204.608%2015.462%209.216%2015.462%204.608-17.427%209.216-17.427%204.608%2012.881%209.216%2012.881%204.608%2036.958%209.216%2036.958%204.608%2030.863%209.216%2030.863%204.608%2014.977%209.216%2014.977%204.608%2073.49%209.216%2073.49%204.608%2049.646%209.216%2049.646%204.608%2029.01%209.216%2029.01%204.608%204.935%209.216%204.935%204.608-17.305%209.216-17.305%204.608-61.532%209.216-61.532%204.608-33.964%209.216-33.964%204.608-51.681%209.216-51.681V256h102.4'%20/%3e%3cpath%20fill='currentColor'%20fill-rule='evenodd'%20d='M460.115%20211.57a27.832%2027.832%200%200%201-19.222-7.7%2042.602%2042.602%200%200%200%200-40.67c2.59-2.45%205.642-4.48%209.03-5.81-7.357%2010.57-3.367%2025.62%208.19%2031.08%2011.263%205.39%2024.983-.63%2028.868-12.46%204.9%2017.64-8.547%2035.56-26.866%2035.56m14.007-42.07c0%207-14.007%207-14.007%200%200-7.07%2014.007-7.07%2014.007%200m-50.806%2034.37c-12.67%2012.04-33.621%209.38-42.917-5.46-9.226-14.63-2.576-34.65%2013.503-41.02-7.154%2010.29-3.598%2024.85%207.399%2030.73%2011.291%205.95%2025.683.07%2029.666-12.11a27.986%2027.986%200%200%201-7.651%2027.86m-12.215-41.44c7%200%207%2014.07%200%2014.07s-7-14.07%200-14.07m49.014-21.07c-10.773%200-20.573%204.13-28.007%2010.85-26.6-23.94-70.021-4.34-70.021%2031.29s43.421%2055.3%2070.021%2031.36c22.288%2020.02%2058.807%2010.08%2067.991-18.34%208.631-26.81-11.942-55.16-39.984-55.16'%20/%3e%3c/svg%3e`,gf=`data:image/svg+xml,%3csvg%20id='colored-noise'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20512%20512'%20width='512px'%20height='512px'%20%3e%3cpath%20fill='none'%20stroke='currentColor'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='30'%20d='M38.4%20256h102.4l9.216%20103.386c4.608%200%204.608-53.077%209.216-53.077s4.608-68.788%209.216-68.788l9.216%20184.055%209.216-153.542c4.608%200%204.608-72.264%209.216-72.264s4.608%2095.178%209.216%2095.178l9.216%20143.218c4.608%200%204.608-17.659%209.216-17.659s4.608%2044.293%209.216%2044.293l9.216-144.821c4.608%200%204.608%2032.039%209.216%2032.039s4.608-118.764%209.216-118.764%204.608-71.55%209.216-71.55%204.608%2062.155%209.216%2062.155%204.608%2052.445%209.216%2052.445l9.216-180.686c4.608%200%204.608%20106.185%209.216%20106.185s4.608%2089.595%209.216%2089.595%204.608%2081.164%209.216%2081.164%204.608-59.522%209.216-59.522%204.608%20110.839%209.216%20110.839%204.608%203.381%209.216%203.381%204.608-43.56%209.216-43.56S366.592%20256%20371.2%20256h102.4'%20/%3e%3cpath%20fill='currentColor'%20fill-rule='evenodd'%20d='M460.115%20211.57a27.832%2027.832%200%200%201-19.222-7.7%2042.602%2042.602%200%200%200%200-40.67c2.59-2.45%205.642-4.48%209.03-5.81-7.357%2010.57-3.367%2025.62%208.19%2031.08%2011.263%205.39%2024.983-.63%2028.868-12.46%204.9%2017.64-8.547%2035.56-26.866%2035.56m14.007-42.07c0%207-14.007%207-14.007%200%200-7.07%2014.007-7.07%2014.007%200m-50.806%2034.37c-12.67%2012.04-33.621%209.38-42.917-5.46-9.226-14.63-2.576-34.65%2013.503-41.02-7.154%2010.29-3.598%2024.85%207.399%2030.73%2011.291%205.95%2025.683.07%2029.666-12.11a27.986%2027.986%200%200%201-7.651%2027.86m-12.215-41.44c7%200%207%2014.07%200%2014.07s-7-14.07%200-14.07m49.014-21.07c-10.773%200-20.573%204.13-28.007%2010.85-26.6-23.94-70.021-4.34-70.021%2031.29s43.421%2055.3%2070.021%2031.36c22.288%2020.02%2058.807%2010.08%2067.991-18.34%208.631-26.81-11.942-55.16-39.984-55.16'%20/%3e%3c/svg%3e`,_f=new URL(`custom-function-5bU1dqEw.svg`,import.meta.url).href,vf=new URL(`formant-BgoTFkoi.svg`,import.meta.url).href,yf=`data:image/svg+xml,%3csvg%20id='metallic'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20512%20512'%20width='512px'%20height='512px'%20%3e%3cpath%20fill='none'%20stroke='currentColor'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='30'%20d='M38.4%20256h102.4c4.8-185.221%204.8-189.192%209.6-189.192s4.8%202.194%209.6%202.194%204.8-7.499%209.6-7.499%204.8%206.506%209.6%206.506%204.8%2010.012%209.6%2010.012%204.8%2017.046%209.6%2017.046%204.8%209.393%209.6%209.393%204.8%209.648%209.6%209.648%204.8%2023.338%209.6%2023.338%204.8%2045.606%209.6%2045.606%204.8%2053.665%209.6%2053.665%204.8%2075.054%209.6%2075.054%204.8%2066.853%209.6%2066.853%204.8%2049.64%209.6%2049.64%204.8%2023.145%209.6%2023.145%204.8%209.391%209.6%209.391%204.8-18.36%209.6-18.36%204.8-13.207%209.6-13.207%204.8-13.483%209.6-13.483%204.8-12.982%209.6-12.982%204.8-23.293%209.6-23.293%204.8-27.149%209.6-27.149%204.8-13.097%209.6-13.097%204.8-12.54%209.6-12.54V256h102.4'%20/%3e%3cpath%20fill='currentColor'%20fill-rule='evenodd'%20d='M460.115%20211.57a27.832%2027.832%200%200%201-19.222-7.7%2042.602%2042.602%200%200%200%200-40.67c2.59-2.45%205.642-4.48%209.03-5.81-7.357%2010.57-3.367%2025.62%208.19%2031.08%2011.263%205.39%2024.983-.63%2028.868-12.46%204.9%2017.64-8.547%2035.56-26.866%2035.56m14.007-42.07c0%207-14.007%207-14.007%200%200-7.07%2014.007-7.07%2014.007%200m-50.806%2034.37c-12.67%2012.04-33.621%209.38-42.917-5.46-9.226-14.63-2.576-34.65%2013.503-41.02-7.154%2010.29-3.598%2024.85%207.399%2030.73%2011.291%205.95%2025.683.07%2029.666-12.11a27.986%2027.986%200%200%201-7.651%2027.86m-12.215-41.44c7%200%207%2014.07%200%2014.07s-7-14.07%200-14.07m49.014-21.07c-10.773%200-20.573%204.13-28.007%2010.85-26.6-23.94-70.021-4.34-70.021%2031.29s43.421%2055.3%2070.021%2031.36c22.288%2020.02%2058.807%2010.08%2067.991-18.34%208.631-26.81-11.942-55.16-39.984-55.16'%20/%3e%3c/svg%3e`,bf=`data:image/svg+xml,%3csvg%20id='pink-noise'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20512%20512'%20width='512px'%20height='512px'%20%3e%3cpath%20fill='none'%20stroke='currentColor'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='30'%20d='M38.4%20256h102.4c4.608-139.251%204.608-82.03%209.216-82.03s4.608-7.096%209.216-7.096%204.608%2077.678%209.216%2077.678%204.608-5.844%209.216-5.844%204.608-1.758%209.216-1.758%204.608-41.33%209.216-41.33%204.608-26.512%209.216-26.512S209.92%20167%20214.528%20167s4.608-5.526%209.216-5.526%204.608%2017.167%209.216%2017.167%204.608-31.99%209.216-31.99%204.608%2035.39%209.216%2035.39%204.608-12.504%209.216-12.504%204.608%209.875%209.216%209.875%204.608%2020.278%209.216%2020.278%204.608%2074.336%209.216%2074.336%204.608%2064.565%209.216%2064.565%204.608%2079.56%209.216%2079.56%204.608%207.76%209.216%207.76%204.608%2018.057%209.216%2018.057%204.608%209.484%209.216%209.484%204.608%207.348%209.216%207.348%204.608-63.55%209.216-63.55%204.608%203.382%209.216%203.382%204.608%2039.153%209.216%2039.153V256h102.4'%20/%3e%3cpath%20fill='currentColor'%20fill-rule='evenodd'%20d='M460.115%20211.57a27.832%2027.832%200%200%201-19.222-7.7%2042.602%2042.602%200%200%200%200-40.67c2.59-2.45%205.642-4.48%209.03-5.81-7.357%2010.57-3.367%2025.62%208.19%2031.08%2011.263%205.39%2024.983-.63%2028.868-12.46%204.9%2017.64-8.547%2035.56-26.866%2035.56m14.007-42.07c0%207-14.007%207-14.007%200%200-7.07%2014.007-7.07%2014.007%200m-50.806%2034.37c-12.67%2012.04-33.621%209.38-42.917-5.46-9.226-14.63-2.576-34.65%2013.503-41.02-7.154%2010.29-3.598%2024.85%207.399%2030.73%2011.291%205.95%2025.683.07%2029.666-12.11a27.986%2027.986%200%200%201-7.651%2027.86m-12.215-41.44c7%200%207%2014.07%200%2014.07s-7-14.07%200-14.07m49.014-21.07c-10.773%200-20.573%204.13-28.007%2010.85-26.6-23.94-70.021-4.34-70.021%2031.29s43.421%2055.3%2070.021%2031.36c22.288%2020.02%2058.807%2010.08%2067.991-18.34%208.631-26.81-11.942-55.16-39.984-55.16'%20/%3e%3c/svg%3e`,xf=`data:image/svg+xml,%3csvg%20id='pulse'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20512%20512'%20width='512px'%20height='512px'%20%3e%3cpath%20fill='none'%20stroke='currentColor'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='30'%20d='M38.4%20256h102.4c4.8-24.211%204.8-38.981%209.6-38.981s4.8-14.992%209.6-14.992%204.8-34.188%209.6-34.188%204.8-69.81%209.6-69.81%204.8-33.521%209.6-33.521%204.8-13.308%209.6-13.308%204.8%203.378%209.6%203.378%204.8%2022.027%209.6%2022.027%204.8%2066.382%209.6%2066.382%204.8%2040.937%209.6%2040.937%204.8%2032.834%209.6%2032.834%204.8%2027.081%209.6%2027.081%204.8%2024.322%209.6%2024.322%204.8%2027.081%209.6%2027.081%204.8%2032.834%209.6%2032.834%204.8%2040.937%209.6%2040.937%204.8%2066.382%209.6%2066.382%204.8%2022.027%209.6%2022.027%204.8%203.378%209.6%203.378%204.8-13.308%209.6-13.308%204.8-33.522%209.6-33.522%204.8-69.809%209.6-69.809%204.8-20.695%209.6-20.695%204.8-15.491%209.6-15.491V256h102.4'%20/%3e%3cpath%20fill='currentColor'%20fill-rule='evenodd'%20d='M460.115%20211.57a27.832%2027.832%200%200%201-19.222-7.7%2042.602%2042.602%200%200%200%200-40.67c2.59-2.45%205.642-4.48%209.03-5.81-7.357%2010.57-3.367%2025.62%208.19%2031.08%2011.263%205.39%2024.983-.63%2028.868-12.46%204.9%2017.64-8.547%2035.56-26.866%2035.56m14.007-42.07c0%207-14.007%207-14.007%200%200-7.07%2014.007-7.07%2014.007%200m-50.806%2034.37c-12.67%2012.04-33.621%209.38-42.917-5.46-9.226-14.63-2.576-34.65%2013.503-41.02-7.154%2010.29-3.598%2024.85%207.399%2030.73%2011.291%205.95%2025.683.07%2029.666-12.11a27.986%2027.986%200%200%201-7.651%2027.86m-12.215-41.44c7%200%207%2014.07%200%2014.07s-7-14.07%200-14.07m49.014-21.07c-10.773%200-20.573%204.13-28.007%2010.85-26.6-23.94-70.021-4.34-70.021%2031.29s43.421%2055.3%2070.021%2031.36c22.288%2020.02%2058.807%2010.08%2067.991-18.34%208.631-26.81-11.942-55.16-39.984-55.16'%20/%3e%3c/svg%3e`,Sf=`data:image/svg+xml,%3csvg%20id='random-harmonic'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20512%20512'%20width='512px'%20height='512px'%20%3e%3cpath%20fill='none'%20stroke='currentColor'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='30'%20d='M38.4%20256h102.4c4.8%20154.3%204.8%20134.742%209.6%20134.742s4.8-64.051%209.6-64.051%204.8-58.647%209.6-58.647%204.8-70.652%209.6-70.652%204.8-77.977%209.6-77.977%204.8-52.144%209.6-52.144%204.8%2023.677%209.6%2023.677%204.8%2055.706%209.6%2055.706%204.8%2065.91%209.6%2065.91%204.8%2099.32%209.6%2099.32%204.8%2087.227%209.6%2087.227%204.8%2053.832%209.6%2053.832%204.8%207.857%209.6%207.857%204.8-59.522%209.6-59.522%204.8-104.827%209.6-104.827%204.8-99.06%209.6-99.06%204.8-73.97%209.6-73.97%204.8-59.162%209.6-59.162%204.8%2014.218%209.6%2014.218%204.8%2071.952%209.6%2071.952%204.8%2059.606%209.6%2059.606c4.8%2045.965%204.8%2075.961%209.6%2075.961s4.8%2035.2%209.6%2035.2%204.8%2031.278%209.6%2031.278V256h102.4'%20/%3e%3cpath%20fill='currentColor'%20fill-rule='evenodd'%20d='M460.115%20211.57a27.832%2027.832%200%200%201-19.222-7.7%2042.602%2042.602%200%200%200%200-40.67c2.59-2.45%205.642-4.48%209.03-5.81-7.357%2010.57-3.367%2025.62%208.19%2031.08%2011.263%205.39%2024.983-.63%2028.868-12.46%204.9%2017.64-8.547%2035.56-26.866%2035.56m14.007-42.07c0%207-14.007%207-14.007%200%200-7.07%2014.007-7.07%2014.007%200m-50.806%2034.37c-12.67%2012.04-33.621%209.38-42.917-5.46-9.226-14.63-2.576-34.65%2013.503-41.02-7.154%2010.29-3.598%2024.85%207.399%2030.73%2011.291%205.95%2025.683.07%2029.666-12.11a27.986%2027.986%200%200%201-7.651%2027.86m-12.215-41.44c7%200%207%2014.07%200%2014.07s-7-14.07%200-14.07m49.014-21.07c-10.773%200-20.573%204.13-28.007%2010.85-26.6-23.94-70.021-4.34-70.021%2031.29s43.421%2055.3%2070.021%2031.36c22.288%2020.02%2058.807%2010.08%2067.991-18.34%208.631-26.81-11.942-55.16-39.984-55.16'%20/%3e%3c/svg%3e`,Cf=`data:image/svg+xml,%3csvg%20id='supersaw'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20512%20512'%20width='512px'%20height='512px'%20%3e%3cpath%20fill='none'%20stroke='currentColor'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='30'%20d='M38.4%20256h102.4c4.8-27.78%204.8-41.492%209.6-41.492s4.8-13.97%209.6-13.97%204.8-26.442%209.6-26.442%204.8-25.818%209.6-25.818%204.8-25.962%209.6-25.962%204.8-22.433%209.6-22.433%204.8-20.653%209.6-20.653%204.8-18.99%209.6-18.99%204.8-8.629%209.6-8.629%204.8-.411%209.6-.411%204.8%2076.087%209.6%2076.087%204.8%2083.282%209.6%2083.282%204.8%2090.862%209.6%2090.862%204.8%2083.282%209.6%2083.282%204.8%2076.087%209.6%2076.087%204.8-.411%209.6-.411%204.8-8.63%209.6-8.63%204.8-18.99%209.6-18.99%204.8-20.652%209.6-20.652%204.8-22.433%209.6-22.433%204.8-25.962%209.6-25.962%204.8-25.818%209.6-25.818%204.8-12.576%209.6-12.576%204.8-14.006%209.6-14.006V256h102.4'%20/%3e%3cpath%20fill='currentColor'%20fill-rule='evenodd'%20d='M460.115%20211.57a27.832%2027.832%200%200%201-19.222-7.7%2042.602%2042.602%200%200%200%200-40.67c2.59-2.45%205.642-4.48%209.03-5.81-7.357%2010.57-3.367%2025.62%208.19%2031.08%2011.263%205.39%2024.983-.63%2028.868-12.46%204.9%2017.64-8.547%2035.56-26.866%2035.56m14.007-42.07c0%207-14.007%207-14.007%200%200-7.07%2014.007-7.07%2014.007%200m-50.806%2034.37c-12.67%2012.04-33.621%209.38-42.917-5.46-9.226-14.63-2.576-34.65%2013.503-41.02-7.154%2010.29-3.598%2024.85%207.399%2030.73%2011.291%205.95%2025.683.07%2029.666-12.11a27.986%2027.986%200%200%201-7.651%2027.86m-12.215-41.44c7%200%207%2014.07%200%2014.07s-7-14.07%200-14.07m49.014-21.07c-10.773%200-20.573%204.13-28.007%2010.85-26.6-23.94-70.021-4.34-70.021%2031.29s43.421%2055.3%2070.021%2031.36c22.288%2020.02%2058.807%2010.08%2067.991-18.34%208.631-26.81-11.942-55.16-39.984-55.16'%20/%3e%3c/svg%3e`,wf=new URL(`warmpad-3N7zMlFC.svg`,import.meta.url).href,Tf=`data:image/svg+xml,%3csvg%20id='white-noise'%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20512%20512'%20width='512px'%20height='512px'%20%3e%3cpath%20fill='none'%20stroke='currentColor'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='30'%20d='M38.4%20256h102.4c4.608%2058.793%204.608%20102.677%209.216%20102.677s4.608-29.596%209.216-29.596%204.608%2027.271%209.216%2027.271%204.608%209.09%209.216%209.09%204.608%2013.27%209.216%2013.27%204.608-64.57%209.216-64.57%204.608-26.591%209.216-26.591%204.608-16.827%209.216-16.827%204.608%208.057%209.216%208.057%204.608-28.708%209.216-28.708%204.608-54.8%209.216-54.8%204.608-12.988%209.216-12.988%204.608-22.73%209.216-22.73%204.608-29.885%209.216-29.885%204.608-78.47%209.216-78.47%204.608%2043.537%209.216%2043.537%204.608%2030.361%209.216%2030.361%204.608-3.078%209.216-3.078%204.608%2010.697%209.216%2010.697%204.608%20111.548%209.216%20111.548%204.608%2060.425%209.216%2060.425%204.608-40.353%209.216-40.353S348.16%20256%20352.768%20256H473.6'%20/%3e%3cpath%20fill='currentColor'%20fill-rule='evenodd'%20d='M460.115%20211.57a27.832%2027.832%200%200%201-19.222-7.7%2042.602%2042.602%200%200%200%200-40.67c2.59-2.45%205.642-4.48%209.03-5.81-7.357%2010.57-3.367%2025.62%208.19%2031.08%2011.263%205.39%2024.983-.63%2028.868-12.46%204.9%2017.64-8.547%2035.56-26.866%2035.56m14.007-42.07c0%207-14.007%207-14.007%200%200-7.07%2014.007-7.07%2014.007%200m-50.806%2034.37c-12.67%2012.04-33.621%209.38-42.917-5.46-9.226-14.63-2.576-34.65%2013.503-41.02-7.154%2010.29-3.598%2024.85%207.399%2030.73%2011.291%205.95%2025.683.07%2029.666-12.11a27.986%2027.986%200%200%201-7.651%2027.86m-12.215-41.44c7%200%207%2014.07%200%2014.07s-7-14.07%200-14.07m49.014-21.07c-10.773%200-20.573%204.13-28.007%2010.85-26.6-23.94-70.021-4.34-70.021%2031.29s43.421%2055.3%2070.021%2031.36c22.288%2020.02%2058.807%2010.08%2067.991-18.34%208.631-26.81-11.942-55.16-39.984-55.16'%20/%3e%3c/svg%3e`,Ef={icon:`_icon_iunw2_1`},Df=B(`<span aria-hidden=true>`),Of={sine:uf,sawtooth:df,triangle:ff,square:pf,"bandlimited-sawtooth":mf,"brown-noise":hf,"colored-noise":gf,"custom-function":_f,formant:vf,metallic:yf,"pink-noise":bf,pulse:xf,"random-harmonic":Sf,supersaw:Cf,"warm-pad":wf,"white-noise":Tf},kf=e=>(()=>{var t=Df();return O(n=>{var r=e.class?`${Ef.icon} ${e.class}`:Ef.icon,i=e.waveform,a=`--waveform-icon: url("${Of[e.waveform]}")`;return r!==n.e&&H(t,n.e=r),i!==n.t&&V(t,`data-waveform`,n.t=i),n.a=rt(t,a,n.a),n},{e:void 0,t:void 0,a:void 0}),t})(),Af={container:`_container_8jarx_1`,icon:`_icon_8jarx_7`,select:`_select_8jarx_12`},jf=B(`<div><select aria-label="AM modulation waveform"title="Select Modulation Waveform">`),Mf=B(`<option>`),Nf={sine:`Sine`,triangle:`Triangle`,sawtooth:`Saw`,square:`Square`,pulse:`Pulse`},Pf=e=>(()=>{var t=jf(),n=t.firstChild;return W(t,F(kf,{get class(){return Af.icon},get waveform(){return e.value}}),n),n.addEventListener(`change`,t=>e.onChange(t.currentTarget.value)),W(n,F(Be,{each:Vr,children:e=>(()=>{var t=Mf();return t.value=e,W(t,F(kf,{get class(){return Af.icon},waveform:e}),null),W(t,()=>Nf[e],null),t})()})),O(e=>{var r=Af.container,i=Af.select;return r!==e.e&&H(t,e.e=r),i!==e.t&&H(n,e.t=i),e},{e:void 0,t:void 0}),O(()=>n.value=e.value),t})(),Ff={trimMarker:`_trimMarker_1q7qu_1`,loopMarker:`_loopMarker_1q7qu_7`,loopEnabled:`_loopEnabled_1q7qu_12`,trimmedOut:`_trimmedOut_1q7qu_17`,inverted:`_inverted_1q7qu_21`,regionFade:`_regionFade_1q7qu_27`,handleFade:`_handleFade_1q7qu_28`,fadeFrom:`_fadeFrom_1q7qu_44`,fadeTo:`_fadeTo_1q7qu_45`,reversed:`_reversed_1q7qu_48`,loopRegion:`_loopRegion_1q7qu_61`,loopRegionDebug:`_loopRegionDebug_1q7qu_70`,invertedDebug:`_invertedDebug_1q7qu_74`,loopHandle:`_loopHandle_1q7qu_79`},[If,Lf]=$i({}),Rf=0,zf=e=>{let t=t=>t/e.sampleDuration,n=t=>t in If&&e.sampleDuration>0,r=new Map,i,a=e=>{i=void 0;let t=!1;Lf(ua(n=>{for(let[i,a]of r){if(!n[i])continue;let r=a.duration?Math.min(1,Math.max(0,(e-a.at)/a.duration)):1;n[i].position=a.from+(a.to-a.from)*r,r<1&&(t=!0)}})),t&&(i=requestAnimationFrame(a))},o=(e,t)=>{let n=If[e],o=r.get(e),s=performance.now(),c=o?s-o.at:0,l=o?t-o.to:0,u=n.loop??n.trim??{start:0,end:1},d=!o||c<=0||c>100||l*o.delta<0||Math.abs(l)>(u.end-u.start)/2;r.set(e,{from:d?t:n.position??t,to:t,at:s,duration:d?0:Math.min(c,50),delta:d?0:l}),i===void 0&&(i=requestAnimationFrame(a))},s=[e.onMessage(`voice:started`,e=>{r.delete(e.voiceId),Lf(ua(t=>{t[e.voiceId]={midiNote:e.midiNote,phase:`playing`,startOrder:++Rf,...e.glideFromMidiNote!=null&&e.glideTime>0?{glideFromMidiNote:e.glideFromMidiNote,glideTime:e.glideTime}:{}}}))}),e.onMessage(`voice:retuned`,e=>{e.voiceId in If&&Lf(e.voiceId,{midiNote:e.midiNote,glideTime:e.glideTime})}),e.onMessage(`voice:releasing`,e=>{e.voiceId in If&&Lf(e.voiceId,{phase:`releasing`,releaseDuration:.2})}),e.onMessage(`voice:stopped`,e=>{r.delete(e.voiceId),Lf(ua(t=>{delete t[e.voiceId]}))}),e.onMessage(`loop:range`,e=>{n(e.voiceId)&&Lf(e.voiceId,`loop`,{start:t(e.loopStart),end:t(e.loopEnd)})}),e.onMessage(`voice:position`,e=>{n(e.voiceId)&&o(e.voiceId,e.position)}),e.onMessage(`voice:grains`,e=>{n(e.voiceId)&&Lf(e.voiceId,`grains`,e.grains)}),e.onMessage(`trim:range`,e=>{n(e.voiceId)&&Lf(e.voiceId,`trim`,{start:t(e.trimStart),end:t(e.trimEnd),inverted:e.inverted})})];return()=>{i!==void 0&&cancelAnimationFrame(i),r.clear(),s.forEach(e=>e()),Lf(sa({}))}},Bf={marker:`_marker_amx84_1`,hit:`_hit_amx84_7`};function Vf(e,t,n){let r=e.currentTarget,i=r.ownerSVGElement.getScreenCTM().inverse(),a=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(i).x,o=a(e);e.preventDefault(),e.stopPropagation(),r.setPointerCapture(e.pointerId),r.dataset.dragging=``;let s=e=>n(t+a(e)-o),c=()=>{delete r.dataset.dragging,r.removeEventListener(`pointermove`,s),r.removeEventListener(`lostpointercapture`,c)};r.addEventListener(`pointermove`,s),r.addEventListener(`lostpointercapture`,c)}var Hf=B(`<svg><line vector-effect=non-scaling-stroke></svg>`,!1,!0,!1),Uf=e=>[(()=>{var t=Hf();return O(n=>{var r=`${Bf.marker} ${e.class??``}`,i=e.x,a=e.x,o=e.y1??0,s=e.y2??1;return r!==n.e&&V(t,`class`,n.e=r),i!==n.t&&V(t,`x1`,n.t=i),a!==n.a&&V(t,`x2`,n.a=a),o!==n.o&&V(t,`y1`,n.o=o),s!==n.i&&V(t,`y2`,n.i=s),n},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),t})(),z(()=>z(()=>!(!e.onChange||e.disabled))()&&(()=>{var t=Hf();return tt(t,`pointerdown`,t=>Vf(t,e.x,e.onChange)),O(n=>{var r=Bf.hit,i=e.x,a=e.x,o=e.y1??0,s=e.y2??1;return r!==n.e&&V(t,`class`,n.e=r),i!==n.t&&V(t,`x1`,n.t=i),a!==n.a&&V(t,`x2`,n.a=a),o!==n.o&&V(t,`y1`,n.o=o),s!==n.i&&V(t,`y2`,n.i=s),n},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),t})())],Wf={region:`_region_1w4qw_1`},Gf=B(`<svg><rect></svg>`,!1,!0,!1),Kf=e=>{let t=()=>e.y1??0,n=()=>e.y2??1;return(()=>{var r=Gf();return tt(r,`pointerdown`,t=>e.onMove&&Vf(t,e.x1,e.onMove)),O(i=>{var a=`${Wf.region} ${e.class??``}`,o=e.onMove?{"pointer-events":`all`,"touch-action":`none`}:void 0,s=e.onMove?``:void 0,c=Math.min(e.x1,e.x2),l=Math.abs(e.x2-e.x1),u=Math.min(t(),n()),d=Math.abs(n()-t());return a!==i.e&&V(r,`class`,i.e=a),i.t=rt(r,o,i.t),s!==i.a&&V(r,`data-movable`,i.a=s),c!==i.o&&V(r,`x`,i.o=c),l!==i.i&&V(r,`width`,i.i=l),u!==i.n&&V(r,`y`,i.n=u),d!==i.s&&V(r,`height`,i.s=d),i},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0}),r})()},qf=B(`<svg><defs></svg>`,!1,!0,!1),Jf=B(`<svg><linearGradient><stop offset=0></stop><stop offset=1></svg>`,!1,!0,!1),Yf=(e,t)=>Da(e,Math.max(0,Math.min(1,t))),Xf=e=>{Pc()&&Yf(`loopStart`,e)},Zf=e=>{Pc()&&Yf(`loopEnd`,e)},Qf=e=>Yf(`trimStart`,e),$f=e=>Yf(`trimEnd`,e),ep=()=>{let e=_a(),t=()=>e.trimStart>e.trimEnd;return[F(Kf,{get x1(){return z(()=>!!t())()?e.trimEnd:0},get x2(){return z(()=>!!t())()?0:e.trimStart},get class(){return Ff.trimmedOut}}),F(Kf,{get x1(){return z(()=>!!t())()?1:e.trimEnd},get x2(){return z(()=>!!t())()?e.trimStart:1},get class(){return Ff.trimmedOut}}),F(He,{get when(){return t()},get children(){return F(Kf,{get x1(){return e.trimEnd},get x2(){return e.trimStart},get class(){return Ff.inverted}})}}),F(Uf,{get x(){return e.trimStart},get class(){return Ff.trimMarker},onChange:Qf}),F(Uf,{get x(){return e.trimEnd},get class(){return Ff.trimMarker},onChange:$f})]},tp=()=>{let e=_a(),t=()=>e.loopStart>e.loopEnd,n=()=>{let t=Math.min(e.trimStart,e.trimEnd),n=Math.max(e.trimStart,e.trimEnd),r=Math.min(e.loopStart,e.loopEnd),i=Math.max(e.loopStart,e.loopEnd),a=Math.max(r,t),o=Math.min(i,n);return a<o?{start:a,end:o}:null},r=()=>Ff.loopMarker+(Pc()?` ${Ff.loopEnabled}`:``),i=()=>Ff.loopRegion+(t()?` ${Ff.inverted}`:``),a=()=>Ff.loopHandle+(t()?` ${Ff.inverted}`:``);return[(()=>{var e=qf();return W(e,F(np,{id:`loop-fade`}),null),W(e,F(np,{id:`loop-fade-inverted`,reversed:!0}),null),O(()=>V(e,`class`,Ff.regionFade)),e})(),(()=>{var e=qf();return W(e,F(np,{id:`handle-fade`}),null),W(e,F(np,{id:`handle-fade-inverted`,reversed:!0}),null),O(()=>V(e,`class`,Ff.handleFade)),e})(),F(He,{get when(){return Pc()},get children(){return[F(He,{get when(){return n()},children:e=>F(Kf,{get x1(){return e().start},get x2(){return e().end},get class(){return i()}})}),z(()=>!1)]}}),F(Uf,{get x(){return e.loopStart},get class(){return r()},onChange:Xf,get disabled(){return!Pc()}}),F(Uf,{get x(){return e.loopEnd},get class(){return r()},onChange:Zf,get disabled(){return!Pc()}}),F(He,{get when(){return Pc()},get children(){return F(Kf,{get class(){return a()},get x1(){return e.loopStart},get x2(){return e.loopEnd},y1:0,y2:.125,onMove:Ea})}})]},np=e=>(()=>{var t=Jf(),n=t.firstChild,r=n.nextSibling;return O(i=>{var a=e.id,o=+!!e.reversed,s=+!e.reversed,c=e.reversed?Ff.reversed:void 0,l=Ff.fadeFrom,u=Ff.fadeTo;return a!==i.e&&V(t,`id`,i.e=a),o!==i.t&&V(t,`x1`,i.t=o),s!==i.a&&V(t,`x2`,i.a=s),c!==i.o&&V(t,`class`,i.o=c),l!==i.i&&V(n,`class`,i.i=l),u!==i.n&&V(r,`class`,i.n=u),i},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),t})(),rp={playheads:`_playheads_1wsrn_1`,head:`_head_1wsrn_15`,releasing:`_releasing_1wsrn_44`,grain:`_grain_1wsrn_53`,grainTrail:`_grainTrail_1wsrn_64`},ip=B(`<span>`),ap=B(`<div aria-hidden=true>`),op=7,sp=e=>({y:80-Math.max(0,Math.min(127,e))/127*60,color:`hsl(${e%12*30} 80% 65%)`}),cp=e=>{let t=()=>e.distinguishVoices?sp(e.midiNote):void 0,n=e.distinguishVoices&&e.glideFromMidiNote!==void 0?sp(e.glideFromMidiNote):void 0;return(()=>{var r=ip();return O(i=>{var a=rp.head,o={[rp.releasing]:e.releasing},s=`${e.x*100}%`,c=t()?`${t().y}%`:void 0,l=t()?.color,u=n?`${n.y}%`:void 0,d=n?.color,f=`${(e.glideTime??0)*op}s`,p=e.releaseDuration===void 0?void 0:`${e.releaseDuration}s`;return a!==i.e&&H(r,i.e=a),i.t=nt(r,o,i.t),s!==i.a&&it(r,`left`,i.a=s),c!==i.o&&it(r,`--playhead-y`,i.o=c),l!==i.i&&it(r,`--playhead-color`,i.i=l),u!==i.n&&it(r,`--playhead-from-y`,i.n=u),d!==i.s&&it(r,`--playhead-from-color`,i.s=d),f!==i.h&&it(r,`--glide-duration`,i.h=f),p!==i.r&&it(r,`--release-duration`,i.r=p),i},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0}),r})()},lp=e=>(()=>{var t=ap();return W(t,F(Be,{get each(){return Object.values(If)},children:t=>[F(Be,{get each(){return t.grains},children:n=>{let r=t=>(t-e.start)/(e.end-e.start)*100,i=()=>e.distinguishVoices?{"--playhead-y":`${sp(t.midiNote).y}%`,"--playhead-color":sp(t.midiNote).color}:{};return[(()=>{var e=ip();return O(t=>{var a=rp.grainTrail,o={...i(),left:`${r(Math.min(n.start,n.position))}%`,width:`${Math.abs(r(n.position)-r(n.start))}%`,opacity:n.gain};return a!==t.e&&H(e,t.e=a),t.t=rt(e,o,t.t),t},{e:void 0,t:void 0}),e})(),(()=>{var e=ip();return O(t=>{var a=rp.grain,o={...i(),left:`${r(n.position)}%`,opacity:n.gain};return a!==t.e&&H(e,t.e=a),t.t=rt(e,o,t.t),t},{e:void 0,t:void 0}),e})()]}}),F(He,{get when(){return t.position!==void 0},get children(){return F(cp,{get x(){return(t.position-e.start)/(e.end-e.start)},get midiNote(){return t.midiNote},get distinguishVoices(){return e.distinguishVoices},get releasing(){return t.phase===`releasing`},get releaseDuration(){return t.releaseDuration},get glideTime(){return t.glideTime},get glideFromMidiNote(){return t.glideFromMidiNote}})}})]})),O(()=>H(t,rp.playheads)),t})(),up=`play:working-envelope-draft:v2`,dp=()=>{try{return JSON.parse(sessionStorage.getItem(up)??`{}`)}catch{return{}}},fp=e=>{try{sessionStorage.setItem(up,JSON.stringify(Object.fromEntries(e.envelopeIds.map(t=>[t,e.getEnvelope(t)]))))}catch{}},pp=(e,t)=>({...t,shape:{...t.shape,points:t.shape.points.map(t=>{if(t.curve===void 0)return t;let{curve:n,tension:r,...i}=t;if(n!==`exponential`)return i;let a=r??(e===`amp`?4:void 0);return a===void 0?i:{...i,tension:a}})}}),mp=(e,t)=>{e.resetEnvelope(),Object.entries(t).forEach(([t,n])=>{try{e.updateEnvelope(t,pp(t,n))}catch(e){console.warn(`Dropped invalid ${t} envelope`,e)}})},hp=-100,gp=e=>e>0?Math.max(hp,20*Math.log10(e)):hp,_p={peakDB:hp,rmsDB:hp,clipCount:0};async function vp(e,t={}){let n=Object.entries(e).map(([e,t])=>({label:e,sources:Array.isArray(t)?t:[t]})),r=n[0]?.sources[0]?.context;if(!r)throw Error(`monitorLevels: no stages to monitor`);await yt(r);let i=new Map,a=n.map(({label:e,sources:n})=>{let a=new AudioWorkletNode(r,`level-meter-processor`,{numberOfInputs:1,numberOfOutputs:0,processorOptions:t});a.port.onmessage=({data:t})=>{i.set(e,{peakDB:gp(t.peak),rmsDB:gp(t.rms),clipCount:t.clipCount})};for(let e of n)e.connect(a);return{label:e,sources:n,meter:a}});return{readLevels:()=>Object.fromEntries(a.map(({label:e})=>[e,i.get(e)??_p])),stop:()=>{for(let{sources:e,meter:t}of a){for(let n of e)n.disconnect(t);t.port.onmessage=null}a.length=0}}}var yp=-60;function bp(e){let t=document.createElement(`div`);t.style.cssText=`position:fixed;top:8px;right:8px;z-index:9999;padding:6px 8px;
    background:#000c;color:#eee;font:11px ui-monospace,monospace;border-radius:6px;
    pointer-events:none;display:grid;grid-template-columns:auto 120px auto;gap:2px 6px;align-items:center`;let n=e.map(e=>{let n=document.createElement(`span`);n.textContent=e;let r=document.createElement(`div`);r.style.cssText=`height:8px;background:#333;border-radius:2px;position:relative`;let i=document.createElement(`div`);i.style.cssText=`height:100%;width:0;background:#4c9;border-radius:2px`;let a=document.createElement(`div`);a.style.cssText=`position:absolute;top:0;bottom:0;width:2px;left:0;background:#fff8`;let o=document.createElement(`span`);return r.append(i,a),t.append(n,r,o),{peak:i,rms:a,readout:o}});document.body.append(t);let r=e=>Math.max(0,Math.min(1,(e-yp)/60))*100;return{update(t){e.forEach((e,i)=>{let{peakDB:a,rmsDB:o,clipCount:s}=t[e],c=n[i];c.peak.style.width=`${r(a)}%`,c.peak.style.background=a>0?`#e44`:a>-6?`#ec4`:`#4c9`,c.rms.style.left=`${r(o)}%`,c.readout.textContent=`${a.toFixed(1)}${s?` !${s}`:``}`,c.readout.style.color=s?`#e44`:`#999`})},remove:()=>t.remove()}}function xp(e){let t=null,n=null,r=0,i,a=0,o=async(o=!0)=>{s();let c=a,l=e.getGainStages(),u=await vp(l);if(c!==a)return u.stop(),`metering: superseded by a newer start()/stop()`;t=u,n=bp(Object.keys(l));let d=()=>{t&&n&&(n.update(t.readLevels()),r=requestAnimationFrame(d))};return d(),o&&(i=window.setInterval(()=>console.table(t?.readLevels()),1e3)),`metering: levelMonitor.stop() to end, levelMonitor.read() to log numbers`},s=()=>{a++,cancelAnimationFrame(r),clearInterval(i),i=void 0,n?.remove(),n=null,t?.stop(),t=null};return window.levelMonitor={start:o,stop:s,read:()=>t?.readLevels()},()=>{s(),delete window.levelMonitor}}function Sp(e){let[t,n]=D(),[r,i]=D(null),[a,o]=D(null),[s,c]=D(!1),[l,u]=D(!1),[d,f]=D(!1),[p,m]=D(null),[h,g]=D(`square`);k(()=>{$()?.setModulationWaveform(`AM`,h())});let _=(e,t)=>{e.applyParams(t),ka(t)},v=async(e,t,n)=>{let r=$();if(!r||s())return!1;c(!0);let i=a();try{let e=await t();return!r.disposed&&(o(e.ref),await r.loadAudio(e.sample,e.options??{skipPreProcessing:!1}),n?.(r,e),!0)}catch(t){return r.disposed||(o(i),console.error(`Failed to load “${e}”:`,t),No(`Could not load “${e}”`,{kind:`error`})),!1}finally{c(!1)}},y=async e=>{$()?await v(e.name,async()=>({sample:await e.arrayBuffer(),ref:null})):No(`Sampler is still loading`,{kind:`error`})},b=async(e,t)=>{s()?console.error(`Loading recorded sample failed: another sample is loading`):await v(`Recorded take`,async()=>({sample:e,options:t,ref:null}))},x=e=>v(e.name,()=>_o(e.ref),(e,t)=>{_(e,{...ma,...t.params}),mp(e,t.envelopes??{}),i({ref:t.ref,name:t.name})}),S=async()=>{let e=$();if(e)try{let t=r();if(!await e.cropSample())return;i(t),Da(`trimStart`,0),Da(`trimEnd`,1)}catch(e){console.error(`Failed to crop sample:`,e),No(`Failed to crop sample`,{kind:`error`})}},C=async()=>{let e=$();if(e)try{let t=r(),{trimStart:n,trimEnd:a,loopStart:o,loopEnd:s}=_a();if(!await e.commitPitch())return;i(t),ka({trimStart:n,trimEnd:a,loopStart:o,loopEnd:s,transpose:e.transposedBySemitones,fineTune:e.fineTuneCents})}catch(e){console.error(`Failed to commit pitch:`,e),No(`Failed to commit pitch`,{kind:`error`})}},w=e=>{i(e),o(e.ref);let t=$()?.audiobuffer;t&&So(t,e.ref).catch(e=>console.error(`Failed to persist working sample:`,e))},T=e=>{let t=r()?.ref;t?.kind===`saved`&&t.id===e&&i(null)},E=0,ee=[],te=()=>{E++;let e=ee;ee=[],e.forEach(e=>e()),Fc(!1);let t=Mc();t&&(t.dispose(),jc(null))},ne=t=>{let r=t.audiobuffer;r?.length?(e.onSampleLoaded(),n(r),f(!0),i(null),t.setLoopEnabled(e.keyboardLoopEnabled()),So(r,a()).catch(e=>console.error(`Failed to persist working sample:`,e)),ka({trimStart:J.trimStart.defaultValue,trimEnd:J.trimEnd.defaultValue,loopStart:J.loopStart.defaultValue,loopEnd:J.loopEnd.defaultValue})):console.error(`sample:loaded fired without usable audiobuffer`)},O=async(e,t=Oa(),n=dp())=>{let r=++E;c(!0);try{let i=e?void 0:await xo(),a=e??i?.sample??await ho();if(r!==E)return;e||o(i?i.ref:{kind:`builtin`});let s=await pi({audio:a,polyphony:16});if(r!==E){s.dispose();return}jc(s),ee.push(xp(s)),u(!0),m(null),Fc(s.loopEnabled),ee.push(s.onMessage(`sample:loaded`,()=>ne(s)),s.onMessage(`envelope:changed`,()=>fp(s)),s.onMessage(`loop:enabled`,e=>Fc(e.enabled)),zf(s));let c=()=>s.enablePositionTracking(!document.hidden);c(),document.addEventListener(`visibilitychange`,c),ee.push(()=>document.removeEventListener(`visibilitychange`,c)),ne(s),_(s,t),mp(s,n),e&&s.setModulationWaveform(`AM`,h())}catch(e){if(r!==E)return;let t=typeof e?.message==`string`?e.message:String(e);console.error(`Sampler initialization error:`,e),m(t.includes(`AudioWorklet`)?`AudioWorklet not supported`:t)}finally{r===E&&c(!1)}};return ie(()=>{O(),M(te)}),{currentSample:t,activeInstrument:r,loadedRef:a,instrumentLoading:s,audioInitialized:l,sampleLoaded:d,samplerError:p,amWaveform:h,setAmWaveform:g,loadFile:y,loadRecordedSample:b,loadLibraryInstrument:x,crop:S,commitPitch:C,setSampleRate:async t=>{if(t!==44100&&t!==48e3)return;let n=Mc();if(!n||s()||n.context.sampleRate===t)return;c(!0);let a=r(),o=Nc(n),l=an(o),d=E,p=Oa(),h=Object.fromEntries(n.envelopeIds.map(e=>[e,n.getEnvelope(e)])),g=n.audiobuffer??void 0;try{if(el(),e.releasePressedNotes(),await gc(!1),d!==E||(d=E+1,te(),u(!1),f(!1),await o.close(),d!==E))return;let n=Zt({sampleRate:t});if(l&&await rn(l,n).catch(e=>console.warn(`Could not restore output device:`,e)),d!==E||(d++,await O(g,p,h),d!==E))return;i(a)}catch(e){if(d!==E)return;let t=e instanceof Error?e.message:String(e);m(t),No(t,{kind:`error`})}finally{d===E&&c(!1)}},markSaved:w,markDeleted:T}}var Cp=B(`<div class=drop-overlay aria-hidden=true>Drop audio files to load`),wp=B(`<button type=button class=waveform-zoom-reset aria-label="Reset waveform zoom"><span class=zoom-icon>⌕</span> ↺`),Tp=B(`<div class=content-wrapper><div class=sampler-w-toolbar><div class=control-grid id=sampler-container><fieldset class="control-group env-group"><legend class=expandable-legend>Envelopes</legend><div class=expandable-content><div class=waveform-plot></div><div class=waveform-knobs></div></div></fieldset><fieldset id=space-group class="control-group space-group"><legend class=expandable-legend>Space</legend><div class="expandable-content knob-grid"></div></fieldset><fieldset class="control-group filter-group"><legend class=expandable-legend>Filters</legend><div class="expandable-content knob-grid"></div></fieldset><fieldset class="control-group tune-group"><legend class=expandable-legend>Tune</legend><div class="expandable-content flex-col"><div class=flex-row></div><button class=crop-button>Commit</button></div></fieldset><fieldset class="control-group color-group"><legend class=expandable-legend>Color</legend><div class="expandable-content knob-grid"><div class=flex-col></div><div class=am-modulation-composite style=display:inline-flex;flex-direction:column;align-items:center;gap:2px><span style=display:flex;flex-direction:row;align-items:space-between;gap:4px><input aria-label="AM modulation octave offset"type=number inputmode=numeric style=text-align:center></span></div></div></fieldset><fieldset class="control-group loop-group"><legend class=expandable-legend>Loop</legend><div class="expandable-content knob-grid"><div class=flex-col><div class=flex-row></div></div><div class=flex-col></div></div></fieldset><fieldset class="control-group trim-group"><legend class=expandable-legend>Trim</legend><div class="expandable-content flex-col"><div class=flex-row></div><button class=crop-button>Crop</button></div></fieldset><div class=lfo-container><fieldset class="control-group amp-lfo-group"><legend class=expandable-legend>Amp LFO</legend><div class="expandable-content knob-grid"><div class=flex-col></div></div></fieldset><fieldset class="control-group pitch-lfo-group"><legend class=expandable-legend>Pitch LFO</legend><div class="expandable-content knob-grid"><div class=flex-col></div></div></fieldset></div><fieldset class="control-group toggle-group"><legend class=expandable-legend>Toggles</legend><div class=expandable-content></div></fieldset><fieldset class="control-group keyboard-group"><legend class=expandable-legend>Keyboard</legend><div class="expandable-content knob-grid"><div class=keyboard-controls><div class=flex-row></div><div class=flex-row>`),Ep=()=>{Ua($);let e={width:575,height:200},t,n=ud({viewport:()=>t,onChange:(e,t)=>Ta(ba(),t,e),sampleCount:()=>v.currentSample()?.length}),r=e=>Math.max(J.amModOctaveOffset.min,Math.min(J.amModOctaveOffset.max,Math.round(e))),i=Hu($),a=Jl(()=>$()?.output,Mc),[o,s]=D(!1),[c,l]=D(`instruments`),[u,d]=da(`keyboard:keymap`,Ni,fa(Object.keys(Pi))),[f,p]=da(`keyboard:octave-offset`,0,e=>typeof e==`number`&&Number.isInteger(e)&&e>=-3&&e<=3?e:void 0),[m,h]=da(`keyboard:root-note`,`C`,fa(bd)),g=A(()=>{let e=bd.indexOf(m());return Object.fromEntries(Object.entries(Pi[u()]).map(([t,n])=>[t,n+e]))}),_=Td({player:$,keymap:g,octaveOffset:f,setOctaveOffset:p}),v=Sp({keyboardLoopEnabled:_.loopEnabled,releasePressedNotes:_.releasePressedNotes,onSampleLoaded:n.resetViewport}),y=async e=>{await v.loadLibraryInstrument(e)&&s(!1)},b=Oc(e=>{e.length>1?No(`Drop one sample at a time`,{kind:`error`}):e[0]&&v.loadFile(e[0])});return Ac(Mc),ie(()=>{M(Sl(()=>{let e=$();return{ready:v.sampleLoaded()&&!v.instrumentLoading()&&!v.samplerError(),loading:v.instrumentLoading(),error:v.samplerError(),audioContextState:e?.context.state??null,sampleDurationSeconds:e?.sampleDuration??null,activeInstrument:v.activeInstrument(),params:Oa()}}))}),[F(Fo,{}),(()=>{var e=Cp();return O(()=>e.classList.toggle(`__active`,!!b())),e})(),(()=>{var p=Tp(),b=p.firstChild,x=b.firstChild,S=x.firstChild,C=S.firstChild.nextSibling,w=C.firstChild,T=w.nextSibling,E=S.nextSibling,ee=E.firstChild.nextSibling,te=E.nextSibling,D=te.firstChild.nextSibling,ne=te.nextSibling,k=ne.firstChild.nextSibling,A=k.firstChild,re=A.nextSibling,j=ne.nextSibling,ie=j.firstChild.nextSibling,M=ie.firstChild,ae=M.nextSibling,oe=ae.firstChild,se=oe.firstChild,ce=j.nextSibling,le=ce.firstChild.nextSibling,ue=le.firstChild,de=ue.firstChild,N=ue.nextSibling,fe=ce.nextSibling,P=fe.firstChild.nextSibling.firstChild,pe=P.nextSibling,me=fe.nextSibling,he=me.firstChild,ge=he.firstChild.nextSibling,_e=ge.firstChild,ve=he.nextSibling.firstChild.nextSibling,ye=ve.firstChild,be=me.nextSibling,xe=be.firstChild.nextSibling,Se=be.nextSibling.firstChild.nextSibling,Ce=Se.firstChild,we=Ce.firstChild,Te=we.nextSibling;return W(p,F(Tl,{get isOpen(){return o()},onClose:()=>s(!1),title:`Instrument Library`,get children(){return F(kl,{get sections(){return[{id:`instruments`,title:``,content:F(Pl,{onInstrumentSelect:y,get loadedRef(){return v.loadedRef()},get onInstrumentDeleted(){return v.markDeleted}})}]},get openSectionId(){return c()},onSectionChange:l})}}),b),U(Dc,b),W(b,F(wc,{get player(){return $()},get sample(){return v.currentSample()},get instrument(){return v.activeInstrument()},get sampleLoaded(){return v.sampleLoaded()},get instrumentLoading(){return v.instrumentLoading()},get sidebarOpen(){return o()},get audioPipeActive(){return a.active()},onOpenLibrary:()=>{l(`instruments`),s(!0)},get onSaved(){return v.markSaved},get onSampleRateChange(){return v.setSampleRate}}),x),x.$$click=e=>Ec(e.currentTarget,e.target),W(C,F(Tu,{get envId(){return i.envId()},get envIds(){return i.envIds()},get state(){return i.state()},get sampleDuration(){return i.sampleDuration()},get durationRatio(){return i.durationRatio()},get onIdChange(){return i.setEnvId},get onUpdate(){return i.update},get onDurationRatioChange(){return i.setDurationRatio},get onReset(){return i.reset}}),w),W(w,F(od,{dimensions:e,ref(e){var t=n.attach;typeof t==`function`?t(e):n.attach=e},get children(){return[F(rd,{dimensions:e,ref:e=>t=e,get buffer(){return v.currentSample()},get start(){return n.range().start},get end(){return n.range().end},get children(){return[F(ep,{}),F(tp,{})]}}),F(He,{get when(){return i.enabledState()},children:t=>F(Vu,{dimensions:e,get state(){return t()},get onChange(){return i.commit},get axis(){return i.axis()},get resetToken(){return i.resetToken()}})}),F(lp,{get start(){return n.range().start},get end(){return n.range().end},distinguishVoices:!0})]}}),null),W(w,F(He,{get when(){return n.range().end-n.range().start<1},get children(){var e=wp();return tt(e,`click`,n.reset,!0),e}}),null),W(T,F(Y,{param:`grainMix`,label:`GrainMix`,size:30,class:`compact-knob`,get player(){return $()}}),null),W(T,F(Y,{param:`grainDensity`,label:`Density`,size:30,class:`compact-knob`,get player(){return $()}}),null),W(T,F(Y,{param:`grainStartRandom`,label:`Scatter`,size:30,class:`compact-knob`,get player(){return $()}}),null),W(T,F(Y,{param:`grainSize`,label:`Size`,size:30,class:`compact-knob`,get player(){return $()}}),null),W(T,F(Y,{param:`grainShape`,label:`Shape`,size:30,class:`compact-knob`,get player(){return $()}}),null),W(T,F(Y,{param:`grainLoop`,label:`Loop`,size:30,class:`compact-knob`,get player(){return $()}}),null),W(T,F(Y,{param:`grainPitch`,label:`Pitch`,size:30,class:`compact-knob`,get player(){return $()}}),null),W(T,F(Y,{param:`grainDetune`,label:`Detune`,size:30,class:`compact-knob`,get player(){return $()}}),null),W(T,F(Y,{param:`grainSpread`,label:`Spread`,size:30,class:`compact-knob`,get player(){return $()}}),null),W(x,F(jd,{get player(){return $()},get sampleLoaded(){return v.sampleLoaded()},get onFile(){return v.loadFile}}),E),W(x,F(lf,{get player(){return $()},get loadTake(){return v.loadRecordedSample}}),E),W(ee,F(Y,{param:`dryWet`,get player(){return $()}}),null),W(ee,F(Y,{param:`reverbSend`,label:`Reverb`,get player(){return $()}}),null),W(ee,F(Y,{param:`reverbSize`,label:`Size`,get player(){return $()}}),null),W(ee,F(Y,{param:`delaySend`,label:`Delay`,get player(){return $()}}),null),W(ee,F(Y,{param:`delayTime`,label:`Time`,get player(){return $()}}),null),W(ee,F(Y,{param:`delayFeedback`,label:`Feedback`,get player(){return $()}}),null),W(D,F(Y,{param:`highpassFilter`,get player(){return $()}}),null),W(D,F(Y,{param:`lowpassFilter`,get player(){return $()}}),null),W(A,F(Y,{param:`transpose`,step:1,fineStep:.01,get player(){return $()}}),null),W(A,F(Y,{param:`fineTune`,get player(){return $()}}),null),tt(re,`click`,v.commitPitch,!0),W(k,F(He,{get when(){return $()},keyed:!0,children:e=>F(bl,{get source(){return e.output},layout:`row`,width:`90%`})}),null),W(ie,F(Y,{param:`distortion`,label:`Drive`,get player(){return $()}}),M),W(M,F(Y,{param:`feedback`,label:`Harmonics`,get player(){return $()}}),null),W(M,F(pu,{param:`feedbackMode`,get player(){return $()}}),null),W(ie,F(Y,{param:`feedbackPitch`,label:`Pitch`,get player(){return $()}}),ae),W(ie,F(Y,{param:`feedbackLpf`,label:`Tone`,get player(){return $()}}),ae),W(ae,F(Y,{param:`amMod`,label:`AM`,get player(){return $()}}),oe),W(oe,F(Pf,{get value(){return v.amWaveform()},get onChange(){return v.setAmWaveform}}),se),se.addEventListener(`change`,e=>{let t=e.currentTarget.valueAsNumber,n=Number.isFinite(t)?r(t):_a().amModOctaveOffset;Da(`amModOctaveOffset`,n),e.currentTarget.value=String(n)}),se.$$input=e=>{let t=e.currentTarget.valueAsNumber;Number.isFinite(t)&&Da(`amModOctaveOffset`,r(t))},W(de,F(Y,{param:`loopStart`,showZoomToggle:!0,label:`Start`,get player(){return $()},detentAt:()=>_a().loopEnd}),null),W(de,F(Y,{param:`loopDuration`,label:`Duration`,get player(){return $()},detentAt:()=>0}),null),W(ue,F(Y,{param:`loopLengthGlide`,label:`Glide`,layout:`row`,size:30,get player(){return $()}}),null),W(le,F(Y,{param:`keytrackLoop`,label:`KeyTrack`,get player(){return $()}}),N),W(N,F(Y,{param:`loopDurationDrift`,label:`Drift`,get player(){return $()}}),null),W(N,F(pu,{param:`panDrift`,class:`flex-row-center`,get player(){return $()}}),null),W(le,F(Y,{param:`speed`,label:`Speed`,get player(){return $()}}),null),W(P,F(Y,{param:`trimStart`,showZoomToggle:!0,get player(){return $()}}),null),W(P,F(Y,{param:`trimEnd`,showZoomToggle:!0,get player(){return $()}}),null),tt(pe,`click`,v.crop,!0),W(_e,F(Y,{param:`gainLFORate`,label:`Rate`,get player(){return $()}}),null),W(_e,F(pu,{param:`gainLFOSync`,get player(){return $()}}),null),W(ge,F(Y,{param:`gainLFODepth`,label:`Depth`,get player(){return $()}}),null),W(ye,F(Y,{param:`pitchLFORate`,label:`Rate`,get player(){return $()}}),null),W(ye,F(pu,{param:`pitchLFOSync`,get player(){return $()}}),null),W(ve,F(Y,{param:`pitchLFODepth`,label:`Depth`,get player(){return $()}}),null),W(xe,F(pu,{param:`timestretch`,get player(){return $()},class:`sampler-toggle-container`}),null),W(xe,F(mu,{param:`playbackDirection`,get player(){return $()}}),null),W(xe,F(mu,{param:`loopLock`,get player(){return $()}}),null),W(xe,F(mu,{param:`holdLock`,get player(){return $()}}),null),W(xe,F(mu,{param:`pingPong`,get player(){return $()}}),null),W(xe,F(mu,{param:`startFromLoop`,get player(){return $()}}),null),W(xe,F(mu,{param:`loopUntilRelease`,get player(){return $()}}),null),W(xe,F(mu,{param:`pitch`,get player(){return $()}}),null),W(xe,F(Cd,{get audioInitialized(){return v.audioInitialized()},get sampleLoaded(){return v.sampleLoaded()},get error(){return v.samplerError()}}),null),W(Se,F(_d,{get player(){return $()},get keymap(){return g()},get octaveOffset(){return f()},get pressedNotes(){return _.pressedNotes()},height:80}),Ce),W(we,F(xd,{get value(){return m()},onChange:h}),null),W(we,F(md,{get value(){return u()},onChange:d}),null),W(Te,F(Y,{param:`glide`,get player(){return $()}}),null),W(Te,F(mu,{param:`legato`,get player(){return $()}}),null),W(x,F(zl,{}),null),W(p,F(He,{get when(){return rl()},get children(){return F(il,{})}}),null),O(e=>{var t=J.amModOctaveOffset.min,n=J.amModOctaveOffset.max,r=J.amModOctaveOffset.step;return t!==e.e&&V(se,`min`,e.e=t),n!==e.t&&V(se,`max`,e.t=n),r!==e.a&&V(se,`step`,e.a=r),e},{e:void 0,t:void 0,a:void 0}),O(()=>se.value=_a().amModOctaveOffset),p})(),F(Ul,{get state(){return a.state}})]};Qe([`click`,`input`]);var Dp=`modulepreload`,Op=function(e,t){return new URL(e,t).href},kp={},Ap=function(e){return e.pathname.endsWith(`.css`)},jp=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Mp=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Op(t,n);let r=s(t),i=Ap(r);return jp(kp,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Dp,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Np=`true`,Pp=`false`,Fp=Np===`true`,Ip=Pp===`true`;function Lp(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,Fp||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await Mp(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!Ip){if(Fp)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}var Rp=36e5;Lp({immediate:!0,onRegisteredSW(e,t){if(!t)return;let n=async()=>{if(t.installing||!navigator.onLine)return;let n=await fetch(e,{cache:`no-store`,headers:{cache:`no-store`,"cache-control":`no-cache`}}).catch(e=>(console.warn(`[pwa] sw.js check failed`,e),null));n&&(n.status===200?await t.update().catch(e=>console.warn(`[pwa] sw update failed`,e)):console.warn(`[pwa] sw.js returned`,n.status,`- update skipped`))};setInterval(n,Rp),window.addEventListener(`pageshow`,n),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&n()})}}),Ze(()=>F(Ep,{}),document.getElementById(`root`));
//# sourceMappingURL=index-HPpgyELx.js.map