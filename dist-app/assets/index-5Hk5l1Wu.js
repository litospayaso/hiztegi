(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();const fe=globalThis,Le=fe.ShadowRoot&&(fe.ShadyCSS===void 0||fe.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ue=Symbol(),rr=new WeakMap;let Pr=class{constructor(t,e,a){if(this._$cssResult$=!0,a!==Ue)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(Le&&t===void 0){const a=e!==void 0&&e.length===1;a&&(t=rr.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),a&&rr.set(e,t))}return t}toString(){return this.cssText}};const vn=r=>new Pr(typeof r=="string"?r:r+"",void 0,Ue),ut=(r,...t)=>{const e=r.length===1?r[0]:t.reduce((a,n,s)=>a+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+r[s+1],r[0]);return new Pr(e,r,Ue)},bn=(r,t)=>{if(Le)r.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const e of t){const a=document.createElement("style"),n=fe.litNonce;n!==void 0&&a.setAttribute("nonce",n),a.textContent=e.cssText,r.appendChild(a)}},nr=Le?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(const a of t.cssRules)e+=a.cssText;return vn(e)})(r):r;const{is:yn,defineProperty:wn,getOwnPropertyDescriptor:_n,getOwnPropertyNames:kn,getOwnPropertySymbols:zn,getPrototypeOf:xn}=Object,ve=globalThis,ar=ve.trustedTypes,En=ar?ar.emptyScript:"",$n=ve.reactiveElementPolyfillSupport,Kt=(r,t)=>r,me={toAttribute(r,t){switch(t){case Boolean:r=r?En:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},je=(r,t)=>!yn(r,t),sr={attribute:!0,type:String,converter:me,reflect:!1,useDefault:!1,hasChanged:je};Symbol.metadata??=Symbol("metadata"),ve.litPropertyMetadata??=new WeakMap;let Lt=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=sr){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const a=Symbol(),n=this.getPropertyDescriptor(t,a,e);n!==void 0&&wn(this.prototype,t,n)}}static getPropertyDescriptor(t,e,a){const{get:n,set:s}=_n(this.prototype,t)??{get(){return this[e]},set(i){this[e]=i}};return{get:n,set(i){const l=n?.call(this);s?.call(this,i),this.requestUpdate(t,l,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??sr}static _$Ei(){if(this.hasOwnProperty(Kt("elementProperties")))return;const t=xn(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Kt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Kt("properties"))){const e=this.properties,a=[...kn(e),...zn(e)];for(const n of a)this.createProperty(n,e[n])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[a,n]of e)this.elementProperties.set(a,n)}this._$Eh=new Map;for(const[e,a]of this.elementProperties){const n=this._$Eu(e,a);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const a=new Set(t.flat(1/0).reverse());for(const n of a)e.unshift(nr(n))}else t!==void 0&&e.push(nr(t));return e}static _$Eu(t,e){const a=e.attribute;return a===!1?void 0:typeof a=="string"?a:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const a of e.keys())this.hasOwnProperty(a)&&(t.set(a,this[a]),delete this[a]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return bn(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,a){this._$AK(t,a)}_$ET(t,e){const a=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,a);if(n!==void 0&&a.reflect===!0){const s=(a.converter?.toAttribute!==void 0?a.converter:me).toAttribute(e,a.type);this._$Em=t,s==null?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(t,e){const a=this.constructor,n=a._$Eh.get(t);if(n!==void 0&&this._$Em!==n){const s=a.getPropertyOptions(n),i=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:me;this._$Em=n;const l=i.fromAttribute(e,s.type);this[n]=l??this._$Ej?.get(n)??l,this._$Em=null}}requestUpdate(t,e,a,n=!1,s){if(t!==void 0){const i=this.constructor;if(n===!1&&(s=this[t]),a??=i.getPropertyOptions(t),!((a.hasChanged??je)(s,e)||a.useDefault&&a.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,a))))return;this.C(t,e,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:a,reflect:n,wrapped:s},i){a&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,i??e??this[t]),s!==!0||i!==void 0)||(this._$AL.has(t)||(this.hasUpdated||a||(e=void 0),this._$AL.set(t,e)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[n,s]of this._$Ep)this[n]=s;this._$Ep=void 0}const a=this.constructor.elementProperties;if(a.size>0)for(const[n,s]of a){const{wrapped:i}=s,l=this[n];i!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,s,l)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(e)):this._$EM()}catch(a){throw t=!1,this._$EM(),a}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};Lt.elementStyles=[],Lt.shadowRootOptions={mode:"open"},Lt[Kt("elementProperties")]=new Map,Lt[Kt("finalized")]=new Map,$n?.({ReactiveElement:Lt}),(ve.reactiveElementVersions??=[]).push("2.1.2");const Me=globalThis,ir=r=>r,ge=Me.trustedTypes,or=ge?ge.createPolicy("lit-html",{createHTML:r=>r}):void 0,Or="$lit$",Ot=`lit$${Math.random().toFixed(9).slice(2)}$`,Tr="?"+Ot,Sn=`<${Tr}>`,Rt=document,qt=()=>Rt.createComment(""),Xt=r=>r===null||typeof r!="object"&&typeof r!="function",We=Array.isArray,Cn=r=>We(r)||typeof r?.[Symbol.iterator]=="function",$e=`[ 	
\f\r]`,Vt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,lr=/-->/g,hr=/>/g,Dt=RegExp(`>|${$e}(?:([^\\s"'>=/]+)(${$e}*=${$e}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),cr=/'/g,dr=/"/g,Nr=/^(?:script|style|textarea|title)$/i,An=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),V=An(1),Ut=Symbol.for("lit-noChange"),gt=Symbol.for("lit-nothing"),pr=new WeakMap,Bt=Rt.createTreeWalker(Rt,129);function Dr(r,t){if(!We(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return or!==void 0?or.createHTML(t):t}const In=(r,t)=>{const e=r.length-1,a=[];let n,s=t===2?"<svg>":t===3?"<math>":"",i=Vt;for(let l=0;l<e;l++){const c=r[l];let m,y,v=-1,k=0;for(;k<c.length&&(i.lastIndex=k,y=i.exec(c),y!==null);)k=i.lastIndex,i===Vt?y[1]==="!--"?i=lr:y[1]!==void 0?i=hr:y[2]!==void 0?(Nr.test(y[2])&&(n=RegExp("</"+y[2],"g")),i=Dt):y[3]!==void 0&&(i=Dt):i===Dt?y[0]===">"?(i=n??Vt,v=-1):y[1]===void 0?v=-2:(v=i.lastIndex-y[2].length,m=y[1],i=y[3]===void 0?Dt:y[3]==='"'?dr:cr):i===dr||i===cr?i=Dt:i===lr||i===hr?i=Vt:(i=Dt,n=void 0);const p=i===Dt&&r[l+1].startsWith("/>")?" ":"";s+=i===Vt?c+Sn:v>=0?(a.push(m),c.slice(0,v)+Or+c.slice(v)+Ot+p):c+Ot+(v===-2?l:p)}return[Dr(r,s+(r[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),a]};class Yt{constructor({strings:t,_$litType$:e},a){let n;this.parts=[];let s=0,i=0;const l=t.length-1,c=this.parts,[m,y]=In(t,e);if(this.el=Yt.createElement(m,a),Bt.currentNode=this.el.content,e===2||e===3){const v=this.el.content.firstChild;v.replaceWith(...v.childNodes)}for(;(n=Bt.nextNode())!==null&&c.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(const v of n.getAttributeNames())if(v.endsWith(Or)){const k=y[i++],p=n.getAttribute(v).split(Ot),b=/([.?@])?(.*)/.exec(k);c.push({type:1,index:s,name:b[2],strings:p,ctor:b[1]==="."?On:b[1]==="?"?Tn:b[1]==="@"?Nn:be}),n.removeAttribute(v)}else v.startsWith(Ot)&&(c.push({type:6,index:s}),n.removeAttribute(v));if(Nr.test(n.tagName)){const v=n.textContent.split(Ot),k=v.length-1;if(k>0){n.textContent=ge?ge.emptyScript:"";for(let p=0;p<k;p++)n.append(v[p],qt()),Bt.nextNode(),c.push({type:2,index:++s});n.append(v[k],qt())}}}else if(n.nodeType===8)if(n.data===Tr)c.push({type:2,index:s});else{let v=-1;for(;(v=n.data.indexOf(Ot,v+1))!==-1;)c.push({type:7,index:s}),v+=Ot.length-1}s++}}static createElement(t,e){const a=Rt.createElement("template");return a.innerHTML=t,a}}function jt(r,t,e=r,a){if(t===Ut)return t;let n=a!==void 0?e._$Co?.[a]:e._$Cl;const s=Xt(t)?void 0:t._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),s===void 0?n=void 0:(n=new s(r),n._$AT(r,e,a)),a!==void 0?(e._$Co??=[])[a]=n:e._$Cl=n),n!==void 0&&(t=jt(r,n._$AS(r,t.values),n,a)),t}class Pn{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:a}=this._$AD,n=(t?.creationScope??Rt).importNode(e,!0);Bt.currentNode=n;let s=Bt.nextNode(),i=0,l=0,c=a[0];for(;c!==void 0;){if(i===c.index){let m;c.type===2?m=new Jt(s,s.nextSibling,this,t):c.type===1?m=new c.ctor(s,c.name,c.strings,this,t):c.type===6&&(m=new Dn(s,this,t)),this._$AV.push(m),c=a[++l]}i!==c?.index&&(s=Bt.nextNode(),i++)}return Bt.currentNode=Rt,n}p(t){let e=0;for(const a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(t,a,e),e+=a.strings.length-2):a._$AI(t[e])),e++}}class Jt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,a,n){this.type=2,this._$AH=gt,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=a,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=jt(this,t,e),Xt(t)?t===gt||t==null||t===""?(this._$AH!==gt&&this._$AR(),this._$AH=gt):t!==this._$AH&&t!==Ut&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Cn(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==gt&&Xt(this._$AH)?this._$AA.nextSibling.data=t:this.T(Rt.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:a}=t,n=typeof a=="number"?this._$AC(t):(a.el===void 0&&(a.el=Yt.createElement(Dr(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===n)this._$AH.p(e);else{const s=new Pn(n,this),i=s.u(this.options);s.p(e),this.T(i),this._$AH=s}}_$AC(t){let e=pr.get(t.strings);return e===void 0&&pr.set(t.strings,e=new Yt(t)),e}k(t){We(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let a,n=0;for(const s of t)n===e.length?e.push(a=new Jt(this.O(qt()),this.O(qt()),this,this.options)):a=e[n],a._$AI(s),n++;n<e.length&&(this._$AR(a&&a._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const a=ir(t).nextSibling;ir(t).remove(),t=a}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}}class be{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,a,n,s){this.type=1,this._$AH=gt,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=s,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=gt}_$AI(t,e=this,a,n){const s=this.strings;let i=!1;if(s===void 0)t=jt(this,t,e,0),i=!Xt(t)||t!==this._$AH&&t!==Ut,i&&(this._$AH=t);else{const l=t;let c,m;for(t=s[0],c=0;c<s.length-1;c++)m=jt(this,l[a+c],e,c),m===Ut&&(m=this._$AH[c]),i||=!Xt(m)||m!==this._$AH[c],m===gt?t=gt:t!==gt&&(t+=(m??"")+s[c+1]),this._$AH[c]=m}i&&!n&&this.j(t)}j(t){t===gt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class On extends be{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===gt?void 0:t}}class Tn extends be{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==gt)}}class Nn extends be{constructor(t,e,a,n,s){super(t,e,a,n,s),this.type=5}_$AI(t,e=this){if((t=jt(this,t,e,0)??gt)===Ut)return;const a=this._$AH,n=t===gt&&a!==gt||t.capture!==a.capture||t.once!==a.once||t.passive!==a.passive,s=t!==gt&&(a===gt||n);n&&this.element.removeEventListener(this.name,this,a),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class Dn{constructor(t,e,a){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(t){jt(this,t)}}const Bn=Me.litHtmlPolyfillSupport;Bn?.(Yt,Jt),(Me.litHtmlVersions??=[]).push("3.3.2");const Rn=(r,t,e)=>{const a=e?.renderBefore??t;let n=a._$litPart$;if(n===void 0){const s=e?.renderBefore??null;a._$litPart$=n=new Jt(t.insertBefore(qt(),s),s,void 0,e??{})}return n._$AI(r),n};const He=globalThis;class bt extends Lt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Rn(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ut}}bt._$litElement$=!0,bt.finalized=!0,He.litElementHydrateSupport?.({LitElement:bt});const Fn=He.litElementPolyfillSupport;Fn?.({LitElement:bt});(He.litElementVersions??=[]).push("4.2.2");const ye=function(t){return e=>{e.prototype.api={},Object.entries(t).forEach(([a,n])=>e.prototype.api[a]=n)}},Ln=ut`
  :host {
    /* Typography */
    --hzt-font-display: 'Anton', 'Arial Black', 'Noto Sans', system-ui, sans-serif;
    --hzt-font-body: var(--hzt-app-font-body, 'Noto Sans', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif);
    --hzt-font-mono: 'JetBrains Mono', ui-monospace, 'SF Mono', Consolas, monospace;

    --hzt-size-display: var(--hzt-app-size-display, 28px);
    --hzt-size-title: var(--hzt-app-size-title, 22px);
    --hzt-size-stamp: 15px;
    --hzt-size-body: var(--hzt-app-size-body, 14px);
    --hzt-size-label: 12px;
    --hzt-size-mono: 12px;

    --hzt-line-display: 1;
    --hzt-line-title: 1.05;
    --hzt-line-stamp: 1;
    --hzt-line-body: 1.45;
    --hzt-line-label: 1.2;
    --hzt-line-mono: 1.4;

    --hzt-tracking-display: 0.02em;
    --hzt-tracking-title: 0.01em;
    --hzt-tracking-stamp: 0.06em;
    --hzt-tracking-label: 0.02em;

    /* Shapes (sharp corners, inked borders) */
    --hzt-corner: 0px;
    --hzt-corner-small: 0px;
    --hzt-border-panel: 3px;
    --hzt-border-button: 2.5px;
    --hzt-border-chip: 2px;
    --hzt-skew-stamp: -10deg;
    --hzt-badge-rotation: -8deg;

    /* Hard, zero-blur "printed ink" shadows */
    --hzt-shadow-card: 6px 6px 0 var(--hzt-shadow);
    --hzt-shadow-button: 4px 4px 0 var(--hzt-shadow);
    --hzt-shadow-modal: 14px 14px 0 var(--hzt-shadow);
    --hzt-press-translate: 4px;

    /* Motion */
    --hzt-motion-card: 240ms;
    --hzt-motion-press: 100ms;
    --hzt-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  }
`,Un=ut`
  :host {
    /* Comic palette — driven by the --hzt-app-* document variables, Day fallback */
    --hzt-paper: var(--hzt-app-paper, #f1eadc);
    --hzt-panel: var(--hzt-app-panel, #faf5ea);
    --hzt-well: var(--hzt-app-well, #e7dec9);
    --hzt-ink: var(--hzt-app-ink, #1b150d);
    --hzt-muted: var(--hzt-app-muted, #695f50);
    --hzt-shadow: var(--hzt-app-shadow, #1b150d);
    --hzt-error: var(--hzt-app-error, #b3261e);
    --hzt-on-error: var(--hzt-app-on-error, #ffffff);
    --hzt-mark: var(--hzt-app-mark, #ffd60a);
    --hzt-on-mark: var(--hzt-app-on-mark, #1b150d);
    --hzt-mark-known: var(--hzt-app-mark-known, transparent);
    --hzt-on-mark-known: var(--hzt-app-on-mark-known, var(--hzt-app-ink, #1b150d));
    --hzt-opendata: var(--hzt-app-opendata, #f28c28);
    --hzt-on-opendata: var(--hzt-app-on-opendata, #1b150d);
    --hzt-verb: var(--hzt-app-verb, #1f6f66);
    --hzt-on-verb: var(--hzt-app-on-verb, #ffffff);
    --hzt-swatch-theme-mark: var(--hzt-app-theme-mark, #ffd60a);
    --hzt-swatch-theme-opendata: var(--hzt-app-theme-opendata, #f28c28);
    --hzt-grid-opacity: var(--hzt-app-grid-opacity, 0.05);
    --hzt-screentone-opacity: var(--hzt-app-screentone-opacity, 0.16);

    /* Highlight style drivers (overridable by settings) */
    --hzt-mark-shadow: var(--hzt-app-mark-shadow, 2px 2px 0 var(--hzt-shadow));
    --hzt-mark-known-shadow: var(--hzt-app-mark-known-shadow, none);
    --hzt-opendata-shadow: var(--hzt-app-opendata-shadow, 2px 2px 0 var(--hzt-shadow));
    --hzt-verb-shadow: var(--hzt-app-verb-shadow, 2px 2px 0 var(--hzt-shadow));
    --hzt-known-weight: var(--hzt-app-known-weight, 700);
    --hzt-known-style: var(--hzt-app-known-style, normal);
    --hzt-unknown-weight: var(--hzt-app-unknown-weight, 400);
    --hzt-unknown-style: var(--hzt-app-unknown-style, normal);
    --hzt-opendata-weight: var(--hzt-app-opendata-weight, 400);
    --hzt-opendata-style: var(--hzt-app-opendata-style, normal);
    --hzt-verb-weight: var(--hzt-app-verb-weight, 400);
    --hzt-verb-style: var(--hzt-app-verb-style, normal);
    --hzt-known-decoration: var(--hzt-app-known-decoration, none);
    --hzt-unknown-decoration: var(--hzt-app-unknown-decoration, none);
    --hzt-opendata-decoration: var(--hzt-app-opendata-decoration, none);
    --hzt-verb-decoration: var(--hzt-app-verb-decoration, none);
  }

  :host([data-theme='day']) {
    color-scheme: light;
    --hzt-paper: #f1eadc;
    --hzt-panel: #faf5ea;
    --hzt-well: #e7dec9;
    --hzt-ink: #1b150d;
    --hzt-muted: #695f50;
    --hzt-shadow: #1b150d;
    --hzt-error: #b3261e;
    --hzt-on-error: #ffffff;
    --hzt-mark: #ffd60a;
    --hzt-on-mark: #1b150d;
    --hzt-mark-known: transparent;
    --hzt-on-mark-known: #1b150d;
    --hzt-opendata: #f28c28;
    --hzt-on-opendata: #1b150d;
    --hzt-verb: #1f6f66;
    --hzt-on-verb: #ffffff;
    --hzt-grid-opacity: 0.05;
    --hzt-screentone-opacity: 0.16;
  }

  :host([data-theme='night']) {
    color-scheme: dark;
    --hzt-paper: #0c0a07;
    --hzt-panel: #16120c;
    --hzt-well: #211b12;
    --hzt-ink: #f0e9da;
    --hzt-muted: #968b77;
    --hzt-shadow: #000000;
    --hzt-error: #ff6b5e;
    --hzt-on-error: #1b150d;
    --hzt-mark: #e0b400;
    --hzt-on-mark: #0c0a07;
    --hzt-mark-known: transparent;
    --hzt-on-mark-known: #f0e9da;
    --hzt-opendata: #ff9f43;
    --hzt-on-opendata: #0c0a07;
    --hzt-verb: #4ec9b0;
    --hzt-on-verb: #0c0a07;
    --hzt-grid-opacity: 0.06;
    --hzt-screentone-opacity: 0.2;
  }

  :host([data-theme='amoled']) {
    color-scheme: dark;
    --hzt-paper: #000000;
    --hzt-panel: #0a0a0a;
    --hzt-well: #141414;
    --hzt-ink: #f2f2f2;
    --hzt-muted: #a0a0a0;
    --hzt-shadow: #000000;
    --hzt-error: #ff6b5e;
    --hzt-on-error: #000000;
    --hzt-mark: #e0b400;
    --hzt-on-mark: #000000;
    --hzt-mark-known: transparent;
    --hzt-on-mark-known: #f2f2f2;
    --hzt-opendata: #ff9f43;
    --hzt-on-opendata: #000000;
    --hzt-verb: #4ec9b0;
    --hzt-on-verb: #000000;
    --hzt-grid-opacity: 0.04;
    --hzt-screentone-opacity: 0.12;
  }

  :host([data-theme='nord']) {
    color-scheme: dark;
    --hzt-paper: #2e3440;
    --hzt-panel: #3b4252;
    --hzt-well: #434c5e;
    --hzt-ink: #eceff4;
    --hzt-muted: #9aa5bd;
    --hzt-shadow: #20242e;
    --hzt-error: #e5818a;
    --hzt-on-error: #20242e;
    --hzt-mark: #ebcb8b;
    --hzt-on-mark: #2e3440;
    --hzt-mark-known: transparent;
    --hzt-on-mark-known: #eceff4;
    --hzt-opendata: #d08770;
    --hzt-on-opendata: #20242e;
    --hzt-verb: #8fbcbb;
    --hzt-on-verb: #2e3440;
    --hzt-grid-opacity: 0.05;
    --hzt-screentone-opacity: 0.16;
  }
`,jn=ut`
  :host {
    --hzt-accent: var(--hzt-app-accent, #d8202a);
    --hzt-on-accent: var(--hzt-app-on-accent, #ffffff);
  }

  :host([data-accent='crimson']) {
    --hzt-accent: #d8202a;
    --hzt-on-accent: #ffffff;
  }

  :host([data-accent='cobalt']) {
    --hzt-accent: #1f4ed8;
    --hzt-on-accent: #ffffff;
  }

  :host([data-accent='sun']) {
    --hzt-accent: #f5a300;
    --hzt-on-accent: #1b150d;
  }

  :host([data-accent='frost']) {
    --hzt-accent: #88c0d0;
    --hzt-on-accent: #2e3440;
  }

  :host([data-accent='mono']) {
    --hzt-accent: var(--hzt-ink);
    --hzt-on-accent: var(--hzt-paper);
  }
`,Mn=ut`
  :host {
    display: block;
    font-family: var(--hzt-font-body);
    font-size: var(--hzt-size-body);
    line-height: var(--hzt-line-body);
    color: var(--hzt-ink);
  }
`,Wn=ut`
  h1,
  h2,
  h3,
  .hzt-title {
    margin: 0;
    font-family: var(--hzt-font-display);
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: var(--hzt-tracking-display);
    line-height: var(--hzt-line-display);
    color: var(--hzt-ink);
  }

  h1 {
    font-size: var(--hzt-size-display);
  }

  h2 {
    font-size: var(--hzt-size-title);
  }

  h3 {
    font-size: var(--hzt-size-title);
    letter-spacing: var(--hzt-tracking-title);
  }
`,Hn=ut`
  .hzt-card {
    background: var(--hzt-panel);
    border: var(--hzt-border-panel) solid var(--hzt-ink);
    border-radius: var(--hzt-corner);
    box-shadow: var(--hzt-shadow-card);
    color: var(--hzt-ink);
  }
`,Zn=ut`
  .hzt-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.6rem 1.25rem;
    border: var(--hzt-border-button) solid var(--hzt-ink);
    border-radius: var(--hzt-corner);
    background: var(--hzt-panel);
    color: var(--hzt-ink);
    font-family: var(--hzt-font-body);
    font-weight: 900;
    font-size: var(--hzt-size-label);
    line-height: var(--hzt-line-label);
    letter-spacing: var(--hzt-tracking-label);
    text-transform: uppercase;
    cursor: pointer;
    box-shadow: var(--hzt-shadow-button);
    transition:
      transform var(--hzt-motion-press) var(--hzt-ease),
      box-shadow var(--hzt-motion-press) var(--hzt-ease),
      background-color var(--hzt-motion-press) var(--hzt-ease);
  }

  .hzt-button:hover {
    transform: translate(-2px, -2px);
    box-shadow: 6px 6px 0 var(--hzt-shadow);
  }

  .hzt-button:active {
    transform: translate(var(--hzt-press-translate), var(--hzt-press-translate));
    box-shadow: 0 0 0 var(--hzt-shadow);
  }

  .hzt-button:focus-visible {
    outline: var(--hzt-border-chip) solid var(--hzt-accent);
    outline-offset: 3px;
  }

  .hzt-button[disabled] {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .hzt-button--primary {
    background: var(--hzt-accent);
    color: var(--hzt-on-accent);
  }

  .hzt-button--destructive {
    background: var(--hzt-error);
    color: var(--hzt-on-error);
  }

  .hzt-button--outline {
    background: transparent;
  }

  .hzt-button--text {
    background: transparent;
    border-color: transparent;
    box-shadow: none;
  }

  .hzt-button--text:active {
    transform: translate(1px, 1px);
  }
`,X={designTokens:Ln,themeTokens:Un,accentTokens:jn,hostStyle:Mn,headerStyle:Wn,cardStyle:Hn,buttonStyle:Zn};class Ct extends bt{constructor(){super()}static{this.styles=[X.hostStyle,X.designTokens,X.themeTokens,X.accentTokens,ut`
      :host {
        display: block;
        min-height: 100vh;
        background: var(--hzt-paper);
        color: var(--hzt-ink);
      }
    `]}navigate(t){t.startsWith("/")?window.location.href=window.location.href.concat(t):t.startsWith("http")?window.location.href=t:window.location.href=`${window.location.origin}/${t}`}triggerPageNavigation(t){this.dispatchEvent(new CustomEvent("page-navigation",{detail:{...t},bubbles:!0,composed:!0}))}navigateToPage(t){const e=new URL(window.location.href);e.search="",Object.entries(t).forEach(([a,n])=>e.searchParams.set(a,n)),window.history.replaceState({},"",e.toString())}openNewTab(t){window.open(t,"_blank")}getHref(){return window.location.href}getHash(){const t=location.search.substring(1);return t&&t.length>0?JSON.parse('{"'+decodeURI(t).replace(/"/g,'\\"').replace(/&/g,'","').replace(/=/g,'":"')+'"}'):{}}getHostname(){return window.location.hostname}getQueryParamsURL(){return new URL(this.getHref()).searchParams}connectedCallback(){super.connectedCallback(),this.onPageInit()}onPageInit(){}}const Gn={attribute:!0,type:String,converter:me,reflect:!1,hasChanged:je},Vn=(r=Gn,t,e)=>{const{kind:a,metadata:n}=e;let s=globalThis.litPropertyMetadata.get(n);if(s===void 0&&globalThis.litPropertyMetadata.set(n,s=new Map),a==="setter"&&((r=Object.create(r)).wrapped=!0),s.set(e.name,r),a==="accessor"){const{name:i}=e;return{set(l){const c=t.get.call(this);t.set.call(this,l),this.requestUpdate(i,c,r,!0,l)},init(l){return l!==void 0&&this.C(i,void 0,r,l),l}}}if(a==="setter"){const{name:i}=e;return function(l){const c=this[i];t.call(this,l),this.requestUpdate(i,c,r,!0,l)}}throw Error("Unsupported decorator location: "+a)};function ot(r){return(t,e)=>typeof e=="object"?Vn(r,t,e):((a,n,s)=>{const i=n.hasOwnProperty(s);return n.constructor.createProperty(s,a),i?Object.getOwnPropertyDescriptor(n,s):void 0})(r,t,e)}function nt(r){return ot({...r,state:!0,attribute:!1})}var Kn=Object.defineProperty,qn=Object.getOwnPropertyDescriptor,Ze=(r,t,e,a)=>{for(var n=a>1?void 0:a?qn(t,e):t,s=r.length-1,i;s>=0;s--)(i=r[s])&&(n=(a?i(t,e,n):i(n))||n);return a&&n&&Kn(t,e,n),n};const Se="library";let Mt=class extends Ct{constructor(){super(...arguments),this.currentRoute=Se,this.bookId=""}get pageParam(){const r=this.getQueryParamsURL().get("page");return r==="reading"||r==="dictionary"||r==="options"?r:Se}get routeBookId(){return this.getQueryParamsURL().get("bookId")??""}onPageInit(){this.currentRoute=this.pageParam,this.bookId=this.routeBookId}onPageNavigation({detail:r}){const t=r.page;this.currentRoute=t==="reading"||t==="dictionary"||t==="options"?t:Se,this.bookId=r.bookId??"",this.navigateToPage(r)}_renderPageContent(){switch(this.currentRoute){case"reading":return V`
          <page-reading
            .bookId=${this.bookId}
            @page-navigation="${this.onPageNavigation}"
            class="page-container"
          ></page-reading>`;case"dictionary":return V`
          <page-dictionary
            @page-navigation="${this.onPageNavigation}"
            class="page-container"
          ></page-dictionary>`;case"options":return V`
          <page-options
            @page-navigation="${this.onPageNavigation}"
            class="page-container"
          ></page-options>`;default:return V`
          <page-library
            @page-navigation="${this.onPageNavigation}"
            class="page-container"
          ></page-library>`}}render(){return V`
      <div class="nav-wrap">
        <component-nav-bar
          active="${this.currentRoute}"
          @nav-bar-navigation="${this.onPageNavigation}"
        ></component-nav-bar>
      </div>
      <div id="page-container">
        ${this._renderPageContent()}
      </div>
    `}};Mt.styles=[...Ct.styles,ut`
      :host {
        min-height: 100vh;
        background: var(--hzt-paper);
      }

      .nav-wrap {
        position: sticky;
        top: 0;
        z-index: 10;
      }
    `];Ze([nt()],Mt.prototype,"currentRoute",2);Ze([nt()],Mt.prototype,"bookId",2);Mt=Ze([ye({getApi:()=>({})})],Mt);const yt=(r,t)=>{if(document.createElement(r).constructor===HTMLElement){const e=t,a=()=>class extends e{constructor(){super()}};window.customElements.define(r,a())}};var Xn=Object.defineProperty,Yn=(r,t,e,a)=>{for(var n=void 0,s=r.length-1,i;s>=0;s--)(i=r[s])&&(n=i(t,e,n)||n);return n&&Xn(t,e,n),n};const ur=[{path:"library",label:"Inicio"},{path:"dictionary",label:"Diccionario"},{path:"options",label:"Opciones"}];class Br extends bt{constructor(){super(...arguments),this.active=""}static{this.styles=[X.hostStyle,X.designTokens,X.themeTokens,X.accentTokens,ut`
      .nav-bar {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.5rem;
        padding: 0.75rem 1rem;
        background: var(--hzt-panel);
        border-bottom: var(--hzt-border-panel) solid var(--hzt-ink);
      }

      .nav-link {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0.4rem 1rem;
        border: var(--hzt-border-button) solid var(--hzt-ink);
        border-radius: var(--hzt-corner);
        background: var(--hzt-panel);
        color: var(--hzt-ink);
        font-family: var(--hzt-font-body);
        font-weight: 900;
        font-size: var(--hzt-size-label);
        line-height: var(--hzt-line-label);
        letter-spacing: var(--hzt-tracking-label);
        text-transform: uppercase;
        text-decoration: none;
        cursor: pointer;
        box-shadow: var(--hzt-shadow-button);
        transition:
          transform var(--hzt-motion-press) var(--hzt-ease),
          box-shadow var(--hzt-motion-press) var(--hzt-ease),
          background-color var(--hzt-motion-press) var(--hzt-ease);
      }

      .nav-link:hover {
        transform: translate(-2px, -2px);
        box-shadow: 6px 6px 0 var(--hzt-shadow);
      }

      .nav-link:active {
        transform: translate(var(--hzt-press-translate), var(--hzt-press-translate));
        box-shadow: 0 0 0 var(--hzt-shadow);
      }

      .nav-link:focus-visible {
        outline: var(--hzt-border-chip) solid var(--hzt-accent);
        outline-offset: 3px;
      }

      .nav-link--active {
        background: var(--hzt-accent);
        color: var(--hzt-on-accent);
        transform: translate(var(--hzt-press-translate), var(--hzt-press-translate));
        box-shadow: 0 0 0 var(--hzt-shadow);
      }
    `]}triggerNavigation(t){this.dispatchEvent(new CustomEvent("nav-bar-navigation",{detail:{page:t},bubbles:!0,composed:!0}))}render(){const t=this.active||ur[0].path;return V`
      <nav class="nav-bar" aria-label="Navegación principal">
        ${ur.map(e=>V`
            <button
              class="nav-link ${t===e.path?"nav-link--active":""}"
              @click=${()=>this.triggerNavigation(e.path)}
              aria-current=${t===e.path?"page":"false"}
              >${e.label}</button
            >
          `)}
      </nav>
    `}}Yn([ot({type:String})],Br.prototype,"active");yt("component-nav-bar",Br);const Jn="hiztegi-db",Qn=2,fr={books:{keyPath:"id"},chapters:{keyPath:"id"},progress:{keyPath:"bookId"},dictionary:{keyPath:"word"},assets:{keyPath:"id",index:{name:"bookId",keyPath:"bookId"}}};let Ce=null;const Wt=()=>(Ce||(Ce=new Promise((r,t)=>{const e=indexedDB.open(Jn,Qn);e.onupgradeneeded=()=>{const a=e.result;Object.keys(fr).forEach(n=>{if(!a.objectStoreNames.contains(n)){const s=fr[n],i=a.createObjectStore(n,{keyPath:s.keyPath});s.index&&i.createIndex(s.index.name,s.index.keyPath)}})},e.onsuccess=()=>r(e.result),e.onerror=()=>t(e.error)})),Ce),Qt=r=>new Promise((t,e)=>{r.onsuccess=()=>t(r.result),r.onerror=()=>e(r.error)}),Rr=(r,t,e)=>Wt().then(a=>new Promise((n,s)=>{const i=Array.isArray(r)?r:[r],l=a.transaction(i,t),c={};i.forEach(m=>{c[m]=l.objectStore(m)});try{e(c)}catch(m){l.abort(),s(m);return}l.oncomplete=()=>n(),l.onerror=()=>s(l.error),l.onabort=()=>s(l.error)})),Ge=async r=>{const t=await Wt();return Qt(t.transaction(r,"readonly").objectStore(r).getAll())},Ve=async(r,t)=>{const e=await Wt();return Qt(e.transaction(r,"readonly").objectStore(r).get(t))},ta=async(r,t,e)=>{const a=await Wt();return Qt(a.transaction(r,"readonly").objectStore(r).index(t).getAll(e))},Fr=async(r,t)=>{const e=await Wt();return Qt(e.transaction(r,"readwrite").objectStore(r).put(t))},ea=async(r,t)=>{const e=await Wt();return Qt(e.transaction(r,"readwrite").objectStore(r).delete(t))},ra=async(r,t)=>{const e=crypto.randomUUID(),a={id:e,title:r.title,format:t,addedAt:new Date().toISOString(),chapterIds:[]},n=r.chapters.map((i,l)=>({id:crypto.randomUUID(),bookId:e,index:l,title:i.title,text:i.text,...i.blocks?{blocks:i.blocks}:{}})),s=(r.assets??[]).map(i=>({...i,bookId:e}));return a.chapterIds=n.map(i=>i.id),await Rr(["books","chapters","assets"],"readwrite",i=>{i.books.put(a),n.forEach(l=>i.chapters.put(l)),s.forEach(l=>i.assets.put(l))}),a},na=async()=>Ge("books"),Lr=async r=>Ve("books",r),aa=async r=>(await Ge("chapters")).filter(e=>e.bookId===r).sort((e,a)=>e.index-a.index),Ur=async r=>ta("assets","bookId",r),sa=async r=>{const t=await Lr(r);if(!t)return;const e=await Ur(r);await Rr(["books","chapters","progress","assets"],"readwrite",a=>{a.books.delete(r),t.chapterIds.forEach(n=>a.chapters.delete(n)),a.progress.delete(r),e.forEach(n=>a.assets.delete(n.id))})},ia=async r=>{await Fr("progress",r)},jr=async r=>Ve("progress",r);var ie=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function oa(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}function oe(r){throw new Error('Could not dynamically require "'+r+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var Ae={exports:{}};var mr;function la(){return mr||(mr=1,(function(r,t){(function(e){r.exports=e()})(function(){return(function e(a,n,s){function i(m,y){if(!n[m]){if(!a[m]){var v=typeof oe=="function"&&oe;if(!y&&v)return v(m,!0);if(l)return l(m,!0);var k=new Error("Cannot find module '"+m+"'");throw k.code="MODULE_NOT_FOUND",k}var p=n[m]={exports:{}};a[m][0].call(p.exports,function(b){var d=a[m][1][b];return i(d||b)},p,p.exports,e,a,n,s)}return n[m].exports}for(var l=typeof oe=="function"&&oe,c=0;c<s.length;c++)i(s[c]);return i})({1:[function(e,a,n){var s=e("./utils"),i=e("./support"),l="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";n.encode=function(c){for(var m,y,v,k,p,b,d,f=[],u=0,w=c.length,z=w,S=s.getTypeOf(c)!=="string";u<c.length;)z=w-u,v=S?(m=c[u++],y=u<w?c[u++]:0,u<w?c[u++]:0):(m=c.charCodeAt(u++),y=u<w?c.charCodeAt(u++):0,u<w?c.charCodeAt(u++):0),k=m>>2,p=(3&m)<<4|y>>4,b=1<z?(15&y)<<2|v>>6:64,d=2<z?63&v:64,f.push(l.charAt(k)+l.charAt(p)+l.charAt(b)+l.charAt(d));return f.join("")},n.decode=function(c){var m,y,v,k,p,b,d=0,f=0,u="data:";if(c.substr(0,u.length)===u)throw new Error("Invalid base64 input, it looks like a data url.");var w,z=3*(c=c.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(c.charAt(c.length-1)===l.charAt(64)&&z--,c.charAt(c.length-2)===l.charAt(64)&&z--,z%1!=0)throw new Error("Invalid base64 input, bad content length.");for(w=i.uint8array?new Uint8Array(0|z):new Array(0|z);d<c.length;)m=l.indexOf(c.charAt(d++))<<2|(k=l.indexOf(c.charAt(d++)))>>4,y=(15&k)<<4|(p=l.indexOf(c.charAt(d++)))>>2,v=(3&p)<<6|(b=l.indexOf(c.charAt(d++))),w[f++]=m,p!==64&&(w[f++]=y),b!==64&&(w[f++]=v);return w}},{"./support":30,"./utils":32}],2:[function(e,a,n){var s=e("./external"),i=e("./stream/DataWorker"),l=e("./stream/Crc32Probe"),c=e("./stream/DataLengthProbe");function m(y,v,k,p,b){this.compressedSize=y,this.uncompressedSize=v,this.crc32=k,this.compression=p,this.compressedContent=b}m.prototype={getContentWorker:function(){var y=new i(s.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new c("data_length")),v=this;return y.on("end",function(){if(this.streamInfo.data_length!==v.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),y},getCompressedWorker:function(){return new i(s.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},m.createWorkerFrom=function(y,v,k){return y.pipe(new l).pipe(new c("uncompressedSize")).pipe(v.compressWorker(k)).pipe(new c("compressedSize")).withStreamInfo("compression",v)},a.exports=m},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(e,a,n){var s=e("./stream/GenericWorker");n.STORE={magic:"\0\0",compressWorker:function(){return new s("STORE compression")},uncompressWorker:function(){return new s("STORE decompression")}},n.DEFLATE=e("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(e,a,n){var s=e("./utils"),i=(function(){for(var l,c=[],m=0;m<256;m++){l=m;for(var y=0;y<8;y++)l=1&l?3988292384^l>>>1:l>>>1;c[m]=l}return c})();a.exports=function(l,c){return l!==void 0&&l.length?s.getTypeOf(l)!=="string"?(function(m,y,v,k){var p=i,b=k+v;m^=-1;for(var d=k;d<b;d++)m=m>>>8^p[255&(m^y[d])];return-1^m})(0|c,l,l.length,0):(function(m,y,v,k){var p=i,b=k+v;m^=-1;for(var d=k;d<b;d++)m=m>>>8^p[255&(m^y.charCodeAt(d))];return-1^m})(0|c,l,l.length,0):0}},{"./utils":32}],5:[function(e,a,n){n.base64=!1,n.binary=!1,n.dir=!1,n.createFolders=!0,n.date=null,n.compression=null,n.compressionOptions=null,n.comment=null,n.unixPermissions=null,n.dosPermissions=null},{}],6:[function(e,a,n){var s=null;s=typeof Promise<"u"?Promise:e("lie"),a.exports={Promise:s}},{lie:37}],7:[function(e,a,n){var s=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",i=e("pako"),l=e("./utils"),c=e("./stream/GenericWorker"),m=s?"uint8array":"array";function y(v,k){c.call(this,"FlateWorker/"+v),this._pako=null,this._pakoAction=v,this._pakoOptions=k,this.meta={}}n.magic="\b\0",l.inherits(y,c),y.prototype.processChunk=function(v){this.meta=v.meta,this._pako===null&&this._createPako(),this._pako.push(l.transformTo(m,v.data),!1)},y.prototype.flush=function(){c.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},y.prototype.cleanUp=function(){c.prototype.cleanUp.call(this),this._pako=null},y.prototype._createPako=function(){this._pako=new i[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var v=this;this._pako.onData=function(k){v.push({data:k,meta:v.meta})}},n.compressWorker=function(v){return new y("Deflate",v)},n.uncompressWorker=function(){return new y("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(e,a,n){function s(p,b){var d,f="";for(d=0;d<b;d++)f+=String.fromCharCode(255&p),p>>>=8;return f}function i(p,b,d,f,u,w){var z,S,$=p.file,R=p.compression,T=w!==m.utf8encode,U=l.transformTo("string",w($.name)),O=l.transformTo("string",m.utf8encode($.name)),H=$.comment,Q=l.transformTo("string",w(H)),x=l.transformTo("string",m.utf8encode(H)),N=O.length!==$.name.length,h=x.length!==H.length,B="",et="",j="",rt=$.dir,M=$.date,tt={crc32:0,compressedSize:0,uncompressedSize:0};b&&!d||(tt.crc32=p.crc32,tt.compressedSize=p.compressedSize,tt.uncompressedSize=p.uncompressedSize);var I=0;b&&(I|=8),T||!N&&!h||(I|=2048);var A=0,J=0;rt&&(A|=16),u==="UNIX"?(J=798,A|=(function(G,ct){var vt=G;return G||(vt=ct?16893:33204),(65535&vt)<<16})($.unixPermissions,rt)):(J=20,A|=(function(G){return 63&(G||0)})($.dosPermissions)),z=M.getUTCHours(),z<<=6,z|=M.getUTCMinutes(),z<<=5,z|=M.getUTCSeconds()/2,S=M.getUTCFullYear()-1980,S<<=4,S|=M.getUTCMonth()+1,S<<=5,S|=M.getUTCDate(),N&&(et=s(1,1)+s(y(U),4)+O,B+="up"+s(et.length,2)+et),h&&(j=s(1,1)+s(y(Q),4)+x,B+="uc"+s(j.length,2)+j);var K="";return K+=`
\0`,K+=s(I,2),K+=R.magic,K+=s(z,2),K+=s(S,2),K+=s(tt.crc32,4),K+=s(tt.compressedSize,4),K+=s(tt.uncompressedSize,4),K+=s(U.length,2),K+=s(B.length,2),{fileRecord:v.LOCAL_FILE_HEADER+K+U+B,dirRecord:v.CENTRAL_FILE_HEADER+s(J,2)+K+s(Q.length,2)+"\0\0\0\0"+s(A,4)+s(f,4)+U+B+Q}}var l=e("../utils"),c=e("../stream/GenericWorker"),m=e("../utf8"),y=e("../crc32"),v=e("../signature");function k(p,b,d,f){c.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=b,this.zipPlatform=d,this.encodeFileName=f,this.streamFiles=p,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}l.inherits(k,c),k.prototype.push=function(p){var b=p.meta.percent||0,d=this.entriesCount,f=this._sources.length;this.accumulate?this.contentBuffer.push(p):(this.bytesWritten+=p.data.length,c.prototype.push.call(this,{data:p.data,meta:{currentFile:this.currentFile,percent:d?(b+100*(d-f-1))/d:100}}))},k.prototype.openedSource=function(p){this.currentSourceOffset=this.bytesWritten,this.currentFile=p.file.name;var b=this.streamFiles&&!p.file.dir;if(b){var d=i(p,b,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:d.fileRecord,meta:{percent:0}})}else this.accumulate=!0},k.prototype.closedSource=function(p){this.accumulate=!1;var b=this.streamFiles&&!p.file.dir,d=i(p,b,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(d.dirRecord),b)this.push({data:(function(f){return v.DATA_DESCRIPTOR+s(f.crc32,4)+s(f.compressedSize,4)+s(f.uncompressedSize,4)})(p),meta:{percent:100}});else for(this.push({data:d.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},k.prototype.flush=function(){for(var p=this.bytesWritten,b=0;b<this.dirRecords.length;b++)this.push({data:this.dirRecords[b],meta:{percent:100}});var d=this.bytesWritten-p,f=(function(u,w,z,S,$){var R=l.transformTo("string",$(S));return v.CENTRAL_DIRECTORY_END+"\0\0\0\0"+s(u,2)+s(u,2)+s(w,4)+s(z,4)+s(R.length,2)+R})(this.dirRecords.length,d,p,this.zipComment,this.encodeFileName);this.push({data:f,meta:{percent:100}})},k.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},k.prototype.registerPrevious=function(p){this._sources.push(p);var b=this;return p.on("data",function(d){b.processChunk(d)}),p.on("end",function(){b.closedSource(b.previous.streamInfo),b._sources.length?b.prepareNextSource():b.end()}),p.on("error",function(d){b.error(d)}),this},k.prototype.resume=function(){return!!c.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},k.prototype.error=function(p){var b=this._sources;if(!c.prototype.error.call(this,p))return!1;for(var d=0;d<b.length;d++)try{b[d].error(p)}catch{}return!0},k.prototype.lock=function(){c.prototype.lock.call(this);for(var p=this._sources,b=0;b<p.length;b++)p[b].lock()},a.exports=k},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(e,a,n){var s=e("../compressions"),i=e("./ZipFileWorker");n.generateWorker=function(l,c,m){var y=new i(c.streamFiles,m,c.platform,c.encodeFileName),v=0;try{l.forEach(function(k,p){v++;var b=(function(w,z){var S=w||z,$=s[S];if(!$)throw new Error(S+" is not a valid compression method !");return $})(p.options.compression,c.compression),d=p.options.compressionOptions||c.compressionOptions||{},f=p.dir,u=p.date;p._compressWorker(b,d).withStreamInfo("file",{name:k,dir:f,date:u,comment:p.comment||"",unixPermissions:p.unixPermissions,dosPermissions:p.dosPermissions}).pipe(y)}),y.entriesCount=v}catch(k){y.error(k)}return y}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(e,a,n){function s(){if(!(this instanceof s))return new s;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var i=new s;for(var l in this)typeof this[l]!="function"&&(i[l]=this[l]);return i}}(s.prototype=e("./object")).loadAsync=e("./load"),s.support=e("./support"),s.defaults=e("./defaults"),s.version="3.10.1",s.loadAsync=function(i,l){return new s().loadAsync(i,l)},s.external=e("./external"),a.exports=s},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(e,a,n){var s=e("./utils"),i=e("./external"),l=e("./utf8"),c=e("./zipEntries"),m=e("./stream/Crc32Probe"),y=e("./nodejsUtils");function v(k){return new i.Promise(function(p,b){var d=k.decompressed.getContentWorker().pipe(new m);d.on("error",function(f){b(f)}).on("end",function(){d.streamInfo.crc32!==k.decompressed.crc32?b(new Error("Corrupted zip : CRC32 mismatch")):p()}).resume()})}a.exports=function(k,p){var b=this;return p=s.extend(p||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:l.utf8decode}),y.isNode&&y.isStream(k)?i.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):s.prepareContent("the loaded zip file",k,!0,p.optimizedBinaryString,p.base64).then(function(d){var f=new c(p);return f.load(d),f}).then(function(d){var f=[i.Promise.resolve(d)],u=d.files;if(p.checkCRC32)for(var w=0;w<u.length;w++)f.push(v(u[w]));return i.Promise.all(f)}).then(function(d){for(var f=d.shift(),u=f.files,w=0;w<u.length;w++){var z=u[w],S=z.fileNameStr,$=s.resolve(z.fileNameStr);b.file($,z.decompressed,{binary:!0,optimizedBinaryString:!0,date:z.date,dir:z.dir,comment:z.fileCommentStr.length?z.fileCommentStr:null,unixPermissions:z.unixPermissions,dosPermissions:z.dosPermissions,createFolders:p.createFolders}),z.dir||(b.file($).unsafeOriginalName=S)}return f.zipComment.length&&(b.comment=f.zipComment),b})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(e,a,n){var s=e("../utils"),i=e("../stream/GenericWorker");function l(c,m){i.call(this,"Nodejs stream input adapter for "+c),this._upstreamEnded=!1,this._bindStream(m)}s.inherits(l,i),l.prototype._bindStream=function(c){var m=this;(this._stream=c).pause(),c.on("data",function(y){m.push({data:y,meta:{percent:0}})}).on("error",function(y){m.isPaused?this.generatedError=y:m.error(y)}).on("end",function(){m.isPaused?m._upstreamEnded=!0:m.end()})},l.prototype.pause=function(){return!!i.prototype.pause.call(this)&&(this._stream.pause(),!0)},l.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},a.exports=l},{"../stream/GenericWorker":28,"../utils":32}],13:[function(e,a,n){var s=e("readable-stream").Readable;function i(l,c,m){s.call(this,c),this._helper=l;var y=this;l.on("data",function(v,k){y.push(v)||y._helper.pause(),m&&m(k)}).on("error",function(v){y.emit("error",v)}).on("end",function(){y.push(null)})}e("../utils").inherits(i,s),i.prototype._read=function(){this._helper.resume()},a.exports=i},{"../utils":32,"readable-stream":16}],14:[function(e,a,n){a.exports={isNode:typeof Buffer<"u",newBufferFrom:function(s,i){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(s,i);if(typeof s=="number")throw new Error('The "data" argument must not be a number');return new Buffer(s,i)},allocBuffer:function(s){if(Buffer.alloc)return Buffer.alloc(s);var i=new Buffer(s);return i.fill(0),i},isBuffer:function(s){return Buffer.isBuffer(s)},isStream:function(s){return s&&typeof s.on=="function"&&typeof s.pause=="function"&&typeof s.resume=="function"}}},{}],15:[function(e,a,n){function s($,R,T){var U,O=l.getTypeOf(R),H=l.extend(T||{},y);H.date=H.date||new Date,H.compression!==null&&(H.compression=H.compression.toUpperCase()),typeof H.unixPermissions=="string"&&(H.unixPermissions=parseInt(H.unixPermissions,8)),H.unixPermissions&&16384&H.unixPermissions&&(H.dir=!0),H.dosPermissions&&16&H.dosPermissions&&(H.dir=!0),H.dir&&($=u($)),H.createFolders&&(U=f($))&&w.call(this,U,!0);var Q=O==="string"&&H.binary===!1&&H.base64===!1;T&&T.binary!==void 0||(H.binary=!Q),(R instanceof v&&R.uncompressedSize===0||H.dir||!R||R.length===0)&&(H.base64=!1,H.binary=!0,R="",H.compression="STORE",O="string");var x=null;x=R instanceof v||R instanceof c?R:b.isNode&&b.isStream(R)?new d($,R):l.prepareContent($,R,H.binary,H.optimizedBinaryString,H.base64);var N=new k($,x,H);this.files[$]=N}var i=e("./utf8"),l=e("./utils"),c=e("./stream/GenericWorker"),m=e("./stream/StreamHelper"),y=e("./defaults"),v=e("./compressedObject"),k=e("./zipObject"),p=e("./generate"),b=e("./nodejsUtils"),d=e("./nodejs/NodejsStreamInputAdapter"),f=function($){$.slice(-1)==="/"&&($=$.substring(0,$.length-1));var R=$.lastIndexOf("/");return 0<R?$.substring(0,R):""},u=function($){return $.slice(-1)!=="/"&&($+="/"),$},w=function($,R){return R=R!==void 0?R:y.createFolders,$=u($),this.files[$]||s.call(this,$,null,{dir:!0,createFolders:R}),this.files[$]};function z($){return Object.prototype.toString.call($)==="[object RegExp]"}var S={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function($){var R,T,U;for(R in this.files)U=this.files[R],(T=R.slice(this.root.length,R.length))&&R.slice(0,this.root.length)===this.root&&$(T,U)},filter:function($){var R=[];return this.forEach(function(T,U){$(T,U)&&R.push(U)}),R},file:function($,R,T){if(arguments.length!==1)return $=this.root+$,s.call(this,$,R,T),this;if(z($)){var U=$;return this.filter(function(H,Q){return!Q.dir&&U.test(H)})}var O=this.files[this.root+$];return O&&!O.dir?O:null},folder:function($){if(!$)return this;if(z($))return this.filter(function(O,H){return H.dir&&$.test(O)});var R=this.root+$,T=w.call(this,R),U=this.clone();return U.root=T.name,U},remove:function($){$=this.root+$;var R=this.files[$];if(R||($.slice(-1)!=="/"&&($+="/"),R=this.files[$]),R&&!R.dir)delete this.files[$];else for(var T=this.filter(function(O,H){return H.name.slice(0,$.length)===$}),U=0;U<T.length;U++)delete this.files[T[U].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function($){var R,T={};try{if((T=l.extend($||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:i.utf8encode})).type=T.type.toLowerCase(),T.compression=T.compression.toUpperCase(),T.type==="binarystring"&&(T.type="string"),!T.type)throw new Error("No output type specified.");l.checkSupport(T.type),T.platform!=="darwin"&&T.platform!=="freebsd"&&T.platform!=="linux"&&T.platform!=="sunos"||(T.platform="UNIX"),T.platform==="win32"&&(T.platform="DOS");var U=T.comment||this.comment||"";R=p.generateWorker(this,T,U)}catch(O){(R=new c("error")).error(O)}return new m(R,T.type||"string",T.mimeType)},generateAsync:function($,R){return this.generateInternalStream($).accumulate(R)},generateNodeStream:function($,R){return($=$||{}).type||($.type="nodebuffer"),this.generateInternalStream($).toNodejsStream(R)}};a.exports=S},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(e,a,n){a.exports=e("stream")},{stream:void 0}],17:[function(e,a,n){var s=e("./DataReader");function i(l){s.call(this,l);for(var c=0;c<this.data.length;c++)l[c]=255&l[c]}e("../utils").inherits(i,s),i.prototype.byteAt=function(l){return this.data[this.zero+l]},i.prototype.lastIndexOfSignature=function(l){for(var c=l.charCodeAt(0),m=l.charCodeAt(1),y=l.charCodeAt(2),v=l.charCodeAt(3),k=this.length-4;0<=k;--k)if(this.data[k]===c&&this.data[k+1]===m&&this.data[k+2]===y&&this.data[k+3]===v)return k-this.zero;return-1},i.prototype.readAndCheckSignature=function(l){var c=l.charCodeAt(0),m=l.charCodeAt(1),y=l.charCodeAt(2),v=l.charCodeAt(3),k=this.readData(4);return c===k[0]&&m===k[1]&&y===k[2]&&v===k[3]},i.prototype.readData=function(l){if(this.checkOffset(l),l===0)return[];var c=this.data.slice(this.zero+this.index,this.zero+this.index+l);return this.index+=l,c},a.exports=i},{"../utils":32,"./DataReader":18}],18:[function(e,a,n){var s=e("../utils");function i(l){this.data=l,this.length=l.length,this.index=0,this.zero=0}i.prototype={checkOffset:function(l){this.checkIndex(this.index+l)},checkIndex:function(l){if(this.length<this.zero+l||l<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+l+"). Corrupted zip ?")},setIndex:function(l){this.checkIndex(l),this.index=l},skip:function(l){this.setIndex(this.index+l)},byteAt:function(){},readInt:function(l){var c,m=0;for(this.checkOffset(l),c=this.index+l-1;c>=this.index;c--)m=(m<<8)+this.byteAt(c);return this.index+=l,m},readString:function(l){return s.transformTo("string",this.readData(l))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var l=this.readInt(4);return new Date(Date.UTC(1980+(l>>25&127),(l>>21&15)-1,l>>16&31,l>>11&31,l>>5&63,(31&l)<<1))}},a.exports=i},{"../utils":32}],19:[function(e,a,n){var s=e("./Uint8ArrayReader");function i(l){s.call(this,l)}e("../utils").inherits(i,s),i.prototype.readData=function(l){this.checkOffset(l);var c=this.data.slice(this.zero+this.index,this.zero+this.index+l);return this.index+=l,c},a.exports=i},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(e,a,n){var s=e("./DataReader");function i(l){s.call(this,l)}e("../utils").inherits(i,s),i.prototype.byteAt=function(l){return this.data.charCodeAt(this.zero+l)},i.prototype.lastIndexOfSignature=function(l){return this.data.lastIndexOf(l)-this.zero},i.prototype.readAndCheckSignature=function(l){return l===this.readData(4)},i.prototype.readData=function(l){this.checkOffset(l);var c=this.data.slice(this.zero+this.index,this.zero+this.index+l);return this.index+=l,c},a.exports=i},{"../utils":32,"./DataReader":18}],21:[function(e,a,n){var s=e("./ArrayReader");function i(l){s.call(this,l)}e("../utils").inherits(i,s),i.prototype.readData=function(l){if(this.checkOffset(l),l===0)return new Uint8Array(0);var c=this.data.subarray(this.zero+this.index,this.zero+this.index+l);return this.index+=l,c},a.exports=i},{"../utils":32,"./ArrayReader":17}],22:[function(e,a,n){var s=e("../utils"),i=e("../support"),l=e("./ArrayReader"),c=e("./StringReader"),m=e("./NodeBufferReader"),y=e("./Uint8ArrayReader");a.exports=function(v){var k=s.getTypeOf(v);return s.checkSupport(k),k!=="string"||i.uint8array?k==="nodebuffer"?new m(v):i.uint8array?new y(s.transformTo("uint8array",v)):new l(s.transformTo("array",v)):new c(v)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(e,a,n){n.LOCAL_FILE_HEADER="PK",n.CENTRAL_FILE_HEADER="PK",n.CENTRAL_DIRECTORY_END="PK",n.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",n.ZIP64_CENTRAL_DIRECTORY_END="PK",n.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(e,a,n){var s=e("./GenericWorker"),i=e("../utils");function l(c){s.call(this,"ConvertWorker to "+c),this.destType=c}i.inherits(l,s),l.prototype.processChunk=function(c){this.push({data:i.transformTo(this.destType,c.data),meta:c.meta})},a.exports=l},{"../utils":32,"./GenericWorker":28}],25:[function(e,a,n){var s=e("./GenericWorker"),i=e("../crc32");function l(){s.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}e("../utils").inherits(l,s),l.prototype.processChunk=function(c){this.streamInfo.crc32=i(c.data,this.streamInfo.crc32||0),this.push(c)},a.exports=l},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(e,a,n){var s=e("../utils"),i=e("./GenericWorker");function l(c){i.call(this,"DataLengthProbe for "+c),this.propName=c,this.withStreamInfo(c,0)}s.inherits(l,i),l.prototype.processChunk=function(c){if(c){var m=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=m+c.data.length}i.prototype.processChunk.call(this,c)},a.exports=l},{"../utils":32,"./GenericWorker":28}],27:[function(e,a,n){var s=e("../utils"),i=e("./GenericWorker");function l(c){i.call(this,"DataWorker");var m=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,c.then(function(y){m.dataIsReady=!0,m.data=y,m.max=y&&y.length||0,m.type=s.getTypeOf(y),m.isPaused||m._tickAndRepeat()},function(y){m.error(y)})}s.inherits(l,i),l.prototype.cleanUp=function(){i.prototype.cleanUp.call(this),this.data=null},l.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,s.delay(this._tickAndRepeat,[],this)),!0)},l.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(s.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},l.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var c=null,m=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":c=this.data.substring(this.index,m);break;case"uint8array":c=this.data.subarray(this.index,m);break;case"array":case"nodebuffer":c=this.data.slice(this.index,m)}return this.index=m,this.push({data:c,meta:{percent:this.max?this.index/this.max*100:0}})},a.exports=l},{"../utils":32,"./GenericWorker":28}],28:[function(e,a,n){function s(i){this.name=i||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}s.prototype={push:function(i){this.emit("data",i)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(i){this.emit("error",i)}return!0},error:function(i){return!this.isFinished&&(this.isPaused?this.generatedError=i:(this.isFinished=!0,this.emit("error",i),this.previous&&this.previous.error(i),this.cleanUp()),!0)},on:function(i,l){return this._listeners[i].push(l),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(i,l){if(this._listeners[i])for(var c=0;c<this._listeners[i].length;c++)this._listeners[i][c].call(this,l)},pipe:function(i){return i.registerPrevious(this)},registerPrevious:function(i){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=i.streamInfo,this.mergeStreamInfo(),this.previous=i;var l=this;return i.on("data",function(c){l.processChunk(c)}),i.on("end",function(){l.end()}),i.on("error",function(c){l.error(c)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var i=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),i=!0),this.previous&&this.previous.resume(),!i},flush:function(){},processChunk:function(i){this.push(i)},withStreamInfo:function(i,l){return this.extraStreamInfo[i]=l,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var i in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,i)&&(this.streamInfo[i]=this.extraStreamInfo[i])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var i="Worker "+this.name;return this.previous?this.previous+" -> "+i:i}},a.exports=s},{}],29:[function(e,a,n){var s=e("../utils"),i=e("./ConvertWorker"),l=e("./GenericWorker"),c=e("../base64"),m=e("../support"),y=e("../external"),v=null;if(m.nodestream)try{v=e("../nodejs/NodejsStreamOutputAdapter")}catch{}function k(b,d){return new y.Promise(function(f,u){var w=[],z=b._internalType,S=b._outputType,$=b._mimeType;b.on("data",function(R,T){w.push(R),d&&d(T)}).on("error",function(R){w=[],u(R)}).on("end",function(){try{var R=(function(T,U,O){switch(T){case"blob":return s.newBlob(s.transformTo("arraybuffer",U),O);case"base64":return c.encode(U);default:return s.transformTo(T,U)}})(S,(function(T,U){var O,H=0,Q=null,x=0;for(O=0;O<U.length;O++)x+=U[O].length;switch(T){case"string":return U.join("");case"array":return Array.prototype.concat.apply([],U);case"uint8array":for(Q=new Uint8Array(x),O=0;O<U.length;O++)Q.set(U[O],H),H+=U[O].length;return Q;case"nodebuffer":return Buffer.concat(U);default:throw new Error("concat : unsupported type '"+T+"'")}})(z,w),$);f(R)}catch(T){u(T)}w=[]}).resume()})}function p(b,d,f){var u=d;switch(d){case"blob":case"arraybuffer":u="uint8array";break;case"base64":u="string"}try{this._internalType=u,this._outputType=d,this._mimeType=f,s.checkSupport(u),this._worker=b.pipe(new i(u)),b.lock()}catch(w){this._worker=new l("error"),this._worker.error(w)}}p.prototype={accumulate:function(b){return k(this,b)},on:function(b,d){var f=this;return b==="data"?this._worker.on(b,function(u){d.call(f,u.data,u.meta)}):this._worker.on(b,function(){s.delay(d,arguments,f)}),this},resume:function(){return s.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(b){if(s.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new v(this,{objectMode:this._outputType!=="nodebuffer"},b)}},a.exports=p},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(e,a,n){if(n.base64=!0,n.array=!0,n.string=!0,n.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",n.nodebuffer=typeof Buffer<"u",n.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")n.blob=!1;else{var s=new ArrayBuffer(0);try{n.blob=new Blob([s],{type:"application/zip"}).size===0}catch{try{var i=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);i.append(s),n.blob=i.getBlob("application/zip").size===0}catch{n.blob=!1}}}try{n.nodestream=!!e("readable-stream").Readable}catch{n.nodestream=!1}},{"readable-stream":16}],31:[function(e,a,n){for(var s=e("./utils"),i=e("./support"),l=e("./nodejsUtils"),c=e("./stream/GenericWorker"),m=new Array(256),y=0;y<256;y++)m[y]=252<=y?6:248<=y?5:240<=y?4:224<=y?3:192<=y?2:1;m[254]=m[254]=1;function v(){c.call(this,"utf-8 decode"),this.leftOver=null}function k(){c.call(this,"utf-8 encode")}n.utf8encode=function(p){return i.nodebuffer?l.newBufferFrom(p,"utf-8"):(function(b){var d,f,u,w,z,S=b.length,$=0;for(w=0;w<S;w++)(64512&(f=b.charCodeAt(w)))==55296&&w+1<S&&(64512&(u=b.charCodeAt(w+1)))==56320&&(f=65536+(f-55296<<10)+(u-56320),w++),$+=f<128?1:f<2048?2:f<65536?3:4;for(d=i.uint8array?new Uint8Array($):new Array($),w=z=0;z<$;w++)(64512&(f=b.charCodeAt(w)))==55296&&w+1<S&&(64512&(u=b.charCodeAt(w+1)))==56320&&(f=65536+(f-55296<<10)+(u-56320),w++),f<128?d[z++]=f:(f<2048?d[z++]=192|f>>>6:(f<65536?d[z++]=224|f>>>12:(d[z++]=240|f>>>18,d[z++]=128|f>>>12&63),d[z++]=128|f>>>6&63),d[z++]=128|63&f);return d})(p)},n.utf8decode=function(p){return i.nodebuffer?s.transformTo("nodebuffer",p).toString("utf-8"):(function(b){var d,f,u,w,z=b.length,S=new Array(2*z);for(d=f=0;d<z;)if((u=b[d++])<128)S[f++]=u;else if(4<(w=m[u]))S[f++]=65533,d+=w-1;else{for(u&=w===2?31:w===3?15:7;1<w&&d<z;)u=u<<6|63&b[d++],w--;1<w?S[f++]=65533:u<65536?S[f++]=u:(u-=65536,S[f++]=55296|u>>10&1023,S[f++]=56320|1023&u)}return S.length!==f&&(S.subarray?S=S.subarray(0,f):S.length=f),s.applyFromCharCode(S)})(p=s.transformTo(i.uint8array?"uint8array":"array",p))},s.inherits(v,c),v.prototype.processChunk=function(p){var b=s.transformTo(i.uint8array?"uint8array":"array",p.data);if(this.leftOver&&this.leftOver.length){if(i.uint8array){var d=b;(b=new Uint8Array(d.length+this.leftOver.length)).set(this.leftOver,0),b.set(d,this.leftOver.length)}else b=this.leftOver.concat(b);this.leftOver=null}var f=(function(w,z){var S;for((z=z||w.length)>w.length&&(z=w.length),S=z-1;0<=S&&(192&w[S])==128;)S--;return S<0||S===0?z:S+m[w[S]]>z?S:z})(b),u=b;f!==b.length&&(i.uint8array?(u=b.subarray(0,f),this.leftOver=b.subarray(f,b.length)):(u=b.slice(0,f),this.leftOver=b.slice(f,b.length))),this.push({data:n.utf8decode(u),meta:p.meta})},v.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:n.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},n.Utf8DecodeWorker=v,s.inherits(k,c),k.prototype.processChunk=function(p){this.push({data:n.utf8encode(p.data),meta:p.meta})},n.Utf8EncodeWorker=k},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(e,a,n){var s=e("./support"),i=e("./base64"),l=e("./nodejsUtils"),c=e("./external");function m(d){return d}function y(d,f){for(var u=0;u<d.length;++u)f[u]=255&d.charCodeAt(u);return f}e("setimmediate"),n.newBlob=function(d,f){n.checkSupport("blob");try{return new Blob([d],{type:f})}catch{try{var u=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return u.append(d),u.getBlob(f)}catch{throw new Error("Bug : can't construct the Blob.")}}};var v={stringifyByChunk:function(d,f,u){var w=[],z=0,S=d.length;if(S<=u)return String.fromCharCode.apply(null,d);for(;z<S;)f==="array"||f==="nodebuffer"?w.push(String.fromCharCode.apply(null,d.slice(z,Math.min(z+u,S)))):w.push(String.fromCharCode.apply(null,d.subarray(z,Math.min(z+u,S)))),z+=u;return w.join("")},stringifyByChar:function(d){for(var f="",u=0;u<d.length;u++)f+=String.fromCharCode(d[u]);return f},applyCanBeUsed:{uint8array:(function(){try{return s.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return s.nodebuffer&&String.fromCharCode.apply(null,l.allocBuffer(1)).length===1}catch{return!1}})()}};function k(d){var f=65536,u=n.getTypeOf(d),w=!0;if(u==="uint8array"?w=v.applyCanBeUsed.uint8array:u==="nodebuffer"&&(w=v.applyCanBeUsed.nodebuffer),w)for(;1<f;)try{return v.stringifyByChunk(d,u,f)}catch{f=Math.floor(f/2)}return v.stringifyByChar(d)}function p(d,f){for(var u=0;u<d.length;u++)f[u]=d[u];return f}n.applyFromCharCode=k;var b={};b.string={string:m,array:function(d){return y(d,new Array(d.length))},arraybuffer:function(d){return b.string.uint8array(d).buffer},uint8array:function(d){return y(d,new Uint8Array(d.length))},nodebuffer:function(d){return y(d,l.allocBuffer(d.length))}},b.array={string:k,array:m,arraybuffer:function(d){return new Uint8Array(d).buffer},uint8array:function(d){return new Uint8Array(d)},nodebuffer:function(d){return l.newBufferFrom(d)}},b.arraybuffer={string:function(d){return k(new Uint8Array(d))},array:function(d){return p(new Uint8Array(d),new Array(d.byteLength))},arraybuffer:m,uint8array:function(d){return new Uint8Array(d)},nodebuffer:function(d){return l.newBufferFrom(new Uint8Array(d))}},b.uint8array={string:k,array:function(d){return p(d,new Array(d.length))},arraybuffer:function(d){return d.buffer},uint8array:m,nodebuffer:function(d){return l.newBufferFrom(d)}},b.nodebuffer={string:k,array:function(d){return p(d,new Array(d.length))},arraybuffer:function(d){return b.nodebuffer.uint8array(d).buffer},uint8array:function(d){return p(d,new Uint8Array(d.length))},nodebuffer:m},n.transformTo=function(d,f){if(f=f||"",!d)return f;n.checkSupport(d);var u=n.getTypeOf(f);return b[u][d](f)},n.resolve=function(d){for(var f=d.split("/"),u=[],w=0;w<f.length;w++){var z=f[w];z==="."||z===""&&w!==0&&w!==f.length-1||(z===".."?u.pop():u.push(z))}return u.join("/")},n.getTypeOf=function(d){return typeof d=="string"?"string":Object.prototype.toString.call(d)==="[object Array]"?"array":s.nodebuffer&&l.isBuffer(d)?"nodebuffer":s.uint8array&&d instanceof Uint8Array?"uint8array":s.arraybuffer&&d instanceof ArrayBuffer?"arraybuffer":void 0},n.checkSupport=function(d){if(!s[d.toLowerCase()])throw new Error(d+" is not supported by this platform")},n.MAX_VALUE_16BITS=65535,n.MAX_VALUE_32BITS=-1,n.pretty=function(d){var f,u,w="";for(u=0;u<(d||"").length;u++)w+="\\x"+((f=d.charCodeAt(u))<16?"0":"")+f.toString(16).toUpperCase();return w},n.delay=function(d,f,u){setImmediate(function(){d.apply(u||null,f||[])})},n.inherits=function(d,f){function u(){}u.prototype=f.prototype,d.prototype=new u},n.extend=function(){var d,f,u={};for(d=0;d<arguments.length;d++)for(f in arguments[d])Object.prototype.hasOwnProperty.call(arguments[d],f)&&u[f]===void 0&&(u[f]=arguments[d][f]);return u},n.prepareContent=function(d,f,u,w,z){return c.Promise.resolve(f).then(function(S){return s.blob&&(S instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(S))!==-1)&&typeof FileReader<"u"?new c.Promise(function($,R){var T=new FileReader;T.onload=function(U){$(U.target.result)},T.onerror=function(U){R(U.target.error)},T.readAsArrayBuffer(S)}):S}).then(function(S){var $=n.getTypeOf(S);return $?($==="arraybuffer"?S=n.transformTo("uint8array",S):$==="string"&&(z?S=i.decode(S):u&&w!==!0&&(S=(function(R){return y(R,s.uint8array?new Uint8Array(R.length):new Array(R.length))})(S))),S):c.Promise.reject(new Error("Can't read the data of '"+d+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(e,a,n){var s=e("./reader/readerFor"),i=e("./utils"),l=e("./signature"),c=e("./zipEntry"),m=e("./support");function y(v){this.files=[],this.loadOptions=v}y.prototype={checkSignature:function(v){if(!this.reader.readAndCheckSignature(v)){this.reader.index-=4;var k=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+i.pretty(k)+", expected "+i.pretty(v)+")")}},isSignature:function(v,k){var p=this.reader.index;this.reader.setIndex(v);var b=this.reader.readString(4)===k;return this.reader.setIndex(p),b},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var v=this.reader.readData(this.zipCommentLength),k=m.uint8array?"uint8array":"array",p=i.transformTo(k,v);this.zipComment=this.loadOptions.decodeFileName(p)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var v,k,p,b=this.zip64EndOfCentralSize-44;0<b;)v=this.reader.readInt(2),k=this.reader.readInt(4),p=this.reader.readData(k),this.zip64ExtensibleData[v]={id:v,length:k,value:p}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var v,k;for(v=0;v<this.files.length;v++)k=this.files[v],this.reader.setIndex(k.localHeaderOffset),this.checkSignature(l.LOCAL_FILE_HEADER),k.readLocalPart(this.reader),k.handleUTF8(),k.processAttributes()},readCentralDir:function(){var v;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(l.CENTRAL_FILE_HEADER);)(v=new c({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(v);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var v=this.reader.lastIndexOfSignature(l.CENTRAL_DIRECTORY_END);if(v<0)throw this.isSignature(0,l.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(v);var k=v;if(this.checkSignature(l.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===i.MAX_VALUE_16BITS||this.diskWithCentralDirStart===i.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===i.MAX_VALUE_16BITS||this.centralDirRecords===i.MAX_VALUE_16BITS||this.centralDirSize===i.MAX_VALUE_32BITS||this.centralDirOffset===i.MAX_VALUE_32BITS){if(this.zip64=!0,(v=this.reader.lastIndexOfSignature(l.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(v),this.checkSignature(l.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,l.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(l.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(l.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var p=this.centralDirOffset+this.centralDirSize;this.zip64&&(p+=20,p+=12+this.zip64EndOfCentralSize);var b=k-p;if(0<b)this.isSignature(k,l.CENTRAL_FILE_HEADER)||(this.reader.zero=b);else if(b<0)throw new Error("Corrupted zip: missing "+Math.abs(b)+" bytes.")},prepareReader:function(v){this.reader=s(v)},load:function(v){this.prepareReader(v),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},a.exports=y},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(e,a,n){var s=e("./reader/readerFor"),i=e("./utils"),l=e("./compressedObject"),c=e("./crc32"),m=e("./utf8"),y=e("./compressions"),v=e("./support");function k(p,b){this.options=p,this.loadOptions=b}k.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(p){var b,d;if(p.skip(22),this.fileNameLength=p.readInt(2),d=p.readInt(2),this.fileName=p.readData(this.fileNameLength),p.skip(d),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((b=(function(f){for(var u in y)if(Object.prototype.hasOwnProperty.call(y,u)&&y[u].magic===f)return y[u];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+i.pretty(this.compressionMethod)+" unknown (inner file : "+i.transformTo("string",this.fileName)+")");this.decompressed=new l(this.compressedSize,this.uncompressedSize,this.crc32,b,p.readData(this.compressedSize))},readCentralPart:function(p){this.versionMadeBy=p.readInt(2),p.skip(2),this.bitFlag=p.readInt(2),this.compressionMethod=p.readString(2),this.date=p.readDate(),this.crc32=p.readInt(4),this.compressedSize=p.readInt(4),this.uncompressedSize=p.readInt(4);var b=p.readInt(2);if(this.extraFieldsLength=p.readInt(2),this.fileCommentLength=p.readInt(2),this.diskNumberStart=p.readInt(2),this.internalFileAttributes=p.readInt(2),this.externalFileAttributes=p.readInt(4),this.localHeaderOffset=p.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");p.skip(b),this.readExtraFields(p),this.parseZIP64ExtraField(p),this.fileComment=p.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var p=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),p==0&&(this.dosPermissions=63&this.externalFileAttributes),p==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var p=s(this.extraFields[1].value);this.uncompressedSize===i.MAX_VALUE_32BITS&&(this.uncompressedSize=p.readInt(8)),this.compressedSize===i.MAX_VALUE_32BITS&&(this.compressedSize=p.readInt(8)),this.localHeaderOffset===i.MAX_VALUE_32BITS&&(this.localHeaderOffset=p.readInt(8)),this.diskNumberStart===i.MAX_VALUE_32BITS&&(this.diskNumberStart=p.readInt(4))}},readExtraFields:function(p){var b,d,f,u=p.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});p.index+4<u;)b=p.readInt(2),d=p.readInt(2),f=p.readData(d),this.extraFields[b]={id:b,length:d,value:f};p.setIndex(u)},handleUTF8:function(){var p=v.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=m.utf8decode(this.fileName),this.fileCommentStr=m.utf8decode(this.fileComment);else{var b=this.findExtraFieldUnicodePath();if(b!==null)this.fileNameStr=b;else{var d=i.transformTo(p,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(d)}var f=this.findExtraFieldUnicodeComment();if(f!==null)this.fileCommentStr=f;else{var u=i.transformTo(p,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(u)}}},findExtraFieldUnicodePath:function(){var p=this.extraFields[28789];if(p){var b=s(p.value);return b.readInt(1)!==1||c(this.fileName)!==b.readInt(4)?null:m.utf8decode(b.readData(p.length-5))}return null},findExtraFieldUnicodeComment:function(){var p=this.extraFields[25461];if(p){var b=s(p.value);return b.readInt(1)!==1||c(this.fileComment)!==b.readInt(4)?null:m.utf8decode(b.readData(p.length-5))}return null}},a.exports=k},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(e,a,n){function s(b,d,f){this.name=b,this.dir=f.dir,this.date=f.date,this.comment=f.comment,this.unixPermissions=f.unixPermissions,this.dosPermissions=f.dosPermissions,this._data=d,this._dataBinary=f.binary,this.options={compression:f.compression,compressionOptions:f.compressionOptions}}var i=e("./stream/StreamHelper"),l=e("./stream/DataWorker"),c=e("./utf8"),m=e("./compressedObject"),y=e("./stream/GenericWorker");s.prototype={internalStream:function(b){var d=null,f="string";try{if(!b)throw new Error("No output type specified.");var u=(f=b.toLowerCase())==="string"||f==="text";f!=="binarystring"&&f!=="text"||(f="string"),d=this._decompressWorker();var w=!this._dataBinary;w&&!u&&(d=d.pipe(new c.Utf8EncodeWorker)),!w&&u&&(d=d.pipe(new c.Utf8DecodeWorker))}catch(z){(d=new y("error")).error(z)}return new i(d,f,"")},async:function(b,d){return this.internalStream(b).accumulate(d)},nodeStream:function(b,d){return this.internalStream(b||"nodebuffer").toNodejsStream(d)},_compressWorker:function(b,d){if(this._data instanceof m&&this._data.compression.magic===b.magic)return this._data.getCompressedWorker();var f=this._decompressWorker();return this._dataBinary||(f=f.pipe(new c.Utf8EncodeWorker)),m.createWorkerFrom(f,b,d)},_decompressWorker:function(){return this._data instanceof m?this._data.getContentWorker():this._data instanceof y?this._data:new l(this._data)}};for(var v=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],k=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},p=0;p<v.length;p++)s.prototype[v[p]]=k;a.exports=s},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(e,a,n){(function(s){var i,l,c=s.MutationObserver||s.WebKitMutationObserver;if(c){var m=0,y=new c(b),v=s.document.createTextNode("");y.observe(v,{characterData:!0}),i=function(){v.data=m=++m%2}}else if(s.setImmediate||s.MessageChannel===void 0)i="document"in s&&"onreadystatechange"in s.document.createElement("script")?function(){var d=s.document.createElement("script");d.onreadystatechange=function(){b(),d.onreadystatechange=null,d.parentNode.removeChild(d),d=null},s.document.documentElement.appendChild(d)}:function(){setTimeout(b,0)};else{var k=new s.MessageChannel;k.port1.onmessage=b,i=function(){k.port2.postMessage(0)}}var p=[];function b(){var d,f;l=!0;for(var u=p.length;u;){for(f=p,p=[],d=-1;++d<u;)f[d]();u=p.length}l=!1}a.exports=function(d){p.push(d)!==1||l||i()}}).call(this,typeof ie<"u"?ie:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(e,a,n){var s=e("immediate");function i(){}var l={},c=["REJECTED"],m=["FULFILLED"],y=["PENDING"];function v(u){if(typeof u!="function")throw new TypeError("resolver must be a function");this.state=y,this.queue=[],this.outcome=void 0,u!==i&&d(this,u)}function k(u,w,z){this.promise=u,typeof w=="function"&&(this.onFulfilled=w,this.callFulfilled=this.otherCallFulfilled),typeof z=="function"&&(this.onRejected=z,this.callRejected=this.otherCallRejected)}function p(u,w,z){s(function(){var S;try{S=w(z)}catch($){return l.reject(u,$)}S===u?l.reject(u,new TypeError("Cannot resolve promise with itself")):l.resolve(u,S)})}function b(u){var w=u&&u.then;if(u&&(typeof u=="object"||typeof u=="function")&&typeof w=="function")return function(){w.apply(u,arguments)}}function d(u,w){var z=!1;function S(T){z||(z=!0,l.reject(u,T))}function $(T){z||(z=!0,l.resolve(u,T))}var R=f(function(){w($,S)});R.status==="error"&&S(R.value)}function f(u,w){var z={};try{z.value=u(w),z.status="success"}catch(S){z.status="error",z.value=S}return z}(a.exports=v).prototype.finally=function(u){if(typeof u!="function")return this;var w=this.constructor;return this.then(function(z){return w.resolve(u()).then(function(){return z})},function(z){return w.resolve(u()).then(function(){throw z})})},v.prototype.catch=function(u){return this.then(null,u)},v.prototype.then=function(u,w){if(typeof u!="function"&&this.state===m||typeof w!="function"&&this.state===c)return this;var z=new this.constructor(i);return this.state!==y?p(z,this.state===m?u:w,this.outcome):this.queue.push(new k(z,u,w)),z},k.prototype.callFulfilled=function(u){l.resolve(this.promise,u)},k.prototype.otherCallFulfilled=function(u){p(this.promise,this.onFulfilled,u)},k.prototype.callRejected=function(u){l.reject(this.promise,u)},k.prototype.otherCallRejected=function(u){p(this.promise,this.onRejected,u)},l.resolve=function(u,w){var z=f(b,w);if(z.status==="error")return l.reject(u,z.value);var S=z.value;if(S)d(u,S);else{u.state=m,u.outcome=w;for(var $=-1,R=u.queue.length;++$<R;)u.queue[$].callFulfilled(w)}return u},l.reject=function(u,w){u.state=c,u.outcome=w;for(var z=-1,S=u.queue.length;++z<S;)u.queue[z].callRejected(w);return u},v.resolve=function(u){return u instanceof this?u:l.resolve(new this(i),u)},v.reject=function(u){var w=new this(i);return l.reject(w,u)},v.all=function(u){var w=this;if(Object.prototype.toString.call(u)!=="[object Array]")return this.reject(new TypeError("must be an array"));var z=u.length,S=!1;if(!z)return this.resolve([]);for(var $=new Array(z),R=0,T=-1,U=new this(i);++T<z;)O(u[T],T);return U;function O(H,Q){w.resolve(H).then(function(x){$[Q]=x,++R!==z||S||(S=!0,l.resolve(U,$))},function(x){S||(S=!0,l.reject(U,x))})}},v.race=function(u){var w=this;if(Object.prototype.toString.call(u)!=="[object Array]")return this.reject(new TypeError("must be an array"));var z=u.length,S=!1;if(!z)return this.resolve([]);for(var $=-1,R=new this(i);++$<z;)T=u[$],w.resolve(T).then(function(U){S||(S=!0,l.resolve(R,U))},function(U){S||(S=!0,l.reject(R,U))});var T;return R}},{immediate:36}],38:[function(e,a,n){var s={};(0,e("./lib/utils/common").assign)(s,e("./lib/deflate"),e("./lib/inflate"),e("./lib/zlib/constants")),a.exports=s},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(e,a,n){var s=e("./zlib/deflate"),i=e("./utils/common"),l=e("./utils/strings"),c=e("./zlib/messages"),m=e("./zlib/zstream"),y=Object.prototype.toString,v=0,k=-1,p=0,b=8;function d(u){if(!(this instanceof d))return new d(u);this.options=i.assign({level:k,method:b,chunkSize:16384,windowBits:15,memLevel:8,strategy:p,to:""},u||{});var w=this.options;w.raw&&0<w.windowBits?w.windowBits=-w.windowBits:w.gzip&&0<w.windowBits&&w.windowBits<16&&(w.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new m,this.strm.avail_out=0;var z=s.deflateInit2(this.strm,w.level,w.method,w.windowBits,w.memLevel,w.strategy);if(z!==v)throw new Error(c[z]);if(w.header&&s.deflateSetHeader(this.strm,w.header),w.dictionary){var S;if(S=typeof w.dictionary=="string"?l.string2buf(w.dictionary):y.call(w.dictionary)==="[object ArrayBuffer]"?new Uint8Array(w.dictionary):w.dictionary,(z=s.deflateSetDictionary(this.strm,S))!==v)throw new Error(c[z]);this._dict_set=!0}}function f(u,w){var z=new d(w);if(z.push(u,!0),z.err)throw z.msg||c[z.err];return z.result}d.prototype.push=function(u,w){var z,S,$=this.strm,R=this.options.chunkSize;if(this.ended)return!1;S=w===~~w?w:w===!0?4:0,typeof u=="string"?$.input=l.string2buf(u):y.call(u)==="[object ArrayBuffer]"?$.input=new Uint8Array(u):$.input=u,$.next_in=0,$.avail_in=$.input.length;do{if($.avail_out===0&&($.output=new i.Buf8(R),$.next_out=0,$.avail_out=R),(z=s.deflate($,S))!==1&&z!==v)return this.onEnd(z),!(this.ended=!0);$.avail_out!==0&&($.avail_in!==0||S!==4&&S!==2)||(this.options.to==="string"?this.onData(l.buf2binstring(i.shrinkBuf($.output,$.next_out))):this.onData(i.shrinkBuf($.output,$.next_out)))}while((0<$.avail_in||$.avail_out===0)&&z!==1);return S===4?(z=s.deflateEnd(this.strm),this.onEnd(z),this.ended=!0,z===v):S!==2||(this.onEnd(v),!($.avail_out=0))},d.prototype.onData=function(u){this.chunks.push(u)},d.prototype.onEnd=function(u){u===v&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=i.flattenChunks(this.chunks)),this.chunks=[],this.err=u,this.msg=this.strm.msg},n.Deflate=d,n.deflate=f,n.deflateRaw=function(u,w){return(w=w||{}).raw=!0,f(u,w)},n.gzip=function(u,w){return(w=w||{}).gzip=!0,f(u,w)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(e,a,n){var s=e("./zlib/inflate"),i=e("./utils/common"),l=e("./utils/strings"),c=e("./zlib/constants"),m=e("./zlib/messages"),y=e("./zlib/zstream"),v=e("./zlib/gzheader"),k=Object.prototype.toString;function p(d){if(!(this instanceof p))return new p(d);this.options=i.assign({chunkSize:16384,windowBits:0,to:""},d||{});var f=this.options;f.raw&&0<=f.windowBits&&f.windowBits<16&&(f.windowBits=-f.windowBits,f.windowBits===0&&(f.windowBits=-15)),!(0<=f.windowBits&&f.windowBits<16)||d&&d.windowBits||(f.windowBits+=32),15<f.windowBits&&f.windowBits<48&&(15&f.windowBits)==0&&(f.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new y,this.strm.avail_out=0;var u=s.inflateInit2(this.strm,f.windowBits);if(u!==c.Z_OK)throw new Error(m[u]);this.header=new v,s.inflateGetHeader(this.strm,this.header)}function b(d,f){var u=new p(f);if(u.push(d,!0),u.err)throw u.msg||m[u.err];return u.result}p.prototype.push=function(d,f){var u,w,z,S,$,R,T=this.strm,U=this.options.chunkSize,O=this.options.dictionary,H=!1;if(this.ended)return!1;w=f===~~f?f:f===!0?c.Z_FINISH:c.Z_NO_FLUSH,typeof d=="string"?T.input=l.binstring2buf(d):k.call(d)==="[object ArrayBuffer]"?T.input=new Uint8Array(d):T.input=d,T.next_in=0,T.avail_in=T.input.length;do{if(T.avail_out===0&&(T.output=new i.Buf8(U),T.next_out=0,T.avail_out=U),(u=s.inflate(T,c.Z_NO_FLUSH))===c.Z_NEED_DICT&&O&&(R=typeof O=="string"?l.string2buf(O):k.call(O)==="[object ArrayBuffer]"?new Uint8Array(O):O,u=s.inflateSetDictionary(this.strm,R)),u===c.Z_BUF_ERROR&&H===!0&&(u=c.Z_OK,H=!1),u!==c.Z_STREAM_END&&u!==c.Z_OK)return this.onEnd(u),!(this.ended=!0);T.next_out&&(T.avail_out!==0&&u!==c.Z_STREAM_END&&(T.avail_in!==0||w!==c.Z_FINISH&&w!==c.Z_SYNC_FLUSH)||(this.options.to==="string"?(z=l.utf8border(T.output,T.next_out),S=T.next_out-z,$=l.buf2string(T.output,z),T.next_out=S,T.avail_out=U-S,S&&i.arraySet(T.output,T.output,z,S,0),this.onData($)):this.onData(i.shrinkBuf(T.output,T.next_out)))),T.avail_in===0&&T.avail_out===0&&(H=!0)}while((0<T.avail_in||T.avail_out===0)&&u!==c.Z_STREAM_END);return u===c.Z_STREAM_END&&(w=c.Z_FINISH),w===c.Z_FINISH?(u=s.inflateEnd(this.strm),this.onEnd(u),this.ended=!0,u===c.Z_OK):w!==c.Z_SYNC_FLUSH||(this.onEnd(c.Z_OK),!(T.avail_out=0))},p.prototype.onData=function(d){this.chunks.push(d)},p.prototype.onEnd=function(d){d===c.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=i.flattenChunks(this.chunks)),this.chunks=[],this.err=d,this.msg=this.strm.msg},n.Inflate=p,n.inflate=b,n.inflateRaw=function(d,f){return(f=f||{}).raw=!0,b(d,f)},n.ungzip=b},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(e,a,n){var s=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";n.assign=function(c){for(var m=Array.prototype.slice.call(arguments,1);m.length;){var y=m.shift();if(y){if(typeof y!="object")throw new TypeError(y+"must be non-object");for(var v in y)y.hasOwnProperty(v)&&(c[v]=y[v])}}return c},n.shrinkBuf=function(c,m){return c.length===m?c:c.subarray?c.subarray(0,m):(c.length=m,c)};var i={arraySet:function(c,m,y,v,k){if(m.subarray&&c.subarray)c.set(m.subarray(y,y+v),k);else for(var p=0;p<v;p++)c[k+p]=m[y+p]},flattenChunks:function(c){var m,y,v,k,p,b;for(m=v=0,y=c.length;m<y;m++)v+=c[m].length;for(b=new Uint8Array(v),m=k=0,y=c.length;m<y;m++)p=c[m],b.set(p,k),k+=p.length;return b}},l={arraySet:function(c,m,y,v,k){for(var p=0;p<v;p++)c[k+p]=m[y+p]},flattenChunks:function(c){return[].concat.apply([],c)}};n.setTyped=function(c){c?(n.Buf8=Uint8Array,n.Buf16=Uint16Array,n.Buf32=Int32Array,n.assign(n,i)):(n.Buf8=Array,n.Buf16=Array,n.Buf32=Array,n.assign(n,l))},n.setTyped(s)},{}],42:[function(e,a,n){var s=e("./common"),i=!0,l=!0;try{String.fromCharCode.apply(null,[0])}catch{i=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{l=!1}for(var c=new s.Buf8(256),m=0;m<256;m++)c[m]=252<=m?6:248<=m?5:240<=m?4:224<=m?3:192<=m?2:1;function y(v,k){if(k<65537&&(v.subarray&&l||!v.subarray&&i))return String.fromCharCode.apply(null,s.shrinkBuf(v,k));for(var p="",b=0;b<k;b++)p+=String.fromCharCode(v[b]);return p}c[254]=c[254]=1,n.string2buf=function(v){var k,p,b,d,f,u=v.length,w=0;for(d=0;d<u;d++)(64512&(p=v.charCodeAt(d)))==55296&&d+1<u&&(64512&(b=v.charCodeAt(d+1)))==56320&&(p=65536+(p-55296<<10)+(b-56320),d++),w+=p<128?1:p<2048?2:p<65536?3:4;for(k=new s.Buf8(w),d=f=0;f<w;d++)(64512&(p=v.charCodeAt(d)))==55296&&d+1<u&&(64512&(b=v.charCodeAt(d+1)))==56320&&(p=65536+(p-55296<<10)+(b-56320),d++),p<128?k[f++]=p:(p<2048?k[f++]=192|p>>>6:(p<65536?k[f++]=224|p>>>12:(k[f++]=240|p>>>18,k[f++]=128|p>>>12&63),k[f++]=128|p>>>6&63),k[f++]=128|63&p);return k},n.buf2binstring=function(v){return y(v,v.length)},n.binstring2buf=function(v){for(var k=new s.Buf8(v.length),p=0,b=k.length;p<b;p++)k[p]=v.charCodeAt(p);return k},n.buf2string=function(v,k){var p,b,d,f,u=k||v.length,w=new Array(2*u);for(p=b=0;p<u;)if((d=v[p++])<128)w[b++]=d;else if(4<(f=c[d]))w[b++]=65533,p+=f-1;else{for(d&=f===2?31:f===3?15:7;1<f&&p<u;)d=d<<6|63&v[p++],f--;1<f?w[b++]=65533:d<65536?w[b++]=d:(d-=65536,w[b++]=55296|d>>10&1023,w[b++]=56320|1023&d)}return y(w,b)},n.utf8border=function(v,k){var p;for((k=k||v.length)>v.length&&(k=v.length),p=k-1;0<=p&&(192&v[p])==128;)p--;return p<0||p===0?k:p+c[v[p]]>k?p:k}},{"./common":41}],43:[function(e,a,n){a.exports=function(s,i,l,c){for(var m=65535&s|0,y=s>>>16&65535|0,v=0;l!==0;){for(l-=v=2e3<l?2e3:l;y=y+(m=m+i[c++]|0)|0,--v;);m%=65521,y%=65521}return m|y<<16|0}},{}],44:[function(e,a,n){a.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(e,a,n){var s=(function(){for(var i,l=[],c=0;c<256;c++){i=c;for(var m=0;m<8;m++)i=1&i?3988292384^i>>>1:i>>>1;l[c]=i}return l})();a.exports=function(i,l,c,m){var y=s,v=m+c;i^=-1;for(var k=m;k<v;k++)i=i>>>8^y[255&(i^l[k])];return-1^i}},{}],46:[function(e,a,n){var s,i=e("../utils/common"),l=e("./trees"),c=e("./adler32"),m=e("./crc32"),y=e("./messages"),v=0,k=4,p=0,b=-2,d=-1,f=4,u=2,w=8,z=9,S=286,$=30,R=19,T=2*S+1,U=15,O=3,H=258,Q=H+O+1,x=42,N=113,h=1,B=2,et=3,j=4;function rt(o,D){return o.msg=y[D],D}function M(o){return(o<<1)-(4<o?9:0)}function tt(o){for(var D=o.length;0<=--D;)o[D]=0}function I(o){var D=o.state,P=D.pending;P>o.avail_out&&(P=o.avail_out),P!==0&&(i.arraySet(o.output,D.pending_buf,D.pending_out,P,o.next_out),o.next_out+=P,D.pending_out+=P,o.total_out+=P,o.avail_out-=P,D.pending-=P,D.pending===0&&(D.pending_out=0))}function A(o,D){l._tr_flush_block(o,0<=o.block_start?o.block_start:-1,o.strstart-o.block_start,D),o.block_start=o.strstart,I(o.strm)}function J(o,D){o.pending_buf[o.pending++]=D}function K(o,D){o.pending_buf[o.pending++]=D>>>8&255,o.pending_buf[o.pending++]=255&D}function G(o,D){var P,_,g=o.max_chain_length,E=o.strstart,F=o.prev_length,L=o.nice_match,C=o.strstart>o.w_size-Q?o.strstart-(o.w_size-Q):0,W=o.window,q=o.w_mask,Z=o.prev,Y=o.strstart+H,lt=W[E+F-1],st=W[E+F];o.prev_length>=o.good_match&&(g>>=2),L>o.lookahead&&(L=o.lookahead);do if(W[(P=D)+F]===st&&W[P+F-1]===lt&&W[P]===W[E]&&W[++P]===W[E+1]){E+=2,P++;do;while(W[++E]===W[++P]&&W[++E]===W[++P]&&W[++E]===W[++P]&&W[++E]===W[++P]&&W[++E]===W[++P]&&W[++E]===W[++P]&&W[++E]===W[++P]&&W[++E]===W[++P]&&E<Y);if(_=H-(Y-E),E=Y-H,F<_){if(o.match_start=D,L<=(F=_))break;lt=W[E+F-1],st=W[E+F]}}while((D=Z[D&q])>C&&--g!=0);return F<=o.lookahead?F:o.lookahead}function ct(o){var D,P,_,g,E,F,L,C,W,q,Z=o.w_size;do{if(g=o.window_size-o.lookahead-o.strstart,o.strstart>=Z+(Z-Q)){for(i.arraySet(o.window,o.window,Z,Z,0),o.match_start-=Z,o.strstart-=Z,o.block_start-=Z,D=P=o.hash_size;_=o.head[--D],o.head[D]=Z<=_?_-Z:0,--P;);for(D=P=Z;_=o.prev[--D],o.prev[D]=Z<=_?_-Z:0,--P;);g+=Z}if(o.strm.avail_in===0)break;if(F=o.strm,L=o.window,C=o.strstart+o.lookahead,W=g,q=void 0,q=F.avail_in,W<q&&(q=W),P=q===0?0:(F.avail_in-=q,i.arraySet(L,F.input,F.next_in,q,C),F.state.wrap===1?F.adler=c(F.adler,L,q,C):F.state.wrap===2&&(F.adler=m(F.adler,L,q,C)),F.next_in+=q,F.total_in+=q,q),o.lookahead+=P,o.lookahead+o.insert>=O)for(E=o.strstart-o.insert,o.ins_h=o.window[E],o.ins_h=(o.ins_h<<o.hash_shift^o.window[E+1])&o.hash_mask;o.insert&&(o.ins_h=(o.ins_h<<o.hash_shift^o.window[E+O-1])&o.hash_mask,o.prev[E&o.w_mask]=o.head[o.ins_h],o.head[o.ins_h]=E,E++,o.insert--,!(o.lookahead+o.insert<O)););}while(o.lookahead<Q&&o.strm.avail_in!==0)}function vt(o,D){for(var P,_;;){if(o.lookahead<Q){if(ct(o),o.lookahead<Q&&D===v)return h;if(o.lookahead===0)break}if(P=0,o.lookahead>=O&&(o.ins_h=(o.ins_h<<o.hash_shift^o.window[o.strstart+O-1])&o.hash_mask,P=o.prev[o.strstart&o.w_mask]=o.head[o.ins_h],o.head[o.ins_h]=o.strstart),P!==0&&o.strstart-P<=o.w_size-Q&&(o.match_length=G(o,P)),o.match_length>=O)if(_=l._tr_tally(o,o.strstart-o.match_start,o.match_length-O),o.lookahead-=o.match_length,o.match_length<=o.max_lazy_match&&o.lookahead>=O){for(o.match_length--;o.strstart++,o.ins_h=(o.ins_h<<o.hash_shift^o.window[o.strstart+O-1])&o.hash_mask,P=o.prev[o.strstart&o.w_mask]=o.head[o.ins_h],o.head[o.ins_h]=o.strstart,--o.match_length!=0;);o.strstart++}else o.strstart+=o.match_length,o.match_length=0,o.ins_h=o.window[o.strstart],o.ins_h=(o.ins_h<<o.hash_shift^o.window[o.strstart+1])&o.hash_mask;else _=l._tr_tally(o,0,o.window[o.strstart]),o.lookahead--,o.strstart++;if(_&&(A(o,!1),o.strm.avail_out===0))return h}return o.insert=o.strstart<O-1?o.strstart:O-1,D===k?(A(o,!0),o.strm.avail_out===0?et:j):o.last_lit&&(A(o,!1),o.strm.avail_out===0)?h:B}function at(o,D){for(var P,_,g;;){if(o.lookahead<Q){if(ct(o),o.lookahead<Q&&D===v)return h;if(o.lookahead===0)break}if(P=0,o.lookahead>=O&&(o.ins_h=(o.ins_h<<o.hash_shift^o.window[o.strstart+O-1])&o.hash_mask,P=o.prev[o.strstart&o.w_mask]=o.head[o.ins_h],o.head[o.ins_h]=o.strstart),o.prev_length=o.match_length,o.prev_match=o.match_start,o.match_length=O-1,P!==0&&o.prev_length<o.max_lazy_match&&o.strstart-P<=o.w_size-Q&&(o.match_length=G(o,P),o.match_length<=5&&(o.strategy===1||o.match_length===O&&4096<o.strstart-o.match_start)&&(o.match_length=O-1)),o.prev_length>=O&&o.match_length<=o.prev_length){for(g=o.strstart+o.lookahead-O,_=l._tr_tally(o,o.strstart-1-o.prev_match,o.prev_length-O),o.lookahead-=o.prev_length-1,o.prev_length-=2;++o.strstart<=g&&(o.ins_h=(o.ins_h<<o.hash_shift^o.window[o.strstart+O-1])&o.hash_mask,P=o.prev[o.strstart&o.w_mask]=o.head[o.ins_h],o.head[o.ins_h]=o.strstart),--o.prev_length!=0;);if(o.match_available=0,o.match_length=O-1,o.strstart++,_&&(A(o,!1),o.strm.avail_out===0))return h}else if(o.match_available){if((_=l._tr_tally(o,0,o.window[o.strstart-1]))&&A(o,!1),o.strstart++,o.lookahead--,o.strm.avail_out===0)return h}else o.match_available=1,o.strstart++,o.lookahead--}return o.match_available&&(_=l._tr_tally(o,0,o.window[o.strstart-1]),o.match_available=0),o.insert=o.strstart<O-1?o.strstart:O-1,D===k?(A(o,!0),o.strm.avail_out===0?et:j):o.last_lit&&(A(o,!1),o.strm.avail_out===0)?h:B}function it(o,D,P,_,g){this.good_length=o,this.max_lazy=D,this.nice_length=P,this.max_chain=_,this.func=g}function mt(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=w,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new i.Buf16(2*T),this.dyn_dtree=new i.Buf16(2*(2*$+1)),this.bl_tree=new i.Buf16(2*(2*R+1)),tt(this.dyn_ltree),tt(this.dyn_dtree),tt(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new i.Buf16(U+1),this.heap=new i.Buf16(2*S+1),tt(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new i.Buf16(2*S+1),tt(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function dt(o){var D;return o&&o.state?(o.total_in=o.total_out=0,o.data_type=u,(D=o.state).pending=0,D.pending_out=0,D.wrap<0&&(D.wrap=-D.wrap),D.status=D.wrap?x:N,o.adler=D.wrap===2?0:1,D.last_flush=v,l._tr_init(D),p):rt(o,b)}function $t(o){var D=dt(o);return D===p&&(function(P){P.window_size=2*P.w_size,tt(P.head),P.max_lazy_match=s[P.level].max_lazy,P.good_match=s[P.level].good_length,P.nice_match=s[P.level].nice_length,P.max_chain_length=s[P.level].max_chain,P.strstart=0,P.block_start=0,P.lookahead=0,P.insert=0,P.match_length=P.prev_length=O-1,P.match_available=0,P.ins_h=0})(o.state),D}function kt(o,D,P,_,g,E){if(!o)return b;var F=1;if(D===d&&(D=6),_<0?(F=0,_=-_):15<_&&(F=2,_-=16),g<1||z<g||P!==w||_<8||15<_||D<0||9<D||E<0||f<E)return rt(o,b);_===8&&(_=9);var L=new mt;return(o.state=L).strm=o,L.wrap=F,L.gzhead=null,L.w_bits=_,L.w_size=1<<L.w_bits,L.w_mask=L.w_size-1,L.hash_bits=g+7,L.hash_size=1<<L.hash_bits,L.hash_mask=L.hash_size-1,L.hash_shift=~~((L.hash_bits+O-1)/O),L.window=new i.Buf8(2*L.w_size),L.head=new i.Buf16(L.hash_size),L.prev=new i.Buf16(L.w_size),L.lit_bufsize=1<<g+6,L.pending_buf_size=4*L.lit_bufsize,L.pending_buf=new i.Buf8(L.pending_buf_size),L.d_buf=1*L.lit_bufsize,L.l_buf=3*L.lit_bufsize,L.level=D,L.strategy=E,L.method=P,$t(o)}s=[new it(0,0,0,0,function(o,D){var P=65535;for(P>o.pending_buf_size-5&&(P=o.pending_buf_size-5);;){if(o.lookahead<=1){if(ct(o),o.lookahead===0&&D===v)return h;if(o.lookahead===0)break}o.strstart+=o.lookahead,o.lookahead=0;var _=o.block_start+P;if((o.strstart===0||o.strstart>=_)&&(o.lookahead=o.strstart-_,o.strstart=_,A(o,!1),o.strm.avail_out===0)||o.strstart-o.block_start>=o.w_size-Q&&(A(o,!1),o.strm.avail_out===0))return h}return o.insert=0,D===k?(A(o,!0),o.strm.avail_out===0?et:j):(o.strstart>o.block_start&&(A(o,!1),o.strm.avail_out),h)}),new it(4,4,8,4,vt),new it(4,5,16,8,vt),new it(4,6,32,32,vt),new it(4,4,16,16,at),new it(8,16,32,32,at),new it(8,16,128,128,at),new it(8,32,128,256,at),new it(32,128,258,1024,at),new it(32,258,258,4096,at)],n.deflateInit=function(o,D){return kt(o,D,w,15,8,0)},n.deflateInit2=kt,n.deflateReset=$t,n.deflateResetKeep=dt,n.deflateSetHeader=function(o,D){return o&&o.state?o.state.wrap!==2?b:(o.state.gzhead=D,p):b},n.deflate=function(o,D){var P,_,g,E;if(!o||!o.state||5<D||D<0)return o?rt(o,b):b;if(_=o.state,!o.output||!o.input&&o.avail_in!==0||_.status===666&&D!==k)return rt(o,o.avail_out===0?-5:b);if(_.strm=o,P=_.last_flush,_.last_flush=D,_.status===x)if(_.wrap===2)o.adler=0,J(_,31),J(_,139),J(_,8),_.gzhead?(J(_,(_.gzhead.text?1:0)+(_.gzhead.hcrc?2:0)+(_.gzhead.extra?4:0)+(_.gzhead.name?8:0)+(_.gzhead.comment?16:0)),J(_,255&_.gzhead.time),J(_,_.gzhead.time>>8&255),J(_,_.gzhead.time>>16&255),J(_,_.gzhead.time>>24&255),J(_,_.level===9?2:2<=_.strategy||_.level<2?4:0),J(_,255&_.gzhead.os),_.gzhead.extra&&_.gzhead.extra.length&&(J(_,255&_.gzhead.extra.length),J(_,_.gzhead.extra.length>>8&255)),_.gzhead.hcrc&&(o.adler=m(o.adler,_.pending_buf,_.pending,0)),_.gzindex=0,_.status=69):(J(_,0),J(_,0),J(_,0),J(_,0),J(_,0),J(_,_.level===9?2:2<=_.strategy||_.level<2?4:0),J(_,3),_.status=N);else{var F=w+(_.w_bits-8<<4)<<8;F|=(2<=_.strategy||_.level<2?0:_.level<6?1:_.level===6?2:3)<<6,_.strstart!==0&&(F|=32),F+=31-F%31,_.status=N,K(_,F),_.strstart!==0&&(K(_,o.adler>>>16),K(_,65535&o.adler)),o.adler=1}if(_.status===69)if(_.gzhead.extra){for(g=_.pending;_.gzindex<(65535&_.gzhead.extra.length)&&(_.pending!==_.pending_buf_size||(_.gzhead.hcrc&&_.pending>g&&(o.adler=m(o.adler,_.pending_buf,_.pending-g,g)),I(o),g=_.pending,_.pending!==_.pending_buf_size));)J(_,255&_.gzhead.extra[_.gzindex]),_.gzindex++;_.gzhead.hcrc&&_.pending>g&&(o.adler=m(o.adler,_.pending_buf,_.pending-g,g)),_.gzindex===_.gzhead.extra.length&&(_.gzindex=0,_.status=73)}else _.status=73;if(_.status===73)if(_.gzhead.name){g=_.pending;do{if(_.pending===_.pending_buf_size&&(_.gzhead.hcrc&&_.pending>g&&(o.adler=m(o.adler,_.pending_buf,_.pending-g,g)),I(o),g=_.pending,_.pending===_.pending_buf_size)){E=1;break}E=_.gzindex<_.gzhead.name.length?255&_.gzhead.name.charCodeAt(_.gzindex++):0,J(_,E)}while(E!==0);_.gzhead.hcrc&&_.pending>g&&(o.adler=m(o.adler,_.pending_buf,_.pending-g,g)),E===0&&(_.gzindex=0,_.status=91)}else _.status=91;if(_.status===91)if(_.gzhead.comment){g=_.pending;do{if(_.pending===_.pending_buf_size&&(_.gzhead.hcrc&&_.pending>g&&(o.adler=m(o.adler,_.pending_buf,_.pending-g,g)),I(o),g=_.pending,_.pending===_.pending_buf_size)){E=1;break}E=_.gzindex<_.gzhead.comment.length?255&_.gzhead.comment.charCodeAt(_.gzindex++):0,J(_,E)}while(E!==0);_.gzhead.hcrc&&_.pending>g&&(o.adler=m(o.adler,_.pending_buf,_.pending-g,g)),E===0&&(_.status=103)}else _.status=103;if(_.status===103&&(_.gzhead.hcrc?(_.pending+2>_.pending_buf_size&&I(o),_.pending+2<=_.pending_buf_size&&(J(_,255&o.adler),J(_,o.adler>>8&255),o.adler=0,_.status=N)):_.status=N),_.pending!==0){if(I(o),o.avail_out===0)return _.last_flush=-1,p}else if(o.avail_in===0&&M(D)<=M(P)&&D!==k)return rt(o,-5);if(_.status===666&&o.avail_in!==0)return rt(o,-5);if(o.avail_in!==0||_.lookahead!==0||D!==v&&_.status!==666){var L=_.strategy===2?(function(C,W){for(var q;;){if(C.lookahead===0&&(ct(C),C.lookahead===0)){if(W===v)return h;break}if(C.match_length=0,q=l._tr_tally(C,0,C.window[C.strstart]),C.lookahead--,C.strstart++,q&&(A(C,!1),C.strm.avail_out===0))return h}return C.insert=0,W===k?(A(C,!0),C.strm.avail_out===0?et:j):C.last_lit&&(A(C,!1),C.strm.avail_out===0)?h:B})(_,D):_.strategy===3?(function(C,W){for(var q,Z,Y,lt,st=C.window;;){if(C.lookahead<=H){if(ct(C),C.lookahead<=H&&W===v)return h;if(C.lookahead===0)break}if(C.match_length=0,C.lookahead>=O&&0<C.strstart&&(Z=st[Y=C.strstart-1])===st[++Y]&&Z===st[++Y]&&Z===st[++Y]){lt=C.strstart+H;do;while(Z===st[++Y]&&Z===st[++Y]&&Z===st[++Y]&&Z===st[++Y]&&Z===st[++Y]&&Z===st[++Y]&&Z===st[++Y]&&Z===st[++Y]&&Y<lt);C.match_length=H-(lt-Y),C.match_length>C.lookahead&&(C.match_length=C.lookahead)}if(C.match_length>=O?(q=l._tr_tally(C,1,C.match_length-O),C.lookahead-=C.match_length,C.strstart+=C.match_length,C.match_length=0):(q=l._tr_tally(C,0,C.window[C.strstart]),C.lookahead--,C.strstart++),q&&(A(C,!1),C.strm.avail_out===0))return h}return C.insert=0,W===k?(A(C,!0),C.strm.avail_out===0?et:j):C.last_lit&&(A(C,!1),C.strm.avail_out===0)?h:B})(_,D):s[_.level].func(_,D);if(L!==et&&L!==j||(_.status=666),L===h||L===et)return o.avail_out===0&&(_.last_flush=-1),p;if(L===B&&(D===1?l._tr_align(_):D!==5&&(l._tr_stored_block(_,0,0,!1),D===3&&(tt(_.head),_.lookahead===0&&(_.strstart=0,_.block_start=0,_.insert=0))),I(o),o.avail_out===0))return _.last_flush=-1,p}return D!==k?p:_.wrap<=0?1:(_.wrap===2?(J(_,255&o.adler),J(_,o.adler>>8&255),J(_,o.adler>>16&255),J(_,o.adler>>24&255),J(_,255&o.total_in),J(_,o.total_in>>8&255),J(_,o.total_in>>16&255),J(_,o.total_in>>24&255)):(K(_,o.adler>>>16),K(_,65535&o.adler)),I(o),0<_.wrap&&(_.wrap=-_.wrap),_.pending!==0?p:1)},n.deflateEnd=function(o){var D;return o&&o.state?(D=o.state.status)!==x&&D!==69&&D!==73&&D!==91&&D!==103&&D!==N&&D!==666?rt(o,b):(o.state=null,D===N?rt(o,-3):p):b},n.deflateSetDictionary=function(o,D){var P,_,g,E,F,L,C,W,q=D.length;if(!o||!o.state||(E=(P=o.state).wrap)===2||E===1&&P.status!==x||P.lookahead)return b;for(E===1&&(o.adler=c(o.adler,D,q,0)),P.wrap=0,q>=P.w_size&&(E===0&&(tt(P.head),P.strstart=0,P.block_start=0,P.insert=0),W=new i.Buf8(P.w_size),i.arraySet(W,D,q-P.w_size,P.w_size,0),D=W,q=P.w_size),F=o.avail_in,L=o.next_in,C=o.input,o.avail_in=q,o.next_in=0,o.input=D,ct(P);P.lookahead>=O;){for(_=P.strstart,g=P.lookahead-(O-1);P.ins_h=(P.ins_h<<P.hash_shift^P.window[_+O-1])&P.hash_mask,P.prev[_&P.w_mask]=P.head[P.ins_h],P.head[P.ins_h]=_,_++,--g;);P.strstart=_,P.lookahead=O-1,ct(P)}return P.strstart+=P.lookahead,P.block_start=P.strstart,P.insert=P.lookahead,P.lookahead=0,P.match_length=P.prev_length=O-1,P.match_available=0,o.next_in=L,o.input=C,o.avail_in=F,P.wrap=E,p},n.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(e,a,n){a.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(e,a,n){a.exports=function(s,i){var l,c,m,y,v,k,p,b,d,f,u,w,z,S,$,R,T,U,O,H,Q,x,N,h,B;l=s.state,c=s.next_in,h=s.input,m=c+(s.avail_in-5),y=s.next_out,B=s.output,v=y-(i-s.avail_out),k=y+(s.avail_out-257),p=l.dmax,b=l.wsize,d=l.whave,f=l.wnext,u=l.window,w=l.hold,z=l.bits,S=l.lencode,$=l.distcode,R=(1<<l.lenbits)-1,T=(1<<l.distbits)-1;t:do{z<15&&(w+=h[c++]<<z,z+=8,w+=h[c++]<<z,z+=8),U=S[w&R];e:for(;;){if(w>>>=O=U>>>24,z-=O,(O=U>>>16&255)===0)B[y++]=65535&U;else{if(!(16&O)){if((64&O)==0){U=S[(65535&U)+(w&(1<<O)-1)];continue e}if(32&O){l.mode=12;break t}s.msg="invalid literal/length code",l.mode=30;break t}H=65535&U,(O&=15)&&(z<O&&(w+=h[c++]<<z,z+=8),H+=w&(1<<O)-1,w>>>=O,z-=O),z<15&&(w+=h[c++]<<z,z+=8,w+=h[c++]<<z,z+=8),U=$[w&T];r:for(;;){if(w>>>=O=U>>>24,z-=O,!(16&(O=U>>>16&255))){if((64&O)==0){U=$[(65535&U)+(w&(1<<O)-1)];continue r}s.msg="invalid distance code",l.mode=30;break t}if(Q=65535&U,z<(O&=15)&&(w+=h[c++]<<z,(z+=8)<O&&(w+=h[c++]<<z,z+=8)),p<(Q+=w&(1<<O)-1)){s.msg="invalid distance too far back",l.mode=30;break t}if(w>>>=O,z-=O,(O=y-v)<Q){if(d<(O=Q-O)&&l.sane){s.msg="invalid distance too far back",l.mode=30;break t}if(N=u,(x=0)===f){if(x+=b-O,O<H){for(H-=O;B[y++]=u[x++],--O;);x=y-Q,N=B}}else if(f<O){if(x+=b+f-O,(O-=f)<H){for(H-=O;B[y++]=u[x++],--O;);if(x=0,f<H){for(H-=O=f;B[y++]=u[x++],--O;);x=y-Q,N=B}}}else if(x+=f-O,O<H){for(H-=O;B[y++]=u[x++],--O;);x=y-Q,N=B}for(;2<H;)B[y++]=N[x++],B[y++]=N[x++],B[y++]=N[x++],H-=3;H&&(B[y++]=N[x++],1<H&&(B[y++]=N[x++]))}else{for(x=y-Q;B[y++]=B[x++],B[y++]=B[x++],B[y++]=B[x++],2<(H-=3););H&&(B[y++]=B[x++],1<H&&(B[y++]=B[x++]))}break}}break}}while(c<m&&y<k);c-=H=z>>3,w&=(1<<(z-=H<<3))-1,s.next_in=c,s.next_out=y,s.avail_in=c<m?m-c+5:5-(c-m),s.avail_out=y<k?k-y+257:257-(y-k),l.hold=w,l.bits=z}},{}],49:[function(e,a,n){var s=e("../utils/common"),i=e("./adler32"),l=e("./crc32"),c=e("./inffast"),m=e("./inftrees"),y=1,v=2,k=0,p=-2,b=1,d=852,f=592;function u(x){return(x>>>24&255)+(x>>>8&65280)+((65280&x)<<8)+((255&x)<<24)}function w(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new s.Buf16(320),this.work=new s.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function z(x){var N;return x&&x.state?(N=x.state,x.total_in=x.total_out=N.total=0,x.msg="",N.wrap&&(x.adler=1&N.wrap),N.mode=b,N.last=0,N.havedict=0,N.dmax=32768,N.head=null,N.hold=0,N.bits=0,N.lencode=N.lendyn=new s.Buf32(d),N.distcode=N.distdyn=new s.Buf32(f),N.sane=1,N.back=-1,k):p}function S(x){var N;return x&&x.state?((N=x.state).wsize=0,N.whave=0,N.wnext=0,z(x)):p}function $(x,N){var h,B;return x&&x.state?(B=x.state,N<0?(h=0,N=-N):(h=1+(N>>4),N<48&&(N&=15)),N&&(N<8||15<N)?p:(B.window!==null&&B.wbits!==N&&(B.window=null),B.wrap=h,B.wbits=N,S(x))):p}function R(x,N){var h,B;return x?(B=new w,(x.state=B).window=null,(h=$(x,N))!==k&&(x.state=null),h):p}var T,U,O=!0;function H(x){if(O){var N;for(T=new s.Buf32(512),U=new s.Buf32(32),N=0;N<144;)x.lens[N++]=8;for(;N<256;)x.lens[N++]=9;for(;N<280;)x.lens[N++]=7;for(;N<288;)x.lens[N++]=8;for(m(y,x.lens,0,288,T,0,x.work,{bits:9}),N=0;N<32;)x.lens[N++]=5;m(v,x.lens,0,32,U,0,x.work,{bits:5}),O=!1}x.lencode=T,x.lenbits=9,x.distcode=U,x.distbits=5}function Q(x,N,h,B){var et,j=x.state;return j.window===null&&(j.wsize=1<<j.wbits,j.wnext=0,j.whave=0,j.window=new s.Buf8(j.wsize)),B>=j.wsize?(s.arraySet(j.window,N,h-j.wsize,j.wsize,0),j.wnext=0,j.whave=j.wsize):(B<(et=j.wsize-j.wnext)&&(et=B),s.arraySet(j.window,N,h-B,et,j.wnext),(B-=et)?(s.arraySet(j.window,N,h-B,B,0),j.wnext=B,j.whave=j.wsize):(j.wnext+=et,j.wnext===j.wsize&&(j.wnext=0),j.whave<j.wsize&&(j.whave+=et))),0}n.inflateReset=S,n.inflateReset2=$,n.inflateResetKeep=z,n.inflateInit=function(x){return R(x,15)},n.inflateInit2=R,n.inflate=function(x,N){var h,B,et,j,rt,M,tt,I,A,J,K,G,ct,vt,at,it,mt,dt,$t,kt,o,D,P,_,g=0,E=new s.Buf8(4),F=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!x||!x.state||!x.output||!x.input&&x.avail_in!==0)return p;(h=x.state).mode===12&&(h.mode=13),rt=x.next_out,et=x.output,tt=x.avail_out,j=x.next_in,B=x.input,M=x.avail_in,I=h.hold,A=h.bits,J=M,K=tt,D=k;t:for(;;)switch(h.mode){case b:if(h.wrap===0){h.mode=13;break}for(;A<16;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}if(2&h.wrap&&I===35615){E[h.check=0]=255&I,E[1]=I>>>8&255,h.check=l(h.check,E,2,0),A=I=0,h.mode=2;break}if(h.flags=0,h.head&&(h.head.done=!1),!(1&h.wrap)||(((255&I)<<8)+(I>>8))%31){x.msg="incorrect header check",h.mode=30;break}if((15&I)!=8){x.msg="unknown compression method",h.mode=30;break}if(A-=4,o=8+(15&(I>>>=4)),h.wbits===0)h.wbits=o;else if(o>h.wbits){x.msg="invalid window size",h.mode=30;break}h.dmax=1<<o,x.adler=h.check=1,h.mode=512&I?10:12,A=I=0;break;case 2:for(;A<16;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}if(h.flags=I,(255&h.flags)!=8){x.msg="unknown compression method",h.mode=30;break}if(57344&h.flags){x.msg="unknown header flags set",h.mode=30;break}h.head&&(h.head.text=I>>8&1),512&h.flags&&(E[0]=255&I,E[1]=I>>>8&255,h.check=l(h.check,E,2,0)),A=I=0,h.mode=3;case 3:for(;A<32;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}h.head&&(h.head.time=I),512&h.flags&&(E[0]=255&I,E[1]=I>>>8&255,E[2]=I>>>16&255,E[3]=I>>>24&255,h.check=l(h.check,E,4,0)),A=I=0,h.mode=4;case 4:for(;A<16;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}h.head&&(h.head.xflags=255&I,h.head.os=I>>8),512&h.flags&&(E[0]=255&I,E[1]=I>>>8&255,h.check=l(h.check,E,2,0)),A=I=0,h.mode=5;case 5:if(1024&h.flags){for(;A<16;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}h.length=I,h.head&&(h.head.extra_len=I),512&h.flags&&(E[0]=255&I,E[1]=I>>>8&255,h.check=l(h.check,E,2,0)),A=I=0}else h.head&&(h.head.extra=null);h.mode=6;case 6:if(1024&h.flags&&(M<(G=h.length)&&(G=M),G&&(h.head&&(o=h.head.extra_len-h.length,h.head.extra||(h.head.extra=new Array(h.head.extra_len)),s.arraySet(h.head.extra,B,j,G,o)),512&h.flags&&(h.check=l(h.check,B,G,j)),M-=G,j+=G,h.length-=G),h.length))break t;h.length=0,h.mode=7;case 7:if(2048&h.flags){if(M===0)break t;for(G=0;o=B[j+G++],h.head&&o&&h.length<65536&&(h.head.name+=String.fromCharCode(o)),o&&G<M;);if(512&h.flags&&(h.check=l(h.check,B,G,j)),M-=G,j+=G,o)break t}else h.head&&(h.head.name=null);h.length=0,h.mode=8;case 8:if(4096&h.flags){if(M===0)break t;for(G=0;o=B[j+G++],h.head&&o&&h.length<65536&&(h.head.comment+=String.fromCharCode(o)),o&&G<M;);if(512&h.flags&&(h.check=l(h.check,B,G,j)),M-=G,j+=G,o)break t}else h.head&&(h.head.comment=null);h.mode=9;case 9:if(512&h.flags){for(;A<16;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}if(I!==(65535&h.check)){x.msg="header crc mismatch",h.mode=30;break}A=I=0}h.head&&(h.head.hcrc=h.flags>>9&1,h.head.done=!0),x.adler=h.check=0,h.mode=12;break;case 10:for(;A<32;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}x.adler=h.check=u(I),A=I=0,h.mode=11;case 11:if(h.havedict===0)return x.next_out=rt,x.avail_out=tt,x.next_in=j,x.avail_in=M,h.hold=I,h.bits=A,2;x.adler=h.check=1,h.mode=12;case 12:if(N===5||N===6)break t;case 13:if(h.last){I>>>=7&A,A-=7&A,h.mode=27;break}for(;A<3;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}switch(h.last=1&I,A-=1,3&(I>>>=1)){case 0:h.mode=14;break;case 1:if(H(h),h.mode=20,N!==6)break;I>>>=2,A-=2;break t;case 2:h.mode=17;break;case 3:x.msg="invalid block type",h.mode=30}I>>>=2,A-=2;break;case 14:for(I>>>=7&A,A-=7&A;A<32;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}if((65535&I)!=(I>>>16^65535)){x.msg="invalid stored block lengths",h.mode=30;break}if(h.length=65535&I,A=I=0,h.mode=15,N===6)break t;case 15:h.mode=16;case 16:if(G=h.length){if(M<G&&(G=M),tt<G&&(G=tt),G===0)break t;s.arraySet(et,B,j,G,rt),M-=G,j+=G,tt-=G,rt+=G,h.length-=G;break}h.mode=12;break;case 17:for(;A<14;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}if(h.nlen=257+(31&I),I>>>=5,A-=5,h.ndist=1+(31&I),I>>>=5,A-=5,h.ncode=4+(15&I),I>>>=4,A-=4,286<h.nlen||30<h.ndist){x.msg="too many length or distance symbols",h.mode=30;break}h.have=0,h.mode=18;case 18:for(;h.have<h.ncode;){for(;A<3;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}h.lens[F[h.have++]]=7&I,I>>>=3,A-=3}for(;h.have<19;)h.lens[F[h.have++]]=0;if(h.lencode=h.lendyn,h.lenbits=7,P={bits:h.lenbits},D=m(0,h.lens,0,19,h.lencode,0,h.work,P),h.lenbits=P.bits,D){x.msg="invalid code lengths set",h.mode=30;break}h.have=0,h.mode=19;case 19:for(;h.have<h.nlen+h.ndist;){for(;it=(g=h.lencode[I&(1<<h.lenbits)-1])>>>16&255,mt=65535&g,!((at=g>>>24)<=A);){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}if(mt<16)I>>>=at,A-=at,h.lens[h.have++]=mt;else{if(mt===16){for(_=at+2;A<_;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}if(I>>>=at,A-=at,h.have===0){x.msg="invalid bit length repeat",h.mode=30;break}o=h.lens[h.have-1],G=3+(3&I),I>>>=2,A-=2}else if(mt===17){for(_=at+3;A<_;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}A-=at,o=0,G=3+(7&(I>>>=at)),I>>>=3,A-=3}else{for(_=at+7;A<_;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}A-=at,o=0,G=11+(127&(I>>>=at)),I>>>=7,A-=7}if(h.have+G>h.nlen+h.ndist){x.msg="invalid bit length repeat",h.mode=30;break}for(;G--;)h.lens[h.have++]=o}}if(h.mode===30)break;if(h.lens[256]===0){x.msg="invalid code -- missing end-of-block",h.mode=30;break}if(h.lenbits=9,P={bits:h.lenbits},D=m(y,h.lens,0,h.nlen,h.lencode,0,h.work,P),h.lenbits=P.bits,D){x.msg="invalid literal/lengths set",h.mode=30;break}if(h.distbits=6,h.distcode=h.distdyn,P={bits:h.distbits},D=m(v,h.lens,h.nlen,h.ndist,h.distcode,0,h.work,P),h.distbits=P.bits,D){x.msg="invalid distances set",h.mode=30;break}if(h.mode=20,N===6)break t;case 20:h.mode=21;case 21:if(6<=M&&258<=tt){x.next_out=rt,x.avail_out=tt,x.next_in=j,x.avail_in=M,h.hold=I,h.bits=A,c(x,K),rt=x.next_out,et=x.output,tt=x.avail_out,j=x.next_in,B=x.input,M=x.avail_in,I=h.hold,A=h.bits,h.mode===12&&(h.back=-1);break}for(h.back=0;it=(g=h.lencode[I&(1<<h.lenbits)-1])>>>16&255,mt=65535&g,!((at=g>>>24)<=A);){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}if(it&&(240&it)==0){for(dt=at,$t=it,kt=mt;it=(g=h.lencode[kt+((I&(1<<dt+$t)-1)>>dt)])>>>16&255,mt=65535&g,!(dt+(at=g>>>24)<=A);){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}I>>>=dt,A-=dt,h.back+=dt}if(I>>>=at,A-=at,h.back+=at,h.length=mt,it===0){h.mode=26;break}if(32&it){h.back=-1,h.mode=12;break}if(64&it){x.msg="invalid literal/length code",h.mode=30;break}h.extra=15&it,h.mode=22;case 22:if(h.extra){for(_=h.extra;A<_;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}h.length+=I&(1<<h.extra)-1,I>>>=h.extra,A-=h.extra,h.back+=h.extra}h.was=h.length,h.mode=23;case 23:for(;it=(g=h.distcode[I&(1<<h.distbits)-1])>>>16&255,mt=65535&g,!((at=g>>>24)<=A);){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}if((240&it)==0){for(dt=at,$t=it,kt=mt;it=(g=h.distcode[kt+((I&(1<<dt+$t)-1)>>dt)])>>>16&255,mt=65535&g,!(dt+(at=g>>>24)<=A);){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}I>>>=dt,A-=dt,h.back+=dt}if(I>>>=at,A-=at,h.back+=at,64&it){x.msg="invalid distance code",h.mode=30;break}h.offset=mt,h.extra=15&it,h.mode=24;case 24:if(h.extra){for(_=h.extra;A<_;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}h.offset+=I&(1<<h.extra)-1,I>>>=h.extra,A-=h.extra,h.back+=h.extra}if(h.offset>h.dmax){x.msg="invalid distance too far back",h.mode=30;break}h.mode=25;case 25:if(tt===0)break t;if(G=K-tt,h.offset>G){if((G=h.offset-G)>h.whave&&h.sane){x.msg="invalid distance too far back",h.mode=30;break}ct=G>h.wnext?(G-=h.wnext,h.wsize-G):h.wnext-G,G>h.length&&(G=h.length),vt=h.window}else vt=et,ct=rt-h.offset,G=h.length;for(tt<G&&(G=tt),tt-=G,h.length-=G;et[rt++]=vt[ct++],--G;);h.length===0&&(h.mode=21);break;case 26:if(tt===0)break t;et[rt++]=h.length,tt--,h.mode=21;break;case 27:if(h.wrap){for(;A<32;){if(M===0)break t;M--,I|=B[j++]<<A,A+=8}if(K-=tt,x.total_out+=K,h.total+=K,K&&(x.adler=h.check=h.flags?l(h.check,et,K,rt-K):i(h.check,et,K,rt-K)),K=tt,(h.flags?I:u(I))!==h.check){x.msg="incorrect data check",h.mode=30;break}A=I=0}h.mode=28;case 28:if(h.wrap&&h.flags){for(;A<32;){if(M===0)break t;M--,I+=B[j++]<<A,A+=8}if(I!==(4294967295&h.total)){x.msg="incorrect length check",h.mode=30;break}A=I=0}h.mode=29;case 29:D=1;break t;case 30:D=-3;break t;case 31:return-4;default:return p}return x.next_out=rt,x.avail_out=tt,x.next_in=j,x.avail_in=M,h.hold=I,h.bits=A,(h.wsize||K!==x.avail_out&&h.mode<30&&(h.mode<27||N!==4))&&Q(x,x.output,x.next_out,K-x.avail_out)?(h.mode=31,-4):(J-=x.avail_in,K-=x.avail_out,x.total_in+=J,x.total_out+=K,h.total+=K,h.wrap&&K&&(x.adler=h.check=h.flags?l(h.check,et,K,x.next_out-K):i(h.check,et,K,x.next_out-K)),x.data_type=h.bits+(h.last?64:0)+(h.mode===12?128:0)+(h.mode===20||h.mode===15?256:0),(J==0&&K===0||N===4)&&D===k&&(D=-5),D)},n.inflateEnd=function(x){if(!x||!x.state)return p;var N=x.state;return N.window&&(N.window=null),x.state=null,k},n.inflateGetHeader=function(x,N){var h;return x&&x.state?(2&(h=x.state).wrap)==0?p:((h.head=N).done=!1,k):p},n.inflateSetDictionary=function(x,N){var h,B=N.length;return x&&x.state?(h=x.state).wrap!==0&&h.mode!==11?p:h.mode===11&&i(1,N,B,0)!==h.check?-3:Q(x,N,B,B)?(h.mode=31,-4):(h.havedict=1,k):p},n.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(e,a,n){var s=e("../utils/common"),i=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],l=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],c=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],m=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];a.exports=function(y,v,k,p,b,d,f,u){var w,z,S,$,R,T,U,O,H,Q=u.bits,x=0,N=0,h=0,B=0,et=0,j=0,rt=0,M=0,tt=0,I=0,A=null,J=0,K=new s.Buf16(16),G=new s.Buf16(16),ct=null,vt=0;for(x=0;x<=15;x++)K[x]=0;for(N=0;N<p;N++)K[v[k+N]]++;for(et=Q,B=15;1<=B&&K[B]===0;B--);if(B<et&&(et=B),B===0)return b[d++]=20971520,b[d++]=20971520,u.bits=1,0;for(h=1;h<B&&K[h]===0;h++);for(et<h&&(et=h),x=M=1;x<=15;x++)if(M<<=1,(M-=K[x])<0)return-1;if(0<M&&(y===0||B!==1))return-1;for(G[1]=0,x=1;x<15;x++)G[x+1]=G[x]+K[x];for(N=0;N<p;N++)v[k+N]!==0&&(f[G[v[k+N]]++]=N);if(T=y===0?(A=ct=f,19):y===1?(A=i,J-=257,ct=l,vt-=257,256):(A=c,ct=m,-1),x=h,R=d,rt=N=I=0,S=-1,$=(tt=1<<(j=et))-1,y===1&&852<tt||y===2&&592<tt)return 1;for(;;){for(U=x-rt,H=f[N]<T?(O=0,f[N]):f[N]>T?(O=ct[vt+f[N]],A[J+f[N]]):(O=96,0),w=1<<x-rt,h=z=1<<j;b[R+(I>>rt)+(z-=w)]=U<<24|O<<16|H|0,z!==0;);for(w=1<<x-1;I&w;)w>>=1;if(w!==0?(I&=w-1,I+=w):I=0,N++,--K[x]==0){if(x===B)break;x=v[k+f[N]]}if(et<x&&(I&$)!==S){for(rt===0&&(rt=et),R+=h,M=1<<(j=x-rt);j+rt<B&&!((M-=K[j+rt])<=0);)j++,M<<=1;if(tt+=1<<j,y===1&&852<tt||y===2&&592<tt)return 1;b[S=I&$]=et<<24|j<<16|R-d|0}}return I!==0&&(b[R+I]=x-rt<<24|64<<16|0),u.bits=et,0}},{"../utils/common":41}],51:[function(e,a,n){a.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(e,a,n){var s=e("../utils/common"),i=0,l=1;function c(g){for(var E=g.length;0<=--E;)g[E]=0}var m=0,y=29,v=256,k=v+1+y,p=30,b=19,d=2*k+1,f=15,u=16,w=7,z=256,S=16,$=17,R=18,T=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],U=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],O=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],H=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],Q=new Array(2*(k+2));c(Q);var x=new Array(2*p);c(x);var N=new Array(512);c(N);var h=new Array(256);c(h);var B=new Array(y);c(B);var et,j,rt,M=new Array(p);function tt(g,E,F,L,C){this.static_tree=g,this.extra_bits=E,this.extra_base=F,this.elems=L,this.max_length=C,this.has_stree=g&&g.length}function I(g,E){this.dyn_tree=g,this.max_code=0,this.stat_desc=E}function A(g){return g<256?N[g]:N[256+(g>>>7)]}function J(g,E){g.pending_buf[g.pending++]=255&E,g.pending_buf[g.pending++]=E>>>8&255}function K(g,E,F){g.bi_valid>u-F?(g.bi_buf|=E<<g.bi_valid&65535,J(g,g.bi_buf),g.bi_buf=E>>u-g.bi_valid,g.bi_valid+=F-u):(g.bi_buf|=E<<g.bi_valid&65535,g.bi_valid+=F)}function G(g,E,F){K(g,F[2*E],F[2*E+1])}function ct(g,E){for(var F=0;F|=1&g,g>>>=1,F<<=1,0<--E;);return F>>>1}function vt(g,E,F){var L,C,W=new Array(f+1),q=0;for(L=1;L<=f;L++)W[L]=q=q+F[L-1]<<1;for(C=0;C<=E;C++){var Z=g[2*C+1];Z!==0&&(g[2*C]=ct(W[Z]++,Z))}}function at(g){var E;for(E=0;E<k;E++)g.dyn_ltree[2*E]=0;for(E=0;E<p;E++)g.dyn_dtree[2*E]=0;for(E=0;E<b;E++)g.bl_tree[2*E]=0;g.dyn_ltree[2*z]=1,g.opt_len=g.static_len=0,g.last_lit=g.matches=0}function it(g){8<g.bi_valid?J(g,g.bi_buf):0<g.bi_valid&&(g.pending_buf[g.pending++]=g.bi_buf),g.bi_buf=0,g.bi_valid=0}function mt(g,E,F,L){var C=2*E,W=2*F;return g[C]<g[W]||g[C]===g[W]&&L[E]<=L[F]}function dt(g,E,F){for(var L=g.heap[F],C=F<<1;C<=g.heap_len&&(C<g.heap_len&&mt(E,g.heap[C+1],g.heap[C],g.depth)&&C++,!mt(E,L,g.heap[C],g.depth));)g.heap[F]=g.heap[C],F=C,C<<=1;g.heap[F]=L}function $t(g,E,F){var L,C,W,q,Z=0;if(g.last_lit!==0)for(;L=g.pending_buf[g.d_buf+2*Z]<<8|g.pending_buf[g.d_buf+2*Z+1],C=g.pending_buf[g.l_buf+Z],Z++,L===0?G(g,C,E):(G(g,(W=h[C])+v+1,E),(q=T[W])!==0&&K(g,C-=B[W],q),G(g,W=A(--L),F),(q=U[W])!==0&&K(g,L-=M[W],q)),Z<g.last_lit;);G(g,z,E)}function kt(g,E){var F,L,C,W=E.dyn_tree,q=E.stat_desc.static_tree,Z=E.stat_desc.has_stree,Y=E.stat_desc.elems,lt=-1;for(g.heap_len=0,g.heap_max=d,F=0;F<Y;F++)W[2*F]!==0?(g.heap[++g.heap_len]=lt=F,g.depth[F]=0):W[2*F+1]=0;for(;g.heap_len<2;)W[2*(C=g.heap[++g.heap_len]=lt<2?++lt:0)]=1,g.depth[C]=0,g.opt_len--,Z&&(g.static_len-=q[2*C+1]);for(E.max_code=lt,F=g.heap_len>>1;1<=F;F--)dt(g,W,F);for(C=Y;F=g.heap[1],g.heap[1]=g.heap[g.heap_len--],dt(g,W,1),L=g.heap[1],g.heap[--g.heap_max]=F,g.heap[--g.heap_max]=L,W[2*C]=W[2*F]+W[2*L],g.depth[C]=(g.depth[F]>=g.depth[L]?g.depth[F]:g.depth[L])+1,W[2*F+1]=W[2*L+1]=C,g.heap[1]=C++,dt(g,W,1),2<=g.heap_len;);g.heap[--g.heap_max]=g.heap[1],(function(st,wt){var Ht,St,Zt,pt,ae,Ee,Pt=wt.dyn_tree,tr=wt.max_code,fn=wt.stat_desc.static_tree,mn=wt.stat_desc.has_stree,gn=wt.stat_desc.extra_bits,er=wt.stat_desc.extra_base,Gt=wt.stat_desc.max_length,se=0;for(pt=0;pt<=f;pt++)st.bl_count[pt]=0;for(Pt[2*st.heap[st.heap_max]+1]=0,Ht=st.heap_max+1;Ht<d;Ht++)Gt<(pt=Pt[2*Pt[2*(St=st.heap[Ht])+1]+1]+1)&&(pt=Gt,se++),Pt[2*St+1]=pt,tr<St||(st.bl_count[pt]++,ae=0,er<=St&&(ae=gn[St-er]),Ee=Pt[2*St],st.opt_len+=Ee*(pt+ae),mn&&(st.static_len+=Ee*(fn[2*St+1]+ae)));if(se!==0){do{for(pt=Gt-1;st.bl_count[pt]===0;)pt--;st.bl_count[pt]--,st.bl_count[pt+1]+=2,st.bl_count[Gt]--,se-=2}while(0<se);for(pt=Gt;pt!==0;pt--)for(St=st.bl_count[pt];St!==0;)tr<(Zt=st.heap[--Ht])||(Pt[2*Zt+1]!==pt&&(st.opt_len+=(pt-Pt[2*Zt+1])*Pt[2*Zt],Pt[2*Zt+1]=pt),St--)}})(g,E),vt(W,lt,g.bl_count)}function o(g,E,F){var L,C,W=-1,q=E[1],Z=0,Y=7,lt=4;for(q===0&&(Y=138,lt=3),E[2*(F+1)+1]=65535,L=0;L<=F;L++)C=q,q=E[2*(L+1)+1],++Z<Y&&C===q||(Z<lt?g.bl_tree[2*C]+=Z:C!==0?(C!==W&&g.bl_tree[2*C]++,g.bl_tree[2*S]++):Z<=10?g.bl_tree[2*$]++:g.bl_tree[2*R]++,W=C,lt=(Z=0)===q?(Y=138,3):C===q?(Y=6,3):(Y=7,4))}function D(g,E,F){var L,C,W=-1,q=E[1],Z=0,Y=7,lt=4;for(q===0&&(Y=138,lt=3),L=0;L<=F;L++)if(C=q,q=E[2*(L+1)+1],!(++Z<Y&&C===q)){if(Z<lt)for(;G(g,C,g.bl_tree),--Z!=0;);else C!==0?(C!==W&&(G(g,C,g.bl_tree),Z--),G(g,S,g.bl_tree),K(g,Z-3,2)):Z<=10?(G(g,$,g.bl_tree),K(g,Z-3,3)):(G(g,R,g.bl_tree),K(g,Z-11,7));W=C,lt=(Z=0)===q?(Y=138,3):C===q?(Y=6,3):(Y=7,4)}}c(M);var P=!1;function _(g,E,F,L){K(g,(m<<1)+(L?1:0),3),(function(C,W,q,Z){it(C),J(C,q),J(C,~q),s.arraySet(C.pending_buf,C.window,W,q,C.pending),C.pending+=q})(g,E,F)}n._tr_init=function(g){P||((function(){var E,F,L,C,W,q=new Array(f+1);for(C=L=0;C<y-1;C++)for(B[C]=L,E=0;E<1<<T[C];E++)h[L++]=C;for(h[L-1]=C,C=W=0;C<16;C++)for(M[C]=W,E=0;E<1<<U[C];E++)N[W++]=C;for(W>>=7;C<p;C++)for(M[C]=W<<7,E=0;E<1<<U[C]-7;E++)N[256+W++]=C;for(F=0;F<=f;F++)q[F]=0;for(E=0;E<=143;)Q[2*E+1]=8,E++,q[8]++;for(;E<=255;)Q[2*E+1]=9,E++,q[9]++;for(;E<=279;)Q[2*E+1]=7,E++,q[7]++;for(;E<=287;)Q[2*E+1]=8,E++,q[8]++;for(vt(Q,k+1,q),E=0;E<p;E++)x[2*E+1]=5,x[2*E]=ct(E,5);et=new tt(Q,T,v+1,k,f),j=new tt(x,U,0,p,f),rt=new tt(new Array(0),O,0,b,w)})(),P=!0),g.l_desc=new I(g.dyn_ltree,et),g.d_desc=new I(g.dyn_dtree,j),g.bl_desc=new I(g.bl_tree,rt),g.bi_buf=0,g.bi_valid=0,at(g)},n._tr_stored_block=_,n._tr_flush_block=function(g,E,F,L){var C,W,q=0;0<g.level?(g.strm.data_type===2&&(g.strm.data_type=(function(Z){var Y,lt=4093624447;for(Y=0;Y<=31;Y++,lt>>>=1)if(1&lt&&Z.dyn_ltree[2*Y]!==0)return i;if(Z.dyn_ltree[18]!==0||Z.dyn_ltree[20]!==0||Z.dyn_ltree[26]!==0)return l;for(Y=32;Y<v;Y++)if(Z.dyn_ltree[2*Y]!==0)return l;return i})(g)),kt(g,g.l_desc),kt(g,g.d_desc),q=(function(Z){var Y;for(o(Z,Z.dyn_ltree,Z.l_desc.max_code),o(Z,Z.dyn_dtree,Z.d_desc.max_code),kt(Z,Z.bl_desc),Y=b-1;3<=Y&&Z.bl_tree[2*H[Y]+1]===0;Y--);return Z.opt_len+=3*(Y+1)+5+5+4,Y})(g),C=g.opt_len+3+7>>>3,(W=g.static_len+3+7>>>3)<=C&&(C=W)):C=W=F+5,F+4<=C&&E!==-1?_(g,E,F,L):g.strategy===4||W===C?(K(g,2+(L?1:0),3),$t(g,Q,x)):(K(g,4+(L?1:0),3),(function(Z,Y,lt,st){var wt;for(K(Z,Y-257,5),K(Z,lt-1,5),K(Z,st-4,4),wt=0;wt<st;wt++)K(Z,Z.bl_tree[2*H[wt]+1],3);D(Z,Z.dyn_ltree,Y-1),D(Z,Z.dyn_dtree,lt-1)})(g,g.l_desc.max_code+1,g.d_desc.max_code+1,q+1),$t(g,g.dyn_ltree,g.dyn_dtree)),at(g),L&&it(g)},n._tr_tally=function(g,E,F){return g.pending_buf[g.d_buf+2*g.last_lit]=E>>>8&255,g.pending_buf[g.d_buf+2*g.last_lit+1]=255&E,g.pending_buf[g.l_buf+g.last_lit]=255&F,g.last_lit++,E===0?g.dyn_ltree[2*F]++:(g.matches++,E--,g.dyn_ltree[2*(h[F]+v+1)]++,g.dyn_dtree[2*A(E)]++),g.last_lit===g.lit_bufsize-1},n._tr_align=function(g){K(g,2,3),G(g,z,Q),(function(E){E.bi_valid===16?(J(E,E.bi_buf),E.bi_buf=0,E.bi_valid=0):8<=E.bi_valid&&(E.pending_buf[E.pending++]=255&E.bi_buf,E.bi_buf>>=8,E.bi_valid-=8)})(g)}},{"../utils/common":41}],53:[function(e,a,n){a.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(e,a,n){(function(s){(function(i,l){if(!i.setImmediate){var c,m,y,v,k=1,p={},b=!1,d=i.document,f=Object.getPrototypeOf&&Object.getPrototypeOf(i);f=f&&f.setTimeout?f:i,c={}.toString.call(i.process)==="[object process]"?function(S){process.nextTick(function(){w(S)})}:(function(){if(i.postMessage&&!i.importScripts){var S=!0,$=i.onmessage;return i.onmessage=function(){S=!1},i.postMessage("","*"),i.onmessage=$,S}})()?(v="setImmediate$"+Math.random()+"$",i.addEventListener?i.addEventListener("message",z,!1):i.attachEvent("onmessage",z),function(S){i.postMessage(v+S,"*")}):i.MessageChannel?((y=new MessageChannel).port1.onmessage=function(S){w(S.data)},function(S){y.port2.postMessage(S)}):d&&"onreadystatechange"in d.createElement("script")?(m=d.documentElement,function(S){var $=d.createElement("script");$.onreadystatechange=function(){w(S),$.onreadystatechange=null,m.removeChild($),$=null},m.appendChild($)}):function(S){setTimeout(w,0,S)},f.setImmediate=function(S){typeof S!="function"&&(S=new Function(""+S));for(var $=new Array(arguments.length-1),R=0;R<$.length;R++)$[R]=arguments[R+1];var T={callback:S,args:$};return p[k]=T,c(k),k++},f.clearImmediate=u}function u(S){delete p[S]}function w(S){if(b)setTimeout(w,0,S);else{var $=p[S];if($){b=!0;try{(function(R){var T=R.callback,U=R.args;switch(U.length){case 0:T();break;case 1:T(U[0]);break;case 2:T(U[0],U[1]);break;case 3:T(U[0],U[1],U[2]);break;default:T.apply(l,U)}})($)}finally{u(S),b=!1}}}}function z(S){S.source===i&&typeof S.data=="string"&&S.data.indexOf(v)===0&&w(+S.data.slice(v.length))}})(typeof self>"u"?s===void 0?this:s:self)}).call(this,typeof ie<"u"?ie:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(Ae)),Ae.exports}var ha=la();const Mr=oa(ha),Wr=10*1024*1024,ca=Math.ceil(Wr*1.4),da=/^data:image\/[a-z0-9.+-]+(?:;[^,]*)?,/i,gr="base.local",pa={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",svg:"image/svg+xml",bmp:"image/bmp",avif:"image/avif",ico:"image/x-icon"},Hr=r=>{const t=r.split(".").pop()?.toLocaleLowerCase()??"";return pa[t]},ua=(r,t=`https://${gr}/`)=>{const e=r.trim().replace(/^<|>$/g,"");if(e==="")return;if(da.test(e))return e.length<=ca?{kind:"data",value:e}:void 0;let a;try{a=new URL(e,t)}catch{return}if(a.host===gr){let n;try{n=decodeURIComponent(a.pathname).replace(/^\/+/,"")}catch{return}return n===""?void 0:{kind:"local",value:n}}if(a.protocol==="http:"||a.protocol==="https:")return{kind:"external",value:a.href}};class Ke{constructor(){this.assets=[],this.byKey=new Map}get(t){return this.byKey.get(t)}add(t,e){const a=e?this.byKey.get(e):void 0;if(a)return a;if(t.size===0||t.size>Wr)return;const n=t.type.startsWith("image/")?t.type:e?Hr(e):void 0;if(!n)return;const s=crypto.randomUUID(),i=t.type===n?t:new Blob([t],{type:n});return this.assets.push({id:s,mimeType:n,blob:i}),e&&this.byKey.set(e,s),s}}const qe=async(r,t,e)=>{const a=ua(r,e.base);if(!a)return;if(a.kind!=="local")return{type:"image",src:a.value,alt:t};const n=e.collector.get(a.value);if(n)return{type:"image",assetId:n,alt:t};const s=await e.resolveLocal?.(a.value);if(!s)return;const i=e.collector.add(s,a.value);return i?{type:"image",assetId:i,alt:t}:void 0},Zr=r=>{const t=new Map;for(const e of r){const a=e.name.replace(/\\/g,"/").replace(/^\.\//,"");t.set(a,e);const n=a.split("/").pop();n&&!t.has(n)&&t.set(n,e)}return e=>t.get(e)??t.get(e.split("/").pop()??"")},we=r=>r.filter(t=>t.type==="text").map(t=>t.text).filter(t=>t!=="").join(`

`),fa=new Set(["application/xhtml+xml","text/html","text/xml","application/xml"]),ma=new Set(["P","DIV","H1","H2","H3","H4","H5","H6","LI","BLOCKQUOTE","SECTION","ARTICLE","BR","UL","OL","TABLE","TR"]),ga=new Set(["SCRIPT","STYLE","NAV"]),va=(r,t)=>{const e=new URL(t,`https://base.local/${r}/`);return decodeURIComponent(e.pathname).replace(/^\/+/,"")},ba=(r,t)=>fa.has(r)||/\.(x?html?|xml)$/i.test(t),ya=async(r,t)=>{const a=new DOMParser().parseFromString(r,"text/html").body;if(!a)return{title:"",blocks:r.trim()?[{type:"text",text:r.trim()}]:[]};const n=a.querySelector("h1, h2, h3"),s=n?.textContent?.trim()??"";n?.remove();const i=[];let l=[];const c=()=>{const y=l.join("").replace(/[ \t]+/g," ").replace(/\s*\n\s*/g,`
`).trim();y!==""&&i.push({type:"text",text:y}),l=[]},m=async y=>{if(y.nodeType===Node.TEXT_NODE){l.push(y.textContent??"");return}if(y.nodeType!==Node.ELEMENT_NODE)return;const v=y,k=v.tagName.toLocaleUpperCase();if(!ga.has(k)){if(k==="IMG"||k==="IMAGE"){c();const p=v.getAttribute("src")??v.getAttribute("xlink:href")??v.getAttribute("href")??"",b=await qe(p,v.getAttribute("alt")??"",t);b&&i.push(b);return}for(const p of Array.from(y.childNodes))await m(p);ma.has(k)&&c()}};return await m(a),c(),{title:s,blocks:i}},wa=async r=>{const t=await Mr.loadAsync(await r.arrayBuffer()),e=await t.file("META-INF/container.xml")?.async("string");if(!e)throw new Error("Invalid EPUB: missing META-INF/container.xml");const a=new DOMParser().parseFromString(e,"application/xml"),n=Array.from(a.getElementsByTagName("rootfile")).map(p=>p.getAttribute("full-path")).find(Boolean);if(!n)throw new Error("Invalid EPUB: no rootfile found in container.xml");const s=await t.file(n)?.async("string");if(!s)throw new Error(`Invalid EPUB: missing OPF file "${n}"`);const i=new DOMParser().parseFromString(s,"application/xml"),l=n.split("/").slice(0,-1).join("/"),c=i.getElementsByTagNameNS("http://purl.org/dc/elements/1.1/","title")[0]?.textContent?.trim()||r.name.replace(/\.[^.]+$/,"").trim()||"Untitled",m=new Map;Array.from(i.getElementsByTagName("item")).forEach(p=>{const b=p.getAttribute("id"),d=p.getAttribute("href"),f=p.getAttribute("media-type")??"";b&&d&&m.set(b,{href:d,mediaType:f})});const y=[];Array.from(i.getElementsByTagName("itemref")).forEach(p=>{const b=p.getAttribute("idref"),d=b?m.get(b):void 0;d&&y.push(d)});const v=new Ke,k=[];for(const{href:p,mediaType:b}of y){if(!ba(b,p))continue;const d=va(l,p),f=await t.file(d)?.async("string");if(f===void 0)continue;const u=await ya(f,{base:`https://base.local/${d}`,resolveLocal:async w=>t.file(w)?.async("blob"),collector:v});k.push({title:u.title||String(k.length+1),text:we(u.blocks),blocks:u.blocks})}return{title:c,chapters:k,assets:v.assets}},De=15,Gr=r=>{const t=[];let e=[],a=0;const n=()=>{e.length>0&&(t.push({title:String(t.length+1),text:we(e),blocks:e}),e=[],a=0)};for(const s of r)s.type==="text"&&(a>=De&&n(),a+=1),e.push(s);return n(),t.length===0&&t.push({title:"1",text:""}),t},_a=r=>{const t=[];for(let e=0;e<r.length;e+=De)t.push({title:String(t.length+1),text:r.slice(e,e+De).join(`

`)});return t.length===0&&t.push({title:"1",text:""}),t},Xe=r=>r.replace(/\\/g,"/").split("/").pop()?.replace(/\.[^.]+$/,"").trim()||"Untitled",ka=async r=>{const e=(await r.text()).split(/\n\s*\n+/).map(a=>a.trim()).filter(a=>a.length>0);return{title:Xe(r.name),chapters:_a(e)}},za=new Set(["script","style","nav"]),xa=r=>`https://base.local/${r.replace(/\\/g,"/").split("/").slice(0,-1).join("/")}/`,Ea=async(r,t=[])=>{const e=await r.text(),n=new DOMParser().parseFromString(e,"text/html").body,s=new Ke,i={base:xa(r.name),resolveLocal:Zr(t),collector:s},l=async p=>{const b=[];let d=[];const f=()=>{const w=d.join("").replace(/\s*\n\s*/g," ").trim();w!==""&&b.push({type:"text",text:w}),d=[]},u=async w=>{if(w.nodeType===Node.TEXT_NODE){d.push(w.textContent??"");return}if(w.nodeType!==Node.ELEMENT_NODE)return;const z=w,S=z.tagName.toLocaleLowerCase();if(!za.has(S)){if(S==="img"){f();const $=await qe(z.getAttribute("src")??"",z.getAttribute("alt")??"",i);$&&b.push($);return}for(const $ of Array.from(w.childNodes))await u($)}};return await u(p),f(),b},c=[];let m=null,y=[];const v=()=>{m!==null&&(c.push({title:m,text:we(y),blocks:y}),m=null,y=[])},k=p=>{m!==null&&v(),m=p};for(const p of Array.from(n.childNodes))if(p.nodeType===Node.ELEMENT_NODE){const b=p,d=b.tagName.toLocaleLowerCase();if(d==="h1"||d==="h2"){k(b.textContent?.trim()??"");continue}y.push(...await l(b))}else if(p.nodeType===Node.TEXT_NODE){const b=(p.textContent??"").replace(/\s*\n\s*/g," ").trim();b!==""&&y.push({type:"text",text:b})}return v(),{title:Xe(r.name),chapters:c.length>0?c:Gr(y),assets:s.assets}},$a=/^(#{1,6})\s+(.*)$/,vr=/^(?:```|~~~)/,Sa=/^>\s?/,Ca=/^\s*(?:[-*+]|\d+[.)])\s+/,Aa=/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/,br=/!\[([^\]]*)\]\((<[^>]+>|[^)\s]+)(?:\s+"[^"]*")?\)/g,le=r=>r.replace(/!\[[^\]]*\]\([^)]*\)/g,"").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/__([^_]+)__/g,"$1").replace(/\*([^*]+)\*/g,"$1").replace(/_([^_]+)_/g,"$1").replace(/~~([^~]+)~~/g,"$1").trim(),Ia=r=>`https://base.local/${r.replace(/\\/g,"/").split("/").slice(0,-1).join("/")}/`,Pa=async(r,t=[])=>{const a=(await r.text()).split(`
`),n=new Ke,s={base:Ia(r.name),resolveLocal:Zr(t),collector:n},i=[];let l=null,c=[],m=!1,y=!1;const v=d=>{for(const f of d){const u=c[c.length-1];!y&&f.type==="text"&&u?.type==="text"?c[c.length-1]={type:"text",text:`${u.text}
${f.text}`}:c.push(f),y=!1}},k=async d=>{const f=[],u=d.replace(Sa,"").replace(Ca,"");let w=0;br.lastIndex=0;let z;for(;(z=br.exec(u))!==null;){const $=le(u.slice(w,z.index));$!==""&&f.push({type:"text",text:$});const R=z[1]??"",T=(z[2]??"").replace(/^<|>$/g,""),U=await qe(T,R,s);U&&f.push(U),w=z.index+z[0].length}const S=le(u.slice(w));return S!==""&&f.push({type:"text",text:S}),f},p=()=>{l!==null&&(i.push({title:l,text:we(c),blocks:c}),l=null,c=[])},b=d=>{l!==null&&p(),l=d};for(const d of a){const f=d.trim();if(!m&&vr.test(f)){m=!0;continue}if(m){vr.test(f)?m=!1:v([{type:"text",text:d}]);continue}if(f===""){y=!0;continue}const u=$a.exec(d);if(u!==null){if(u[1].length<=2)b(le(u[2]));else{const z=le(u[2]);z!==""&&v([{type:"text",text:z}])}continue}Aa.test(f)||v(await k(d))}return p(),{title:Xe(r.name),chapters:i.length>0?i:Gr(c),assets:n.assets}},Oa=r=>r.split(".").pop()?.toLocaleLowerCase()??"",yr=r=>{const t=Oa(r);switch(t){case"txt":return"txt";case"md":case"markdown":return"md";case"html":case"htm":return"html";case"epub":return"epub";case"pdf":return"pdf";default:throw new Error(`Unsupported file format: "${t}"`)}},Ta=100*1024*1024,wr=2e3,_r=100*1024*1024,Na=25*1024*1024,kr=new Set(["txt","md","html","epub"]),Da=r=>r.replace(/\\/g,"/").replace(/^\.\//,""),Ba=r=>r.startsWith("__MACOSX/")||r.split("/").some(t=>t.startsWith(".")),zr=r=>r.split(".").pop()?.toLocaleLowerCase()==="zip",xr=r=>Hr(r)!==void 0,Ra=r=>r instanceof Error?r.message:String(r),Fa=async r=>{const t=r.filter(l=>!zr(l.name)),e=[],a=[],n=[],s=[],i=[];for(const[l,c]of r.entries()){if(!zr(c.name)){if(xr(c.name))continue;let f;try{f=yr(c.name)}catch{a.push(c.name);continue}if(!f||!kr.has(f)){a.push(c.name);continue}i.push({file:c,format:f,source:c.name,zipIndex:-1});continue}const m=c.name;if(c.size>Ta){n.push(`${m}: ZIP demasiado grande`);continue}let y;try{y=await Mr.loadAsync(await c.arrayBuffer())}catch(f){n.push(`${m}: ${Ra(f)}`);continue}const v=Object.values(y.files).filter(f=>!f.dir&&!Ba(f.name));if(v.length>wr){n.push(`${m}: demasiados archivos (máximo ${wr})`);continue}if(v.reduce((f,u)=>f+(u._data?.uncompressedSize??0),0)>_r){n.push(`${m}: contenido descomprimido demasiado grande`);continue}const p=[];let b=0,d=!1;for(const f of v){const u=Da(f.name),w=xr(u);let z;if(!w){try{z=yr(u)}catch{a.push(`${m}/${u}`);continue}if(!z||!kr.has(z)){a.push(`${m}/${u}`);continue}}const S=await f.async("blob");if(b+=S.size,b>_r){d=!0;break}const $=new File([S],u,{type:S.type||void 0});p.push($),!w&&z&&S.size<=Na?i.push({file:$,format:z,source:`${m}/${u}`,zipIndex:l}):!w&&z&&n.push(`${m}/${u}: archivo demasiado grande`)}if(d){n.push(`${m}: contenido descomprimido demasiado grande`);continue}s[l]=p}for(const l of i){const c=l.zipIndex>=0?s[l.zipIndex]??[]:[],m=s.filter((v,k)=>v!==void 0&&k!==l.zipIndex).flat(),y=l.zipIndex>=0?t:[];e.push({file:l.file,format:l.format,siblings:[...c,...y,...m],source:l.source})}return{candidates:e,skipped:a,errors:n}},La=r=>r.split(".").pop()?.toLocaleLowerCase()??"",Ua=async(r,t=[])=>{const e=La(r.name);switch(e){case"txt":return ka(r);case"md":case"markdown":return Pa(r,t);case"html":case"htm":return Ea(r,t);case"epub":return wa(r);case"pdf":throw new Error(`Parser for "${e}" is not implemented yet`);default:throw new Error(`Unsupported file format: "${e}"`)}};var ja=Object.defineProperty,Ma=(r,t,e,a)=>{for(var n=void 0,s=r.length-1,i;s>=0;s--)(i=r[s])&&(n=i(t,e,n)||n);return n&&ja(t,e,n),n};class Vr extends bt{constructor(){super(...arguments),this.active=!1}static{this.styles=[X.hostStyle,X.designTokens,X.themeTokens,X.accentTokens,ut`
      .drop-zone {
        border: 2px dashed var(--hzt-ink);
        border-radius: var(--hzt-corner);
        padding: 2rem;
        text-align: center;
        background: var(--hzt-panel);
        color: var(--hzt-ink);
        cursor: pointer;
        transition:
          background-color var(--hzt-motion-card) var(--hzt-ease),
          border-color var(--hzt-motion-card) var(--hzt-ease);
      }

      .drop-zone:hover,
      .drop-zone.active {
        border-color: var(--hzt-accent);
        background-color: var(--hzt-well);
      }

      .drop-zone:focus-visible {
        outline: var(--hzt-border-chip) solid var(--hzt-accent);
        outline-offset: 2px;
      }
    `]}firstUpdated(){this.input=this.shadowRoot?.querySelector('input[type="file"]')??void 0}render(){return V`
      <div
        class="${this.active?"drop-zone active":"drop-zone"}"
        role="button"
        tabindex="0"
        aria-label="Añadir archivos txt, markdown, html, epub o zip"
        @click=${this.openPicker}
        @keydown=${this.onKeyDown}
        @dragover=${this.onDragOver}
        @dragleave=${this.onDragLeave}
        @drop=${this.onDrop}
      >
        <slot>Arrastra los archivos txt, markdown, html, epub o zip aquí o haz clic para seleccionarlos</slot>
      </div>
      <input
        type="file"
        accept=".txt,.md,.markdown,.html,.htm,.epub,.zip,text/plain,text/markdown,text/html,application/epub+zip,application/zip,application/x-zip-compressed"
        multiple
        hidden
        @change=${this.onInputChange}
      />
    `}selectFiles(t){t.length!==0&&this.dispatchEvent(new CustomEvent("files-selected",{detail:{files:t},bubbles:!0,composed:!0}))}openPicker(){this.input?.click()}onKeyDown(t){(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.openPicker())}onDragOver(t){t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect="copy"),this.active=!0}onDragLeave(){this.active=!1}onDrop(t){t.preventDefault(),this.active=!1,this.selectFiles(Array.from(t.dataTransfer?.files??[]))}onInputChange(t){const e=t.target;this.selectFiles(Array.from(e.files??[])),e.value=""}}Ma([nt()],Vr.prototype,"active");yt("component-import-file",Vr);var Wa=Object.defineProperty,Kr=(r,t,e,a)=>{for(var n=void 0,s=r.length-1,i;s>=0;s--)(i=r[s])&&(n=i(t,e,n)||n);return n&&Wa(t,e,n),n};class Ye extends bt{static{this.styles=[X.hostStyle,X.designTokens,X.themeTokens,X.accentTokens,X.headerStyle,X.cardStyle,X.buttonStyle,ut`
      .book-card {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
      }

      .book-info {
        min-width: 0;
      }

      .book-info h2 {
        margin-bottom: 0.25rem;
      }

      .format {
        margin: 0;
        font-size: var(--hzt-size-stamp);
        color: var(--hzt-muted);
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
      }

      .progress {
        margin: 0.25rem 0 0;
        font-size: var(--hzt-size-body);
        color: var(--hzt-accent);
      }

      .actions {
        display: flex;
        gap: 0.5rem;
        flex-shrink: 0;
      }
    `]}render(){const t=this.book?.chapterIds.length??0,e=this.progress?`Capítulo ${this.progress.chapterIndex+1} / ${t}`:"";return V`
      <article class="book-card hzt-card">
        <div class="book-info">
          <h2>${this.book?.title??""}</h2>
          <p class="format">${this.book?.format??""}</p>
          ${e?V`<p class="progress">${e}</p>`:""}
        </div>
        <div class="actions">
          <button class="hzt-button hzt-button--primary" @click=${this.emitRead}>Leer</button>
          <button class="hzt-button hzt-button--destructive" @click=${this.emitDelete}>Eliminar</button>
        </div>
      </article>
    `}emitRead(){this.book&&this.dispatchEvent(new CustomEvent("read-book",{detail:{id:this.book.id},bubbles:!0,composed:!0}))}emitDelete(){this.book&&this.dispatchEvent(new CustomEvent("delete-book",{detail:{id:this.book.id},bubbles:!0,composed:!0}))}}Kr([ot({type:Object})],Ye.prototype,"book");Kr([ot({type:Object})],Ye.prototype,"progress");yt("component-library-book-card",Ye);var Ha=Object.defineProperty,Za=Object.getOwnPropertyDescriptor,te=(r,t,e,a)=>{for(var n=a>1?void 0:a?Za(t,e):t,s=r.length-1,i;s>=0;s--)(i=r[s])&&(n=(a?i(t,e,n):i(n))||n);return a&&n&&Ha(t,e,n),n};let Tt=class extends Ct{constructor(){super(...arguments),this.books=[],this.progressByBook={},this.importing=!1,this.importSummary=null}async onPageInit(){await this.loadBooks()}async loadBooks(){const r=await this.api.getBooks(),t=await Promise.all(r.map(async e=>[e.id,await this.api.getProgress(e.id)]));this.books=r,this.progressByBook=Object.fromEntries(t)}async onFilesSelected(r){const{files:t}=r.detail;this.importing=!0,this.importSummary=null;try{const{candidates:e,skipped:a,errors:n}=await this.api.expandImportFiles(t);let s=0;for(const i of e)try{const l=await this.api.parseBook(i.file,i.siblings);await this.api.importBook(l,i.format),s+=1}catch(l){n.push(`${i.source}: ${l instanceof Error?l.message:String(l)}`)}this.importSummary={imported:s,skipped:a.length,errors:n},await this.loadBooks()}finally{this.importing=!1}}async onDeleteBook(r){const{id:t}=r.detail;window.confirm("¿Seguro que quieres eliminar el libro?")&&(await this.api.deleteBook(t),await this.loadBooks())}onReadBook(r){const{id:t}=r.detail;this.triggerPageNavigation({page:"reading",bookId:t})}render(){const r=this.importSummary,t=r?.errors.length??0;return V`
      <div aria-busy=${this.importing?"true":"false"}>
        <h1>Biblioteca</h1>
        <component-import-file @files-selected=${this.onFilesSelected}></component-import-file>
        ${this.importing?V`<p class="empty" aria-live="polite">Importando...</p>`:""}
        ${r?V`
              <p class="empty" aria-live="polite">
                ${r.imported===1?"Importado":"Importados"} ${r.imported} ${r.imported===1?"libro":"libros"};
                ${r.skipped===1?"omitido":"omitidos"} ${r.skipped} ${r.skipped===1?"archivo":"archivos"}${t>0?`; ${t} ${t===1?"error":"errores"}`:""}.
              </p>
              ${t>0?V`
                    <details class="errors">
                      <summary>Ver errores</summary>
                      <ul>
                        ${r.errors.map(e=>V`<li>${e}</li>`)}
                      </ul>
                    </details>
                  `:""}
            `:""}
        <div class="books">
          ${this.books.length===0?V`<p class="empty">Aún no hay ningún libro.</p>`:this.books.map(e=>V`
                  <component-library-book-card
                    .book=${e}
                    .progress=${this.progressByBook[e.id]}
                    @read-book=${this.onReadBook}
                    @delete-book=${this.onDeleteBook}
                  ></component-library-book-card>
                `)}
        </div>
      </div>
    `}};Tt.styles=[...Ct.styles,X.headerStyle,ut`
      :host {
        padding: 1rem;
      }

      h1 {
        margin-bottom: 0.75rem;
      }

      .books {
        display: grid;
        gap: 0.75rem;
        margin-top: 1rem;
      }

      .empty {
        color: var(--hzt-muted);
      }

      .errors {
        margin-top: 0.5rem;
        color: var(--hzt-muted);
      }

      .errors ul {
        padding-left: 1.25rem;
      }
    `];te([nt()],Tt.prototype,"books",2);te([nt()],Tt.prototype,"progressByBook",2);te([nt()],Tt.prototype,"importing",2);te([nt()],Tt.prototype,"importSummary",2);Tt=te([ye({getBooks:na,importBook:ra,deleteBook:sa,getProgress:jr,parseBook:Ua,expandImportFiles:Fa})],Tt);yt("page-library",Tt);const Je=r=>r.trim().toLocaleLowerCase(),qr=async()=>Ge("dictionary"),Ga=async r=>Ve("dictionary",Je(r)),Xr=async r=>{const t={...r,word:Je(r.word)};return await Fr("dictionary",t),t},Va=async r=>{await ea("dictionary",Je(r))},Ka=async r=>Ga(r),Yr="opendata/eu-esp",qa=`${Yr}/index.json`,_e=r=>r.trim().normalize("NFC").toLocaleLowerCase(),Jr=r=>new URL(r,typeof document>"u"?"http://localhost/":document.baseURI).href,Xa=r=>{const t=_e(r).normalize("NFD").charAt(0);return/^[a-z]$/.test(t)?t:"otros"},Ya=r=>{const t=(r??"").trim();return t?t.replace(/^\[|\]$/g,"").split(/[;,]\s*/).map(e=>e.trim()).filter(Boolean):[]},Ja=r=>{const t=r.split(" :_: ");if(t.length<2)return;const e=_e(t[0]),a=t[1]?.trim();if(!e||!a)return;const n=t[2]?.trim()||void 0;return{word:e,translations:[a],...n?{partOfSpeech:n}:{},domains:Ya(t[3])}},Qa=(r,t)=>{const e=r.get(t.word);if(!e){r.set(t.word,t);return}e.translations.includes(t.translations[0])||e.translations.push(t.translations[0]),!e.partOfSpeech&&t.partOfSpeech&&(e.partOfSpeech=t.partOfSpeech);for(const a of t.domains)e.domains.includes(a)||e.domains.push(a)};let he,ce;const Ie=new Map,ts=r=>{const t=Ie.get(r);if(t)return t;const e=fetch(Jr(`${Yr}/${r}.json`)).then(async a=>{if(!a.ok)throw new Error(`Open Data letter ${r} returned ${a.status}`);const n=await a.json();if(!Array.isArray(n))throw new Error(`Open Data letter ${r} is not an array`);const s=new Map;for(const i of n){const l=Ja(String(i));l&&Qa(s,l)}return s}).catch(a=>(Ie.delete(r),console.warn(`[opendata] could not load ${r}.json`,a),new Map));return Ie.set(r,e),e},es=async()=>ce||(he||(he=fetch(Jr(qa)).then(async r=>{if(!r.ok)throw new Error(`Open Data index returned ${r.status}`);const t=await r.json();if(!Array.isArray(t))throw new Error("Open Data index is not an array");return new Set(t.map(e=>_e(String(e))).filter(Boolean))}).catch(r=>(he=void 0,console.warn("[opendata] could not load index.json",r),new Set))),ce=await he,ce),rs=async r=>{const t=_e(r);return t?(await ts(Xa(t))).get(t):void 0},ke="opendata/verbs",Qr=`${ke}/derived`,ns=`${ke}/index.json`,as=`${Qr}/index.json`,ss=new Set(["root","future","habitual","completive-en","completive-enik","completive-la"]),Ft=r=>r.trim().normalize("NFC").toLocaleLowerCase(),tn=r=>new URL(r,typeof document>"u"?"http://localhost/":document.baseURI).href,en=r=>{const t=Ft(r).normalize("NFD").charAt(0);return/^[a-z]$/.test(t)?t:"otros"},is=r=>{if(!r||typeof r!="object")return{};const t=r;return{...typeof t.nor=="string"?{nor:t.nor}:{},...typeof t.nori=="string"?{nori:t.nori}:{},...typeof t.nork=="string"?{nork:t.nork}:{}}},rn=r=>{if(!r||typeof r!="object")return;const t=r;if(typeof t.lemma!="string"||typeof t.paradigm!="string"||typeof t.tense!="string"||typeof t.mode!="string")return;const e=t.source;if(!e||typeof e!="object")return;const a=e,n=typeof a.page=="number"?a.page:void 0,s=typeof a.table=="string"?a.table:void 0,i=typeof a.name=="string"?a.name:void 0,l=typeof a.url=="string"?a.url:void 0,c=typeof a.note=="string"?a.note:void 0,m=n!==void 0&&s!==void 0;if(!(!m&&!i&&!l))return{lemma:t.lemma,kind:t.kind==="synthetic"?"synthetic":"auxiliary",paradigm:t.paradigm,tense:t.tense,mode:t.mode,...typeof t.subtype=="string"?{subtype:t.subtype}:{},persons:is(t.persons),...t.allocutive==="m"||t.allocutive==="f"?{allocutive:t.allocutive}:{},...typeof t.meaning=="string"?{meaning:t.meaning}:{},source:{...m?{page:n,table:s}:{},...i?{name:i}:{},...l?{url:l}:{},...c?{note:c}:{}}}},os=r=>{if(!r||typeof r!="object")return;const t=r;if(typeof t.type!="string"||!ss.has(t.type)||typeof t.from!="string"||typeof t.lemma!="string")return;const e=Ft(t.from),a=Ft(t.lemma);if(!e||!a)return;const n=rn(t.baseAnalysis);return{type:t.type,from:e,lemma:a,...typeof t.meaning=="string"?{meaning:t.meaning}:{},...n?{baseAnalysis:n}:{}}},Er=r=>JSON.stringify([r.lemma,r.paradigm,r.tense,r.mode,r.subtype??"",r.persons.nor??"",r.persons.nori??"",r.persons.nork??"",r.allocutive??""]),$r=r=>JSON.stringify([r.type,r.from,r.lemma]),Be=(r,t)=>{const e=r.get(t.word);if(!e){r.set(t.word,{word:t.word,analyses:[...t.analyses],...t.derivations?.length?{derivations:t.derivations.map(a=>({...a}))}:{}});return}for(const a of t.analyses)e.analyses.some(n=>Er(n)===Er(a))||e.analyses.push(a);for(const a of t.derivations??[]){const n=e.derivations??[];n.some(s=>$r(s)===$r(a))||n.push({...a}),n.length>0&&(e.derivations=n)}},Sr=r=>r.tense!=="agintera"&&r.tense!=="alegiazko"&&r.subtype!=="conditional-ba"&&r.subtype!=="subjunctive-la"&&r.subtype!=="agintera";let Pe,de;const Oe=new Map,Re=(r,t,e,a=!1)=>{const n=`${r}/${t}`,s=Oe.get(n);if(s)return s;const i=fetch(tn(`${r}/${t}.json`)).then(async l=>{if(!l.ok)throw new Error(`${e} ${t} returned ${l.status}`);const c=await l.json();if(!Array.isArray(c))throw new Error(`${e} ${t} is not an array`);const m=new Map;for(const y of c){if(!y||typeof y!="object")continue;const v=y,k=Ft(String(v.word??""));if(!k)continue;const p=Array.isArray(v.analyses)?v.analyses.map(rn).filter(d=>!!d):[],b=Array.isArray(v.derivations)?v.derivations.map(os).filter(d=>!!d):[];(p.length>0||b.length>0)&&Be(m,{word:k,analyses:p,...b.length>0?{derivations:b}:{}})}return m}).catch(l=>(a||Oe.delete(n),console.warn(`[verbs] could not load ${e} ${t}.json`,l),new Map));return Oe.set(n,i),i},Cr=async(r,t)=>{try{const e=await fetch(tn(r));if(!e.ok)throw new Error(`${t} returned ${e.status}`);const a=await e.json();if(!Array.isArray(a))throw new Error(`${t} is not an array`);return new Set(a.map(n=>Ft(String(n))).filter(Boolean))}catch(e){return console.warn(`[verbs] could not load ${t}`,e),new Set}},ls=async()=>de||(Pe||(Pe=Promise.all([Cr(ns,"index.json"),Cr(as,"derived/index.json")]).then(([r,t])=>new Set([...r,...t]))),de=await Pe,de),hs=async r=>(await Re(ke,en(r),"verb letter")).get(Ft(r))?.analyses[0],cs=async r=>{const t=[...r.analyses],e=(r.derivations??[]).map(a=>({...a}));if(r.word.endsWith("n"))for(const a of t){if(!Sr(a))continue;e.some(s=>s.type==="completive-en"&&s.from===r.word&&s.lemma===a.lemma)||e.push({type:"completive-en",from:r.word,lemma:a.lemma,...a.meaning?{meaning:a.meaning}:{},baseAnalysis:a})}for(const a of e)!a.baseAnalysis&&a.type==="completive-en"&&a.from===r.word&&(a.baseAnalysis=t.find(n=>n.lemma===a.lemma&&Sr(n))??t.find(n=>n.lemma===a.lemma)),!a.baseAnalysis&&a.type.startsWith("completive-")&&(a.baseAnalysis=await hs(a.from)),!a.meaning&&a.baseAnalysis?.meaning&&(a.meaning=a.baseAnalysis.meaning);return{word:r.word,analyses:t,...e.length>0?{derivations:e}:{}}},ds=async r=>{const t=Ft(r);if(!t)return;const e=en(t),[a,n]=await Promise.all([Re(ke,e,"verb letter"),Re(Qr,e,"derived verb letter",!0)]),s=new Map,i=a.get(t);i&&Be(s,i);const l=n.get(t);l&&Be(s,l);const c=s.get(t);return c?cs(c):void 0},Te=r=>/^\p{L}$/u.test(r),Ne=r=>/\s/.test(r),nn=r=>{const t=[];let e=0;for(;e<r.length;){const a=e;if(Ne(r[e])){for(;e<r.length&&Ne(r[e]);)e+=1;t.push({type:"space",text:r.slice(a,e)})}else if(Te(r[e])){for(;e<r.length&&Te(r[e]);)e+=1;t.push({type:"word",text:r.slice(a,e)})}else{for(;e<r.length&&!Ne(r[e])&&!Te(r[e]);)e+=1;t.push({type:"punct",text:r.slice(a,e)})}}return t},an=(r,t="")=>{if(!r||r.length===0)return t===""?[]:[{kind:"text",text:t}];const e=[];for(const a of r)a.type==="text"?a.text!==""&&e.push({kind:"text",text:a.text}):e.push({kind:"image",block:a});return e},sn=(r,t=100)=>{const e=Math.max(1,Math.floor(t)),a=[];let n=[],s=0;for(const i of r){if(i.kind==="image"){s>=e&&n.length>0&&(a.push(n),n=[],s=0),n.push(i);continue}const l=nn(i.text);let c=0;for(let m=0;m<l.length;m+=1)if(l[m].type==="word"&&(s+=1,s>=e)){const y=l.slice(c,m+1).map(v=>v.text).join("");y!==""&&n.push({kind:"text",text:y}),a.push(n),n=[],s=0,c=m+1}c<l.length&&n.push({kind:"text",text:l.slice(c).map(m=>m.text).join("")})}return n.length>0&&a.push(n),a.length>0?a:[[]]},ps=(r,t,e=100)=>sn(an(r,t),e).length,us=[{suffix:"-enganaino",cases:[{caseId:"adl_terminal",caseName:"Adlativo Terminal",meaning:"hasta donde (los/las)"}]},{suffix:"-anganaino",cases:[{caseId:"adl_terminal",caseName:"Adlativo Terminal",meaning:"hasta donde (el/la)"}]},{suffix:"-rengandik",cases:[{caseId:"ablativo",caseName:"Ablativo",meaning:"de/desde (los/las)"}]},{suffix:"-rangandik",cases:[{caseId:"ablativo",caseName:"Ablativo",meaning:"de/desde (el/la)"}]},{suffix:"-eganaino",cases:[{caseId:"adl_terminal",caseName:"Adlativo Terminal",meaning:"hasta donde (hombre)"}]},{suffix:"-regandik",cases:[{caseId:"ablativo",caseName:"Ablativo",meaning:"de/desde (hijo/hombre)"}]},{suffix:"-engandik",cases:[{caseId:"ablativo",caseName:"Ablativo",meaning:"de/desde (los/las)"}]},{suffix:"-arentzat",cases:[{caseId:"destinativo",caseName:"Destinativo",meaning:"para el/la"}]},{suffix:"-etaraino",cases:[{caseId:"adl_terminal",caseName:"Adlativo Terminal",meaning:"hasta (los/las / valle)"}]},{suffix:"-angandik",cases:[{caseId:"ablativo",caseName:"Ablativo",meaning:"de/desde (el/la)"}]},{suffix:"-rentzat",cases:[{caseId:"destinativo",caseName:"Destinativo",meaning:"para (alguien)"}]},{suffix:"-ganaino",cases:[{caseId:"adl_terminal",caseName:"Adlativo Terminal",meaning:"hasta donde (hijo)"}]},{suffix:"-rekin",cases:[{caseId:"asociativo",caseName:"Asociativo",meaning:"con (alguien)"}]},{suffix:"-arekin",cases:[{caseId:"asociativo",caseName:"Asociativo",meaning:"con el/la"}]},{suffix:"-angana",cases:[{caseId:"adlativo",caseName:"Adlativo",meaning:"a donde (el/la)"}]},{suffix:"-taraino",cases:[{caseId:"adl_terminal",caseName:"Adlativo Terminal",meaning:"hasta (monte)"}]},{suffix:"-engana",cases:[{caseId:"adlativo",caseName:"Adlativo",meaning:"a donde (los/las)"}]},{suffix:"-entzat",cases:[{caseId:"destinativo",caseName:"Destinativo",meaning:"para (los/las / valle / hombre)"}]},{suffix:"-gandik",cases:[{caseId:"ablativo",caseName:"Ablativo",meaning:"de/desde (hijo/hombre)"}]},{suffix:"-eraino",cases:[{caseId:"adl_terminal",caseName:"Adlativo Terminal",meaning:"hasta (el/la / Gasteiz)"}]},{suffix:"-retatik",cases:[{caseId:"ablativo",caseName:"Ablativo",meaning:"de/desde (palabra en -r)"}]},{suffix:"-etatik",cases:[{caseId:"ablativo",caseName:"Ablativo",meaning:"de/desde (los/las / valle)"}]},{suffix:"-egana",cases:[{caseId:"adlativo",caseName:"Adlativo",meaning:"a donde (hombre)"}]},{suffix:"-etara",cases:[{caseId:"adlativo",caseName:"Adlativo",meaning:"a (los/las / valle)"}]},{suffix:"-era",cases:[{caseId:"adlativo",caseName:"Adlativo",meaning:"al/la / a (Gasteiz)"}]},{suffix:"-ekin",cases:[{caseId:"asociativo",caseName:"Asociativo",meaning:"con (los/las / valle / hombre)"}]},{suffix:"-etako",cases:[{caseId:"gen_locativo",caseName:"Genitivo Locativo",meaning:"de (los/las / valle)"}]},{suffix:"-tako",cases:[{caseId:"gen_locativo",caseName:"Genitivo Locativo",meaning:"de (monte)"}]},{suffix:"-tatik",cases:[{caseId:"ablativo",caseName:"Ablativo",meaning:"de/desde (monte)"}]},{suffix:"-etan",cases:[{caseId:"inesivo",caseName:"Inesivo",meaning:"en (los/las / valle / hombre)"}]},{suffix:"-tara",cases:[{caseId:"adlativo",caseName:"Adlativo",meaning:"a (monte)"}]},{suffix:"-raino",cases:[{caseId:"adl_terminal",caseName:"Adlativo Terminal",meaning:"hasta (el/la / Donostia)"}]},{suffix:"-egan",cases:[{caseId:"inesivo",caseName:"Inesivo",meaning:"en (hombre)"}]},{suffix:"-gana",cases:[{caseId:"adlativo",caseName:"Adlativo",meaning:"a donde (hijo)"}]},{suffix:"-ean",cases:[{caseId:"inesivo",caseName:"Inesivo",meaning:"en (el/la / Gasteiz)"}]},{suffix:"-aren",cases:[{caseId:"genitivo",caseName:"Genitivo Posesivo",meaning:"del/la"}]},{suffix:"-gan",cases:[{caseId:"inesivo",caseName:"Inesivo",meaning:"en (hijo)"}]},{suffix:"-retik",cases:[{caseId:"ablativo",caseName:"Ablativo",meaning:"de/desde (el/la / palabra en -r)"}]},{suffix:"-etik",cases:[{caseId:"ablativo",caseName:"Ablativo",meaning:"de/desde (el/la)"}]},{suffix:"-tzat",cases:[{caseId:"prolativo",caseName:"Prolativo",meaning:"por (considerar)"}]},{suffix:"-ari",cases:[{caseId:"dativo",caseName:"Dativo",meaning:"al/la"}]},{suffix:"-ak",cases:[{caseId:"nominativo",caseName:"Nominativo",meaning:"el/la/las/los"},{caseId:"ergativo",caseName:"Ergativo",meaning:"el/la (agente)"}]},{suffix:"-ek",cases:[{caseId:"ergativo",caseName:"Ergativo",meaning:"los/las (agente)"}]},{suffix:"-ei",cases:[{caseId:"dativo",caseName:"Dativo",meaning:"a los/las"}]},{suffix:"-ri",cases:[{caseId:"dativo",caseName:"Dativo",meaning:"a (alguien)"}]},{suffix:"-ko",cases:[{caseId:"gen_locativo",caseName:"Genitivo Locativo",meaning:"del/la / de (lugar)"}]},{suffix:"-ra",cases:[{caseId:"adlativo",caseName:"Adlativo",meaning:"al/la / a (Donostia)"}]},{suffix:"-rik",cases:[{caseId:"partitivo",caseName:"Partitivo",meaning:"algún"}]},{suffix:"-ik",cases:[{caseId:"partitivo",caseName:"Partitivo",meaning:"algún"}]},{suffix:"-az",cases:[{caseId:"instrumental",caseName:"Instrumental",meaning:"con el/la"}]},{suffix:"-en",cases:[{caseId:"genitivo",caseName:"Genitivo Posesivo",meaning:"de (los/las / valle / hombre)"},{caseId:"inesivo",caseName:"Inesivo",meaning:"en (Gasteiz)"}]},{suffix:"-an",cases:[{caseId:"inesivo",caseName:"Inesivo",meaning:"en el/la"}]},{suffix:"-tan",cases:[{caseId:"inesivo",caseName:"Inesivo",meaning:"en (monte)"}]},{suffix:"-tik",cases:[{caseId:"ablativo",caseName:"Ablativo",meaning:"de/desde (el/la / Donostia / Gasteiz)"}]},{suffix:"-ren",cases:[{caseId:"genitivo",caseName:"Genitivo Posesivo",meaning:"de (alguien)"}]},{suffix:"-eko",cases:[{caseId:"gen_locativo",caseName:"Genitivo Locativo",meaning:"del/la"}]},{suffix:"-aino",cases:[{caseId:"adl_terminal",caseName:"Adlativo Terminal",meaning:"hasta (Gasteiz)"}]},{suffix:"-ez",cases:[{caseId:"instrumental",caseName:"Instrumental",meaning:"con (los/las / valle / hombre)"}]},{suffix:"-k",cases:[{caseId:"ergativo",caseName:"Ergativo",meaning:"monte/hijo/Donostia (agente)"}]},{suffix:"-i",cases:[{caseId:"dativo",caseName:"Dativo",meaning:"a (valle/hombre/Gasteiz)"}]},{suffix:"-a",cases:[{caseId:"nominativo",caseName:"Nominativo",meaning:"el/la"},{caseId:"adlativo",caseName:"Adlativo",meaning:"a (Gasteiz)"}]},{suffix:"-z",cases:[{caseId:"instrumental",caseName:"Instrumental",meaning:"con (monte/hijo/Donostia)"}]},{suffix:"-n",cases:[{caseId:"inesivo",caseName:"Inesivo",meaning:"en (Donostia)"}]}],fs=[...us].sort((r,t)=>t.suffix.length-r.suffix.length),ms=2;function gs(r){const t=r.trim().toLocaleLowerCase(),e=[];for(const a of fs){const n=a.suffix.slice(1);if(!t.endsWith(n))continue;const s=t.slice(0,t.length-n.length);if(s.length<ms)continue;const i=`${s}|${a.suffix}`,l=e.find(c=>`${c.baseForm}|${c.suffix}`===i);if(l){for(const c of a.cases)l.cases.some(m=>m.caseId===c.caseId)||l.cases.push(c);continue}e.push({baseForm:s,suffix:a.suffix,cases:a.cases})}return e}var vs=Object.defineProperty,At=(r,t,e,a)=>{for(var n=void 0,s=r.length-1,i;s>=0;s--)(i=r[s])&&(n=i(t,e,n)||n);return n&&vs(t,e,n),n};class xt extends bt{constructor(){super(...arguments),this.text="",this.assets={},this.dictionary=[],this.opendataIndex=new Set,this.verbIndex=new Set,this.pageSize=100,this.pageIndex=0,this.hasPreviousChapter=!1,this.hasNextChapter=!1}static{this.styles=[X.hostStyle,X.designTokens,X.themeTokens,X.accentTokens,X.buttonStyle,ut`
      .reader-text {
        margin: 0 0 1rem;
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-title);
        line-height: 1.8;
        white-space: pre-wrap;
        overflow-wrap: break-word;
      }

      .reader-figure {
        margin: 1rem 0;
        text-align: center;
      }

      .reader-image {
        display: block;
        max-width: 100%;
        max-height: 70vh;
        margin: 0 auto;
        border: 2px solid var(--hzt-ink);
        box-shadow: var(--hzt-shadow-button);
        object-fit: contain;
      }

      .word {
        cursor: pointer;
      }

      .word--known {
        background: var(--hzt-mark-known);
        color: var(--hzt-on-mark-known);
        box-shadow: var(--hzt-mark-known-shadow);
        font-weight: var(--hzt-known-weight);
        font-style: var(--hzt-known-style);
        text-decoration: var(--hzt-known-decoration);
      }

      .word--unknown {
        background: var(--hzt-mark);
        color: var(--hzt-on-mark);
        box-shadow: var(--hzt-mark-shadow);
        font-weight: var(--hzt-unknown-weight);
        font-style: var(--hzt-unknown-style);
        text-decoration: var(--hzt-unknown-decoration);
      }

      .word--opendata {
        background: var(--hzt-opendata);
        color: var(--hzt-on-opendata);
        box-shadow: var(--hzt-opendata-shadow);
        font-weight: var(--hzt-opendata-weight);
        font-style: var(--hzt-opendata-style);
        text-decoration: var(--hzt-opendata-decoration);
      }

      .word--verb {
        background: var(--hzt-verb);
        color: var(--hzt-on-verb);
        box-shadow: var(--hzt-verb-shadow);
        font-weight: var(--hzt-verb-weight);
        font-style: var(--hzt-verb-style);
        text-decoration: var(--hzt-verb-decoration);
      }

      .controls {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
      }

      .page-info {
        font-family: var(--hzt-font-display);
        font-size: var(--hzt-size-stamp);
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
        color: var(--hzt-muted);
      }
    `]}willUpdate(t){(t.has("text")||t.has("blocks"))&&!t.has("pageIndex")&&(this.pageIndex=0)}get pages(){return sn(an(this.blocks,this.text),this.pageSize)}renderTokens(t,e){return t.map(a=>{if(a.type!=="word")return a.text;const n=this.resolveWord(a.text,e).status,s=n==="none"?"word":`word word--${n}`;return V`<span class=${s} @click=${i=>this.onWordClick(a.text,i)}>${a.text}</span>`})}get directMap(){return new Map(this.dictionary.map(t=>[t.word.toLocaleLowerCase(),t.status]))}resolveWord(t,e=this.directMap){const a=t.toLocaleLowerCase(),n=e.get(a);if(n)return{status:n};if(this.verbIndex.has(a))return{status:"verb"};if(this.opendataIndex.has(a))return{status:"opendata"};const s=gs(a);for(const i of s){const l=e.get(i.baseForm);if(l)return{status:l,baseForm:i.baseForm,suffix:i.suffix,cases:i.cases.map(c=>c.caseName)}}for(const i of s)if(this.opendataIndex.has(i.baseForm))return{status:"opendata",baseForm:i.baseForm,suffix:i.suffix,cases:i.cases.map(l=>l.caseName)};return{status:"none"}}onPrevious(){if(this.pageIndex>0){this.pageIndex-=1,this.emitPageChange();return}this.hasPreviousChapter&&this.emitChapterNavigation("previous")}onNext(){if(this.pageIndex<this.pages.length-1){this.pageIndex+=1,this.emitPageChange();return}this.hasNextChapter&&this.emitChapterNavigation("next")}emitChapterNavigation(t){this.dispatchEvent(new CustomEvent("chapter-navigation",{detail:{direction:t},bubbles:!0,composed:!0}))}emitPageChange(){this.dispatchEvent(new CustomEvent("page-change",{detail:{pageIndex:this.pageIndex,pageCount:this.pages.length},bubbles:!0,composed:!0}))}onWordClick(t,e){const a=e.currentTarget.getBoundingClientRect(),{baseForm:n,suffix:s,cases:i}=this.resolveWord(t);this.dispatchEvent(new CustomEvent("word-click",{detail:{word:t,x:a.left+a.width/2,y:a.bottom,...n?{baseForm:n,suffix:s,cases:i}:{}},bubbles:!0,composed:!0}))}render(){const t=this.pages,e=t.length,a=Math.min(this.pageIndex,e-1),n=t[a]??[],s=this.directMap,i=a===0,l=a===e-1,c=i&&this.hasPreviousChapter,m=l&&this.hasNextChapter;return V`
      <div class="reader">
        <div class="reader-text">${n.map(y=>{if(y.kind==="text")return this.renderTokens(nn(y.text),s);const v=y.block.assetId?this.assets[y.block.assetId]:y.block.src;return v?V`
            <figure class="reader-figure">
              <img class="reader-image" src=${v} alt=${y.block.alt} loading="lazy" />
            </figure>
          `:""})}</div>
        <div class="controls">
          ${c?V`<button class="hzt-button" @click=${this.onPrevious}>Capítulo anterior</button>`:V`<button class="hzt-button" ?disabled=${i} @click=${this.onPrevious}>Anterior</button>`}
          <span class="page-info">Página ${a+1} de ${e}</span>
          ${m?V`<button class="hzt-button hzt-button--primary" @click=${this.onNext}>Capítulo siguiente</button>`:V`<button class="hzt-button hzt-button--primary" ?disabled=${l} @click=${this.onNext}>Siguiente</button>`}
        </div>
      </div>
    `}}At([ot({type:String})],xt.prototype,"text");At([ot({type:Array})],xt.prototype,"blocks");At([ot({type:Object})],xt.prototype,"assets");At([ot({type:Array})],xt.prototype,"dictionary");At([ot({type:Object})],xt.prototype,"opendataIndex");At([ot({type:Object})],xt.prototype,"verbIndex");At([ot({type:Number})],xt.prototype,"pageSize");At([ot({type:Number})],xt.prototype,"pageIndex");At([ot({type:Boolean})],xt.prototype,"hasPreviousChapter");At([ot({type:Boolean})],xt.prototype,"hasNextChapter");yt("component-text-reader",xt);var bs=Object.defineProperty,It=(r,t,e,a)=>{for(var n=void 0,s=r.length-1,i;s>=0;s--)(i=r[s])&&(n=i(t,e,n)||n);return n&&bs(t,e,n),n};const pe=8,ys=8;class Et extends bt{constructor(){super(...arguments),this.position={left:0,top:0},this.onDocumentClick=t=>{t.composedPath().includes(this)||this.emitClose()},this.onKeyDown=t=>{t.key==="Escape"&&this.emitClose()}}static{this.styles=[X.hostStyle,X.designTokens,X.themeTokens,X.accentTokens,X.headerStyle,X.buttonStyle,ut`
      .tooltip {
        position: fixed;
        z-index: 1000;
        min-width: 220px;
        max-width: 320px;
        padding: 1rem 1.25rem;
        background: var(--hzt-panel);
        border: var(--hzt-border-panel) solid var(--hzt-ink);
        border-radius: var(--hzt-corner);
        box-shadow: var(--hzt-shadow-modal);
      }

      .tooltip:focus-visible {
        outline: var(--hzt-border-chip) solid var(--hzt-accent);
        outline-offset: 3px;
      }

      .tooltip-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        margin-bottom: 0.5rem;
      }

      .tooltip-header h3 {
        margin: 0;
      }

      .close-button {
        padding: 0.15rem 0.5rem;
      }

      .badge {
        display: inline-block;
        padding: 0.1rem 0.5rem;
        border: var(--hzt-border-chip) solid var(--hzt-ink);
        font-size: var(--hzt-size-label);
        font-weight: 900;
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
      }

      .badge--known {
        background: var(--hzt-ink);
        color: var(--hzt-panel);
      }

      .badge--unknown {
        background: var(--hzt-well);
        color: var(--hzt-ink);
      }

      .badge--opendata {
        background: var(--hzt-opendata);
        color: var(--hzt-on-opendata);
      }

      .badge--verb {
        background: var(--hzt-verb);
        color: var(--hzt-on-verb);
      }

      .no-entry,
      .translation,
      .note,
      .translations,
      .opendata-source {
        margin: 0.5rem 0 0;
      }

      .translation {
        font-weight: 700;
      }

      .translations {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        padding-left: 1.1rem;
      }

      .translations li {
        font-weight: 700;
      }

      .opendata-source {
        font-size: var(--hzt-size-label);
        color: var(--hzt-muted);
      }

      .note {
        color: var(--hzt-muted);
      }

      .verb-analyses {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        margin: 0.75rem 0 0;
        padding: 0;
        list-style: none;
      }

      .verb-analysis {
        padding-top: 0.6rem;
        border-top: var(--hzt-border-chip) solid var(--hzt-well);
      }

      .verb-analysis:first-child {
        padding-top: 0;
        border-top: 0;
      }

      .verb-lemma {
        font-weight: 900;
      }

      .verb-lemma span {
        font-weight: 400;
        color: var(--hzt-muted);
      }

      .verb-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.25rem;
        margin-top: 0.3rem;
      }

      .verb-tag {
        padding: 0.05rem 0.35rem;
        border: var(--hzt-border-chip) solid var(--hzt-ink);
        font-size: var(--hzt-size-label);
        background: var(--hzt-well);
      }

      .verb-source {
        margin: 0.35rem 0 0;
        font-size: var(--hzt-size-label);
        color: var(--hzt-muted);
      }

      .verb-source a {
        color: inherit;
      }

      .base-form {
        margin: 0.5rem 0 0;
        font-size: var(--hzt-size-label);
        color: var(--hzt-muted);
      }

      .base-form strong {
        color: var(--hzt-ink);
      }

      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-top: 0.75rem;
      }

      .actions .hzt-button {
        padding: 0.4rem 0.85rem;
      }
    `]}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.onDocumentClick,!0),document.addEventListener("keydown",this.onKeyDown,!0)}disconnectedCallback(){document.removeEventListener("click",this.onDocumentClick,!0),document.removeEventListener("keydown",this.onKeyDown,!0),super.disconnectedCallback()}firstUpdated(){this.renderRoot.querySelector(".tooltip")?.focus({preventScroll:!0}),this.clampPosition()}updated(t){(t.has("x")||t.has("y")||t.has("word")||t.has("entry")||t.has("openDataEntry")||t.has("verbEntry"))&&this.clampPosition()}clampPosition(){const t=this.renderRoot.querySelector(".tooltip");if(!t)return;const e=t.offsetWidth,a=t.offsetHeight,n=Math.max(pe,Math.min(this.x??0,window.innerWidth-e-pe)),s=Math.max(pe,Math.min((this.y??0)+ys,window.innerHeight-a-pe));(n!==this.position.left||s!==this.position.top)&&(this.position={left:n,top:s})}tenseLabel(t){switch(t){case"orain":return"presente";case"iragan":return"pasado";case"alegiazko":return"condicional";case"agintera":return"imperativo"}}modeLabel(t){switch(t){case"ahala":return"-ahala";case"ke":return"+ke";case"agintera":return"agintera"}}subtypeLabel(t){switch(t){case"subjunctive":return"subjuntivo";case"subjunctive-la":return"subjuntivo -la";case"conditional-ba":return"condicional ba-";case"potential":return"potencial";case"agintera":return"imperativo"}}personTags(t){return[t.persons.nor?`nor: ${t.persons.nor}`:"",t.persons.nori?`nori: ${t.persons.nori}`:"",t.persons.nork?`nork: ${t.persons.nork}`:""].filter(Boolean)}renderVerbSource(t){const e=[];return t.page!==void 0&&t.table&&e.push(`p. ${t.page} · ${t.table}`),t.name?e.push(t.url?V`<a href=${t.url} target="_blank" rel="noopener noreferrer">${t.name}</a>`:t.name):t.url&&e.push(V`<a href=${t.url} target="_blank" rel="noopener noreferrer">${t.url}</a>`),t.note&&e.push(t.note),V`
      <p class="verb-source">
        ${e.map((a,n)=>V`${n>0?" · ":""}${a}`)}
      </p>
    `}derivationLabel(t){switch(t.type){case"root":return`Raíz de ${t.from}`;case"future":return`Futuro de ${t.from}`;case"habitual":return`Forma habitual de ${t.from} (-tzen/-ten)`;case"completive-en":return t.from===this.normalizeWord()?`Completivo -en (misma forma que ${t.from})`:`Completivo -en de ${t.from}`;case"completive-enik":return`Completivo -enik de ${t.from}`;case"completive-la":return`Completivo -la de ${t.from}`}}renderAnalysisTags(t){return V`
      <span class="verb-tag">${t.paradigm}</span>
      <span class="verb-tag">${this.tenseLabel(t.tense)}</span>
      <span class="verb-tag">${this.modeLabel(t.mode)}</span>
      ${t.subtype?V`<span class="verb-tag">${this.subtypeLabel(t.subtype)}</span>`:""}
      ${this.personTags(t).map(e=>V`<span class="verb-tag">${e}</span>`)}
      ${t.allocutive?V`<span class="verb-tag">alocutivo ${t.allocutive}</span>`:""}
    `}renderVerbDerivations(t){return t.derivations?.length?V`
      <ul class="verb-analyses">
        ${t.derivations.map(e=>V`
          <li class="verb-analysis">
            <div class="verb-lemma">
              ${this.derivationLabel(e)}${e.meaning?V` <span>· ${e.meaning}</span>`:""}
            </div>
            <div class="verb-tags">
              <span class="verb-tag">forma base: ${e.from}</span>
              <span class="verb-tag">lema: ${e.lemma}</span>
              ${e.baseAnalysis?this.renderAnalysisTags(e.baseAnalysis):""}
            </div>
            ${e.baseAnalysis?this.renderVerbSource(e.baseAnalysis.source):""}
          </li>
        `)}
      </ul>
    `:""}renderVerbAnalyses(t){return t.analyses.length?V`
      <ul class="verb-analyses">
        ${t.analyses.map(e=>V`
          <li class="verb-analysis">
            <div class="verb-lemma">
              ${e.lemma}${e.meaning?V` <span>· ${e.meaning}</span>`:""}
            </div>
            <div class="verb-tags">
              ${this.renderAnalysisTags(e)}
            </div>
            ${this.renderVerbSource(e.source)}
          </li>
        `)}
      </ul>
    `:""}emitSave(t){const e=this.normalizeWord();if(!e)return;const a={word:e,status:t==="known"?"known":"unknown",...this.entry?.translation?{translation:this.entry.translation}:{},...this.entry?.note?{note:this.entry.note}:{}};this.dispatchEvent(new CustomEvent("save-entry",{detail:{entry:a},bubbles:!0,composed:!0}))}emitAdd(){const t=this.verbEntry?.derivations?.[0],e=t?.lemma??this.baseForm??this.normalizeWord();if(!e)return;const a=t?.meaning??this.openDataEntry?.translations[0];this.dispatchEvent(new CustomEvent("open-add-modal",{detail:{word:e,...a?{translation:a}:{}},bubbles:!0,composed:!0}))}emitClose(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}normalizeWord(){return(this.word??"").trim().toLocaleLowerCase()}render(){const t=this.entry?.status??"unknown",e=t==="known"?"Conocida":"Nueva";return V`
      <div
        class="tooltip"
        role="dialog"
        aria-label="Detalle de la palabra ${this.baseForm??this.word??""}"
        tabindex="-1"
        style="left: ${this.position.left}px; top: ${this.position.top}px;"
      >
        <header class="tooltip-header">
          <h3>${this.baseForm?V`${this.word} → ${this.baseForm}`:this.word??""}</h3>
          <button
            class="hzt-button hzt-button--text close-button"
            aria-label="Cerrar"
            @click=${this.emitClose}
          >
            ×
          </button>
        </header>

        ${this.entry?V`<span class="badge badge--${t}">${e}</span>`:this.verbEntry?V`<span class="badge badge--verb">Verbo</span>`:this.openDataEntry?V`<span class="badge badge--opendata">Open Data</span>`:V`<p class="no-entry">Esta palabra no está en el diccionario.</p>`}
        ${this.entry?.translation?V`<p class="translation">${this.entry.translation}</p>`:""}
        ${this.entry?.note?V`<p class="note">${this.entry.note}</p>`:""}
        ${!this.entry&&this.verbEntry?V`
              ${this.renderVerbDerivations(this.verbEntry)}
              ${this.renderVerbAnalyses(this.verbEntry)}
            `:""}
        ${!this.entry&&!this.verbEntry&&this.openDataEntry?V`
              <ul class="translations">
                ${this.openDataEntry.translations.map(a=>V`<li>${a}</li>`)}
              </ul>
              ${this.openDataEntry.partOfSpeech||this.openDataEntry.domains.length?V`<p class="note">
                    ${[this.openDataEntry.partOfSpeech,this.openDataEntry.domains.join(", ")].filter(Boolean).join(" · ")}
                  </p>`:""}
              <p class="opendata-source">Fuente: Open Data Euskadi (CC BY 4.0)</p>
            `:""}
        ${this.baseForm&&this.word!==this.baseForm&&this.suffix&&this.cases?.length?V`
          <p class="base-form">
            ${this.suffix} (${this.cases[0]})
          </p>
        `:""}

        <div class="actions">
          ${this.entry?V`
                <button
                  class="hzt-button hzt-button--${t==="known"?"primary":"outline"}"
                  @click=${()=>this.emitSave("known")}
                >
                  Marcar conocida
                </button>
                <button
                  class="hzt-button hzt-button--${t==="unknown"?"primary":"outline"}"
                  @click=${()=>this.emitSave("unknown")}
                >
                  Marcar nueva
                </button>
              `:V`
                <button class="hzt-button hzt-button--primary" @click=${this.emitAdd}>
                  Añadir al diccionario
                </button>
              `}
        </div>
      </div>
    `}}It([ot({type:String})],Et.prototype,"word");It([ot({type:Object})],Et.prototype,"entry");It([ot({type:Object})],Et.prototype,"openDataEntry");It([ot({type:Object})],Et.prototype,"verbEntry");It([ot({type:Number})],Et.prototype,"x");It([ot({type:Number})],Et.prototype,"y");It([ot({type:String})],Et.prototype,"baseForm");It([ot({type:String})],Et.prototype,"suffix");It([ot({type:Array})],Et.prototype,"cases");It([nt()],Et.prototype,"position");yt("component-word-tooltip",Et);var ws=Object.defineProperty,ze=(r,t,e,a)=>{for(var n=void 0,s=r.length-1,i;s>=0;s--)(i=r[s])&&(n=i(t,e,n)||n);return n&&ws(t,e,n),n};class ee extends bt{constructor(){super(...arguments),this.open=!1,this.draft={word:"",status:"unknown",translation:"",note:""},this.showError=!1,this.onKeyDown=t=>{t.key==="Escape"&&this.open&&this.emitClose()}}static{this.styles=[X.hostStyle,X.designTokens,X.themeTokens,X.accentTokens,X.headerStyle,X.cardStyle,X.buttonStyle,ut`
      :host {
        display: none;
      }

      :host([open]) {
        display: block;
      }

      .backdrop {
        position: fixed;
        inset: 0;
        z-index: 999;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .modal {
        position: relative;
        max-width: 420px;
        width: calc(100% - 2rem);
        max-height: calc(100vh - 2rem);
        overflow-y: auto;
      }

      .entry-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding: 1.25rem;
      }

      .entry-form h2 {
        margin-bottom: 0.25rem;
      }

      .field {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        margin: 0;
        padding: 0;
        border: 0;
      }

      .field span,
      .field legend {
        font-size: var(--hzt-size-label);
        font-weight: 900;
        letter-spacing: var(--hzt-tracking-label);
        text-transform: uppercase;
        color: var(--hzt-muted);
      }

      input[type='text'],
      textarea {
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-body);
        line-height: var(--hzt-line-body);
        color: var(--hzt-ink);
        background: var(--hzt-panel);
        border: var(--hzt-border-button) solid var(--hzt-ink);
        border-radius: var(--hzt-corner);
        padding: 0.5rem 0.6rem;
      }

      textarea {
        resize: vertical;
        min-height: 4.5rem;
      }

      input[type='text']:focus-visible,
      textarea:focus-visible {
        outline: var(--hzt-border-chip) solid var(--hzt-accent);
        outline-offset: 3px;
      }

      input[type='text'][aria-invalid='true'] {
        border-color: var(--hzt-error);
      }

      .status-options {
        display: flex;
        gap: 1rem;
      }

      .status-options label {
        display: flex;
        align-items: center;
        gap: 0.35rem;
        font-size: var(--hzt-size-body);
      }

      input[type='radio'] {
        accent-color: var(--hzt-accent);
      }

      .error {
        margin: 0;
        font-size: var(--hzt-size-label);
        font-weight: 700;
        color: var(--hzt-error);
      }

      .actions {
        display: flex;
        gap: 0.5rem;
        justify-content: flex-end;
      }
    `]}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this.onKeyDown)}disconnectedCallback(){document.removeEventListener("keydown",this.onKeyDown),super.disconnectedCallback()}willUpdate(t){t.has("entry")&&(this.draft=this.entry?{word:this.entry.word,status:this.entry.status,translation:this.entry.translation??"",note:this.entry.note??""}:{word:"",status:"unknown",translation:"",note:""},this.showError=!1)}render(){return this.open?V`
      <div class="backdrop" @click=${this.onBackdropClick}>
        <div
          class="modal hzt-card"
          role="dialog"
          aria-label="${this.entry?"Editar entrada":"Nueva entrada"}"
          @click=${t=>t.stopPropagation()}
        >
          <form class="entry-form" @submit=${this.handleSubmit}>
            <h2>${this.entry?"Editar entrada":"Nueva entrada"}</h2>

            <label class="field">
              <span>Palabra</span>
              <input
                type="text"
                name="word"
                .value=${this.draft.word}
                aria-invalid=${this.showError}
                @input=${this.handleWordInput}
              />
            </label>

            <fieldset class="field">
              <legend>Estado</legend>
              <div class="status-options">
                <label>
                  <input
                    type="radio"
                    name="status"
                    value="known"
                    .checked=${this.draft.status==="known"}
                    @change=${this.selectKnown}
                  />
                  Conocida
                </label>
                <label>
                  <input
                    type="radio"
                    name="status"
                    value="unknown"
                    .checked=${this.draft.status==="unknown"}
                    @change=${this.selectUnknown}
                  />
                  Nueva
                </label>
              </div>
            </fieldset>

            <label class="field">
              <span>Traducción</span>
              <input
                type="text"
                name="translation"
                .value=${this.draft.translation}
                @input=${this.handleTranslationInput}
              />
            </label>

            <label class="field">
              <span>Nota</span>
              <textarea
                name="note"
                .value=${this.draft.note}
                @input=${this.handleNoteInput}
              ></textarea>
            </label>

            ${this.showError?V`<p class="error" role="alert">La palabra es obligatoria</p>`:""}

            <div class="actions">
              <button type="button" class="hzt-button hzt-button--outline" @click=${this.emitClose}>
                Cancelar
              </button>
              <button type="submit" class="hzt-button hzt-button--primary">Guardar</button>
            </div>
          </form>
        </div>
      </div>
    `:V``}onBackdropClick(){this.emitClose()}handleWordInput(t){const e=t.target.value;this.draft={...this.draft,word:e},this.showError&&(this.showError=!1)}handleTranslationInput(t){const e=t.target.value;this.draft={...this.draft,translation:e}}handleNoteInput(t){const e=t.target.value;this.draft={...this.draft,note:e}}selectKnown(){this.draft={...this.draft,status:"known"}}selectUnknown(){this.draft={...this.draft,status:"unknown"}}handleSubmit(t){t.preventDefault();const e=this.draft.word.trim();if(!e){this.showError=!0;return}const a=this.draft.translation.trim(),n=this.draft.note.trim(),s={word:e,status:this.draft.status,...a?{translation:a}:{},...n?{note:n}:{}};this.dispatchEvent(new CustomEvent("save-entry",{detail:{entry:s},bubbles:!0,composed:!0}))}emitClose(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}}ze([ot({type:Boolean,reflect:!0})],ee.prototype,"open");ze([ot({type:Object})],ee.prototype,"entry");ze([nt()],ee.prototype,"draft");ze([nt()],ee.prototype,"showError");yt("component-dictionary-form",ee);var _s=Object.defineProperty,xe=(r,t,e,a)=>{for(var n=void 0,s=r.length-1,i;s>=0;s--)(i=r[s])&&(n=i(t,e,n)||n);return n&&_s(t,e,n),n};const Ar="https://www.euskara.euskadi.eus/itzuli/",Ir="hiztegi-itzuli-panel-open";class re extends bt{constructor(){super(...arguments),this.open=!1,this.word="",this.searchWord="",this.iframeSrc=Ar}static{this.styles=[X.hostStyle,X.designTokens,X.themeTokens,X.accentTokens,X.buttonStyle,ut`
      :host {
        display: block;
        height: 100%;
      }

      .panel {
        display: flex;
        flex-direction: column;
        height: 100%;
        border-left: var(--hzt-border-panel) solid var(--hzt-ink);
        background: var(--hzt-panel);
      }

      .panel-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.5rem 0.75rem;
        border-bottom: var(--hzt-border-panel) solid var(--hzt-ink);
        background: var(--hzt-well);
      }

      .panel-header h3 {
        margin: 0;
        font-size: var(--hzt-size-stamp);
      }

      .search-container {
        display: flex;
        gap: 0.5rem;
        padding: 0.5rem 0.75rem;
        border-bottom: var(--hzt-border-panel) solid var(--hzt-ink);
      }

      .search-input {
        flex: 1;
        padding: 0.35rem 0.5rem;
        border: var(--hzt-border-chip) solid var(--hzt-ink);
        background: var(--hzt-panel);
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-body);
      }

      .search-input:focus {
        outline: var(--hzt-border-chip) solid var(--hzt-accent);
      }

      .iframe-container {
        flex: 1;
        overflow: hidden;
      }

      .iframe-container iframe {
        width: 100%;
        height: 100%;
        border: none;
      }
    `]}connectedCallback(){super.connectedCallback(),this.loadState()}updated(t){t.has("word")&&this.word&&(this.searchWord=this.word,this.updateIframeSrc())}loadState(){const t=localStorage.getItem(Ir);t!==null&&(this.open=t==="true")}saveState(){localStorage.setItem(Ir,String(this.open))}togglePanel(){this.open=!this.open,this.saveState(),this.dispatchEvent(new CustomEvent("toggle",{detail:{open:this.open},bubbles:!0,composed:!0}))}onSearchInput(t){this.searchWord=t.target.value}onSearchKeydown(t){t.key==="Enter"&&this.updateIframeSrc()}onSearchClick(){this.updateIframeSrc()}updateIframeSrc(){this.searchWord.trim()&&(this.iframeSrc=`${Ar}?q=${encodeURIComponent(this.searchWord.trim())}`)}render(){return this.open?V`
      <div class="panel">
        <header class="panel-header">
          <h3>Itzuli</h3>
          <button
            class="hzt-button hzt-button--text"
            aria-label="Cerrar panel"
            @click=${this.togglePanel}
          >
            ×
          </button>
        </header>
        <div class="search-container">
          <input
            class="search-input"
            type="text"
            placeholder="Bilatu hitza..."
            .value=${this.searchWord}
            @input=${this.onSearchInput}
            @keydown=${this.onSearchKeydown}
          />
          <button class="hzt-button hzt-button--primary" @click=${this.onSearchClick}>
            Bilatu
          </button>
        </div>
        <div class="iframe-container">
          <iframe
            src=${this.iframeSrc}
            title="Itzuli - Euskara hiztegia"
            sandbox="allow-same-origin allow-scripts allow-forms"
          ></iframe>
        </div>
      </div>
    `:V``}}xe([ot({type:Boolean})],re.prototype,"open");xe([ot({type:String})],re.prototype,"word");xe([nt()],re.prototype,"searchWord");xe([nt()],re.prototype,"iframeSrc");yt("component-iframe-panel",re);var ks=Object.defineProperty,zs=Object.getOwnPropertyDescriptor,ft=(r,t,e,a)=>{for(var n=a>1?void 0:a?zs(t,e):t,s=r.length-1,i;s>=0;s--)(i=r[s])&&(n=(a?i(t,e,n):i(n))||n);return a&&n&&ks(t,e,n),n};let ht=class extends Ct{constructor(){super(...arguments),this.bookId="",this.chapters=[],this.chapterIndex=0,this.pageIndex=0,this.pageCount=1,this.dictionary=[],this.opendataIndex=new Set,this.verbIndex=new Set,this.loading=!0,this.error="",this.showDictForm=!1,this.showItzuliPanel=!1,this.selectedWord="",this.assets={},this.assetUrls=[],this.loadStarted=!1}disconnectedCallback(){this.clearAssetUrls(),super.disconnectedCallback()}clearAssetUrls(){this.assetUrls.forEach(r=>URL.revokeObjectURL(r)),this.assetUrls=[],this.assets={}}setAssets(r){this.clearAssetUrls(),this.assets=Object.fromEntries(r.map(t=>{const e=URL.createObjectURL(t.blob);return this.assetUrls.push(e),[t.id,e]}))}willUpdate(r){r.has("bookId")&&this.bookId&&this.ensureLoaded()}async onPageInit(){await this.ensureLoaded()}async ensureLoaded(){if(!this.loadStarted){this.loadStarted=!0;try{const r=this.bookId||this.getBookIdFromQuery();await this.loadBook(r)}finally{this.loadStarted=!1}}}getBookIdFromQuery(){return this.getQueryParamsURL().get("bookId")??""}computePageCount(r,t,e=100){return ps(r,t,e)}async loadBook(r){if(!r){this.error="No se ha indicado ningún libro.",this.loading=!1;return}this.loading=!0,this.error="",this.tooltip=void 0,this.tooltipEntry=void 0,this.tooltipOpenDataEntry=void 0,this.tooltipVerbEntry=void 0,this.showDictForm=!1,this.dictFormEntry=void 0;const t=await this.api.getBook(r);if(!t){this.error="Libro no encontrado.",this.loading=!1;return}const[e,a,n,s,i,l]=await Promise.all([this.api.getChapters(r),this.api.getProgress(r),this.api.getAllEntries(),this.api.loadOpenDataIndex(),this.api.loadVerbIndex(),this.api.getAssets(r)]),c=Math.max(0,e.length-1);this.book=t,this.chapters=e,this.dictionary=n,this.opendataIndex=s,this.verbIndex=i,this.setAssets(l),this.chapterIndex=Math.min(a?.chapterIndex??0,c);const m=this.chapters[this.chapterIndex];this.pageCount=this.computePageCount(m?.blocks,m?.text??""),this.pageIndex=Math.min(a?.pageIndex??0,Math.max(0,this.pageCount-1)),this.loading=!1}async persistProgress(){await this.api.saveProgress({bookId:this.bookId,chapterIndex:this.chapterIndex,pageIndex:this.pageIndex})}async onPageChange(r){const{pageIndex:t,pageCount:e}=r.detail;this.pageIndex=t,e&&(this.pageCount=e),await this.persistProgress()}async onPreviousChapter(){this.chapterIndex>0&&await this.loadChapter(this.chapterIndex-1)}async onPreviousChapterEnd(){if(this.chapterIndex>0){const r=this.chapters[this.chapterIndex-1],t=Math.max(0,this.computePageCount(r?.blocks,r?.text??"")-1);await this.loadChapter(this.chapterIndex-1,t)}}async onNextChapter(){this.chapterIndex<this.chapters.length-1&&await this.loadChapter(this.chapterIndex+1)}async onChapterNavigation(r){const{direction:t}=r.detail;if(t==="previous"){await this.onPreviousChapterEnd();return}await this.onNextChapter()}async loadChapter(r,t=0){this.chapterIndex=r;const e=this.chapters[r];this.pageCount=this.computePageCount(e?.blocks,e?.text??"");const a=Math.max(0,this.pageCount-1);this.pageIndex=Math.min(Math.max(0,t),a),await this.persistProgress()}async onWordClick(r){const{word:t,x:e,y:a,baseForm:n,suffix:s,cases:i}=r.detail,l=n??t,c=await this.api.resolveWord(l),m=c?void 0:await this.api.lookupVerb(l),y=c||m?void 0:await this.api.lookupOpenData(l);this.tooltip={word:t,x:e,y:a,baseForm:n,suffix:s,cases:i},this.tooltipEntry=c,this.tooltipVerbEntry=m,this.tooltipOpenDataEntry=y,this.selectedWord=t}onTooltipClose(){this.tooltip=void 0,this.tooltipEntry=void 0,this.tooltipOpenDataEntry=void 0,this.tooltipVerbEntry=void 0}async onTooltipSave(r){const{entry:t}=r.detail,e=await this.api.upsertEntry(t);this.tooltipEntry=e,this.tooltipOpenDataEntry=void 0,this.tooltipVerbEntry=void 0,this.dictionary=await this.api.getAllEntries()}onOpenAddModal(r){const{word:t,translation:e}=r.detail;this.tooltip=void 0,this.tooltipEntry=void 0,this.tooltipOpenDataEntry=void 0,this.tooltipVerbEntry=void 0,this.dictFormEntry={word:t,status:"unknown",...e?{translation:e}:{}},this.showDictForm=!0}async onDictFormSave(r){const{entry:t}=r.detail,e=await this.api.upsertEntry(t);this.showDictForm=!1,this.dictFormEntry=void 0,this.dictionary=await this.api.getAllEntries(),this.tooltipEntry=e}onDictFormClose(){this.showDictForm=!1,this.dictFormEntry=void 0}onItzuliToggle(r){const{open:t}=r.detail;this.showItzuliPanel=t}renderChapterControls(r,t){return V`
      <div class="chapter-controls">
        <button class="hzt-button" ?disabled=${r} @click=${this.onPreviousChapter}>
          Capítulo anterior
        </button>
        <span class="chapter-info"
          >Capítulo ${this.chapterIndex+1} de ${this.chapters.length}</span
        >
        <button
          class="hzt-button hzt-button--primary"
          ?disabled=${t}
          @click=${this.onNextChapter}
        >
          Capítulo siguiente
        </button>
      </div>
    `}render(){if(this.error)return V`
        <div>
          <p class="error" role="alert">${this.error}</p>
          <button class="hzt-button" @click=${()=>this.triggerPageNavigation({page:"library"})}>
            Volver a la biblioteca
          </button>
        </div>
      `;if(this.loading)return V`<p class="empty" aria-live="polite">Cargando...</p>`;const r=this.chapters[this.chapterIndex];if(!this.book||this.chapters.length===0||!r)return V`<p class="empty">Este libro no tiene capítulos.</p>`;const t=this.chapterIndex===0,e=this.chapterIndex===this.chapters.length-1;return V`
      <div>
        <header>
          <div class="toolbar">
            <h1>${this.book.title}</h1>
          <button class="hzt-button hzt-button--outline" @click=${()=>this.triggerPageNavigation({page:"library"})}>
              Volver a la biblioteca
            </button>
          </div>
          <p class="chapter-title">${r.title}</p>
          ${this.renderChapterControls(t,e)}
        </header>

        <div class="reading-content">
          <component-text-reader
            .text=${r.text}
            .blocks=${r.blocks}
            .assets=${this.assets}
            .dictionary=${this.dictionary}
            .opendataIndex=${this.opendataIndex}
            .verbIndex=${this.verbIndex}
            .pageIndex=${this.pageIndex}
            .hasPreviousChapter=${!t}
            .hasNextChapter=${!e}
            @page-change=${this.onPageChange}
            @chapter-navigation=${this.onChapterNavigation}
            @word-click=${this.onWordClick}
          ></component-text-reader>

          ${this.showItzuliPanel?V`
                <component-iframe-panel
                  .open=${this.showItzuliPanel}
                  .word=${this.selectedWord}
                  @toggle=${this.onItzuliToggle}
                ></component-iframe-panel>
              `:""}
        </div>



        ${this.tooltip?V`
              <component-word-tooltip
                .word=${this.tooltip.word}
                .entry=${this.tooltipEntry}
                .openDataEntry=${this.tooltipOpenDataEntry}
                .verbEntry=${this.tooltipVerbEntry}
                .x=${this.tooltip.x}
                .y=${this.tooltip.y}
                .baseForm=${this.tooltip.baseForm}
                .suffix=${this.tooltip.suffix}
                .cases=${this.tooltip.cases}
                @save-entry=${this.onTooltipSave}
                @open-add-modal=${this.onOpenAddModal}
                @close=${this.onTooltipClose}
              ></component-word-tooltip>
            `:""}

        <component-dictionary-form
          .open=${this.showDictForm}
          .entry=${this.dictFormEntry}
          @save-entry=${this.onDictFormSave}
          @close=${this.onDictFormClose}
        ></component-dictionary-form>
      </div>
    `}};ht.styles=[...Ct.styles,X.headerStyle,X.buttonStyle,ut`
      :host {
        padding: 1rem;
      }

      header {
        margin-bottom: 1rem;
      }

      .toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        margin-bottom: 0.25rem;
      }

      .toolbar h1 {
        margin: 0;
      }

      .chapter-title {
        margin: 0 0 0.75rem;
        font-family: var(--hzt-font-display);
        font-size: var(--hzt-size-stamp);
        font-weight: 400;
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
        color: var(--hzt-muted);
      }

      .chapter-controls {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.5rem;
      }

      .chapter-info {
        font-family: var(--hzt-font-display);
        font-size: var(--hzt-size-stamp);
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
        color: var(--hzt-muted);
      }

      .reading-content {
        display: flex;
        gap: 1rem;
        min-height: 400px;
      }

      .reading-content > :first-child {
        flex: 1;
      }

      .reading-content > component-iframe-panel {
        width: 350px;
        flex-shrink: 0;
      }

      .empty {
        color: var(--hzt-muted);
      }

      .error {
        color: var(--hzt-error);
      }
    `];ft([ot({type:String})],ht.prototype,"bookId",2);ft([nt()],ht.prototype,"book",2);ft([nt()],ht.prototype,"chapters",2);ft([nt()],ht.prototype,"chapterIndex",2);ft([nt()],ht.prototype,"pageIndex",2);ft([nt()],ht.prototype,"pageCount",2);ft([nt()],ht.prototype,"dictionary",2);ft([nt()],ht.prototype,"opendataIndex",2);ft([nt()],ht.prototype,"verbIndex",2);ft([nt()],ht.prototype,"tooltip",2);ft([nt()],ht.prototype,"tooltipEntry",2);ft([nt()],ht.prototype,"tooltipOpenDataEntry",2);ft([nt()],ht.prototype,"tooltipVerbEntry",2);ft([nt()],ht.prototype,"loading",2);ft([nt()],ht.prototype,"error",2);ft([nt()],ht.prototype,"showDictForm",2);ft([nt()],ht.prototype,"dictFormEntry",2);ft([nt()],ht.prototype,"showItzuliPanel",2);ft([nt()],ht.prototype,"selectedWord",2);ft([nt()],ht.prototype,"assets",2);ht=ft([ye({getBook:Lr,getChapters:aa,getAssets:Ur,getProgress:jr,saveProgress:ia,getAllEntries:qr,resolveWord:Ka,loadOpenDataIndex:es,lookupOpenData:rs,loadVerbIndex:ls,lookupVerb:ds,upsertEntry:Xr})],ht);yt("page-reading",ht);var xs=Object.defineProperty,Es=(r,t,e,a)=>{for(var n=void 0,s=r.length-1,i;s>=0;s--)(i=r[s])&&(n=i(t,e,n)||n);return n&&xs(t,e,n),n};class on extends bt{static{this.styles=[X.hostStyle,X.designTokens,X.themeTokens,X.accentTokens,X.headerStyle,X.cardStyle,X.buttonStyle,ut`
      .entry-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
      }

      .entry-info {
        min-width: 0;
      }

      .entry-info h2 {
        margin-bottom: 0.25rem;
      }

      .badge {
        display: inline-block;
        padding: 0.1rem 0.5rem;
        border: var(--hzt-border-chip) solid var(--hzt-ink);
        font-size: var(--hzt-size-label);
        font-weight: 900;
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
      }

      .badge--known {
        background: var(--hzt-ink);
        color: var(--hzt-panel);
      }

      .badge--unknown {
        background: var(--hzt-well);
        color: var(--hzt-ink);
      }

      .note {
        margin: 0.25rem 0 0;
        color: var(--hzt-muted);
      }

      .actions {
        display: flex;
        gap: 0.5rem;
        flex-shrink: 0;
      }
    `]}render(){const t=this.entry?.status??"unknown",e=t==="known"?"Conocida":"Nueva";return V`
      <article class="entry-row hzt-card">
        <div class="entry-info">
          <h2>${this.entry?.word??""}</h2>
          <span class="badge badge--${t}">${e}</span>
          ${this.entry?.note?V`<p class="note">${this.entry.note}</p>`:""}
        </div>
        <div class="actions">
          <button class="hzt-button hzt-button--outline" @click=${this.emitEdit}>Editar</button>
          <button class="hzt-button hzt-button--destructive" @click=${this.emitDelete}>Eliminar</button>
        </div>
      </article>
    `}emitEdit(){this.entry&&this.dispatchEvent(new CustomEvent("edit-entry",{detail:{word:this.entry.word},bubbles:!0,composed:!0}))}emitDelete(){this.entry&&this.dispatchEvent(new CustomEvent("delete-entry",{detail:{word:this.entry.word},bubbles:!0,composed:!0}))}}Es([ot({type:Object})],on.prototype,"entry");yt("component-dictionary-entry-row",on);var $s=Object.defineProperty,Ss=Object.getOwnPropertyDescriptor,ne=(r,t,e,a)=>{for(var n=a>1?void 0:a?Ss(t,e):t,s=r.length-1,i;s>=0;s--)(i=r[s])&&(n=(a?i(t,e,n):i(n))||n);return a&&n&&$s(t,e,n),n};let Nt=class extends Ct{constructor(){super(...arguments),this.entries=[],this.search="",this.showForm=!1}async onPageInit(){await this.loadEntries()}async loadEntries(){this.entries=await this.api.getEntries()}get filteredEntries(){const r=this.search.trim().toLocaleLowerCase();return r?this.entries.filter(t=>t.word.toLocaleLowerCase().includes(r)||(t.translation??"").toLocaleLowerCase().includes(r)||(t.note??"").toLocaleLowerCase().includes(r)):this.entries}onSearchInput(r){this.search=r.target.value}onAddClick(){this.editing=void 0,this.showForm=!0}onEditEntry(r){const{word:t}=r.detail;this.editing=this.entries.find(e=>e.word===t),this.showForm=!0}async onDeleteEntry(r){const{word:t}=r.detail;window.confirm("¿Seguro que quieres eliminar la entrada?")&&(await this.api.deleteEntry(t),await this.loadEntries())}async onSaveEntry(r){const{entry:t}=r.detail;await this.api.upsertEntry(t),this.showForm=!1,this.editing=void 0,await this.loadEntries()}onCancelEntry(){this.showForm=!1,this.editing=void 0}render(){const r=this.filteredEntries;return V`
      <div>
        <h1>Diccionario</h1>
        <div class="toolbar">
          <input
            type="search"
            class="search"
            placeholder="Buscar palabra..."
            aria-label="Buscar palabra"
            .value=${this.search}
            @input=${this.onSearchInput}
          />
          <button class="hzt-button hzt-button--primary" @click=${this.onAddClick}>Añadir</button>
        </div>

        <component-dictionary-form
          .open=${this.showForm}
          .entry=${this.editing}
          @save-entry=${this.onSaveEntry}
          @close=${this.onCancelEntry}
        ></component-dictionary-form>

        <div class="entries">
          ${r.length===0?V`
                <p class="empty">
                  ${this.entries.length===0?"Aún no hay entradas.":"No hay resultados para tu búsqueda."}
                </p>
              `:r.map(t=>V`
                  <component-dictionary-entry-row
                    .entry=${t}
                    @edit-entry=${this.onEditEntry}
                    @delete-entry=${this.onDeleteEntry}
                  ></component-dictionary-entry-row>
                `)}
        </div>
      </div>
    `}};Nt.styles=[...Ct.styles,X.headerStyle,X.buttonStyle,ut`
      :host {
        padding: 1rem;
      }

      h1 {
        margin-bottom: 0.75rem;
      }

      .toolbar {
        display: flex;
        gap: 0.5rem;
        align-items: center;
        margin-bottom: 1rem;
      }

      .search {
        flex: 1;
        min-width: 0;
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-body);
        color: var(--hzt-ink);
        background: var(--hzt-panel);
        border: var(--hzt-border-button) solid var(--hzt-ink);
        border-radius: var(--hzt-corner);
        padding: 0.5rem 0.6rem;
      }

      .search:focus-visible {
        outline: var(--hzt-border-chip) solid var(--hzt-accent);
        outline-offset: 3px;
      }

      .entries {
        display: grid;
        gap: 0.75rem;
      }

      .empty {
        color: var(--hzt-muted);
      }
    `];ne([nt()],Nt.prototype,"entries",2);ne([nt()],Nt.prototype,"search",2);ne([nt()],Nt.prototype,"showForm",2);ne([nt()],Nt.prototype,"editing",2);Nt=ne([ye({getEntries:qr,upsertEntry:Xr,deleteEntry:Va})],Nt);yt("page-dictionary",Nt);const ln="hiztegi-settings",hn=[{value:"'Noto Sans', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif",label:"Noto Sans"},{value:"system-ui, -apple-system, 'Segoe UI', Arial, sans-serif",label:"Sistema"},{value:"Georgia, 'Times New Roman', serif",label:"Serif"},{value:"'JetBrains Mono', ui-monospace, 'SF Mono', Consolas, monospace",label:"Monoespaciada"}],cn=[{value:"#ffd60a",label:"Amarillo",on:"#1b150d"},{value:"#f28c28",label:"Naranja",on:"#1b150d"},{value:"#2f8f83",label:"Verde azulado",on:"#1b150d"},{value:"#4ec9b0",label:"Menta",on:"#0c0a07"},{value:"#1f4ed8",label:"Azul",on:"#ffffff"},{value:"#d8202a",label:"Rojo",on:"#ffffff"},{value:"#b86bff",label:"Violeta",on:"#1b150d"},{value:"#7a7a7a",label:"Gris",on:"#000000"}],zt={theme:"day",highlights:{known:{color:"none",bold:!0,italic:!1,underline:!1},unknown:{color:"theme",bold:!1,italic:!1,underline:!1},opendata:{color:"theme",bold:!1,italic:!1,underline:!1},verb:{color:"theme",bold:!1,italic:!1,underline:!1}},fontFamily:hn[0].value,fontSizePx:14},Fe=r=>typeof r=="object"&&r!==null,Cs=r=>r==="day"||r==="night"||r==="amoled"||r==="nord",ue=(r,t)=>{if(!Fe(r))return{...t};const e=typeof r.color=="string"?r.color:t.color,a=typeof r.bold=="boolean"?r.bold:t.bold,n=typeof r.italic=="boolean"?r.italic:t.italic,s=typeof r.underline=="boolean"?r.underline:t.underline;return{color:e,bold:a,italic:n,underline:s}},As=r=>{if(!Fe(r))return structuredClone(zt);const t=Fe(r.highlights)?r.highlights:{};return{theme:Cs(r.theme)?r.theme:zt.theme,highlights:{known:ue(t.known,zt.highlights.known),unknown:ue(t.unknown,zt.highlights.unknown),opendata:ue(t.opendata,zt.highlights.opendata),verb:ue(t.verb,zt.highlights.verb)},fontFamily:typeof r.fontFamily=="string"&&r.fontFamily.length>0?r.fontFamily:zt.fontFamily,fontSizePx:typeof r.fontSizePx=="number"&&Number.isFinite(r.fontSizePx)?Math.min(28,Math.max(10,Math.round(r.fontSizePx))):zt.fontSizePx}},dn=()=>{try{const r=localStorage.getItem(ln);return r?As(JSON.parse(r)):structuredClone(zt)}catch{return structuredClone(zt)}},pn=r=>{localStorage.setItem(ln,JSON.stringify(r))},Is=r=>{const t=cn.find(a=>a.value.toLowerCase()===r.toLowerCase());if(t)return t.on;const e=r.replace("#","");if(e.length===6){const a=parseInt(e.slice(0,2),16),n=parseInt(e.slice(2,4),16),s=parseInt(e.slice(4,6),16);return .299*a+.587*n+.114*s>150?"#1b150d":"#ffffff"}return"#1b150d"},_t=(r,t,e)=>{e===null?r.style.removeProperty(t):r.style.setProperty(t,e)},Ps=r=>{switch(r){case"known":return{bg:"--hzt-app-mark-known",on:"--hzt-app-on-mark-known",shadow:"--hzt-app-mark-known-shadow",weight:"--hzt-app-known-weight",style:"--hzt-app-known-style",decoration:"--hzt-app-known-decoration"};case"unknown":return{bg:"--hzt-app-mark",on:"--hzt-app-on-mark",shadow:"--hzt-app-mark-shadow",weight:"--hzt-app-unknown-weight",style:"--hzt-app-unknown-style",decoration:"--hzt-app-unknown-decoration"};case"opendata":return{bg:"--hzt-app-opendata",on:"--hzt-app-on-opendata",shadow:"--hzt-app-opendata-shadow",weight:"--hzt-app-opendata-weight",style:"--hzt-app-opendata-style",decoration:"--hzt-app-opendata-decoration"};case"verb":return{bg:"--hzt-app-verb",on:"--hzt-app-on-verb",shadow:"--hzt-app-verb-shadow",weight:"--hzt-app-verb-weight",style:"--hzt-app-verb-style",decoration:"--hzt-app-verb-decoration"}}},Os=(r,t,e)=>{const a=Ps(t);e.color==="theme"?(_t(r,a.bg,null),_t(r,a.on,null),_t(r,a.shadow,null)):e.color==="none"?(_t(r,a.bg,"transparent"),_t(r,a.on,"var(--hzt-app-ink)"),_t(r,a.shadow,"none")):(_t(r,a.bg,e.color),_t(r,a.on,Is(e.color)),_t(r,a.shadow,"2px 2px 0 var(--hzt-shadow)")),_t(r,a.weight,e.bold?"700":"400"),_t(r,a.style,e.italic?"italic":"normal"),_t(r,a.decoration,e.underline?"underline":"none")},Qe=r=>{const t=document.documentElement;t.dataset.theme=r.theme,t.style.setProperty("--hzt-app-font-body",r.fontFamily),t.style.setProperty("--hzt-app-size-body",`${r.fontSizePx}px`);const e=Math.max(16,Math.round(r.fontSizePx*1.57)),a=Math.max(20,Math.round(r.fontSizePx*2));t.style.setProperty("--hzt-app-size-title",`${e}px`),t.style.setProperty("--hzt-app-size-display",`${a}px`),["known","unknown","opendata","verb"].forEach(n=>{Os(t,n,r.highlights[n])})},Ts=()=>{const r=dn();return Qe(r),r},Ns=()=>{const r=structuredClone(zt);pn(r);const t=document.documentElement;return["--hzt-app-font-body","--hzt-app-size-body","--hzt-app-size-title","--hzt-app-size-display","--hzt-app-mark","--hzt-app-on-mark","--hzt-app-mark-shadow","--hzt-app-unknown-weight","--hzt-app-unknown-style","--hzt-app-unknown-decoration","--hzt-app-mark-known","--hzt-app-on-mark-known","--hzt-app-mark-known-shadow","--hzt-app-known-weight","--hzt-app-known-style","--hzt-app-known-decoration","--hzt-app-opendata","--hzt-app-on-opendata","--hzt-app-opendata-shadow","--hzt-app-opendata-weight","--hzt-app-opendata-style","--hzt-app-opendata-decoration","--hzt-app-verb","--hzt-app-on-verb","--hzt-app-verb-shadow","--hzt-app-verb-weight","--hzt-app-verb-style","--hzt-app-verb-decoration"].forEach(a=>t.style.removeProperty(a)),Qe(r),r};var Ds=Object.defineProperty,Bs=(r,t,e,a)=>{for(var n=void 0,s=r.length-1,i;s>=0;s--)(i=r[s])&&(n=i(t,e,n)||n);return n&&Ds(t,e,n),n};const Rs=[{key:"known",label:"Conocidas",description:"Palabras marcadas como conocidas"},{key:"unknown",label:"Nuevas",description:"Palabras marcadas como desconocidas"},{key:"opendata",label:"Diccionario",description:"Coincidencias de Open Data"},{key:"verb",label:"Verbos",description:"Formas verbales detectadas"}],Fs=[{value:"day",label:"Claro"},{value:"night",label:"Oscuro"},{value:"amoled",label:"Amoled"},{value:"nord",label:"Nord"}];class un extends Ct{constructor(){super(...arguments),this.settings=dn()}static{this.styles=[...Ct.styles,X.headerStyle,X.buttonStyle,X.cardStyle,ut`
      :host {
        padding: 1rem;
      }

      h1 {
        margin-bottom: 1rem;
      }

      .section {
        margin-bottom: 1rem;
        padding: 1rem;
      }

      .section h2 {
        margin-bottom: 0.25rem;
      }

      .section-desc {
        margin: 0 0 0.75rem;
        color: var(--hzt-muted);
        font-size: var(--hzt-size-label);
      }

      .theme-options {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
      }

      .theme-option {
        padding: 0.6rem 1rem;
        border: var(--hzt-border-button) solid var(--hzt-ink);
        background: var(--hzt-panel);
        color: var(--hzt-ink);
        font-family: var(--hzt-font-body);
        font-weight: 700;
        font-size: var(--hzt-size-label);
        cursor: pointer;
        box-shadow: var(--hzt-shadow-button);
      }

      .theme-option[aria-pressed='true'] {
        background: var(--hzt-accent);
        color: var(--hzt-on-accent);
        transform: translate(var(--hzt-press-translate), var(--hzt-press-translate));
        box-shadow: 0 0 0 var(--hzt-shadow);
      }

      .category {
        padding: 0.75rem 0;
        border-top: 1px solid var(--hzt-well);
      }

      .category:first-of-type {
        border-top: none;
        padding-top: 0;
      }

      .category-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        margin-bottom: 0.5rem;
        flex-wrap: wrap;
      }

      .category-name {
        margin: 0;
        font-family: var(--hzt-font-display);
        font-size: var(--hzt-size-stamp);
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
      }

      .preview {
        display: inline-block;
        padding: 0.1rem 0.4rem;
        border: 2px solid var(--hzt-ink);
      }

      .row-label {
        display: block;
        margin: 0.35rem 0 0.25rem;
        font-size: var(--hzt-size-label);
        color: var(--hzt-muted);
        font-weight: 700;
      }

      .palette {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        align-items: center;
      }

      .swatch {
        width: 28px;
        height: 28px;
        border: 2px solid var(--hzt-ink);
        padding: 0;
        cursor: pointer;
        background: var(--hzt-panel);
        position: relative;
      }

      .swatch[aria-pressed='true'] {
        box-shadow: 0 0 0 2px #000000, 0 0 0 4px #ffffff;
        z-index: 1;
      }

      .swatch--none {
        background:
          linear-gradient(135deg, transparent 45%, var(--hzt-error) 45%, var(--hzt-error) 55%, transparent 55%),
          var(--hzt-panel);
      }

      .swatch--theme {
        background: linear-gradient(
          135deg,
          var(--hzt-swatch-theme-mark) 50%,
          var(--hzt-swatch-theme-opendata) 50%
        );
      }

      .style-toggles {
        display: flex;
        gap: 1rem;
        margin-top: 0.5rem;
        flex-wrap: wrap;
      }

      .toggle {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        font-size: var(--hzt-size-label);
        font-weight: 700;
        cursor: pointer;
      }

      .toggle input {
        width: 18px;
        height: 18px;
        accent-color: var(--hzt-accent);
      }

      .field {
        margin-bottom: 0.75rem;
      }

      .field label {
        display: block;
        margin-bottom: 0.25rem;
        font-size: var(--hzt-size-label);
        font-weight: 700;
        color: var(--hzt-muted);
        text-transform: uppercase;
        letter-spacing: var(--hzt-tracking-label);
      }

      .field select,
      .field input[type='number'] {
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-body);
        color: var(--hzt-ink);
        background: var(--hzt-panel);
        border: var(--hzt-border-button) solid var(--hzt-ink);
        padding: 0.5rem 0.6rem;
        min-width: 220px;
      }

      .actions {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
      }

      .font-preview {
        margin-top: 0.75rem;
        padding: 0.75rem;
        background: var(--hzt-well);
        border: 2px solid var(--hzt-ink);
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-body);
      }
    `]}updateSettings(t){this.settings=t,pn(t),Qe(t)}onThemeChange(t){this.updateSettings({...this.settings,theme:t})}onFontFamilyChange(t){const e=t.target.value;this.updateSettings({...this.settings,fontFamily:e})}onFontSizeChange(t){const e=Number(t.target.value);if(!Number.isFinite(e))return;const a=Math.min(28,Math.max(10,Math.round(e)));this.updateSettings({...this.settings,fontSizePx:a})}onColorChange(t,e){this.updateSettings({...this.settings,highlights:{...this.settings.highlights,[t]:{...this.settings.highlights[t],color:e}}})}onStyleToggle(t,e,a){this.updateSettings({...this.settings,highlights:{...this.settings.highlights,[t]:{...this.settings.highlights[t],[e]:a}}})}onReset(){this.settings=Ns()}previewStyle(t){return`background:${t==="known"?"var(--hzt-mark-known)":t==="unknown"?"var(--hzt-mark)":t==="opendata"?"var(--hzt-opendata)":"var(--hzt-verb)"};color:${t==="known"?"var(--hzt-on-mark-known)":t==="unknown"?"var(--hzt-on-mark)":t==="opendata"?"var(--hzt-on-opendata)":"var(--hzt-on-verb)"};font-weight:${t==="known"?"var(--hzt-known-weight)":t==="unknown"?"var(--hzt-unknown-weight)":t==="opendata"?"var(--hzt-opendata-weight)":"var(--hzt-verb-weight)"};font-style:${t==="known"?"var(--hzt-known-style)":t==="unknown"?"var(--hzt-unknown-style)":t==="opendata"?"var(--hzt-opendata-style)":"var(--hzt-verb-style)"};text-decoration:${t==="known"?"var(--hzt-known-decoration)":t==="unknown"?"var(--hzt-unknown-decoration)":t==="opendata"?"var(--hzt-opendata-decoration)":"var(--hzt-verb-decoration)"};box-shadow:${t==="known"?"var(--hzt-mark-known-shadow)":t==="unknown"?"var(--hzt-mark-shadow)":t==="opendata"?"var(--hzt-opendata-shadow)":"var(--hzt-verb-shadow)"};`}renderCategory(t){const e=this.settings.highlights[t.key];return V`
      <div class="category" data-category=${t.key}>
        <div class="category-header">
          <div>
            <p class="category-name">${t.label}</p>
            <span class="section-desc">${t.description}</span>
          </div>
          <span class="preview" style=${this.previewStyle(t.key)}>Adibidea</span>
        </div>

        <span class="row-label">Color</span>
        <div class="palette" role="group" aria-label=${`Color de ${t.label}`}>
          <button
            class="swatch swatch--theme"
            aria-label="Por defecto del tema"
            aria-pressed=${e.color==="theme"}
            title="Por defecto del tema"
            @click=${()=>this.onColorChange(t.key,"theme")}
          ></button>
          <button
            class="swatch swatch--none"
            aria-label="Sin color"
            aria-pressed=${e.color==="none"}
            title="Sin color"
            @click=${()=>this.onColorChange(t.key,"none")}
          ></button>
          ${cn.map(a=>V`
              <button
                class="swatch"
                style=${`background:${a.value}`}
                aria-label=${a.label}
                aria-pressed=${e.color.toLowerCase()===a.value.toLowerCase()}
                title=${a.label}
                @click=${()=>this.onColorChange(t.key,a.value)}
              ></button>
            `)}
        </div>

        <div class="style-toggles">
          <label class="toggle">
            <input
              type="checkbox"
              .checked=${e.bold}
              @change=${a=>this.onStyleToggle(t.key,"bold",a.target.checked)}
            />
            Negrita
          </label>
          <label class="toggle">
            <input
              type="checkbox"
              .checked=${e.italic}
              @change=${a=>this.onStyleToggle(t.key,"italic",a.target.checked)}
            />
            Cursiva
          </label>
          <label class="toggle">
            <input
              type="checkbox"
              .checked=${e.underline}
              @change=${a=>this.onStyleToggle(t.key,"underline",a.target.checked)}
            />
            Subrayado
          </label>
        </div>
      </div>
    `}render(){return V`
      <div>
        <h1>Opciones</h1>

        <section class="hzt-card section" aria-labelledby="theme-heading">
          <h2 id="theme-heading">Tema</h2>
          <p class="section-desc">Elige la apariencia de la aplicación.</p>
          <div class="theme-options" role="group" aria-label="Tema">
            ${Fs.map(t=>V`
                <button
                  class="theme-option"
                  aria-pressed=${this.settings.theme===t.value}
                  @click=${()=>this.onThemeChange(t.value)}
                >
                  ${t.label}
                </button>
              `)}
          </div>
        </section>

        <section class="hzt-card section" aria-labelledby="highlight-heading">
          <h2 id="highlight-heading">Resaltado de palabras</h2>
          <p class="section-desc">Personaliza el color y estilo de cada tipo de palabra.</p>
          ${Rs.map(t=>this.renderCategory(t))}
        </section>

        <section class="hzt-card section" aria-labelledby="font-heading">
          <h2 id="font-heading">Fuente</h2>
          <p class="section-desc">Cambia la fuente y el tamaño base (en píxeles).</p>
          <div class="field">
            <label for="font-family">Familia de fuente</label>
            <select id="font-family" @change=${this.onFontFamilyChange}>
              ${hn.map(t=>V`<option value=${t.value} ?selected=${this.settings.fontFamily===t.value}>${t.label}</option>`)}
            </select>
          </div>
          <div class="field">
            <label for="font-size">Tamaño base (px)</label>
            <input
              id="font-size"
              type="number"
              min="10"
              max="28"
              .value=${String(this.settings.fontSizePx)}
              @input=${this.onFontSizeChange}
            />
          </div>
          <p class="font-preview">Etxe handi batean bizi da familia. 123 Ñ ñ.</p>
        </section>

        <div class="actions">
          <button class="hzt-button" @click=${this.onReset}>Restablecer valores por defecto</button>
        </div>
      </div>
    `}}Bs([nt()],un.prototype,"settings");yt("page-options",un);yt("page-hiztegi-app",Mt);Ts();
