/*! luci-theme-openbridge | AGPL-3.0-only | see licenses/NOTICE */
var m=o=>(e,t)=>{if(t!==void 0)t.addInitializer(()=>{customElements.get(o)||customElements.define(o,e)});else{if(customElements.get(o))return;customElements.define(o,e)}};function i(o,e,t,r){var a=arguments.length,l=a<3?e:r,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")l=Reflect.decorate(o,e,t,r);else for(var d=o.length-1;d>=0;d--)(s=o[d])&&(l=(a<3?s(l):a>3?s(e,t,l):s(e,t))||l);return a>3&&l&&Object.defineProperty(e,t,l),l}/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ct=globalThis,$o=Ct.ShadowRoot&&(Ct.ShadyCSS===void 0||Ct.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Lo=Symbol(),Vo=new WeakMap;let hr=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==Lo)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if($o&&e===void 0){const r=t!==void 0&&t.length===1;r&&(e=Vo.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&Vo.set(t,e))}return e}toString(){return this.cssText}};const M=o=>new hr(typeof o=="string"?o:o+"",void 0,Lo),w=(o,...e)=>{const t=o.length===1?o[0]:e.reduce((r,a,l)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+o[l+1],o[0]);return new hr(t,o,Lo)},Ir=(o,e)=>{if($o)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const t of e){const r=document.createElement("style"),a=Ct.litNonce;a!==void 0&&r.setAttribute("nonce",a),r.textContent=t.cssText,o.appendChild(r)}},To=$o?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(const r of e.cssRules)t+=r.cssText;return M(t)})(o):o;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Vr,defineProperty:Tr,getOwnPropertyDescriptor:Pr,getOwnPropertyNames:Zr,getOwnPropertySymbols:Or,getPrototypeOf:Dr}=Object,K=globalThis,Po=K.trustedTypes,Rr=Po?Po.emptyScript:"",Nr=K.reactiveElementPolyfillSupport,pt=(o,e)=>o,Et={toAttribute(o,e){switch(e){case Boolean:o=o?Rr:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},Bo=(o,e)=>!Vr(o,e),Zo={attribute:!0,type:String,converter:Et,reflect:!1,useDefault:!1,hasChanged:Bo};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),K.litPropertyMetadata??(K.litPropertyMetadata=new WeakMap);let ie=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Zo){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const r=Symbol(),a=this.getPropertyDescriptor(e,r,t);a!==void 0&&Tr(this.prototype,e,a)}}static getPropertyDescriptor(e,t,r){const{get:a,set:l}=Pr(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:a,set(s){const d=a?.call(this);l?.call(this,s),this.requestUpdate(e,d,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Zo}static _$Ei(){if(this.hasOwnProperty(pt("elementProperties")))return;const e=Dr(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(pt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(pt("properties"))){const t=this.properties,r=[...Zr(t),...Or(t)];for(const a of r)this.createProperty(a,t[a])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[r,a]of t)this.elementProperties.set(r,a)}this._$Eh=new Map;for(const[t,r]of this.elementProperties){const a=this._$Eu(t,r);a!==void 0&&this._$Eh.set(a,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const r=new Set(e.flat(1/0).reverse());for(const a of r)t.unshift(To(a))}else e!==void 0&&t.push(To(e));return t}static _$Eu(e,t){const r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const r of t.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ir(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$ET(e,t){const r=this.constructor.elementProperties.get(e),a=this.constructor._$Eu(e,r);if(a!==void 0&&r.reflect===!0){const l=(r.converter?.toAttribute!==void 0?r.converter:Et).toAttribute(t,r.type);this._$Em=e,l==null?this.removeAttribute(a):this.setAttribute(a,l),this._$Em=null}}_$AK(e,t){const r=this.constructor,a=r._$Eh.get(e);if(a!==void 0&&this._$Em!==a){const l=r.getPropertyOptions(a),s=typeof l.converter=="function"?{fromAttribute:l.converter}:l.converter?.fromAttribute!==void 0?l.converter:Et;this._$Em=a;const d=s.fromAttribute(t,l.type);this[a]=d??this._$Ej?.get(a)??d,this._$Em=null}}requestUpdate(e,t,r,a=!1,l){if(e!==void 0){const s=this.constructor;if(a===!1&&(l=this[e]),r??(r=s.getPropertyOptions(e)),!((r.hasChanged??Bo)(l,t)||r.useDefault&&r.reflect&&l===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,r))))return;this.C(e,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:r,reflect:a,wrapped:l},s){r&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,s??t??this[e]),l!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(t=void 0),this._$AL.set(e,t)),a===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[a,l]of this._$Ep)this[a]=l;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[a,l]of r){const{wrapped:s}=l,d=this[a];s!==!0||this._$AL.has(a)||d===void 0||this.C(a,void 0,l,d)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(e){}firstUpdated(e){}};ie.elementStyles=[],ie.shadowRootOptions={mode:"open"},ie[pt("elementProperties")]=new Map,ie[pt("finalized")]=new Map,Nr?.({ReactiveElement:ie}),(K.reactiveElementVersions??(K.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ht=globalThis,Oo=o=>o,At=ht.trustedTypes,Do=At?At.createPolicy("lit-html",{createHTML:o=>o}):void 0,br="$lit$",W=`lit$${Math.random().toFixed(9).slice(2)}$`,ur="?"+W,Ur=`<${ur}>`,re=document,ut=()=>re.createComment(""),vt=o=>o===null||typeof o!="object"&&typeof o!="function",zo=Array.isArray,jr=o=>zo(o)||typeof o?.[Symbol.iterator]=="function",It=`[ 	
\f\r]`,nt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ro=/-->/g,No=/>/g,J=RegExp(`>|${It}(?:([^\\s"'>=/]+)(${It}*=${It}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Uo=/'/g,jo=/"/g,vr=/^(?:script|style|textarea|title)$/i,gr=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),c=gr(1),v=gr(2),G=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),Fo=new WeakMap,oe=re.createTreeWalker(re,129);function fr(o,e){if(!zo(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Do!==void 0?Do.createHTML(e):e}const Fr=(o,e)=>{const t=o.length-1,r=[];let a,l=e===2?"<svg>":e===3?"<math>":"",s=nt;for(let d=0;d<t;d++){const p=o[d];let f,x,u=-1,C=0;for(;C<p.length&&(s.lastIndex=C,x=s.exec(p),x!==null);)C=s.lastIndex,s===nt?x[1]==="!--"?s=Ro:x[1]!==void 0?s=No:x[2]!==void 0?(vr.test(x[2])&&(a=RegExp("</"+x[2],"g")),s=J):x[3]!==void 0&&(s=J):s===J?x[0]===">"?(s=a??nt,u=-1):x[1]===void 0?u=-2:(u=s.lastIndex-x[2].length,f=x[1],s=x[3]===void 0?J:x[3]==='"'?jo:Uo):s===jo||s===Uo?s=J:s===Ro||s===No?s=nt:(s=J,a=void 0);const h=s===J&&o[d+1].startsWith("/>")?" ":"";l+=s===nt?p+Ur:u>=0?(r.push(f),p.slice(0,u)+br+p.slice(u)+W+h):p+W+(u===-2?d:h)}return[fr(o,l+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]};class gt{constructor({strings:e,_$litType$:t},r){let a;this.parts=[];let l=0,s=0;const d=e.length-1,p=this.parts,[f,x]=Fr(e,t);if(this.el=gt.createElement(f,r),oe.currentNode=this.el.content,t===2||t===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(a=oe.nextNode())!==null&&p.length<d;){if(a.nodeType===1){if(a.hasAttributes())for(const u of a.getAttributeNames())if(u.endsWith(br)){const C=x[s++],h=a.getAttribute(u).split(W),y=/([.?@])?(.*)/.exec(C);p.push({type:1,index:l,name:y[2],strings:h,ctor:y[1]==="."?Gr:y[1]==="?"?Wr:y[1]==="@"?Kr:St}),a.removeAttribute(u)}else u.startsWith(W)&&(p.push({type:6,index:l}),a.removeAttribute(u));if(vr.test(a.tagName)){const u=a.textContent.split(W),C=u.length-1;if(C>0){a.textContent=At?At.emptyScript:"";for(let h=0;h<C;h++)a.append(u[h],ut()),oe.nextNode(),p.push({type:2,index:++l});a.append(u[C],ut())}}}else if(a.nodeType===8)if(a.data===ur)p.push({type:2,index:l});else{let u=-1;for(;(u=a.data.indexOf(W,u+1))!==-1;)p.push({type:7,index:l}),u+=W.length-1}l++}}static createElement(e,t){const r=re.createElement("template");return r.innerHTML=e,r}}function rt(o,e,t=o,r){if(e===G)return e;let a=r!==void 0?t._$Co?.[r]:t._$Cl;const l=vt(e)?void 0:e._$litDirective$;return a?.constructor!==l&&(a?._$AO?.(!1),l===void 0?a=void 0:(a=new l(o),a._$AT(o,t,r)),r!==void 0?(t._$Co??(t._$Co=[]))[r]=a:t._$Cl=a),a!==void 0&&(e=rt(o,a._$AS(o,e.values),a,r)),e}class qr{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:r}=this._$AD,a=(e?.creationScope??re).importNode(t,!0);oe.currentNode=a;let l=oe.nextNode(),s=0,d=0,p=r[0];for(;p!==void 0;){if(s===p.index){let f;p.type===2?f=new it(l,l.nextSibling,this,e):p.type===1?f=new p.ctor(l,p.name,p.strings,this,e):p.type===6&&(f=new Yr(l,this,e)),this._$AV.push(f),p=r[++d]}s!==p?.index&&(l=oe.nextNode(),s++)}return oe.currentNode=re,a}p(e){let t=0;for(const r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}}class it{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,r,a){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=r,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=rt(this,e,t),vt(e)?e===b||e==null||e===""?(this._$AH!==b&&this._$AR(),this._$AH=b):e!==this._$AH&&e!==G&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):jr(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==b&&vt(this._$AH)?this._$AA.nextSibling.data=e:this.T(re.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:r}=e,a=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=gt.createElement(fr(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===a)this._$AH.p(t);else{const l=new qr(a,this),s=l.u(this.options);l.p(t),this.T(s),this._$AH=l}}_$AC(e){let t=Fo.get(e.strings);return t===void 0&&Fo.set(e.strings,t=new gt(e)),t}k(e){zo(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let r,a=0;for(const l of e)a===t.length?t.push(r=new it(this.O(ut()),this.O(ut()),this,this.options)):r=t[a],r._$AI(l),a++;a<t.length&&(this._$AR(r&&r._$AB.nextSibling,a),t.length=a)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const r=Oo(e).nextSibling;Oo(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class St{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,r,a,l){this.type=1,this._$AH=b,this._$AN=void 0,this.element=e,this.name=t,this._$AM=a,this.options=l,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=b}_$AI(e,t=this,r,a){const l=this.strings;let s=!1;if(l===void 0)e=rt(this,e,t,0),s=!vt(e)||e!==this._$AH&&e!==G,s&&(this._$AH=e);else{const d=e;let p,f;for(e=l[0],p=0;p<l.length-1;p++)f=rt(this,d[r+p],t,p),f===G&&(f=this._$AH[p]),s||(s=!vt(f)||f!==this._$AH[p]),f===b?e=b:e!==b&&(e+=(f??"")+l[p+1]),this._$AH[p]=f}s&&!a&&this.j(e)}j(e){e===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Gr extends St{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===b?void 0:e}}class Wr extends St{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==b)}}class Kr extends St{constructor(e,t,r,a,l){super(e,t,r,a,l),this.type=5}_$AI(e,t=this){if((e=rt(this,e,t,0)??b)===G)return;const r=this._$AH,a=e===b&&r!==b||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,l=e!==b&&(r===b||a);a&&this.element.removeEventListener(this.name,this,r),l&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class Yr{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){rt(this,e)}}const Xr={I:it},Qr=ht.litHtmlPolyfillSupport;Qr?.(gt,it),(ht.litHtmlVersions??(ht.litHtmlVersions=[])).push("3.3.3");const Jr=(o,e,t)=>{const r=t?.renderBefore??e;let a=r._$litPart$;if(a===void 0){const l=t?.renderBefore??null;r._$litPart$=a=new it(e.insertBefore(ut(),l),l,void 0,t??{})}return a._$AI(o),a};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const bt=globalThis;let g=class extends ie{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;const e=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=e.firstChild),e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Jr(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return G}};g._$litElement$=!0,g.finalized=!0,bt.litElementHydrateSupport?.({LitElement:g});const ea=bt.litElementPolyfillSupport;ea?.({LitElement:g});(bt.litElementVersions??(bt.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ta={attribute:!0,type:String,converter:Et,reflect:!1,hasChanged:Bo},oa=(o=ta,e,t)=>{const{kind:r,metadata:a}=t;let l=globalThis.litPropertyMetadata.get(a);if(l===void 0&&globalThis.litPropertyMetadata.set(a,l=new Map),r==="setter"&&((o=Object.create(o)).wrapped=!0),l.set(t.name,o),r==="accessor"){const{name:s}=t;return{set(d){const p=e.get.call(this);e.set.call(this,d),this.requestUpdate(s,p,o,!0,d)},init(d){return d!==void 0&&this.C(s,void 0,o,d),d}}}if(r==="setter"){const{name:s}=t;return function(d){const p=this[s];e.call(this,d),this.requestUpdate(s,p,o,!0,d)}}throw Error("Unsupported decorator location: "+r)};function n(o){return(e,t)=>typeof t=="object"?oa(o,e,t):((r,a,l)=>{const s=a.hasOwnProperty(l);return a.constructor.createProperty(l,r),s?Object.getOwnPropertyDescriptor(a,l):void 0})(o,e,t)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function mr(o){return n({...o,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const wr=(o,e,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(o,e,t),t);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Eo(o,e){return(t,r,a)=>{const l=s=>s.renderRoot?.querySelector(o)??null;return wr(t,r,{get(){return l(this)}})}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ra(o){return(e,t)=>{const{slot:r,selector:a}=o??{},l="slot"+(r?`[name=${r}]`:":not([name])");return wr(e,t,{get(){const s=this.renderRoot?.querySelector(l),d=s?.assignedElements(o)??[];return a===void 0?d:d.filter(p=>p.matches(a))}})}}var ne,Rt=(ne=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M4 8H8V4H4V8ZM10 20H14V16H10V20ZM4 20H8V16H4V20ZM4 14H8V10H4V14ZM10 14H14V10H10V14ZM16 4V8H20V4H16ZM10 8H14V4H10V8ZM16 14H20V10H16V14ZM16 20H20V16H16V20Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M4 8H8V4H4V8ZM10 20H14V16H10V20ZM4 20H8V16H4V20ZM4 14H8V10H4V14ZM10 14H14V10H10V14ZM16 4V8H20V4H16ZM10 8H14V4H10V8ZM16 14H20V10H16V14ZM16 20H20V16H16V20Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},ne.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,ne);i([n({type:Boolean})],Rt.prototype,"useCssColor",void 0);Rt=i([m("obi-applications")],Rt);var le,Nt=(le=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M7.83 11H20V13H7.83L13.41 18.59L12 20L4 12L12 4L13.42 5.41L7.83 11Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7.83 11H20V13H7.83L13.41 18.59L12 20L4 12L12 4L13.42 5.41L7.83 11Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},le.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,le);i([n({type:Boolean})],Nt.prototype,"useCssColor",void 0);Nt=i([m("obi-arrow-left-google")],Nt);var se,Ut=(se=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M12 4L10.59 5.41L16.17 11H4V13H16.17L10.59 18.59L12 20L20 12L12 4Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 4L10.59 5.41L16.17 11H4V13H16.17L10.59 18.59L12 20L20 12L12 4Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},se.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,se);i([n({type:Boolean})],Ut.prototype,"useCssColor",void 0);Ut=i([m("obi-arrow-right-google")],Ut);var ce,jt=(ce=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},ce.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,ce);i([n({type:Boolean})],jt.prototype,"useCssColor",void 0);jt=i([m("obi-close-google")],jt);var de,Ft=(de=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M6 19H9V13H15V19H18V10L12 5.5L6 10V19ZM5.6 21C5.03995 21 4.75992 21 4.54601 20.891C4.35785 20.7951 4.20487 20.6422 4.10899 20.454C4 20.2401 4 19.9601 4 19.4V10.2C4 9.76 4 9.54 4.05767 9.33808C4.10874 9.15924 4.19264 8.99145 4.30506 8.84329C4.432 8.676 4.608 8.544 4.96 8.28L11.04 3.72C11.3843 3.46181 11.5564 3.33271 11.7454 3.28294C11.9123 3.23902 12.0877 3.23902 12.2546 3.28294C12.4436 3.33271 12.6157 3.46181 12.96 3.72L19.04 8.28C19.392 8.544 19.568 8.676 19.6949 8.84329C19.8074 8.99145 19.8913 9.15924 19.9423 9.33808C20 9.54 20 9.76 20 10.2V19.4C20 19.9601 20 20.2401 19.891 20.454C19.7951 20.6422 19.6422 20.7951 19.454 20.891C19.2401 21 18.9601 21 18.4 21H14.6C14.0399 21 13.7599 21 13.546 20.891C13.3578 20.7951 13.2049 20.6422 13.109 20.454C13 20.2401 13 19.9601 13 19.4V15H11V19.4C11 19.9601 11 20.2401 10.891 20.454C10.7951 20.6422 10.6422 20.7951 10.454 20.891C10.2401 21 9.96005 21 9.4 21H5.6Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6 19H9V13H15V19H18V10L12 5.5L6 10V19ZM5.6 21C5.03995 21 4.75992 21 4.54601 20.891C4.35785 20.7951 4.20487 20.6422 4.10899 20.454C4 20.2401 4 19.9601 4 19.4V10.2C4 9.76 4 9.54 4.05767 9.33808C4.10874 9.15924 4.19264 8.99145 4.30506 8.84329C4.432 8.676 4.608 8.544 4.96 8.28L11.04 3.72C11.3843 3.46181 11.5564 3.33271 11.7454 3.28294C11.9123 3.23902 12.0877 3.23902 12.2546 3.28294C12.4436 3.33271 12.6157 3.46181 12.96 3.72L19.04 8.28C19.392 8.544 19.568 8.676 19.6949 8.84329C19.8074 8.99145 19.8913 9.15924 19.9423 9.33808C20 9.54 20 9.76 20 10.2V19.4C20 19.9601 20 20.2401 19.891 20.454C19.7951 20.6422 19.6422 20.7951 19.454 20.891C19.2401 21 18.9601 21 18.4 21H14.6C14.0399 21 13.7599 21 13.546 20.891C13.3578 20.7951 13.2049 20.6422 13.109 20.454C13 20.2401 13 19.9601 13 19.4V15H11V19.4C11 19.9601 11 20.2401 10.891 20.454C10.7951 20.6422 10.6422 20.7951 10.454 20.891C10.2401 21 9.96005 21 9.4 21H5.6Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},de.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,de);i([n({type:Boolean})],Ft.prototype,"useCssColor",void 0);Ft=i([m("obi-home")],Ft);var pe,qt=(pe=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M3 13H21V11H3V13Z" fill="currentColor"/>
<path d="M3 18H21V16H3V18Z" fill="currentColor"/>
<path d="M3 6V8H21V6H3Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3 13H21V11H3V13Z" style="fill: var(--element-active-color)"/>
<path d="M3 18H21V16H3V18Z" style="fill: var(--element-active-color)"/>
<path d="M3 6V8H21V6H3Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},pe.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,pe);i([n({type:Boolean})],qt.prototype,"useCssColor",void 0);qt=i([m("obi-menu-iec")],qt);var he,Gt=(he=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M14 6C14 4.9 13.1 4 12 4C10.9 4 10 4.9 10 6C10 7.1 10.9 8 12 8C13.1 8 14 7.1 14 6Z" fill="currentColor"/>
<path d="M14 12C14 10.9 13.1 10 12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12Z" fill="currentColor"/>
<path d="M14 18C14 16.9 13.1 16 12 16C10.9 16 10 16.9 10 18C10 19.1 10.9 20 12 20C13.1 20 14 19.1 14 18Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14 6C14 4.9 13.1 4 12 4C10.9 4 10 4.9 10 6C10 7.1 10.9 8 12 8C13.1 8 14 7.1 14 6Z" style="fill: var(--element-active-color)"/>
<path d="M14 12C14 10.9 13.1 10 12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12Z" style="fill: var(--element-active-color)"/>
<path d="M14 18C14 16.9 13.1 16 12 16C10.9 16 10 16.9 10 18C10 19.1 10.9 20 12 20C13.1 20 14 19.1 14 18Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},he.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,he);i([n({type:Boolean})],Gt.prototype,"useCssColor",void 0);Gt=i([m("obi-more-vertical-google")],Gt);var be,Wt=(be=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M6.99976 11.9999C6.99976 10.6738 7.52654 9.40202 8.46422 8.46434C9.4019 7.52666 10.6737 6.99988 11.9998 6.99988C13.3258 6.99988 14.5976 7.52666 15.5353 8.46434L16.2424 9.17145L9.17133 16.2425L8.46422 15.5354C7.52654 14.5977 6.99976 13.326 6.99976 11.9999ZM9.87843 9.87856C9.31583 10.4412 8.99976 11.2042 8.99976 11.9999C8.99976 12.4516 9.10163 12.8928 9.29265 13.2928L13.2926 9.29277C12.8927 9.10175 12.4515 8.99988 11.9998 8.99988C11.2041 8.99988 10.441 9.31595 9.87843 9.87856Z" fill="currentColor"/>
<path d="M3.51447 19.0709L6.3429 16.2425L7.75711 17.6567L4.92869 20.4852L3.51447 19.0709Z" fill="currentColor"/>
<path d="M0.999756 10.9999H4.99976V12.9999H0.999756V10.9999Z" fill="currentColor"/>
<path d="M4.92874 3.51462L7.75717 6.34304L6.34295 7.75726L3.51453 4.92883L4.92874 3.51462Z" fill="currentColor"/>
<path d="M12.9998 0.999878V4.99988H10.9998V0.999878H12.9998Z" fill="currentColor"/>
<path d="M20.4851 4.92878L17.6567 7.75721L16.2425 6.343L19.0709 3.51457L20.4851 4.92878Z" fill="currentColor"/>
<path d="M20.1539 11C20.8 11 21.4154 11.088 22 11.253C19.5016 11.9515 17.6924 14.036 17.6924 16.5C17.6924 18.964 19.5016 21.0485 22 21.747C21.4154 21.912 20.8 22 20.1539 22C16.757 22 14 19.536 14 16.5C14 13.464 16.757 11 20.1539 11Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M6.99976 11.9999C6.99976 10.6738 7.52654 9.40202 8.46422 8.46434C9.4019 7.52666 10.6737 6.99988 11.9998 6.99988C13.3258 6.99988 14.5976 7.52666 15.5353 8.46434L16.2424 9.17145L9.17133 16.2425L8.46422 15.5354C7.52654 14.5977 6.99976 13.326 6.99976 11.9999ZM9.87843 9.87856C9.31583 10.4412 8.99976 11.2042 8.99976 11.9999C8.99976 12.4516 9.10163 12.8928 9.29265 13.2928L13.2926 9.29277C12.8927 9.10175 12.4515 8.99988 11.9998 8.99988C11.2041 8.99988 10.441 9.31595 9.87843 9.87856Z" style="fill: var(--element-active-color)"/>
<path d="M3.51447 19.0709L6.3429 16.2425L7.75711 17.6567L4.92869 20.4852L3.51447 19.0709Z" style="fill: var(--element-active-color)"/>
<path d="M0.999756 10.9999H4.99976V12.9999H0.999756V10.9999Z" style="fill: var(--element-active-color)"/>
<path d="M4.92874 3.51462L7.75717 6.34304L6.34295 7.75726L3.51453 4.92883L4.92874 3.51462Z" style="fill: var(--element-active-color)"/>
<path d="M12.9998 0.999878V4.99988H10.9998V0.999878H12.9998Z" style="fill: var(--element-active-color)"/>
<path d="M20.4851 4.92878L17.6567 7.75721L16.2425 6.343L19.0709 3.51457L20.4851 4.92878Z" style="fill: var(--element-active-color)"/>
<path d="M20.1539 11C20.8 11 21.4154 11.088 22 11.253C19.5016 11.9515 17.6924 14.036 17.6924 16.5C17.6924 18.964 19.5016 21.0485 22 21.747C21.4154 21.912 20.8 22 20.1539 22C16.757 22 14 19.536 14 16.5C14 13.464 16.757 11 20.1539 11Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},be.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,be);i([n({type:Boolean})],Wt.prototype,"useCssColor",void 0);Wt=i([m("obi-palette-day-night-iec")],Wt);var ue,Kt=(ue=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M5.85 17.1C6.7 16.45 7.65 15.9375 8.7 15.5625C9.75 15.1875 10.85 15 12 15C13.15 15 14.25 15.1875 15.3 15.5625C16.35 15.9375 17.3 16.45 18.15 17.1C18.7333 16.4167 19.1875 15.6417 19.5125 14.775C19.8375 13.9083 20 12.9833 20 12C20 9.78333 19.2208 7.89583 17.6625 6.3375C16.1042 4.77917 14.2167 4 12 4C9.78333 4 7.89583 4.77917 6.3375 6.3375C4.77917 7.89583 4 9.78333 4 12C4 12.9833 4.1625 13.9083 4.4875 14.775C4.8125 15.6417 5.26667 16.4167 5.85 17.1ZM12 13C11.0167 13 10.1875 12.6625 9.5125 11.9875C8.8375 11.3125 8.5 10.4833 8.5 9.5C8.5 8.51667 8.8375 7.6875 9.5125 7.0125C10.1875 6.3375 11.0167 6 12 6C12.9833 6 13.8125 6.3375 14.4875 7.0125C15.1625 7.6875 15.5 8.51667 15.5 9.5C15.5 10.4833 15.1625 11.3125 14.4875 11.9875C13.8125 12.6625 12.9833 13 12 13ZM12 22C10.6167 22 9.31667 21.7375 8.1 21.2125C6.88333 20.6875 5.825 19.975 4.925 19.075C4.025 18.175 3.3125 17.1167 2.7875 15.9C2.2625 14.6833 2 13.3833 2 12C2 10.6167 2.2625 9.31667 2.7875 8.1C3.3125 6.88333 4.025 5.825 4.925 4.925C5.825 4.025 6.88333 3.3125 8.1 2.7875C9.31667 2.2625 10.6167 2 12 2C13.3833 2 14.6833 2.2625 15.9 2.7875C17.1167 3.3125 18.175 4.025 19.075 4.925C19.975 5.825 20.6875 6.88333 21.2125 8.1C21.7375 9.31667 22 10.6167 22 12C22 13.3833 21.7375 14.6833 21.2125 15.9C20.6875 17.1167 19.975 18.175 19.075 19.075C18.175 19.975 17.1167 20.6875 15.9 21.2125C14.6833 21.7375 13.3833 22 12 22Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.85 17.1C6.7 16.45 7.65 15.9375 8.7 15.5625C9.75 15.1875 10.85 15 12 15C13.15 15 14.25 15.1875 15.3 15.5625C16.35 15.9375 17.3 16.45 18.15 17.1C18.7333 16.4167 19.1875 15.6417 19.5125 14.775C19.8375 13.9083 20 12.9833 20 12C20 9.78333 19.2208 7.89583 17.6625 6.3375C16.1042 4.77917 14.2167 4 12 4C9.78333 4 7.89583 4.77917 6.3375 6.3375C4.77917 7.89583 4 9.78333 4 12C4 12.9833 4.1625 13.9083 4.4875 14.775C4.8125 15.6417 5.26667 16.4167 5.85 17.1ZM12 13C11.0167 13 10.1875 12.6625 9.5125 11.9875C8.8375 11.3125 8.5 10.4833 8.5 9.5C8.5 8.51667 8.8375 7.6875 9.5125 7.0125C10.1875 6.3375 11.0167 6 12 6C12.9833 6 13.8125 6.3375 14.4875 7.0125C15.1625 7.6875 15.5 8.51667 15.5 9.5C15.5 10.4833 15.1625 11.3125 14.4875 11.9875C13.8125 12.6625 12.9833 13 12 13ZM12 22C10.6167 22 9.31667 21.7375 8.1 21.2125C6.88333 20.6875 5.825 19.975 4.925 19.075C4.025 18.175 3.3125 17.1167 2.7875 15.9C2.2625 14.6833 2 13.3833 2 12C2 10.6167 2.2625 9.31667 2.7875 8.1C3.3125 6.88333 4.025 5.825 4.925 4.925C5.825 4.025 6.88333 3.3125 8.1 2.7875C9.31667 2.2625 10.6167 2 12 2C13.3833 2 14.6833 2.2625 15.9 2.7875C17.1167 3.3125 18.175 4.025 19.075 4.925C19.975 5.825 20.6875 6.88333 21.2125 8.1C21.7375 9.31667 22 10.6167 22 12C22 13.3833 21.7375 14.6833 21.2125 15.9C20.6875 17.1167 19.975 18.175 19.075 19.075C18.175 19.975 17.1167 20.6875 15.9 21.2125C14.6833 21.7375 13.3833 22 12 22Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},ue.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,ue);i([n({type:Boolean})],Kt.prototype,"useCssColor",void 0);Kt=i([m("obi-user")],Kt);function Ht(o,e,t){return Math.min(Math.max(o,e),t)}function aa(o){return o*Math.PI/180}var ia=w`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  background: transparent;
  position: relative;
  min-height: var(--ui-components-button-touch-target-size);
  min-width: var(--ui-components-button-touch-target-size);
  padding: 0;

  appearance: none;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.wrapper .visible-wrapper {
    position: relative;
    height: var(--ui-components-icon-button-visual-target-size);
    width: var(--ui-components-icon-button-visual-target-size);
    box-sizing: border-box;
    border-radius: var(--ui-components-button-border-radius-top-left)
      var(--ui-components-button-border-radius-top-right)
      var(--ui-components-button-border-radius-bottom-right)
      var(--ui-components-button-border-radius-bottom-left);
    display: flex;
    align-items: center;
    justify-content: center;
  }

.wrapper.corner-left {
    align-items: flex-end;
    padding-right: 0;
  }

.wrapper.corner-left .visible-wrapper {
      width: calc(
        var(--ui-components-icon-button-visual-target-size) +
          var(--ui-components-icon-button-padding-right)
      );
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
    }

.wrapper.corner-left.hide-divider .visible-wrapper {
      border-right: none;
    }

.wrapper.corner-right {
    align-items: flex-start;
    padding-left: 0;
  }

.wrapper.corner-right .visible-wrapper {
      width: calc(
        var(--ui-components-icon-button-visual-target-size) +
          var(--ui-components-icon-button-padding-left)
      );
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
    }

.wrapper.corner-right.hide-divider .visible-wrapper {
      border-left: none;
    }

.wrapper.corner-left.corner-right .visible-wrapper {
      width: var(--ui-components-button-touch-target-size);
    }

.wrapper.wide .visible-wrapper {
    width: var(--ui-components-button-touch-target-size);
  }

.wrapper .icon {
    width: var(--ui-components-icon-button-icon-size);
    height: var(--ui-components-icon-button-icon-size);
  }

.wrapper .progress-spinner {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

.wrapper.has-label {
    padding: var(--ui-components-icon-button-padding-vertical) 0;
  }

.wrapper .label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

.wrapper.variant-normal {
  cursor: pointer;
}

.wrapper.variant-normal:focus {
  outline: none;
}

.wrapper.variant-normal .visible-wrapper {
  border-color: var(--normal-enabled-border-color);
  background-color: var(--normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--normal-enabled-border-color);
  --base-background-color: var(--normal-enabled-background-color);
}

.wrapper.variant-normal.activated .visible-wrapper {
  border-color: var(--normal-activated-border-color);
  background-color: var(--normal-activated-background-color);
  --base-border-color: var(--normal-activated-border-color);
  --base-background-color: var(--normal-activated-background-color);
}

@media (hover:hover) {

.wrapper.variant-normal:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.variant-normal:active .visible-wrapper {
  border-color: var(--normal-pressed-border-color);
  background-color: var(--normal-pressed-background-color);
}

.wrapper.variant-normal:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.variant-normal:disabled .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.wrapper.variant-normal.disabled .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.wrapper.variant-normal:disabled {
  cursor: not-allowed;
}

.wrapper.variant-normal.disabled {
  cursor: not-allowed;
}

.wrapper.variant-normal {
    color: var(--on-normal-neutral-color);
}

.wrapper.variant-normal.active-color {
      color: var(--on-normal-active-color);
    }

.wrapper.variant-normal.activated .visible-wrapper {
      border-color: var(--normal-pressed-border-color);
      background-color: var(--normal-pressed-background-color);
    }

.wrapper.variant-flat {
  cursor: pointer;
}

.wrapper.variant-flat:focus {
  outline: none;
}

.wrapper.variant-flat .visible-wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.variant-flat.activated .visible-wrapper {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper.variant-flat:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.variant-flat:active .visible-wrapper {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper.variant-flat:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.variant-flat:disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.variant-flat.disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.variant-flat:disabled {
  cursor: not-allowed;
}

.wrapper.variant-flat.disabled {
  cursor: not-allowed;
}

.wrapper.variant-flat {
    color: var(--on-flat-neutral-color);
}

.wrapper.variant-flat.active-color {
      color: var(--on-flat-active-color);
    }

.wrapper.variant-raised {
  cursor: pointer;
}

.wrapper.variant-raised:focus {
  outline: none;
}

.wrapper.variant-raised .visible-wrapper {
  border-color: var(--raised-enabled-border-color);
  background-color: var(--raised-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--raised-enabled-border-color);
  --base-background-color: var(--raised-enabled-background-color);
}

.wrapper.variant-raised.activated .visible-wrapper {
  border-color: var(--raised-activated-border-color);
  background-color: var(--raised-activated-background-color);
  --base-border-color: var(--raised-activated-border-color);
  --base-background-color: var(--raised-activated-background-color);
}

@media (hover:hover) {

.wrapper.variant-raised:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--raised-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--raised-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.variant-raised:active .visible-wrapper {
  border-color: var(--raised-pressed-border-color);
  background-color: var(--raised-pressed-background-color);
}

.wrapper.variant-raised:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.variant-raised:disabled .visible-wrapper {
  border-color: var(--raised-disabled-border-color);
  background-color: var(--raised-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-raised-disabled-color) !important;
}

.wrapper.variant-raised.disabled .visible-wrapper {
  border-color: var(--raised-disabled-border-color);
  background-color: var(--raised-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-raised-disabled-color) !important;
}

.wrapper.variant-raised:disabled {
  cursor: not-allowed;
}

.wrapper.variant-raised.disabled {
  cursor: not-allowed;
}

.wrapper.variant-raised {
    color: var(--on-raised-active-color);
}

.wrapper.variant-raised.active-color {
      color: var(--on-raised-active-color);
    }

.wrapper.variant-integration {
  cursor: pointer;
}

.wrapper.variant-integration:focus {
  outline: none;
}

.wrapper.variant-integration .visible-wrapper {
  border-color: var(--integration-flat-enabled-border-color);
  background-color: var(--integration-flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--integration-flat-enabled-border-color);
  --base-background-color: var(--integration-flat-enabled-background-color);
}

.wrapper.variant-integration.activated .visible-wrapper {
  border-color: var(--integration-flat-activated-border-color);
  background-color: var(--integration-flat-activated-background-color);
  --base-border-color: var(--integration-flat-activated-border-color);
  --base-background-color: var(--integration-flat-activated-background-color);
}

@media (hover:hover) {

.wrapper.variant-integration:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--integration-flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--integration-flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.variant-integration:active .visible-wrapper {
  border-color: var(--integration-flat-pressed-border-color);
  background-color: var(--integration-flat-pressed-background-color);
}

.wrapper.variant-integration:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.variant-integration:disabled .visible-wrapper {
  border-color: var(--integration-flat-disabled-border-color);
  background-color: var(--integration-flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-flat-disabled-color) !important;
}

.wrapper.variant-integration.disabled .visible-wrapper {
  border-color: var(--integration-flat-disabled-border-color);
  background-color: var(--integration-flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-flat-disabled-color) !important;
}

.wrapper.variant-integration:disabled {
  cursor: not-allowed;
}

.wrapper.variant-integration.disabled {
  cursor: not-allowed;
}

.wrapper.variant-integration {
    color: var(--integration-on-normal-neutral-color);
}

.wrapper.variant-integration .visible-wrapper {
      border: 0;
    }
`;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ao={ATTRIBUTE:1,CHILD:2},Mo=o=>(...e)=>({_$litDirective$:o,values:e});let So=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,r){this._$Ct=e,this._$AM=t,this._$Ci=r}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const A=Mo(class extends So{constructor(o){if(super(o),o.type!==Ao.ATTRIBUTE||o.name!=="class"||o.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(o){return" "+Object.keys(o).filter(e=>o[e]).join(" ")+" "}update(o,[e]){if(this.st===void 0){this.st=new Set,o.strings!==void 0&&(this.nt=new Set(o.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(const r in e)e[r]&&!this.nt?.has(r)&&this.st.add(r);return this.render(e)}const t=o.element.classList;for(const r of this.st)r in e||(t.remove(r),this.st.delete(r));for(const r in e){const a=!!e[r];a===this.st.has(r)||this.nt?.has(r)||(a?(t.add(r),this.st.add(r)):(t.remove(r),this.st.delete(r)))}return G}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const T=o=>o??b;var ve,O=(ve=class extends g{constructor(...e){super(...e),this.variant="normal",this.activated=!1,this.cornerLeft=!1,this.cornerRight=!1,this.activeColor=!1,this.wide=!1,this.disabled=!1,this.progress=void 0,this.hasLabel=!1,this.showDivider=!0,this.focusable=!0,this.ariaLabel=null}get progressSpinner(){if(this.progress===void 0)return b;if(this.progress===100)return c`<div class="progress-spinner">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="20"
            cy="20"
            r="18"
            stroke="#325B9A"
            stroke-width="4"
            fill="none"
          />
        </svg>
      </div>`;const e=aa(this.progress*.95*3.6),t=20+18*Math.sin(e),r=20-18*Math.cos(e);return c`<div class="progress-spinner">
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="20"
          cy="20"
          r="18"
          stroke="var(--container-backdrop-color)"
          stroke-width="4"
          fill="none"
        />
        <path
          d="M18 2 A18 18 0 ${e>Math.PI?1:0} 1 ${t} ${r}"
          stroke="var(--instrument-enhanced-secondary-color)"
          stroke-width="4"
          stroke-linecap="round"
        />
      </svg>
    </div>`}render(){return c`
      <button
        class=${A({wrapper:!0,["variant-"+this.variant]:!0,activated:this.activated,"corner-left":this.cornerLeft,"corner-right":this.cornerRight,"active-color":this.activeColor,"has-label":this.hasLabel,wide:this.wide,progress:this.progress!==void 0,"hide-divider":!this.showDivider})}
        ?disabled=${this.disabled}
        aria-label=${T(this.ariaLabel??void 0)}
        tabindex=${T(this.focusable?void 0:-1)}
        part="wrapper"
      >
        ${this.progress!==void 0?this.progressSpinner:b}
        <div class="visible-wrapper" part="visible-wrapper">
          <div class="icon" part="icon">
            <slot></slot>
          </div>
        </div>
        ${this.hasLabel?c`<div class="label" part="label">
                <slot name="label"></slot>
              </div>`:b}
      </button>
    `}},ve.styles=M(ia),ve);i([n({type:String})],O.prototype,"variant",void 0);i([n({type:Boolean})],O.prototype,"activated",void 0);i([n({type:Boolean})],O.prototype,"cornerLeft",void 0);i([n({type:Boolean})],O.prototype,"cornerRight",void 0);i([n({type:Boolean})],O.prototype,"activeColor",void 0);i([n({type:Boolean})],O.prototype,"wide",void 0);i([n({type:Boolean})],O.prototype,"disabled",void 0);i([n({type:Number})],O.prototype,"progress",void 0);i([n({type:Boolean})],O.prototype,"hasLabel",void 0);i([n({type:Boolean,attribute:!1})],O.prototype,"showDivider",void 0);i([n({type:Boolean,attribute:!1})],O.prototype,"focusable",void 0);i([n({type:String,attribute:"aria-label"})],O.prototype,"ariaLabel",void 0);O=i([m("obc-icon-button")],O);var ge,Yt=(ge=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M8.59009 7.41L10.0001 6L16.0001 12L10.0001 18L8.59009 16.59L13.1701 12L8.59009 7.41Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.59009 7.41L10.0001 6L16.0001 12L10.0001 18L8.59009 16.59L13.1701 12L8.59009 7.41Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},ge.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,ge);i([n({type:Boolean})],Yt.prototype,"useCssColor",void 0);Yt=i([m("obi-chevron-right-google")],Yt);var na=w`* {
  -webkit-tap-highlight-color: transparent;
}

ol {
  padding: 0 var(--app-components-breadcrumbs-padding-horizontal);
  margin: 0;
  list-style-type: none;
  display: flex;
  user-select: none;
}

li {
  display: flex;
  align-items: center;
  color: var(--on-flat-neutral-color);
}

li .label-wrapper {
    color: var(--on-flat-neutral-color);
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    display: flex;
    align-items: center;
    justify-content: center;
    height: var(--app-components-breadcrumb-item-touch-target-size);
    margin: 0;
    padding: 0;
    border: none;
    background: none;
  }

:is(li .label-wrapper):not(.active) {
  cursor: pointer;
}

:is(li .label-wrapper):not(.active):focus {
  outline: none;
}

:is(li .label-wrapper):not(.active) .visible-wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.activated:is(li .label-wrapper):not(.active) .visible-wrapper {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

:is(li .label-wrapper):not(.active):hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(li .label-wrapper):not(.active):active .visible-wrapper {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

:is(li .label-wrapper):not(.active):focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(li .label-wrapper):not(.active):disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.disabled:is(li .label-wrapper):not(.active) .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

:is(li .label-wrapper):not(.active):disabled {
  cursor: not-allowed;
}

.disabled:is(li .label-wrapper):not(.active) {
  cursor: not-allowed;
}

li .visible-wrapper {
    display: flex;
    height: var(--app-components-breadcrumb-item-visual-target-size);
    padding: 0 var(--app-components-breadcrumb-item-padding-horizontal);
    align-items: center;
    gap: var(--app-components-breadcrumb-item-label-spacing);
    border-radius: var(--app-components-breadcrumb-item-border-radius);
  }

li .active {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-active-font-weight);
    font-size: var(--global-typography-ui-body-active-font-size);
    line-height: var(--global-typography-ui-body-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--on-flat-active-color);
  }

.divider {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--app-components-breadcrumb-item-chevron-container-size);
}

.divider .icon {
    display: block;
    width: var(--app-components-breadcrumb-item-icon-size);
    height: var(--app-components-breadcrumb-item-icon-size);
    flex-shrink: 0;
  }
`,fe,Mt=(fe=class extends g{constructor(...e){super(...e),this.items=[],this.iconOnly=!1}render(){return c`
      <nav aria-label="Breadcrumb" class="breadcrumb">
        <ol>
          ${this.items.map((e,t)=>{const r=t===this.items.length-1;return c`
              <li>
                ${t>0?c`<span class="divider">
                        <obi-chevron-right-google class="icon">
                        </obi-chevron-right-google>
                      </span>`:b}
                ${r?c` <div class="label-wrapper active">
                        <div class="visible-wrapper">
                          ${e.icon?e.icon():b}
                          ${this.iconOnly&&!r?b:c`<span class="label">${e.label}</span>`}
                        </div>
                      </div>`:c` <button
                        role="link"
                        @click=${()=>this.handleClick(e)}
                        class="label-wrapper"
                      >
                        <div class="visible-wrapper">
                          ${e.icon?e.icon():b}
                          ${this.iconOnly&&!r?b:c`<span class="label">${e.label}</span>`}
                        </div>
                      </button>`}
              </li>
            `})}
        </ol>
      </nav>
    `}handleClick(e){this.dispatchEvent(new CustomEvent("breadcrumb-click",{detail:e}))}},fe.styles=M(na),fe);i([n({attribute:!1})],Mt.prototype,"items",void 0);i([n({attribute:!1})],Mt.prototype,"iconOnly",void 0);Mt=i([m("obc-breadcrumb")],Mt);var la=w`* {
  -webkit-tap-highlight-color: transparent;
}
:host {
  width: 1px;
  height: 24px;
  flex-shrink: 0;
  border-radius: 1px;
  background: var(--border-divider-color, rgba(0, 0, 0, 0.08));
}
`,me,qo=(me=class extends g{render(){return c``}},me.styles=M(la),me);qo=i([m("obc-divider")],qo);var sa=w`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  padding: 0;
}

* {
  box-sizing: border-box;
}

.clock {
  display: flex;
  align-items: center;
  color: var(--element-active-color);
  text-align: center;
  gap: var(--app-components-clock-digit-spacing-regular);
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-button-font-weight);
  font-size: var(--global-typography-ui-button-font-size);
  line-height: var(--global-typography-ui-button-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.integration-bar-mode .clock {
  color: var(--integration-on-normal-active-color);
}

.blink {
  display: none;
}

@keyframes ticks {
  from {
    opacity: 1;
  }

  50% {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

.ticks {
  width: var(--app-components-clock-colon-size-regular);
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--app-components-clock-colon-spacing);
}

.ticks.animate {
    animation: ticks 1s linear infinite;
  }

.blink .ticks {
    width: 16px;
    padding: 0;
  }

.ticks .tick {
    width: 100%;
    height: 100%;
    width: calc(var(--app-components-clock-colon-size-regular) + 1px);
    height: calc(var(--app-components-clock-colon-size-regular) + 1px);
    border-radius: 100%;
    background-color: var(--element-active-color);
  }

.integration-bar-mode .ticks .tick {
  background-color: var(--integration-on-normal-active-color);
}

.blink-wrapper {
  display: none;
  height: var(--app-components-clock-touch-target);
  width: 24px;
  align-items: center;
  justify-content: center;
}

.timezone {
  color: var(--element-neutral-color);
  text-align: center;

  font-family: var(--global-typography-font-family);

  font-weight: var(--global-typography-ui-body-font-weight);

  font-size: var(--global-typography-ui-body-font-size);

  line-height: var(--global-typography-ui-body-line-height);

  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.integration-bar-mode .timezone {
  color: var(--integration-on-normal-active-color);
}

.date {
  text-align: center;
  color: var(--element-active-color);
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.integration-bar-mode .date {
  color: var(--integration-on-normal-active-color);
}

.wrapper {
  user-select: none;
  display: flex;
  align-items: center;
  padding: 0 var(--app-components-clock-margin-horizontal);
  appearance: none;
  border: none;
  background: none;
  height: var(--app-components-clock-touch-target);
}

.wrapper:not(.no-click) {
  cursor: pointer;
}

.wrapper:not(.no-click):focus {
  outline: none;
}

.wrapper:not(.no-click) .visible-wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.activated:not(.no-click) .visible-wrapper {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper:not(.no-click):hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:not(.no-click):active .visible-wrapper {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper:not(.no-click):focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:not(.no-click):disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.disabled:not(.no-click) .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper:not(.no-click):disabled {
  cursor: not-allowed;
}

.wrapper.disabled:not(.no-click) {
  cursor: not-allowed;
}

.wrapper.selected {
  cursor: pointer;
}

.wrapper.selected:focus {
  outline: none;
}

.wrapper.selected .visible-wrapper {
  border-color: var(--amplified-enabled-border-color);
  background-color: var(--amplified-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--amplified-enabled-border-color);
  --base-background-color: var(--amplified-enabled-background-color);
}

.wrapper.selected.activated .visible-wrapper {
  border-color: var(--amplified-activated-border-color);
  background-color: var(--amplified-activated-background-color);
  --base-border-color: var(--amplified-activated-border-color);
  --base-background-color: var(--amplified-activated-background-color);
}

@media (hover:hover) {

.wrapper.selected:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--amplified-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--amplified-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.selected:active .visible-wrapper {
  border-color: var(--amplified-pressed-border-color);
  background-color: var(--amplified-pressed-background-color);
}

.wrapper.selected:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.selected:disabled .visible-wrapper {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.wrapper.selected.disabled .visible-wrapper {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.wrapper.selected:disabled {
  cursor: not-allowed;
}

.wrapper.selected.disabled {
  cursor: not-allowed;
}

.wrapper.double {
    height: var(--app-components-clock-touch-target-size-double);
  }

.visible-wrapper {
  display: flex;
  align-items: center;
  border-radius: var(--app-components-clock-border-radius);
  padding: 0 var(--app-components-clock-padding-horizontal);
  height: var(--app-components-clock-visual-target);
  gap: var(--app-components-clock-label-spacing);
  border: 1px solid transparent;
}

.double .visible-wrapper {
    flex-direction: column;
    height: 48px;
    gap: 0;
  }

.divider {
  width: 1px;
  height: 16px;
  background-color: var(--border-divider-color);
}

.integration-bar-mode .divider {
  background-color: var(--integration-border-outline);
}

.double .divider {
  display: none;
}

.row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--app-components-clock-label-spacing);
}
`;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const yr=Symbol.for(""),ca=o=>{if(o?.r===yr)return o?._$litStatic$},at=(o,...e)=>({_$litStatic$:e.reduce((t,r,a)=>t+(l=>{if(l._$litStatic$!==void 0)return l._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${l}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(r)+o[a+1],o[0]),r:yr}),Go=new Map,da=o=>(e,...t)=>{const r=t.length;let a,l;const s=[],d=[];let p,f=0,x=!1;for(;f<r;){for(p=e[f];f<r&&(l=t[f],(a=ca(l))!==void 0);)p+=a+e[++f],x=!0;f!==r&&d.push(l),s.push(p),f++}if(f===r&&s.push(e[r]),x){const u=s.join("$$lit$$");(e=Go.get(u))===void 0&&(s.raw=s,Go.set(u,e=s)),t=d}return o(e,...t)},H=da(c);var we,I=(we=class extends g{constructor(...e){super(...e),this.showSeconds=!1,this.showDate=!1,this.showTimezone=!1,this.timeZoneOffsetHours=0,this.isClickable=!0,this.showYear=!1,this.showWeekday=!1,this.locale="en-GB",this.hour12=!1,this.selected=!1,this.double=!1,this.activated=!1,this.integrationBarMode=!1,this.blinkOnlyBreakpointPx=0}get timezoneString(){return this.timeZoneOffsetHours===0?"UTC":this.timeZoneOffsetHours>0?`UTC+${this.timeZoneOffsetHours}`:`UTC-${-this.timeZoneOffsetHours}`}_dateString(e){const t={month:"short",day:"numeric",weekday:this.showWeekday?"short":void 0,year:this.showYear?"numeric":void 0,timeZone:"UTC"};return e.toLocaleDateString(this.locale,t).replace(/,/g,"").replace(/\./g,"")}_ampm(e){return this.hour12?e<12?" AM":" PM":""}render(){const e=new Date(this.date);e.setUTCHours(e.getUTCHours()+this.timeZoneOffsetHours);const t=e.getUTCHours(),r=e.getUTCMinutes(),a=this.hour12?t%12:t,l=a<10?`0${a}`:`${a}`,s=r<10?`0${r}`:`${r}`,d=e.getUTCSeconds(),p=d<10?`0${d}`:`${d}`,f=this._ampm(t),x=this._dateString(e),u=this.isClickable?at`button`:at`div`,C=H`<div class="ticks ${this.showSeconds?"":"animate"}">
      <span class="tick"></span><span class="tick"></span>
    </div>`,h=`@media (max-width: ${this.blinkOnlyBreakpointPx}px )`,y=H`<div class="clock">
        ${l}${C}${s}${this.showSeconds?H`${C}${p}`:""}${f}
      </div>

      ${this.showTimezone?H`<div class="timezone">${this.timezoneString}</div>`:null}`;return H`
      <style>
        ${h} {
          .wrapper {
            display: none !important;
          }
          .blink-wrapper {
            display: flex !important;
          }
        }
      </style>
      <${u} 
        class=${A({wrapper:!0,"no-click":!this.isClickable,selected:this.selected,double:this.double,"integration-bar-mode":this.integrationBarMode,activated:this.activated})}>
        <div class="visible-wrapper">
          ${this.double?H`<div class="row">${y}</div>`:y}
        ${this.showDate?H` <div class="divider"></div>
                <div class="date">${x}</div>`:b}
        ${this.double?H`</div>`:b}
        </div>
      </${u}>
      <div class=${A({"blink-wrapper":!0,clock:!0,blink:!0,"integration-bar-mode":this.integrationBarMode})}>
        <div class="ticks animate"><div class="tick"></div><div class="tick"></div></div>
      </div>
    `}},we.styles=M(sa),we);i([n({type:String})],I.prototype,"date",void 0);i([n({type:Boolean})],I.prototype,"showSeconds",void 0);i([n({type:Boolean})],I.prototype,"showDate",void 0);i([n({type:Boolean})],I.prototype,"showTimezone",void 0);i([n({type:Number})],I.prototype,"timeZoneOffsetHours",void 0);i([n({type:Boolean,attribute:!1})],I.prototype,"isClickable",void 0);i([n({type:Boolean})],I.prototype,"showYear",void 0);i([n({type:Boolean})],I.prototype,"showWeekday",void 0);i([n({type:String})],I.prototype,"locale",void 0);i([n({type:Boolean})],I.prototype,"hour12",void 0);i([n({type:Boolean})],I.prototype,"selected",void 0);i([n({type:Boolean})],I.prototype,"double",void 0);i([n({type:Boolean})],I.prototype,"activated",void 0);i([n({type:Boolean})],I.prototype,"integrationBarMode",void 0);i([n({type:Number})],I.prototype,"blinkOnlyBreakpointPx",void 0);I=i([m("obc-clock")],I);var pa=w`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  height: var(--app-components-topbar-touch-target-size);
  padding: 0px var(--app-components-topbar-margin-global);
  user-select: none;

  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.wrapper:not(.inactive) {
    background: var(--container-global-color, #fcfcfc);
    box-shadow: var(--shadow-flat);
  }

.wrapper.tall {
    height: var(--app-components-topbar-touch-target-tall);
  }

.wrapper.inactive {
    padding-left: calc(
      var(--app-components-topbar-margin-global) +
        var(--app-components-topbar-padding-left-small)
    ); /* no menu button: inset the title instead */
  }

/* ---- One flex line ----
   Flattened because a squeeze must reach the texts, not a group: a shrinkable
   left group collapses under an unshrinkable alert and covers the menu button. */

.group {
  display: contents;
}

.settings .group.left > * {
    margin-right: 0;
    margin-left: 0;
  }

.group.left .title {
    padding-right: var(--app-components-topbar-label-spacing);
  }

.group.left .menu-button {
    margin-right: 0;
    margin-left: 0;
  }

.wide:is(.group.left .menu-button) {
      margin-left: 8px;
      margin-right: 8px;
    }

.group .app-icon {
    padding-right: var(--app-components-topbar-label-spacing);
    width: var(--app-components-topbar-icon-size);
    height: var(--app-components-topbar-icon-size);
    box-sizing: content-box;
    color: var(--element-neutral-color);
  }

/* Controls never shrink: a squeeze reaches the texts, then overflows the end */
.menu-button,
.app-icon,
.left-more-button,
.dimming-button,
.user-button,
.apps-button,
::slotted([slot="command-button"]),
::slotted([slot="clock"]) {
  flex-shrink: 0;
}

.alert-container {
  display: flex;
  flex: 1 1 0; /* zero basis: fills what the texts leave, holds its min-content in a squeeze */
  gap: var(--app-components-topbar-label-spacing);
  align-items: center;
  justify-content: right;
}

/* ---- Text gives way first ---- */

.title,
.page-name {
  overflow: hidden;
  color: var(--element-active-color, #1a1a1a);
}

.title {
  flex-shrink: 3; /* the app title gives way before the page name */
  min-width: 2em; /* room for "A…": narrower boxes paint a clipped glyph instead */
  white-space: nowrap;
  text-overflow: ellipsis;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.page-name {
  min-width: 0; /* shrink below the longest word instead of pushing buttons out */
  display: -webkit-box; /* two lines, then an ellipsis */
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-active-font-weight);
  font-size: var(--global-typography-ui-body-active-font-size);
  line-height: var(--global-typography-ui-body-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.left-more-button {
  display: none;
}

.divider {
  width: 1px;
  height: var(--ui-components-divider-height-small);
  background: var(--border-divider-color);
}
`;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Wo="lit-localize-status";/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ha=o=>typeof o!="string"&&"strTag"in o,ba=(o,e,t)=>{let r=o[0];for(let a=1;a<o.length;a++)r+=e[a-1],r+=o[a];return r};/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ua=(o=>ha(o)?ba(o.strings,o.values):o);let L=ua;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class va{constructor(e){this.__litLocalizeEventHandler=t=>{t.detail.status==="ready"&&this.host.requestUpdate()},this.host=e}hostConnected(){window.addEventListener(Wo,this.__litLocalizeEventHandler)}hostDisconnected(){window.removeEventListener(Wo,this.__litLocalizeEventHandler)}}const ga=o=>o.addController(new va(o)),fa=ga;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ma=()=>(o,e)=>(o.addInitializer(fa),o);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class wa{constructor(){this.settled=!1,this.promise=new Promise((e,t)=>{this._resolve=e,this._reject=t})}resolve(e){this.settled=!0,this._resolve(e)}reject(e){this.settled=!0,this._reject(e)}}/**
 * @license
 * Copyright 2014 Travis Webb
 * SPDX-License-Identifier: MIT
 */for(let o=0;o<256;o++)(o>>4&15).toString(16)+(o&15).toString(16);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let ya=new wa;ya.resolve();var ye,B=(ye=class extends g{constructor(...e){super(...e),this.appTitle="App",this.pageName="Page",this.menuButtonIcon="menu",this.menuButtonActivated=!1,this.dimmingButtonActivated=!1,this.appsButtonActivated=!1,this.leftMoreButtonActivated=!1,this.userButtonActivated=!1,this.userButtonDisabled=!1,this.tall=!1,this.wideMenuButton=!1,this.showAppsButton=!1,this.showDimmingButton=!1,this.showUserButton=!1,this.showClock=!1,this.showDate=!1,this.showAppIcon=!1,this.inactive=!1,this.appButtonBreakpointPx=500,this.dimmingButtonBreakpointPx=500,this.appTitleBreakpointPx=500,this.userButtonBreakpointPx=500,this.appIconBreakpointPx=500,this.settings=!1,this.breadcrumbItems=[],this.leftButtonEvent=null,this.leftButtonTimeout=null,this.isLeftButtonDown=!1,this.isEmergencyBrightness=!1}dimmingButtonClicked(){this.dispatchEvent(new CustomEvent("dimming-button-clicked"))}appsButtonClicked(){this.dispatchEvent(new CustomEvent("apps-button-clicked"))}leftMoreButtonClicked(){this.dispatchEvent(new CustomEvent("left-more-button-clicked"))}userButtonClicked(){this.dispatchEvent(new CustomEvent("user-button-clicked"))}leftButtonDown(e){this.leftButtonEvent=e,this.isLeftButtonDown=!0,this.leftButtonTimeout=setTimeout(()=>{this.leftButtonEvent=null,this.dispatchEvent(new CustomEvent("emergency-brightness-start")),this.isEmergencyBrightness=!0},500)}leftButtonUp(){this.leftButtonTimeout&&(clearTimeout(this.leftButtonTimeout),this.leftButtonTimeout=null),this.isEmergencyBrightness&&(this.dispatchEvent(new CustomEvent("emergency-brightness-stop")),this.isEmergencyBrightness=!1),this.isLeftButtonDown=!1}leftButtonActivate(e,t){if(e.detail===0){this.dispatchEvent(new CustomEvent(t));return}this.leftButtonEvent&&(this.dispatchEvent(this.leftButtonEvent),this.leftButtonEvent=null)}leftButtonLeave(){this.isLeftButtonDown&&(this.leftButtonTimeout&&(clearInterval(this.leftButtonTimeout),this.leftButtonTimeout=null),this.isEmergencyBrightness&&(this.dispatchEvent(new CustomEvent("emergency-brightness-stop")),this.isEmergencyBrightness=!1),this.isLeftButtonDown=!1)}render(){const e=[];this.settings?(e.push(c`<div class="menu-button">
          <obc-icon-button
            variant="flat"
            aria-label=${L("Close")}
            @pointerdown=${()=>this.leftButtonDown(new CustomEvent("close"))}
            @pointerup=${()=>this.leftButtonUp()}
            @pointerleave=${()=>this.leftButtonLeave()}
            @click=${r=>this.leftButtonActivate(r,"close")}
          >
            <obi-close-google></obi-close-google>
          </obc-icon-button>
        </div>`),e.push(c`<obc-icon-button
          variant="flat"
          aria-label=${L("Back")}
          @click=${()=>this.dispatchEvent(new CustomEvent("back"))}
        >
          <obi-arrow-left-google></obi-arrow-left-google>
        </obc-icon-button>`),e.push(c`<div class="title">${this.appTitle}</div>`),e.push(c`<obc-breadcrumb
          .items=${this.breadcrumbItems}
          @breadcrumb-click=${r=>this.dispatchEvent(new CustomEvent("breadcrumb-click",{detail:r.detail}))}
        ></obc-breadcrumb>`)):(this.inactive||e.push(c`<div class="menu-button ${this.wideMenuButton?"wide":null}">
            <obc-icon-button
              variant="flat"
              aria-label=${this.menuButtonIcon==="menu"?L("Menu"):L("Home")}
              @pointerdown=${()=>this.leftButtonDown(new CustomEvent("menu-button-clicked"))}
              @pointerup=${()=>this.leftButtonUp()}
              @pointerleave=${()=>this.leftButtonLeave()}
              @click=${r=>this.leftButtonActivate(r,"menu-button-clicked")}
              ?activated=${this.menuButtonActivated}
            >
              ${this.menuButtonIcon==="menu"?c`<obi-menu-iec></obi-menu-iec>`:c`<obi-home></obi-home>`}
            </obc-icon-button>
          </div>`),this.showAppIcon&&e.push(c`<div class="app-icon"><slot name="app-icon"></slot></div>`),e.push(c`<div class="title">${this.appTitle}</div>`),e.push(c`<div class="page-name">${this.pageName}</div>`),e.push(c`<slot name="command-button"></slot>`));const t=Math.max(this.appButtonBreakpointPx,this.dimmingButtonBreakpointPx);return c`
      <style>
        @media (max-width: ${t}px) {
          .left-more-button {
            display: revert !important;
          }

          .group.left > * {
            margin-right: 4px;
            margin-left: 4px;
          }
        }

        @media (max-width: ${this.appButtonBreakpointPx}px) {
          .apps-button {
            display: none;
          }
        }

        @media (max-width: ${this.dimmingButtonBreakpointPx}px) {
          .dimming-button {
            display: none;
          }
        }

        @media (max-width: ${this.appTitleBreakpointPx}px) {
          .title {
            display: none !important; /* the stylesheet's display wins over this inline rule otherwise */
          }
        }

        @media (max-width: ${this.userButtonBreakpointPx}px) {
          .user-button {
            display: none;
          }
        }

        @media (max-width: ${this.appIconBreakpointPx}px) {
          .app-icon {
            display: none;
          }
        }
      </style>
      <nav
        class=${A({wrapper:!0,inactive:this.inactive,settings:this.settings,tall:this.tall})}
      >
        <div class="left group">${e}</div>
        <div class="right group">
          <div class="alert-container">
            <slot name="alerts"></slot>
          </div>
          ${this.showDimmingButton&&!this.inactive?c`<obc-icon-button
                  class="dimming-button"
                  part="dimming-button"
                  variant="flat"
                  aria-label=${L("Dimming")}
                  @click=${this.dimmingButtonClicked}
                  ?activated=${this.dimmingButtonActivated}
                >
                  <obi-palette-day-night-iec></obi-palette-day-night-iec>
                </obc-icon-button>`:null}
          ${this.showUserButton&&!this.inactive?c`<obc-icon-button
                  class="user-button"
                  variant="flat"
                  part="user-button"
                  aria-label=${L("User")}
                  @click=${this.userButtonClicked}
                  ?activated=${this.userButtonActivated}
                  ?disabled=${this.userButtonDisabled}
                >
                  <obi-user></obi-user>
                </obc-icon-button>`:null}
          ${this.showAppsButton&&!this.inactive?c`<obc-icon-button
                  class="apps-button"
                  variant="flat"
                  part="apps-button"
                  aria-label=${L("Apps")}
                  @click=${this.appsButtonClicked}
                  ?activated=${this.appsButtonActivated}
                >
                  <obi-applications></obi-applications>
                </obc-icon-button>`:null}
          ${this.showClock?c`<slot name="clock"></slot>`:null}
          ${this.inactive?null:c`<obc-icon-button
                  class="left-more-button"
                  part="left-more-button"
                  variant="flat"
                  aria-label=${L("More")}
                  @click=${this.leftMoreButtonClicked}
                  ?activated=${this.leftMoreButtonActivated}
                >
                  <obi-more-vertical-google></obi-more-vertical-google>
                </obc-icon-button>`}
        </div>
      </nav>
    `}},ye.styles=M(pa),ye);i([n({type:String})],B.prototype,"appTitle",void 0);i([n({type:String})],B.prototype,"pageName",void 0);i([n({type:String})],B.prototype,"menuButtonIcon",void 0);i([n({type:Boolean})],B.prototype,"menuButtonActivated",void 0);i([n({type:Boolean})],B.prototype,"dimmingButtonActivated",void 0);i([n({type:Boolean})],B.prototype,"appsButtonActivated",void 0);i([n({type:Boolean})],B.prototype,"leftMoreButtonActivated",void 0);i([n({type:Boolean})],B.prototype,"userButtonActivated",void 0);i([n({type:Boolean})],B.prototype,"userButtonDisabled",void 0);i([n({type:Boolean})],B.prototype,"tall",void 0);i([n({type:Boolean})],B.prototype,"wideMenuButton",void 0);i([n({type:Boolean})],B.prototype,"showAppsButton",void 0);i([n({type:Boolean})],B.prototype,"showDimmingButton",void 0);i([n({type:Boolean})],B.prototype,"showUserButton",void 0);i([n({type:Boolean})],B.prototype,"showClock",void 0);i([n({type:Boolean})],B.prototype,"showDate",void 0);i([n({type:Boolean})],B.prototype,"showAppIcon",void 0);i([n({type:Boolean})],B.prototype,"inactive",void 0);i([n({type:Number})],B.prototype,"appButtonBreakpointPx",void 0);i([n({type:Number})],B.prototype,"dimmingButtonBreakpointPx",void 0);i([n({type:Number})],B.prototype,"appTitleBreakpointPx",void 0);i([n({type:Number})],B.prototype,"userButtonBreakpointPx",void 0);i([n({type:Number})],B.prototype,"appIconBreakpointPx",void 0);i([n({type:Boolean})],B.prototype,"settings",void 0);i([n({type:Array})],B.prototype,"breadcrumbItems",void 0);B=i([m("obc-top-bar")],B);var Z=(function(o){return o.night="night",o.dusk="dusk",o.day="day",o.bright="bright",o})({});Object.values(Z);var Ce,Xt=(Ce=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M18.41 16.59L17 18L11 12L17 6L18.41 7.41L13.83 12L18.41 16.59Z" fill="currentColor"/>
<path d="M12.41 16.59L11 18L5 12L11 6L12.41 7.41L7.83 12L12.41 16.59Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M18.41 16.59L17 18L11 12L17 6L18.41 7.41L13.83 12L18.41 16.59Z" style="fill: var(--element-active-color)"/>
<path d="M12.41 16.59L11 18L5 12L11 6L12.41 7.41L7.83 12L12.41 16.59Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Ce.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Ce);i([n({type:Boolean})],Xt.prototype,"useCssColor",void 0);Xt=i([m("obi-chevron-double-left-google")],Xt);var ke,Qt=(ke=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M5 7.41L6.41 6L12.41 12L6.41 18L5 16.59L9.58 12L5 7.41Z" fill="currentColor"/>
<path d="M11 7.41L12.41 6L18.41 12L12.41 18L11 16.59L15.58 12L11 7.41Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5 7.41L6.41 6L12.41 12L6.41 18L5 16.59L9.58 12L5 7.41Z" style="fill: var(--element-active-color)"/>
<path d="M11 7.41L12.41 6L18.41 12L12.41 18L11 16.59L15.58 12L11 7.41Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},ke.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,ke);i([n({type:Boolean})],Qt.prototype,"useCssColor",void 0);Qt=i([m("obi-chevron-double-right-google")],Qt);var xe,Jt=(xe=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M13.9999 18L15.4099 16.59L10.8299 12L15.4099 7.41L13.9999 6L7.99991 12L13.9999 18Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M13.9999 18L15.4099 16.59L10.8299 12L15.4099 7.41L13.9999 6L7.99991 12L13.9999 18Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},xe.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,xe);i([n({type:Boolean})],Jt.prototype,"useCssColor",void 0);Jt=i([m("obi-chevron-left-google")],Jt);var $e,eo=($e=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M12 20.5C16.6944 20.5 20.5 16.6944 20.5 12C20.5 7.30558 16.6944 3.5 12 3.5C7.30558 3.5 3.5 7.30558 3.5 12C3.5 16.6944 7.30558 20.5 12 20.5ZM12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="currentColor"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M12 13.5C12.8284 13.5 13.5 12.8284 13.5 12C13.5 11.1716 12.8284 10.5 12 10.5C11.1716 10.5 10.5 11.1716 10.5 12C10.5 12.8284 11.1716 13.5 12 13.5ZM12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" fill="currentColor"/>
<path d="M11.25 5H12.75V7.5H11.25V5Z" fill="currentColor"/>
<path d="M19 11.25V12.75H16.5V11.25H19Z" fill="currentColor"/>
<path d="M7.58008 17.48L6.51942 16.4193L8.28719 14.6516L9.34785 15.7122L7.58008 17.48Z" fill="currentColor"/>
<path d="M6.51953 7.58008L7.58019 6.51942L9.34796 8.28719L8.2873 9.34785L6.51953 7.58008Z" fill="currentColor"/>
<path d="M11.25 16.5H12.75V19H11.25V16.5Z" fill="currentColor"/>
<path d="M7.5 11.25V12.75H5V11.25H7.5Z" fill="currentColor"/>
<path d="M15.7129 9.34839L14.6522 8.28773L16.42 6.51996L17.4807 7.58062L15.7129 9.34839Z" fill="currentColor"/>
<path d="M14.6523 15.7122L15.713 14.6515L17.4808 16.4193L16.4201 17.4799L14.6523 15.7122Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M12 20.5C16.6944 20.5 20.5 16.6944 20.5 12C20.5 7.30558 16.6944 3.5 12 3.5C7.30558 3.5 3.5 7.30558 3.5 12C3.5 16.6944 7.30558 20.5 12 20.5ZM12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" style="fill: var(--element-active-color)"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M12 13.5C12.8284 13.5 13.5 12.8284 13.5 12C13.5 11.1716 12.8284 10.5 12 10.5C11.1716 10.5 10.5 11.1716 10.5 12C10.5 12.8284 11.1716 13.5 12 13.5ZM12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" style="fill: var(--element-active-color)"/>
<path d="M11.25 5H12.75V7.5H11.25V5Z" style="fill: var(--element-active-color)"/>
<path d="M19 11.25V12.75H16.5V11.25H19Z" style="fill: var(--element-active-color)"/>
<path d="M7.58008 17.48L6.51942 16.4193L8.28719 14.6516L9.34785 15.7122L7.58008 17.48Z" style="fill: var(--element-active-color)"/>
<path d="M6.51953 7.58008L7.58019 6.51942L9.34796 8.28719L8.2873 9.34785L6.51953 7.58008Z" style="fill: var(--element-active-color)"/>
<path d="M11.25 16.5H12.75V19H11.25V16.5Z" style="fill: var(--element-active-color)"/>
<path d="M7.5 11.25V12.75H5V11.25H7.5Z" style="fill: var(--element-active-color)"/>
<path d="M15.7129 9.34839L14.6522 8.28773L16.42 6.51996L17.4807 7.58062L15.7129 9.34839Z" style="fill: var(--element-active-color)"/>
<path d="M14.6523 15.7122L15.713 14.6515L17.4808 16.4193L16.4201 17.4799L14.6523 15.7122Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},$e.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,$e);i([n({type:Boolean})],eo.prototype,"useCssColor",void 0);eo=i([m("obi-display-brilliance-iec")],eo);var Le,to=(Le=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M16.9498 15.5355L15.5355 16.9497L16.9498 18.364L18.364 16.9497L16.9498 15.5355Z" fill="currentColor"/>
<path d="M13 18V20H11V18H13Z" fill="currentColor"/>
<path d="M8.46447 16.9498L7.05025 15.5355L5.63604 16.9498L7.05025 18.364L8.46447 16.9498Z" fill="currentColor"/>
<path d="M4 13V11H6L6 13H4Z" fill="currentColor"/>
<path d="M7.05025 5.63604L5.63604 7.05025L7.05025 8.46446L8.46447 7.05025L7.05025 5.63604Z" fill="currentColor"/>
<path d="M11 4H13V6H11V4Z" fill="currentColor"/>
<path d="M18.364 7.05025L16.9497 5.63604L15.5355 7.05025L16.9497 8.46447L18.364 7.05025Z" fill="currentColor"/>
<path d="M18 11H20V13H18V11Z" fill="currentColor"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13ZM12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.9498 15.5355L15.5355 16.9497L16.9498 18.364L18.364 16.9497L16.9498 15.5355Z" style="fill: var(--element-active-color)"/>
<path d="M13 18V20H11V18H13Z" style="fill: var(--element-active-color)"/>
<path d="M8.46447 16.9498L7.05025 15.5355L5.63604 16.9498L7.05025 18.364L8.46447 16.9498Z" style="fill: var(--element-active-color)"/>
<path d="M4 13V11H6L6 13H4Z" style="fill: var(--element-active-color)"/>
<path d="M7.05025 5.63604L5.63604 7.05025L7.05025 8.46446L8.46447 7.05025L7.05025 5.63604Z" style="fill: var(--element-active-color)"/>
<path d="M11 4H13V6H11V4Z" style="fill: var(--element-active-color)"/>
<path d="M18.364 7.05025L16.9497 5.63604L15.5355 7.05025L16.9497 8.46447L18.364 7.05025Z" style="fill: var(--element-active-color)"/>
<path d="M18 11H20V13H18V11Z" style="fill: var(--element-active-color)"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13ZM12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Le.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Le);i([n({type:Boolean})],to.prototype,"useCssColor",void 0);to=i([m("obi-display-brilliance-low")],to);var Be,oo=(Be=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M14.8331 9.17621C14.83 9.17312 14.8269 9.17002 14.8238 9.16694C14.1003 8.4458 13.1022 8 12 8C10.8978 8 9.89964 8.44583 9.17615 9.167C9.1731 9.17005 9.17005 9.1731 9.167 9.17615C8.44583 9.89964 8 10.8978 8 12C8 14.2091 9.79086 16 12 16C14.2091 16 16 14.2091 16 12C16 10.8978 15.5542 9.8997 14.8331 9.17621ZM12 14C13.1046 14 14 13.1046 14 12C14 10.8954 13.1046 10 12 10C10.8954 10 10 10.8954 10 12C10 13.1046 10.8954 14 12 14ZM18.364 4.22182L19.7782 5.63604L16.9497 8.46447L16.237 7.75175L15.5355 7.05025L18.364 4.22182ZM4.22183 5.63604L5.63605 4.22183L8.46447 7.05025L7.76316 7.75157L7.75175 7.76298L7.05026 8.46447L4.22183 5.63604ZM7.05025 15.5355L8.46446 16.9498L5.63603 19.7782L4.22182 18.364L7.05025 15.5355ZM16.9498 15.5355L19.7782 18.364L18.364 19.7782L15.5355 16.9497L16.9498 15.5355ZM11 2H13V6H11V2ZM2 13V11H6V13H2ZM13 22H11V18H13V22ZM22 11V13H18V11H22Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M14.8331 9.17621C14.83 9.17312 14.8269 9.17002 14.8238 9.16694C14.1003 8.4458 13.1022 8 12 8C10.8978 8 9.89964 8.44583 9.17615 9.167C9.1731 9.17005 9.17005 9.1731 9.167 9.17615C8.44583 9.89964 8 10.8978 8 12C8 14.2091 9.79086 16 12 16C14.2091 16 16 14.2091 16 12C16 10.8978 15.5542 9.8997 14.8331 9.17621ZM12 14C13.1046 14 14 13.1046 14 12C14 10.8954 13.1046 10 12 10C10.8954 10 10 10.8954 10 12C10 13.1046 10.8954 14 12 14ZM18.364 4.22182L19.7782 5.63604L16.9497 8.46447L16.237 7.75175L15.5355 7.05025L18.364 4.22182ZM4.22183 5.63604L5.63605 4.22183L8.46447 7.05025L7.76316 7.75157L7.75175 7.76298L7.05026 8.46447L4.22183 5.63604ZM7.05025 15.5355L8.46446 16.9498L5.63603 19.7782L4.22182 18.364L7.05025 15.5355ZM16.9498 15.5355L19.7782 18.364L18.364 19.7782L15.5355 16.9497L16.9498 15.5355ZM11 2H13V6H11V2ZM2 13V11H6V13H2ZM13 22H11V18H13V22ZM22 11V13H18V11H22Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Be.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Be);i([n({type:Boolean})],oo.prototype,"useCssColor",void 0);oo=i([m("obi-display-brilliance-proposal")],oo);var ze,ro=(ze=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M7 15H11V17H7C4.24 17 2 14.76 2 12C2 9.24 4.24 7 7 7H11V9H7C5.35 9 4 10.35 4 12C4 13.65 5.35 15 7 15Z" fill="currentColor"/>
<path d="M13 7H17C19.76 7 22 9.24 22 12C22 14.76 19.76 17 17 17H13V15H17C18.65 15 20 13.65 20 12C20 10.35 18.65 9 17 9H13V7Z" fill="currentColor"/>
<path d="M16 11H8V13H16V11Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7 15H11V17H7C4.24 17 2 14.76 2 12C2 9.24 4.24 7 7 7H11V9H7C5.35 9 4 10.35 4 12C4 13.65 5.35 15 7 15Z" style="fill: var(--element-active-color)"/>
<path d="M13 7H17C19.76 7 22 9.24 22 12C22 14.76 19.76 17 17 17H13V15H17C18.65 15 20 13.65 20 12C20 10.35 18.65 9 17 9H13V7Z" style="fill: var(--element-active-color)"/>
<path d="M16 11H8V13H16V11Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},ze.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,ze);i([n({type:Boolean})],ro.prototype,"useCssColor",void 0);ro=i([m("obi-link")],ro);var Ee,ao=(Ee=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M11.4279 2.37775C11.6445 1.87408 12.3555 1.87408 12.5721 2.37776L13.7412 5.09716C13.8901 5.44343 14.3078 5.57976 14.6309 5.38751L17.1681 3.8777C17.638 3.59806 18.2133 4.01786 18.0937 4.55318L17.4482 7.44346C17.366 7.81149 17.6241 8.1684 17.998 8.20361L20.9342 8.48009C21.478 8.5313 21.6978 9.21054 21.2878 9.57303L19.0741 11.5302C18.7923 11.7794 18.7923 12.2206 19.0741 12.4698L21.2878 14.427C21.6978 14.7895 21.478 15.4687 20.9342 15.5199L17.998 15.7964C17.6241 15.8316 17.366 16.1885 17.4482 16.5565L18.0937 19.4468C18.2133 19.9821 17.638 20.4019 17.1681 20.1223L14.6309 18.6125C14.3078 18.4202 13.8901 18.5566 13.7412 18.9028L12.5721 21.6222C12.3555 22.1259 11.6445 22.1259 11.4279 21.6222L10.2588 18.9028C10.1099 18.5566 9.69222 18.4202 9.36914 18.6125L6.83191 20.1223C6.36198 20.4019 5.78673 19.9821 5.9063 19.4468L6.55183 16.5565C6.63403 16.1885 6.37587 15.8316 6.00199 15.7964L3.06579 15.5199C2.52197 15.4687 2.30224 14.7895 2.71224 14.427L4.92587 12.4698C5.20775 12.2206 5.20774 11.7794 4.92587 11.5302L2.71224 9.57303C2.30224 9.21054 2.52197 8.5313 3.0658 8.48009L6.00199 8.20361C6.37587 8.1684 6.63403 7.81149 6.55183 7.44346L5.9063 4.55318C5.78673 4.01786 6.36198 3.59806 6.83191 3.8777L9.36914 5.38751C9.69222 5.57976 10.1099 5.44343 10.2588 5.09716L11.4279 2.37775ZM17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M11.4279 2.37775C11.6445 1.87408 12.3555 1.87408 12.5721 2.37776L13.7412 5.09716C13.8901 5.44343 14.3078 5.57976 14.6309 5.38751L17.1681 3.8777C17.638 3.59806 18.2133 4.01786 18.0937 4.55318L17.4482 7.44346C17.366 7.81149 17.6241 8.1684 17.998 8.20361L20.9342 8.48009C21.478 8.5313 21.6978 9.21054 21.2878 9.57303L19.0741 11.5302C18.7923 11.7794 18.7923 12.2206 19.0741 12.4698L21.2878 14.427C21.6978 14.7895 21.478 15.4687 20.9342 15.5199L17.998 15.7964C17.6241 15.8316 17.366 16.1885 17.4482 16.5565L18.0937 19.4468C18.2133 19.9821 17.638 20.4019 17.1681 20.1223L14.6309 18.6125C14.3078 18.4202 13.8901 18.5566 13.7412 18.9028L12.5721 21.6222C12.3555 22.1259 11.6445 22.1259 11.4279 21.6222L10.2588 18.9028C10.1099 18.5566 9.69222 18.4202 9.36914 18.6125L6.83191 20.1223C6.36198 20.4019 5.78673 19.9821 5.9063 19.4468L6.55183 16.5565C6.63403 16.1885 6.37587 15.8316 6.00199 15.7964L3.06579 15.5199C2.52197 15.4687 2.30224 14.7895 2.71224 14.427L4.92587 12.4698C5.20775 12.2206 5.20774 11.7794 4.92587 11.5302L2.71224 9.57303C2.30224 9.21054 2.52197 8.5313 3.0658 8.48009L6.00199 8.20361C6.37587 8.1684 6.63403 7.81149 6.55183 7.44346L5.9063 4.55318C5.78673 4.01786 6.36198 3.59806 6.83191 3.8777L9.36914 5.38751C9.69222 5.57976 10.1099 5.44343 10.2588 5.09716L11.4279 2.37775ZM17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Ee.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Ee);i([n({type:Boolean})],ao.prototype,"useCssColor",void 0);ao=i([m("obi-palette-day-bright")],ao);var Ae,io=(Ae=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M14.4178 2.66892C14.7789 2.25636 15.4554 2.47526 15.5064 3.02113L15.7816 5.96838C15.8166 6.34367 16.1721 6.60197 16.5386 6.51851L19.4174 5.8631C19.9506 5.74171 20.3687 6.3182 20.0902 6.79072L18.5862 9.34191C18.3947 9.66677 18.5305 10.0858 18.8753 10.2344L21.5838 11.4014C22.0855 11.6175 22.0854 12.3314 21.5838 12.5501L19.2437 13.5701C19.9738 14.2507 20.5123 15.1503 20.7626 16.1622C21.9582 16.6967 22.7499 17.9449 22.7499 19.3243C22.7499 21.1817 21.3013 22.75 19.4588 22.75H9.62935C8.73882 22.75 7.89257 22.3876 7.27532 21.7385C6.61858 21.085 6.27173 20.2054 6.25014 19.2667L6.24994 19.2581V19.212C6.24994 18.6736 6.37017 18.152 6.59526 17.6786L4.5824 18.1369C4.04921 18.2582 3.63113 17.6818 3.90968 17.2092L5.41363 14.658C5.60514 14.3332 5.46938 13.9141 5.12449 13.7655L2.41601 12.5986C1.91436 12.3825 1.9144 11.6686 2.41608 11.4499L5.12472 10.2692C5.46962 10.1189 5.60543 9.69915 5.41397 9.37526L3.91034 6.83168C3.63185 6.36057 4.05 5.78196 4.58318 5.90066L7.4619 6.54149C7.82846 6.62309 8.18396 6.36299 8.21905 5.98753L8.49462 3.03888C8.54566 2.49275 9.2222 2.27043 9.58323 2.68116L11.5324 4.89872C11.7807 5.18109 12.2201 5.17998 12.4683 4.89635L14.4178 2.66892ZM8.77567 15.8232C9.0014 15.7627 9.23504 15.7262 9.47374 15.7151C9.91656 15.02 10.6813 14.5702 11.5529 14.5702C11.6374 14.5702 11.7229 14.5744 11.8091 14.5835C12.7056 13.1529 14.2426 12.25 15.947 12.25C16.3039 12.25 16.652 12.29 16.9877 12.3658C17.1542 10.1198 15.7772 7.96694 13.5391 7.2428C10.9118 6.39271 8.09283 7.83343 7.24274 10.4608C6.59862 12.4515 7.26972 14.5523 8.77567 15.8232ZM12.8665 15.771C13.4558 14.5213 14.6481 13.75 15.947 13.75C17.6096 13.75 19.0881 15.057 19.371 16.8409L19.4468 17.3191L19.9138 17.4469C20.6575 17.6504 21.2499 18.4014 21.2499 19.3243C21.2499 20.4233 20.4045 21.25 19.4588 21.25H9.62935C9.14786 21.25 8.69223 21.0546 8.35732 20.6995L8.34813 20.6898L8.3386 20.6804C7.9796 20.326 7.7653 19.8279 7.74994 19.2403V19.212C7.74994 18.6904 7.94322 18.1961 8.2958 17.8083C8.65036 17.419 9.1208 17.2115 9.62936 17.2115C9.73976 17.2115 9.76618 17.213 9.79884 17.2188L10.4228 17.329L10.6357 16.7323C10.7806 16.3265 11.1414 16.0702 11.5529 16.0702C11.6726 16.0702 11.7795 16.0905 11.8851 16.1372L12.5544 16.4329L12.8665 15.771Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M14.4178 2.66892C14.7789 2.25636 15.4554 2.47526 15.5064 3.02113L15.7816 5.96838C15.8166 6.34367 16.1721 6.60197 16.5386 6.51851L19.4174 5.8631C19.9506 5.74171 20.3687 6.3182 20.0902 6.79072L18.5862 9.34191C18.3947 9.66677 18.5305 10.0858 18.8753 10.2344L21.5838 11.4014C22.0855 11.6175 22.0854 12.3314 21.5838 12.5501L19.2437 13.5701C19.9738 14.2507 20.5123 15.1503 20.7626 16.1622C21.9582 16.6967 22.7499 17.9449 22.7499 19.3243C22.7499 21.1817 21.3013 22.75 19.4588 22.75H9.62935C8.73882 22.75 7.89257 22.3876 7.27532 21.7385C6.61858 21.085 6.27173 20.2054 6.25014 19.2667L6.24994 19.2581V19.212C6.24994 18.6736 6.37017 18.152 6.59526 17.6786L4.5824 18.1369C4.04921 18.2582 3.63113 17.6818 3.90968 17.2092L5.41363 14.658C5.60514 14.3332 5.46938 13.9141 5.12449 13.7655L2.41601 12.5986C1.91436 12.3825 1.9144 11.6686 2.41608 11.4499L5.12472 10.2692C5.46962 10.1189 5.60543 9.69915 5.41397 9.37526L3.91034 6.83168C3.63185 6.36057 4.05 5.78196 4.58318 5.90066L7.4619 6.54149C7.82846 6.62309 8.18396 6.36299 8.21905 5.98753L8.49462 3.03888C8.54566 2.49275 9.2222 2.27043 9.58323 2.68116L11.5324 4.89872C11.7807 5.18109 12.2201 5.17998 12.4683 4.89635L14.4178 2.66892ZM8.77567 15.8232C9.0014 15.7627 9.23504 15.7262 9.47374 15.7151C9.91656 15.02 10.6813 14.5702 11.5529 14.5702C11.6374 14.5702 11.7229 14.5744 11.8091 14.5835C12.7056 13.1529 14.2426 12.25 15.947 12.25C16.3039 12.25 16.652 12.29 16.9877 12.3658C17.1542 10.1198 15.7772 7.96694 13.5391 7.2428C10.9118 6.39271 8.09283 7.83343 7.24274 10.4608C6.59862 12.4515 7.26972 14.5523 8.77567 15.8232ZM12.8665 15.771C13.4558 14.5213 14.6481 13.75 15.947 13.75C17.6096 13.75 19.0881 15.057 19.371 16.8409L19.4468 17.3191L19.9138 17.4469C20.6575 17.6504 21.2499 18.4014 21.2499 19.3243C21.2499 20.4233 20.4045 21.25 19.4588 21.25H9.62935C9.14786 21.25 8.69223 21.0546 8.35732 20.6995L8.34813 20.6898L8.3386 20.6804C7.9796 20.326 7.7653 19.8279 7.74994 19.2403V19.212C7.74994 18.6904 7.94322 18.1961 8.2958 17.8083C8.65036 17.419 9.1208 17.2115 9.62936 17.2115C9.73976 17.2115 9.76618 17.213 9.79884 17.2188L10.4228 17.329L10.6357 16.7323C10.7806 16.3265 11.1414 16.0702 11.5529 16.0702C11.6726 16.0702 11.7795 16.0905 11.8851 16.1372L12.5544 16.4329L12.8665 15.771Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Ae.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Ae);i([n({type:Boolean})],io.prototype,"useCssColor",void 0);io=i([m("obi-palette-day")],io);var Me,no=(Me=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M11.5529 3.75275C11.7695 3.24908 12.4805 3.24908 12.6971 3.75276L13.8662 6.47216C14.0151 6.81843 14.4328 6.95476 14.7559 6.76251L17.2931 5.2527C17.763 4.97306 18.3383 5.39286 18.2187 5.92818L17.5732 8.81846C17.491 9.18649 17.7491 9.5434 18.123 9.57861L21.0592 9.85509C21.603 9.9063 21.8228 10.5855 21.4128 10.948L19.1991 12.9052C19.1278 12.9683 19.0745 13.0436 19.0393 13.125H21C21.4142 13.125 21.75 13.4608 21.75 13.875C21.75 14.2892 21.4142 14.625 21 14.625H3C2.58579 14.625 2.25 14.2892 2.25 13.875C2.25 13.4608 2.58579 13.125 3 13.125H5.21069C5.17546 13.0436 5.12219 12.9683 5.05087 12.9052L2.83724 10.948C2.42724 10.5855 2.64697 9.9063 3.1908 9.85509L6.12699 9.57861C6.50087 9.5434 6.75903 9.18649 6.67683 8.81846L6.0313 5.92818C5.91173 5.39286 6.48698 4.97306 6.95691 5.2527L9.49414 6.76251C9.81722 6.95476 10.2349 6.81843 10.3838 6.47216L11.5529 3.75275ZM7.13114 13.125H17.1189C16.9886 10.4797 14.8026 8.375 12.125 8.375C9.44741 8.375 7.2614 10.4797 7.13114 13.125Z" fill="currentColor"/>
<path d="M7.5 15.75C7.08579 15.75 6.75 16.0858 6.75 16.5C6.75 16.9142 7.08579 17.25 7.5 17.25H16.5C16.9142 17.25 17.25 16.9142 17.25 16.5C17.25 16.0858 16.9142 15.75 16.5 15.75H7.5Z" fill="currentColor"/>
<path d="M13.875 19.25C13.875 19.6642 13.5392 20 13.125 20H12H10.875C10.4608 20 10.125 19.6642 10.125 19.25C10.125 18.8358 10.4608 18.5 10.875 18.5H12H13.125C13.5392 18.5 13.875 18.8358 13.875 19.25Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M11.5529 3.75275C11.7695 3.24908 12.4805 3.24908 12.6971 3.75276L13.8662 6.47216C14.0151 6.81843 14.4328 6.95476 14.7559 6.76251L17.2931 5.2527C17.763 4.97306 18.3383 5.39286 18.2187 5.92818L17.5732 8.81846C17.491 9.18649 17.7491 9.5434 18.123 9.57861L21.0592 9.85509C21.603 9.9063 21.8228 10.5855 21.4128 10.948L19.1991 12.9052C19.1278 12.9683 19.0745 13.0436 19.0393 13.125H21C21.4142 13.125 21.75 13.4608 21.75 13.875C21.75 14.2892 21.4142 14.625 21 14.625H3C2.58579 14.625 2.25 14.2892 2.25 13.875C2.25 13.4608 2.58579 13.125 3 13.125H5.21069C5.17546 13.0436 5.12219 12.9683 5.05087 12.9052L2.83724 10.948C2.42724 10.5855 2.64697 9.9063 3.1908 9.85509L6.12699 9.57861C6.50087 9.5434 6.75903 9.18649 6.67683 8.81846L6.0313 5.92818C5.91173 5.39286 6.48698 4.97306 6.95691 5.2527L9.49414 6.76251C9.81722 6.95476 10.2349 6.81843 10.3838 6.47216L11.5529 3.75275ZM7.13114 13.125H17.1189C16.9886 10.4797 14.8026 8.375 12.125 8.375C9.44741 8.375 7.2614 10.4797 7.13114 13.125Z" style="fill: var(--element-active-color)"/>
<path d="M7.5 15.75C7.08579 15.75 6.75 16.0858 6.75 16.5C6.75 16.9142 7.08579 17.25 7.5 17.25H16.5C16.9142 17.25 17.25 16.9142 17.25 16.5C17.25 16.0858 16.9142 15.75 16.5 15.75H7.5Z" style="fill: var(--element-active-color)"/>
<path d="M13.875 19.25C13.875 19.6642 13.5392 20 13.125 20H12H10.875C10.4608 20 10.125 19.6642 10.125 19.25C10.125 18.8358 10.4608 18.5 10.875 18.5H12H13.125C13.5392 18.5 13.875 18.8358 13.875 19.25Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Me.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Me);i([n({type:Boolean})],no.prototype,"useCssColor",void 0);no=i([m("obi-palette-dusk")],no);var Se,lo=(Se=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M12 21C9.5 21 7.375 20.125 5.625 18.375C3.875 16.625 3 14.5 3 12C3 9.5 3.875 7.375 5.625 5.625C7.375 3.875 9.5 3 12 3C12.2333 3 12.4625 3.00833 12.6875 3.025C12.9125 3.04167 13.1333 3.06667 13.35 3.1C12.6667 3.58333 12.1208 4.2125 11.7125 4.9875C11.3042 5.7625 11.1 6.6 11.1 7.5C11.1 9 11.625 10.275 12.675 11.325C13.725 12.375 15 12.9 16.5 12.9C17.4167 12.9 18.2583 12.6958 19.025 12.2875C19.7917 11.8792 20.4167 11.3333 20.9 10.65C20.9333 10.8667 20.9583 11.0875 20.975 11.3125C20.9917 11.5375 21 11.7667 21 12C21 14.5 20.125 16.625 18.375 18.375C16.625 20.125 14.5 21 12 21ZM12 19C13.4667 19 14.7833 18.5958 15.95 17.7875C17.1167 16.9792 17.9667 15.925 18.5 14.625C18.1667 14.7083 17.8333 14.775 17.5 14.825C17.1667 14.875 16.8333 14.9 16.5 14.9C14.45 14.9 12.7042 14.1792 11.2625 12.7375C9.82083 11.2958 9.1 9.55 9.1 7.5C9.1 7.16667 9.125 6.83333 9.175 6.5C9.225 6.16667 9.29167 5.83333 9.375 5.5C8.075 6.03333 7.02083 6.88333 6.2125 8.05C5.40417 9.21667 5 10.5333 5 12C5 13.9333 5.68333 15.5833 7.05 16.95C8.41667 18.3167 10.0667 19 12 19Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 21C9.5 21 7.375 20.125 5.625 18.375C3.875 16.625 3 14.5 3 12C3 9.5 3.875 7.375 5.625 5.625C7.375 3.875 9.5 3 12 3C12.2333 3 12.4625 3.00833 12.6875 3.025C12.9125 3.04167 13.1333 3.06667 13.35 3.1C12.6667 3.58333 12.1208 4.2125 11.7125 4.9875C11.3042 5.7625 11.1 6.6 11.1 7.5C11.1 9 11.625 10.275 12.675 11.325C13.725 12.375 15 12.9 16.5 12.9C17.4167 12.9 18.2583 12.6958 19.025 12.2875C19.7917 11.8792 20.4167 11.3333 20.9 10.65C20.9333 10.8667 20.9583 11.0875 20.975 11.3125C20.9917 11.5375 21 11.7667 21 12C21 14.5 20.125 16.625 18.375 18.375C16.625 20.125 14.5 21 12 21ZM12 19C13.4667 19 14.7833 18.5958 15.95 17.7875C17.1167 16.9792 17.9667 15.925 18.5 14.625C18.1667 14.7083 17.8333 14.775 17.5 14.825C17.1667 14.875 16.8333 14.9 16.5 14.9C14.45 14.9 12.7042 14.1792 11.2625 12.7375C9.82083 11.2958 9.1 9.55 9.1 7.5C9.1 7.16667 9.125 6.83333 9.175 6.5C9.225 6.16667 9.29167 5.83333 9.375 5.5C8.075 6.03333 7.02083 6.88333 6.2125 8.05C5.40417 9.21667 5 10.5333 5 12C5 13.9333 5.68333 15.5833 7.05 16.95C8.41667 18.3167 10.0667 19 12 19Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Se.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Se);i([n({type:Boolean})],lo.prototype,"useCssColor",void 0);lo=i([m("obi-palette-night")],lo);var He,so=(He=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20 3H4C2.9 3 2 3.9 2 5V15C2 16.1 2.9 17 4 17H10V19H8V21H16V19H14V17H20C21.1 17 22 16.1 22 15V5C22 3.9 21.1 3 20 3ZM4 15H20V5H4V15Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M20 3H4C2.9 3 2 3.9 2 5V15C2 16.1 2.9 17 4 17H10V19H8V21H16V19H14V17H20C21.1 17 22 16.1 22 15V5C22 3.9 21.1 3 20 3ZM4 15H20V5H4V15Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},He.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,He);i([n({type:Boolean})],so.prototype,"useCssColor",void 0);so=i([m("obi-screen-desk")],so);function Ko(o){o.stopPropagation()}var Cr=class{constructor(o){this.host=o,this.installed=!1,this.dismissed=!1,this.toggling=!1,this.onBeforeToggle=e=>{if(this.host.softDismiss){if(this.toggling=!0,setTimeout(()=>{this.toggling=!1},0),e.newState==="open"){this.ensureCover(),this.host.open=!0;return}this.dismissed=this.host.open,this.host.open=!1}},this.onToggle=e=>{this.host.softDismiss&&(this.toggling=!1,e.newState==="closed"&&this.dismissed&&(this.dismissed=!1,this.host.dispatchEvent(new CustomEvent("close"))))},o.addController(this)}hostConnected(){this.host.addEventListener("beforetoggle",this.onBeforeToggle),this.host.addEventListener("toggle",this.onToggle),this.host.hasUpdated&&this.sync()}hostUpdated(){this.sync()}hostDisconnected(){this.host.removeEventListener("beforetoggle",this.onBeforeToggle),this.host.removeEventListener("toggle",this.onToggle),this.toggling=!1}sync(){const o=this.host;if(!o.softDismiss){this.installed&&(o.removeAttribute("popover"),this.installed=!1,this.backdrop?.remove(),this.backdrop=void 0);return}if(this.installed||(o.setAttribute("popover","auto"),this.installed=!0,this.ensureCover()),!o.isConnected||this.toggling)return;const e=o.matches(":popover-open");o.open&&!e?o.showPopover():!o.open&&e&&o.hidePopover()}ensureCover(){const o=this.host.shadowRoot;if(!o||this.backdrop)return;const e=document.createElement("div");e.setAttribute("part","backdrop"),e.style.cssText="position:fixed;top:var(--topbar-height,var(--app-components-topbar-touch-target-size,0px));right:0;bottom:0;left:0;z-index:-1;margin:0;padding:0;border:0;background:transparent",e.addEventListener("click",()=>this.host.hidePopover()),o.append(e),this.backdrop=e}},Ca=w`* {
  -webkit-tap-highlight-color: transparent;
}

.wrapper {
  padding: 0;
  user-select: none;
  background: transparent;
  height: var(--ui-components-button-touch-target-size);
  min-width: var(--ui-components-button-touch-target-size);
  appearance: none;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-feature-settings:
    "liga" off,
    "clig" off;
  font-family: var(--font-family-main);
  font-size: var(--global-typography-ui-button-font-size);
  font-style: normal;
  font-weight: var(--global-typography-ui-button-font-weight);
  line-height: var(--global-typography-ui-button-line-height) /* 150% */;
  text-decoration: none;
}

.wrapper.full-width {
    width: 100%;
  }

.wrapper.full-width .visible-wrapper {
      width: 100%;
    }

.wrapper .visible-wrapper {
    border-radius: var(--ui-components-button-border-radius-top-left)
      var(--ui-components-button-border-radius-top-right)
      var(--ui-components-button-border-radius-bottom-right)
      var(--ui-components-button-border-radius-bottom-left);
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    padding-left: calc(2 * var(--ui-components-button-padding-horizontal));
    padding-right: calc(2 * var(--ui-components-button-padding-horizontal));
    height: var(--ui-components-button-visual-size);
  }

.wrapper .icon {
    height: var(--ui-components-button-icon-size);
    width: var(--ui-components-button-icon-size);
  }

.wrapper:not(.hasIconLeading) .icon.leading {
    display: none;
    width: 0;
  }

.wrapper:not(.hasIconTrailing) .icon.trailing {
    display: none;
    width: 0;
  }

.wrapper .label {
    padding-left: var(--ui-components-button-label-spacing);
    padding-right: var(--ui-components-button-label-spacing);
  }

.wrapper.variant-normal {
  cursor: pointer;
}

.wrapper.variant-normal:focus {
  outline: none;
}

.wrapper.variant-normal .visible-wrapper {
  border-color: var(--normal-enabled-border-color);
  background-color: var(--normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--normal-enabled-border-color);
  --base-background-color: var(--normal-enabled-background-color);
}

.wrapper.variant-normal.activated .visible-wrapper {
  border-color: var(--normal-activated-border-color);
  background-color: var(--normal-activated-background-color);
  --base-border-color: var(--normal-activated-border-color);
  --base-background-color: var(--normal-activated-background-color);
}

@media (hover:hover) {

.wrapper.variant-normal:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.variant-normal:active .visible-wrapper {
  border-color: var(--normal-pressed-border-color);
  background-color: var(--normal-pressed-background-color);
}

.wrapper.variant-normal:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.variant-normal:disabled .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.wrapper.variant-normal.disabled .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.wrapper.variant-normal:disabled {
  cursor: not-allowed;
}

.wrapper.variant-normal.disabled {
  cursor: not-allowed;
}

.wrapper.variant-normal {
    color: var(--on-normal-active-color);
}

.wrapper.variant-normal .icon {
      color: var(--on-normal-neutral-color);
    }

.wrapper.variant-normal:disabled .icon {
      color: var(--on-normal-disabled-color);
    }

.wrapper.variant-flat {
  cursor: pointer;
}

.wrapper.variant-flat:focus {
  outline: none;
}

.wrapper.variant-flat .visible-wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.variant-flat.activated .visible-wrapper {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper.variant-flat:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.variant-flat:active .visible-wrapper {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper.variant-flat:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.variant-flat:disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.variant-flat.disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.variant-flat:disabled {
  cursor: not-allowed;
}

.wrapper.variant-flat.disabled {
  cursor: not-allowed;
}

.wrapper.variant-flat {
    color: var(--on-flat-active-color);
}

.wrapper.variant-flat .icon {
      color: var(--on-flat-neutral-color);
    }

.wrapper.variant-flat:disabled .icon {
      color: var(--on-flat-disabled-color);
    }

.wrapper.variant-raised {
  cursor: pointer;
}

.wrapper.variant-raised:focus {
  outline: none;
}

.wrapper.variant-raised .visible-wrapper {
  border-color: var(--raised-enabled-border-color);
  background-color: var(--raised-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--raised-enabled-border-color);
  --base-background-color: var(--raised-enabled-background-color);
}

.wrapper.variant-raised.activated .visible-wrapper {
  border-color: var(--raised-activated-border-color);
  background-color: var(--raised-activated-background-color);
  --base-border-color: var(--raised-activated-border-color);
  --base-background-color: var(--raised-activated-background-color);
}

@media (hover:hover) {

.wrapper.variant-raised:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--raised-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--raised-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.variant-raised:active .visible-wrapper {
  border-color: var(--raised-pressed-border-color);
  background-color: var(--raised-pressed-background-color);
}

.wrapper.variant-raised:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.variant-raised:disabled .visible-wrapper {
  border-color: var(--raised-disabled-border-color);
  background-color: var(--raised-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-raised-disabled-color) !important;
}

.wrapper.variant-raised.disabled .visible-wrapper {
  border-color: var(--raised-disabled-border-color);
  background-color: var(--raised-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-raised-disabled-color) !important;
}

.wrapper.variant-raised:disabled {
  cursor: not-allowed;
}

.wrapper.variant-raised.disabled {
  cursor: not-allowed;
}

.wrapper.variant-raised {
    color: var(--on-raised-active-color);
}

.wrapper.variant-raised .icon {
      color: var(--on-raised-neutral-color);
    }

.wrapper.variant-raised:disabled .icon {
      color: var(--on-raised-disabled-color);
    }

.wrapper.segment-position-start {
    margin-right: -1px;
  }

.wrapper.segment-position-start .visible-wrapper {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
    }

.wrapper.segment-position-middle .visible-wrapper {
    border-radius: 0;
  }

.wrapper.segment-position-end .visible-wrapper {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }

:host:has(.segment-position-start),
:host:has(.segment-position-middle) {
  margin-right: -0.5px;
}

:host:has(.segment-position-middle),
:host:has(.segment-position-end) {
  margin-left: -0.5px;
}
`,_e,j=(_e=class extends g{constructor(...e){super(...e),this.variant="normal",this.fullWidth=!1,this.disabled=!1,this.showLeadingIcon=!1,this.showTrailingIcon=!1,this.href=void 0,this.target=void 0,this.segmentPosition="single"}renderLeadingIcon(){return this.showLeadingIcon?H`
        <span class="icon leading" part="icon leading">
          <slot name="leading-icon"></slot>
        </span>
      `:H``}renderTrailingIcon(){return this.showTrailingIcon?H`
        <span class="icon trailing" part="icon trailing">
          <slot name="trailing-icon"></slot>
        </span>
      `:H``}render(){const e=this.href?at`a`:at`button`;return H`
      <${e}
        class=${A({wrapper:!0,["variant-"+this.variant]:!0,hasIconLeading:this.showLeadingIcon,hasIconTrailing:this.showTrailingIcon,"full-width":this.fullWidth,["segment-position-"+this.segmentPosition]:!0})}
        ?disabled=${this.disabled}
        href=${T(this.href)}
        target=${T(this.target)}
        part="wrapper"
      >
        <div class="visible-wrapper" part="visible-wrapper">
          ${this.renderLeadingIcon()}
          <span class="label" part="label">
            <slot></slot>
          </span>
          ${this.renderTrailingIcon()}
        </div>
      </${e}>
    `}},_e.styles=M(Ca),_e);i([n({type:String})],j.prototype,"variant",void 0);i([n({type:Boolean,reflect:!0})],j.prototype,"fullWidth",void 0);i([n({type:Boolean})],j.prototype,"disabled",void 0);i([n({type:Boolean})],j.prototype,"showLeadingIcon",void 0);i([n({type:Boolean})],j.prototype,"showTrailingIcon",void 0);i([n({type:String})],j.prototype,"href",void 0);i([n({type:String})],j.prototype,"target",void 0);i([n({type:String})],j.prototype,"segmentPosition",void 0);j=i([m("obc-button")],j);var Ie,co=(Ie=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M9.5 15.0687C9.5 15.6745 9.5 15.9774 9.6198 16.1177C9.72374 16.2394 9.87967 16.304 10.0392 16.2914C10.2231 16.2769 10.4373 16.0627 10.8657 15.6344L13.9343 12.5657C14.1323 12.3677 14.2313 12.2687 14.2684 12.1546C14.3011 12.0541 14.3011 11.946 14.2684 11.8455C14.2313 11.7314 14.1323 11.6324 13.9343 11.4344L10.8657 8.36573C10.4373 7.93736 10.2231 7.72317 10.0392 7.7087C9.87967 7.69614 9.72374 7.76073 9.6198 7.88243C9.5 8.0227 9.5 8.3256 9.5 8.93142L9.5 15.0687Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.5 15.0687C9.5 15.6745 9.5 15.9774 9.6198 16.1177C9.72374 16.2394 9.87967 16.304 10.0392 16.2914C10.2231 16.2769 10.4373 16.0627 10.8657 15.6344L13.9343 12.5657C14.1323 12.3677 14.2313 12.2687 14.2684 12.1546C14.3011 12.0541 14.3011 11.946 14.2684 11.8455C14.2313 11.7314 14.1323 11.6324 13.9343 11.4344L10.8657 8.36573C10.4373 7.93736 10.2231 7.72317 10.0392 7.7087C9.87967 7.69614 9.72374 7.76073 9.6198 7.88243C9.5 8.0227 9.5 8.3256 9.5 8.93142L9.5 15.0687Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Ie.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Ie);i([n({type:Boolean})],co.prototype,"useCssColor",void 0);co=i([m("obi-arrow-flyout-google")],co);var ka=w`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  display: flex;
  align-items: center;
  width: 100%;
  height: var(--menu-navigation-components-navigation-item-touch-target-size);
  transition: height 200ms;
  text-decoration: none;
  user-select: none;
}

.wrapper:focus-visible {
    outline-offset: -2px;
  }

.wrapper {
  cursor: pointer;
}

.wrapper:focus {
  outline: none;
}

.wrapper .visible-wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.activated .visible-wrapper {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:active .visible-wrapper {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper:disabled {
  cursor: not-allowed;
}

.wrapper.disabled {
  cursor: not-allowed;
}

.wrapper {
  color: var(--on-flat-active-color);
}

.wrapper .visible-wrapper {
    display: flex;
    align-items: center;
    width: 100%;
    height: 100%;
    border-radius: var(
      --menu-navigation-components-navigation-item-border-radius
    );
    padding: 0px
      calc(
        var(
            --menu-navigation-components-navigation-item-margin-horizontal-list-item
          ) +
          var(--menu-navigation-components-navigation-item-padding-horizontal)
      );
  }

.wrapper {

  font-family: var(--global-typography-font-family);

  font-weight: var(--global-typography-ui-body-font-weight);

  font-size: var(--global-typography-ui-body-font-size);

  line-height: var(--global-typography-ui-body-line-height);

  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.wrapper.full .flyout-wrapper {
    display: flex;
    width: var(
      --menu-navigation-components-navigation-item-flyout-icon-container-size
    );
    align-items: center;
  }

:is(.wrapper.full .flyout-wrapper) .icon {
      flex-shrink: 0;
    }

.wrapper.icon-only,.wrapper.icon-only-large {
    width: var(--menu-navigation-components-navigation-item-touch-target-size);
    padding: var(
        --menu-navigation-components-navigation-item-margin-vertical-icon-button
      )
      var(
        --menu-navigation-components-navigation-item-margin-horizontal-icon-button
      );
  }

:is(.wrapper.icon-only,.wrapper.icon-only-large) .visible-wrapper {
      position: relative;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

.wrapper.icon-only-large {
    width: var(--menu-navigation-components-navigation-item-touch-target-size);
    height: var(--menu-navigation-components-navigation-item-touch-target-size);
    padding: 0;
  }

.wrapper.icon-only-large .icon.leading {
      anchor-name: --leading-icon;
    }

.wrapper.icon-only-large .icon.trailing {
      width: var(--menu-navigation-components-navigation-item-icon-size);
      height: var(--menu-navigation-components-navigation-item-icon-size);
      flex-shrink: 0;
      position: absolute;
      right: anchor(right);
      transform: translateX(60%);
      position-anchor: --leading-icon;
      top: anchor(top);
      bottom: anchor(bottom);
      margin: auto;
    }

.wrapper.compact {
    position: relative;
    width: var(
      --menu-navigation-components-navigation-item-touch-target-size-large
    );
    height: var(
      --menu-navigation-components-navigation-item-touch-target-size-large
    );
    padding: var(
        --menu-navigation-components-navigation-item-margin-vertical-icon-button
      )
      var(
        --menu-navigation-components-navigation-item-margin-horizontal-icon-button
      );
  }

.wrapper.compact .visible-wrapper {
      padding: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

.wrapper.compact .icon.leading {
      anchor-name: --leading-icon;
    }

.wrapper.compact .icon.trailing {
      width: var(--menu-navigation-components-navigation-item-icon-size);
      height: var(--menu-navigation-components-navigation-item-icon-size);
      flex-shrink: 0;
      position: absolute;
      right: anchor(right);
      transform: translateX(60%);
      position-anchor: --leading-icon;
      top: anchor(top);
      bottom: anchor(bottom);
      margin: auto;
    }

.wrapper.compact .label {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-font-weight);
      font-size: var(--global-typography-ui-label-font-size);
      line-height: var(--global-typography-ui-label-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      flex-grow: 0;
      flex-basis: auto;
    }

.checked :is(.wrapper.compact .label) {
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-label-active-font-weight);
        font-size: var(--global-typography-ui-label-active-font-size);
        line-height: var(--global-typography-ui-label-active-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      }

.wrapper.checked {
  cursor: pointer;
}

.wrapper.checked:focus {
  outline: none;
}

.wrapper.checked .visible-wrapper {
  border-color: var(--amplified-enabled-border-color);
  background-color: var(--amplified-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--amplified-enabled-border-color);
  --base-background-color: var(--amplified-enabled-background-color);
}

.wrapper.checked.activated .visible-wrapper {
  border-color: var(--amplified-activated-border-color);
  background-color: var(--amplified-activated-background-color);
  --base-border-color: var(--amplified-activated-border-color);
  --base-background-color: var(--amplified-activated-background-color);
}

@media (hover:hover) {

.wrapper.checked:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--amplified-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--amplified-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.checked:active .visible-wrapper {
  border-color: var(--amplified-pressed-border-color);
  background-color: var(--amplified-pressed-background-color);
}

.wrapper.checked:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.checked:disabled .visible-wrapper {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.wrapper.checked.disabled .visible-wrapper {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.wrapper.checked:disabled {
  cursor: not-allowed;
}

.wrapper.checked.disabled {
  cursor: not-allowed;
}

.wrapper.checked {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-active-font-weight);
    font-size: var(--global-typography-ui-body-active-font-size);
    line-height: var(--global-typography-ui-body-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.wrapper.checked .icon.leading {
      color: var(--instrument-enhanced-secondary-color);
    }

.wrapper.group-selected .visible-wrapper {
    background: var(--flat-pressed-background-color);
    border-color: var(--flat-hover-border-color);
  }

.wrapper .icon {
    display: flex;
    align-items: center;
    color: var(--on-flat-neutral-color);
  }

.wrapper.full.has-icon .icon.leading {
    margin-right: var(
      --menu-navigation-components-navigation-item-label-spacing
    );
  }

.wrapper ::slotted([slot="icon"]),.wrapper ::slotted([slot="trailing-icon"]) {
    display: block;
    width: var(--menu-navigation-components-navigation-item-icon-size);
    height: var(--menu-navigation-components-navigation-item-icon-size);
  }

.wrapper .icon.trailing {
    width: var(--menu-navigation-components-navigation-item-icon-size);
    height: var(--menu-navigation-components-navigation-item-icon-size);
  }

.wrapper .label {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }

obc-tree-navigation-item.tree {
  display: block;
  width: 100%;
}
`,V=(function(o){return o.Alarm="alarm",o.Warning="warning",o.Caution="caution",o.LevelCritical="level-critical",o.LevelHigh="level-high",o.LevelMedium="level-medium",o.LevelLow="level-low",o.LevelDiagnostic="level-diagnostic",o})({}),xa=["level-critical","alarm","level-high","warning","level-medium","caution","level-low","level-diagnostic"],$a={[V.Alarm]:"countAlarm",[V.Warning]:"countWarning",[V.Caution]:"countCaution",[V.LevelCritical]:"countLevelCritical",[V.LevelHigh]:"countLevelHigh",[V.LevelMedium]:"countLevelMedium",[V.LevelLow]:"countLevelLow",[V.LevelDiagnostic]:"countLevelDiagnostic"};function La(o,e=!1){const t=xa.map(a=>({type:a,count:o[$a[a]]??0})).filter(a=>a.count>0);if(!e||t.length===0)return t;const r=t.reduce((a,l)=>a+l.count,0);return[{type:t[0].type,count:r}]}V.Alarm+"",V.Warning+"",V.Caution+"",V.LevelCritical+"",V.LevelHigh+"",V.LevelMedium+"",V.LevelLow+"",V.LevelDiagnostic+"";var Ve,po=(Ve=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M13 2H11V5H8V7H11V10H13V7H16V5H13V2Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13 2H11V5H8V7H11V10H13V7H16V5H13V2Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Ve.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Ve);i([n({type:Boolean})],po.prototype,"useCssColor",void 0);po=i([m("obi-alert-header-aggregated-iec")],po);var Te,ho=(Te=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M13 2H11V5H8V7H11V10H13V7H16V5H13V2Z" fill="currentColor"/>
<path d="M19 8H17V11H14V13H17V16H19V13H22V11H19V8Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13 2H11V5H8V7H11V10H13V7H16V5H13V2Z" style="fill: var(--element-active-color)"/>
<path d="M19 8H17V11H14V13H17V16H19V13H22V11H19V8Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Te.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Te);i([n({type:Boolean})],ho.prototype,"useCssColor",void 0);ho=i([m("obi-alert-header-group-iec")],ho);var Ba=w`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
}

.wrapper {
  display: flex;
  align-items: center;
  width: 100%;
  height: var(--menu-navigation-components-tree-navigation-item-touch-target);
  user-select: none;
}

.wrapper:focus-visible {
    outline-offset: -2px;
  }

.wrapper {
  cursor: pointer;
}

.wrapper:focus {
  outline: none;
}

.wrapper .visible-wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.activated .visible-wrapper {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:active .visible-wrapper {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper:disabled {
  cursor: not-allowed;
}

.wrapper.disabled {
  cursor: not-allowed;
}

.wrapper {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-flat-active-color);
}

.wrapper .visible-wrapper {
    display: flex;
    align-items: center;
    width: 100%;
    height: 100%;
    border-radius: var(--global-border-radius-border-radius-base);
    padding: 0
      var(--menu-navigation-components-tree-navigation-item-padding-horizontal);
  }

/*
   * A checked row is not re-selectable, so it stays on the amplified enabled
   * style with no hover/pressed feedback.
   */

.wrapper.checked {
  cursor: pointer;
}

.wrapper.checked:focus {
  outline: none;
}

.wrapper.checked .visible-wrapper {
  border-color: var(--amplified-enabled-border-color);
  background-color: var(--amplified-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--amplified-enabled-border-color);
  --base-background-color: var(--amplified-enabled-background-color);
}

.wrapper.checked.activated .visible-wrapper {
  border-color: var(--amplified-activated-border-color);
  background-color: var(--amplified-activated-background-color);
  --base-border-color: var(--amplified-activated-border-color);
  --base-background-color: var(--amplified-activated-background-color);
}

@media (hover:hover) {

.wrapper.checked:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--amplified-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--amplified-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.checked:active .visible-wrapper {
  border-color: var(--amplified-pressed-border-color);
  background-color: var(--amplified-pressed-background-color);
}

.wrapper.checked:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.checked:disabled .visible-wrapper {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.wrapper.checked.disabled .visible-wrapper {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.wrapper.checked:disabled {
  cursor: not-allowed;
}

.wrapper.checked.disabled {
  cursor: not-allowed;
}

.wrapper.checked {
    cursor: default;
}

.wrapper.checked .visible-wrapper,.wrapper.checked:hover .visible-wrapper,.wrapper.checked:active .visible-wrapper {
      background-color: var(--amplified-enabled-background-color);
      border-color: var(--amplified-enabled-border-color);
    }

.wrapper.checked .label {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-active-font-weight);
      font-size: var(--global-typography-ui-body-active-font-size);
      line-height: var(--global-typography-ui-body-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--on-flat-active-color);
    }

.wrapper.checked .leading-icon {
      color: var(--on-amplified-active-color);
    }

/* Guide lines are tree structure, not row state, so they do not dim here. */

.wrapper.disabled {
    color: var(--on-flat-disabled-color);
  }

.wrapper.disabled .leading-icon {
      color: var(--on-flat-disabled-color);
    }

.tree-node-row {
  display: flex;
  align-items: center;
  height: 100%;
  flex-shrink: 0;
}

.branch {
  position: relative;
  height: 100%;
  width: var(--menu-navigation-components-branch-width);
  flex-shrink: 0;
}

/*
 * Guide lines all run on a rail at 75% of each 32px column and share the faint
 * outline color. Verticals and the dropdown bleed 1px past the row edges so they
 * cross the visible-wrapper's 1px transparent flat border and meet the adjacent
 * row's line with no seam gap.
 */
.branch-vertical {
  position: absolute;
  top: -1px;
  bottom: -1px;
  left: 75%;
  width: 1px;
  transform: translateX(-0.5px);
  background: var(--border-outline-color);
}

.branch-horizontal {
  position: absolute;
  top: 50%;
  transform: translateY(-0.5px);
  left: 75%;
  right: 0;
  height: 1px;
  background: var(--border-outline-color);
}

/*
 * Corner (└, last child): a single bordered box replaces the straight rects so
 * the bend can be rounded. The box bleeds 1px past the column's right edge so its
 * bottom border overlaps the terminal connector with no break, and translateY
 * drops it 0.5px so that border lands on the connector's pixel row (else the join
 * reads as a \`---___\` step). The radius stays tight — the stub is only 8px, so a
 * larger fillet would consume the whole flat run.
 */
.branch-corner .branch-vertical,
.branch-corner .branch-horizontal {
  display: none;
}

.branch-corner .branch-elbow {
  position: absolute;
  top: -1px;
  bottom: 50%;
  left: 75%;
  right: -1px;
  transform: translate(-0.5px, 0.5px);
  border-left: 1px solid var(--border-outline-color);
  border-bottom: 1px solid var(--border-outline-color);
  border-bottom-left-radius: var(
    --menu-navigation-components-branch-corner-radius,
    2px
  );
}

.terminal {
  position: relative;
  height: 100%;
  width: var(--global-size-spacing-touch-target-min);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Stub entering the terminal, continuing the guide line up to the chevron gap. */
.terminal-connector {
  position: absolute;
  top: 50%;
  transform: translateY(-0.5px);
  left: 0;
  width: 25%;
  height: 1px;
  background: var(--border-outline-color);
}

/* On a leaf (no chevron) the stub runs further, stopping ~13px before the icon. */
.terminal:not(:has(.chevron)) .terminal-connector {
  width: calc(100% - 13px);
}

/* Descends from below the chevron to connect an expanded node to its children. */
.terminal-dropdown {
  position: absolute;
  left: 50%;
  transform: translateX(-0.5px);
  top: 75%;
  bottom: -1px;
  width: 1px;
  background: var(--border-outline-color);
}

/* Visual expand/collapse indicator only — not a separate control. */
.chevron {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--menu-navigation-components-tree-navigation-item-icon-size);
  height: var(--menu-navigation-components-tree-navigation-item-icon-size);
  color: var(--element-neutral-color);
  transition: transform 100ms ease-in-out;
}

@media (prefers-reduced-motion: reduce) {
  .chevron {
    transition: none;
  }
}

.wrapper.disabled .chevron {
  color: var(--on-flat-disabled-color);
}

:host([expanded]) .chevron {
  transform: rotate(90deg);
}

/* Alert-header marker for non-regular terminal types, at the terminal's top-right. */
.terminal-header {
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  padding: var(--menu-navigation-components-terminal-padding-aggregated-icon);
  color: var(--element-neutral-color);
  pointer-events: none;
}

.terminal-header > * {
  width: var(--menu-navigation-components-tree-navigation-item-icon-size);
  height: var(--menu-navigation-components-tree-navigation-item-icon-size);
}

.wrapper.disabled .terminal-header {
  color: var(--on-flat-disabled-color);
}

.label-container {
  display: flex;
  flex: 1;
  gap: var(
    --menu-navigation-components-tree-navigation-item-padding-horizontal
  );
  align-items: center;
  min-width: 0;
  padding-right: var(
    --menu-navigation-components-tree-navigation-item-padding-horizontal
  );
}

.leading-icon {
  position: relative;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--menu-navigation-components-tree-navigation-item-icon-size);
  height: var(--menu-navigation-components-tree-navigation-item-icon-size);
  color: var(--on-flat-neutral-color);
}

::slotted([slot="icon"]) {
  display: block;
  width: var(--menu-navigation-components-tree-navigation-item-icon-size);
  height: var(--menu-navigation-components-tree-navigation-item-icon-size);
}

.label {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

/*
 * Trailing badge area. A row can carry more than one alert badge (e.g. a
 * critical count beside a warning count); they sit in a flex row spaced by the
 * shared alert-counter spacing token.
 */
.alert-badges {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: var(--app-components-alert-counter-item-badge-spacing);
}

.alert-badge {
  flex-shrink: 0;
}
`,Pe,bo=(Pe=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5977 3.45245L2.11783 18.6539C1.68126 19.4365 1.46298 19.8278 1.5 20.1481C1.5323 20.4276 1.68084 20.6806 1.90919 20.8449C2.17092 21.0333 2.61899 21.0333 3.51513 21.0333H20.4697C21.3656 21.0333 21.8136 21.0333 22.0753 20.845C22.3036 20.6806 22.4522 20.4277 22.4845 20.1483C22.5216 19.828 22.3034 19.4367 21.8672 18.6542L13.3925 3.45281C12.9361 2.63423 12.7079 2.22495 12.4074 2.08895C12.1454 1.97039 11.8451 1.97035 11.5831 2.08884C11.2825 2.22476 11.0542 2.63399 10.5977 3.45245Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5977 3.45245L2.11783 18.6539C1.68126 19.4365 1.46298 19.8278 1.5 20.1481C1.5323 20.4276 1.68084 20.6806 1.90919 20.8449C2.17092 21.0333 2.61899 21.0333 3.51513 21.0333H20.4697C21.3656 21.0333 21.8136 21.0333 22.0753 20.845C22.3036 20.6806 22.4522 20.4277 22.4845 20.1483C22.5216 19.828 22.3034 19.4367 21.8672 18.6542L13.3925 3.45281C12.9361 2.63423 12.7079 2.22495 12.4074 2.08895C12.1454 1.97039 11.8451 1.97035 11.5831 2.08884C11.2825 2.22476 11.0542 2.63399 10.5977 3.45245Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Pe.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Pe);i([n({type:Boolean})],bo.prototype,"useCssColor",void 0);bo=i([m("obi-alarm-badge")],bo);var Ze,uo=(Ze=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M3 4.6C3 4.03995 3 3.75992 3.10899 3.54601C3.20487 3.35785 3.35785 3.20487 3.54601 3.10899C3.75992 3 4.03995 3 4.6 3H19.4C19.9601 3 20.2401 3 20.454 3.10899C20.6422 3.20487 20.7951 3.35785 20.891 3.54601C21 3.75992 21 4.03995 21 4.6V19.4C21 19.9601 21 20.2401 20.891 20.454C20.7951 20.6422 20.6422 20.7951 20.454 20.891C20.2401 21 19.9601 21 19.4 21H4.6C4.03995 21 3.75992 21 3.54601 20.891C3.35785 20.7951 3.20487 20.6422 3.10899 20.454C3 20.2401 3 19.9601 3 19.4V4.6Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3 4.6C3 4.03995 3 3.75992 3.10899 3.54601C3.20487 3.35785 3.35785 3.20487 3.54601 3.10899C3.75992 3 4.03995 3 4.6 3H19.4C19.9601 3 20.2401 3 20.454 3.10899C20.6422 3.20487 20.7951 3.35785 20.891 3.54601C21 3.75992 21 4.03995 21 4.6V19.4C21 19.9601 21 20.2401 20.891 20.454C20.7951 20.6422 20.6422 20.7951 20.454 20.891C20.2401 21 19.9601 21 19.4 21H4.6C4.03995 21 3.75992 21 3.54601 20.891C3.35785 20.7951 3.20487 20.6422 3.10899 20.454C3 20.2401 3 19.9601 3 19.4V4.6Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Ze.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Ze);i([n({type:Boolean})],uo.prototype,"useCssColor",void 0);uo=i([m("obi-caution-badge")],uo);var Oe,vo=(Oe=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" fill="currentColor"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M18.2071 9.20718L10.5 16.9143L5.79291 12.2072L7.20712 10.793L10.5 14.0859L16.7929 7.79297L18.2071 9.20718Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" style="fill: var(--alert-running-color)"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M18.2071 9.20718L10.5 16.9143L5.79291 12.2072L7.20712 10.793L10.5 14.0859L16.7929 7.79297L18.2071 9.20718Z" style="fill: var(--on-running-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Oe.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Oe);i([n({type:Boolean})],vo.prototype,"useCssColor",void 0);vo=i([m("obi-running-color-iec")],vo);var De,go=(De=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<circle cx="12" cy="12" r="10" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="12" cy="12" r="10" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},De.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,De);i([n({type:Boolean})],go.prototype,"useCssColor",void 0);go=i([m("obi-warning-badge")],go);var za=w`* {
  -webkit-tap-highlight-color: transparent;
}

.wrapper {
  user-select: none;
  display: flex;
  align-items: center;
  justify-content: center;
  border-style: solid;
  border-radius: var(--ui-components-badge-border-radius);
  padding: calc(var(--ui-components-badge-padding) - 1px);
  border: 1px solid var(--alert-alarm-outline-color);
  background: var(--alert-alarm-color);
  width: fit-content;
  height: 16px;
  box-sizing: border-box;
}

.wrapper .badge-icon {
    width: 100%;
    height: 100%;
  }

.wrapper .icon {
    width: var(--ui-components-badge-icon-size);
    height: var(--ui-components-badge-icon-size);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

.wrapper .number {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-active-font-weight);
    font-size: var(--global-typography-ui-label-active-font-size);
    line-height: var(--global-typography-ui-label-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 0 var(--ui-components-badge-label-spacing) 1px
      var(--ui-components-badge-label-spacing);
    height: var(--ui-components-badge-icon-size);
    min-width: var(--ui-components-badge-icon-size);
  }

.wrapper.size-large {
    display: inline-flex;
    width: fit-content;
    height: 24px;
    min-width: var(--ui-components-badge-min-size-large);
    min-height: var(--ui-components-badge-min-size-large);

    padding: calc(var(--ui-components-badge-padding) - 1px);
    justify-content: center;
    align-items: center;
    background: var(--alert-alarm-color);
  }

.wrapper.size-large .number {
      padding-bottom: 0;
    }

.wrapper.size-large .number-text {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-active-font-weight);
      font-size: var(--global-typography-ui-body-active-font-size);
      line-height: var(--global-typography-ui-body-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.wrapper.size-large .icon {
      width: var(--ui-components-badge-icon-size-large);
      height: var(--ui-components-badge-icon-size-large);
      display: flex;
      align-items: center;
      justify-content: center;
    }

.wrapper.size-large.type-empty {
      min-width: 38px;
      height: 24px;
    }

.wrapper.type-regular {
    color: var(--on-normal-neutral-color);
    background-color: var(--normal-enabled-background-color);
    border-color: var(--normal-enabled-border-color);
  }

.wrapper.type-alarm {
    background-color: var(--alert-alarm-color);
    border-color: var(--alert-alarm-outline-color);
    color: var(--on-alarm-color);
  }

.wrapper.type-warning {
    background-color: var(--alert-warning-color);
    border-color: var(--alert-warning-outline-color);
    color: var(--on-warning-color);
  }

.wrapper.type-caution,.wrapper.type-level-low {
    background-color: var(--alert-caution-color);
    border-color: var(--alert-caution-outline-color);
    color: var(--on-caution-color);
  }

.wrapper.type-level-critical {
    background-color: var(--critical-enabled-background-color);
    border-color: var(--critical-enabled-border-color);
    color: var(--on-critical-color);
  }

.wrapper.type-level-high {
    background-color: var(--alert-alarm-color);
    border-color: var(--alert-alarm-outline-color);
    color: var(--on-alarm-color);
  }

.wrapper.type-level-medium {
    background-color: var(--alert-warning-color);
    border-color: var(--alert-warning-outline-color);
    color: var(--on-warning-color);
  }

.wrapper.type-level-diagnostic {
    background-color: var(--notification-enabled-background-color);
    border-color: var(--notification-enabled-border-color);
    color: var(--on-notification-active-color);
  }

.wrapper.type-running {
    background-color: var(--alert-running-color);
    border-color: var(--alert-running-color);
    color: var(--on-running-color);
  }

.wrapper.type-notification {
    background-color: var(--instrument-enhanced-primary-color);
    border-color: var(--instrument-enhanced-primary-color);
    color: var(--on-selected-active-color);
  }

.wrapper.type-enhance {
    background-color: var(--instrument-enhanced-secondary-color);
    border-color: var(--instrument-enhanced-secondary-color);
    color: var(--on-selected-active-color);
  }

.wrapper.type-empty {
    background-color: var(--flat-enabled-background-color);
    border-color: var(--normal-enabled-border-color);
    min-width: 28px;
  }

.wrapper.type-automation {
    background-color: var(--container-background-color);
    border-color: var(--container-background-color);
    color: var(--on-flat-neutral-color);
  }

.wrapper.variant-flat {
    background-color: var(--flat-enabled-background-color);
    border-color: var(--flat-enabled-background-color);
  }

.wrapper.variant-flat .icon {
      min-width: var(--ui-components-badge-icon-size);
      min-height: var(--ui-components-badge-icon-size);
    }

.wrapper.variant-flat .icon.type-alarm {
      color: unset;
      border-color: var(--alert-alarm-outline-color);
      background: none;
    }

.wrapper.variant-flat .icon.type-warning {
      color: unset;
      border-color: var(--alert-warning-outline-color);
      background: none;
    }

.wrapper.variant-flat .icon.type-caution,.wrapper.variant-flat .icon.type-level-low {
      color: unset;
      border-color: var(--alert-caution-outline-color);
      background: none;
    }

.wrapper.variant-flat .icon.type-level-critical {
      color: unset;
      border-color: var(--critical-enabled-border-color);
      background: none;
    }

.wrapper.variant-flat .icon.type-level-high {
      color: unset;
      border-color: var(--alert-alarm-outline-color);
      background: none;
    }

.wrapper.variant-flat .icon.type-level-medium {
      color: unset;
      border-color: var(--alert-warning-outline-color);
      background: none;
    }

.wrapper.variant-flat .icon.type-level-diagnostic {
      color: unset;
      border-color: var(--notification-enabled-border-color);
      background: none;
    }

.wrapper.variant-flat .icon.type-regular {
      color: unset;
      border-color: var(--normal-enabled-border-color);
      background: none;
    }

.wrapper.variant-flat .icon.type-notification {
      color: var(--instrument-enhanced-primary-color);
      border-color: var(
        --instrument-enhanced-primary-outline-color,
        transparent
      );
      background: none;
    }

.wrapper.variant-flat .icon.type-enhance {
      color: var(--instrument-enhanced-secondary-color);
      background: none;
    }

.wrapper.variant-flat .icon.type-regular {
      color: var(--on-normal-neutral-color);
    }

.wrapper.variant-flat .number {
      color: var(--element-active-color);
    }

.wrapper.variant-flat .icon.type-automation {
      color: unset;
      background: none;
    }

.wrapper.variant-flat .icon.type-outline {
      width: var(--ui-components-badge-icon-size-flat);
      height: var(--ui-components-badge-icon-size-flat);
    }

.wrapper.variant-flat .icon.type-outline + .number {
      color: var(--on-normal-neutral-color);
    }

.icon.type-alarm path {
  stroke: var(--alert-alarm-outline-color);
}
.icon.type-warning circle {
  stroke: var(--alert-warning-outline-color);
}
.icon.type-caution path {
  stroke: var(--alert-caution-outline-color);
}
.icon.type-running path {
  stroke: none;
}
`,kt=(function(o){return o.regular="regular",o.large="large",o})({}),xt=(function(o){return o.alarm="alarm",o.warning="warning",o.caution="caution",o.levelCritical="level-critical",o.levelHigh="level-high",o.levelMedium="level-medium",o.levelLow="level-low",o.levelDiagnostic="level-diagnostic",o.running="running",o.notification="notification",o.enhance="enhance",o.regular="regular",o.empty="empty",o.automation="automation",o.outline="outline",o})({}),Re,Y=(Re=class extends g{constructor(...e){super(...e),this.number=0,this.showNumber=!0,this.type="regular",this.size="regular",this.variant="default",this.showIcon=!1}get effectiveType(){return!this.showIcon&&!this.showNumber?"empty":this.type}renderIcon(){const e=this.variant==="flat";switch(this.type){case"alarm":return c`
          <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none">
            <path
              d="M5.29694 1.72622L1.05702 9.32693C0.838739 9.71823 0.729598 9.91388 0.748108 10.0741C0.764257 10.2138 0.83853 10.3403 0.952704 10.4225C1.08357 10.5167 1.3076 10.5167 1.75567 10.5167H10.233C10.6809 10.5167 10.9049 10.5167 11.0357 10.4225C11.1499 10.3403 11.2242 10.2139 11.2404 10.0741C11.2589 9.914 11.1498 9.71837 10.9317 9.3271L6.69433 1.7264C6.46616 1.31712 6.35207 1.11247 6.20181 1.04447C6.07082 0.985194 5.92064 0.985175 5.78964 1.04442C5.63936 1.11238 5.52522 1.317 5.29694 1.72622Z"
              fill=${e?"var(--alert-alarm-color)":"currentColor"}
            />
          </svg>
        `;case"warning":return c`
          <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none">
            <circle
              cx="6"
              cy="6"
              r="4.5"
              fill=${e?"var(--alert-warning-color)":"currentColor"}
              stroke=${e?"var(--alert-warning-outline-color)":"currentColor"}
            />
          </svg>
        `;case"caution":return c`
          <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none">
            <path
              d="M2.2998 2H9.7002C9.848 2 9.92907 2.00015 9.9873 2.00488C9.98955 2.00507 9.99213 2.0047 9.99414 2.00488C9.99436 2.0072 9.9949 2.01006 9.99512 2.0127C9.99985 2.07093 10 2.152 10 2.2998V9.7002C10 9.848 9.99985 9.92907 9.99512 9.9873C9.99493 9.98958 9.99433 9.9921 9.99414 9.99414C9.9921 9.99433 9.98958 9.99493 9.9873 9.99512C9.92907 9.99985 9.848 10 9.7002 10H2.2998C2.152 10 2.07093 9.99985 2.0127 9.99512C2.01006 9.9949 2.0072 9.99436 2.00488 9.99414C2.0047 9.99213 2.00507 9.98955 2.00488 9.9873C2.00015 9.92907 2 9.848 2 9.7002V2.2998L2.00488 2.0127C2.0051 2.01009 2.00467 2.00718 2.00488 2.00488C2.00718 2.00467 2.01009 2.0051 2.0127 2.00488L2.2998 2Z"
              fill=${e?"var(--alert-caution-color)":"currentColor"}
              stroke=${e?"var(--alert-caution-outline-color)":"currentColor"}
            />
          </svg>
        `;case"level-high":return c`
          <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none">
            <path
              d="M5.29694 1.72622L1.05702 9.32693C0.838739 9.71823 0.729598 9.91388 0.748108 10.0741C0.764257 10.2138 0.83853 10.3403 0.952704 10.4225C1.08357 10.5167 1.3076 10.5167 1.75567 10.5167H10.233C10.6809 10.5167 10.9049 10.5167 11.0357 10.4225C11.1499 10.3403 11.2242 10.2139 11.2404 10.0741C11.2589 9.914 11.1498 9.71837 10.9317 9.3271L6.69433 1.7264C6.46616 1.31712 6.35207 1.11247 6.20181 1.04447C6.07082 0.985194 5.92064 0.985175 5.78964 1.04442C5.63936 1.11238 5.52522 1.317 5.29694 1.72622Z"
              fill=${e?"var(--alert-alarm-color)":"currentColor"}
            />
          </svg>
        `;case"level-medium":return c`
          <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none">
            <circle
              cx="6"
              cy="6"
              r="4.5"
              fill=${e?"var(--alert-warning-color)":"currentColor"}
              stroke=${e?"var(--alert-warning-outline-color)":"currentColor"}
            />
          </svg>
        `;case"level-low":return c`
          <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none">
            <path
              d="M2.2998 2H9.7002C9.848 2 9.92907 2.00015 9.9873 2.00488C9.98955 2.00507 9.99213 2.0047 9.99414 2.00488C9.99436 2.0072 9.9949 2.01006 9.99512 2.0127C9.99985 2.07093 10 2.152 10 2.2998V9.7002C10 9.848 9.99985 9.92907 9.99512 9.9873C9.99493 9.98958 9.99433 9.9921 9.99414 9.99414C9.9921 9.99433 9.98958 9.99493 9.9873 9.99512C9.92907 9.99985 9.848 10 9.7002 10H2.2998C2.152 10 2.07093 9.99985 2.0127 9.99512C2.01006 9.9949 2.0072 9.99436 2.00488 9.99414C2.0047 9.99213 2.00507 9.98955 2.00488 9.9873C2.00015 9.92907 2 9.848 2 9.7002V2.2998L2.00488 2.0127C2.0051 2.01009 2.00467 2.00718 2.00488 2.00488C2.00718 2.00467 2.01009 2.0051 2.0127 2.00488L2.2998 2Z"
              fill=${e?"var(--alert-caution-color)":"currentColor"}
              stroke=${e?"var(--alert-caution-outline-color)":"currentColor"}
            />
          </svg>
        `;case"level-critical":return c`
          <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none">
            <path
              d="M11 6L8.5 10.33H3.5L1 6L3.5 1.67H8.5L11 6Z"
              fill=${e?"var(--critical-enabled-background-color)":"currentColor"}
            />
          </svg>
        `;case"level-diagnostic":return c`
          <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none">
            <path
              d="M5.25 1H6.75V5.7L9.955 3.85L10.705 5.15L7.5 7L10.705 8.85L9.955 10.15L6.75 8.3V11H5.25V8.3L2.045 10.15L1.295 8.85L4.5 7L1.295 5.15L2.045 3.85L5.25 5.7V1Z"
              fill=${e?"var(--notification-enabled-background-color)":"currentColor"}
            />
          </svg>
        `;case"running":return c`
          <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none">
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M11 6C11 8.76142 8.76142 11 6 11C3.23858 11 1 8.76142 1 6C1 3.23858 3.23858 1 6 1C8.76142 1 11 3.23858 11 6ZM2.89624 6.10353L3.60335 5.39642L5.24979 7.04287L8.39624 3.89642L9.10335 4.60353L5.24979 8.45708L2.89624 6.10353Z"
              fill=${e?"var(--alert-running-color)":"currentColor"}
            />
          </svg>
        `;default:return c`<slot class="badge-icon" name="badge-icon"></slot>`}}render(){const e=this.variant==="flat";return c`
      <div
        class=${A({wrapper:!0,["size-"+this.size]:!0,["type-"+this.effectiveType]:!e,"variant-flat":e,hideNumber:!this.showNumber})}
      >
        ${this.effectiveType!=="empty"?c`
                ${this.showIcon?c`
                        <div
                          class=${A({icon:!0,["type-"+this.type]:e})}
                        >
                          ${this.renderIcon()}
                        </div>
                      `:b}
                ${this.showNumber?c`<div class="number">
                        <span class="number-text">${this.number}</span>
                      </div>`:""}
              `:""}
      </div>
    `}},Re.styles=M(za),Re);i([n({type:Number})],Y.prototype,"number",void 0);i([n({type:Boolean,attribute:!1})],Y.prototype,"showNumber",void 0);i([n({type:String})],Y.prototype,"type",void 0);i([n({type:String})],Y.prototype,"size",void 0);i([n({type:String})],Y.prototype,"variant",void 0);i([n({type:Boolean})],Y.prototype,"showIcon",void 0);Y=i([m("obc-badge")],Y);var Ea=(function(o){return o.straight="straight",o.intersection="intersection",o.corner="corner",o.blank="blank",o})({}),Aa=(function(o){return o.regular="regular",o.aggregatedHeader="aggregated-header",o.groupHeader="group-header",o})({}),Ne,D=(Ne=class extends g{constructor(...e){super(...e),this.label="List item",this.branches=[],this.expandable=!1,this.expanded=!1,this.checked=!1,this.disabled=!1,this.focusable=!0,this.hasLeadingIcon=!0,this.terminalType="regular"}focus(e){this.wrapperElement?.focus(e)}get alertBadges(){return this.alerts?La(this.alerts,this.alerts.combine):[]}get isRoot(){return this.branches.length===0}get isBlankAncestry(){return this.branches.length>0&&this.branches.every(e=>e==="blank")}activate(){this.disabled||(this.expandable&&this.dispatchEvent(new CustomEvent("expand-toggle",{detail:!this.expanded})),!this.checked&&(this.dispatchEvent(new CustomEvent("click")),this.href!==void 0&&(window.location.href=this.href)))}handleKeydown(e){this.disabled||e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),this.activate())}renderBranch(e){const t=e==="straight"||e==="intersection"||e==="corner",r=e==="intersection"||e==="corner";return c`<div
      class=${A({branch:!0,["branch-"+e]:!0})}
    >
      ${t?c`<div class="branch-vertical"></div>`:b}
      ${r?c`<div class="branch-horizontal"></div>`:b}
      ${e==="corner"?c`<div class="branch-elbow"></div>`:b}
    </div>`}renderTerminalHeader(){return this.terminalType==="aggregated-header"?c`<div class="terminal-header" aria-hidden="true">
        <obi-alert-header-aggregated-iec></obi-alert-header-aggregated-iec>
      </div>`:this.terminalType==="group-header"?c`<div class="terminal-header" aria-hidden="true">
        <obi-alert-header-group-iec></obi-alert-header-group-iec>
      </div>`:b}render(){return c`
      <div
        class=${A({wrapper:!0,checked:this.checked,disabled:this.disabled,"has-icon":this.hasLeadingIcon})}
        role="treeitem"
        aria-expanded=${T(this.expandable?this.expanded:void 0)}
        aria-current=${T(this.checked?"page":void 0)}
        aria-selected=${T(this.checked?"true":void 0)}
        aria-disabled=${T(this.disabled?"true":void 0)}
        tabindex=${this.disabled?-1:this.focusable?0:-1}
        @click=${this.activate}
        @keydown=${this.handleKeydown}
      >
        <div class="visible-wrapper">
          <div class="tree-node-row">
            ${this.branches.map(e=>this.renderBranch(e))}
            <div class="terminal">
              ${this.isRoot||this.isBlankAncestry?b:c`<div class="terminal-connector"></div>`}
              ${!this.isRoot&&!this.isBlankAncestry&&this.expandable&&this.expanded?c`<div class="terminal-dropdown"></div>`:b}
              ${this.expandable?c`<div class="chevron" aria-hidden="true">
                      <obi-chevron-right-google></obi-chevron-right-google>
                    </div>`:b}
              ${this.renderTerminalHeader()}
            </div>
          </div>
          <div class="label-container">
            ${this.hasLeadingIcon?c`<div class="leading-icon">
                    <slot name="icon"></slot>
                  </div>`:b}
            <span part="label" class="label">${this.label}</span>
          </div>
          ${this.alertBadges.length>0?c`<div class="alert-badges">
                  ${this.alertBadges.map(e=>c`<obc-badge
                        class="alert-badge"
                        .type=${e.type}
                        .number=${e.count}
                      ></obc-badge>`)}
                </div>`:b}
        </div>
      </div>
    `}},Ne.styles=M(Ba),Ne);i([n({type:String})],D.prototype,"label",void 0);i([n({type:Array})],D.prototype,"branches",void 0);i([n({type:Boolean})],D.prototype,"expandable",void 0);i([n({type:Boolean,reflect:!0})],D.prototype,"expanded",void 0);i([n({type:Boolean,reflect:!0})],D.prototype,"checked",void 0);i([n({type:Boolean,reflect:!0})],D.prototype,"disabled",void 0);i([n({type:Boolean,attribute:!1})],D.prototype,"focusable",void 0);i([n({type:Boolean,attribute:!1})],D.prototype,"hasLeadingIcon",void 0);i([n({type:String})],D.prototype,"terminalType",void 0);i([n({type:Object})],D.prototype,"alerts",void 0);i([n({type:String})],D.prototype,"href",void 0);i([Eo(".wrapper")],D.prototype,"wrapperElement",void 0);D=i([m("obc-tree-navigation-item")],D);function fo(o,e){return o.composedPath().find(t=>e.includes(t))}var kr=class{constructor(o,e){this.adapter=o,this.options=e}navigable(){return this.adapter.items().filter(o=>!(this.adapter.isDisabled?.(o)??!1))}refresh(){const o=this.navigable();if(o.length===0){this.activeItem=void 0,this.adapter.items().forEach(r=>this.adapter.setFocusable(r,!1));return}const e=this.adapter.preferred?.(),t=(this.activeItem&&o.includes(this.activeItem)?this.activeItem:void 0)??(e&&o.includes(e)?e:void 0)??o[0];this.setActive(t,!1)}setActive(o,e){this.activeItem=o;for(const t of this.adapter.items())this.adapter.setFocusable(t,t===o);e&&(this.adapter.focusItem??(t=>t.focus()))(o)}handleFocusin(o){const e=fo(o,this.navigable());e&&e!==this.activeItem&&this.setActive(e,!1)}handleKeydown(o){if(o.altKey||o.ctrlKey||o.metaKey)return!1;const e=this.navigable(),t=fo(o,e);if(!t)return!1;const r=this.options.orientation!=="vertical",a=this.options.orientation!=="horizontal";let l;switch(o.key){case"ArrowRight":if(!r)return!1;l=1;break;case"ArrowLeft":if(!r)return!1;l=-1;break;case"ArrowDown":if(!a)return!1;l=1;break;case"ArrowUp":if(!a)return!1;l=-1;break;case"Home":return this.setActive(e[0],!0),!0;case"End":return this.setActive(e[e.length-1],!0),!0;default:return!1}const s=e.indexOf(t)+l,d=this.options.wrap===!1?Ht(s,0,e.length-1):(s+e.length)%e.length;return this.setActive(e[d],!0),!0}},Ma=class{constructor(o){this.adapter=o}isDisabled(o){return this.adapter.isDisabled?.(o)??!1}visibleRows(){const o=[],e=t=>{for(const r of t)o.push(r),this.adapter.isGroup(r)&&this.adapter.isExpanded(r)&&e(this.adapter.childRows(r))};return e(this.adapter.getRows()),o}navigableRows(){return this.visibleRows().filter(o=>!this.isDisabled(o))}parentRow(o){let e;const t=(r,a)=>{for(const l of r){if(l===o){e=a;return}if(this.adapter.isGroup(l)&&(t(this.adapter.childRows(l),l),e!==void 0))return}};return t(this.adapter.getRows(),void 0),e}refresh(){const o=this.navigableRows();if(o.length===0){this.activeRow=void 0;return}let e;if(this.activeRow&&o.includes(this.activeRow))e=this.activeRow;else if(this.activeRow){let t=this.parentRow(this.activeRow);for(;t&&!o.includes(t);)t=this.parentRow(t);e=t??o[0]}else e=o[0];this.setActiveRow(e,!1)}setActiveRow(o,e){this.activeRow=o;for(const r of this.visibleRows()){const a=this.adapter.innerItem(r);a&&(a.focusable=r===o)}if(!e)return;const t=this.adapter.innerItem(o);t?t.focus():queueMicrotask(()=>this.adapter.innerItem(o)?.focus())}rowFromEvent(o){return fo(o,this.allRows())}allRows(){const o=[],e=[...this.adapter.getRows()];for(;e.length;){const t=e.pop();o.push(t),this.adapter.isGroup(t)&&e.push(...this.adapter.childRows(t))}return o}handleKeydown(o){const e=this.rowFromEvent(o);if(!e)return!1;switch(o.key){case"ArrowDown":return this.moveByOffset(e,1),!0;case"ArrowUp":return this.moveByOffset(e,-1),!0;case"ArrowRight":return this.onArrowRight(e),!0;case"ArrowLeft":return this.onArrowLeft(e),!0;case"Home":return this.moveToEdge(!0),!0;case"End":return this.moveToEdge(!1),!0;default:return!1}}moveByOffset(o,e){const t=this.navigableRows(),r=t.indexOf(o);if(r===-1)return;const a=t[r+e];a&&this.setActiveRow(a,!0)}moveToEdge(o){const e=this.navigableRows();e.length!==0&&this.setActiveRow(o?e[0]:e[e.length-1],!0)}onArrowRight(o){if(!this.adapter.isGroup(o))return;if(!this.adapter.isExpanded(o)){this.adapter.setExpanded(o,!0),this.refresh();return}const e=this.adapter.childRows(o).find(t=>!this.isDisabled(t));e&&this.setActiveRow(e,!0)}onArrowLeft(o){if(this.adapter.isGroup(o)&&this.adapter.isExpanded(o)){this.adapter.setExpanded(o,!1),this.refresh();return}const e=this.parentRow(o);e&&this.setActiveRow(e,!0)}},Sa=w`* {
    -webkit-tap-highlight-color: transparent;
}

:host([popover]) {
    /* The browser pins a popover to all four edges and lets the automatic
       margins centre it. Unpinning drops it back where it would normally sit,
       for the consumer to position from. */
    inset: auto;
    margin: 0;

    padding: 0;
    border: none;
    background: none;
    color: inherit;

    /* The menus scroll their own content. */
    overflow: visible;

    /* The browser shrink-wraps a popover to its contents. */
    width: auto;
    height: auto;
  }

.wrapper {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  height: 100%;
  width: 320px;
  background: var(--container-global-color, #fcfcfc);
  box-shadow: var(--shadow-flat);
}

.wrapper nav {
    padding: var(--app-components-navigation-menu-margin-vertical)
      var(--app-components-navigation-menu-footer-margin-horizontal);
  }

.wrapper.icon-only,.wrapper.compact {
    width: fit-content;
  }

:is(.wrapper.icon-only,.wrapper.compact) nav.main {
      padding: var(--app-components-navigation-menu-margin-vertical) 0px;
    }

:is(.wrapper.icon-only,.wrapper.compact) .footer nav {
      padding: 0;
    }

.wrapper.icon-only-large {
    width: fit-content;
  }

.wrapper .main {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
  }

.wrapper .footer {
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--border-outline-color);
    flex: 0 0 auto;
  }

.wrapper.small-screen .footer nav ol {
    display: flex;
    justify-content: space-around;
    width: 100%;
  }

.full .footer.has-footer nav {
  border-bottom: 1px solid var(--border-outline-color);
}

.full .logo {
  height: 96px;
  width: 100%;
}

.icon-only-large .footer nav {
  padding-bottom: 0;
}

.icon-only-large .logo {
  padding: var(--app-components-navigation-menu-margin-vertical)
    var(--app-components-navigation-menu-footer-margin-horizontal);
  padding-top: 0;
  height: calc(
    var(--menu-navigation-components-navigation-item-touch-target-size) +
      var(--app-components-navigation-menu-margin-vertical)
  );
}

.icon-only .logo {
  height: var(--menu-navigation-components-navigation-item-touch-target-size);
}

.compact .logo {
  height: var(
    --menu-navigation-components-navigation-item-touch-target-size-large
  );
}

.logo {
  transition: height 200ms;
}

.wrapper:not(.small-screen) ::slotted([slot="logo"]) {
  width: 100%;
}

ol {
  list-style: none;
  margin: 0;
  padding: 0;
}
`,Ha="obc-navigation-item",xr="obc-navigation-item-group";function Vt(o){return o.tagName.toLowerCase()===xr}function Yo(o){const e=o.tagName.toLowerCase();return e===Ha||e===xr}var lt=(function(o){return o.Full="full",o.IconOnly="icon-only",o.IconOnlyLarge="icon-only-large",o.Compact="compact",o.Tree="tree",o})({}),Ue,X=(Ue=class extends g{constructor(...e){super(...e),this.softDismiss=!1,this.open=!1,this.softDismissController=new Cr(this),this.variant="full",this.flyoutVariant="full",this.smallScreen=!1,this.slotObservers=[],this.hasFooter=!1,this.treeNavigator=new Ma({getRows:()=>this.treeRootRows(),childRows:t=>this.treeChildRows(t),isGroup:t=>Vt(t),isExpanded:t=>Vt(t)&&t.expanded,setExpanded:(t,r)=>{Vt(t)&&(r?t.open():t.close())},innerItem:t=>this.treeInnerItem(t)}),this.onTreeKeydown=t=>{this.variant==="tree"&&this.treeNavigator.handleKeydown(t)&&t.preventDefault()}}treeRootRows(){return Array.from(this.children).filter(e=>{if(!Yo(e))return!1;const t=e.getAttribute("slot");return t===null||t==="main"})}treeChildRows(e){return Array.from(e.children).filter(Yo)}treeInnerItem(e){return e.shadowRoot?.querySelector("obc-tree-navigation-item")??null}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this.onTreeKeydown)}findAllElements(e,t,{slot:r,stopTag:a}={}){const l=[];for(const s of e.children)if(s.tagName.toLowerCase()===t){if(r&&s.getAttribute("slot")!==r)continue;l.push(s)}else{if(a&&s.tagName.toLowerCase()===a)continue;if(r&&s.getAttribute("slot")!==r)continue;l.push(...this.findAllElements(s,t,{stopTag:a}))}return l}findAllGroups(e){return this.findAllElements(e,"obc-navigation-item-group")}findRootItems(e){return this.findAllElements(e,"obc-navigation-item",{stopTag:"obc-navigation-item-group"})}findAllItems(e,t){return this.findAllElements(e,"obc-navigation-item",{slot:t})}closeAllGroups(){this.findAllGroups(this).forEach(e=>{e.close()})}registerGroup(e){e.forEach(t=>{t.addEventListener("open",()=>{this.variant!=="tree"&&e.forEach(a=>{a!==t&&a.close()})});const r=this.findAllGroups(t);this.registerGroup(r)})}cleanupSlotObservers(){this.slotObservers.forEach(e=>e.disconnect()),this.slotObservers=[]}setupSlotObservers(){this.cleanupSlotObservers();const e=this.shadowRoot?.querySelector('slot[name="main"]'),t=this.shadowRoot?.querySelector('slot[name="footer"]');this.hasFooter=t?.assignedElements().length>0,[e,t].forEach(r=>{r&&r.assignedElements().forEach(a=>{const l=new MutationObserver(()=>{this.setupItems()});l.observe(a,{childList:!0,subtree:!0}),this.slotObservers.push(l)})})}firstUpdated(e){super.firstUpdated(e);const t=this.findAllGroups(this);this.registerGroup(t)}updated(e){super.updated(e),(e.has("variant")||e.has("flyoutVariant"))&&this.setupItems()}setVariantToFlyoutItems(e){this.findAllElements(e,"obc-navigation-item").forEach(t=>{t.variant="full"}),this.findAllGroups(e).forEach(t=>{t.variant="full",this.setVariantToFlyoutItems(t)})}disconnectedCallback(){super.disconnectedCallback(),this.cleanupSlotObservers(),this.removeEventListener("keydown",this.onTreeKeydown)}handleSlotChange(){this.setupItems(),this.setupSlotObservers()}assignTreeBranches(e,t){for(const r of e.children){const a=r.tagName.toLowerCase(),l=a==="obc-navigation-item",s=a==="obc-navigation-item-group";if(!l&&!s)continue;if(t===0){const f=r.getAttribute("slot");if(f!==null&&f!=="main")continue}const d=Array.from({length:t},()=>Ea.blank),p=r;p.treeMode=!0,p.treeBranches=d,s&&this.assignTreeBranches(r,t+1)}}clearTreeMode(e){for(const t of e.children){const r=t.tagName.toLowerCase(),a=r==="obc-navigation-item",l=r==="obc-navigation-item-group";if(!a&&!l)continue;const s=t;s.treeMode=!1,s.treeBranches=[],l&&this.clearTreeMode(t)}}setupItems(){if(this.variant==="tree"){this.assignTreeBranches(this,0),["footer","logo"].forEach(r=>{this.findAllItems(this,r).forEach(a=>{a.treeMode=!1,a.treeBranches=[],a.variant="full"})}),queueMicrotask(()=>this.treeNavigator.refresh());return}this.clearTreeMode(this);const e=this.variant!=="full"||this.flyoutVariant==="compact";this.setHugToGroups(this,e),this.findAllGroups(this).forEach(r=>{r.variant=this.variant,this.setVariantToFlyoutItems(r)}),this.findRootItems(this).forEach(r=>{r.variant=this.variant});const t=this.smallScreen&&this.variant==="full"?"compact":this.variant;this.findAllItems(this,"footer").forEach(r=>{r.variant=t}),this.findAllItems(this,"logo").forEach(r=>{r.variant=t}),this.findAllItems(this).forEach(r=>{r.addEventListener("click",()=>{this.closeAllGroups()})})}setHugToGroups(e,t){this.findAllGroups(e).forEach(r=>{r.hug=t,this.setHugToGroups(r,t)})}render(){return c`
      <div
        class="wrapper ${this.variant} ${this.smallScreen?"small-screen":""}"
      >
        <nav class="main">
          <ol>
            <slot name="main" @slotchange=${this.handleSlotChange}></slot>
          </ol>
        </nav>
        <div class="footer ${this.hasFooter?"has-footer":""}">
          <nav>
            <ol>
              <slot name="footer" @slotchange=${this.handleSlotChange}></slot>
              ${this.smallScreen?c` <slot name="logo"></slot> `:b}
            </ol>
          </nav>
          ${this.smallScreen?b:c`
                  <div class="logo">
                    <slot name="logo"></slot>
                  </div>
                `}
        </div>
      </div>
    `}},Ue.styles=M(Sa),Ue);i([n({type:Boolean})],X.prototype,"softDismiss",void 0);i([n({type:Boolean})],X.prototype,"open",void 0);i([n({type:String})],X.prototype,"variant",void 0);i([n({type:String})],X.prototype,"flyoutVariant",void 0);i([n({type:Boolean})],X.prototype,"smallScreen",void 0);i([mr()],X.prototype,"hasFooter",void 0);X=i([m("obc-navigation-menu")],X);var je,_=(je=class extends g{constructor(...e){super(...e),this.label="Label",this.focusable=!0,this.checked=!1,this.variant=lt.Full,this.group=!1,this.groupSelected=!1,this.hasIcon=!1,this.hasTrailingIcon=!1,this.treeMode=!1,this.treeBranches=[],this.terminalType=Aa.regular}handleKeydown(e){const t=this.getAttribute("role")==="menuitem";this.href!==void 0&&!t||e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),this.anchorElement?.click())}focus(e){(this.treeItemElement??this.anchorElement)?.focus(e)}getItemRole(){if(this.itemRole!==void 0)return this.itemRole;const e=this.getAttribute("role");return e==="menuitem"?"menuitem":e==="menuitemradio"?"menuitemradio":this.href===void 0?"button":void 0}getItemTabIndex(){if(!this.focusable)return-1;const e=this.getAttribute("tabindex");if(e!==null){const t=Number(e);return Number.isNaN(t)?void 0:t}return this.href===void 0?0:void 0}render(){if(this.treeMode)return c`
        <obc-tree-navigation-item
          class="tree"
          .label=${this.label}
          .branches=${this.treeBranches}
          ?checked=${this.checked}
          .hasLeadingIcon=${this.hasIcon}
          .href=${this.href}
          .terminalType=${this.terminalType}
          .alerts=${this.alerts}
        >
          ${this.hasIcon?c`<slot name="icon" slot="icon"></slot>`:b}
        </obc-tree-navigation-item>
      `;const e=this.group&&this.variant!==lt.IconOnly,t=this.variant===lt.Compact;return c`
      <a
        class="${A({wrapper:!0,checked:this.checked,"group-selected":this.groupSelected&&this.group,"has-icon":this.hasIcon,[this.variant]:!0})}"
        href=${T(this.href)}
        @keydown=${this.handleKeydown}
        tabindex=${T(this.getItemTabIndex())}
        role=${T(this.getItemRole())}
        aria-checked=${T(this.getItemRole()==="menuitemradio"?this.checked?"true":"false":void 0)}
      >
        <div class="visible-wrapper">
          ${this.hasIcon?c`<slot name="icon" class="icon leading"></slot>`:b}
          ${[lt.IconOnly,lt.IconOnlyLarge].includes(this.variant)?b:c`
                  <span
                    part="label"
                    class=${A({label:!0,"label-flyout":e&&!t})}
                  >
                    ${this.label}
                  </span>
                `}
          ${e?c`
                  <div class="flyout-wrapper">
                    <obi-arrow-flyout-google
                      class="icon trailing"
                    ></obi-arrow-flyout-google>
                  </div>
                `:b}
          ${this.hasTrailingIcon&&!e?c`<slot name="trailing-icon" class="icon trailing"></slot>`:b}
        </div>
      </a>
    `}},je.styles=M(ka),je);i([n({type:String})],_.prototype,"label",void 0);i([n({type:Boolean,attribute:!1})],_.prototype,"focusable",void 0);i([n({type:String,attribute:!1})],_.prototype,"itemRole",void 0);i([n({type:String})],_.prototype,"href",void 0);i([n({type:Boolean})],_.prototype,"checked",void 0);i([n({type:String})],_.prototype,"variant",void 0);i([n({type:Boolean})],_.prototype,"group",void 0);i([n({type:Boolean})],_.prototype,"groupSelected",void 0);i([n({type:Boolean,reflect:!0})],_.prototype,"hasIcon",void 0);i([n({type:Boolean})],_.prototype,"hasTrailingIcon",void 0);i([n({type:Boolean})],_.prototype,"treeMode",void 0);i([n({type:Array})],_.prototype,"treeBranches",void 0);i([n({type:String})],_.prototype,"terminalType",void 0);i([n({type:Object})],_.prototype,"alerts",void 0);i([Eo("a")],_.prototype,"anchorElement",void 0);i([Eo("obc-tree-navigation-item")],_.prototype,"treeItemElement",void 0);_=i([m("obc-navigation-item")],_);var _a=w`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  display: flex;
  user-select: none;
  min-width: var(--ui-components-user-button-touch-target-size);
  min-height: var(--ui-components-app-button-touch-target-size);
  width: fit-content;
  padding: var(--ui-components-user-button-padding-vertical) 0px;
  margin: 0;
  appearance: none;
  justify-content: center;
  align-items: center;
  border-radius: var(--ui-components-user-button-border-radius-container);
  border: none;
  background: transparent;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.wrapper.size-large {
    min-width: var(--ui-components-user-button-touch-target-size-enhanced);
    min-height: var(--ui-components-user-button-touch-target-size-enhanced);
    padding: var(--ui-components-user-button-padding-vertical-enhanced) 0px;
  }

.wrapper.size-large .user-button-circle {
      width: var(--ui-components-user-button-visual-size-enhanced);
      height: var(--ui-components-user-button-visual-size-enhanced);
    }

.wrapper.size-large .icon-container {
      width: var(--ui-components-user-button-icon-size-enhanced);
      height: var(--ui-components-user-button-icon-size-enhanced);
    }

.wrapper.size-large .user-initials {
      font-family: var(--global-typography-font-family);
      font-weight: var(--font-weight-regular);
      font-size: var(--font-size-150);
      line-height: var(--line-height-150);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.wrapper.size-large .user-label {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-font-weight);
      font-size: var(--global-typography-ui-body-font-size);
      line-height: var(--global-typography-ui-body-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.wrapper.size-large .user-sublabel {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-font-weight);
      font-size: var(--global-typography-ui-body-font-size);
      line-height: var(--global-typography-ui-body-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.wrapper.size-large.has-sublabel .user-label {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-active-font-weight);
      font-size: var(--global-typography-ui-body-active-font-size);
      line-height: var(--global-typography-ui-body-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.wrapper.size-large.style-selected .user-initials {
      font-family: var(--global-typography-font-family);
      font-weight: var(--font-weight-bold);
      font-size: var(--global-typography-ui-title-font-size);
      line-height: var(--global-typography-ui-title-line-height);
      letter-spacing: var(--global-typography-ui-title-letter-spacing);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.wrapper.size-large.style-selected .user-label {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-active-font-weight);
      font-size: var(--global-typography-ui-body-active-font-size);
      line-height: var(--global-typography-ui-body-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.wrapper.size-large.state-static {
      width: var(--ui-components-user-button-visual-size-enhanced);
      height: var(--ui-components-user-button-visual-size-enhanced);
      min-width: unset;
      min-height: unset;
      padding: 0;
      margin: 0;
    }

.wrapper .user-label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-active-color);
  }

.wrapper .user-sublabel {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-active-color);
  }

.wrapper.has-sublabel .user-label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-active-font-weight);
    font-size: var(--global-typography-ui-label-active-font-size);
    line-height: var(--global-typography-ui-label-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

.wrapper:disabled .user-label,.wrapper:disabled .user-sublabel {
    color: var(--element-disabled-color);
  }

.wrapper .user-button-circle {
    display: flex;
    width: var(--ui-components-user-button-visual-size);
    height: var(--ui-components-user-button-visual-size);
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-radius: 100px;
  }

.wrapper.state-static {
    width: var(--ui-components-user-button-visual-size);
    height: var(--ui-components-user-button-visual-size);
    min-width: unset;
    min-height: unset;
    padding: 0;
    margin: 0;
  }

.wrapper.style-flat {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-active-font-weight);
  font-size: var(--global-typography-ui-body-active-font-size);
  line-height: var(--global-typography-ui-body-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.wrapper.style-flat:not(.state-static) {
  cursor: pointer;
}

.wrapper.style-flat:not(.state-static):focus {
  outline: none;
}

.wrapper.style-flat:not(.state-static) .user-button-circle {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.style-flat.activated:not(.state-static) .user-button-circle {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper.style-flat:not(.state-static):hover .user-button-circle {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.style-flat:not(.state-static):active .user-button-circle {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper.style-flat:not(.state-static):focus-visible .user-button-circle {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.style-flat:not(.state-static):disabled .user-button-circle {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.style-flat.disabled:not(.state-static) .user-button-circle {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.style-flat:not(.state-static):disabled {
  cursor: not-allowed;
}

.wrapper.style-flat.disabled:not(.state-static) {
  cursor: not-allowed;
}

.wrapper.style-flat .user-icon {
    color: var(--on-flat-neutral-color);
  }

.wrapper.style-flat .user-button-circle {
    border-radius: var(--ui-components-button-border-radius-top-left)
      var(--ui-components-button-border-radius-top-right)
      var(--ui-components-button-border-radius-bottom-right)
      var(--ui-components-button-border-radius-bottom-left);
    color: var(--on-flat-neutral-color);
  }

.wrapper.style-normal:not(.state-static) {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.style-normal:not(.state-static):focus {
  outline: none;
}

.wrapper.style-normal.activated:not(.state-static) {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper.style-normal:not(.state-static):hover {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.style-normal:not(.state-static):active {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper.style-normal:not(.state-static):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.style-normal:not(.state-static):disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.style-normal.disabled:not(.state-static) {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.style-normal .user-button-circle {
    border: 1px solid var(--normal-enabled-border-color);
    background: var(--normal-enabled-background-color);
    color: var(--on-normal-neutral-color);
  }

.wrapper.style-normal.mode-initials .user-button-circle {
    color: var(--element-neutral-color);
  }

.wrapper.style-normal.mode-initials:disabled .user-button-circle {
    color: var(--element-disabled-color);
    background-color: var(--normal-disabled-background-color);
    border-color: var(--normal-disabled-border-color);
  }

.wrapper.style-normal.mode-icon:disabled .user-button-circle {
    color: var(--on-normal-disabled-color);
    background-color: var(--normal-disabled-background-color);
    border-color: var(--normal-disabled-border-color);
  }

.wrapper.style-selected {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-active-font-weight);
  font-size: var(--global-typography-ui-body-active-font-size);
  line-height: var(--global-typography-ui-body-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.wrapper.style-selected:not(.state-static) {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.style-selected:not(.state-static):focus {
  outline: none;
}

.wrapper.style-selected.activated:not(.state-static) {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper.style-selected:not(.state-static):hover {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.style-selected:not(.state-static):active {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper.style-selected:not(.state-static):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.style-selected:not(.state-static):disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.style-selected.disabled:not(.state-static) {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.style-selected .user-button-circle {
    color: var(--on-selected-active-color);
    border: 1px solid var(--selected-enabled-border-color);
    background: var(--selected-enabled-background-color);
  }

.wrapper.style-selected .user-label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-active-font-weight);
    font-size: var(--global-typography-ui-label-active-font-size);
    line-height: var(--global-typography-ui-label-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

.wrapper.style-selected:disabled .user-button-circle {
    color: var(--on-selected-disabled-color);
    background-color: var(--selected-disabled-background-color);
    border-color: var(--selected-disabled-border-color);
  }

.content-container {
  display: flex;
  justify-content: center;
  align-items: center;
  align-self: stretch;
  flex-direction: column;
}

.icon-container {
  width: var(--ui-components-user-button-icon-size);
  height: var(--ui-components-user-button-icon-size);
  flex-shrink: 0;
}

.chip-icon-wrapper ::slotted(*) {
  width: 100%;
  height: 100%;
  flex-shrink: 0;
}
`,Fe,F=(Fe=class extends g{constructor(...e){super(...e),this.variant="icon",this.size="regular",this.styleType="flat",this.static=!1,this.disabled=!1,this.initials=""}get formattedInitials(){if(!this.initials)return"";const e=this.initials.replace(/\s+/g,"").toUpperCase(),t=this.size==="large"?3:2;return e.length>t?(console.warn(`Initials "${this.initials}" are longer than ${t} characters.`),e.slice(0,t)):e}get shouldShowIcon(){return this.variant==="icon"}render(){const e=this.size==="large"&&this.styleType==="flat"?"normal":this.styleType,t={wrapper:!0,"wrapper-static":this.static,[`style-${e}`]:!0,"mode-icon":this.shouldShowIcon,"mode-initials":!this.shouldShowIcon,"state-static":this.static,[`size-${this.size}`]:!0,"has-sublabel":!!this.sublabel&&!this.static},r=this.static?at`div`:at`button`,a=[this.label,this.sublabel].filter(Boolean).join(", "),l=!this.static&&a||this.initials||"User button",s=this.label&&!this.static?H`<span class="user-label" part="label">${this.label}</span>`:b,d=this.sublabel&&!this.static?H`<span class="user-sublabel" part="sublabel">
            ${this.sublabel}
          </span>`:b;return H`
        <${r}
          class=${A(t)}
          ?disabled=${this.disabled}
          aria-label=${l}
        >
        <div class="content-container" part="content-container">
          <div class="user-button-circle">
            ${this.shouldShowIcon?H`
                    <div class="icon-container">
                      <slot name="icon">
                        <!-- Fallback to default icon if no slot content -->
                        <obi-user></obi-user>
                      </slot>
                    </div>
                  `:H`
                    <span class="user-initials">
                      ${this.formattedInitials}
                    </span>
                  `}
          </div>
          ${s} ${d}
        </div>
        </${r}>
      `}},Fe.styles=M(_a),Fe);i([n({type:String})],F.prototype,"variant",void 0);i([n({type:String})],F.prototype,"size",void 0);i([n({type:String})],F.prototype,"styleType",void 0);i([n({type:Boolean})],F.prototype,"static",void 0);i([n({type:Boolean})],F.prototype,"disabled",void 0);i([n({type:String})],F.prototype,"initials",void 0);i([n({type:String})],F.prototype,"label",void 0);i([n({type:String})],F.prototype,"sublabel",void 0);F=i([m("obc-user-button")],F);var Ia=w`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: inline-block;
}

.wrapper {
  width: 100%;
  display: inline-flex;
  min-width: var(--ui-components-app-button-touch-target-size-enhanced);
  min-height: var(--ui-components-app-button-touch-target-size-enhanced);
  padding: var(--ui-components-app-button-padding-vertical-enhanced) 0px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: var(--ui-components-app-button-border-radius-container);
  border-width: 0 !important;
}

.wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper:focus {
  outline: none;
}

.wrapper.activated {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:active {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper:focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

:is(.wrapper .icon-wrapper) {
  border-color: var(--normal-enabled-border-color);
  background-color: var(--normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--normal-enabled-border-color);
  --base-background-color: var(--normal-enabled-background-color);
}

.wrapper .icon-wrapper {
    color: var(--on-normal-neutral-color);

    width: var(--ui-components-app-button-visual-size-enhanced);
    height: var(--ui-components-app-button-visual-size-enhanced);
    border-radius: var(--ui-components-app-button-border-radius-large);

    display: flex;

    align-items: center;
    justify-content: center;
  }

:is(.wrapper .icon-wrapper) .icon {
      width: var(--ui-components-app-button-icon-size-enhanced);
      height: var(--ui-components-app-button-icon-size-enhanced);
    }

.wrapper .label {
    color: var(--element-active-color);
    text-align: center;
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;

    /* Checking a button switches this label to bold, which is wider. Reserving
     * that width in every state keeps a row of app buttons sized from its
     * labels from resizing as the selection moves (#1212). */
  }

:is(.wrapper .label) .label-width-reserve {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-active-font-weight);
      font-size: var(--global-typography-ui-label-active-font-size);
      line-height: var(--global-typography-ui-label-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      display: block;
      /* Contributes width to the parent without occupying a visible box. */
      height: 0;
      overflow: hidden;
      visibility: hidden;
    }

.wrapper.small {
    min-width: var(--ui-components-app-button-touch-target-size);
    min-height: var(--ui-components-app-button-touch-target-size);
    padding: var(--ui-components-app-button-padding-vertical) 0px;
  }

.wrapper.small .icon-wrapper {
      width: var(--ui-components-app-button-visual-size);
      height: var(--ui-components-app-button-visual-size);
      border-radius: var(--ui-components-app-button-border-radius-small);
    }

.wrapper.small .icon {
      width: var(--ui-components-app-button-icon-size);
      height: var(--ui-components-app-button-icon-size);
    }

:is(.wrapper.checked .icon-wrapper) {
  border-color: var(--selected-enabled-border-color);
  background-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--selected-enabled-border-color);
  --base-background-color: var(--selected-enabled-background-color);
}

:is(.wrapper.checked .icon-wrapper):focus {
  outline: none;
}

.activated:is(.wrapper.checked .icon-wrapper) {
  border-color: var(--selected-activated-border-color);
  background-color: var(--selected-activated-background-color);
  --base-border-color: var(--selected-activated-border-color);
  --base-background-color: var(--selected-activated-background-color);
}

@media (hover:hover) {

:is(.wrapper.checked .icon-wrapper):hover {
    border-color: color-mix(in srgb, var(--selected-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--selected-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(.wrapper.checked .icon-wrapper):active {
  border-color: var(--selected-pressed-border-color);
  background-color: var(--selected-pressed-background-color);
}

:is(.wrapper.checked .icon-wrapper):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(.wrapper.checked .icon-wrapper):disabled {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}

.disabled:is(.wrapper.checked .icon-wrapper) {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}

.wrapper.checked .icon-wrapper {
      color: var(--on-selected-active-color);
    }

.wrapper.checked .label {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-active-font-weight);
      font-size: var(--global-typography-ui-label-active-font-size);
      line-height: var(--global-typography-ui-label-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.wrapper.integration {
  border-color: var(--integration-flat-enabled-border-color);
  background-color: var(--integration-flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--integration-flat-enabled-border-color);
  --base-background-color: var(--integration-flat-enabled-background-color);
}

.wrapper.integration:focus {
  outline: none;
}

.wrapper.integration.activated {
  border-color: var(--integration-flat-activated-border-color);
  background-color: var(--integration-flat-activated-background-color);
  --base-border-color: var(--integration-flat-activated-border-color);
  --base-background-color: var(--integration-flat-activated-background-color);
}

@media (hover:hover) {

.wrapper.integration:hover {
    border-color: color-mix(in srgb, var(--integration-flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--integration-flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.integration:active {
  border-color: var(--integration-flat-pressed-border-color);
  background-color: var(--integration-flat-pressed-background-color);
}

.wrapper.integration:focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.integration:disabled {
  border-color: var(--integration-flat-disabled-border-color);
  background-color: var(--integration-flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-flat-disabled-color) !important;
}

.wrapper.integration.disabled {
  border-color: var(--integration-flat-disabled-border-color);
  background-color: var(--integration-flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-flat-disabled-color) !important;
}

:is(.wrapper.integration .icon-wrapper) {
  border-color: var(--integration-normal-enabled-border-color);
  background-color: var(--integration-normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--integration-normal-enabled-border-color);
  --base-background-color: var(--integration-normal-enabled-background-color);
}

.wrapper.integration .icon-wrapper {
      color: var(--integration-on-normal-neutral-color);
    }

.wrapper.integration .label {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-font-weight);
      font-size: var(--global-typography-ui-label-font-size);
      line-height: var(--global-typography-ui-label-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--integration-on-normal-neutral-color);
    }

:is(.wrapper.integration.checked .icon-wrapper) {
  border-color: var(--integration-selected-enabled-border-color);
  background-color: var(--integration-selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--integration-selected-enabled-border-color);
  --base-background-color: var(--integration-selected-enabled-background-color);
}

:is(.wrapper.integration.checked .icon-wrapper):focus {
  outline: none;
}

.activated:is(.wrapper.integration.checked .icon-wrapper) {
  border-color: var(--integration-selected-activated-border-color);
  background-color: var(--integration-selected-activated-background-color);
  --base-border-color: var(--integration-selected-activated-border-color);
  --base-background-color: var(--integration-selected-activated-background-color);
}

@media (hover:hover) {

:is(.wrapper.integration.checked .icon-wrapper):hover {
    border-color: color-mix(in srgb, var(--integration-selected-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--integration-selected-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(.wrapper.integration.checked .icon-wrapper):active {
  border-color: var(--integration-selected-pressed-border-color);
  background-color: var(--integration-selected-pressed-background-color);
}

:is(.wrapper.integration.checked .icon-wrapper):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(.wrapper.integration.checked .icon-wrapper):disabled {
  border-color: var(--integration-selected-disabled-border-color);
  background-color: var(--integration-selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-selected-disabled-color) !important;
}

.disabled:is(.wrapper.integration.checked .icon-wrapper) {
  border-color: var(--integration-selected-disabled-border-color);
  background-color: var(--integration-selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-selected-disabled-color) !important;
}

.wrapper.integration.checked .icon-wrapper {
      color: var(--integration-on-selected-active-color);
    }

.wrapper.integration.checked .label {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-active-font-weight);
      font-size: var(--global-typography-ui-label-active-font-size);
      line-height: var(--global-typography-ui-label-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--integration-element-active-color);
    }

.wrapper.disabled {
    cursor: not-allowed;
  }

.wrapper.disabled .icon-wrapper {
      color: var(--element-disabled-color);
    }

.wrapper.disabled .label {
      color: var(--element-disabled-color);
    }

.wrapper.checked.disabled .icon-wrapper {
    background-color: var(--selected-disabled-background-color);
    border-color: var(--selected-disabled-border-color);
    color: var(--on-selected-disabled-color);
  }

.wrapper.integration.disabled .icon-wrapper {
      color: var(--element-disabled-color);
    }

.wrapper.integration.disabled .label {
      color: var(--element-disabled-color);
    }
`,qe,Q=(qe=class extends g{constructor(...e){super(...e),this.label="Button",this.checked=!1,this.showLabel=!0,this.integration=!1,this.size="normal",this.disabled=!1}render(){return c` <button
      class="${A({wrapper:!0,checked:this.checked,small:this.size==="small",integration:this.integration,disabled:this.disabled})}"
      ?disabled=${this.disabled}
    >
      <div class="icon-wrapper">
        <span class="icon">
          <slot name="icon"></slot>
        </span>
      </div>
      ${this.showLabel?c`<div class="label">
              ${this.label}<span class="label-width-reserve" aria-hidden="true"
                >${this.label}</span
              >
            </div>`:b}
    </button>`}},qe.styles=M(Ia),qe);i([n({type:String})],Q.prototype,"label",void 0);i([n({type:Boolean})],Q.prototype,"checked",void 0);i([n({type:Boolean,attribute:!1})],Q.prototype,"showLabel",void 0);i([n({type:Boolean})],Q.prototype,"integration",void 0);i([n({type:String})],Q.prototype,"size",void 0);i([n({type:Boolean})],Q.prototype,"disabled",void 0);Q=i([m("obc-app-button")],Q);var Va=w`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  --_thumb-size: 48px;
  --_thumb-half: 24px;

  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--_thumb-size);

  color: var(--element-neutral-color, #1a1a1a);
}

:host([hugcontainer]) {
  margin-left: -12px;
  margin-right: -12px;
}

.wrapper {
  flex: 1;
  height: var(--_thumb-size);
  position: relative;
}

.wrapper.disabled {
    cursor: not-allowed;
    pointer-events: none;
  }

.wrapper.disabled .track::after {
    background: var(--flat-disabled-background-color);
  }

.wrapper.disabled.enhanced .track {
    background: var(--indent-disabled-background-color);
  }

.wrapper.disabled.enhanced .track::after {
    background: var(--indent-disabled-background-color);
  }

.wrapper.disabled .interactive-track {
    background: var(--selected-disabled-background-color);
    border-color: var(--selected-disabled-background-color);
  }

.wrapper.disabled .thumb {
    background: var(--selected-disabled-background-color);
    border-color: var(--normal-disabled-border-color);
  }

.wrapper.disabled.enhanced .thumb {
    border-color: var(--selected-disabled-border-color);
    background: var(--container-background-color);
  }

.slider {
  position: absolute;
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: var(--_thumb-size);
  margin: 0;
  padding: 0;
  background: none;
}

.slider::-webkit-slider-container {
  position: absolute;
  margin: auto 0;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40px;
  border-radius: 6px;
  cursor: pointer;
}

.no-input :is(.slider::-webkit-slider-container) {
    cursor: default;
  }

.slider::-moz-range-track {
  position: absolute;
  margin: auto 0;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40px;
  border-radius: 6px;
  cursor: pointer;
  background: transparent;
  border: none;
}

.no-input :is(.slider::-moz-range-track) {
    cursor: default;
  }

.container-hover {
  position: absolute;
  left: calc(
    var(--_ratio, 0) * (100% - var(--_thumb-size)) + var(--_thumb-size)
  );
  top: 0;
  bottom: 0;
  right: 0;
  cursor: pointer;
}

.no-input .container-hover {
    cursor: default;
  }

.track {
  position: absolute;
  -webkit-appearance: none;
  appearance: none;
  margin: auto 0;
  padding: 0;
  top: 0;
  bottom: 0;
  left: 18px;
  right: 18px;
  height: 4px;
  border-radius: 6px;
  background: var(--border-outline-color);
}

.track::after {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background: var(--flat-enabled-background-color);
    border-radius: 6px;
  }

.enhanced .track {
  height: 32px;
  background: var(--indent-enabled-background-color);
  border: 1px solid var(--indent-enabled-border-color);
}

.normal .track:has(~ .container-hover:hover)::after,
.normal .track:has(~ input:hover)::after {
  background: var(--flat-hover-background-color);
}

.enhanced .track:has(~ .container-hover:hover)::after,
.enhanced .track:has(~ input:hover)::after {
  background-color: var(--indent-hover-background-color);
  border-color: var(--indent-hover-border-color);
}

.normal .track:has(~ .container-hover:active)::after,
.normal .track:has(~ input:active)::after {
  background: var(--flat-pressed-background-color);
}

.enhanced .track:has(~ .container-hover:active)::after,
.enhanced .track:has(~ input:active)::after {
  background-color: var(--indent-pressed-background-color);
  border-color: var(--indent-pressed-border-color);
}

.interactive-track-hover {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  right: calc(
    (1 - var(--_ratio, 0)) * (100% - var(--_thumb-size)) + var(--_thumb-size)
  );
  cursor: pointer;
}

.no-input .interactive-track-hover {
    cursor: default;
  }

.interactive-track {
  position: absolute;
  left: 18px;
  top: 0;
  bottom: 0;
  height: 4px;
  border-radius: 6px;
  right: calc(
    100% - var(--_ratio, 0) * (100% - var(--_thumb-size)) - var(--_thumb-half)
  );
  margin-top: auto;
  margin-bottom: auto;
  background: var(--selected-enabled-background-color);
  border-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  pointer-events: none;
}

.enhanced .interactive-track {
  height: 32px;
  right: calc(100% - var(--_ratio, 0) * (100% - var(--_thumb-size)) - 30px);
}

.interactive-track-hover:hover ~ .interactive-track,
input:hover ~ .interactive-track {
  background: var(--selected-hover-background-color);
  border-color: var(--selected-hover-background-color);
}

.interactive-track-hover:active ~ .interactive-track,
input:active ~ .interactive-track {
  background: var(--selected-pressed-background-color);
  border-color: var(--selected-pressed-background-color);
}

/** slider thumb */
input::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  margin: 0;
  padding: 0;
  width: var(--_thumb-size);
  height: var(--_thumb-size);
  background: transparent;
  cursor: grab;
}

input::-moz-range-thumb {
  appearance: none;
  margin: 0;
  padding: 0;
  width: var(--_thumb-size);
  height: var(--_thumb-size);
  background: transparent;
  border: none;
  cursor: grab;
}

.no-input input::-webkit-slider-thumb {
  cursor: default;
}

.no-input input::-moz-range-thumb {
  cursor: default;
}

input:active::-webkit-slider-thumb {
  cursor: grabbing;
}

input:active::-moz-range-thumb {
  cursor: grabbing;
}

.no-input input:active::-webkit-slider-thumb {
  cursor: default;
}

.no-input input:active::-moz-range-thumb {
  cursor: default;
}

.thumb {
  position: absolute;
  top: 0;
  left: calc(var(--_ratio, 0) * (100% - var(--_thumb-size)));
  right: calc((1 - var(--_ratio, 0)) * (100% - var(--_thumb-size)));
  bottom: 0;
  border-radius: 6px;
  border-width: 2px;
  height: 28px;
  width: 12px;
  margin: auto;
  border-style: solid;
  border-color: var(--container-background-color);
  background: var(--selected-enabled-background-color);
  pointer-events: none;
}

:host:has(.no-input) {
  height: 24px;
  margin-left: -8px;
  margin-right: -8px;
}

.no-input .thumb {
    height: 12px;
    width: 12px;
  }

.enhanced .thumb {
  border-width: 4px;
  height: 32px;
  border-color: var(--selected-enabled-background-color);
  background: var(--container-background-color);
}

input:hover ~ .thumb {
  background: var(--selected-hover-background-color);
}

.enhanced input:hover ~ .thumb {
  border-color: var(--selected-hover-background-color);
  background: var(--container-background-color);
}

input:active ~ .thumb {
  background: var(--selected-pressed-background-color);
}

.enhanced input:active ~ .thumb {
  border-color: var(--selected-pressed-background-color);
  background: var(--container-background-color);
}
`;/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const $r="important",Ta=" !"+$r,Pa=Mo(class extends So{constructor(o){if(super(o),o.type!==Ao.ATTRIBUTE||o.name!=="style"||o.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(o){return Object.keys(o).reduce((e,t)=>{const r=o[t];return r==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(o,[e]){const{style:t}=o.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const r of this.ft)e[r]==null&&(this.ft.delete(r),r.includes("-")?t.removeProperty(r):t[r]=null);for(const r in e){const a=e[r];if(a!=null){this.ft.add(r);const l=typeof a=="string"&&a.endsWith(Ta);r.includes("-")||l?t.setProperty(r,l?a.slice(0,-11):a,l?$r:""):t[r]=a}}return G}});var Tt=(function(o){return o.Normal="normal",o.Enhanced="enhanced",o.NoInput="no-input",o})({}),Ge,P=(Ge=class extends g{constructor(...e){super(...e),this.value=50,this.min=0,this.max=100,this.stepClick=10,this.variant="normal",this.hasLeftIcon=!1,this.hasRightIcon=!1,this.decrementLabel="Decrease",this.incrementLabel="Increase",this.allowSeeking=!1,this.seekingSpeed=1/3,this.disabled=!1,this.animationFrame=null,this.isMouseDown=!1,this.isTouchActive=!1,this.targetValue=0,this.isDragging=!1,this.animationStartTime=null,this.animationStartValue=0,this.onWindowMouseMove=t=>{this.onMouseMove(t)},this.onWindowMouseUp=()=>{this.onMouseUp()},this.onWindowTouchMove=t=>{this.onTouchMove(t)},this.onWindowTouchEnd=()=>{this.onTouchEnd()}}get ratio(){const e=this.max-this.min;if(!Number.isFinite(e)||e<=0)return 0;const t=(this.value-this.min)/e;return Number.isFinite(t)?Ht(t,0,1):0}onInput(e){this.value=e,this.dispatchEvent(new CustomEvent("value",{detail:this.value}))}fireChangeEvent(){this.dispatchEvent(new CustomEvent("change",{detail:this.value}))}onReduceClick(){this.disabled||(this.onInput(Math.max(this.value-this.stepClick,this.min)),this.fireChangeEvent())}onIncreaseClick(){this.disabled||(this.onInput(Math.min(this.value+this.stepClick,this.max)),this.fireChangeEvent())}get slider(){return this.renderRoot.querySelector('input[type="range"]')}isClickingThumb(e){const t=this.slider.getBoundingClientRect(),r=t.left+24,a=t.width-48,l=48,s=r+a*this.ratio;let d;return"touches"in e?d=e.touches[0].clientX:d=e.clientX,Math.abs(d-s)<=l/2}onMouseDown(e){this.variant==="no-input"||this.disabled||this.isClickingThumb(e)||(this.isMouseDown=!0,this.updateTargetValue(e),e.preventDefault(),window.addEventListener("mousemove",this.onWindowMouseMove),window.addEventListener("mouseup",this.onWindowMouseUp),this.startAnimation())}onTouchStart(e){this.variant==="no-input"||this.disabled||this.isClickingThumb(e)||(this.isTouchActive=!0,this.updateTargetValue(e),e.preventDefault(),window.addEventListener("touchmove",this.onWindowTouchMove,{passive:!1}),window.addEventListener("touchend",this.onWindowTouchEnd),this.startAnimation())}onMouseMove(e){this.isMouseDown&&this.updateTargetValue(e)}onTouchMove(e){this.isTouchActive&&this.updateTargetValue(e)}onMouseUp(){this.isMouseDown=!1,window.removeEventListener("mousemove",this.onWindowMouseMove),window.removeEventListener("mouseup",this.onWindowMouseUp),this.stopAnimation(),this.fireChangeEvent()}onTouchEnd(){this.isTouchActive=!1,window.removeEventListener("touchmove",this.onWindowTouchMove),window.removeEventListener("touchend",this.onWindowTouchEnd),this.stopAnimation(),this.fireChangeEvent()}updateTargetValue(e){const t=this.slider.getBoundingClientRect(),r=t.left+24,a=t.width-48,l=((e instanceof MouseEvent?e.clientX:e.touches[0].clientX)-r)/a,s=parseFloat(this.slider.min),d=s+(parseFloat(this.slider.max)-s)*l;this.step?this.targetValue=Math.round(d/this.step)*this.step:this.targetValue=d}startAnimation(){this.isDragging=this.allowSeeking,this.animationStartTime=performance.now(),this.animationStartValue=parseFloat(this.slider.value);const e=parseFloat(this.slider.min),t=parseFloat(this.slider.max),r=this.step,a=1/this.seekingSpeed*1e3,l=this.targetValue>this.animationStartValue?1:-1,s=()=>{let d=this.targetValue;if(!this.isDragging){const p=performance.now(),f=p-(this.animationStartTime??p),x=Math.abs(t-e),u=Math.min(f/a,1),C=this.animationStartValue+l*x*u;l>0?(d=r===void 0?C:Math.ceil((C-e)/r)*r+e,d=Math.min(this.targetValue,d)):(d=r===void 0?C:Math.floor((C-e)/r)*r+e,d=Math.max(this.targetValue,d))}parseFloat(this.slider.value)!==d&&(this.slider.value=String(d),this.slider.dispatchEvent(new Event("input"))),l>0&&d<this.targetValue||l<0&&d>this.targetValue?this.animationFrame=requestAnimationFrame(s):(this.isMouseDown||this.isTouchActive)&&(this.animationStartTime=performance.now(),this.animationStartValue=parseFloat(this.slider.value),this.animationFrame=requestAnimationFrame(s),this.isDragging=!0)};this.animationFrame=requestAnimationFrame(s)}stopAnimation(){this.animationFrame!==null&&(cancelAnimationFrame(this.animationFrame),this.animationFrame=null)}render(){return c`
      ${this.hasLeftIcon?c` <obc-icon-button
              ?disabled=${this.disabled}
              aria-label=${this.decrementLabel}
              @click=${this.onReduceClick}
              variant="normal"
            >
              <slot name="icon-left"></slot>
            </obc-icon-button>`:null}
      <div
        class=${A({wrapper:!0,[this.variant]:!0,disabled:this.disabled})}
        style=${Pa({"--_ratio":String(this.ratio)})}
      >
        <div class="track"></div>
        <input
          type="range"
          min=${this.min}
          max=${this.max}
          step=${T(this.step)}
          .value=${this.value.toString()}
          ?disabled=${this.variant==="no-input"||this.disabled}
          class="slider"
          @input=${e=>{this.value=Number(e.target.value),this.dispatchEvent(new CustomEvent("value",{detail:this.value}))}}
          @change=${()=>{this.fireChangeEvent()}}
          @mousedown=${this.onMouseDown}
          @touchstart=${this.onTouchStart}
          @mousemove=${this.onMouseMove}
          @touchmove=${this.onTouchMove}
          @mouseup=${this.onMouseUp}
          @touchend=${this.onTouchEnd}
        />
        <div
          class="interactive-track-hover"
          @mousedown=${this.onMouseDown}
          @touchstart=${this.onTouchStart}
          @mousemove=${this.onMouseMove}
          @touchmove=${this.onTouchMove}
          @mouseup=${this.onMouseUp}
          @touchend=${this.onTouchEnd}
        ></div>
        <div
          class="container-hover"
          @mousedown=${this.onMouseDown}
          @touchstart=${this.onTouchStart}
          @mousemove=${this.onMouseMove}
          @touchmove=${this.onTouchMove}
          @mouseup=${this.onMouseUp}
          @touchend=${this.onTouchEnd}
        ></div>
        <div class="interactive-track"></div>
        <div class="thumb"></div>
      </div>
      ${this.hasRightIcon?c`<obc-icon-button
              ?disabled=${this.disabled}
              aria-label=${this.incrementLabel}
              @click=${this.onIncreaseClick}
              variant="normal"
            >
              <slot name="icon-right"></slot>
            </obc-icon-button>`:null}
    `}},Ge.styles=M(Va),Ge);i([n({type:Number})],P.prototype,"value",void 0);i([n({type:Number})],P.prototype,"min",void 0);i([n({type:Number})],P.prototype,"max",void 0);i([n({type:Number})],P.prototype,"step",void 0);i([n({type:Number})],P.prototype,"stepClick",void 0);i([n({type:String})],P.prototype,"variant",void 0);i([n({type:Boolean})],P.prototype,"hasLeftIcon",void 0);i([n({type:Boolean})],P.prototype,"hasRightIcon",void 0);i([n({type:String})],P.prototype,"decrementLabel",void 0);i([n({type:String})],P.prototype,"incrementLabel",void 0);i([n({type:Boolean})],P.prototype,"allowSeeking",void 0);i([n({type:Number})],P.prototype,"seekingSpeed",void 0);i([n({type:Boolean})],P.prototype,"disabled",void 0);P=i([m("obc-slider")],P);var Za=w`* {
    -webkit-tap-highlight-color: transparent;
}

:host([popover]) {
    /* The browser pins a popover to all four edges and lets the automatic
       margins centre it. Unpinning drops it back where it would normally sit,
       for the consumer to position from. */
    inset: auto;
    margin: 0;

    padding: 0;
    border: none;
    background: none;
    color: inherit;

    /* The menus scroll their own content. */
    overflow: visible;

    /* The browser shrink-wraps a popover to its contents. */
    width: auto;
    height: auto;
  }

* {
  box-sizing: border-box;
}

.card {
  border-radius: 8px;
  background: var(--container-global-color, #fcfcfc);
  /* Shadow/Floating */
  box-shadow: var(--shadow-floating);
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 320px;
  user-select: none;
}

.card.tabbed {
  overflow: hidden;
}

.title-container {
  padding: var(--app-components-system-menu-margin-vertical)
    calc(
      var(--app-components-system-menu-margin-horizontal) +
        var(--app-components-system-menu-padding-horizontal)
    );
}

.title-container h3 {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-overline-font-weight);
    font-size: var(--global-typography-ui-overline-font-size);
    line-height: var(--global-typography-ui-overline-line-height);
    letter-spacing: var(--global-typography-ui-overline-letter-spacing);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-neutral-color, rgba(0, 0, 0, 0.59));
    margin: 0;
  }

.card.normal .palette .value-label-container {
  padding-top: 0 !important;
}

.content-container {
  padding: var(--app-components-system-menu-padding-vertical)
    var(--app-components-system-menu-margin-vertical);
}

.content-container.palette {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

.content-container.palette.without-link {
      padding-bottom: 24px;
    }

.content-container.palette .value-label-container {
      padding-bottom: 0 !important;
    }

.content-container .value-container {
    display: flex;
    padding: var(--app-components-system-menu-padding-vertical) 0;
    flex-direction: column;
    align-items: center;
    align-self: stretch;
  }

:is(.content-container .value-container) .value-label-container {
      display: flex;
      padding: var(--app-components-system-menu-padding-vertical) 0;
      justify-content: center;
      align-items: center;
      gap: var(--app-components-dimming-menu-label-spacing);
      align-self: stretch;
    }

:is(:is(.content-container .value-container) .value-label-container) .icon {
        width: var(--app-components-dimming-menu-icon-size);
        height: var(--app-components-dimming-menu-icon-size);
        color: var(--instrument-enhanced-secondary-color);
      }

:is(:is(.content-container .value-container) .value-label-container) .label-container {
        display: flex;
        align-items: baseline;
        font-family: var(--global-typography-font-family);
        font-weight: var(
    --global-typography-instrument-value-large-font-weight-active
  );
        font-size: var(--global-typography-instrument-value-large-font-size);
        line-height: var(--global-typography-instrument-value-large-line-height);
        letter-spacing: var(
    --global-typography-instrument-value-large-letter-spacing
  );
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
        transition: width 0.1s ease-in-out;
      }

:is(:is(:is(.content-container .value-container) .value-label-container) .label-container) .value {
          color: var(--element-active-color);
        }

:is(:is(:is(.content-container .value-container) .value-label-container) .label-container) .unit {
          font-family: var(--global-typography-font-family);
          font-size: var(--global-typography-instrument-label-font-size);
          line-height: var(--global-typography-instrument-label-line-height);
          font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
          color: var(--element-neutral-color);
        }

:is(.content-container .value-container) .value-slider-container {
      width: 100%;
    }

.content-container .icon-button-container {
    display: flex;
    flex-direction: row;
    padding: 0 var(--app-components-system-menu-padding-horizontal);
  }

:is(.content-container .icon-button-container) > obc-button {
      width: 100%;
      display: block;
      z-index: 1;
    }

.disabled:is(:is(.content-container .icon-button-container) > obc-button) {
        z-index: 0;
      }

:is(.content-container .icon-button-container) .btn-icon {
      color: var(--on-normal-neutral-color);
    }

:is(.content-container .icon-button-container) .disabled .btn-icon {
      color: var(--on-normal-disabled-color);
    }

.palette obc-button::part(visible-wrapper) {
  height: 100%;
}

.divider {
  height: 1px;
  align-self: stretch;
  background: var(--border-divider-color);
}

.footer {
  padding: var(--app-components-dimming-menu-padding-vertical)
    var(--app-components-dimming-menu-margin-horizontal);

  padding-top: calc(var(--app-components-dimming-menu-padding-vertical) - 1px);

  border-top: 1px solid var(--border-divider-color);
}

.footer obc-user-button {
    height: auto;
    width: auto;
  }
`,Oa=w`* {
  -webkit-tap-highlight-color: transparent;
}

label {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  height: var(--ui-components-toggle-switch-item-touch-target-size-two-story);
  padding: 0px var(--ui-components-toggle-switch-item-padding-horizontal);
  flex: 1 0 0;

  color: var(--element-active-color);
  cursor: pointer;
  user-select: none;
}

label.has-description .icon-label-container {
    display: flex;
    align-items: center;
    flex: 1 0 0;
  }

label .label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

label .description {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    color: var(--element-neutral-color);
    overflow: hidden;
  }

label .icon-label-container {
    display: flex;
    align-items: center;
    flex: 1 0 0;
  }

label .label-container {
    display: flex;
    padding: 0px var(--ui-components-toggle-switch-item-label-spacing);
    align-items: center;
    flex: 1 0 0;
  }

label.has-description .label-container {
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
  }

label .presenter {
    box-sizing: border-box;
    width: var(--ui-components-toggle-switch-selection-width);
    height: var(--ui-components-toggle-switch-selection-height);
    padding: 0px var(--ui-components-toggle-switch-selection-padding);
    flex-shrink: 0;
    border-radius: var(--ui-components-toggle-switch-item-border-radius);

    background: var(--indent-enabled-background-color, rgba(0, 0, 0, 0.05));
    border: solid 1px var(--element-inactive-color, rgba(0, 0, 0, 0.42));
    user-select: none;

    display: flex;
    position: relative;
    align-items: center;

    /* Add transition for smooth background and border color changes */
    transition:
      background-color 0.3s ease,
      border-color 0.3s ease,
      box-shadow 0.15s ease;
  }

:is(label .presenter):hover {
      background: var(--indent-hover-background-color, rgba(0, 0, 0, 0.1));
    }

:is(label .presenter):active {
      background: var(--indent-pressed-background-color, rgba(0, 0, 0, 0.16));
    }

:is(label .presenter):has(:focus-visible) {
      /* Remove the original border when focused */
      border: 1px solid transparent;

      /* Ensure the focus styling works with the proper border radius */
      border-radius: var(
        --global-border-radius-border-radius-round,
        var(--ui-components-toggle-switch-item-border-radius)
      );

      /* Create the double border effect with proper spacing */
      box-shadow: 
        /* Inner border (1px) */
        0 0 0 1px var(--container-global-color, #fff),
        /* Outer border (variable width) */ 0 0 0
          calc(1px + var(--global-size-spacing-border-weight-focusframe, 2px))
          var(--border-focus-color, #007bff);

      /* Remove default outline */
      outline: none;

      /* Ensure the element is positioned to accommodate the box-shadow */
      position: relative;
      z-index: 1;
    }

label.disabled * {
    color: var(--element-disabled-color);
    cursor: not-allowed;
  }

label.disabled {
    cursor: not-allowed;
  }

:is(label.disabled .presenter) {
  border-color: var(--disabled-enabled-border-color);
  background-color: var(--disabled-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--disabled-enabled-border-color);
  --base-background-color: var(--disabled-enabled-background-color);
}

:is(label.disabled .presenter):focus {
  outline: none;
}

.activated:is(label.disabled .presenter) {
  border-color: var(--disabled-activated-border-color);
  background-color: var(--disabled-activated-background-color);
  --base-border-color: var(--disabled-activated-border-color);
  --base-background-color: var(--disabled-activated-background-color);
}

@media (hover:hover) {

:is(label.disabled .presenter):hover {
    border-color: color-mix(in srgb, var(--disabled-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--disabled-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(label.disabled .presenter):active {
  border-color: var(--disabled-pressed-border-color);
  background-color: var(--disabled-pressed-background-color);
}

:is(label.disabled .presenter):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(label.disabled .presenter):disabled {
  border-color: var(--disabled-disabled-border-color);
  background-color: var(--disabled-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-disabled-disabled-color) !important;
}

.disabled:is(label.disabled .presenter) {
  border-color: var(--disabled-disabled-border-color);
  background-color: var(--disabled-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-disabled-disabled-color) !important;
}

label.disabled .knob {
      background-color: var(--element-disabled-color);
    }

label.checked .label {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-active-font-weight);
      font-size: var(--global-typography-ui-body-active-font-size);
      line-height: var(--global-typography-ui-body-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

:is(label.checked .presenter) {
  border-color: var(--selected-enabled-border-color);
  background-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--selected-enabled-border-color);
  --base-background-color: var(--selected-enabled-background-color);
}

:is(label.checked .presenter):focus {
  outline: none;
}

.activated:is(label.checked .presenter) {
  border-color: var(--selected-activated-border-color);
  background-color: var(--selected-activated-background-color);
  --base-border-color: var(--selected-activated-border-color);
  --base-background-color: var(--selected-activated-background-color);
}

@media (hover:hover) {

:is(label.checked .presenter):hover {
    border-color: color-mix(in srgb, var(--selected-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--selected-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(label.checked .presenter):active {
  border-color: var(--selected-pressed-border-color);
  background-color: var(--selected-pressed-background-color);
}

:is(label.checked .presenter):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(label.checked .presenter):disabled {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}

.disabled:is(label.checked .presenter) {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}

label.checked.disabled .presenter {
        border-color: var(--selected-disabled-border-color);
        background-color: var(--selected-disabled-background-color);
        cursor: not-allowed;
      }

label.checked.disabled .knob {
        background-color: var(--on-selected-disabled-color);
      }

.icon-container {
  width: var(--ui-components-toggle-switch-item-icon-size);
  height: var(--ui-components-toggle-switch-item-icon-size);
  color: var(--element-neutral-color);
}

.switch {
  padding: var(--global-size-spacing-border-weight-focusframe, 2px);
  overflow: visible;
}

input {
  position: absolute;
  height: var(--ui-components-toggle-switch-touch-target);
  width: var(--ui-components-toggle-switch-selection-width);
  top: 0;
  bottom: 0;
  right: -1px;
  left: -1px;
  opacity: 0;
  margin: auto;
  cursor: pointer;
}

.knob {
  width: var(--ui-components-toggle-switch-thumb-size);
  height: var(--ui-components-toggle-switch-thumb-size);
  flex-shrink: 0;
  fill: var(--on-selected-active-color);
  border-radius: 50%;

  background: var(--element-neutral-color, rgba(0, 0, 0, 0.59));

  /* Add transition for smooth knob movement and color change */
  transition:
    transform 0.3s ease,
    background-color 0.3s ease;
}

.checked .knob {
    background: var(--on-selected-active-color, #fff);
    /* Move knob to the right edge, matching the original flex-end position */
    transform: translateX(
      calc(
        var(--ui-components-toggle-switch-selection-width) -
          var(--ui-components-toggle-switch-thumb-size) -
          (2 * var(--ui-components-toggle-switch-selection-padding))
      )
    );
  }

.bottom-divider {
  width: 100%;
  height: 1px;
  position: absolute;
  bottom: -1px;
  border-radius: 1px;
  background: var(--border-divider-color);
}
`,We,q=(We=class extends g{constructor(...e){super(...e),this.label="Label",this.checked=!1,this.disabled=!1,this.hasDescription=!1,this.description="",this.hasBottomDivider=!1,this.hasIcon=!1,this.externalControl=!1}_tryChange(e){if(this.disabled){e.preventDefault();return}const t=!this.checked;this._userSelectedChecked=t,this.externalControl||(this.checked=t),e.stopPropagation(),this.dispatchEvent(new CustomEvent("input",{detail:{checked:t}})),this.externalControl&&(e.target.checked=this.checked)}_fireChangeEvent(e){if(this.disabled){e.preventDefault();return}this.dispatchEvent(new CustomEvent("change",{detail:{checked:this._userSelectedChecked??this.checked}}))}render(){return c`
      <label
        class=${A({checked:this.checked,disabled:this.disabled,"has-description":this.hasDescription})}
      >
        <div class="icon-label-container">
          ${this.hasIcon?c`<div class="icon-container">
                  <slot name="icon"></slot>
                </div>`:b}
          <div class="label-container">
            <span class="label">${this.label}</span>
            ${this.hasDescription?c`<span class="description">${this.description}</span>`:b}
          </div>
        </div>
        <div class="switch">
          <div class="presenter ${A({checked:this.checked})}">
            <div class="knob"></div>
            <input
              type="checkbox"
              .checked=${this.checked}
              ?disabled=${this.disabled}
              @input=${this._tryChange}
              @change=${this._fireChangeEvent}
            />
          </div>
        </div>
        ${this.hasBottomDivider?c`<div class="bottom-divider"></div>`:b}
      </label>
    `}},We.styles=M(Oa),We);i([n({type:String})],q.prototype,"label",void 0);i([n({type:Boolean})],q.prototype,"checked",void 0);i([n({type:Boolean})],q.prototype,"disabled",void 0);i([n({type:Boolean})],q.prototype,"hasDescription",void 0);i([n({type:String})],q.prototype,"description",void 0);i([n({type:Boolean})],q.prototype,"hasBottomDivider",void 0);i([n({type:Boolean})],q.prototype,"hasIcon",void 0);i([n({type:Boolean})],q.prototype,"externalControl",void 0);q=i([m("obc-toggle-switch")],q);var Da=w`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  flex: 1;
}

.wrapper {
  height: var(--ui-components-button-touch-target-size);
  width: 100%;
  min-width: var(--ui-components-toggle-button-touch-target-size);
  min-height: var(
    --ui-components-toggle-button-toggle-button-item-touch-target-size
  );
  user-select: none;
  padding: 0;
  background: transparent;
  display: flex;
  appearance: none;
  border: none;
  align-items: center;
  justify-content: center;
  position: relative;
}

.wrapper {
  cursor: pointer;
}

.wrapper:focus {
  outline: none;
}

.wrapper .visible-wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.activated .visible-wrapper {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:active .visible-wrapper {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper:disabled {
  cursor: not-allowed;
}

.wrapper.disabled {
  cursor: not-allowed;
}

.wrapper.activated .visible-wrapper {
      background-color: var(--flat-pressed-background-color);
      border-color: var(--flat-pressed-border-color);
    }

.wrapper.type-flat {
    border: none;
  }

.wrapper.hug-text:not(.icon-text-under) .visible-wrapper {
    width: fit-content;
  }

.wrapper.large:not(.icon-text-under) .visible-wrapper {
    height: 100%;
  }

.visible-wrapper {
  box-sizing: border-box;
  display: flex;
  height: var(--ui-components-toggle-button-toggle-button-item-visual-size);
  min-width: var(
    --ui-components-toggle-button-icon-toggle-button-horizontal-item-touch-target-size
  );
  padding: 0px calc(var(--ui-components-check-button-padding-horizontal) * 2);
  border-radius: var(
    --ui-components-toggle-button-toggle-button-item-border-radius
  );
  width: 100%;
  position: relative;
  align-items: center;
  justify-content: center;
}

.icon {
  color: var(--on-flat-neutral-color);
  width: var(--ui-components-toggle-button-toggle-button-item-icon-size);
  height: var(--ui-components-toggle-button-toggle-button-item-icon-size);
}

.label {
  text-wrap: nowrap;
}

.label-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.wrapper.inline-label .label {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-flat-active-color);
  padding: 0px
    var(--ui-components-toggle-button-toggle-button-item-label-spacing, 8px);
}

:is(.wrapper.selected.type-regular .visible-wrapper) {
  border-color: var(--selected-enabled-border-color);
  background-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--selected-enabled-border-color);
  --base-background-color: var(--selected-enabled-background-color);
}

:is(.wrapper.selected.type-regular .visible-wrapper):focus {
  outline: none;
}

.activated:is(.wrapper.selected.type-regular .visible-wrapper) {
  border-color: var(--selected-activated-border-color);
  background-color: var(--selected-activated-background-color);
  --base-border-color: var(--selected-activated-border-color);
  --base-background-color: var(--selected-activated-background-color);
}

@media (hover:hover) {

:is(.wrapper.selected.type-regular .visible-wrapper):hover {
    border-color: color-mix(in srgb, var(--selected-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--selected-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(.wrapper.selected.type-regular .visible-wrapper):active {
  border-color: var(--selected-pressed-border-color);
  background-color: var(--selected-pressed-background-color);
}

:is(.wrapper.selected.type-regular .visible-wrapper):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(.wrapper.selected.type-regular .visible-wrapper):disabled {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}

.disabled:is(.wrapper.selected.type-regular .visible-wrapper) {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}

.wrapper.selected.type-regular .icon {
    color: var(--on-selected-active-color);
  }

.wrapper.selected.type-regular .label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-active-font-weight);
    font-size: var(--global-typography-ui-label-active-font-size);
    line-height: var(--global-typography-ui-label-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

.wrapper.selected.type-regular.inline-label .label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-active-font-weight);
    font-size: var(--global-typography-ui-body-active-font-size);
    line-height: var(--global-typography-ui-body-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--on-selected-active-color);
  }

.wrapper.selected.type-regular.disabled .visible-wrapper {
      border-color: var(--selected-disabled-border-color);
      background-color: var(--selected-disabled-background-color);
      cursor: not-allowed;
    }

.wrapper.selected.type-regular.disabled .icon,.wrapper.selected.type-regular.disabled.inline-label .label {
      color: var(--on-selected-disabled-color);
    }

.wrapper.selected.type-regular.disabled .label {
      color: var(--on-flat-disabled-color);
    }

:is(.wrapper.selected.type-flat .visible-wrapper) {
  border-color: var(--amplified-enabled-border-color);
  background-color: var(--amplified-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--amplified-enabled-border-color);
  --base-background-color: var(--amplified-enabled-background-color);
}

:is(.wrapper.selected.type-flat .visible-wrapper):focus {
  outline: none;
}

.activated:is(.wrapper.selected.type-flat .visible-wrapper) {
  border-color: var(--amplified-activated-border-color);
  background-color: var(--amplified-activated-background-color);
  --base-border-color: var(--amplified-activated-border-color);
  --base-background-color: var(--amplified-activated-background-color);
}

@media (hover:hover) {

:is(.wrapper.selected.type-flat .visible-wrapper):hover {
    border-color: color-mix(in srgb, var(--amplified-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--amplified-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(.wrapper.selected.type-flat .visible-wrapper):active {
  border-color: var(--amplified-pressed-border-color);
  background-color: var(--amplified-pressed-background-color);
}

:is(.wrapper.selected.type-flat .visible-wrapper):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(.wrapper.selected.type-flat .visible-wrapper):disabled {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.disabled:is(.wrapper.selected.type-flat .visible-wrapper) {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.wrapper.selected.type-flat .icon {
    color: var(--on-amplified-active-color);
  }

.wrapper.selected.type-flat .label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-active-font-weight);
    font-size: var(--global-typography-ui-label-active-font-size);
    line-height: var(--global-typography-ui-label-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--on-amplified-active-color);
  }

.wrapper.selected.type-flat.inline-label .label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-active-font-weight);
    font-size: var(--global-typography-ui-body-active-font-size);
    line-height: var(--global-typography-ui-body-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--on-amplified-active-color);
  }

.wrapper.selected.type-flat.disabled .visible-wrapper {
      border-color: var(--amplified-disabled-border-color);
      background-color: var(--amplified-disabled-background-color);
      cursor: not-allowed;
    }

.wrapper.selected.type-flat.disabled .icon,.wrapper.selected.type-flat.disabled .label,.wrapper.selected.type-flat.disabled.inline-label .label {
      color: var(--on-amplified-disabled-color);
    }

:is(.wrapper.selected.type-normal .visible-wrapper) {
  border-color: var(--normal-enabled-border-color);
  background-color: var(--normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--normal-enabled-border-color);
  --base-background-color: var(--normal-enabled-background-color);
}

:is(.wrapper.selected.type-normal .visible-wrapper):focus {
  outline: none;
}

.activated:is(.wrapper.selected.type-normal .visible-wrapper) {
  border-color: var(--normal-activated-border-color);
  background-color: var(--normal-activated-background-color);
  --base-border-color: var(--normal-activated-border-color);
  --base-background-color: var(--normal-activated-background-color);
}

@media (hover:hover) {

:is(.wrapper.selected.type-normal .visible-wrapper):hover {
    border-color: color-mix(in srgb, var(--normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(.wrapper.selected.type-normal .visible-wrapper):active {
  border-color: var(--normal-pressed-border-color);
  background-color: var(--normal-pressed-background-color);
}

:is(.wrapper.selected.type-normal .visible-wrapper):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(.wrapper.selected.type-normal .visible-wrapper):disabled {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.disabled:is(.wrapper.selected.type-normal .visible-wrapper) {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.wrapper.selected.type-normal .icon {
    color: var(--on-normal-neutral-color);
  }

.wrapper.selected.type-normal .label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-active-font-weight);
    font-size: var(--global-typography-ui-label-active-font-size);
    line-height: var(--global-typography-ui-label-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--on-normal-active-color);
  }

.wrapper.selected.type-normal.inline-label .label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-active-font-weight);
    font-size: var(--global-typography-ui-body-active-font-size);
    line-height: var(--global-typography-ui-body-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--on-normal-active-color);
  }

.wrapper.selected.type-normal.disabled .visible-wrapper {
      border-color: var(--normal-disabled-border-color);
      background-color: var(--normal-disabled-background-color);
      cursor: not-allowed;
    }

.wrapper.selected.type-normal.disabled .icon,.wrapper.selected.type-normal.disabled .label,.wrapper.selected.type-normal.disabled.inline-label .label {
      color: var(--on-normal-disabled-color);
    }

.wrapper.selected.icon-text-under .label {
  color: var(--element-active-color);
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-active-font-weight);
  font-size: var(--global-typography-ui-label-active-font-size);
  line-height: var(--global-typography-ui-label-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.wrapper.icon-text-under {
  align-items: flex-start;
  justify-content: flex-start;
  flex-direction: column;
  padding-top: 0;
  height: auto;
  min-height: var(--ui-components-button-touch-target-size);
}

.wrapper.icon-text-under .visible-wrapper {
  margin-top: 0;
  height: var(--ui-components-toggle-button-toggle-button-item-visual-size);
}

.wrapper.icon-text-under .label-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.wrapper.icon-text-under .label {
  color: var(--element-active-color, #1a1a1a);
  text-align: center;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-font-weight);
  font-size: var(--global-typography-ui-label-font-size);
  line-height: var(--global-typography-ui-label-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.wrapper.disabled {
  cursor: not-allowed;
}

.wrapper.disabled .visible-wrapper {
    cursor: not-allowed;
  }

.wrapper.disabled .icon,.wrapper.disabled .label,.wrapper.disabled.inline-label .label,.wrapper.disabled.icon-text-under .label {
    color: var(--on-flat-disabled-color);
  }
`,mo=(function(o){return o.icon="icon",o.text="text",o.iconTextUnder="icon-text-under",o.iconText="text-icon",o})({}),$t=(function(o){return o.flat="flat",o.regular="regular",o.normal="normal",o})({}),Ke,N=(Ke=class extends g{constructor(...e){super(...e),this.value="value",this.selected=!1,this.activated=!1,this.type="text",this.variant="regular",this.hugText=!1,this.showDivider=!0,this.disabled=!1,this.large=!1,this.focusable=!0}focus(e){this.shadowRoot?.querySelector("button")?.focus(e)}onClick(e){if(this.disabled){e.preventDefault();return}this.selected||this.dispatchEvent(new CustomEvent("selected",{detail:{value:this.value}}))}render(){const e=this.type==="text"||this.type==="text-icon",t=this.type!=="text",r=this.type!=="icon",a=this.type==="icon-text-under";return c`
      <button
        class=${A({wrapper:!0,selected:this.selected,"inline-label":e,"type-flat":this.variant==="flat","type-regular":this.variant==="regular","type-normal":this.variant==="normal","icon-text-under":a,"hug-text":this.hugText,disabled:this.disabled,activated:this.activated,large:this.large})}
        ?disabled=${this.disabled}
        role="radio"
        aria-checked=${this.selected}
        tabindex=${this.focusable?0:-1}
        @click=${this.onClick}
      >
        <div class="visible-wrapper" part="visible-wrapper">
          ${t?c`<div class="icon" part="icon">
                  <slot name="icon"></slot>
                </div>`:""}
          ${r&&!a?c`<div class="label"><slot></slot></div>`:""}
        </div>
        ${r&&a?c`<div class="label-container">
                <div class="label"><slot></slot></div>
              </div>`:""}
      </button>
    `}},Ke.styles=M(Da),Ke);i([n({type:String})],N.prototype,"value",void 0);i([n({type:Boolean,reflect:!0})],N.prototype,"selected",void 0);i([n({type:Boolean,reflect:!0})],N.prototype,"activated",void 0);i([n({type:String})],N.prototype,"type",void 0);i([n({type:String})],N.prototype,"variant",void 0);i([n({type:Boolean})],N.prototype,"hugText",void 0);i([n({type:Boolean,reflect:!0})],N.prototype,"showDivider",void 0);i([n({type:Boolean,reflect:!0})],N.prototype,"disabled",void 0);i([n({type:Boolean,reflect:!0})],N.prototype,"large",void 0);i([n({type:Boolean,attribute:!1})],N.prototype,"focusable",void 0);N=i([m("obc-toggle-button-option")],N);var Ra=w`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  isolation: isolate;
}

.outer-wrapper {
  box-sizing: border-box;
  width: 100%;
  display: flex;
  align-items: center;
  min-height: var(--ui-components-toggle-button-touch-target-size);
}

.outer-wrapper.hug-text {
    width: fit-content;
  }

.outer-wrapper.icon-text-under .wrapper {
    height: var(--ui-components-toggle-button-toggle-button-item-visual-size);
    align-items: flex-start;
  }

.outer-wrapper.disabled .wrapper {
    background-color: var(--indent-disabled-background-color);
    border-color: var(--indent-disabled-border-color);
  }

.outer-wrapper.large:not(.icon-text-under) .wrapper {
    height: 100%;
  }

.wrapper {
  box-sizing: border-box;
  display: flex;
  position: relative;
  align-items: center;
  height: var(--ui-components-toggle-button-toggle-button-item-visual-size);
  outline: 1px solid var(--indent-enabled-border-color);
  outline-offset: -1px;
  width: 100%;
  background: var(--indent-enabled-background-color);
  flex-shrink: 0;
  border-radius: var(--ui-components-toggle-button-border-radius);
}

.outer-wrapper.flat .wrapper {
  background: none;
  outline: none;
  border: none;
}

.outer-wrapper ::slotted(*:not(:first-child):not([selected]))::before {
    box-sizing: border-box;
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    margin-left: -0.5px;
    margin-top: auto;
    margin-bottom: auto;
    z-index: -1;
    display: block;
    width: 1px;
    border-radius: 1px;
    background: var(--border-divider-color);
    height: var(--ui-components-divider-height-small);
    fill: var(--border-divider-color);
  }

.outer-wrapper.icon-text-under {
  padding: 0;
  align-items: flex-start;
}

::slotted(:not([showdivider]))::before {
  content: none !important;
}

.wrapper ::slotted(*) {
  flex: 1;
}
`,Ye,R=(Ye=class extends g{constructor(...e){super(...e),this.value="",this.type=mo.text,this.variant=$t.regular,this.hugText=!1,this.externalControl=!1,this.allowEmptySelection=!1,this.disabled=!1,this.large=!1,this.ariaLabel=null,this.navigator=new kr({items:()=>Array.from(this.options),isDisabled:t=>t.disabled,preferred:()=>this.getOptionByValue(this.value)??void 0,setFocusable:(t,r)=>{t.focusable=r},focusItem:t=>{this.externalControl||t.focus()}},{orientation:"both"}),this._originalDisabledStates=new Map}handleKeydown(e){const t=this.navigator.activeItem;if(!this.navigator.handleKeydown(e))return;e.preventDefault();const r=this.navigator.activeItem;r&&(this.externalControl?(this.requestOption(r.value),t&&this.navigator.setActive(t,!1)):this.updateSelection(r.value,!0,!0))}hasAnyEnabledOption(){return this.disabled?!1:Array.from(this.options).some(e=>!e.disabled)}canSelectOption(e){if(this.disabled)return!1;const t=this.getOptionByValue(e);return t!==null&&!t.disabled}getOptionByValue(e){return Array.from(this.options).find(t=>t.value===e)||null}getFirstSelectableOption(){return this.disabled?null:Array.from(this.options).find(e=>!e.disabled)||null}updateSelection(e,t=!0,r=!1){const a=this.value;if(!this.hasAnyEnabledOption()){this.options.forEach(l=>{l.selected=l.value===this.value}),this.setNoDivider();return}if(!this.canSelectOption(e)){if(this.value&&this.getOptionByValue(this.value)){this.options.forEach(l=>{l.selected=l.value===this.value}),this.setNoDivider();return}this.allowEmptySelection?e="":e=this.getFirstSelectableOption()?.value||""}this.value=e,this.options.forEach(l=>{l.selected=l.value===e}),this.setNoDivider(),t&&a!==e&&this.dispatchEvent(new CustomEvent("value",{detail:{value:e,previousValue:a}})),r&&a!==e&&this.dispatchEvent(new CustomEvent("change",{detail:{value:e}}))}updateActivated(e){e?this.options.forEach(t=>{t.activated=t.value===e}):this.options.forEach(t=>{t.activated=!1})}setNoDivider(){const e=Array.from(this.options).findIndex(r=>r.selected);if(this.options.forEach(r=>{r.showDivider=!0}),e===-1)return;const t=this.options[e+1];t&&(t.showDivider=!1)}firstUpdated(e){super.firstUpdated(e);const t=Array.from(this.options).map(a=>a.value),r=new Set(t);if(t.length!==r.size&&console.warn("Toggle button group has duplicate values. This may cause unexpected behavior."),this.options.forEach(a=>{this._originalDisabledStates.set(a,a.hasAttribute("disabled")),a.addEventListener("selected",l=>this.handleOptionClick(l)),new MutationObserver(l=>{l.forEach(s=>{s.attributeName==="disabled"&&!a.hasAttribute("data-group-disabled")&&(this._originalDisabledStates.set(a,a.hasAttribute("disabled")),this.handleOptionDisabledChange())})}).observe(a,{attributes:!0,attributeFilter:["disabled"]}),a.type=this.type,a.variant=this.variant,a.hugText=this.hugText,a.large=this.large,this.disabled&&(a.setAttribute("data-group-disabled","true"),a.disabled=!0)}),!this.value||!this.getOptionByValue(this.value))if(this.allowEmptySelection)this.updateSelection("",!1);else{const a=this.getFirstSelectableOption();a&&this.updateSelection(a.value,!1)}else this.updateSelection(this.value,!1);this.activated&&this.updateActivated(this.activated)}handleOptionDisabledChange(){if(this.getOptionByValue(this.value)?.disabled&&this.hasAnyEnabledOption()){if(this.allowEmptySelection){this.updateSelection("");return}const e=this.getFirstSelectableOption();e&&this.updateSelection(e.value)}}handleOptionClick(e){const{value:t}=e.detail;this.externalControl?this.requestOption(t):this.updateSelection(t,!0,!0)}requestOption(e){this.dispatchEvent(new CustomEvent("value",{detail:{value:e,previousValue:this.value}})),this.dispatchEvent(new CustomEvent("change",{detail:{value:e}}))}willUpdate(e){e.has("value")&&this.updateSelection(this.value),e.has("activated")&&this.updateActivated(this.activated),(e.has("type")||e.has("variant")||e.has("hugText")||e.has("large"))&&this.options.forEach(t=>{t.type=this.type,t.variant=this.variant,t.hugText=this.hugText,t.large=this.large}),e.has("disabled")&&this.options.forEach(t=>{this.disabled?(t.setAttribute("data-group-disabled","true"),t.disabled=!0):(t.removeAttribute("data-group-disabled"),t.disabled=this._originalDisabledStates.get(t)||!1)})}updated(e){if(super.updated(e),this.navigator.refresh(),e.has("value")){const t=this.getOptionByValue(this.value);t&&!t.disabled&&(this.navigator.setActive(t,!1),this.matches(":focus-within")&&t.focus())}if(this.getOptionByValue(this.value)?.disabled&&this.hasAnyEnabledOption()){if(this.allowEmptySelection){this.updateSelection("");return}const t=this.getFirstSelectableOption();t&&this.updateSelection(t.value)}}render(){const e={"outer-wrapper":!0,flat:this.variant===$t.flat,regular:this.variant===$t.regular,"hug-text":this.hugText,"icon-text-under":this.type===mo.iconTextUnder,disabled:this.disabled,large:this.large};return c`
      <div
        class=${A(e)}
        role="radiogroup"
        aria-label=${T(this.ariaLabel??void 0)}
        @keydown=${this.handleKeydown}
        @focusin=${t=>this.navigator.handleFocusin(t)}
      >
        <div class="wrapper">
          <slot @slotchange=${()=>this.navigator.refresh()}></slot>
        </div>
      </div>
    `}},Ye.styles=M(Ra),Ye);i([n({type:String})],R.prototype,"value",void 0);i([n({type:String})],R.prototype,"activated",void 0);i([n({type:String})],R.prototype,"type",void 0);i([n({type:String})],R.prototype,"variant",void 0);i([n({type:Boolean})],R.prototype,"hugText",void 0);i([n({type:Boolean})],R.prototype,"externalControl",void 0);i([n({type:Boolean})],R.prototype,"allowEmptySelection",void 0);i([n({type:Boolean,reflect:!0})],R.prototype,"disabled",void 0);i([n({type:Boolean,reflect:!0})],R.prototype,"large",void 0);i([n({type:String,attribute:"aria-label"})],R.prototype,"ariaLabel",void 0);i([ra({selector:"obc-toggle-button-option"})],R.prototype,"options",void 0);R=i([m("obc-toggle-button-group")],R);var Na=w`* {
  -webkit-tap-highlight-color: transparent;
}
.wrapper {
  display: flex;
  user-select: none;
  padding: 8px;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  flex: 1 0 0;
}
.wrapper.style-fullwidth {
    width: 100%;
  }
.wrapper.style-compact {
    width: fit-content;
  }
.wrapper .content-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    align-self: stretch;
    align-items: center;
    gap: var(--menu-navigation-components-page-indicator-indicator-spacing);
  }
.wrapper .dot {
    width: var(--menu-navigation-components-page-indicator-indicator-size);
    height: var(--menu-navigation-components-page-indicator-indicator-size);
    border-radius: 50%;
  }
.wrapper .dot.state-inactive {
    fill: var(--indent-enabled-background-color);
    background-color: var(--indent-enabled-background-color);
  }
.wrapper .dot.state-active {
    background-color: var(--instrument-enhanced-secondary-color);
    fill: var(--instrument-enhanced-secondary-color);
  }
`,Xe,ft=(Xe=class extends g{constructor(...e){super(...e),this.totalSteps=5,this.currentStep=1,this.fullwidth=!1}get validCurrentStep(){return Ht(this.currentStep,1,Math.max(1,this.totalSteps))}get validTotalSteps(){return Math.max(1,this.totalSteps)}renderDots(){const e=[];for(let t=0;t<this.validTotalSteps;t++)e.push(c`
        <div
          class=${A({dot:!0,"state-active":t===this.validCurrentStep-1,"state-inactive":t!==this.validCurrentStep-1})}
        ></div>
      `);return e}render(){return c`
      <div
        class=${A({wrapper:!0,"style-fullwidth":this.fullwidth,"style-compact":!this.fullwidth})}
      >
        <div class="content-container">${this.renderDots()}</div>
      </div>
    `}},Xe.styles=M(Na),Xe);i([n({type:Number})],ft.prototype,"totalSteps",void 0);i([n({type:Number})],ft.prototype,"currentStep",void 0);i([n({type:Boolean})],ft.prototype,"fullwidth",void 0);ft=i([m("obc-progress-indicator-dots")],ft);var Qe,wo=(Qe=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M11 7H13V11H17V13H13V17H11V13H7V11H11V7Z" fill="currentColor"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M1.61214 10.516L10.516 1.61214C11.3322 0.795953 12.6678 0.795953 13.484 1.61214L22.3879 10.516C23.204 11.3322 23.204 12.6678 22.3879 13.484L13.484 22.3879C12.6678 23.204 11.3322 23.204 10.516 22.3879L1.61214 13.484C0.795953 12.6678 0.795953 11.3322 1.61214 10.516ZM12 3L3 12L12 21L21 12L12 3Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11 7H13V11H17V13H13V17H11V13H7V11H11V7Z" style="fill: var(--element-active-color)"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M1.61214 10.516L10.516 1.61214C11.3322 0.795953 12.6678 0.795953 13.484 1.61214L22.3879 10.516C23.204 11.3322 23.204 12.6678 22.3879 13.484L13.484 22.3879C12.6678 23.204 11.3322 23.204 10.516 22.3879L1.61214 13.484C0.795953 12.6678 0.795953 11.3322 1.61214 10.516ZM12 3L3 12L12 21L21 12L12 3Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Qe.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Qe);i([n({type:Boolean})],wo.prototype,"useCssColor",void 0);wo=i([m("obi-placeholder")],wo);var Je,yo=(Je=class extends g{constructor(...e){super(...e),this.useCssColor=!1,this.icon=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
<path d="M13 13H19V11H13V5H11V11H5V13H11V19H13V13Z" fill="currentColor"/>
</svg>
`,this.iconCss=v`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13 13H19V11H13V5H11V11H5V13H11V19H13V13Z" style="fill: var(--element-active-color)"/>
</svg>
`}render(){return c`
      <div class="wrapper">${this.useCssColor?this.iconCss:this.icon}</div>
    `}},Je.styles=w`
    .wrapper {
      height: 100%;
      width: 100%;
      line-height: 0;
    }
    .wrapper > * {
      height: 100%;
      width: 100%;
    }
  `,Je);i([n({type:Boolean})],yo.prototype,"useCssColor",void 0);yo=i([m("obi-up-iec")],yo);var Ua=w`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  flex: 1;
  width: 100%;
}

.wrapper {
  display: flex;
  align-items: center;
  flex-direction: row;
  width: 100%;
}

.tabs {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  min-width: 0; /* the tabs shrink below their 240px basis, as they did as direct children of .wrapper */
}

.tabs.hug {
  flex: 0 1 auto; /* hugging tabs keep the add button right after the last tab */
}

.add-new-tab {
  flex-shrink: 0;
  box-shadow:
    -1px 0 0 0 var(--border-outline-color),
    0 1px 0 0 var(--border-outline-color);
}

.wrapper obc-tab-item:not([checked]) {
  box-shadow: 0 1px 0 0 var(--border-divider-color);
  background-color: var(--container-section-color);
}

.wrapper obc-icon-button {
  background-color: var(--container-section-color);
}
`,ja=w`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: flex;
  flex: 1 1 240px;
  min-width: 0;
  box-sizing: border-box;
}

:host([hug]) {
  flex: none;
  width: fit-content;
}

.wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper:focus {
  outline: none;
}

.wrapper.activated {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:active {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper:focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper {
  user-select: none;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--menu-navigation-components-tab-item-touch-target-size);
  user-select: none;
  box-sizing: border-box;
  width: 100%;
  border: none;
  padding-left: var(--menu-navigation-components-tab-item-padding-horizontal);
  padding-right: var(--menu-navigation-components-tab-item-padding-horizontal);
}

.wrapper.hug:not(.has-close) {
    padding-left: var(--menu-navigation-components-tab-item-padding-horizontal);
    padding-right: var(
      --menu-navigation-components-tab-item-padding-horizontal
    );
  }

.wrapper.has-close {
    padding-right: 0;
    padding-left: var(--menu-navigation-components-tab-item-padding-horizontal);
  }

.wrapper.center-content .content {
    justify-content: center;
  }

.wrapper.center-content .text-content {
    flex: 0 1 auto;
  }

.wrapper.center-content .title,.wrapper.center-content .subtitle {
    text-align: center;
  }

.wrapper.hug {
    width: fit-content;
    min-width: 140px;
  }

.wrapper.disabled .title,.wrapper.disabled .subtitle,.wrapper.disabled .leading-icon {
    color: var(--on-flat-disabled-color);
  }

.wrapper .badges {
    display: flex;
    align-items: center;
    gap: 4px;
    position: relative;
  }

.wrapper .badge {
    position: relative;
  }

.wrapper:not(.hug) .badges {
    right: 0;
  }

.wrapper .content {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    position: relative;
    min-width: 0;
    width: 100%;
  }

.wrapper .text-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
  }

.wrapper .leading-icon {
    width: var(--menu-navigation-components-tab-item-icon-size);
    height: var(--menu-navigation-components-tab-item-icon-size);
    color: var(--on-flat-neutral-color);
    flex-shrink: 0;
  }

.wrapper .title,.wrapper .subtitle {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
    padding: 0 var(--menu-navigation-components-tab-item-label-spacing);
    color: var(--on-flat-neutral-color);
  }

.wrapper .subtitle {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

.wrapper .divider {
    width: 1px;
    height: var(--menu-navigation-components-tab-action-button-divider-height);
    flex-shrink: 0;
    color: var(--border-divider-color);
    fill: var(--border-divider-color);
    background-color: var(--border-divider-color);
    position: absolute;
  }

.wrapper.has-divider::before {
    content: "";
    position: absolute;
    left: 0;
    width: 1px;
    height: var(--menu-navigation-components-tab-action-button-divider-height);
    background: var(--border-divider-color);
  }

.wrapper.hug.has-close .content {
    flex: 1;
    justify-content: flex-start;
  }

:host([checked]) .wrapper {
  background: var(--container-global-color);
  border-right: 1px solid var(--border-divider-color);
  border-left: 1px solid var(--border-divider-color);
  border-color: var(--border-divider-color);
}

:is(:host([checked]) .wrapper) .leading-icon {
    color: var(--instrument-enhanced-secondary-color);
  }

.disabled:is(:host([checked]) .wrapper) .leading-icon {
    color: var(--on-flat-disabled-color);
  }

:is(:host([checked]) .wrapper) .title {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-active-font-weight);
    font-size: var(--global-typography-ui-body-active-font-size);
    line-height: var(--global-typography-ui-body-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }
`,et,z=(et=class extends g{constructor(...e){super(...e),this.hug=!1,this.centerContent=!1,this.checked=!1,this.hasClose=!1,this.hasLeadingIcon=!1,this.hasTitle=!1,this.hasDivider=!1,this.badges=[],this.hasBadge=!1,this.icon="placeholder",this.title="Tab title",this.showSubtitle=!1,this.subtitle="",this.disabled=!1,this.focusable=!0,this.panel=null,this.badgeType=xt.regular,this.badgeSize=kt.regular,this.badgeShowNumber=!0,this.badgeCount=0,this.showLeadingBadgeIcon=!1}handleClick(e){if(this.disabled){e.preventDefault();return}const t=new CustomEvent("tab-click",{detail:{title:this.title},bubbles:!0,composed:!0});this.dispatchEvent(t)}handleClose(e){e.stopPropagation();const t=new CustomEvent("tab-close",{detail:{title:this.title},bubbles:!0,composed:!0});this.dispatchEvent(t)}focus(e){this.shadowRoot?.querySelector(".wrapper")?.focus(e)}handleKeyDown(e){const t=this.shadowRoot?.querySelector(".close-button");if(!(t&&e.composedPath().includes(t))){if(e.key==="Delete"){this.hasClose&&!this.disabled&&(e.preventDefault(),this.handleClose(e));return}(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.handleClick(e))}}updated(e){if(e.has("panel")){const t=this.shadowRoot?.querySelector('[role="tab"]');t&&(t.ariaControlsElements=this.panel?[this.panel]:null)}}get effectiveBadges(){return this.badges.length>0?this.badges:this.hasBadge?[{type:this.badgeType||xt.regular,size:this.badgeSize||kt.regular,count:this.badgeShowNumber?this.badgeCount:void 0,showIcon:this.showLeadingBadgeIcon,iconSlotName:this.showLeadingBadgeIcon?"badge-icon":void 0}]:[]}renderBadge(e){return c`
      <obc-badge
        class="badge"
        .number=${e.count??0}
        .type=${e.type||xt.regular}
        .size=${e.size||kt.regular}
        .showNumber=${e.count!==void 0}
        .showIcon=${e.showIcon??!1}
      >
        ${e.iconSlotName?c`<slot name=${e.iconSlotName} slot="badge-icon"></slot>`:b}
      </obc-badge>
    `}render(){const e=this.effectiveBadges,t=e.length>0,r={wrapper:!0,hug:this.hug,"has-close":this.hasClose,"has-leading-icon":this.hasLeadingIcon,"has-title":this.hasTitle,"has-divider":this.hasDivider&&!this.checked,"has-badge":t,"has-subtitle":this.showSubtitle,disabled:this.disabled,"center-content":this.centerContent};return c`
      <div
        class=${A(r)}
        role="tab"
        aria-selected=${this.checked}
        aria-disabled=${T(this.disabled?"true":void 0)}
        aria-keyshortcuts=${T(this.hasClose&&!this.disabled?"Delete":void 0)}
        tabindex=${this.disabled?-1:this.focusable?0:-1}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="content">
          ${this.hasLeadingIcon?c`
                  <div class="leading-icon">
                    <slot name="leading-icon"></slot>
                  </div>
                `:b}
          ${this.hasTitle?c`
                  <div class="text-content">
                    <div class="title">
                      <slot name="title">${this.title}</slot>
                    </div>
                    ${this.showSubtitle&&this.subtitle?c`<div class="subtitle">${this.subtitle}</div>`:b}
                  </div>
                `:b}
          ${this.centerContent&&t?c`<div class="badges">
                  ${e.map(a=>this.renderBadge(a))}
                </div>`:b}
        </div>
        ${!this.centerContent&&t?c`<div class="badges">
                ${e.map(a=>this.renderBadge(a))}
              </div>`:b}
        ${this.hasClose?c`
                <obc-icon-button
                  class="close-button"
                  variant="flat"
                  @click=${this.handleClose}
                  aria-label="Close tab"
                  .focusable=${!1}
                  .disabled=${this.disabled}
                  ><obi-close-google></obi-close-google
                ></obc-icon-button>
              `:b}
      </div>
    `}},et.styles=M(ja),et);i([n({type:Boolean,reflect:!0})],z.prototype,"hug",void 0);i([n({type:Boolean})],z.prototype,"centerContent",void 0);i([n({type:Boolean,reflect:!0})],z.prototype,"checked",void 0);i([n({type:Boolean,attribute:"has-close"})],z.prototype,"hasClose",void 0);i([n({type:Boolean,attribute:"has-leading-icon"})],z.prototype,"hasLeadingIcon",void 0);i([n({type:Boolean,attribute:"has-title"})],z.prototype,"hasTitle",void 0);i([n({type:Boolean,attribute:"has-divider"})],z.prototype,"hasDivider",void 0);i([n({type:Array,attribute:!1})],z.prototype,"badges",void 0);i([n({type:Boolean,attribute:"has-badge"})],z.prototype,"hasBadge",void 0);i([n({type:String})],z.prototype,"icon",void 0);i([n({type:String})],z.prototype,"title",void 0);i([n({type:Boolean,attribute:"show-subtitle"})],z.prototype,"showSubtitle",void 0);i([n({type:String})],z.prototype,"subtitle",void 0);i([n({type:Boolean})],z.prototype,"disabled",void 0);i([n({type:Boolean,attribute:!1})],z.prototype,"focusable",void 0);i([n({attribute:!1})],z.prototype,"panel",void 0);i([n({type:String})],z.prototype,"badgeType",void 0);i([n({type:String})],z.prototype,"badgeSize",void 0);i([n({type:Boolean,attribute:!1})],z.prototype,"badgeShowNumber",void 0);i([n({type:Number})],z.prototype,"badgeCount",void 0);i([n({type:Boolean})],z.prototype,"showLeadingBadgeIcon",void 0);z=i([m("obc-tab-item")],z);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:Fa}=Xr,Xo=o=>o,Qo=()=>document.createComment(""),st=(o,e,t)=>{const r=o._$AA.parentNode,a=e===void 0?o._$AB:e._$AA;if(t===void 0){const l=r.insertBefore(Qo(),a),s=r.insertBefore(Qo(),a);t=new Fa(l,s,o,o.options)}else{const l=t._$AB.nextSibling,s=t._$AM,d=s!==o;if(d){let p;t._$AQ?.(o),t._$AM=o,t._$AP!==void 0&&(p=o._$AU)!==s._$AU&&t._$AP(p)}if(l!==a||d){let p=t._$AA;for(;p!==l;){const f=Xo(p).nextSibling;Xo(r).insertBefore(p,a),p=f}}}return t},ee=(o,e,t=o)=>(o._$AI(e,t),o),qa={},Ga=(o,e=qa)=>o._$AH=e,Wa=o=>o._$AH,Pt=o=>{o._$AR(),o._$AA.remove()};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Jo=(o,e,t)=>{const r=new Map;for(let a=e;a<=t;a++)r.set(o[a],a);return r},er=Mo(class extends So{constructor(o){if(super(o),o.type!==Ao.CHILD)throw Error("repeat() can only be used in text expressions")}dt(o,e,t){let r;t===void 0?t=e:e!==void 0&&(r=e);const a=[],l=[];let s=0;for(const d of o)a[s]=r?r(d,s):s,l[s]=t(d,s),s++;return{values:l,keys:a}}render(o,e,t){return this.dt(o,e,t).values}update(o,[e,t,r]){const a=Wa(o),{values:l,keys:s}=this.dt(e,t,r);if(!Array.isArray(a))return this.ut=s,l;const d=this.ut??(this.ut=[]),p=[];let f,x,u=0,C=a.length-1,h=0,y=l.length-1;for(;u<=C&&h<=y;)if(a[u]===null)u++;else if(a[C]===null)C--;else if(d[u]===s[h])p[h]=ee(a[u],l[h]),u++,h++;else if(d[C]===s[y])p[y]=ee(a[C],l[y]),C--,y--;else if(d[u]===s[y])p[y]=ee(a[u],l[y]),st(o,p[y+1],a[u]),u++,y--;else if(d[C]===s[h])p[h]=ee(a[C],l[h]),st(o,a[u],a[C]),C--,h++;else if(f===void 0&&(f=Jo(s,h,y),x=Jo(d,u,C)),f.has(d[u]))if(f.has(d[C])){const k=x.get(s[h]),$=k!==void 0?a[k]:null;if($===null){const S=st(o,a[u]);ee(S,l[h]),p[h]=S}else p[h]=ee($,l[h]),st(o,a[u],$),a[k]=null;h++}else Pt(a[C]),C--;else Pt(a[u]),u++;for(;h<=y;){const k=st(o,p[y+1]);ee(k,l[h]),p[h++]=k}for(;u<=C;){const k=a[u++];k!==null&&Pt(k)}return this.ut=s,Ga(o,p),G}});var tt,U=(tt=class extends g{constructor(...e){super(...e),this.tabs=[],this.selectedTabId="",this.hasClose=!1,this.centerContent=!1,this.hug=!1,this.showSubtitle=!1,this.hasAddNewTab=!1,this.hasPanels=!1,this.label="Tabs",this.navigator=new kr({items:()=>this.tabItems(),isDisabled:t=>t.disabled,preferred:()=>this.tabItems().find(t=>t.checked),setFocusable:(t,r)=>{t.focusable=r}},{orientation:"horizontal"})}tabItems(){return Array.from(this.shadowRoot?.querySelectorAll("obc-tab-item")??[])}handleKeydown(e){this.navigator.handleKeydown(e)&&e.preventDefault()}updated(){this.navigator.refresh();const e=Array.from(this.shadowRoot?.querySelectorAll(".panel")??[]);this.tabItems().forEach((t,r)=>{t.panel=e[r]??null})}handleTabClick(e,t){e.stopPropagation();const r=this.tabs.findIndex(a=>a.id===t);r!==-1&&(this.selectedTabId=this.tabs[r].id,this.dispatchEvent(new CustomEvent("tab-selected",{detail:{tab:this.tabs[r],id:t,index:r},bubbles:!0,composed:!0})))}handleTabClose(e,t){e.stopPropagation();const r=this.tabs.findIndex(s=>s.id===t);if(r===-1)return;const a=this.tabs[r],l=this.tabItems()[r]?.matches(":focus-within");if(this.tabs=[...this.tabs.slice(0,r),...this.tabs.slice(r+1)],a.id===this.selectedTabId&&this.tabs.length){const s=Math.min(r,this.tabs.length-1);this.selectedTabId=this.tabs[s].id}this.dispatchEvent(new CustomEvent("tab-closed",{detail:{tab:a,id:a.id,index:r},bubbles:!0,composed:!0})),l&&this.focusAfterClose(r)}async focusAfterClose(e){await this.updateComplete;const t=this.tabItems(),r=t.slice(e).find(a=>!a.disabled)??t.slice(0,e).reverse().find(a=>!a.disabled);r&&this.navigator.setActive(r,!0)}handleAddNewTab(){this.dispatchEvent(new CustomEvent("add-new-tab",{bubbles:!0,composed:!0}))}renderTab(e,t){const r=t===0,a=this.selectedTabId===this.tabs[t-1]?.id,l=e.id===this.selectedTabId,s=e.showSubtitle??this.showSubtitle,d=[...new Set((e.badges??[]).map(p=>p.iconSlotName).filter(p=>p!==void 0))];return(e.showLeadingBadgeIcon??!1)&&!d.includes("badge-icon")&&d.push("badge-icon"),c`
      <obc-tab-item
        .title=${e.title}
        .subtitle=${e.subtitle??""}
        .showSubtitle=${s}
        .checked=${l}
        .hasClose=${this.hasClose}
        .hasLeadingIcon=${e.hasLeadingIcon??!0}
        .hasTitle=${!0}
        .hasDivider=${!r&&!a}
        .hug=${this.hug}
        .centerContent=${this.centerContent}
        .disabled=${e.disabled||!1}
        .badges=${e.badges??[]}
        .hasBadge=${e.hasBadge||!1}
        .badgeCount=${e.badgeCount||0}
        .badgeType=${e.badgeType??xt.regular}
        .badgeSize=${e.badgeSize??kt.regular}
        .badgeShowNumber=${e.badgeShowNumber??!0}
        .showLeadingBadgeIcon=${e.showLeadingBadgeIcon||!1}
        @tab-click=${p=>this.handleTabClick(p,e.id)}
        @tab-close=${p=>this.handleTabClose(p,e.id)}
      >
        ${e.hasLeadingIcon!==!1?c`
                <slot name="tab-${e.id}-icon" slot="leading-icon">
                  <obi-placeholder></obi-placeholder>
                </slot>
              `:""}
        <span slot="title">${e.title}</span>
        ${d.map(p=>c`
            <slot name="tab-${e.id}-${p}" slot=${p}>
              <obi-placeholder></obi-placeholder>
            </slot>
          `)}
      </obc-tab-item>
    `}render(){return c`
      <div class="wrapper">
        <div
          class=${A({tabs:!0,hug:this.hug})}
          role="tablist"
          aria-label=${this.label}
          @keydown=${this.handleKeydown}
          @focusin=${e=>this.navigator.handleFocusin(e)}
        >
          ${er(this.tabs,e=>e.id,(e,t)=>this.renderTab(e,t))}
        </div>
        ${this.hasAddNewTab?c`
                <obc-icon-button
                  class="add-new-tab"
                  variant="flat"
                  @click=${this.handleAddNewTab}
                  aria-label="Add new tab"
                >
                  <obi-up-iec></obi-up-iec>
                </obc-icon-button>
              `:""}
      </div>
      ${this.hasPanels?this.renderPanels():b}
    `}renderPanels(){return er(this.tabs,e=>e.id,e=>c`
        <div
          class="panel"
          role="tabpanel"
          aria-label=${e.title}
          tabindex="0"
          ?hidden=${e.id!==this.selectedTabId}
        >
          <slot name="tab-${e.id}-panel"></slot>
        </div>
      `)}},tt.styles=M(Ua),tt);i([n({type:Array})],U.prototype,"tabs",void 0);i([n({type:String,attribute:"selected-tab-id"})],U.prototype,"selectedTabId",void 0);i([n({type:Boolean,attribute:"has-close"})],U.prototype,"hasClose",void 0);i([n({type:Boolean})],U.prototype,"centerContent",void 0);i([n({type:Boolean})],U.prototype,"hug",void 0);i([n({type:Boolean,attribute:"show-subtitle"})],U.prototype,"showSubtitle",void 0);i([n({type:Boolean,attribute:"has-add-new-tab"})],U.prototype,"hasAddNewTab",void 0);i([n({type:Boolean,attribute:"has-panels"})],U.prototype,"hasPanels",void 0);i([n({type:String})],U.prototype,"label",void 0);U=i([m("obc-tab-row")],U);var wt="brilliance",Zt="palette",ot,E=(ot=class extends g{constructor(...e){super(...e),this.softDismiss=!1,this.open=!1,this.softDismissController=new Cr(this),this.palette=Z.day,this.brightness=50,this.showLinkBrightness=!1,this.showLinkPalette=!1,this.showBrightness=!0,this.showPalette=!0,this.showNightPalette=!0,this.showDuskPalette=!0,this.showDayPalette=!0,this.showBrightPalette=!0,this.variant="normal",this.brightnessUnit="%",this.brightnessMax=100,this.brightnessMinorStep=5,this.brightnessMajorStep=25,this.brightnessInputVariant="buttons",this.showScreenControlLink=!1,this.showAdditionalScreenControls=!1,this.selectedTabId=wt}willUpdate(e){if(this.showPalette){const t=this.availablePalettes;t.length>0&&!t.includes(this.palette)&&(this.palette=t[0],this.dispatchEvent(new CustomEvent("palette-changed",{detail:{value:this.palette}})))}}onPaletteChanged(e){this.palette=e.detail.value,this.dispatchEvent(new CustomEvent("palette-changed",{detail:{value:e.detail.value}}))}handleBrightnessChanged(e){this.brightness=e.detail,this.dispatchEvent(new CustomEvent("brightness-changed",{detail:{value:e.detail}}))}increaseBrightness(e){this.brightness=Ht(this.brightness+e,0,Math.max(0,this.brightnessMax)),this.dispatchEvent(new CustomEvent("brightness-changed",{detail:{value:this.brightness}}))}get canIncreaseBrightness(){return this.brightness<this.brightnessMax}get canDecreaseBrightness(){return this.brightness>0}onLinkPaletteChanged(e){this.dispatchEvent(new CustomEvent("link-palette-changed",{detail:{value:e.target.checked}}))}onLinkBrightnessChanged(e){this.dispatchEvent(new CustomEvent("link-brightness-changed",{detail:{value:e.target.checked}}))}get availablePalettes(){const e=[];return this.showNightPalette&&e.push(Z.night),this.showDuskPalette&&e.push(Z.dusk),this.showDayPalette&&e.push(Z.day),this.showBrightPalette&&e.push(Z.bright),e}get canIncreasePalette(){const e=this.availablePalettes,t=e.indexOf(this.palette);return t>=0&&t<e.length-1}get canDecreasePalette(){return this.availablePalettes.indexOf(this.palette)>0}onTabSelected(e){e.stopPropagation(),this.selectedTabId=e.detail.id}get tabs(){return[{id:wt,title:L("Brilliance"),hasLeadingIcon:!0},{id:Zt,title:`${L("Day")}/${L("Night")}`,hasLeadingIcon:!0}]}nextPalette(){if(this.canIncreasePalette){const e=this.availablePalettes,t=e.indexOf(this.palette);this.palette=e[t+1],this.dispatchEvent(new CustomEvent("palette-changed",{detail:{value:this.palette}}))}}previousPalette(){if(this.canDecreasePalette){const e=this.availablePalettes,t=e.indexOf(this.palette);this.palette=e[t-1],this.dispatchEvent(new CustomEvent("palette-changed",{detail:{value:this.palette}}))}}renderBrightness(){const e=this.variant==="tabbed"?b:c`<div class="title-container">
            <h3>${L("Brilliance")}</h3>
          </div>`,t=this.brightness.toString().length+.5*this.brightnessUnit.length;return c`${e}
      <div class="content-container brilliance">
        ${this.variant==="compact"?c` <obc-slider
                value=${this.brightness}
                @value=${this.handleBrightnessChanged}
                min="0"
                max=${this.brightnessMax}
                variant=${Tt.Normal}
                haslefticon
                hasrighticon
              >
                <obi-display-brilliance-low
                  slot="icon-left"
                ></obi-display-brilliance-low>
                <obi-display-brilliance-proposal
                  slot="icon-right"
                ></obi-display-brilliance-proposal>
              </obc-slider>`:c`
                <div class="value-container">
                  <div class="value-label-container">
                    <obi-display-brilliance-proposal
                      class="icon"
                    ></obi-display-brilliance-proposal>
                    <div
                      class="label-container"
                      style="width: ${t}ch"
                    >
                      <div class="value">${this.brightness.toFixed(0)}</div>
                      <div class="unit">${this.brightnessUnit}</div>
                    </div>
                  </div>
                  <div class="value-slider-container">
                    ${this.brightnessInputVariant==="buttons"?c`
                            <obc-slider
                              value=${this.brightness}
                              variant=${Tt.NoInput}
                              min="0"
                              max=${this.brightnessMax}
                            ></obc-slider>
                          `:c`
                            <obc-slider
                              value=${this.brightness}
                              variant=${Tt.Enhanced}
                              @value=${this.handleBrightnessChanged}
                              min="0"
                              max=${this.brightnessMax}
                            ></obc-slider>
                          `}
                  </div>
                </div>
                ${this.brightnessInputVariant==="buttons"?c`
                        <div class="icon-button-container">
                          <obc-button
                            segmentPosition="start"
                            fullWidth
                            ?disabled=${!this.canDecreaseBrightness}
                            class=${this.canDecreaseBrightness?"":"disabled"}
                            @click=${()=>this.increaseBrightness(-this.brightnessMajorStep)}
                          >
                            <obi-chevron-double-left-google
                              class="btn-icon"
                            ></obi-chevron-double-left-google>
                          </obc-button>
                          <obc-button
                            segmentPosition="middle"
                            fullWidth
                            ?disabled=${!this.canDecreaseBrightness}
                            class=${this.canDecreaseBrightness?"":"disabled"}
                            @click=${()=>this.increaseBrightness(-this.brightnessMinorStep)}
                          >
                            <obi-chevron-left-google
                              class="btn-icon"
                            ></obi-chevron-left-google>
                          </obc-button>
                          <obc-button
                            segmentPosition="middle"
                            fullWidth
                            ?disabled=${!this.canIncreaseBrightness}
                            class=${this.canIncreaseBrightness?"":"disabled"}
                            @click=${()=>this.increaseBrightness(this.brightnessMinorStep)}
                          >
                            <obi-chevron-right-google
                              class="btn-icon"
                            ></obi-chevron-right-google>
                          </obc-button>
                          <obc-button
                            segmentPosition="end"
                            fullWidth
                            ?disabled=${!this.canIncreaseBrightness}
                            class=${this.canIncreaseBrightness?"":"disabled"}
                            @click=${()=>this.increaseBrightness(this.brightnessMajorStep)}
                          >
                            <obi-chevron-double-right-google
                              class="btn-icon"
                            ></obi-chevron-double-right-google>
                          </obc-button>
                        </div>
                      `:b}
              `}
        ${this.showLinkBrightness?c`<obc-toggle-switch
                .label="${L("Link")}"
                hasicon
                @input=${this.onLinkBrightnessChanged}
              >
                <obi-link slot="icon"></obi-link>
              </obc-toggle-switch>`:b}
      </div>`}get effectivePalette(){const e=this.availablePalettes;return e.includes(this.palette)?this.palette:e[0]}get paletteIcon(){return this.effectivePalette===Z.night?c`<obi-palette-night class="icon"></obi-palette-night>`:this.effectivePalette===Z.dusk?c`<obi-palette-dusk class="icon"></obi-palette-dusk>`:this.effectivePalette===Z.day?c`<obi-palette-day class="icon"></obi-palette-day>`:this.effectivePalette===Z.bright?c`<obi-palette-day-bright
        class="icon"
      ></obi-palette-day-bright>`:b}paletteOptions(){const e=[];return this.showNightPalette&&e.push(c`<obc-toggle-button-option value="night" type="icon">
          <obi-palette-night slot="icon"></obi-palette-night>
        </obc-toggle-button-option>`),this.showDuskPalette&&e.push(c`<obc-toggle-button-option value="dusk" type="icon">
          <obi-palette-dusk slot="icon"></obi-palette-dusk>
        </obc-toggle-button-option>`),this.showDayPalette&&e.push(c`<obc-toggle-button-option value="day" type="icon">
          <obi-palette-day slot="icon"></obi-palette-day>
        </obc-toggle-button-option>`),this.showBrightPalette&&e.push(c`<obc-toggle-button-option value="bright" type="icon">
          <obi-palette-day-bright slot="icon"></obi-palette-day-bright>
        </obc-toggle-button-option>`),e}renderPalette(){const e=this.availablePalettes;if(e.length===0)return b;const t={[Z.night]:L("Night"),[Z.dusk]:L("Dusk"),[Z.day]:L("Day"),[Z.bright]:L("Bright")},r=t[this.effectivePalette],a=r.length,l=e.indexOf(this.effectivePalette),s=Math.min(l+1,e.length-1),d=Math.max(l-1,0),p=t[e[s]],f=t[e[d]];return c`
      ${this.variant==="tabbed"?b:c`
              <div class="title-container">
                <h3>${L("Day")}/${L("Night")}</h3>
              </div>
            `}
      <div
        class="content-container palette ${this.showLinkPalette?"with-link":"without-link"}"
      >
        ${this.variant==="compact"?c` <obc-toggle-button-group
                aria-label=${`${L("Day")}/${L("Night")}`}
                value=${this.effectivePalette}
                @value=${this.onPaletteChanged}
                variant=${$t.regular}
                type=${mo.icon}
              >
                ${this.paletteOptions()}
              </obc-toggle-button-group>`:c`
                <div class="value-container">
                  <div class="value-label-container">
                    ${this.paletteIcon}
                    <div
                      class="label-container"
                      style="width: ${a}ch"
                    >
                      <div class="value">${r}</div>
                    </div>
                  </div>
                  <obc-progress-indicator-dots
                    .totalSteps=${e.length}
                    .currentStep=${l+1}
                  ></obc-progress-indicator-dots>
                </div>
                <div class="icon-button-container">
                  <obc-button
                    segmentPosition="start"
                    fullWidth
                    showLeadingIcon
                    ?disabled=${!this.canDecreasePalette}
                    class=${this.canDecreasePalette?"":"disabled"}
                    @click=${()=>this.previousPalette()}
                  >
                    ${f}
                    <obi-chevron-left-google
                      slot="leading-icon"
                    ></obi-chevron-left-google>
                  </obc-button>

                  <obc-button
                    segmentPosition="end"
                    fullWidth
                    showTrailingIcon
                    ?disabled=${!this.canIncreasePalette}
                    class=${this.canIncreasePalette?"":"disabled"}
                    @click=${()=>this.nextPalette()}
                  >
                    ${p}
                    <obi-chevron-right-google
                      slot="trailing-icon"
                    ></obi-chevron-right-google>
                  </obc-button>
                </div>
              `}
        ${this.showLinkPalette?c`<obc-toggle-switch
                .label="${L("Link")}"
                hasicon
                @input=${this.onLinkPaletteChanged}
              >
                <obi-link slot="icon"></obi-link>
              </obc-toggle-switch>`:b}
      </div>
    `}renderScreenControlLink(){return this.showScreenControlLink||this.showAdditionalScreenControls?c`
        <div class="footer">
          ${this.showScreenControlLink?c`
                  <obc-navigation-item
                    .label="${L("Screen Control")}"
                    @click=${()=>this.handleScreenControlLinkClicked()}
                    hasicon
                  >
                    <obc-user-button
                      slot="icon"
                      static
                      variant="icon"
                      styleType="normal"
                    >
                      <obi-screen-desk slot="icon"></obi-screen-desk>
                    </obc-user-button>
                  </obc-navigation-item>
                `:b}
          ${this.showAdditionalScreenControls?c`<slot name="additional-screen-controls"></slot>`:b}
        </div>
      `:b}render(){return this.variant==="tabbed"?c`
        <div class="card tabbed">
          <obc-tab-row
            .tabs=${this.tabs}
            .selectedTabId=${this.selectedTabId}
            .centerContent=${!0}
            .hasPanels=${!0}
            .label=${L("Display")}
            @tab-selected=${this.onTabSelected}
            @tab-closed=${Ko}
            @add-new-tab=${Ko}
          >
            <obi-display-brilliance-iec
              slot="tab-${wt}-icon"
            ></obi-display-brilliance-iec>
            <obi-palette-day-night-iec
              slot="tab-${Zt}-icon"
            ></obi-palette-day-night-iec>
            <div slot="tab-${wt}-panel">
              ${this.renderBrightness()}
            </div>
            <div slot="tab-${Zt}-panel">
              ${this.renderPalette()}
            </div>
          </obc-tab-row>
          ${this.renderScreenControlLink()}
        </div>
      `:c`
        <div class="card ${this.variant}">
          ${this.showBrightness?this.renderBrightness():b}
          ${this.showBrightness&&this.showPalette?c`<div class="divider"></div>`:b}
          ${this.showPalette?this.renderPalette():b}
          ${this.renderScreenControlLink()}
        </div>
      `}handleScreenControlLinkClicked(){this.dispatchEvent(new CustomEvent("screen-control-link-clicked"))}},ot.styles=M(Za),ot);i([n({type:Boolean})],E.prototype,"softDismiss",void 0);i([n({type:Boolean})],E.prototype,"open",void 0);i([n({type:String})],E.prototype,"palette",void 0);i([n({type:Number})],E.prototype,"brightness",void 0);i([n({type:Boolean})],E.prototype,"showLinkBrightness",void 0);i([n({type:Boolean})],E.prototype,"showLinkPalette",void 0);i([n({type:Boolean,attribute:!1})],E.prototype,"showBrightness",void 0);i([n({type:Boolean,attribute:!1})],E.prototype,"showPalette",void 0);i([n({type:Boolean,attribute:!1})],E.prototype,"showNightPalette",void 0);i([n({type:Boolean,attribute:!1})],E.prototype,"showDuskPalette",void 0);i([n({type:Boolean,attribute:!1})],E.prototype,"showDayPalette",void 0);i([n({type:Boolean,attribute:!1})],E.prototype,"showBrightPalette",void 0);i([n({type:String})],E.prototype,"variant",void 0);i([n({type:String})],E.prototype,"brightnessUnit",void 0);i([n({type:Number})],E.prototype,"brightnessMax",void 0);i([n({type:Number})],E.prototype,"brightnessMinorStep",void 0);i([n({type:Number})],E.prototype,"brightnessMajorStep",void 0);i([n({type:String})],E.prototype,"brightnessInputVariant",void 0);i([n({type:Boolean})],E.prototype,"showScreenControlLink",void 0);i([n({type:Boolean})],E.prototype,"showAdditionalScreenControls",void 0);i([mr()],E.prototype,"selectedTabId",void 0);E=i([ma(),m("obc-brilliance-menu")],E);const Lr=Object.freeze({night:"Night",dusk:"Dusk",day:"Day",bright:"Bright"});function Br(o){return o?.shadowRoot?.querySelector("button")??null}function Ho(o,e){return Br(o?.shadowRoot?.querySelector(e))}async function zr(o,e,t){if(e){try{await e.updateComplete,await e.shadowRoot?.querySelector("obc-icon-button")?.updateComplete}catch{return}o()?.setAttribute("aria-expanded",t?"true":"false")}}function Ka(o,e){return zr(()=>Ho(o,".menu-button obc-icon-button"),o,e)}function tr(){return Ho(document.getElementById("ob-topbar"),".dimming-button")??Br(document.getElementById("ob-login-dimming-btn"))}const Ot="Day/Night";let or=0;function yt(o){o.classList.contains("cbi-input-invalid")?o.setAttribute("aria-invalid","true"):o.getAttribute("aria-invalid")==="true"&&o.removeAttribute("aria-invalid");const t=o.closest(".cbi-value-field"),r=t&&t.querySelector(":scope > .cbi-value-description");if(!r)return;r.id||(or+=1,r.id=`ob-descr-${or}`);const a=(o.getAttribute("aria-describedby")||"").split(/\s+/).filter(Boolean);a.includes(r.id)||(a.push(r.id),o.setAttribute("aria-describedby",a.join(" ")))}const Dt="input, select, textarea, .cbi-dropdown";function Ya(o=document.body){if(!o||typeof MutationObserver!="function")return null;o.querySelectorAll(Dt).forEach(t=>{t.classList.contains("cbi-input-invalid")&&yt(t)});const e=new MutationObserver(t=>{for(const r of t)if(r.type==="attributes")r.target instanceof Element&&r.target.matches(Dt)&&yt(r.target);else for(const a of r.addedNodes)a instanceof Element&&(a.matches(Dt)&&a.classList.contains("cbi-input-invalid")&&yt(a),a.querySelectorAll?.(".cbi-input-invalid").forEach(yt))});return e.observe(o,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]}),e}async function Xa(o){if(!o)return;try{await o.updateComplete}catch{return}const e=o.shadowRoot?.querySelector("obc-toggle-button-group");e&&(e.type="icon-text-under");const t=o.shadowRoot?.querySelectorAll("obc-toggle-button-option[value]")??[];for(const r of t){const a=Lr[r.getAttribute("value")];if(!a)continue;r.dataset.obLabelled||(r.dataset.obLabelled="true",r.append(a));try{await r.updateComplete}catch{continue}const l=r.shadowRoot?.querySelector('[role="radio"]');l&&l.getAttribute("aria-label")!==a&&(l.setAttribute("aria-label",a),l.setAttribute("title",a))}}async function Qa(o){if(!o)return;try{await o.updateComplete}catch{return}const e=o.shadowRoot?.querySelector(".dimming-button");e&&e.getAttribute("aria-label")!==Ot&&(e.setAttribute("aria-label",Ot),e.setAttribute("title",Ot))}const Er="obc-theme-pref",ct=Object.freeze(["night","dusk","day","bright"]),Ar=Object.freeze(["auto","night","dusk","day","bright"]),Mr=new Set(["dusk","night"]);function Ja(o){try{return window.localStorage.getItem(o)}catch{return null}}function ei(o,e){try{window.localStorage.setItem(o,e)}catch{}}function ti(){const o=Ja(Er);return o&&Ar.includes(o)?o:"auto"}function rr(o){return o==="auto"?typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dusk":"day":ct.includes(o)?o:"day"}function oi(o,e){const t=document.documentElement,r=Mr.has(o);t.setAttribute("data-obc-theme",o),t.setAttribute("data-darkmode",r?"true":"false"),t.setAttribute("data-obc-theme-pref",e),t.style.colorScheme=r?"dark":"light"}function ri(){let o=ti(),e=rr(o),t=!1,r=!1;const a=new WeakSet;let l=!1;function s(h,y=!0){const k=Ar.includes(h)?h:"auto";o=k,e=rr(k),y&&ei(Er,k),oi(e,o),p();try{window.dispatchEvent(new CustomEvent("obc-theme-change",{detail:{preference:o,palette:e,darkmode:Mr.has(e)}}))}catch{}return e}function d(h){var y;return(y=h.dataset).obDescription??(y.obDescription=h.getAttribute("description")||""),o!=="auto"?h.dataset.obDescription:`Now: ${Lr[e]}`}function p(){r=!0;try{const h=document.getElementById("ob-brilliance-menu");h&&(h.showBrightness=!1,h.showPalette=!0,h.showAdditionalScreenControls=!0,h.variant!=="compact"&&(h.variant="compact"),h.palette!==e&&(h.palette=e),Xa(h));const y=document.getElementById("ob-auto-theme-toggle");y&&(y.checked=o==="auto",y.description=d(y));const k=document.getElementById("ob-topbar");k&&(k.dimmingButtonActivated=t,Qa(k));const $=document.getElementById("ob-login-dimming-btn");$&&($.activated=t),zr(tr,k??$,t);const S=document.getElementById("ob-brilliance-popover");S&&(S.hidden=!t,S.classList.toggle("is-open",t))}finally{r=!1}}function f(h){return document.getElementById("ob-brilliance-popover")?(t=!!h,p(),t):(t=!1,!1)}function x(h){return f(typeof h=="boolean"?h:!t)}function u(){const h=ct.indexOf(e);h>=0&&h<ct.length-1&&s(ct[h+1],!0)}function C(){const h=document.getElementById("ob-brilliance-menu");h&&!a.has(h)&&(a.add(h),h.addEventListener("palette-changed",$=>{if(r)return;const S=$?.detail?.value;ct.includes(S)&&s(S,!0)}));const y=document.getElementById("ob-auto-theme-toggle");y&&!a.has(y)&&(a.add(y),y.addEventListener("input",$=>{if(r)return;const S=!!$?.detail?.checked;s(S?"auto":e,!0)}));const k=document.getElementById("ob-topbar");if(k&&!a.has(k)&&(a.add(k),k.addEventListener("dimming-button-clicked",()=>{x()}),k.addEventListener("emergency-brightness-start",()=>{u()})),!l){if(l=!0,document.addEventListener("click",$=>{(typeof $.composedPath=="function"?$.composedPath():[]).some(ae=>ae instanceof HTMLElement&&ae.id==="ob-login-dimming-btn")&&($.stopPropagation(),x())}),typeof window.matchMedia=="function"){const $=window.matchMedia("(prefers-color-scheme: dark)"),S=()=>{o==="auto"&&s("auto",!1)};typeof $.addEventListener=="function"?$.addEventListener("change",S):typeof $.addListener=="function"&&$.addListener(S)}document.addEventListener("pointerdown",$=>{if(!t)return;const S=document.getElementById("ob-brilliance-popover");if(!S)return;const mt=typeof $.composedPath=="function"?$.composedPath():[];if(mt.includes(S)||S.contains($.target))return;const ae=document.getElementById("ob-login-dimming-btn");ae&&(mt.includes(ae)||ae.contains($.target))||mt.some(_t=>_t instanceof HTMLElement&&(_t.classList.contains("dimming-button")||_t.getAttribute("part")==="dimming-button"))||f(!1)}),document.addEventListener("keydown",$=>{$.key==="Escape"&&t&&(f(!1),tr()?.focus())})}p()}return s(o,!1),{setTheme(h){return s(h,!0)},getTheme(){return e},getPreference(){return o},togglePopover:x,setPopoverOpen:f,isPopoverOpen(){return t},bindDom:C,syncControls:p}}const ar="ob-sidebar-collapsed",ai="(min-width: 960px)";function ii(o){try{return window.localStorage.getItem(o)==="true"}catch{return!1}}function ni(o,e){try{window.localStorage.setItem(o,e?"true":"false")}catch{}}function li(){let o=ii(ar),e=!1;const t=new WeakSet;let r=!1;const a=typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia(ai):null;function l(){return a?a.matches:window.innerWidth>=960}function s(){const u=document.body;if(!u)return;const C=!!document.getElementById("ob-sidebar"),h=document.getElementById("ob-topbar"),y=document.getElementById("ob-sidebar"),k=document.getElementById("ob-sidebar-backdrop"),$=document.getElementById("ob-main");if(!C||u.classList.contains("ob-login-page")){u.classList.remove("ob-drawer-open"),h&&(h.menuButtonActivated=!1);return}l()&&(e=!1),$&&($.inert=e),Ka(h,p()),l()?(u.classList.remove("ob-drawer-open"),u.classList.toggle("ob-sidebar-collapsed",o),y&&(y.setAttribute("aria-hidden","false"),y.inert=!1),k&&k.setAttribute("aria-hidden","true"),h&&(h.menuButtonActivated=!1)):(u.classList.remove("ob-sidebar-collapsed"),u.classList.toggle("ob-drawer-open",e),y&&(y.setAttribute("aria-hidden",e?"false":"true"),y.inert=!e),k&&k.setAttribute("aria-hidden",e?"false":"true"),h&&(h.menuButtonActivated=e)),document.dispatchEvent(new CustomEvent("ob-sidebar-change"))}function d(u){const C=!!u,h=!C&&!l()&&document.getElementById("ob-sidebar")?.contains(document.activeElement);return l()?(o=!C,ni(ar,o)):e=C,s(),h&&Ho(document.getElementById("ob-topbar"),".menu-button obc-icon-button")?.focus(),C}function p(){return l()?!o:e}function f(){return d(!p())}function x(){const u=document.getElementById("ob-topbar");u&&!t.has(u)&&(t.add(u),u.addEventListener("menu-button-clicked",()=>{document.getElementById("ob-sidebar")&&f()}));const C=document.getElementById("ob-sidebar-backdrop");C&&!t.has(C)&&(t.add(C),C.addEventListener("click",()=>{!l()&&e&&d(!1)}));const h=document.getElementById("ob-nav-search");if(h&&!t.has(h)){t.add(h);const k=()=>{!l()||!o||(d(!0),document.getElementById("ob-nav-filter")?.focus())};h.addEventListener("click",k),h.addEventListener("input",k)}const y=document.getElementById("ob-sidebar");if(y&&!t.has(y)&&(t.add(y),y.addEventListener("click",k=>{if(l()||!e)return;const $=k.target instanceof Element?k.target.closest("a[href]"):null;$&&$.getAttribute("href")!=="#"&&d(!1)})),!r){if(r=!0,a){const k=()=>{e=!1,s()};typeof a.addEventListener=="function"?a.addEventListener("change",k):typeof a.addListener=="function"&&a.addListener(k)}document.addEventListener("keydown",k=>{k.key==="Escape"&&!l()&&e&&d(!1)})}s()}return{toggleSidebar:f,setSidebarOpen:d,isSidebarOpen:p,isDesktop:l,bindDom:x,syncBodyClasses:s}}const _o="http://www.w3.org/2000/svg",si=/\/icons\/([a-z0-9_-]+)\.(?:svg|png|gif)(?:[?#].*)?$/i,ci={wifi:[["path",{d:"M2.5 9a13.5 13.5 0 0 1 19 0"}],["path",{d:"M5.8 12.4a8.8 8.8 0 0 1 12.4 0"}],["path",{d:"M9.1 15.8a4.1 4.1 0 0 1 5.8 0"}],["path",{d:"M12 19.5h.01"}]],ethernet:[["rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}],["path",{d:"M7.5 15.5v-4h2v-2h5v2h2v4z"}]],bridge:[["path",{d:"M3 17h18"}],["path",{d:"M4.5 17v-5.5a7.5 7.5 0 0 1 15 0V17"}],["path",{d:"M9 17v-4.5M15 17v-4.5"}]],wireguard:[["path",{d:"M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"}],["circle",{cx:"12",cy:"10.5",r:"2"}],["path",{d:"M12 12.5v3.5"}]],tunnel:[["path",{d:"M3 20v-8a9 9 0 0 1 18 0v8"}],["path",{d:"M7.5 20v-7.5a4.5 4.5 0 0 1 9 0V20"}],["path",{d:"M2 20h20"}]],vlan:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.4 1.4 0 0 1 0 2l-6.7 6.7a1.4 1.4 0 0 1-2 0z"}],["path",{d:"M8 8h.01"}]],switch:[["rect",{x:"2.5",y:"7",width:"19",height:"10",rx:"2"}],["path",{d:"M6.5 12h.01M10 12h.01M13.5 12h.01M17 12h.01"}]],alias:[["path",{d:"M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1.1 1.1"}],["path",{d:"M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1.1-1.1"}]],vrf:[["circle",{cx:"5.5",cy:"5.5",r:"2"}],["circle",{cx:"18.5",cy:"18.5",r:"2"}],["path",{d:"M7.5 5.5H15a3.25 3.25 0 0 1 0 6.5H9a3.25 3.25 0 0 0 0 6.5h7.5"}]],port:[["rect",{x:"3.5",y:"4",width:"17",height:"16",rx:"2"}],["path",{d:"M7.5 16v-4.5h2.2V9h4.6v2.5h2.2V16z"}]],port_pse:[["rect",{x:"3.5",y:"4",width:"17",height:"16",rx:"2"}],["path",{d:"M13 7.5l-3 5h4l-3 5"}]]},di={wifi:["wifi"],ethernet:["ethernet"],bridge:["bridge"],wireguard:["wireguard"],tunnel:["tunnel"],vlan:["vlan"],switch:["switch"],alias:["alias"],vrf:["vrf"],port_up:["port","is-up"],port_down:["port","is-down"],port_pse_up:["port_pse","is-up"],port_pse_down:["port_pse","is-down"]},ir={"signal-none":-1,"signal-000-000":0,"signal-0-0":0,"signal-000-025":1,"signal-0-25":1,"signal-025-050":2,"signal-25-50":2,"signal-050-075":3,"signal-50-75":3,"signal-075-100":4,"signal-75-100":4};function Sr(o){const e=document.createElementNS(_o,"svg");if(e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("width","24"),e.setAttribute("height","24"),e.setAttribute("aria-hidden","true"),e.setAttribute("focusable","false"),o)for(const t of Object.keys(o))e.setAttribute(t,o[t]);return e}function Hr(o,e){for(const[t,r]of e){const a=document.createElementNS(_o,t);for(const l of Object.keys(r))a.setAttribute(l,r[l]);o.appendChild(a)}return o}function pi(o){return Hr(Sr({fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round"}),ci[o])}function hi(o){const e=Sr({fill:"currentColor"});return[{x:3,h:5},{x:8,h:9},{x:13,h:13},{x:18,h:17}].forEach((r,a)=>{const l=document.createElementNS(_o,"rect");l.setAttribute("x",String(r.x)),l.setAttribute("y",String(20-r.h)),l.setAttribute("width","3.2"),l.setAttribute("height",String(r.h)),l.setAttribute("rx","0.8"),l.setAttribute("class",a<o?"ob-bar is-on":"ob-bar"),e.appendChild(l)}),o<0&&Hr(e,[["path",{d:"M4 4l16 16",fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round",class:"ob-slash"}]]),e}function bi(o){const e=String(o||"").toLowerCase();let t=!1,r=e;r.endsWith("_disabled")&&(t=!0,r=r.slice(0,-9));const a=document.createElement("span");if(a.className="ob-icon",a.setAttribute("data-ob-icon",e),Object.prototype.hasOwnProperty.call(ir,r)){const p=ir[r];return a.classList.add("ob-icon-signal",`ob-signal-${Math.max(p,0)}`),p<0&&a.classList.add("ob-signal-none"),a.appendChild(hi(p)),a}const l=di[r];if(!l)return null;const[s,...d]=l;return a.classList.add(`ob-icon-${r.replace(/_/g,"-")}`),d.forEach(p=>a.classList.add(p)),t&&a.classList.add("is-disabled"),a.appendChild(pi(s)),a}function Co(o){if(!o||o.nodeName!=="IMG"||!o.parentNode)return;const e=o.getAttribute("src")||"",t=si.exec(e);if(!t)return;const r=bi(t[1]);if(!r)return;o.className&&String(o.className).split(/\s+/).filter(Boolean).forEach(x=>r.classList.add(x));const a=o.getAttribute("style");a&&r.setAttribute("style",a);const l=o.getAttribute("width"),s=o.getAttribute("height");l&&!/width/i.test(a||"")&&(r.style.width=/^\d+$/.test(l)?`${l}px`:l),s&&!/height/i.test(a||"")&&(r.style.height=/^\d+$/.test(s)?`${s}px`:s),o.id&&(r.id=o.id);const d=o.getAttribute("title"),p=o.getAttribute("alt"),f=(d||p||"").trim();d&&r.setAttribute("title",d),f?(r.setAttribute("role","img"),r.setAttribute("aria-label",f)):r.setAttribute("aria-hidden","true"),o.parentNode.replaceChild(r,o)}const ui='img[src*="/icons/"]';function nr(o){if(!o||o.nodeType!==1)return;if(o.nodeName==="IMG"){Co(o);return}const e=o.querySelectorAll(ui);for(let t=0;t<e.length;t++)Co(e[t])}function vi(o){const e=o||document.body;if(!e||(nr(e),typeof MutationObserver!="function"))return null;const t=new MutationObserver(r=>{for(const a of r){if(a.type==="attributes"){Co(a.target);continue}for(let l=0;l<a.addedNodes.length;l++)nr(a.addedNodes[l])}});return t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["src"]}),t}const gi=80,fi=95,lr=o=>typeof window._=="function"?window._(o):o;function sr(o){return o.closest(".tr")?.firstElementChild?.textContent.trim()??""}function mi(o){if(sr(o)===lr("Active Connections"))return!0;const t=o.closest(".table")?.querySelector(".cbi-progressbar");return!!t&&sr(t)===lr("Disk space")}function wi(o){const e=/\((\d+)\s?%\)\s*$/.exec(o.getAttribute("title")??"");if(!e||!mi(o))return null;const t=Number(e[1]);return t>=fi?"warning":t>=gi?"caution":null}function yi(o){o.querySelectorAll(".cbi-progressbar").forEach(e=>{const t=wi(e);t?e.dataset.obLevel=t:delete e.dataset.obLevel})}function Ci(o){let e=!1;const t=()=>{e||(e=!0,setTimeout(()=>{e=!1,yi(o)},0))},r=new MutationObserver(t);return r.observe(o,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["title"]}),t(),r}const dt=ri(),Lt=li(),te=typeof window.matchMedia=="function"?window.matchMedia("(max-width: 539.98px)"):null;let Bt=null,ko=null,zt=null;function _r(){return!!(te&&te.matches)}function ki(o){return!_r()||!ko?o:ko}function xi(o){const e=document.createElement("span");return e.className="ob-crumbs",e.style.cssText="display:inline;border-left:1px solid var(--border-divider-color);padding-left:12px;margin-left:2px;",o.forEach((t,r)=>{const a=r===o.length-1;if(r>0){const s=document.createElement("span");s.setAttribute("aria-hidden","true"),s.textContent=" / ",s.style.cssText="color:var(--element-inactive-color);font-weight:var(--typography-font-weight-regular,400);",e.appendChild(s)}const l=document.createElement("span");l.textContent=t,l.className=a?"ob-crumb ob-crumb-leaf":"ob-crumb",a?l.setAttribute("aria-current","page"):l.style.cssText="color:var(--element-neutral-color);font-weight:var(--typography-font-weight-regular,400);",e.appendChild(l)}),e}function Io(){const o=document.getElementById("ob-topbar");if(!o)return;Bt===null&&(Bt=o.getAttribute("pagename")||o.pageName||"");const e=ki(Bt);o.setAttribute("pagename",e),!_r()&&zt&&zt.length?o.pageName=xi(zt):o.pageName=e}if(te){const o=()=>Io();typeof te.addEventListener=="function"?te.addEventListener("change",o):typeof te.addListener=="function"&&te.addListener(o)}function $i({appTitle:o,pageName:e,pageTitles:t}={}){const r=document.getElementById("ob-topbar");r&&(typeof o=="string"&&o.length>0&&(r.appTitle=o,r.setAttribute("apptitle",o)),typeof e=="string"&&(Bt=e,ko=Array.isArray(t)&&t.length?String(t[t.length-1]):null,zt=Array.isArray(t)&&t.length?t.map(String):null,Io()))}let cr=null,dr=null,pr=null;function xo(){dt.bindDom(),Lt.bindDom(),cr||(cr=Ya(document.body)),dr||(dr=vi(document.body)),pr||(pr=Ci(document.body)),Io()}const Li={setTheme(o){return dt.setTheme(o)},getTheme(){return dt.getTheme()},getPreference(){return dt.getPreference()},toggleBrilliancePopover(o){return dt.togglePopover(o)},toggleSidebar(){return Lt.toggleSidebar()},setSidebarOpen(o){return Lt.setSidebarOpen(o)},isSidebarOpen(){return Lt.isSidebarOpen()},updatePageMeta:$i,syncUI:xo};window.OpenBridgeLuCI=Li;document.readyState==="loading"?document.addEventListener("DOMContentLoaded",xo,{once:!0}):xo();
