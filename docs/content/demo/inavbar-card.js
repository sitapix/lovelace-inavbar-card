var V2=Object.defineProperty;var W2=($,Q)=>{for(var Z in Q)V2($,Z,{get:Q[Z],enumerable:!0,configurable:!0,set:(J)=>Q[Z]=()=>J})};var L=function($,Q,Z,J){var X=arguments.length,Y=X<3?Q:J===null?J=Object.getOwnPropertyDescriptor(Q,Z):J,q;if(typeof Reflect==="object"&&typeof Reflect.decorate==="function")Y=Reflect.decorate($,Q,Z,J);else for(var K=$.length-1;K>=0;K--)if(q=$[K])Y=(X<3?q(Y):X>3?q(Q,Z,Y):q(Q,Z))||Y;return X>3&&Y&&Object.defineProperty(Q,Z,Y),Y};var w=($,Q)=>()=>($&&(Q=$($=0)),Q);class Q${constructor($,Q,Z){if(this._$cssResult$=!0,Z!==A$)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=$,this.t=Q}get styleSheet(){let $=this.o,Q=this.t;if($$&&$===void 0){let Z=Q!==void 0&&Q.length===1;Z&&($=w1.get(Q)),$===void 0&&((this.o=$=new CSSStyleSheet).replaceSync(this.cssText),Z&&w1.set(Q,$))}return $}toString(){return this.cssText}}var e0,$$,A$,w1,Z$=($)=>new Q$(typeof $=="string"?$:$+"",void 0,A$),x=($,...Q)=>{let Z=$.length===1?$[0]:Q.reduce((J,X,Y)=>J+((q)=>{if(q._$cssResult$===!0)return q.cssText;if(typeof q=="number")return q;throw Error("Value passed to 'css' function must be a 'css' function result: "+q+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(X)+$[Y+1],$[0]);return new Q$(Z,$,A$)},j1=($,Q)=>{if($$)$.adoptedStyleSheets=Q.map((Z)=>Z instanceof CSSStyleSheet?Z:Z.styleSheet);else for(let Z of Q){let J=document.createElement("style"),X=e0.litNonce;X!==void 0&&J.setAttribute("nonce",X),J.textContent=Z.cssText,$.appendChild(J)}},O$;var _$=w(()=>{e0=globalThis,$$=e0.ShadowRoot&&(e0.ShadyCSS===void 0||e0.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,A$=Symbol(),w1=new WeakMap;O$=$$?($)=>$:($)=>$ instanceof CSSStyleSheet?((Q)=>{let Z="";for(let J of Q.cssRules)Z+=J.cssText;return Z$(Z)})($):$});var B2,U2,G2,H2,F2,w2,J$,k1,j2,k2,A0=($,Q)=>$,O0,X$=($,Q)=>!B2($,Q),M1,s;var _0=w(()=>{_$();_$();({is:B2,defineProperty:U2,getOwnPropertyDescriptor:G2,getOwnPropertyNames:H2,getOwnPropertySymbols:F2,getPrototypeOf:w2}=Object),J$=globalThis,k1=J$.trustedTypes,j2=k1?k1.emptyScript:"",k2=J$.reactiveElementPolyfillSupport,O0={toAttribute($,Q){switch(Q){case Boolean:$=$?j2:null;break;case Object:case Array:$=$==null?$:JSON.stringify($)}return $},fromAttribute($,Q){let Z=$;switch(Q){case Boolean:Z=$!==null;break;case Number:Z=$===null?null:Number($);break;case Object:case Array:try{Z=JSON.parse($)}catch(J){Z=null}}return Z}},M1={attribute:!0,type:String,converter:O0,reflect:!1,useDefault:!1,hasChanged:X$};Symbol.metadata??=Symbol("metadata"),J$.litPropertyMetadata??=new WeakMap;s=class s extends HTMLElement{static addInitializer($){this._$Ei(),(this.l??=[]).push($)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty($,Q=M1){if(Q.state&&(Q.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty($)&&((Q=Object.create(Q)).wrapped=!0),this.elementProperties.set($,Q),!Q.noAccessor){let Z=Symbol(),J=this.getPropertyDescriptor($,Z,Q);J!==void 0&&U2(this.prototype,$,J)}}static getPropertyDescriptor($,Q,Z){let{get:J,set:X}=G2(this.prototype,$)??{get(){return this[Q]},set(Y){this[Q]=Y}};return{get:J,set(Y){let q=J?.call(this);X?.call(this,Y),this.requestUpdate($,q,Z)},configurable:!0,enumerable:!0}}static getPropertyOptions($){return this.elementProperties.get($)??M1}static _$Ei(){if(this.hasOwnProperty(A0("elementProperties")))return;let $=w2(this);$.finalize(),$.l!==void 0&&(this.l=[...$.l]),this.elementProperties=new Map($.elementProperties)}static finalize(){if(this.hasOwnProperty(A0("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(A0("properties"))){let Q=this.properties,Z=[...H2(Q),...F2(Q)];for(let J of Z)this.createProperty(J,Q[J])}let $=this[Symbol.metadata];if($!==null){let Q=litPropertyMetadata.get($);if(Q!==void 0)for(let[Z,J]of Q)this.elementProperties.set(Z,J)}this._$Eh=new Map;for(let[Q,Z]of this.elementProperties){let J=this._$Eu(Q,Z);J!==void 0&&this._$Eh.set(J,Q)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles($){let Q=[];if(Array.isArray($)){let Z=new Set($.flat(1/0).reverse());for(let J of Z)Q.unshift(O$(J))}else $!==void 0&&Q.push(O$($));return Q}static _$Eu($,Q){let Z=Q.attribute;return Z===!1?void 0:typeof Z=="string"?Z:typeof $=="string"?$.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(($)=>this.enableUpdating=$),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(($)=>$(this))}addController($){(this._$EO??=new Set).add($),this.renderRoot!==void 0&&this.isConnected&&$.hostConnected?.()}removeController($){this._$EO?.delete($)}_$E_(){let $=new Map,Q=this.constructor.elementProperties;for(let Z of Q.keys())this.hasOwnProperty(Z)&&($.set(Z,this[Z]),delete this[Z]);$.size>0&&(this._$Ep=$)}createRenderRoot(){let $=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return j1($,this.constructor.elementStyles),$}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(($)=>$.hostConnected?.())}enableUpdating($){}disconnectedCallback(){this._$EO?.forEach(($)=>$.hostDisconnected?.())}attributeChangedCallback($,Q,Z){this._$AK($,Z)}_$ET($,Q){let Z=this.constructor.elementProperties.get($),J=this.constructor._$Eu($,Z);if(J!==void 0&&Z.reflect===!0){let X=(Z.converter?.toAttribute!==void 0?Z.converter:O0).toAttribute(Q,Z.type);this._$Em=$,X==null?this.removeAttribute(J):this.setAttribute(J,X),this._$Em=null}}_$AK($,Q){let Z=this.constructor,J=Z._$Eh.get($);if(J!==void 0&&this._$Em!==J){let X=Z.getPropertyOptions(J),Y=typeof X.converter=="function"?{fromAttribute:X.converter}:X.converter?.fromAttribute!==void 0?X.converter:O0;this._$Em=J;let q=Y.fromAttribute(Q,X.type);this[J]=q??this._$Ej?.get(J)??q,this._$Em=null}}requestUpdate($,Q,Z){if($!==void 0){let J=this.constructor,X=this[$];if(Z??=J.getPropertyOptions($),!((Z.hasChanged??X$)(X,Q)||Z.useDefault&&Z.reflect&&X===this._$Ej?.get($)&&!this.hasAttribute(J._$Eu($,Z))))return;this.C($,Q,Z)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C($,Q,{useDefault:Z,reflect:J,wrapped:X},Y){Z&&!(this._$Ej??=new Map).has($)&&(this._$Ej.set($,Y??Q??this[$]),X!==!0||Y!==void 0)||(this._$AL.has($)||(this.hasUpdated||Z||(Q=void 0),this._$AL.set($,Q)),J===!0&&this._$Em!==$&&(this._$Eq??=new Set).add($))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(Q){Promise.reject(Q)}let $=this.scheduleUpdate();return $!=null&&await $,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[J,X]of this._$Ep)this[J]=X;this._$Ep=void 0}let Z=this.constructor.elementProperties;if(Z.size>0)for(let[J,X]of Z){let{wrapped:Y}=X,q=this[J];Y!==!0||this._$AL.has(J)||q===void 0||this.C(J,void 0,X,q)}}let $=!1,Q=this._$AL;try{$=this.shouldUpdate(Q),$?(this.willUpdate(Q),this._$EO?.forEach((Z)=>Z.hostUpdate?.()),this.update(Q)):this._$EM()}catch(Z){throw $=!1,this._$EM(),Z}$&&this._$AE(Q)}willUpdate($){}_$AE($){this._$EO?.forEach((Q)=>Q.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated($)),this.updated($)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate($){return!0}update($){this._$Eq&&=this._$Eq.forEach((Q)=>this._$ET(Q,this[Q])),this._$EM()}updated($){}firstUpdated($){}};s.elementStyles=[],s.shadowRootOptions={mode:"open"},s[A0("elementProperties")]=new Map,s[A0("finalized")]=new Map,k2?.({ReactiveElement:s}),(J$.reactiveElementVersions??=[]).push("2.1.1")});function A1($,Q){if(!E$($)||!$.hasOwnProperty("raw"))throw Error("invalid template strings array");return L1!==void 0?L1.createHTML(Q):Q}class b0{constructor({strings:$,_$litType$:Q},Z){let J;this.parts=[];let X=0,Y=0,q=$.length-1,K=this.parts,[V,B]=P2($,Q);if(this.el=b0.createElement(V,Z),Y0.currentNode=this.el.content,Q===2||Q===3){let W=this.el.content.firstChild;W.replaceWith(...W.childNodes)}for(;(J=Y0.nextNode())!==null&&K.length<q;){if(J.nodeType===1){if(J.hasAttributes())for(let W of J.getAttributeNames())if(W.endsWith("$lit$")){let U=B[Y++],H=J.getAttribute(W).split(i),G=/([.?@])?(.*)/.exec(U);K.push({type:1,index:X,name:G[2],strings:H,ctor:G[1]==="."?_1:G[1]==="?"?C1:G[1]==="@"?E1:y0}),J.removeAttribute(W)}else W.startsWith(i)&&(K.push({type:6,index:X}),J.removeAttribute(W));if(I1.test(J.tagName)){let W=J.textContent.split(i),U=W.length-1;if(U>0){J.textContent=Y$?Y$.emptyScript:"";for(let H=0;H<U;H++)J.append(W[H],E0()),Y0.nextNode(),K.push({type:2,index:++X});J.append(W[U],E0())}}}else if(J.nodeType===8)if(J.data===S1)K.push({type:2,index:X});else{let W=-1;for(;(W=J.data.indexOf(i,W+1))!==-1;)K.push({type:7,index:X}),W+=i.length-1}X++}}static createElement($,Q){let Z=q0.createElement("template");return Z.innerHTML=$,Z}}function H0($,Q,Z=$,J){if(Q===b)return Q;let X=J!==void 0?Z._$Co?.[J]:Z._$Cl,Y=v0(Q)?void 0:Q._$litDirective$;return X?.constructor!==Y&&(X?._$AO?.(!1),Y===void 0?X=void 0:(X=new Y($),X._$AT($,Z,J)),J!==void 0?(Z._$Co??=[])[J]=X:Z._$Cl=X),X!==void 0&&(Q=H0($,X._$AS($,Q.values),X,J)),Q}class O1{constructor($,Q){this._$AV=[],this._$AN=void 0,this._$AD=$,this._$AM=Q}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u($){let{el:{content:Q},parts:Z}=this._$AD,J=($?.creationScope??q0).importNode(Q,!0);Y0.currentNode=J;let X=Y0.nextNode(),Y=0,q=0,K=Z[0];for(;K!==void 0;){if(Y===K.index){let V;K.type===2?V=new T0(X,X.nextSibling,this,$):K.type===1?V=new K.ctor(X,K.name,K.strings,this,$):K.type===6&&(V=new v1(X,this,$)),this._$AV.push(V),K=Z[++q]}Y!==K?.index&&(X=Y0.nextNode(),Y++)}return Y0.currentNode=q0,J}p($){let Q=0;for(let Z of this._$AV)Z!==void 0&&(Z.strings!==void 0?(Z._$AI($,Z,Q),Q+=Z.strings.length-2):Z._$AI($[Q])),Q++}}class T0{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor($,Q,Z,J){this.type=2,this._$AH=k,this._$AN=void 0,this._$AA=$,this._$AB=Q,this._$AM=Z,this.options=J,this._$Cv=J?.isConnected??!0}get parentNode(){let $=this._$AA.parentNode,Q=this._$AM;return Q!==void 0&&$?.nodeType===11&&($=Q.parentNode),$}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI($,Q=this){$=H0(this,$,Q),v0($)?$===k||$==null||$===""?(this._$AH!==k&&this._$AR(),this._$AH=k):$!==this._$AH&&$!==b&&this._($):$._$litType$!==void 0?this.$($):$.nodeType!==void 0?this.T($):L2($)?this.k($):this._($)}O($){return this._$AA.parentNode.insertBefore($,this._$AB)}T($){this._$AH!==$&&(this._$AR(),this._$AH=this.O($))}_($){this._$AH!==k&&v0(this._$AH)?this._$AA.nextSibling.data=$:this.T(q0.createTextNode($)),this._$AH=$}$($){let{values:Q,_$litType$:Z}=$,J=typeof Z=="number"?this._$AC($):(Z.el===void 0&&(Z.el=b0.createElement(A1(Z.h,Z.h[0]),this.options)),Z);if(this._$AH?._$AD===J)this._$AH.p(Q);else{let X=new O1(J,this),Y=X.u(this.options);X.p(Q),this.T(Y),this._$AH=X}}_$AC($){let Q=N1.get($.strings);return Q===void 0&&N1.set($.strings,Q=new b0($)),Q}k($){E$(this._$AH)||(this._$AH=[],this._$AR());let Q=this._$AH,Z,J=0;for(let X of $)J===Q.length?Q.push(Z=new T0(this.O(E0()),this.O(E0()),this,this.options)):Z=Q[J],Z._$AI(X),J++;J<Q.length&&(this._$AR(Z&&Z._$AB.nextSibling,J),Q.length=J)}_$AR($=this._$AA.nextSibling,Q){for(this._$AP?.(!1,!0,Q);$!==this._$AB;){let Z=$.nextSibling;$.remove(),$=Z}}setConnected($){this._$AM===void 0&&(this._$Cv=$,this._$AP?.($))}}class y0{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor($,Q,Z,J,X){this.type=1,this._$AH=k,this._$AN=void 0,this.element=$,this.name=Q,this._$AM=J,this.options=X,Z.length>2||Z[0]!==""||Z[1]!==""?(this._$AH=Array(Z.length-1).fill(new String),this.strings=Z):this._$AH=k}_$AI($,Q=this,Z,J){let X=this.strings,Y=!1;if(X===void 0)$=H0(this,$,Q,0),Y=!v0($)||$!==this._$AH&&$!==b,Y&&(this._$AH=$);else{let q=$,K,V;for($=X[0],K=0;K<X.length-1;K++)V=H0(this,q[Z+K],Q,K),V===b&&(V=this._$AH[K]),Y||=!v0(V)||V!==this._$AH[K],V===k?$=k:$!==k&&($+=(V??"")+X[K+1]),this._$AH[K]=V}Y&&!J&&this.j($)}j($){$===k?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,$??"")}}class v1{constructor($,Q,Z){this.element=$,this.type=6,this._$AN=void 0,this._$AM=Q,this.options=Z}get _$AU(){return this._$AM._$AU}_$AI($){H0(this,$)}}var C$,Y$,L1,i,S1,M2,q0,E0=()=>q0.createComment(""),v0=($)=>$===null||typeof $!="object"&&typeof $!="function",E$,L2=($)=>E$($)||typeof $?.[Symbol.iterator]=="function",C0,P1,D1,X0,R1,x1,I1,v$=($)=>(Q,...Z)=>({_$litType$:$,strings:Q,values:Z}),z,q$,Y7,b,k,N1,Y0,P2=($,Q)=>{let Z=$.length-1,J=[],X,Y=Q===2?"<svg>":Q===3?"<math>":"",q=C0;for(let K=0;K<Z;K++){let V=$[K],B,W,U=-1,H=0;for(;H<V.length&&(q.lastIndex=H,W=q.exec(V),W!==null);)H=q.lastIndex,q===C0?W[1]==="!--"?q=P1:W[1]!==void 0?q=D1:W[2]!==void 0?(I1.test(W[2])&&(X=RegExp("</"+W[2],"g")),q=X0):W[3]!==void 0&&(q=X0):q===X0?W[0]===">"?(q=X??C0,U=-1):W[1]===void 0?U=-2:(U=q.lastIndex-W[2].length,B=W[1],q=W[3]===void 0?X0:W[3]==='"'?x1:R1):q===x1||q===R1?q=X0:q===P1||q===D1?q=C0:(q=X0,X=void 0);let G=q===X0&&$[K+1].startsWith("/>")?" ":"";Y+=q===C0?V+M2:U>=0?(J.push(B),V.slice(0,U)+"$lit$"+V.slice(U)+i+G):V+i+(U===-2?K:G)}return[A1($,Y+($[Z]||"<?>")+(Q===2?"</svg>":Q===3?"</math>":"")),J]},_1,C1,E1,D2,b1=($,Q,Z)=>{let J=Z?.renderBefore??Q,X=J._$litPart$;if(X===void 0){let Y=Z?.renderBefore??null;J._$litPart$=X=new T0(Q.insertBefore(E0(),Y),Y,void 0,Z??{})}return X._$AI($),X};var a=w(()=>{C$=globalThis,Y$=C$.trustedTypes,L1=Y$?Y$.createPolicy("lit-html",{createHTML:($)=>$}):void 0,i=`lit$${Math.random().toFixed(9).slice(2)}$`,S1="?"+i,M2=`<${S1}>`,q0=document,E$=Array.isArray,C0=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,P1=/-->/g,D1=/>/g,X0=RegExp(`>|[ 	
\f\r](?:([^\\s"'>=/]+)([ 	
\f\r]*=[ 	
\f\r]*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),R1=/'/g,x1=/"/g,I1=/^(?:script|style|textarea|title)$/i,z=v$(1),q$=v$(2),Y7=v$(3),b=Symbol.for("lit-noChange"),k=Symbol.for("lit-nothing"),N1=new WeakMap,Y0=q0.createTreeWalker(q0,129);_1=class _1 extends y0{constructor(){super(...arguments),this.type=3}j($){this.element[this.name]=$===k?void 0:$}};C1=class C1 extends y0{constructor(){super(...arguments),this.type=4}j($){this.element.toggleAttribute(this.name,!!$&&$!==k)}};E1=class E1 extends y0{constructor($,Q,Z,J,X){super($,Q,Z,J,X),this.type=5}_$AI($,Q=this){if(($=H0(this,$,Q,0)??k)===b)return;let Z=this._$AH,J=$===k&&Z!==k||$.capture!==Z.capture||$.once!==Z.once||$.passive!==Z.passive,X=$!==k&&(Z===k||J);J&&this.element.removeEventListener(this.name,this,Z),X&&this.element.addEventListener(this.name,this,$),this._$AH=$}handleEvent($){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,$):this._$AH.handleEvent($)}};D2=C$.litHtmlPolyfillSupport;D2?.(b0,T0),(C$.litHtmlVersions??=[]).push("3.3.1")});var b$,p,R2;var T1=w(()=>{_0();a();_0();a();b$=globalThis;p=class p extends s{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let $=super.createRenderRoot();return this.renderOptions.renderBefore??=$.firstChild,$}update($){let Q=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update($),this._$Do=b1(Q,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return b}};p._$litElement$=!0,p.finalized=!0,b$.litElementHydrateSupport?.({LitElement:p});R2=b$.litElementPolyfillSupport;R2?.({LitElement:p});(b$.litElementVersions??=[]).push("4.2.1")});var y1=()=>{};var C=w(()=>{_0();a();T1();y1()});var K$=($)=>(Q,Z)=>{Z!==void 0?Z.addInitializer(()=>{customElements.define($,Q)}):customElements.define($,Q)};var f1=()=>{};function K0($){return(Q,Z)=>typeof Z=="object"?N2($,Q,Z):((J,X,Y)=>{let q=X.hasOwnProperty(Y);return X.constructor.createProperty(Y,J),q?Object.getOwnPropertyDescriptor(X,Y):void 0})($,Q,Z)}var x2,N2=($=x2,Q,Z)=>{let{kind:J,metadata:X}=Z,Y=globalThis.litPropertyMetadata.get(X);if(Y===void 0&&globalThis.litPropertyMetadata.set(X,Y=new Map),J==="setter"&&(($=Object.create($)).wrapped=!0),Y.set(Z.name,$),J==="accessor"){let{name:q}=Z;return{set(K){let V=Q.get.call(this);Q.set.call(this,K),this.requestUpdate(q,V,$)},init(K){return K!==void 0&&this.C(q,void 0,$,K),K}}}if(J==="setter"){let{name:q}=Z;return function(K){let V=this[q];Q.call(this,K),this.requestUpdate(q,V,$)}}throw Error("Unsupported decorator location: "+J)};var T$=w(()=>{_0();x2={attribute:!0,type:String,converter:O0,reflect:!1,hasChanged:X$}});function N($){return K0({...$,state:!0,attribute:!1})}var h1=w(()=>{T$()});var g1=()=>{};var F0=()=>{};var u1=w(()=>{F0()});var d1=w(()=>{F0()});var m1=w(()=>{F0()});var c1=w(()=>{F0()});var p1=w(()=>{F0()});var y$=w(()=>{f1();T$();h1();g1();u1();d1();m1();c1();p1()});var s1,i1,A2=($,Q,Z,J)=>{J=J||{},Z=Z===null||Z===void 0?{}:Z;let X=new Event(Q,{bubbles:J.bubbles===void 0?!0:J.bubbles,cancelable:Boolean(J.cancelable),composed:J.composed===void 0?!0:J.composed});return X.detail=Z,$.dispatchEvent(X),X},a1=($,Q,Z=!1)=>{if(Z)history.replaceState(null,"",Q);else history.pushState(null,"",Q);A2(window,"location-changed",{replace:Z})};var o1=w(()=>{(function($){$.language="language",$.system="system",$.comma_decimal="comma_decimal",$.decimal_comma="decimal_comma",$.space_comma="space_comma",$.none="none"})(s1||(s1={}));(function($){$.language="language",$.system="system",$.am_pm="12",$.twenty_four="24"})(i1||(i1={}))});var f0,V$,j,t1;var f$=w(()=>{((X)=>{X.top="top";X.left="left";X.bottom="bottom";X.right="right"})(f0||={});((V)=>{V.openPopup="open-popup";V.navigateBack="navigate-back";V.showNotifications="show-notifications";V.quickbar="quickbar";V.openEditMode="open-edit-mode";V.toggleMenu="toggle-menu";V.logout="logout";V.customJSAction="custom-js-action"})(V$||={});j={desktop:{min_width:768,mode:"floating",position:"bottom",show_labels:!0,show_popup_label_backgrounds:!1},glass:{refraction:"auto"},haptic:{double_tap_action:!0,hold_action:!0,tap_action:!1,url:!1},layout:{auto_padding:{enabled:!0,media_player_px:100},reflect_child_state:!1},media_player:{album_cover_background:!1,desktop_position:"bottom-center"},mobile:{mode:"floating",safe_area:!1,show_labels:!0,show_popup_label_backgrounds:!1},routes:[],template:void 0},t1={routes:[{icon:"mdi:home",label:"Home",url:window.location.pathname},{hold_action:{action:"navigate",navigation_path:"/config/devices/dashboard"},icon:"mdi:devices",label:"Devices",url:`${window.location.pathname}/devices`},{icon:"mdi:creation",label:"Automations",url:"/config/automation/dashboard"},{icon:"mdi:cog",label:"Settings",url:"/config/dashboard"},{icon:"mdi:dots-horizontal",label:"More",popup:[{icon:"mdi:cog",url:"/config/dashboard"},{icon:"mdi:hammer",url:"/developer-tools/yaml"},{icon:"mdi:power",tap_action:{action:"call-service",confirmation:{text:"Are you sure you want to restart Home Assistant?"},service:"homeassistant.restart",service_data:{}}}],tap_action:{action:"open-popup"}}]}});function t($,Q){return Q.split(".").reduce((Z,J)=>Z?.[J],$)}function g0($,Q,Z,J={allowDeletion:!1}){let X=Q.split("."),Y=X.pop(),q=Array.isArray($)?[...$]:{...$},K=q,V=$;for(let B=0;B<X.length;B++){let W=X[B];if(typeof V[W]!=="object"||V[W]===void 0||V[W]===null){let U=X[B+1],H=U!==void 0&&!Number.isNaN(Number(U));K[W]=H?[]:{}}else K[W]=Array.isArray(V[W])?[...V[W]]:{...V[W]};K=K[W],V=V[W]??{}}if((Z===null||Z===void 0)&&J.allowDeletion)delete K[Y];else K[Y]=Z;return q}var e=w(()=>{f$()});function j0($,Q){if(Array.isArray(Q))return Q;else if(Q!==null&&typeof Q==="object"&&$!==null&&typeof $==="object"){let Z={...$};for(let J in Q)if(Q[J]===null)delete Z[J];else if(Q[J]!==void 0)Z[J]=j0($[J],Q[J]);return Z}else if(Q!==void 0)return Q;return $}var e1=($,Q)=>{if(Object.values($).includes(Q))return Q;return},$3=($)=>{let Q=0;for(let Z=0;Z<$.length;Z++)Q=(Q<<5)-Q+$.charCodeAt(Z);return Q.toString()};function k0($,Q,Z,J){let{options:X,detailOverride:Y}=Z??{},K=new(J||Event)(Q,X);if(Y!==void 0)K.detail=Y;return $.dispatchEvent(K),K}var O2="inavbar-card-default-styles",_2="inavbar-card-user-styles",u0=()=>{return h$()?.config["inavbar-templates"]??null},h$=()=>{return document?.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("ha-drawer partial-panel-resolver ha-panel-lovelace")?.lovelace},W$=($)=>{$?.querySelectorAll("ha-ripple")?.forEach((Z)=>{setTimeout(()=>{Z.hovered=!1,Z.pressed=!1},10)})},g$=()=>{return window.document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")},Z3=()=>{let $=g$();if(!$?.shadowRoot)return;$.lovelace.setEditMode(!0)},Q3=($,Q,Z)=>{let J=$.shadowRoot,X=document.createElement("style");X.id=Q,X.textContent=Z.cssText;let Y=J?.querySelector(`#${Q}`);if(Y)Y.replaceWith(X);else J?.appendChild(X)},J3=($,Q,Z)=>{Q3($,O2,Q),Q3($,_2,Z)},d0=($)=>{$.preventDefault(),$.stopPropagation()},u$=()=>{window.scrollTo({behavior:"smooth",left:0,top:0})},m0=($)=>{let Q=window.location.pathname;if(!$)return!1;if($.startsWith("/"))return Q===$;let Z=Q.endsWith("/")?Q.slice(0,-1):Q,J=$.endsWith("/")?$.slice(0,-1):$;return Z.endsWith(`/${J}`)},X3=($,Q)=>{if($)return Q();return z`<div class="loader-container">
    <span class="loader"></span>
  </div>`},Y3=($)=>{return customElements?.get($)!=null};var B$=w(()=>{C()});var q3="inavbar-card-forced-padding-styles",K3=100,c0,B3=($,Q,Z,J={})=>{let X=C2(Q,Z,J);if(JSON.stringify(X)===JSON.stringify(c0.get($)))return;if(X)c0.set($,X);else c0.delete($);if(!U3())console.warn("[inavbar-card] Could not find <hui-root>. Custom padding styles will not be applied.")},m$=($)=>{if(c0.delete($))U3()},C2=($,Q,Z)=>{let J={...j.layout?.auto_padding,...$?.layout?.auto_padding};if(!J.enabled)return;let{desktop_px:X=Z.desktop||K3,mobile_px:Y=Z.mobile||K3,media_player_px:q=0}=J,K={bottom:0,left:0,minWidth:$?.desktop?.min_width??768,mobile:Y,right:0,top:0};if(K[$?.desktop?.position??j.desktop.position]+=X,Q)K[Q.startsWith("top")?"top":"bottom"]+=q,K.mobile+=q;return K},U3=()=>{let $=g$()?.shadowRoot;if(!$)return!1;let Q=[...c0.values()],Z=(K)=>Math.max(0,...Q.map((V)=>V[K])),J=Q[0]?.minWidth??768,X=`(min-width: ${J}px)`,Y=`(max-width: ${J-1}px)`;z3($,[d$(X,"before",Z("top")),d$(X,"after",Z("bottom")),W3(X,"left",Z("left")),W3(X,"right",Z("right")),d$(Y,"after",Z("mobile"))].join(""));let q=$.querySelector("hui-sections-view")?.shadowRoot;if(q)z3(q,[V3(X,Z("bottom"),!0),V3(Y,Z("mobile"))].join(""));return!0},z3=($,Q)=>{let Z=$.querySelector(`#${q3}`);if(!Q){Z?.remove();return}if(!Z)Z=document.createElement("style"),Z.id=q3,$.appendChild(Z);if(Z.textContent!==Q)Z.textContent=Q},d$=($,Q,Z)=>Z>0?`@media ${$} {
  :not(.edit-mode) > hui-view:${Q} {
    content: "";
    display: block;
    height: ${Z}px;
    width: 100%;
  }
}
`:"",V3=($,Q,Z=!1)=>Q>0?`@media ${$} {
  hui-view-footer[sticky] {
    bottom: ${Z?`calc(var(--row-gap) + ${Q}px)`:`${Q}px`};
  }
}
`:"",W3=($,Q,Z)=>Z>0?`@media ${$} {
  :not(.edit-mode) > #view {
    padding-${Q}: ${Z}px !important;
    --inavbar-view-padding-${Q}: ${Z}px;
  }
}
`:"";var G3=w(()=>{f$();B$();c0=new Map});var z0,H3,F3=($)=>{if($==="styles")return z0.styles;if($==="template")return z0.template;let Q=$.replace(/\.\d+/g,"").replace("routes.popup.badge.","routes.badge."),[Z,...J]=Q.split(".");if(!(H3[Z]&&J.length)||Q.includes("_action."))return;let X=J.pop(),Y=J.map((q)=>`${q.replace(/_/g,"-")}-`);return`https://sitapix.github.io/lovelace-inavbar-card/docs/${H3[Z]}#${Y.join("")}${X}`};var U$=w(()=>{z0={jsTemplate:"https://sitapix.github.io/lovelace-inavbar-card/docs/advanced/js-templates",styles:"https://sitapix.github.io/lovelace-inavbar-card/docs/configuration/styles",template:"https://sitapix.github.io/lovelace-inavbar-card/docs/advanced/inavbar-templates"},H3={desktop:"configuration/desktop",haptic:"configuration/haptic",layout:"configuration/layout",media_player:"configuration/media-player",mobile:"configuration/mobile",routes:"configuration/routes"}});var E2=($,Q,Z=!1)=>{let J=$.config?.haptic??j.haptic;if(typeof J==="boolean")return J;if(Z)return J.url??j.haptic.url;switch(Q){case"tap":return J.tap_action??j.haptic.tap_action;case"hold":return J.hold_action??j.haptic.hold_action;case"double_tap":return J.double_tap_action??j.haptic.double_tap_action;default:return!1}},y=($,Q,Z=!1)=>{if(E2($,Q,Z))k0(window,"haptic",{detailOverride:"selection"})};var w3=w(()=>{e();v()});var p0="inavbar-card-templates",M0=null,c$=null,p$,L0=()=>M0,V0=()=>({...M0,...u0()}),G$=($)=>{return p$.add($),()=>{p$.delete($)}},l$=($)=>{M0=$;for(let Q of p$)Q()},k3=async($)=>{try{return await $.callWS({type:"lovelace/config",url_path:p0})}catch(Q){if(Q.code==="config_not_found")return null;throw Q}},j3=async($)=>{try{let Q=await k3($);l$(Q?.["inavbar-templates"]??{})}catch{l$(M0??{})}return M0??{}},H$=($)=>{if(!c$)c$=j3($),$.connection.subscribeEvents((Q)=>{if(Q.data?.url_path===p0)j3($)},"lovelace_updated").catch(()=>{});return c$},v2=async($)=>{if(!(await $.callWS({type:"lovelace/dashboards/list"})).some((Z)=>Z.url_path===p0))await $.callWS({icon:"mdi:dock-bottom",require_admin:!1,show_in_sidebar:!1,title:"iNavbar Card templates [don't delete]",type:"lovelace/dashboards/create",url_path:p0});return{views:[{cards:[{content:"This dashboard stores the **iNavbar Card** templates shared by all your dashboards. Edit them from the iNavbar Card visual editor, and don't delete this dashboard.",type:"markdown"}],title:"iNavbar Card templates"}]}},r$=async($,Q,Z)=>{let J=await k3($)??await v2($),X={...J["inavbar-templates"]};if(Z)X[Q]=Z;else delete X[Q];await $.callWS({config:{...J,"inavbar-templates":X},type:"lovelace/config/save",url_path:p0}),l$(X)},M3=async($,Q)=>{let Z=h$(),J=Z?.config["inavbar-templates"],X=J?.[Q];if(!(Z&&X))throw Error(`Template "${Q}" not found in this dashboard`);if(M0?.[Q])throw Error(`A shared template named "${Q}" already exists`);await r$($,Q,X);let{[Q]:Y,...q}=J,{"inavbar-templates":K,...V}=Z.config;await Z.saveConfig(Object.keys(q).length>0?{...V,"inavbar-templates":q}:V)};var L3=w(()=>{B$();p$=new Set});var P3,u=($)=>{if(typeof $!=="string")return!1;let Q=$.trim();return Q.startsWith("[[[")&&Q.endsWith("]]]")},l0=($)=>{if(!u($))return null;return $.trim().slice(3,-3).trim()},F$=($)=>{return u($)?$:`[[[${$}]]]`},F=($,Q,Z,J)=>{if(Z==null||!u(Z))return Z;try{let X=l0(Z);if(X===null){if(console.error(`[inavbar-card] Invalid template format: ${Z}`),J?.returnNullIfInvalid)return null;return Z}let Y=$3(X),q=P3.get(Y);if(!q)q=Function("states","user","hass","navbar",X),P3.set(Y,q);let K=q($.states,$.user,$,{isDesktop:Q?.isDesktop??!1});if(K===void 0){if(!J?.disableEmptyReturnCheck)console.error(`[inavbar-card] Template did not return a value: ${Z}`);if(J?.returnNullIfInvalid)return null;return Z}return K}catch(X){if(console.error(`[inavbar-card] Error evaluating template: ${X}`),J?.returnNullIfInvalid)return null;return Z}},D3=($,Q)=>{if(!($&&Q))return!1;try{let Z=Function("states",`return ${Q}`);return Boolean(Z($.states))}catch(Z){return console.error("[inavbar-card] Error evaluating badge template:",Z),!1}};var R3=w(()=>{v();P3=new Map});var v=w(()=>{G3();U$();B$();w3();L3();R3()});var n$,b2,T2=($)=>{let Q=navigator.platform.toUpperCase().includes("MAC"),Z;if($.mode)switch($.mode){case"devices":Z="d";break;case"entities":Z="e";break;case"commands":default:Z="c";break}else Z="k";document.dispatchEvent(new KeyboardEvent("keydown",{bubbles:!0,cancelable:!0,key:Z,...$.mode?{}:Q?{metaKey:!0}:{ctrlKey:!0}}))},y2=($)=>{let Q=document.querySelector("home-assistant");if(typeof Q?._showQuickBar!=="function"){T2($);return}let Z={composedPath:()=>[document.body],defaultPrevented:!1,preventDefault:()=>{return}};Q._showQuickBar(Z,$.mode?b2[$.mode]:void 0)},w$=($)=>{let{context:Q,target:Z,action:J,actionType:X,data:Y}=$,{route:q,popupItem:K}=Y;if(W$(Z),J?.action!=="open-popup"){if(q!=null)q.popup.close();else if(K!=null)K.closeParentPopup()}switch(J?.action){case"open-popup":{if(!q)return;if(!q.popup.items)console.error(`[inavbar-card] No popup items found for route: ${q.label}`);else y(Q,X),q.popup.open(Z);break}case"toggle-menu":y(Q,X),k0(Q,"hass-toggle-menu",{options:{bubbles:!0,composed:!0}});break;case"quickbar":y(Q,X),y2(J);break;case"show-notifications":y(Q,X),k0(Q,"hass-show-notifications",{options:{bubbles:!0,composed:!0}});break;case"navigate-back":y(Q,X,!0),window.history.back();break;case"open-edit-mode":y(Q,X),Z3();break;case"custom-js-action":y(Q,X),F(Q._hass,Q,J.code,{disableEmptyReturnCheck:!0});break;case"logout":y(Q,X),Q._hass.auth.revoke();break;default:if(J!=null){if(y(Q,X),J.action==="navigate"&&m0(J.navigation_path)){u$();return}let V=n$.includes(J.action)?J.entity??J.entity_id:void 0;setTimeout(()=>{k0(Q,"hass-action",{detailOverride:{action:X,config:{[`${X}_action`]:J,entity:V}},options:{bubbles:!0,composed:!0}})},10)}else if(X==="tap"&&(q?.url||K?.url)){y(Q,X,!0);let V=q?.url??K?.url??"";if(m0(V)){u$();return}a1(Q,V)}break}};var s$=w(()=>{o1();e();v();n$=["more-info","toggle"],b2={commands:"command",devices:"device",entities:"entity"}});var p3,l3;var r3=w(()=>{C();p3=x`
  .navbar-editor {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .navbar-editor ha-input {
    width: 100%;
  }

  .navbar-editor ha-button {
    display: flex;
    flex-direction: row;
    align-items: center;
  }

  .navbar-editor .navbar-template-toggle-button {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.5em;
    padding: 0px !important;
    border-radius: 99px;
    font-size: 0.85em;
    font-weight: 600;
    border: 0px;
    padding: 4px 8px !important;
    cursor: pointer;
  }

  .reset-overrides-button {
    white-space: nowrap;
  }

  .template-editing-actions {
    display: flex;
    gap: 8px;
    margin-bottom: 1em;
  }

  .editor-section {
    display: flex;
    flex-direction: column;
    gap: 1em;
    padding: 12px;
  }

  .editor-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
  }

  .editor-row-item {
    min-width: 0;
  }

  .editor-label {
    font-weight: 500;
  }

  .routes-container {
    display: flex;
    flex-direction: column;
    gap: 0.25em;
  }

  ha-expansion-panel h4[slot='header'],
  ha-expansion-panel h5[slot='header'],
  ha-expansion-panel h6[slot='header'] {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.7em;
    padding: 0.2em 0.5em 0.2em 0;
    min-height: 40px;
    margin: 0px !important;
    margin-left: 1em;
  }

  ha-expansion-panel h4[slot='header'] .expansion-panel-title,
  ha-expansion-panel h5[slot='header'] .expansion-panel-title,
  ha-expansion-panel h6[slot='header'] .expansion-panel-title {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    line-height: 1.25;
  }

  .expansion-panel-subtitle,
  .expansion-panel-summary {
    font-size: 0.8em;
    font-weight: 400;
    color: var(--secondary-text-color);
  }

  .expansion-panel-summary {
    white-space: nowrap;
  }

  .draggable-item-header {
    display: flex;
    align-items: center;
    gap: 0.7em;
    padding: 0.2em 0.5em 0.2em 0;
  }

  .draggable-item-header-icon {
    display: flex;
    color: var(--secondary-text-color);
  }

  .draggable-item-header-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    line-height: 1.3;
  }

  .draggable-item-header-title,
  .draggable-item-header-subtitle {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .draggable-item-header-title {
    font-weight: 500;
  }

  .draggable-item-header-subtitle {
    font-size: 0.85em;
    color: var(--secondary-text-color);
  }

  .draggable-item-header-image {
    height: 24px;
    width: 24px;
    object-fit: cover;
    border-radius: 50%;
  }

  /* Dialog to edit a shared template, above the card editor */

  .template-dialog {
    width: min(600px, 95vw);
    max-height: 90vh;
    padding: 0;
    border: none;
    border-radius: var(--ha-dialog-border-radius, 24px);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  }

  .template-dialog[open] {
    display: flex;
    flex-direction: column;
  }

  .template-dialog::backdrop {
    background: rgba(0, 0, 0, 0.4);
  }

  @media (max-width: 600px) {
    .template-dialog {
      inset: 0;
      margin: 0;
      width: 100%;
      max-width: none;
      height: 100%;
      max-height: none;
      border-radius: 0;
    }
  }

  .template-dialog-header {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 16px 12px 12px 24px;
    border-bottom: 1px solid var(--divider-color);
  }

  .template-dialog-title {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    font-size: 1.25em;
    font-weight: 500;
  }

  .template-dialog-subtitle {
    font-size: 0.65em;
    font-weight: 400;
    color: var(--secondary-text-color);
  }

  .template-dialog-body {
    flex: 1;
    overflow: auto;
    padding: 16px 24px;
  }

  .template-dialog-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding: 12px 24px 16px;
    border-top: 1px solid var(--divider-color);
  }

  .template-dialog-mode {
    margin-right: auto;
  }

  @media (max-width: 600px) {
    .template-dialog-header {
      padding-top: calc(16px + env(safe-area-inset-top));
    }

    .template-dialog-actions {
      padding-bottom: calc(16px + env(safe-area-inset-bottom));
    }
  }

  /* Template section */

  .template-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .template-save-as {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .template-save-as-actions {
    display: flex;
    gap: 8px;
  }

  /* Field shell: marks values that override the template, and ends with an
     options menu (reset, JavaScript template, documentation) */

  .field {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .field-row {
    display: flex;
    align-items: center;
    gap: 2px;
    min-width: 0;
  }

  .field-content {
    flex: 1;
    min-width: 0;
  }

  .field-content > ha-selector {
    display: block;
    width: 100%;
  }

  .field-overridden {
    padding-left: 10px;
    border-left: 3px solid var(--primary-color);
  }

  .field-menu-button,
  .field-menu-spacer {
    flex: none;
    width: 32px;
  }

  .field-menu-button {
    position: relative;
    color: var(--secondary-text-color);
    --mdc-icon-button-size: 32px;
    --ha-icon-button-size: 32px;
    --mdc-icon-size: 20px;
  }

  /* A dot on the menu button when a reset or template option is in use */
  .field-menu-button.highlighted {
    color: var(--primary-color);
  }

  .field-menu-button.highlighted::after {
    content: '';
    position: absolute;
    top: 4px;
    right: 4px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--primary-color);
    pointer-events: none;
  }

  /* Popover in the top layer, placed next to its button by the editor */
  .field-menu {
    position: fixed;
    inset: auto;
    margin: 0;
    min-width: 220px;
    padding: 4px;
    border: 1px solid var(--divider-color);
    border-radius: 10px;
    background: var(--card-background-color, #fff);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    color: var(--primary-text-color);
  }

  /* Only while open, to keep the browser hiding it when closed */
  .field-menu:popover-open {
    display: flex;
    flex-direction: column;
  }

  .field-menu-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border: none;
    border-radius: 6px;
    background: none;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.9em;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
    --mdc-icon-size: 18px;
  }

  .field-menu-item:hover,
  .field-menu-item:focus-visible {
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.05));
    outline: none;
  }

  .field-menu-item > ha-icon {
    color: var(--secondary-text-color);
  }

  .field-menu-item > span {
    flex: 1;
  }

  .field-menu-external {
    --mdc-icon-size: 14px;
  }

  .templatable-field-toggle {
    color: var(--secondary-text-color);
  }

  .templatable-field-toggle.active {
    color: var(--primary-color);
  }

  .override-chip {
    font-size: 0.75em;
    font-weight: 500;
    padding: 2px 8px;
    border-radius: 999px;
    color: var(--primary-color);
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    white-space: nowrap;
  }

  /* Groups of fields, with a caption */

  .group {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .group + .group {
    padding-top: 4px;
  }

  .group-caption {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .group-title {
    font-size: 0.8em;
    font-weight: 500;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }

  .group-helper {
    font-size: 0.85em;
    color: var(--secondary-text-color);
  }

  .group-fields {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  /* Compact switches, in a bordered list */

  .switch-list {
    display: flex;
    flex-direction: column;
    border: 1px solid var(--divider-color);
    border-radius: var(--ha-card-border-radius, 12px);
  }

  .switch-list > .field + .field {
    border-top: 1px solid var(--divider-color);
  }

  .switch-list > .field-overridden {
    padding-left: 0;
    border-left: none;
    box-shadow: inset 3px 0 0 var(--primary-color);
  }

  .switch-list .field-row {
    padding-right: 4px;
  }

  /* A switch turned into a JavaScript template */
  .switch-list .template-editor-container {
    padding: 10px 0 10px 12px;
  }

  .switch-row {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 44px;
    padding: 6px 8px 6px 12px;
    box-sizing: border-box;
    cursor: pointer;
  }

  .switch-row.disabled {
    opacity: 0.5;
    cursor: default;
  }

  .switch-row-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .switch-row-helper {
    font-size: 0.85em;
    color: var(--secondary-text-color);
  }

  .switch-row ha-switch {
    flex: none;
  }

  /* Lists inherited from the template */

  .inherited-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .inherited-list-hint,
  .editor-subsection-helper {
    font-size: 0.9em;
    color: var(--secondary-text-color);
  }

  .inherited-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 6px 4px;
    color: var(--secondary-text-color);
    border-bottom: 1px solid var(--divider-color);
  }

  .inherited-item-title {
    color: var(--primary-text-color);
  }

  .inherited-item-subtitle {
    flex: 1;
    text-align: right;
    font-size: 0.85em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .inherited-list ha-button {
    margin-top: 8px;
  }

  .inherited-list-notice {
    display: block;
  }

  .editor-subsection {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-top: 8px;
  }

  /* Route and player actions */

  .add-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
  }

  .add-actions-label {
    font-size: 0.9em;
    color: var(--secondary-text-color);
    margin-right: 4px;
  }

  .draggable-item-editor {
    display: flex;
    flex-direction: column;
    gap: 1em;
    background: var(--primary-background-color);
    border-radius: 8px;
    padding: 1em 1.2em 1.2em 1.2em;
    margin: 1em 0em;
  }

  .popup-controls {
    display: flex;
    gap: 0.5em;
    margin-bottom: 1em;
  }

  .editor-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1em;
  }

  .editor-divider {
    margin: 0;
    border: none;
    border-top: 1px solid var(--divider-color);
    height: 1px;
    background: none;
  }

  .add-popup-btn {
    margin-top: 1em;
  }

  .template-editor-container {
    display: flex;
    flex-direction: column;
    gap: 0.3em;
    margin-bottom: 0.7em;
  }

  .template-editor-helper {
    font-size: 0.93em;
    color: var(--secondary-text-color, #888);
  }

  /* Segmented control */

  .segmented {
    display: flex;
    padding: 3px;
    gap: 3px;
    border-radius: 10px;
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.05));
  }

  .segmented-option {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 36px;
    padding: 4px 8px;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.9em;
    cursor: pointer;
    --mdc-icon-size: 18px;
  }

  .segmented-option.active {
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font-weight: 500;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
  }

  .segmented-option:focus-visible {
    outline: 2px solid var(--primary-color);
  }

  .segmented-badge {
    min-width: 18px;
    padding: 0 5px;
    border-radius: 999px;
    font-size: 0.75em;
    line-height: 18px;
    color: var(--primary-color);
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
  }

  /* Route and popup item rows */

  .item-list {
    display: flex;
    flex-direction: column;
    border: 1px solid var(--divider-color);
    border-radius: var(--ha-card-border-radius, 12px);
    overflow: hidden;
  }

  .item-list:empty {
    display: none;
  }

  .item-row {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 52px;
    padding: 0 8px 0 4px;
    cursor: pointer;
    outline: none;
  }

  .item-row + .item-row {
    border-top: 1px solid var(--divider-color);
  }

  .item-row:hover,
  .item-row:focus-visible {
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
  }

  .item-row.drop-before {
    box-shadow: inset 0 2px 0 var(--primary-color);
  }

  .item-row.drop-after {
    box-shadow: inset 0 -2px 0 var(--primary-color);
  }

  .item-row .drag-handle {
    margin-right: 0;
    padding: 8px 2px;
  }

  .item-row-icon {
    display: flex;
  }

  .item-row-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    line-height: 1.3;
  }

  .item-row-title,
  .item-row-subtitle {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .item-row-subtitle {
    font-size: 0.85em;
    color: var(--secondary-text-color);
  }

  .item-row-chevron {
    color: var(--secondary-text-color);
  }

  /* Route and popup item view */

  .item-view-header {
    display: flex;
    align-items: center;
    gap: 4px;
    padding-bottom: 4px;
    border-bottom: 1px solid var(--divider-color);
  }

  .item-view-title {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    font-size: 1.1em;
    font-weight: 500;
  }

  .item-view-subtitle {
    font-size: 0.8em;
    font-weight: 400;
    color: var(--secondary-text-color);
  }

  .action-inline,
  .popup-items {
    display: flex;
    flex-direction: column;
    gap: 1em;
  }

  .popup-items-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  /* Custom Editor inputs */

  .editor-select-field {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .editor-select {
    cursor: pointer;
    width: 100%;
    box-sizing: border-box;
    min-height: 48px;
    padding: 10px 12px;
    padding-right: 32px;
    border-radius: var(--ha-border-radius-sm, 4px); /* TODO JLAQ: review this variable */
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.14));
    background: var(--input-fill-color, var(--card-background-color, #fff));
    color: var(--primary-text-color, #000);
    outline: none;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;

    /* Remove default dropdown arrow */
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;

    /* Add our own dropdown icon */
    background-image: linear-gradient(
      135deg,
      transparent 50%,
      var(--secondary-text-color, #666) 50%
    );
    background-position: right 12px center;
    background-repeat: no-repeat;
    background-size: 8px 6px;
  }

  .editor-select:hover:not(:disabled) {
    border-color: color-mix(
      in srgb,
      var(--primary-color, #03a9f4) 40%,
      var(--divider-color, rgba(0, 0, 0, 0.14))
    );
    background-color: color-mix(
      in srgb,
      var(--primary-color, #03a9f4) 4%,
      var(--input-fill-color, var(--card-background-color, #fff))
    );
  }

  .editor-select:focus {
    border-color: var(--primary-color, #03a9f4);
    box-shadow: 0 0 0 1px
      color-mix(in srgb, var(--primary-color, #03a9f4) 30%, transparent);
  }

  .editor-select:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .editor-select-helper {
    font-size: 0.9em;
    color: var(--secondary-text-color, #666);
  }

  /* Custom Tabs Styles */

  .editor-tab-nav {
    margin-bottom: 0.25em;
    display: flex;
    background: var(--card-background-color, #fff);
    border-radius: 8px;
    border: 1px solid var(--divider-color, #e0e0e0);
  }

  .editor-tab-button {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 6px 8px;
    border: none;
    background: transparent;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: 12px;
    font-weight: 600;
    color: var(--secondary-text-color, #666);
    position: relative;
    overflow: hidden;
  }

  .editor-tab-button:hover {
    background: color-mix(
      in srgb,
      var(--primary-color, #03a9f4) 10%,
      transparent
    );
  }

  .editor-tab-button.active {
    background: var(--primary-color, #03a9f4);
    color: white;
  }

  .editor-tab-button ha-icon {
    --mdc-icon-size: 18px;
  }

  .loader-container {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 60px;
  }

  .loader {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: inline-block;
    border: 2px solid transparent;
    border-top: 4px solid var(--primary-color, #03a9f4);
    box-sizing: border-box;
    animation: rotation 1s linear infinite;
  }

  @keyframes rotation {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`,l3=x`
  .draggable-item {
    border: 1.5px dashed transparent;
    border-radius: 8px;
    transition:
      border-color 0.2s,
      background 0.2s;
    background: none;
    position: relative;
  }

  .draggable-item.drag-over {
    border-color: var(--primary-color, #03a9f4);
    background: rgba(3, 169, 244, 0.08);
  }

  .draggable-item.dragging {
    opacity: 0.6;
    background: #eee;
    z-index: 2;
  }

  .drag-handle {
    cursor: grab;
    margin-right: 8px;
    color: var(--secondary-text-color);
    vertical-align: middle;
    display: inline-flex;
    align-items: center;
  }

  .delete-btn {
    color: var(--secondary-text-color);
  }

  .delete-btn:hover {
    color: var(--error-color, #db4437);
  }
`});var O5,_5,C5,E5,v5,b5,T5,n3=()=>{return x`
    ${O5}
    ${_5}
    ${C5}
    ${E5}
    ${v5}
    ${b5}
    ${T5}
  `},s3=()=>{return x`
    ${p3}
    ${l3}
  `};var V1=w(()=>{C();r3();O5=x`
  :host {
    /* Sizes */
    --inavbar-border-radius: 999px;
    /* Measured on the system tab bar: 62px tall, routes 12px from its ends */
    --inavbar-bar-padding: 4px;
    --inavbar-bar-end-padding: 12px;
    --inavbar-route-height: 54px;
    --inavbar-route-width: 76px;
    --inavbar-badge-icon-size: 12px;
    --inavbar-badge-size: 18px;
    --inavbar-route-icon-size: 27px;
    --inavbar-route-image-size: 28px;
    --inavbar-label-font-size: 10px;
    --inavbar-mobile-inset: 21px;
    --inavbar-detached-gap: 8px;
    /* Buttons next to the bar: smaller than it, to leave the width to the tabs */
    --inavbar-detached-size: 48px;
    --inavbar-detached-icon-size: 22px;
    --inavbar-mobile-max-width: 480px;

    /* Typography: San Francisco on Apple devices, the theme font elsewhere */
    --inavbar-font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text",
      var(--ha-font-family-body, Roboto), system-ui, sans-serif;

    /* Colors */
    --inavbar-background-color: var(--card-background-color, #fff);
    --inavbar-primary-color: var(--primary-color);
    --inavbar-text-color: var(--primary-text-color);
    --inavbar-badge-color: #ff3b30;

    /* Liquid Glass material */
    --inavbar-glass-blur: 4px;
    --inavbar-glass-saturation: 180%;
    --inavbar-glass-opacity: 46%;
    --inavbar-glass-tint: color-mix(
      in srgb,
      var(--inavbar-background-color) var(--inavbar-glass-opacity),
      transparent
    );
    --inavbar-glass-filter: blur(var(--inavbar-glass-blur))
      saturate(var(--inavbar-glass-saturation));
    /* Specular rim: bright where the light hits, faint on the sides */
    --inavbar-glass-rim-strong: rgba(255, 255, 255, 0.95);
    --inavbar-glass-rim-soft: rgba(255, 255, 255, 0.18);
    --inavbar-glass-inner-glow: rgba(255, 255, 255, 0.22);
    --inavbar-glass-edge: rgba(0, 0, 0, 0.05);
    --inavbar-glass-specular-opacity: 0.95;

    /* Selection lens: a flat capsule at rest, clear glass while lifted */
    --inavbar-lens-color: color-mix(
      in srgb,
      var(--inavbar-text-color) 10%,
      transparent
    );
    /* Darkening of what is under the resting lens: none in light mode */
    --inavbar-lens-dim: 1;
    --inavbar-lens-contrast: 1;
    /* Lifted, it is a swelling of the bar itself: the same glass, catching
       slightly more light */
    --inavbar-lens-lifted-color: rgba(255, 255, 255, 0.16);
    --inavbar-lens-lifted-shadow: 0 6px 22px rgba(0, 0, 0, 0.16);

    /* Box shadow configuration */
    --inavbar-box-shadow: 0 10px 36px rgba(0, 0, 0, 0.13),
      0 2px 6px rgba(0, 0, 0, 0.06);
    --inavbar-box-shadow-desktop: var(--inavbar-box-shadow);
    --inavbar-box-shadow-mobile-floating: var(--inavbar-box-shadow);

    /* Controls the left margin of the navbar when in desktop mode (the width of HA sidebar) */
    --inavbar-left-margin: var(--ha-sidebar-width, var(--mdc-drawer-width, 0px));

    /* Horizontal center of the dashboard view, after the sidebar and auto padding */
    --inavbar-view-center: calc(
      50% +
        (
          var(--inavbar-left-margin, 0px) +
            var(--inavbar-view-padding-left, 0px) -
            var(--inavbar-view-padding-right, 0px)
        ) / 2
    );

    /* Controls the edge inset of the navbar when in desktop mode (the width of HA sidebar) */
    --inavbar-edge-inset: 16px;

    /* Z index configuration */
    --inavbar-z-index: 3;
    --inavbar-media-player-z-index: 4;
    --inavbar-popup-backdrop-z-index: 900;
    --inavbar-popup-z-index: 901;
  }

  /* Dark themes: darker glass, dimmer highlights, deeper shadows */
  :host([dark]) {
    --inavbar-text-color: #f9f9f9;
    /* Neutral grey that lifts dark content and dims bright content */
    --inavbar-glass-tint: rgba(78, 78, 80, 0.4);
    --inavbar-glass-saturation: 220%;
    --inavbar-glass-rim-strong: rgba(255, 255, 255, 0.2);
    --inavbar-glass-rim-soft: rgba(255, 255, 255, 0.04);
    --inavbar-glass-inner-glow: transparent;
    --inavbar-glass-edge: transparent;
    --inavbar-glass-specular-opacity: 1;
    /* The selected capsule darkens the bar under it instead of covering it,
       as measured on the system tab bar: 86% of it, less 7% of white */
    --inavbar-lens-color: transparent;
    --inavbar-lens-dim: 0.754;
    --inavbar-lens-contrast: 1.14;
    --inavbar-lens-lifted-color: rgba(255, 255, 255, 0.02);
    --inavbar-lens-lifted-shadow: 0 6px 22px rgba(0, 0, 0, 0.4);
    --inavbar-box-shadow: 0 10px 36px rgba(0, 0, 0, 0.4),
      0 2px 6px rgba(0, 0, 0, 0.2);
  }

  /*
   * Real refraction: the compositor bends the backdrop through ray traced
   * displacement maps, so the glass is kept clearer to let it show
   */
  :host([refraction]) {
    --inavbar-glass-opacity: 42%;
    --inavbar-lens-refraction: url(#navbar-glass-lens);
  }

  /* Only the bar: the other glass surfaces keep their blur */
  :host([refraction]) .glass {
    -webkit-backdrop-filter: url(#navbar-glass-bar);
    backdrop-filter: url(#navbar-glass-bar);
  }

  .glass-filters {
    position: absolute;
    pointer-events: none;
  }

  /* Without backdrop blur the glass has to carry the contrast on its own */
  @supports not (
    (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))
  ) {
    :host {
      --inavbar-glass-opacity: 94%;
    }
  }

  @media (prefers-reduced-transparency: reduce) {
    :host {
      --inavbar-glass-opacity: 96%;
      --inavbar-glass-filter: none;
    }

    :host([dark]) {
      --inavbar-lens-color: rgba(0, 0, 0, 0.68);
      --inavbar-lens-dim: 1;
      --inavbar-lens-contrast: 1;
    }
  }
`,_5=x`
  .glass,
  .media-player,
  .detached-route,
  .popup-item .button {
    background: var(--inavbar-glass-tint);
    -webkit-backdrop-filter: var(--inavbar-glass-filter);
    backdrop-filter: var(--inavbar-glass-filter);
    border: none;
    box-shadow:
      var(--inavbar-box-shadow),
      inset 0 0 0 0.5px var(--inavbar-glass-edge),
      inset 0 0 14px 0 var(--inavbar-glass-inner-glow);
  }

  /* Specular rim, drawn as a gradient ring */
  .glass::after,
  .media-player::after,
  .detached-route::after,
  .popup-item .button::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1px;
    pointer-events: none;
    /* Lit from above: the top edge catches the light, the sides fade out */
    background: linear-gradient(
      180deg,
      var(--inavbar-glass-rim-strong) 0%,
      var(--inavbar-glass-rim-soft) 30%,
      transparent 62%,
      var(--inavbar-glass-rim-soft) 100%
    );
    -webkit-mask:
      linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask:
      linear-gradient(#000 0 0) content-box exclude,
      linear-gradient(#000 0 0);
  }
`,C5=x`
  .navbar {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 100%;
    position: fixed;
    gap: 10px;
    left: 0;
    right: 0;
    bottom: 0;
    top: unset;
    z-index: var(--inavbar-z-index);
    font-family: var(--inavbar-font-family);
    /* Only the bar itself takes input, the dashboard stays reachable around it */
    pointer-events: none;
  }

  .navbar > * {
    pointer-events: auto;
  }

  .inavbar-card {
    position: relative;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: stretch;
    flex: 1 1 auto;
    min-width: 0;
    margin: 0;
    padding: 0;
    overflow: visible;
    background: none;
    border: none;
    border-radius: var(--inavbar-border-radius);
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    color: var(--inavbar-text-color);
  }

  /* The bar, and the detached routes next to it */
  .navbar-row {
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: var(--inavbar-detached-gap);
    width: 100%;
    margin: 0 auto;
    pointer-events: none;
  }

  .navbar-row > * {
    pointer-events: auto;
  }

  /* Round glass button for a route that is not a tab */
  .detached-route {
    box-sizing: border-box;
    position: relative;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--inavbar-detached-size);
    height: var(--inavbar-detached-size);
    --inavbar-route-icon-size: var(--inavbar-detached-icon-size);
    --inavbar-route-image-size: var(--inavbar-detached-icon-size);
    border-radius: 999px;
    cursor: pointer;
    color: var(--inavbar-text-color);
    --icon-primary-color: var(--inavbar-text-color);
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    -webkit-tap-highlight-color: transparent;
    transition:
      transform 0.45s cubic-bezier(0.3, 1.5, 0.5, 1),
      filter 0.2s ease;
  }

  .detached-route.active {
    color: var(--inavbar-primary-color);
    --icon-primary-color: var(--inavbar-primary-color);
  }

  .detached-route:active {
    transform: scale(1.1);
    filter: brightness(1.25);
  }

  @media (hover: hover) {
    .detached-route:hover {
      filter: brightness(1.15);
    }
  }

  /* Bar material, kept apart from the routes so the lens can sit in between */
  .glass {
    position: absolute;
    inset: 0;
    /* Not inherited: slotted children inherit from the slot, not from ha-card */
    border-radius: var(--inavbar-border-radius);
    pointer-events: none;
  }

  /* Edit mode styles */
  .navbar.edit-mode {
    position: relative !important;
    flex-direction: column !important;
    left: unset !important;
    right: unset !important;
    bottom: unset !important;
    width: auto !important;
    top: unset !important;
    transform: none !important;
    padding: 0 !important;
  }

  .navbar.edit-mode .navbar-row {
    width: 100% !important;
    flex-direction: row !important;
    margin: 0 auto !important;
  }

  .navbar.edit-mode :is(.routes, .tint) {
    flex-direction: row !important;
  }

  /* Mobile floating style: a capsule inset from the edges of the screen */
  .navbar.mobile.floating {
    padding: 0 var(--inavbar-mobile-inset);
  }

  /* Wider than the usual limit when there are more routes than fit in it */
  .navbar.mobile.floating .navbar-row {
    max-width: max(
      var(--inavbar-mobile-max-width),
      calc(
        var(--inavbar-tab-count, 0) * var(--inavbar-route-width) +
          var(--inavbar-bar-end-padding) * 2 +
          var(--inavbar-detached-count, 0) *
          (var(--inavbar-detached-size) + var(--inavbar-detached-gap))
      )
    );
    margin-bottom: var(--inavbar-mobile-inset);
  }

  /* Mobile docked style: full width glass attached to the bottom edge */
  .inavbar-card.mobile:not(.floating) {
    --inavbar-border-radius: 0px;
  }

  /* On a wide screen its routes stay together instead of spreading out */
  .inavbar-card.mobile:not(.floating) :is(.routes, .tint) {
    justify-content: center;
  }

  .inavbar-card.mobile:not(.floating) :is(.route, .tint-route) {
    max-width: calc(var(--inavbar-route-width) + 24px);
  }

  /* Routes too narrow for their labels show their icons only */
  .inavbar-card[compact] .label {
    display: none;
  }

  /* Safe area: padding for "docked", margin for "floating" */
  .navbar.mobile.safe-area:not(.floating) :is(.routes, .tint) {
    padding-bottom: calc(
      var(--inavbar-bar-padding) + var(--safe-area-inset-bottom, 0px)
    );
  }

  /* Desktop mode styles */
  .navbar.desktop {
    width: auto;
    justify-content: space-evenly;
  }

  .navbar.desktop .navbar-row {
    width: auto;
  }

  .navbar.desktop:is(.left, .right) .navbar-row {
    flex-direction: column;
  }

  .navbar.desktop.docked:is(.bottom, .top) .navbar-row {
    width: 100%;
  }

  .navbar.desktop.docked:is(.left, .right) .navbar-row {
    height: 100%;
  }

  .inavbar-card.desktop {
    width: auto;
  }

  .navbar.desktop.bottom {
    flex-direction: column;
    top: unset;
    right: unset;
    bottom: var(--inavbar-edge-inset);
    left: var(--inavbar-view-center);
    transform: translate(-50%, 0);
  }

  .navbar.desktop.top {
    flex-direction: column;
    bottom: unset;
    right: unset;
    top: var(--inavbar-edge-inset);
    left: var(--inavbar-view-center);
    transform: translate(-50%, 0);
  }

  .navbar.desktop.left {
    flex-direction: row-reverse;
    left: calc(var(--inavbar-left-margin, 0px) + var(--inavbar-edge-inset));
    right: unset;
    bottom: unset;
    top: 50%;
    transform: translate(0, -50%);
  }

  .navbar.desktop.right {
    flex-direction: row;
    right: var(--inavbar-edge-inset);
    left: unset;
    bottom: unset;
    top: 50%;
    transform: translate(0, -50%);
  }

  .inavbar-card.desktop:is(.left, .right) :is(.routes, .tint) {
    flex-direction: column;
  }

  /* Vertical bars: corners concentric with the lens instead of a full capsule */
  .inavbar-card.desktop:is(.left, .right) {
    --inavbar-border-radius: calc(
      var(--inavbar-route-height) / 2 + var(--inavbar-bar-padding)
    );
  }

  /* Desktop docked mode styles */
  .inavbar-card.desktop.docked {
    --inavbar-border-radius: 0px;
  }

  .inavbar-card.desktop.docked :is(.routes, .tint) {
    justify-content: center;
  }

  .navbar.desktop.docked.bottom {
    bottom: 0px;
    left: var(--inavbar-left-margin, 0px);
    right: 0px;
    width: auto;
    transform: none;
  }

  .inavbar-card.desktop.docked:is(.bottom, .top) {
    width: 100%;
  }

  .navbar.desktop.docked.top {
    top: 0px;
    left: var(--inavbar-left-margin, 0px);
    right: 0px;
    width: auto;
    transform: none;
  }

  .navbar.desktop.docked.left {
    left: var(--inavbar-left-margin, 0px);
    top: 0px;
    bottom: 0px;
    height: 100%;
    width: auto;
    transform: none;
  }

  .inavbar-card.desktop.docked:is(.left, .right) {
    height: 100%;
  }

  .navbar.desktop.docked.right {
    right: 0px;
    top: 0px;
    bottom: 0px;
    height: 100%;
    width: auto;
    transform: none;
  }
`,E5=x`
  .media-player.error {
    padding: 0px !important;
  }

  .media-player.error ha-alert {
    width: 100%;
  }

  /* Glass capsule above the bar, like a tab bar accessory */
  .media-player {
    cursor: pointer;
    box-sizing: border-box;
    width: 100%;
    max-width: var(--inavbar-mobile-max-width);
    margin: 0 auto;
    overflow: hidden;
    position: relative;
    border-radius: min(var(--inavbar-border-radius), 30px);
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 8px 10px;
    gap: 8px;
    color: var(--inavbar-text-color);
    font-family: var(--inavbar-font-family);
  }

  :is(.media-player, .media-player-carousel).mobile {
    border: none;
    align-self: center;
  }

  .media-player.desktop {
    width: 100%;
    max-width: 400px;
  }

  /* Center media player when inside navbar (wider than max-width) */
  :is(.media-player, .media-player-carousel).desktop:not(.position-absolute) {
    align-self: center;
  }

  :is(.media-player, .media-player-carousel).desktop.position-absolute {
    position: fixed;
    width: 400px;
    z-index: var(--inavbar-media-player-z-index);
  }

  :is(.media-player, .media-player-carousel).desktop.position-absolute.top-left {
    left: var(--inavbar-edge-inset);
    top: calc(var(--header-height) + var(--inavbar-edge-inset));
  }
  :is(.media-player, .media-player-carousel).desktop.position-absolute.top-center {
    left: var(--inavbar-view-center);
    top: calc(var(--header-height) + var(--inavbar-edge-inset));
    transform: translateX(-50%);
  }
  :is(.media-player, .media-player-carousel).desktop.position-absolute.top-right {
    right: var(--inavbar-edge-inset);
    top: calc(var(--header-height) + var(--inavbar-edge-inset));
  }
  :is(.media-player, .media-player-carousel).desktop.position-absolute.bottom-left {
    left: calc(var(--inavbar-left-margin, 0px) + var(--inavbar-edge-inset));
    bottom: var(--inavbar-edge-inset);
  }
  :is(.media-player, .media-player-carousel).desktop.position-absolute.bottom-center {
    left: var(--inavbar-view-center);
    bottom: var(--inavbar-edge-inset);
    transform: translateX(-50%);
  }
  :is(.media-player, .media-player-carousel).desktop.position-absolute.bottom-right {
    right: var(--inavbar-edge-inset);
    bottom: var(--inavbar-edge-inset);
  }

  .media-player .media-player-bg {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    filter: blur(20px);
    opacity: 0.3;
    z-index: 0;
  }

  .media-player > :not(.media-player-bg, .media-player-progress-bar) {
    position: relative;
  }

  .media-player .media-player-image {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    object-fit: cover;
    margin-left: 4px;
  }

  .media-player .media-player-icon-fallback {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: color-mix(
      in srgb,
      var(--inavbar-text-color) 12%,
      transparent
    );
  }

  .media-player .media-player-info {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }

  .media-player .media-player-title {
    font-size: 14px;
    font-weight: 600;
    letter-spacing: -0.15px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
  }

  .media-player .media-player-artist {
    font-size: 12px;
    color: var(--secondary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .media-player .media-player-button {
  }

  .media-player .media-player-button.media-player-button-play-pause {
  }

  /* Thin track inset from the rounded ends of the capsule */
  .media-player .media-player-progress-bar {
    position: absolute;
    bottom: 3px;
    left: 26px;
    right: 26px;
    height: 2px;
    border-radius: 1px;
    overflow: hidden;
    background: color-mix(in srgb, var(--inavbar-text-color) 10%, transparent);
  }

  .media-player .media-player-progress-bar-fill {
    background-color: var(--inavbar-primary-color);
    height: 100%;
    transform: scaleX(var(--progress));
    transform-origin: left;
  }

  .media-player .media-player-progress-bar-fill.playing {
    animation: navbar-media-player-progress linear forwards;
  }

  @keyframes navbar-media-player-progress {
    to {
      transform: scaleX(1);
    }
  }

  /* Media player carousel */

  .media-player-carousel {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    max-width: var(--inavbar-mobile-max-width);
    margin: 0 auto;
    border: none;
  }

  .media-player-carousel.desktop {
    width: 100%;
    max-width: 400px;
  }

  .media-player-viewport {
    width: 100%;
    overflow: hidden;
    touch-action: pan-y;
    user-select: none;
    border-radius: min(var(--inavbar-border-radius), 30px);
  }

  .media-player-track {
    display: flex;
    gap: 12px;
    will-change: transform;
  }

  .media-player-carousel .media-player {
    flex: 0 0 100%;
    min-width: 0;
    width: 100%;
    border: none;
  }

  .media-player-dots {
    display: flex;
    justify-content: center;
    gap: 6px;
    padding-top: 6px;
  }

  .media-player-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--disabled-color);
    transition: background 0.2s, transform 0.2s;
  }

  .media-player-dot.active {
    background: var(--inavbar-primary-color);
    transform: scale(1.1);
  }
`,v5=x`
  /* The routes and their tinted copy share one layout, so they overlap exactly */
  :is(.routes, .tint) {
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: stretch;
    padding: var(--inavbar-bar-padding) var(--inavbar-bar-end-padding);
  }

  /* Vertical bars: the lens does not reach past its route, so the ends are
     padded like the sides and the lens stays concentric with the corners */
  .inavbar-card.desktop:is(.left, .right) :is(.routes, .tint) {
    padding: var(--inavbar-bar-padding);
  }

  .routes {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    border-radius: var(--inavbar-border-radius);
    /* Dragging across the bar moves the lens instead of scrolling the page */
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    -webkit-tap-highlight-color: transparent;
  }

  /* Selected look of every route, only visible through the lens */
  .tint {
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
    clip-path: inset(50%);
  }

  /*
   * Rim light drawn from the shape of the glass: bright where the rim faces
   * the light, fading along the edge. Replaces the gradient ring.
   */
  .glass.specular::after,
  .detached-route.specular::after,
  .lens.specular::after {
    padding: 0;
    -webkit-mask: none;
    mask: none;
    background: var(--inavbar-glass-specular) center / 100% 100% no-repeat;
    opacity: var(--inavbar-glass-specular-opacity);
  }

  .lens.specular::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    /* As bright as the lens is glass: it fades in and out with it, it is
       not switched on and off */
    opacity: calc(
      var(--inavbar-glass-specular-opacity) * var(--inavbar-lens-lift)
    );
  }

  /* Routes are cut away under the lens, where their tinted copy is drawn */
  .route-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1px;
    align-self: stretch;
    flex: 1 1 auto;
    min-width: 0;
    min-height: 0;
  }

  /* Selection lens */
  .lens {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 0;
    /* The outline is set as a clip path, and the corners along with it */
    border-radius: 30%;
    pointer-events: none;
    /* 0 at rest, 1 when it is lifted glass: set as the lens moves, so it
       turns from one into the other gradually */
    --inavbar-lens-lift: 0;
    --inavbar-lens-rest: calc(1 - var(--inavbar-lens-lift));
    --inavbar-lens-rest-filter: brightness(
        calc(1 - (1 - var(--inavbar-lens-dim)) * var(--inavbar-lens-rest))
      )
      contrast(
        calc(1 + (var(--inavbar-lens-contrast) - 1) * var(--inavbar-lens-rest))
      );
    background:
      linear-gradient(
        color-mix(
          in srgb,
          var(--inavbar-lens-color) calc(var(--inavbar-lens-rest) * 100%),
          transparent
        )
        0 0
      ),
      linear-gradient(
        color-mix(
          in srgb,
          var(--inavbar-lens-lifted-color) calc(var(--inavbar-lens-lift) * 100%),
          transparent
        )
        0 0
      );
    /* Blurs and saturates like the bar as it turns to glass. One list of
       filters for both states, so nothing is swapped on the way */
    --inavbar-lens-glass-filter: blur(
        calc(var(--inavbar-glass-blur) * var(--inavbar-lens-lift))
      )
      saturate(
        calc(
          100% + (var(--inavbar-glass-saturation) - 100%) *
            var(--inavbar-lens-lift)
        )
      );
    -webkit-backdrop-filter: var(--inavbar-lens-glass-filter)
      var(--inavbar-lens-rest-filter);
    backdrop-filter: var(--inavbar-lens-glass-filter)
      var(--inavbar-lens-rest-filter);
    will-change: transform, width, height;
    transition: opacity 0.2s ease;
  }

  .lens.hidden {
    opacity: 0;
  }

  /* Rim and inner glow of the glass, fading in and out with it. Where the
     rim light can be drawn, it replaces the rim made of shadows */
  .lens::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    opacity: var(--inavbar-lens-lift);
    box-shadow:
      inset 0 0 0 0.5px var(--inavbar-glass-rim-soft),
      inset 1.5px 1.5px 1px -1px var(--inavbar-glass-rim-strong),
      inset -1.5px -1.5px 1px -1px var(--inavbar-glass-rim-strong),
      inset 0 0 16px 0 var(--inavbar-glass-inner-glow);
  }

  .lens.specular::before {
    box-shadow: inset 0 0 14px 0 var(--inavbar-glass-inner-glow);
  }

  /* Real refraction, where the browser can bend the backdrop */
  :host([refraction]) .lens.lifted {
    backdrop-filter: var(--inavbar-lens-refraction)
      var(--inavbar-lens-rest-filter);
  }

  :is(.route, .tint-route) {
    box-sizing: border-box;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1px;
    flex: 1 1 0;
    min-width: 0;
    height: var(--inavbar-route-height);
    border-radius: 999px;
    text-decoration: none;
    color: var(--inavbar-text-color);
    --icon-primary-color: var(--inavbar-text-color);
  }

  .route {
    z-index: 1;
    cursor: pointer;
  }

  .tint-route {
    color: var(--inavbar-primary-color);
    --icon-primary-color: var(--inavbar-primary-color);
  }

  /* Pointer hover: the route swells slightly. No highlight is drawn behind
     it, which would crowd the selected capsule next to it */
  @media (hover: hover) {
    .route:not(.active) .route-content > * {
      transition: transform 0.35s cubic-bezier(0.3, 1.5, 0.5, 1);
    }

    .route:not(.active)[hovered] .route-content > * {
      transform: scale(1.08);
    }

    /* The lens takes over while the bar is pressed */
    .inavbar-card[pressed] .route[hovered] .route-content > * {
      transform: none;
    }
  }

  /* Icon box */
  .button {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-width: var(--inavbar-route-icon-size);
    height: var(--inavbar-route-icon-size);
  }

  /* Icon and Image styling */
  .icon {
    display: flex;
    --mdc-icon-size: var(--inavbar-route-icon-size);
  }

  .image {
    width: var(--inavbar-route-image-size);
    height: var(--inavbar-route-image-size);
    object-fit: contain;
  }

  .image.active {
  }

  /* Label styling */
  .label {
    box-sizing: border-box;
    max-width: 100%;
    padding: 0 2px;
    text-align: center;
    font-size: var(--inavbar-label-font-size);
    line-height: 12px;
    font-weight: 500;
    letter-spacing: -0.05px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Badge styling */
  .badge {
    position: absolute;
    top: -2px;
    left: calc(100% - 8px);
    border-radius: 999px;
    width: 10px;
    height: 10px;
    box-sizing: border-box;
  }
  .badge.with-counter {
    display: flex;
    justify-content: center;
    align-items: center;
    top: -5px;
    left: calc(100% - 10px);
    height: var(--inavbar-badge-size);
    width: auto !important;
    min-width: var(--inavbar-badge-size);
    padding: 0px 5px;
    font-weight: 600;
    font-size: 12px;
    line-height: 12px;
    font-variant-numeric: tabular-nums;
  }
  .badge.with-icon {
    display: flex;
    justify-content: center;
    align-items: center;
    top: -5px;
    left: calc(100% - 10px);
    width: var(--inavbar-badge-size);
    height: var(--inavbar-badge-size);
    line-height: 0;
  }
  .badge-icon {
    --icon-primary-color: currentColor;
    --mdc-icon-size: var(--inavbar-badge-icon-size);
  }

  /* Desktop mode styles: routes keep a fixed size */
  .desktop :is(.route, .tint-route) {
    flex: none;
    min-width: var(--inavbar-route-width);
    padding: 0 12px;
  }
`,b5=x`
  /****************************************/
  /* Backdrop */
  /****************************************/
  .navbar-popup-backdrop {
    position: fixed;
    background: rgba(0, 0, 0, 0.18);
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    opacity: 0;
    z-index: var(--inavbar-popup-backdrop-z-index);
    transition: opacity 0.25s ease;
  }

  .navbar-popup-backdrop.visible {
    opacity: 1;
  }

  /****************************************/
  /* Main popup container */
  /****************************************/
  .navbar-popup {
    pointer-events: none;
    position: fixed;
    opacity: 0;
    padding: 6px;
    gap: 10px;
    z-index: var(--inavbar-popup-z-index);
    font-family: var(--inavbar-font-family);

    display: flex;
    justify-content: center;

    transition: all 0.2s ease;
    transform-origin: bottom left;
  }

  .navbar-popup.open-up {
    flex-direction: column-reverse;
    margin-bottom: 32px;
    transform: translate(0, -100%);
  }

  .navbar-popup.open-bottom {
    flex-direction: column;
    margin-top: 32px;
  }

  .navbar-popup.open-right {
    flex-direction: row;
    margin-left: 32px;
  }

  .navbar-popup.open-right.popuplabelbackground {
    gap: 24px;
  }

  .navbar-popup.open-left {
    flex-direction: row-reverse;
    margin-right: 32px;
  }

  .navbar-popup.open-left.popuplabelbackground {
    gap: 24px;
  }

  .navbar-popup.label-right {
    align-items: flex-start;
  }

  .navbar-popup.label-left {
    align-items: flex-end;
  }

  .navbar-popup.visible {
    opacity: 1;
  }

  .navbar-popup.popuplabelbackground {
    padding-left: 0px;
  }

  /****************************************/
  /* Popup item styles */
  /****************************************/

  .popup-item {
    pointer-events: auto;
    cursor: pointer;
    color: var(--inavbar-text-color);
    --icon-primary-color: var(--inavbar-text-color);
    display: flex;
    flex-direction: row-reverse;
    width: fit-content;
    height: fit-content;
    gap: 8px;
    align-items: center;
    -webkit-tap-highlight-color: transparent;

    opacity: 0;
    transform: translateY(10px) scale(0.9);
    transition:
      opacity 0.25s ease,
      transform 0.45s cubic-bezier(0.3, 1.4, 0.5, 1);
  }

  .navbar-popup.visible .popup-item {
    opacity: 1;
    transform: translateY(0) scale(1);
    transition-delay: calc(var(--index) * var(--popup-item-stagger-step, 0.05s));
  }

  .popup-item.label-bottom {
    flex-direction: column;
    max-width: 80px;
  }

  .popup-item.label-left {
    flex-direction: row-reverse;
  }

  .popup-item.label-right {
    flex-direction: row;
  }

  .popup-item .label {
    font-size: 13px;
    line-height: 16px;
    font-weight: 500;
  }

  .popup-item.label-left .label {
    text-align: end;
  }

  .popup-item.label-right .label {
    text-align: start;
  }

  /* Glass buttons */
  .popup-item .button {
    box-sizing: border-box;
    width: 50px;
    height: 50px;
    border-radius: 999px;
    --inavbar-route-icon-size: 24px;
    transition: transform 0.3s cubic-bezier(0.3, 1.5, 0.5, 1);
  }

  .popup-item:active .button {
    transform: scale(1.08);
  }

  .popup-item .button.popuplabelbackground {
    width: 100%;
    max-width: unset;
    padding-left: 14px;
    padding-right: 16px;
    flex-direction: row;
    gap: 6px;
  }

  .popup-item.active {
    color: var(--inavbar-primary-color);
    --icon-primary-color: var(--inavbar-primary-color);
  }

  .popup-item.popuplabelbackground {
    max-width: unset;
  }
`,T5=x`
  .navbar-icon-button {
    position: relative;
    flex: none;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: none;
    background: transparent;
    color: var(--inavbar-text-color, var(--primary-text-color));
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
    outline: none;
    -webkit-tap-highlight-color: transparent;
    transition:
      background-color 0.2s ease,
      transform 0.3s cubic-bezier(0.3, 1.5, 0.5, 1);
  }

  .navbar-icon-button:active {
    transform: scale(0.88);
    background-color: color-mix(in srgb, currentColor 12%, transparent);
  }

  @media (hover: hover) {
    .navbar-icon-button:hover {
      background-color: color-mix(in srgb, currentColor 8%, transparent);
    }
  }
`});function g5($){return{requested:[...$.requested],alreadyDefined:[...$.alreadyDefined],loaded:[...$.loaded],missing:[...$.missing],attemptedStrategies:[...$.attemptedStrategies]}}function u5($){let Q=$??t3,Z=new Set;for(let J of Q){let X=J.trim();if(X)Z.add(X)}return[...Z]}function d5($){return typeof $==="number"&&Number.isFinite($)&&$>0?$:1e4}function m5($){return $==="card"?"card":"targeted"}function n($,Q){let Z=Error($);if(Q!==void 0)Z.cause=Q;return Z}function P$($,Q,Z){let J,X=Promise.resolve($).catch((q)=>{throw n(`Failed while ${Z}`,q)}),Y=new Promise((q,K)=>{J=setTimeout(()=>{K(n(`Timed out while ${Z}`))},Q)});return Promise.race([X,Y]).finally(()=>{if(J!==void 0)clearTimeout(J)})}function e3(){return typeof window<"u"&&typeof document<"u"&&$2()}function $2(){return typeof customElements<"u"&&customElements!==null&&typeof customElements.get==="function"&&typeof customElements.whenDefined==="function"}function M$($){return customElements.get($)!==void 0}function B1($){return f5[$]??["config-automation"]}function c5($){let Q=new Set;for(let Z of $)for(let J of B1(Z))Q.add(J);return[...Q]}function Q2($,Q,Z){let J=$?.routes?.[Q]?.load;if(typeof J!=="function")throw n(`No load() route for ${Q} in ${Z}`);return J}async function U1($,Q,Z){if(!e3())throw n("A DOM environment is required to load Home Assistant components");await P$(customElements.whenDefined("partial-panel-resolver"),Z,"waiting for partial-panel-resolver");let J=document.createElement("partial-panel-resolver");if(!J)throw n("Failed to create partial-panel-resolver");let X={[Q]:{url_path:Q,component_name:$}},Y;if(typeof J._getRoutes==="function")Y=J._getRoutes(X);else if(typeof J._updateRoutes==="function"){J.hass={panels:X};let K=J._updateRoutes();if(K!==null&&typeof K==="object"&&"then"in K&&typeof K.then==="function")Promise.resolve(K).catch(()=>{return});Y=J.routerOptions}else throw n("partial-panel-resolver exposes neither _getRoutes() nor _updateRoutes()");let q=Q2(Y,Q,"partial-panel-resolver");await P$(q.call(Y?.routes?.[Q]),Z,`loading ${$} panel`)}function p5($){if(i0)return i0;let Q;return Q=(async()=>{await U1("config","tmp",$),await P$(customElements.whenDefined("ha-panel-config"),$,"waiting for ha-panel-config");let Z=document.createElement("ha-panel-config");if(!Z)throw n("Failed to create ha-panel-config");if(!Z.routerOptions?.routes)throw n("ha-panel-config exposes no routes");return Z.routerOptions})().catch((Z)=>{if(i0===Q)i0=void 0;throw Z}),i0=Q,Q}async function W1($,Q){let Z=await p5(Q),J=Q2(Z,$,"ha-panel-config");await P$(J.call(Z.routes?.[$]),Q,`loading ${$} route`)}function l5($){return U1("history","history",$)}function r5($){return U1("media-browser","media-browser",$)}function a3($,Q){let Z=R0.get($);if(Z)return Z;let J;return J=n5[$](Q).catch((X)=>{if(R0.get($)===J)R0.delete($);throw X}),R0.set($,J),J}function o3($,Q,Z){let J=$.filter((Y)=>!M$(Y)),X=new Set(Q);return{requested:[...$],alreadyDefined:[...Q],loaded:$.filter((Y)=>!X.has(Y)&&!J.includes(Y)),missing:J,attemptedStrategies:[...Z]}}function s5($,Q,Z){for(let[J,X]of Q)if(Z==="card"||$.some((Y)=>B1(Y).includes(J))){if(R0.get(J)===X)R0.delete(J)}}async function G1($,Q){let Z=u5($),J=[],X=$2()?Z.filter(M$):[];if(X.length===Z.length)return o3(Z,X,J);if(!e3()){let W=new Set(X),U={requested:[...Z],alreadyDefined:[...X],loaded:[],missing:Z.filter((H)=>!W.has(H)),attemptedStrategies:J};throw new L$(U,n("A DOM environment is required to load Home Assistant components"))}let Y=d5(Q?.timeoutMs),q=m5(Q?.discovery),K=new Map,V;try{for(let W of c5(Z.filter((U)=>!X.includes(U)))){if(!Z.filter((G)=>!M$(G)).some((G)=>B1(G).includes(W)))continue;J.push(W);let H=a3(W,Y);K.set(W,H),await H}if(q==="card")for(let W of h5){if(K.has(W))continue;if(Z.every(M$))break;J.push(W);let U=a3(W,Y);K.set(W,U),await U}}catch(W){V=W}let B=o3(Z,X,J);if(V!==void 0||B.missing.length>0)throw s5(B.missing,K,q),new L$(B,V);return B}var L$,t3,f5,h5,R0,i0,n5;var Z2=w(()=>{L$=class L$ extends Error{result;cause;constructor($,Q){super($.missing.length>0?`Unable to load Home Assistant components: ${$.missing.join(", ")}`:"Unable to load Home Assistant components");this.name="HaComponentsLoadError",this.result=g5($),this.cause=Q}};t3=["ha-form","ha-icon","ha-icon-button","ha-selector","ha-input","ha-entity-picker","ha-select","ha-dialog","ha-sortable","ha-svg-icon","ha-alert","ha-button"],f5={"ha-target-picker":["history"],"ha-date-range-picker":["history"],"ha-time-input":["history"],"ha-textarea":["history"],"ha-country-picker":["config-general"],"ha-currency-picker":["config-general"],"ha-language-picker":["config-general"],"ha-timezone-picker":["config-general"],"ha-map":["config-general"],"ha-entity-marker":["config-general"],"ha-select-box":["config-general"],"ha-label-picker":["config-labels"],"ha-media-player-picker":["media-browser"],"ha-tts-voice-picker":["media-browser"],"ha-media-player-browse":["media-browser"],"ha-media-browser-thumbnail":["media-browser"],"ha-media-manage-button":["media-browser"],"ha-browse-media-manual":["media-browser"],"ha-browse-media-tts":["media-browser"]},h5=["config-automation","history","config-general","config-labels","media-browser"],R0=new Map;n5={"config-automation":($)=>W1("automation",$),history:l5,"config-general":($)=>W1("general",$),"config-labels":($)=>W1("labels",$),"media-browser":r5}});var J2=w(()=>{Z2()});var i5=($,Q,Z)=>{return z`
      <ha-combo-box
        helper=${Z.helper}
        helperPersistent=${Z.helperPersistent}
        label=${Z.label}
        .items=${Z.items}
        .value=${$??Z.defaultValue??null}
        .disabled=${Z.disabled}
        .hideClearIcon=${!Z.allowEmptyValue}
        @value-changed="${(J)=>{Q(J.detail.value??null)}}" />
    `},a5=($,Q,Z)=>{let J=$??Z.defaultValue??null,X=J!==null&&J!==void 0?String(J):"";return z`
      <div class="editor-select-field">
        <label class="editor-label">${Z.label}</label>
        <select
          class="editor-select"
          .value=${X}
          ?disabled=${Z.disabled}
          @change=${(Y)=>{let q=Y.target.value;if(q===""){Q(null);return}let K=Z.items.find((V)=>String(V.value)===q);Q(K?.value??null)}}>
          ${Z.allowEmptyValue?z`<option value="">
            &ndash;
            </option>`:z``}
          ${Z.items.map((Y)=>z`<option
              value=${String(Y.value)}
              ?selected=${String(Y.value)===X}>
              ${Y.label}
            </option>`)}
        </select>
        ${Z.helper?z`<div class="editor-select-helper">
                ${Z.helper}
              </div>`:z``}
      </div>
    `},D$=($,Q,Z)=>{if(Y3("ha-combo-box"))return i5($,Q,Z);return a5($,Q,Z)};var X2=w(()=>{C();v()});var K2={};W2(K2,{InavbarCardEditor:()=>N$});var q2,x$,x0,A,a0,t5,R$=($,Q)=>`${$} ${Q}${$===1?"":"s"}`,Y2=($)=>$?.message??String($),e5=($,Q)=>{let Z=$.currentTarget.getBoundingClientRect();return $.clientY>Z.top+Z.height/2?Q+1:Q},N$;var z2=w(()=>{J2();C();y$();X2();s$();e();v();U$();V1();((J)=>{J.tap_action="tap_action";J.hold_action="hold_action";J.double_tap_action="double_tap_action"})(q2||={});x$=z`Insert valid Javascript code without [[[
  ]]].
  <a
    href="${z0.jsTemplate}"
    target="_blank"
    rel="noopener"
    >See documentation</a
  >
  for more info.`,x0=z`${x$}<br />Must
  return a <strong>boolean</strong> value`,A=z`${x$}<br />Must
  return a <strong>string</strong> value`,a0={["tap_action"]:{icon:"mdi:gesture-tap",label:"Tap action"},["hold_action"]:{icon:"mdi:gesture-tap-hold",label:"Hold action"},["double_tap_action"]:{icon:"mdi:gesture-double-tap",label:"Double tap action"}},t5=[{label:"Search",value:"search"},{label:"Entities",value:"entities"},{label:"Devices",value:"devices"},{label:"Commands",value:"commands"}];N$=class N$ extends p{constructor(){super(...arguments);this._config={routes:[]};this._loadingComponents=!1;this._templateModeByField={};this.isTemplateEditor=!1;this._templateDialog=null;this._newTemplateName="";this._showSaveAsTemplate=!1;this._openItem=null;this._appearanceDevice="desktop";this._dropTarget=null;this._fieldMenu=null;this._savingTemplate=!1}_expandedItemKey;_draggedItem;_lastClosedFieldMenu;_unsubscribeSharedTemplates;connectedCallback(){super.connectedCallback(),this._unsubscribeSharedTemplates=G$(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribeSharedTemplates?.(),this._unwatchScroll()}willUpdate($){if(super.willUpdate($),$.has("hass")&&this.hass)H$(this.hass);if(this._openItem){let{routeIndex:Q,popupIndex:Z}=this._openItem,J=this._config.routes?.[Q];if(!(Z==null?!!J:Array.isArray(J?.popup)&&!!J.popup[Z]))this._openItem=null}}firstUpdated($){super.firstUpdated($),this._templateModeByField={},this._loadingComponents=!0,G1(["ha-form","ha-icon","ha-button","ha-input","ha-switch","ha-expansion-panel","ha-code-editor","ha-alert","ha-selector","ha-icon-button"]).catch((Q)=>{console.warn("[inavbar-card] Failed to load some HA editor components",Q)}).finally(()=>{this._loadingComponents=!1})}_dispatchConfigChangedEvent(){this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config}}))}setConfig($){this._config=$}updateConfig($){this._config=j0(this._config,$),this._dispatchConfigChangedEvent()}updateConfigByKey($,Q){this._config=g0(this._config,$,Q,{allowDeletion:!0}),this._dispatchConfigChangedEvent()}addMediaPlayer=()=>{let $=this._config.media_player?.players??[],Q={entity:""};this._expandedItemKey=`media_player.players.${$.length}`,this.updateConfig({media_player:{...this._config.media_player,players:[...$,Q]}})};removeMediaPlayer=($)=>{let Q=[...this._config.media_player?.players??[]];Q.splice($,1),this.updateConfigByKey("media_player.players",Q.length===0?null:Q)};addRouteOrPopup=($)=>{let Q=[...this._config.routes??[]],Z={icon:"mdi:alert-circle-outline",label:"",url:""};if($==null)Q=[...Q,Z],this._expandedItemKey=`routes.${Q.length-1}`;else{let J=[...Q[$].popup||[],Z];Q[$]={...Q[$],popup:J},this._expandedItemKey=`routes.${$}.popup.${J.length-1}`}this.updateConfig({routes:Q})};removeRouteOrPopup=($,Q)=>{if(!this._config.routes||this._config.routes.length==0)return;let Z=[...this._config.routes];if(Q==null){if(Z.splice($,1),Z.length===0){this.updateConfigByKey("routes",null);return}this.updateConfig({routes:Z});return}let J=[...Z[$].popup||[]];if(J.splice(Q,1),J.length===0){this.updateConfigByKey(`routes.${$}.popup`,null);return}Z[$]={...Z[$],popup:J},this.updateConfig({routes:Z})};_resetToTemplateOnly=()=>{let $=this._config.type;this._config={...$!=null?{type:$}:{},template:this._config.template},this._dispatchConfigChangedEvent()};get _templateConfig(){if(this.isTemplateEditor||!this._config.template)return;return V0()[this._config.template]}_getValue($){let Q=t(this._config,$);if(Q!==void 0)return Q;let Z=this._templateConfig;return Z?t(Z,$):void 0}_isOverridden($){return!!this._templateConfig&&$!=="template"&&!/^(routes|media_player\.players)\./.test($)&&t(this._config,$)!==void 0}_countOverrides($){if(!this._templateConfig)return 0;let Q=(Z)=>Z!=null&&typeof Z==="object"&&!Array.isArray(Z)?Object.values(Z).reduce((J,X)=>J+Q(X),0):Z===void 0?0:1;return Q(t(this._config,$))}_countAllOverrides(){return Object.keys(this._config).filter(($)=>$!=="type"&&$!=="template").reduce(($,Q)=>$+this._countOverrides(Q),0)}_resetToTemplate=($)=>{let Q=g0(this._config,$,null,{allowDeletion:!0}),Z=$.split(".");for(let J=Z.length-1;J>0;J--){let X=Z.slice(0,J).join("."),Y=t(Q,X);if(Y&&typeof Y==="object"&&Object.keys(Y).length===0)Q=g0(Q,X,null,{allowDeletion:!0})}this._config=Q,this._dispatchConfigChangedEvent()};_renderField($,Q,Z={}){let J=!!$&&this._isOverridden($),X=$?F3($):void 0,Y=[...J&&$?[{icon:"mdi:undo-variant",label:"Reset to template value",onClick:()=>this._resetToTemplate($)}]:[],...Z.actions??[],...X?[{href:X,icon:"mdi:book-open-variant",label:"Documentation"}]:[]],q=!!$&&this._fieldMenu?.key===$,K=J||(Z.actions??[]).some((V)=>V.active);return z`<div class="field ${J?"field-overridden":""}">
      <div class="field-row">
        <div class="field-content">${Q}</div>
        ${Y.length>0?z`<ha-icon-button
                class="field-menu-button ${K?"highlighted":""}"
                .label=${"Field options"}
                title="Field options"
                aria-expanded=${q}
                @click=${(V)=>{if(V.stopPropagation(),$)this._toggleFieldMenu($,Y,V.currentTarget)}}>
                <ha-icon icon="mdi:dots-vertical"></ha-icon>
              </ha-icon-button>`:z`<span class="field-menu-spacer"></span>`}
      </div>
    </div>`}async _toggleFieldMenu($,Q,Z){let J=this._lastClosedFieldMenu;if(this._fieldMenu?.key===$||J?.key===$&&Date.now()-J.time<300){this._closeFieldMenu();return}this._fieldMenu={actions:Q,key:$},await this.updateComplete;let X=this._fieldMenuElement;if(!X)return;X.showPopover?.(),this._positionFieldMenu(X,Z),this._watchScroll(Z)}get _fieldMenuElement(){return this.shadowRoot?.querySelector(".field-menu")??null}_positionFieldMenu($,Q){let Z=Q.getBoundingClientRect(),{offsetHeight:J,offsetWidth:X}=$,Y=Math.max(8,Math.min(Z.right-X,window.innerWidth-X-8)),q=Z.bottom+4,K=q+J>window.innerHeight-8?Math.max(8,Z.top-J-4):q;$.style.left=`${Y}px`,$.style.top=`${K}px`}_closeFieldMenu=()=>{this._unwatchScroll();let $=this._fieldMenuElement;if($?.matches?.(":popover-open"))$.hidePopover();if(this._fieldMenu)this._lastClosedFieldMenu={key:this._fieldMenu.key,time:Date.now()};this._fieldMenu=null};_onScroll=()=>{if(this._fieldMenu)this._closeFieldMenu()};_scrollContainers=[];_watchScroll($){this._unwatchScroll();let Q=$;while(Q){if(Q instanceof Element&&/auto|scroll|overlay/.test(getComputedStyle(Q).overflowY))this._scrollContainers.push(Q);Q=Q.assignedSlot??Q.parentNode??Q.host??null}this._scrollContainers.push(window);for(let Z of this._scrollContainers)Z.addEventListener("scroll",this._onScroll,{passive:!0})}_unwatchScroll(){for(let $ of this._scrollContainers)$.removeEventListener("scroll",this._onScroll);this._scrollContainers=[]}_renderFieldMenu(){return z`<div
      popover="auto"
      class="field-menu"
      role="menu"
      @toggle=${($)=>{if($.newState==="closed"&&this._fieldMenu)this._closeFieldMenu()}}>
      ${(this._fieldMenu?.actions??[]).map(($)=>$.href?z`<a
              role="menuitem"
              class="field-menu-item"
              href=${$.href}
              target="_blank"
              rel="noopener"
              @click=${this._closeFieldMenu}>
              <ha-icon icon=${$.icon}></ha-icon>
              <span>${$.label}</span>
              <ha-icon
                class="field-menu-external"
                icon="mdi:open-in-new"></ha-icon>
            </a>`:z`<button
              type="button"
              role="menuitem"
              class="field-menu-item"
              @click=${()=>{this._closeFieldMenu(),$.onClick?.()}}>
              <ha-icon icon=${$.icon}></ha-icon>
              <span>${$.label}</span>
            </button>`)}
    </div>`}_renderInheritableList($){let Q=$.configKey,Z=this._templateConfig?t(this._templateConfig,Q):void 0;if(!Z?.length)return $.editor();if(t(this._config,Q)===void 0)return z`<div class="inherited-list">
        <span class="inherited-list-hint">From the template</span>
        ${Z.map((J)=>{let{icon:X,title:Y,subtitle:q}=$.renderItem(J);return z`<div class="inherited-item">
            <ha-icon icon=${X}></ha-icon>
            <span class="inherited-item-title">${Y}</span>
            ${q?z`<span class="inherited-item-subtitle">${q}</span>`:z``}
          </div>`})}
        ${this.makeButton({icon:"mdi:pencil",onClick:()=>this.updateConfigByKey(Q,structuredClone(Z)),text:$.customizeLabel})}
      </div>`;return z`<ha-alert alert-type="info" class="inherited-list-notice">
        This card uses its own list instead of the template's.
        <ha-button
          slot="action"
          size="s"
          appearance="plain"
          @click=${()=>this._resetToTemplate($.configKey)}>
          ${$.resetLabel}
        </ha-button>
      </ha-alert>
      ${$.editor()}`}_renderSectionHeader($){let Q=($.configKeys??[]).reduce((Z,J)=>Z+this._countOverrides(J),0);return z`<h4 slot="header">
      <ha-icon icon=${$.icon}></ha-icon>
      <span class="expansion-panel-title">
        ${$.title}
        ${$.subtitle?z`<span class="expansion-panel-subtitle"
                >${$.subtitle}</span
              >`:z``}
      </span>
      ${Q>0?z`<span class="override-chip">${R$(Q,"override")}</span>`:z``}
    </h4>`}_usesSharedTemplate(){let $=this._config.template;return!!$&&!!L0()?.[$]&&!u0()?.[$]}_startEditingTemplate=()=>{let $=this._config.template,Q=$?L0()?.[$]:void 0;if(!($&&Q))return;this._templateError=void 0,this._templateDialog={dirty:!1,draft:structuredClone(Q),name:$}};_closeTemplateDialog=($=!1)=>{if(!$&&this._templateDialog?.dirty&&!window.confirm("Discard your changes to this template?"))return;this._templateDialog=null,this._templateError=void 0};_saveTemplateDialog=async()=>{let $=this._templateDialog;if(!$)return;if(await this._saveTemplate($.name,$.draft))this._closeTemplateDialog(!0)};_moveTemplateToShared=async()=>{let $=this._config.template;if(!$)return;this._savingTemplate=!0,this._templateError=void 0;try{await M3(this.hass,$),this.requestUpdate()}catch(Q){this._templateError=`Could not move the template: ${Y2(Q)}`}finally{this._savingTemplate=!1}};_saveAsTemplate=async()=>{let $=this._newTemplateName.trim();if(!$)return;if(V0()[$]){this._templateError=`A template named "${$}" already exists.`;return}let{type:Q,template:Z,...J}=this._config,X=Z?V0()[Z]:void 0,Y=j0(X??{routes:[]},J);if(await this._saveTemplate($,Y))this._newTemplateName="",this._showSaveAsTemplate=!1,this._config={...Q!=null?{type:Q}:{},template:$},this._dispatchConfigChangedEvent()};async _saveTemplate($,Q){this._savingTemplate=!0,this._templateError=void 0;try{return await r$(this.hass,$,Q),!0}catch(Z){return this._templateError=`Could not save the template: ${Y2(Z)}`,!1}finally{this._savingTemplate=!1}}_isTemplateMode($){let Q=this._templateModeByField[String($)];if(Q!==void 0)return Q;return u(this._getValue($))}_setTemplateMode($,Q){this._templateModeByField={...this._templateModeByField,[String($)]:Q}}makeComboBox($){return this._renderField($.configKey,D$(this._getValue($.configKey)??$.defaultValue??null,(Q)=>{this.updateConfigByKey($.configKey,Q)},$),{actions:$.actions})}makeNavigationPicker($){return this.makeSelector({configKey:$.configKey,disabled:$.disabled,helper:$.helper,label:$.label,selector:{navigation:{}}})}makeSelector($){let Q=$.value!==void 0?$.value:this._getValue($.configKey)??"";return this._renderField($.configKey,z`<ha-selector
        .hass=${this.hass}
        .label=${$.label}
        .helper=${$.helper}
        .selector=${$.selector}
        .value=${Q}
        .required=${!1}
        .disabled=${$.disabled??!1}
        @value-changed=${(Z)=>{let J=Z.detail.value;if($.mapValue)J=$.mapValue(J);this.updateConfigByKey($.configKey,J===""||J==null?null:J)}}></ha-selector>`,{actions:$.actions})}makeTextInput($){return this.makeSelector({actions:$.actions,configKey:$.configKey,disabled:$.disabled,helper:$.helper,label:$.label,mapValue:$.type==="number"?(Q)=>{if(Q===""||Q==null)return null;let Z=parseInt(String(Q),10);return Number.isNaN(Z)?null:Z}:void 0,selector:{text:{placeholder:$.placeholder,suffix:$.suffix,type:$.type??"text"}}})}makeEntityPicker($){return this.makeSelector({actions:$.actions,configKey:$.configKey,disabled:$.disabled,label:$.label,selector:{entity:{filter:$.includeDomains?.length?{domain:$.includeDomains}:void 0}}})}makeIconPicker($){return this.makeSelector({actions:$.actions,configKey:$.configKey,disabled:$.disabled,label:$.label,selector:{icon:{}}})}makeColorPicker($){let Q=this._getValue($.configKey),Z=typeof Q==="string"?Q.match(/^var\(--(.+)-color\)$/):null;return this.makeSelector({actions:$.actions,configKey:$.configKey,disabled:$.disabled,label:$.label,mapValue:(J)=>typeof J==="string"&&getComputedStyle(this).getPropertyValue(`--${J}-color`)?`var(--${J}-color)`:J,selector:{ui_color:{}},value:Z?.[1]??Q??""})}makeTemplatable($){let Q=this._getValue($.configKey),Z=this._isTemplateMode($.configKey),Y={actions:[{active:Z,icon:Z?"mdi:form-textbox":"mdi:code-braces",label:Z?"Use the visual input":"Use a JavaScript template",onClick:()=>{let q=typeof Q==="string"?(l0(Q)??"").trim():"";this._setTemplateMode($.configKey,!Z),this.updateConfigByKey($.configKey,q===""?null:Z?q:F$(q))}}],configKey:$.configKey,disabled:$.disabled,label:$.label};if(Z)return this.makeTemplateEditor({...Y,helper:$.templateHelper});switch($.inputType){case"string":return this.makeTextInput({...Y,helper:"textHelper"in $?$.textHelper:void 0,placeholder:"placeholder"in $?$.placeholder:void 0});case"icon":return this.makeIconPicker(Y);case"switch":return this.makeSwitch({...Y,defaultValue:"defaultValue"in $?$.defaultValue:void 0,helper:"helper"in $?$.helper:void 0});case"entity":return this.makeEntityPicker({...Y,includeDomains:"includeDomains"in $?$.includeDomains:void 0});case"color":return this.makeColorPicker(Y);default:return z``}}makeTemplateEditor($){return this._renderField($.configKey,z`
      <div class="template-editor-container">
        <label class="editor-label">${$.label}</label>
        <ha-code-editor
          autocomplete-entities
          autocomplete-icons
          .hass=${this.hass}
          .value=${l0(this._getValue($.configKey)??"")}
          @value-changed=${(Q)=>{this._setTemplateMode($.configKey,!0);let Z=Q.target.value?.trim()===""?null:F$(Q.target.value);this.updateConfigByKey($.configKey,Z)}}></ha-code-editor>
        ${$.helper?z`<div class="template-editor-helper">${$.helper}</div>`:z``}
      </div>
    `,{actions:$.actions})}makeSwitch($){let Q=Boolean(this._getValue($.configKey)??$.defaultValue??!1),Z=(J)=>{if($.disabled)return;this.updateConfigByKey($.configKey,J)};return this._renderField($.configKey,z`<div
        class="switch-row ${$.disabled?"disabled":""}"
        @click=${(J)=>{if(J.composedPath().some((X)=>X.localName==="ha-switch"))return;Z(!Q)}}>
        <span class="switch-row-text">
          <span class="switch-row-label">${$.label}</span>
          ${$.helper?z`<span class="switch-row-helper">${$.helper}</span>`:z``}
        </span>
        <ha-switch
          .checked=${Q}
          .disabled=${$.disabled??!1}
          aria-label=${$.label}
          @change=${(J)=>Z(J.target.checked)}></ha-switch>
      </div>`,{actions:$.actions})}makeButton($){return z`<ha-button
      @click=${$.onClick}
      appearance="outlined"
      variant="brand">
      <ha-icon slot="start" icon=${$.icon}></ha-icon>
      <span>${$.text}</span>
    </ha-button>`}_createListDragHandlers($){return{onDragEnd:(Q)=>{Q.currentTarget.classList.remove("dragging")},onDragLeave:(Q)=>{Q.currentTarget.classList.remove("drag-over")},onDragOver:(Q)=>{Q.preventDefault(),Q.dataTransfer.dropEffect="move",Q.currentTarget.classList.add("drag-over")},onDragStart:(Q)=>{Q.dataTransfer?.setData("application/json",JSON.stringify($)),Q.dataTransfer.effectAllowed="move",Q.currentTarget.classList.add("dragging")}}}_renderDraggableItem($){let Q=this._createListDragHandlers($.dragData);return z`
      <div
        class="draggable-item"
        @dragover=${Q.onDragOver}
        @dragleave=${Q.onDragLeave}
        @drop=${$.onDrop}>
        <ha-expansion-panel
          outlined
          .expanded=${this._expandedItemKey===$.expandKey}>
          <div
            slot="header"
            class="draggable-item-header"
            draggable="true"
            @dragstart=${Q.onDragStart}
            @dragend=${Q.onDragEnd}>
            <span class="drag-handle" title="Drag to reorder">
              <ha-icon icon="mdi:drag"></ha-icon>
            </span>
            <span class="draggable-item-header-icon">${$.headerIcon}</span>
            <div class="draggable-item-header-text">
              <span class="draggable-item-header-title"
                >${$.headerTitle}</span
              >
              ${$.headerSubtitle?z`<span class="draggable-item-header-subtitle"
                      >${$.headerSubtitle}</span
                    >`:z``}
            </div>
            <ha-icon-button
              @click=${(Z)=>{Z.preventDefault(),Z.stopPropagation(),$.onDelete()}}
              class="delete-btn"
              label=${$.deleteLabel}>
              <ha-icon icon="mdi:delete"></ha-icon>
            </ha-icon-button>
          </div>
          <div class="draggable-item-editor">${$.body}</div>
        </ha-expansion-panel>
      </div>
    `}_renderItemIcon($){if($.image!=null&&!u($.image))return z`<img src="${$.image}" class="draggable-item-header-image" />`;let Q=u($.icon)?F(this.hass,void 0,$.icon):$.icon;return z`<ha-icon icon=${Q||"mdi:help-circle-outline"}></ha-icon>`}_itemLabel($,Q){let Z=$.label?F(this.hass,void 0,$.label):"";return Z?String(Z):Q}_renderActions($,Q=Object.values(q2)){let Z=(X)=>`${$}.${X}`,J=Q.filter((X)=>this._getValue(Z(X))==null);return z`
      ${Q.filter((X)=>!J.includes(X)).map((X)=>this.makeActionSelector({actionType:X,configKey:Z(X)}))}
      ${J.length>0?z`<div class="add-actions">
              <span class="add-actions-label">Add action</span>
              ${J.map((X)=>z`<ha-button
                  size="s"
                  appearance="plain"
                  @click=${()=>{this._expandedItemKey=Z(X),this.updateConfigByKey(Z(X),{action:"none"})}}>
                  <ha-icon
                    slot="start"
                    icon=${a0[X].icon}></ha-icon>
                  ${a0[X].label}
                </ha-button>`)}
            </div>`:z``}
    `}isCustomAction($){if($==="none")return!1;return Object.values(V$).includes($)}renderTemplateEditor(){let $=u0()??{},Q=this._config.template?.trim()||void 0,Z=this._countAllOverrides(),J=!!Q&&!this._templateConfig&&L0()!==null,X=Q?$[Q]?"From this dashboard":"Shared":void 0;return z`
      <ha-expansion-panel outlined class="template-section">
        <h4 slot="header">
          <ha-icon icon="mdi:bookmark-outline"></ha-icon>
          <span class="expansion-panel-title">
            Template
            <span class="expansion-panel-subtitle">
              ${Q?z`<strong>${Q}</strong> · ${J?"not found":X}${Z>0&&this._templateConfig?` · ${R$(Z,"override")} on this card`:""}`:"None, this card has its own configuration"}
            </span>
          </span>
        </h4>
        <div class="editor-section">
          ${D$(Q??null,(Y)=>this.updateConfigByKey("template",Y),{allowEmptyValue:!0,configKey:"template",helper:z`Reuse the same navbar in several cards. Shared
                templates work on every dashboard.
                <a href="${z0.template}" target="_blank" rel="noopener"
                  >Learn more</a
                >`,items:Object.keys(V0()).map((Y)=>({label:$[Y]?`${Y} (this dashboard)`:`${Y} (shared)`,value:Y})),label:"Template"})}
          ${J?z`<ha-alert alert-type="warning">
                  Template "${Q}" not found.
                </ha-alert>`:z``}
          ${Q&&this._templateConfig?z`<span class="editor-subsection-helper">
                  ${Z>0?`This card overrides ${R$(Z,"template option")}. Overridden options are marked, and can be reset one by one from their ⋮ menu.`:"This card uses the template as is. Options you change here override it for this card only."}
                </span>`:z``}
          ${this._showSaveAsTemplate?z`<div class="template-save-as">
                  <ha-selector
                    .hass=${this.hass}
                    .selector=${{text:{}}}
                    .label=${"Template name"}
                    .required=${!1}
                    .helper=${"Saves this navbar as a shared template, used by this card from now on."}
                    .value=${this._newTemplateName}
                    @value-changed=${(Y)=>{this._newTemplateName=Y.detail.value??"",this._templateError=void 0}}></ha-selector>
                  <div class="template-save-as-actions">
                    <ha-button
                      .disabled=${!this._newTemplateName.trim()||this._savingTemplate}
                      @click=${this._saveAsTemplate}>
                      Save template
                    </ha-button>
                    <ha-button
                      appearance="plain"
                      @click=${()=>{this._showSaveAsTemplate=!1,this._templateError=void 0}}>
                      Cancel
                    </ha-button>
                  </div>
                </div>`:z`<div class="template-actions">
                  ${this._usesSharedTemplate()?z`<ha-button
                          size="s"
                          appearance="outlined"
                          @click=${this._startEditingTemplate}>
                          <ha-icon slot="start" icon="mdi:pencil"></ha-icon>
                          Edit template
                        </ha-button>`:z``}
                  ${Q&&$[Q]?z`<ha-button
                          size="s"
                          appearance="outlined"
                          .disabled=${this._savingTemplate}
                          @click=${this._moveTemplateToShared}>
                          <ha-icon
                            slot="start"
                            icon="mdi:share-variant-outline"></ha-icon>
                          Move to shared templates
                        </ha-button>`:z``}
                  ${Z>0&&this._templateConfig?z`<ha-button
                          size="s"
                          appearance="outlined"
                          @click=${this._resetToTemplateOnly}>
                          <ha-icon slot="start" icon="mdi:undo-variant"></ha-icon>
                          Reset changes
                        </ha-button>`:z``}
                  <ha-button
                    size="s"
                    appearance="outlined"
                    @click=${()=>{this._showSaveAsTemplate=!0}}>
                    <ha-icon
                      slot="start"
                      icon="mdi:bookmark-plus-outline"></ha-icon>
                    Save as new shared template
                  </ha-button>
                </div>`}
          ${this._renderTemplateError()}
        </div>
      </ha-expansion-panel>
    `}_renderTemplateError(){return this._templateError?z`<ha-alert alert-type="error">${this._templateError}</ha-alert>`:z``}_renderTemplateDialog(){let $=this._templateDialog;return z`<dialog
      class="template-dialog"
      @cancel=${(Q)=>{Q.preventDefault(),this._closeTemplateDialog()}}
      @keydown=${(Q)=>{if(Q.key==="Escape")Q.stopPropagation()}}>
      ${$?z`
            <div class="template-dialog-header">
              <span class="template-dialog-title">
                Edit template "${$.name}"
                <span class="template-dialog-subtitle">
                  Changes apply to every navbar using it, on all dashboards.
                </span>
              </span>
              <ha-icon-button
                .label=${"Close"}
                @click=${()=>this._closeTemplateDialog()}>
                <ha-icon icon="mdi:close"></ha-icon>
              </ha-icon-button>
            </div>
            <div class="template-dialog-body">
              ${$.yaml?z`<ha-yaml-editor
                      .hass=${this.hass}
                      .defaultValue=${$.draft}
                      @value-changed=${(Q)=>{Q.stopPropagation();let{value:Z,isValid:J}=Q.detail,X=J&&!!Z&&typeof Z==="object";this._templateDialog={...$,dirty:!0,draft:X?Z:$.draft,invalidYaml:!X}}}></ha-yaml-editor>`:z`<inavbar-card-editor
                      .hass=${this.hass}
                      .isTemplateEditor=${!0}
                      @config-changed=${(Q)=>{Q.stopPropagation(),this._templateDialog={...$,dirty:!0,draft:Q.detail.config}}}></inavbar-card-editor>`}
            </div>
            ${this._renderTemplateError()}
            <div class="template-dialog-actions">
              <ha-button
                class="template-dialog-mode"
                appearance="plain"
                .disabled=${!!$.invalidYaml}
                @click=${()=>{this._templateDialog={...$,yaml:!$.yaml}}}>
                ${$.yaml?"Show visual editor":"Show code editor"}
              </ha-button>
              <ha-button
                appearance="plain"
                .disabled=${this._savingTemplate}
                @click=${()=>this._closeTemplateDialog()}>
                Cancel
              </ha-button>
              <ha-button
                .disabled=${this._savingTemplate||!!$.invalidYaml}
                @click=${this._saveTemplateDialog}>
                Save template
              </ha-button>
            </div>
          `:z``}
    </dialog>`}updated($){if(super.updated($),!$.has("_templateDialog"))return;let Q=this.shadowRoot?.querySelector(".template-dialog");if(!Q)return;let Z=$.get("_templateDialog"),J=this._templateDialog;if(J&&!J.yaml&&(!Z||Z.yaml))Q.querySelector("inavbar-card-editor")?.setConfig(J.draft);if(J&&!Q.open)Q.showModal?.();if(!J&&Q.open)Q.close()}_renderGroup($,Q,Z={}){return z`<div class="group">
      ${$?z`<div class="group-caption">
              <span class="group-title">${$}</span>
              ${Z.helper?z`<span class="group-helper">${Z.helper}</span>`:z``}
            </div>`:z``}
      <div class=${Z.switches?"switch-list":"group-fields"}>
        ${Q}
      </div>
    </div>`}renderAdvancedSection(){let $=this._getValue("layout.auto_padding.enabled")??j.layout?.auto_padding?.enabled,Q=this._getValue("haptic"),Z=typeof Q==="boolean"?Q:void 0,J=j.haptic;return z`
      <ha-expansion-panel outlined>
        ${this._renderSectionHeader({configKeys:["layout.auto_padding","haptic","glass","styles"],icon:"mdi:tune-variant",subtitle:"Padding, haptic feedback, glass and CSS",title:"Advanced"})}
        <div class="editor-section">
          ${this._renderGroup("Auto padding",z`
              <div class="switch-list">
                ${this.makeSwitch({configKey:"layout.auto_padding.enabled",defaultValue:j.layout?.auto_padding?.enabled,label:"Reserve space for the navbar"})}
              </div>
              <div class="editor-row">
                ${[["desktop_px","Desktop"],["mobile_px","Mobile"],["media_player_px","Media player"]].map(([X,Y])=>z`<div class="editor-row-item">
                    ${this.makeTextInput({configKey:`layout.auto_padding.${X}`,disabled:!$,label:Y,placeholder:j.layout?.auto_padding?.[X]?.toString()??"Auto",suffix:"px",type:"number"})}
                  </div>`)}
              </div>
            `,{helper:"Space added to the dashboard so the navbar doesn't cover it."})}
          ${this._renderGroup("Haptic feedback",z`${[["url","Navigates to its URL"],["tap_action","Runs its tap action"],["hold_action","Runs its hold action"],["double_tap_action","Runs its double tap action"]].map(([X,Y])=>this.makeSwitch({configKey:`haptic.${X}`,defaultValue:Z??J[X],label:Y}))}`,{helper:"Vibrate the device (where supported) when a route…",switches:!0})}
          ${this._renderGroup("Glass",this.makeComboBox({configKey:"glass.refraction",defaultValue:j.glass.refraction,items:[{label:"Automatic",value:"auto"},{label:"Always",value:"on"},{label:"Never",value:"off"}],label:"Refraction"}),{helper:"Bends the dashboard behind the glass. Automatic turns it on in browsers that support it (Chromium based); elsewhere the glass is blurred."})}
          ${this._renderGroup("Custom CSS",this._renderField("styles",z`<ha-code-editor
                mode="yaml"
                autocomplete-entities
                autocomplete-icons
                .hass=${this.hass}
                .value=${this._getValue("styles")??""}
                @value-changed=${(X)=>{let Y=X.target.value?.trim()===""?null:X.target.value;this.updateConfig({styles:Y})}}></ha-code-editor>`),{helper:z`Change the look of the navbar, without the
                <code>styles: |</code> prefix.`})}
        </div>
      </ha-expansion-panel>
    `}renderMediaPlayerEditor(){let $=this._config.media_player?.players??[];return z`
      <ha-expansion-panel outlined>
        ${this._renderSectionHeader({configKeys:["media_player"],icon:"mdi:music",subtitle:"Players shown while media plays",title:"Media player"})}
        <div class="editor-section">
          ${this._renderGroup("Players",this._renderInheritableList({configKey:"media_player.players",customizeLabel:"Customize players for this card",editor:()=>z`
                <div class="routes-container">
                  ${$.map((Q,Z)=>this.makeDraggablePlayerEditor(Q,Z))}
                </div>
                ${this.makeButton({icon:"mdi:plus",onClick:()=>this.addMediaPlayer(),text:"Add player"})}
              `,renderItem:(Q)=>{let Z=F(this.hass,void 0,Q.entity);return{icon:"mdi:speaker",subtitle:Z,title:this.hass?.states?.[Z]?.attributes?.friendly_name??Z}},resetLabel:"Use template"}),{helper:"Shown while one of them is playing or paused. With several players, swipe between them."})}
          ${this._renderGroup("Settings",z`
              ${this.makeComboBox({configKey:"media_player.desktop_position",defaultValue:j.media_player?.desktop_position,helper:"Where the player appears on desktop.",items:[{label:"Top left",value:"top-left"},{label:"Top center",value:"top-center"},{label:"Top right",value:"top-right"},{label:"Bottom left",value:"bottom-left"},{label:"Bottom center",value:"bottom-center"},{label:"Bottom right",value:"bottom-right"}],label:"Desktop position"})}
              <div class="switch-list">
                ${this.makeTemplatable({configKey:"media_player.show",defaultValue:!0,helper:"Turn off to never show it, or use a template to choose when.",inputType:"switch",label:"Show the media player",templateHelper:x0})}
                ${this.makeSwitch({configKey:"media_player.album_cover_background",defaultValue:j.media_player?.album_cover_background,helper:"Shows the cover of what is playing behind the player.",label:"Album art as background"})}
              </div>
            `)}
        </div>
      </ha-expansion-panel>
    `}makeDraggablePlayerEditor($,Q){let Z=`media_player.players.${Q}`,J=F(this.hass,void 0,$.entity),X=(Y)=>{Y.preventDefault(),Y.currentTarget.classList.remove("drag-over");let K=JSON.parse(Y.dataTransfer?.getData("application/json")||"{}").playerIndex;if(typeof K!=="number"||K===Q)return;let V=[...this._config.media_player?.players??[]],[B]=V.splice(K,1);V.splice(Q,0,B),this.updateConfig({media_player:{...this._config.media_player,players:V}})};return this._renderDraggableItem({body:z`
          ${this.makeTemplatable({configKey:`${Z}.entity`,includeDomains:["media_player"],inputType:"entity",label:"Media player entity"})}
          ${this.makeTemplateEditor({configKey:`${Z}.show`,helper:x0,label:"Show"})}
          ${this.makeTemplatable({configKey:`${Z}.icon`,inputType:"icon",label:"Icon",templateHelper:A})}
          ${this.makeTemplatable({configKey:`${Z}.title`,inputType:"string",label:"Title",templateHelper:A})}
          ${this.makeTemplatable({configKey:`${Z}.subtitle`,inputType:"string",label:"Subtitle",templateHelper:A})}
          ${this._renderActions(Z)}
      `,deleteLabel:"Delete player",dragData:{playerIndex:Q},expandKey:Z,headerIcon:z`<ha-icon
        icon=${($.icon&&!u($.icon)?$.icon:null)??"mdi:speaker"}></ha-icon>`,headerSubtitle:J||void 0,headerTitle:J&&this.hass?.states?.[J]?.attributes?.friendly_name||J||"No entity selected",onDelete:()=>this.removeMediaPlayer(Q),onDrop:X})}renderAppearanceSection(){let $=this._appearanceDevice,Q=this._getValue(`${$}.show_labels`)??j[$]?.show_labels;return z`
      <ha-expansion-panel outlined>
        ${this._renderSectionHeader({configKeys:["desktop","mobile"],icon:"mdi:palette-outline",subtitle:"Position, labels and visibility",title:"Appearance"})}
        <div class="editor-section">
          ${this._renderSegmented({onChange:(Z)=>{this._appearanceDevice=Z},options:[{badge:this._countOverrides("desktop"),icon:"mdi:laptop",label:"Desktop",value:"desktop"},{badge:this._countOverrides("mobile"),icon:"mdi:cellphone",label:"Mobile",value:"mobile"}],value:$})}
          ${this._renderGroup("Layout",z`
              ${this.makeComboBox({configKey:`${$}.mode`,defaultValue:j[$]?.mode,items:[{label:"Floating",value:"floating"},{label:"Docked",value:"docked"}],label:"Style"})}
              ${$==="desktop"?z`<div class="editor-row">
                      <div class="editor-row-item">
                        ${this.makeComboBox({configKey:"desktop.position",defaultValue:j.desktop?.position,items:[{label:"Top",value:"top"},{label:"Bottom",value:"bottom"},{label:"Left",value:"left"},{label:"Right",value:"right"}],label:"Position"})}
                      </div>
                      <div class="editor-row-item">
                        ${this.makeTextInput({configKey:"desktop.min_width",helper:"Desktop layout from this screen width.",label:"Min width",placeholder:j.desktop?.min_width?.toString(),suffix:"px",type:"number"})}
                      </div>
                    </div>`:z`<div class="switch-list">
                      ${this.makeSwitch({configKey:"mobile.safe_area",defaultValue:j.mobile?.safe_area,helper:"Keeps the navbar clear of the notch and home bar.",label:"Respect the safe area"})}
                    </div>`}
            `)}
          ${this._renderGroup("Labels",z`
              ${this.makeComboBox({configKey:`${$}.show_labels`,defaultValue:j[$]?.show_labels,items:[{label:"Always",value:!0},{label:"Never",value:!1},{label:"In popups only",value:"popup_only"},{label:"In routes only",value:"routes_only"}],label:"Show labels"})}
              ${[!0,"popup_only"].includes(Q)?z`<div class="switch-list">
                      ${this.makeSwitch({configKey:`${$}.show_popup_label_backgrounds`,defaultValue:j[$]?.show_popup_label_backgrounds,label:"Background behind popup labels"})}
                    </div>`:z``}
            `)}
          ${this._renderGroup("Visibility",this.makeTemplatable({configKey:`${$}.hidden`,inputType:"switch",label:$==="desktop"?"Hide on desktop":"Hide on mobile",templateHelper:x0}),{switches:!0})}
        </div>
      </ha-expansion-panel>
    `}_renderSegmented($){return z`<div class="segmented" role="radiogroup">
      ${$.options.map((Q)=>z`<button
          type="button"
          role="radio"
          aria-checked=${Q.value===$.value}
          class="segmented-option ${Q.value===$.value?"active":""}"
          @click=${()=>$.onChange(Q.value)}>
          ${Q.icon?z`<ha-icon icon=${Q.icon}></ha-icon>`:z``}
          ${Q.label}
          ${Q.badge?z`<span class="segmented-badge">${Q.badge}</span>`:z``}
        </button>`)}
    </div>`}renderRoutesSection(){return z`
      <ha-expansion-panel outlined expanded>
        ${this._renderSectionHeader({configKeys:["routes","layout.reflect_child_state"],icon:"mdi:routes",title:"Routes"})}
        <div class="editor-section">
          ${this._renderInheritableList({configKey:"routes",customizeLabel:"Customize routes for this card",editor:()=>z`
              <div class="item-list">
                ${(this._config.routes??[]).map(($,Q)=>this._renderItemRow($,Q))}
              </div>
              ${this.makeButton({icon:"mdi:plus",onClick:()=>{this.addRouteOrPopup(),this._openItem={routeIndex:this._config.routes.length-1}},text:"Add route"})}
            `,renderItem:($)=>({icon:$.image!=null?"mdi:image":F(this.hass,void 0,$.icon)??"mdi:help-circle-outline",subtitle:this._itemSummary($),title:this._itemLabel($,"Route")}),resetLabel:"Use template"})}
          <div class="switch-list">
            ${this.makeSwitch({configKey:"layout.reflect_child_state",defaultValue:j.layout?.reflect_child_state,helper:"When one of its popup items is selected.",label:"Show routes as selected"})}
          </div>
        </div>
      </ha-expansion-panel>
    `}_itemSummary($){switch(this._tapMode($)){case"popup":{let Q=$.popup;if(u(Q))return"Popup from a template";let Z=Array.isArray(Q)?Q.length:0;return`Popup · ${R$(Z,"item")}`}case"action":{let Q=$.tap_action?.action;return Q?`Action · ${Q.replace(/[-_]/g," ")}`:"Action"}default:return typeof $.url==="string"?$.url:void 0}}_renderItemRow($,Q,Z){let J=Z==null?void 0:Q,X=Z??Q,Y=J==null?this._config.routes.length:this._config.routes[J].popup.length,q=this._dropTarget,K=q&&q.popupOf===J?q.index:null,V=()=>{this._openItem={popupIndex:Z,routeIndex:Q}};return z`<div
      class="item-row ${K===X?"drop-before":""} ${K===Y&&X===Y-1?"drop-after":""}"
      role="button"
      tabindex="0"
      @click=${V}
      @keydown=${(B)=>{if(B.key==="Enter"||B.key===" ")B.preventDefault(),V()}}
      @dragover=${(B)=>{if(!this._draggedItem||this._draggedItem.popupOf!==J)return;B.preventDefault();let W=e5(B,X);if(this._dropTarget?.index!==W)this._dropTarget={index:W,popupOf:J}}}
      @drop=${(B)=>{B.preventDefault(),this._moveDraggedItem()}}>
      <span
        class="drag-handle"
        title="Drag to reorder"
        draggable="true"
        @click=${(B)=>B.stopPropagation()}
        @dragstart=${(B)=>{if(B.dataTransfer)B.dataTransfer.setData("text/plain",""),B.dataTransfer.effectAllowed="move";this._draggedItem={index:X,popupOf:J}}}
        @dragend=${()=>{this._draggedItem=void 0,this._dropTarget=null}}>
        <ha-icon icon="mdi:drag"></ha-icon>
      </span>
      <span class="item-row-icon">${this._renderItemIcon($)}</span>
      <span class="item-row-text">
        <span class="item-row-title"
          >${this._itemLabel($,Z==null?"Route":"Popup item")}</span
        >
        <span class="item-row-subtitle">${this._itemSummary($)??""}</span>
      </span>
      <ha-icon class="item-row-chevron" icon="mdi:chevron-right"></ha-icon>
    </div>`}_moveDraggedItem(){let $=this._draggedItem,Q=this._dropTarget;if(this._draggedItem=void 0,this._dropTarget=null,!($&&Q)||$.popupOf!==Q.popupOf)return;let Z=(X)=>{let Y=$.index<Q.index?Q.index-1:Q.index,[q]=X.splice($.index,1);return X.splice(Y,0,q),X},J=[...this._config.routes];if(Q.popupOf==null)this.updateConfig({routes:Z(J)});else{let X=J[Q.popupOf];J[Q.popupOf]={...X,popup:Z([...X.popup])},this.updateConfig({routes:J})}}_tapMode($){let Q=$.tap_action?.action;if(Q==="open-popup")return"popup";return Q?"action":"navigate"}_setTapMode($,Q,Z){let J=`${$}.tap_action`;if(Z==="navigate")this.updateConfigByKey(J,null);else if(Z==="popup")this._config=g0(this._config,`${$}.popup`,Q.popup??[]),this.updateConfigByKey(J,{action:"open-popup"});else this.updateConfigByKey(J,{action:"none"})}renderItemView(){let{routeIndex:$,popupIndex:Q}=this._openItem??{},Z=$!=null?this._config.routes?.[$]:null,J=Q!=null?Z?.popup?.[Q]??null:Z;if($==null||!J)return z``;let X=Q!=null,Y=X?`routes.${$}.popup.${Q}`:`routes.${$}`,q=(B)=>`${Y}.${B}`,K=this._tapMode(J),V=()=>{this._openItem=X?{routeIndex:$}:null};return z`
      <div class="item-view">
        <div class="item-view-header">
          <ha-icon-button .label=${"Back"} @click=${V}>
            <ha-icon icon="mdi:arrow-left"></ha-icon>
          </ha-icon-button>
          <span class="item-view-title">
            ${this._itemLabel(J,X?"Popup item":"Route")}
            <span class="item-view-subtitle">
              ${X?`Popup item of ${this._itemLabel(Z,"route")}`:`Route ${$+1}`}
            </span>
          </span>
          <ha-icon-button
            class="delete-btn"
            .label=${X?"Delete popup item":"Delete route"}
            title=${X?"Delete popup item":"Delete route"}
            @click=${()=>{V(),this.removeRouteOrPopup($,Q)}}>
            <ha-icon icon="mdi:delete"></ha-icon>
          </ha-icon-button>
        </div>

        <div class="editor-section">
          <div class="editor-row">
            <div class="editor-row-item">
              ${this.makeTemplatable({configKey:q("icon"),inputType:"icon",label:"Icon",templateHelper:A})}
            </div>
            <div class="editor-row-item">
              ${this.makeTemplatable({configKey:q("label"),inputType:"string",label:"Label",templateHelper:A})}
            </div>
          </div>

          ${this._renderGroup("When tapped",z`
              ${this._renderSegmented({onChange:(B)=>this._setTapMode(Y,J,B),options:[{icon:"mdi:link-variant",label:"Navigate",value:"navigate"},...X?[]:[{icon:"mdi:menu",label:"Open popup",value:"popup"}],{icon:"mdi:gesture-tap",label:"Action",value:"action"}],value:K})}
              ${K==="navigate"?this.makeNavigationPicker({configKey:q("url"),label:"Page"}):K==="popup"?this._renderPopupItems(Z,$):this.makeActionSelector({actionType:"tap_action",configKey:q("tap_action"),disabledActions:["open-popup"],inline:!0})}
            `)}

          <ha-expansion-panel outlined>
            ${this._renderSubsectionHeader("mdi:star-circle-outline","Badge",J.badge?"On":"Off")}
            <div class="editor-section">
              ${this._renderGroup(null,this.makeTemplatable({configKey:q("badge.show"),helper:"A small dot, count or icon on the route.",inputType:"switch",label:"Show a badge",templateHelper:x0}),{switches:!0})}
              ${this._renderGroup("Content",z`<div class="editor-row">
                  <div class="editor-row-item">
                    ${this.makeTemplatable({configKey:q("badge.count"),inputType:"string",label:"Count or text",templateHelper:A})}
                  </div>
                  <div class="editor-row-item">
                    ${this.makeTemplatable({configKey:q("badge.icon"),inputType:"icon",label:"Icon",templateHelper:A})}
                  </div>
                </div>`,{helper:"Leave both empty for a plain dot."})}
              ${this._renderGroup("Colors",z`
                  ${this.makeTemplatable({configKey:q("badge.color"),inputType:"color",label:"Background",templateHelper:A})}
                  ${this.makeTemplatable({configKey:q("badge.text_color"),inputType:"color",label:"Count or text",templateHelper:A})}
                  ${this.makeTemplatable({configKey:q("badge.icon_color"),inputType:"color",label:"Icon",templateHelper:A})}
                `,{helper:"Optional. The badge is red by default, and its count, text and icon turn black or white to stay readable on any background."})}
            </div>
          </ha-expansion-panel>

          <ha-expansion-panel outlined>
            ${this._renderSubsectionHeader("mdi:dots-horizontal","More options","Look, selected state, hold")}
            <div class="editor-section">
              ${this._renderGroup("Look",z`
                  ${this.makeTemplatable({configKey:q("icon_color"),inputType:"color",label:"Icon color",templateHelper:A})}
                  ${this.makeTemplatable({configKey:q("image"),inputType:"string",label:"Image",placeholder:"/local/image.png",templateHelper:A,textHelper:"Shown instead of the icon."})}
                `)}
              ${this._renderGroup("When selected",z`
                  ${K==="navigate"?z``:this.makeNavigationPicker({configKey:q("url"),helper:"Selected while on this page.",label:"Page"})}
                  <div class="editor-row">
                    <div class="editor-row-item">
                      ${this.makeTemplatable({configKey:q("icon_selected"),inputType:"icon",label:"Icon",templateHelper:A})}
                    </div>
                    <div class="editor-row-item">
                      ${this.makeTemplatable({configKey:q("image_selected"),inputType:"string",label:"Image",placeholder:"/local/image.png",templateHelper:A})}
                    </div>
                  </div>
                  ${this.makeTemplatable({configKey:q("selected_color"),inputType:"color",label:"Color",templateHelper:A})}
                  ${X?z``:z`<div class="switch-list">
                          ${this.makeTemplatable({configKey:q("selected"),helper:"Instead of following the current page.",inputType:"switch",label:"Always selected",templateHelper:x0})}
                        </div>`}
                `,{helper:"While on its page, or when always selected."})}
              ${X?z``:this._renderGroup("Placement",this.makeComboBox({configKey:q("detached"),defaultValue:!1,items:[{label:"Tab in the bar",value:!1},{label:"Button after the bar",value:"end"},{label:"Button before the bar",value:"start"}],label:"Show as"}),{helper:"Buttons suit routes that are not destinations, like one that opens a popup or goes back. A docked bar keeps them as tabs."})}
              ${this._renderGroup("Visibility",this.makeTemplatable({configKey:q("hidden"),inputType:"switch",label:"Hide",templateHelper:x0}),{switches:!0})}
              ${this._renderGroup("Other gestures",this._renderActions(Y,["hold_action","double_tap_action"]))}
            </div>
          </ha-expansion-panel>
        </div>
      </div>
    `}_renderPopupItems($,Q){let Z=`routes.${Q}.popup`,J=u($.popup),X=J?"Use the visual editor":"Use a JavaScript template";return z`<div class="popup-items">
      <div class="popup-items-header">
        <span class="editor-label">Popup items</span>
        <ha-icon-button
          class="templatable-field-toggle ${J?"active":""}"
          .label=${X}
          title=${X}
          @click=${()=>{if(J){let Y=[];try{Y=JSON.parse(l0($.popup?.toString())??"[]")}catch(q){Y=[]}this.updateConfigByKey(Z,Y)}else this.updateConfigByKey(Z,F$(JSON.stringify($.popup??[],null,2)))}}>
          <ha-icon
            icon=${J?"mdi:form-textbox":"mdi:code-braces"}></ha-icon>
        </ha-icon-button>
      </div>
      ${J?this.makeTemplateEditor({configKey:Z,helper:x$,label:"Popup"}):z`<div class="item-list">
                ${($.popup??[]).map((Y,q)=>this._renderItemRow(Y,Q,q))}
              </div>
              ${this.makeButton({icon:"mdi:plus",onClick:()=>{this.addRouteOrPopup(Q);let Y=this._config.routes[Q].popup;this._openItem={popupIndex:Y.length-1,routeIndex:Q}},text:"Add popup item"})}`}
    </div>`}_renderSubsectionHeader($,Q,Z){return z`<h5 slot="header">
      <ha-icon icon=${$}></ha-icon>
      <span class="expansion-panel-title">${Q}</span>
      <span class="expansion-panel-summary">${Z}</span>
    </h5>`}makeActionSelector($){let Q=[{label:"Home Assistant action",value:"hass_action"},{label:"Open popup",value:"open-popup"},{label:"Navigate back",value:"navigate-back"},{label:"Toggle sidebar",value:"toggle-menu"},{label:"Open quick bar",value:"quickbar"},{label:"Edit dashboard",value:"open-edit-mode"},{label:"Log out",value:"logout"},{label:"Run JavaScript",value:"custom-js-action"},{label:"Show notifications",value:"show-notifications"}].filter((Y)=>!$.disabledActions?.includes(Y.value)),Z=this._getValue($.configKey),J=this.isCustomAction(Z?.action)?Z?.action:"hass_action",X=z`
          ${D$(J,(Y)=>{if(!Y||Y===J)return;this.updateConfigByKey($.configKey,{action:Y==="hass_action"?"none":Y})},{configKey:$.configKey,disabled:$.disabled,items:Q,label:"Action type"})}

          ${J==="quickbar"?z`
                ${this._renderSegmented({onChange:(Y)=>{this.updateConfigByKey($.configKey,{action:"quickbar",...Y==="search"?{}:{mode:Y}})},options:t5,value:Z?.mode??"search"})}
              `:z``}
          ${J==="custom-js-action"?this.makeTemplateEditor({configKey:`${$.configKey}.code`,helper:x$,label:"Code"}):z``}
          ${J==="hass_action"?z`
                <ha-form
                  .hass=${this.hass}
                  .data=${typeof Z==="object"?{action:Z}:{}}
                  .schema=${[{label:a0[$.actionType].label,name:"action",required:!0,selector:{ui_action:{default_action:"none"}}}]}
                  @value-changed=${(Y)=>{let q=Y.detail.value,K=q.action&&typeof q.action==="object"?q.action:q;this.updateConfigByKey($.configKey,K.action!=null?K:{action:"none"})}}></ha-form>
              `:z``}
          ${J==="hass_action"&&n$.includes(Z?.action)?this.makeEntityPicker({configKey:`${$.configKey}.entity`,disabled:$.disabled,label:""}):z``}
`;if($.inline)return z`<div class="action-inline">${X}</div>`;return z`
      <ha-expansion-panel
        outlined
        .expanded=${this._expandedItemKey===$.configKey}>
        <h5 slot="header" style="display: flex; flex-direction: row">
          <div class="expansion-panel-title">
            <ha-icon
              icon=${a0[$.actionType].icon}></ha-icon>
            ${a0[$.actionType].label}
          </div>
          <ha-icon-button
            .label=${`Remove ${$.actionType}`}
            class="delete-btn"
            @click=${(Y)=>{Y.stopPropagation(),this.updateConfigByKey($.configKey,null)}}>
            <ha-icon icon="mdi:delete"></ha-icon>
          </ha-icon-button>
        </h5>
        <div class="editor-section">${X}</div>
      </ha-expansion-panel>
    `}render(){return z`
    ${X3(!this._loadingComponents,()=>z`
      <div class="navbar-editor">
        ${this._openItem?this.renderItemView():z`
              ${this.isTemplateEditor?z``:this.renderTemplateEditor()}
              ${this.renderRoutesSection()}
              ${this.renderAppearanceSection()}
              ${this.renderMediaPlayerEditor()}
              ${this.renderAdvancedSection()}
            `}
      </div>
      ${this._renderFieldMenu()} ${this._renderTemplateDialog()}
    `)}`}static styles=s3()};L([K0({attribute:!1})],N$.prototype,"hass",void 0),L([N()],N$.prototype,"_config",void 0),L([N()],N$.prototype,"_loadingComponents",void 0),L([N()],N$.prototype,"_templateModeByField",void 0),L([K0({attribute:!1})],N$.prototype,"isTemplateEditor",void 0),L([N()],N$.prototype,"_templateDialog",void 0),L([N()],N$.prototype,"_newTemplateName",void 0),L([N()],N$.prototype,"_showSaveAsTemplate",void 0),L([N()],N$.prototype,"_openItem",void 0),L([N()],N$.prototype,"_appearanceDevice",void 0),L([N()],N$.prototype,"_dropTarget",void 0),L([N()],N$.prototype,"_fieldMenu",void 0),L([N()],N$.prototype,"_templateError",void 0),L([N()],N$.prototype,"_savingTemplate",void 0),N$=L([K$("inavbar-card-editor")],N$)});C();y$();a();var w0={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},o=($)=>(...Q)=>({_$litDirective$:$,values:Q});class l{constructor($){}get _$AU(){return this._$AM._$AU}_$AT($,Q,Z){this._$Ct=$,this._$AM=Q,this._$Ci=Z}_$AS($,Q){return this.update($,Q)}update($,Q){return this.render(...Q)}}var l1="important",S2=" !"+l1,T=o(class extends l{constructor($){if(super($),$.type!==w0.ATTRIBUTE||$.name!=="style"||$.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render($){return Object.keys($).reduce((Q,Z)=>{let J=$[Z];return J==null?Q:Q+`${Z=Z.includes("-")?Z:Z.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${J};`},"")}update($,[Q]){let{style:Z}=$.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(Q)),this.render(Q);for(let J of this.ft)Q[J]==null&&(this.ft.delete(J),J.includes("-")?Z.removeProperty(J):Z[J]=null);for(let J in Q){let X=Q[J];if(X!=null){this.ft.add(J);let Y=typeof X=="string"&&X.endsWith(S2);J.includes("-")||Y?Z.setProperty(J,Y?X.slice(0,-11):X,Y?l1:""):Z[J]=X}}return b}});C();a();var S=o(class extends l{constructor($){if(super($),$.type!==w0.ATTRIBUTE||$.name!=="class"||$.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render($){return" "+Object.keys($).filter((Q)=>$[Q]).join(" ")+" "}update($,[Q]){if(this.st===void 0){this.st=new Set,$.strings!==void 0&&(this.nt=new Set($.strings.join(" ").split(/\s/).filter((J)=>J!=="")));for(let J in Q)Q[J]&&!this.nt?.has(J)&&this.st.add(J);return this.render(Q)}let Z=$.element.classList;for(let J of this.st)J in Q||(Z.remove(J),this.st.delete(J));for(let J in Q){let X=!!Q[J];X===this.st.has(J)||this.nt?.has(J)||(X?(Z.add(J),this.st.add(J)):(Z.remove(J),this.st.delete(J)))}return b}});a();a();var I2={},r1=($,Q=I2)=>$._$AH=Q;var n1=o(class extends l{constructor(){super(...arguments),this.key=k}render($,Q){return this.key=$,Q}update($,[Q,Z]){return Q!==this.key&&(r1($),this.key=Q),Z}});s$();var f2=500,h2=250;class x3 extends l{lastTapTime=0;holdTimeout;holdTriggered=!1;clickTimeout;abortController;boundHandlers={};constructor($){super($);if($.type!==w0.ELEMENT)throw Error("The `eventDetection` directive can only be used on elements.")}render($){return}update($,[Q]){let Z=$.element;this.abortController?.abort(),this.abortController=new AbortController;let{signal:J}=this.abortController;if(!(Q.tap||Q.hold||Q.doubleTap))return;if(this.boundHandlers.tap=Q.tap?(X,Y)=>w$({action:Q.tap,actionType:"tap",context:Q.context,data:{popupItem:Q.popupItem,route:Q.route},target:Y??X.currentTarget}):void 0,this.boundHandlers.hold=Q.hold?(X,Y)=>w$({action:Q.hold,actionType:"hold",context:Q.context,data:{popupItem:Q.popupItem,route:Q.route},target:Y??X.currentTarget}):void 0,this.boundHandlers.doubleTap=Q.doubleTap?(X,Y)=>w$({action:Q.doubleTap,actionType:"double_tap",context:Q.context,data:{popupItem:Q.popupItem,route:Q.route},target:Y??X.currentTarget}):void 0,this.boundHandlers.hold){let X=(q)=>{let K=q.currentTarget;this.holdTriggered=!1,clearTimeout(this.holdTimeout),this.holdTimeout=window.setTimeout(()=>{this.holdTriggered=!0,this.boundHandlers.hold?.(q,K)},f2)},Y=()=>{if(this.holdTimeout)clearTimeout(this.holdTimeout),this.holdTimeout=void 0};Z.addEventListener("pointerdown",X,{signal:J}),Z.addEventListener("pointerup",Y,{signal:J}),Z.addEventListener("pointercancel",Y,{signal:J}),Z.addEventListener("pointerleave",Y,{signal:J})}if(this.boundHandlers.tap||this.boundHandlers.doubleTap)Z.addEventListener("click",(X)=>this.handleClick(X,h2),{signal:J})}handleClick($,Q){if(this.holdTriggered)return;let Z=$.currentTarget,J=Date.now(),X=J-this.lastTapTime;this.lastTapTime=J;let Y=!!this.boundHandlers.doubleTap,q=!!this.boundHandlers.tap;if(Y&&X<Q){clearTimeout(this.clickTimeout),this.lastTapTime=0,this.boundHandlers.doubleTap?.($,Z);return}if(q)if(Y)clearTimeout(this.clickTimeout),this.clickTimeout=window.setTimeout(()=>{this.boundHandlers.tap?.($,Z)},Q);else this.boundHandlers.tap?.($,Z)}disconnected(){this.abortController?.abort()}}var $0=o(x3);e();v();var g2=12;class i${_inavbarCard;_activeIndex=0;_trackPointerId=null;_dragStartX=0;_dragOffset=0;_isDragging=!1;_progressAnchors=new Map;constructor($){this._inavbarCard=$}get desktop_position(){return this._inavbarCard.config?.media_player?.desktop_position??j.media_player.desktop_position}isVisible=()=>{let $=this._inavbarCard.config?.media_player,Q=$?.players??[];if(Q.length===0)return{visible:!1};if($?.show!=null){if(!F(this._inavbarCard._hass,this._inavbarCard,$.show))return{visible:!1}}for(let Z of Q){let J=this._isPlayerVisible(Z);if(J.visible||J.error)return J}return{visible:!1}};render=($)=>{let{visible:Q}=this.isVisible();if(!Q)return z``;let J=(this._inavbarCard.config?.media_player?.players??[]).filter((X)=>this._isPlayerVisible(X).visible);if(this._activeIndex=Math.max(0,Math.min(this._activeIndex,J.length-1)),J.length<=1)return this._renderSingle(J[0],$);return this._renderCarousel(J,$)};_isPlayerVisible($){let Q=this._resolveEntity($),Z=this._inavbarCard._hass.states[Q??""];if(!(Z&&Q))return{error:`Entity not found "${Q}"`,visible:!0};if($.show!=null)return{visible:F(this._inavbarCard._hass,this._inavbarCard,$.show)};return{visible:["playing","paused"].includes(Z.state)}}_resolveEntity($){return F(this._inavbarCard._hass,this._inavbarCard,$.entity)}_resolveIcon($){return $.icon?F(this._inavbarCard._hass,this._inavbarCard,$.icon):null}_resolveTitle($,Q){return $.title?F(this._inavbarCard._hass,this._inavbarCard,$.title):Q.attributes.media_title??""}_resolveSubtitle($,Q){return $.subtitle?F(this._inavbarCard._hass,this._inavbarCard,$.subtitle):Q.attributes.media_artist??""}_handlePlayPause=($,Q)=>{$.preventDefault(),$.stopPropagation();let Z=this._inavbarCard._hass.states[Q];if(!Z)return;let J=Z.state==="playing"?"media_pause":"media_play";this._inavbarCard._hass.callService("media_player",J,{entity_id:Q})};_handleSkipNext=($,Q)=>{$.preventDefault(),$.stopPropagation(),this._inavbarCard._hass.callService("media_player","media_next_track",{entity_id:Q})};_onPointerDown=($)=>{if($.button!==0)return;this._trackPointerId=$.pointerId,this._dragStartX=$.clientX,this._dragOffset=0,this._isDragging=!1};_onPointerMove=($)=>{if($.pointerId!==this._trackPointerId)return;let Q=$.clientX-this._dragStartX;if(!this._isDragging){if(Math.abs(Q)<10)return;this._isDragging=!0,$.currentTarget.setPointerCapture($.pointerId)}$.preventDefault();let Z=this._inavbarCard.config?.media_player?.players?.length??0,J=this._activeIndex===0&&Q>0||this._activeIndex===Z-1&&Q<0;this._dragOffset=J?Q*0.2:Q,this._inavbarCard.requestUpdate()};_onPointerUp=($)=>{if($.pointerId!==this._trackPointerId)return;if(this._trackPointerId=null,!this._isDragging)return;let Q=$.currentTarget;Q.releasePointerCapture($.pointerId);let Z=Q.offsetWidth*0.3,J=this._inavbarCard.config?.media_player?.players?.length??0;if(this._dragOffset<-Z&&this._activeIndex<J-1)this._activeIndex++;else if(this._dragOffset>Z&&this._activeIndex>0)this._activeIndex--;this._dragOffset=0,this._isDragging=!1,this._inavbarCard.requestUpdate()};_onPointerCancel=($)=>{if($.pointerId!==this._trackPointerId)return;this._trackPointerId=null,this._isDragging=!1,this._dragOffset=0,this._inavbarCard.requestUpdate()};_renderSingle($,Q){let Z=this._resolveEntity($),J=this._inavbarCard._hass.states[Z??""];if(!(J&&Z))return z`<ha-card class="media-player error">
        <ha-alert alert-type="error">Entity not found "${Z}"</ha-alert>
      </ha-card>`;let X=this._inavbarCard.isDesktop?"desktop":"mobile";return z`
      <ha-card
        class="${S({"media-player":!0,"position-absolute":!Q.isInsideNavbar,[(this.desktop_position??j.media_player.desktop_position).toString()]:!0,[X]:!0})}"
        ${$0({context:this._inavbarCard,doubleTap:$.double_tap_action,hold:$.hold_action,tap:$.tap_action??{action:"more-info",entity:Z}})}>
        ${this._renderCardContent($,Z,J)}
      </ha-card>
    `}_renderCarousel($,Q){let Z=this._inavbarCard.isDesktop?"desktop":"mobile",J=-(this._activeIndex*100),X=-(this._activeIndex*g2)+this._dragOffset,Y=this._isDragging?"none":"transform 0.3s ease-out",q=`translateX(calc(${J}% + ${X}px))`;return z`
      <div
        class="${S({"media-player-carousel":!0,"position-absolute":!Q.isInsideNavbar,[(this.desktop_position??j.media_player.desktop_position).toString()]:!0,[Z]:!0})}">
        <div
          class="media-player-viewport"
          @pointerdown=${this._onPointerDown}
          @pointermove=${this._onPointerMove}
          @pointerup=${this._onPointerUp}
          @pointercancel=${this._onPointerCancel}>
          <div
            class="media-player-track"
            style="transform: ${q}; transition: ${Y}">
            ${$.map((K)=>this._renderSlide(K))}
          </div>
        </div>
        <div class="media-player-dots">
          ${$.map((K,V)=>z`<span
                class="${S({active:V===this._activeIndex,"media-player-dot":!0})}"></span>`)}
        </div>
      </div>
    `}_renderSlide($){let Q=this._resolveEntity($),Z=this._inavbarCard._hass.states[Q??""];if(!(Z&&Q))return z`<ha-card class="media-player error">
        <ha-alert alert-type="error">Entity not found "${Q}"</ha-alert>
      </ha-card>`;return z`
      <ha-card
        class="media-player"
        ${$0({context:this._inavbarCard,doubleTap:$.double_tap_action,hold:$.hold_action,tap:$.tap_action??{action:"more-info",entity:Q}})}>
        ${this._renderCardContent($,Q,Z)}
      </ha-card>
    `}_getProgress($,Q){let{media_position:Z,media_duration:J,media_position_updated_at:X}=Q.attributes;if(Z==null||!(J>0))return null;let Y=Q.state==="playing",q=`${Z}|${J}|${X}|${Q.state}`,K=this._progressAnchors.get($);if(K?.key!==q)K={key:q,position:this._getPosition(Q)},this._progressAnchors.set($,K);return{duration:J,key:q,playing:Y,position:K.position}}_getPosition($){let{media_position:Q,media_duration:Z,media_position_updated_at:J}=$.attributes,X=$.state==="playing"&&J?(Date.now()-new Date(J).getTime())/1000:0;return Math.min(Q+Math.max(0,X),Z)}_onProgressAnimationStart=($,Q,Z)=>{let J=this._getPosition(Q)-Z;for(let X of $.target.getAnimations?.()??[])X.currentTime=J*1000};_renderCardContent($,Q,Z){let J=Z.attributes.entity_picture_local??Z.attributes.entity_picture,X=this._getProgress(Q,Z),Y=this._resolveIcon($),q=this._resolveTitle($,Z),K=this._resolveSubtitle($,Z),V=this._inavbarCard.config?.media_player?.album_cover_background??j.media_player.album_cover_background;return z`
      <div
        class="media-player-bg"
        style=${V?`background-image: url(${J});`:""}></div>
      ${X!=null?z`<div class="media-player-progress-bar">
              ${n1(X.key,z`<div
                  class=${S({"media-player-progress-bar-fill":!0,playing:X.playing})}
                  style="--progress: ${X.position/X.duration}; animation-duration: ${X.duration-X.position}s"
                  @animationstart=${(B)=>this._onProgressAnimationStart(B,Z,X.position)}></div>`)}
            </div>`:z``}
      ${J&&!Y?z`<img
              class="media-player-image"
              src=${J}
              alt=${q||""} />`:z`<ha-icon
              class="media-player-image media-player-icon-fallback"
              icon=${Y??"mdi:music"}></ha-icon>`}
      <div class="media-player-info">
        <span class="media-player-title">${q||""}</span>
        <span class="media-player-artist">${K||""}</span>
      </div>
      <button
        class="navbar-icon-button media-player-button media-player-button-play-pause primary"
        appearance="accent"
        variant="brand"
        @click=${(B)=>this._handlePlayPause(B,Q)}
        @pointerdown=${d0}
        @pointerup=${d0}>
        <ha-icon
          icon=${Z.state==="playing"?"mdi:pause":"mdi:play"}></ha-icon>
      </button>
      <button
        class="navbar-icon-button media-player-button media-player-button-skip"
        appearance="plain"
        variant="neutral"
        @click=${(B)=>this._handleSkipNext(B,Q)}
        @pointerdown=${d0}
        @pointerup=${d0}>
        <ha-icon icon="mdi:skip-next"></ha-icon>
      </button>
    `}}C();var d=($)=>parseInt($,16),W0=($)=>$.toString(16).padStart(2,"0"),u2=($)=>{try{let Q=parseInt($,10);if(Number.isNaN(Q))return!1}catch{return!1}return!0},a$=($,Q,Z)=>{let J=Z;if(J<0)J+=1;if(J>1)J-=1;if(J<0.16666666666666666)return $+(Q-$)*6*J;if(J<0.5)return Q;if(J<0.6666666666666666)return $+(Q-$)*(0.6666666666666666-J)*6;return $},d2=($,Q,Z)=>{if(Math.max($,Q,Z)===Math.min($,Q,Z))return{b:255-Z,g:255-Q,r:255-$};let J=$/255,X=Q/255,Y=Z/255,q=Math.max(J,X,Y),K=Math.min(J,X,Y),V=q-K,B=(q+K)/2,W=B>0.5?V/(2-q-K):V/(q+K),U=0;switch(q){case J:U=(X-Y)/V+(X<Y?6:0);break;case X:U=(Y-J)/V+2;break;case Y:U=(J-X)/V+4;break}U=Math.round(U*60+180)%360/360;let H=B<0.5?B*(1+W):B+W-B*W,G=2*B-H;return J=a$(G,H,U+0.3333333333333333),X=a$(G,H,U),Y=a$(G,H,U-0.3333333333333333),{b:Math.round(Y*255),g:Math.round(X*255),r:Math.round(J*255)}};class f{static colorCache=new Map;r=0;g=0;b=0;a=255;constructor($){if($ instanceof f)this.r=$.r,this.g=$.g,this.b=$.b,this.a=$.a;else if(typeof $=="string")if($.startsWith("#"))this._parseHexString($);else if($.startsWith("rgb("))this._parseRGBString($);else if($.startsWith("rgba("))this._parseRGBAString($);else if(u2($))this._parseHexString(`#${$}`);else try{this._readColorFromDOM($)}catch{throw Error(`Format not supported for color string: "${$}"`)}else if(Array.isArray($))this._parseColorArray($);else throw Error(`Format not supported for color: "${typeof $}"`)}static from($){let Q=$.toLowerCase().trim(),Z=f.colorCache.get(Q);if(Z)return Z;let J=new f(Q);return f.colorCache.set(Q,J),J}_readColorFromDOM($){let Q=document.createElement("div");Q.style.color=$,document.body.appendChild(Q);let Z=window.getComputedStyle(Q).color;this._parseRGBString(Z)}_parseColorArray($){let Q=$.map((Z)=>parseInt(Z,10));if(Q.length<3)throw Error(`Invalid array format color string: "${$}"
Supported formats: [r,g,b] | [r,g,b,a]`);this.r=Q[0],this.g=Q[1],this.b=Q[2],this.a=Q.length>3?Q[3]:this.a}_parseRGBString($){let Z=$.replace("rgb(","").replace(")","").split(",");if($.indexOf("rgb(")==-1||Z.length!=3)throw Error(`Invalid 'rgb(r,g,b)' format for color string: "${$}"`);this.r=parseInt(Z[0],10),this.g=parseInt(Z[1],10),this.b=parseInt(Z[2],10)}_parseRGBAString($){let Z=$.replace("rgba(","").replace(")","").split(",");if($.indexOf("rgba(")==-1||Z.length!=4)throw Error(`Invalid 'rgba(r,g,b,a)' format for color string: "${$}"`);this.r=parseInt(Z[0],10),this.g=parseInt(Z[1],10),this.b=parseInt(Z[2],10),this.a=parseInt(Z[3],10)}_parseHexString($){let Q=$.replace("#","");switch(Q.length){case 3:this.r=d(Q.slice(0,1)+Q.slice(0,1)),this.g=d(Q.slice(1,2)+Q.slice(1,2)),this.b=d(Q.slice(2,3)+Q.slice(2,3));break;case 6:this.r=d(Q.slice(0,2)),this.g=d(Q.slice(2,4)),this.b=d(Q.slice(4,6));break;case 8:this.r=d(Q.slice(0,2)),this.g=d(Q.slice(2,4)),this.b=d(Q.slice(4,6)),this.a=d(Q.slice(6,8));break;default:throw Error(`Invalid hex format for color string: "${$}"`)}}opacity($){return this.a=Math.max(0,Math.min($*255,255)),this}complementary(){let{r:$,g:Q,b:Z}=d2(this.r,this.g,this.b);return new f([$,Q,Z,this.a])}shade($){let Q=this.r*(100+$)/100,Z=this.g*(100+$)/100,J=this.b*(100+$)/100;Q=Q<255?Q:255,Z=Z<255?Z:255,J=J<255?J:255,Q=Math.round(Q),Z=Math.round(Z),J=Math.round(J);let X=Math.round((Q*299+Z*587+J*114)/1000);if(X==0)return this.complementary();if(X<80&&$<100)return this.shade($+50);return new f([Q,Z,J])}contrastingColor(){return new f(this.luma()>=165?"#000":"#fff")}luma(){return 0.2126*this.r+0.7152*this.g+0.0722*this.b}rgb(){return{b:this.b,g:this.g,r:this.r}}rgba(){return{a:this.a,b:this.b,g:this.g,r:this.r}}rgbaString(){return`rgba(${this.r}, ${this.g}, ${this.b}, ${this.a})`}hex(){return`#${W0(this.r)}${W0(this.g)}${W0(this.b)}`}hexa(){return`#${W0(this.a)}${W0(this.r)}${W0(this.g)}${W0(this.b)}`}array(){return[this.r,this.g,this.b,this.a]}}var N3=new Option,S3=($)=>{if(typeof $!=="string")return!1;return N3.style.color=$,N3.style.color!==""};v();class o${_inavbarCard;_route;constructor($,Q){this._inavbarCard=$;this._route=Q}get show(){let $=this._route.data.badge;if(!$)return!1;if($.show)return F(this._inavbarCard._hass,this._inavbarCard,$.show)??!1;if($.template)return D3(this._inavbarCard._hass,$.template);return!1}get count(){return F(this._inavbarCard._hass,this._inavbarCard,this._route.data.badge?.count)??null}get icon(){let $=F(this._inavbarCard._hass,this._inavbarCard,this._route.data.badge?.icon);return typeof $==="string"&&$.trim()!==""?$.trim():null}get backgroundColor(){return F(this._inavbarCard._hass,this._inavbarCard,this._route.data.badge?.color)??"#ff3b30"}get textColor(){return F(this._inavbarCard._hass,this._inavbarCard,this._route.data.badge?.text_color)??null}get iconColor(){return F(this._inavbarCard._hass,this._inavbarCard,this._route.data.badge?.icon_color)??null}render(){if(!this.show)return k;let $=this.icon,Q=this.count,Z=this.backgroundColor,J=$!=null,X=!J&&Q!=null,q=(J?this.iconColor??this.textColor:this.textColor)??f.from(Z).contrastingColor().hex();return z`
      <div
        class=${S({active:this._route.selected,badge:!0,"with-counter":X,"with-icon":J})}
        style=${T({backgroundColor:Z,color:q})}>
        ${J?z`<ha-icon class="badge-icon" .icon=${$}></ha-icon>`:Q??k}
      </div>
    `}}C();v();class t${_inavbarCard;_route;constructor($,Q){this._inavbarCard=$;this._route=Q}get icon(){return F(this._inavbarCard._hass,this._inavbarCard,this._route.data.icon)}get image(){return F(this._inavbarCard._hass,this._inavbarCard,this._route.data.image)}get iconSelected(){return F(this._inavbarCard._hass,this._inavbarCard,this._route.data.icon_selected)}get imageSelected(){return F(this._inavbarCard._hass,this._inavbarCard,this._route.data.image_selected)}get iconColor(){try{let $=F(this._inavbarCard._hass,this._inavbarCard,this._route.data.icon_color);if(!S3($))return null;return $}catch($){return null}}render($=!1){let Q=$||this._route.selected,Z=this.image,J=this.imageSelected,X=this.icon,Y=this.iconSelected,q=this.iconColor;if(!(Z||X))return z``;return Z?z` <img
          class=${S({active:Q,image:!0})}
          src="${Q&&J?J:Z}"
          alt="${this._route.label||""}" />`:z` <ha-icon
          class=${S({active:Q,icon:!0})}
          style="--icon-primary-color: ${q??"inherit"}"
          icon="${Q&&Y?Y:X}"></ha-icon>`}}e();v();class r0{_inavbarCard;data;_iconInstance;_badgeInstance;constructor($,Q){this._inavbarCard=$;this.data=Q}get url(){return this.data.url}get icon(){return this._iconInstance??=new t$(this._inavbarCard,this)}get badge(){return this._badgeInstance??=new o$(this._inavbarCard,this)}get selected_color(){return F(this._inavbarCard._hass,this._inavbarCard,this.data.selected_color,{returnNullIfInvalid:!0})}get label(){if(!this._shouldShowLabels())return null;if(this.data.label==null||this.data.label==="")return null;return F(this._inavbarCard._hass,this._inavbarCard,this.data.label)??" "}get hidden(){return F(this._inavbarCard._hass,this._inavbarCard,this.data.hidden)}get selected(){return this.data.selected!=null?F(this._inavbarCard._hass,this._inavbarCard,this.data.selected):m0(this.url)}get tap_action(){return this.data.tap_action}get hold_action(){return this.data.hold_action}get double_tap_action(){return this.data.double_tap_action}_shouldShowLabels=()=>{let $=this._inavbarCard.isDesktop?"desktop":"mobile",Q=this._inavbarCard.config?.[$]?.show_labels??j[$].show_labels;if(typeof Q==="boolean")return Q;return Q==="popup_only"&&this instanceof P0||Q==="routes_only"&&!(this instanceof P0)};_shouldShowLabelBackground=()=>{return!!(this._inavbarCard.isDesktop?this._inavbarCard.config?.desktop?.show_popup_label_backgrounds:this._inavbarCard.config?.mobile?.show_popup_label_backgrounds)}}C();e();class e${_inavbarCard;_popupItems=[];_backdropClickListener;constructor($,Q){this._inavbarCard=$;Q.forEach((Z,J)=>{this._popupItems.push(new P0(this._inavbarCard,this,Z,J))})}get items(){return this._popupItems}get backdrop(){return this._inavbarCard.shadowRoot?.querySelector(".navbar-popup-backdrop")??null}open($){let Q=$.getBoundingClientRect(),{style:Z,labelPositionClassName:J,popupDirectionClassName:X}=this._getPopupStyles(Q,!this._inavbarCard.isDesktop?"mobile":this._inavbarCard.config?.desktop?.position??"bottom"),Y=this._getPopupStaggerStepSeconds(this.items.length);this._inavbarCard.focusedPopup=z`
      <div class="navbar-popup-backdrop"></div>
      <div
        class=${S({"navbar-popup":!0,[X]:!0,[J]:!0,desktop:this._inavbarCard.isDesktop??!1,mobile:!this._inavbarCard.isDesktop,popuplabelbackground:this._shouldShowLabelBackground()})}
        style="${Z}; --popup-item-stagger-step: ${Y}s;">
        ${this.items.map((q)=>q.render(X,J)).filter((q)=>q!=null)}
      </div>
    `,requestAnimationFrame(()=>{let q=this._inavbarCard.shadowRoot?.querySelector(".navbar-popup"),K=this._inavbarCard.shadowRoot?.querySelector(".navbar-popup-backdrop");if(q&&K)q.classList.add("visible"),K.classList.add("visible")}),window.addEventListener("keydown",this._onPopupKeyDownListener),setTimeout(()=>{if(this.backdrop)this._backdropClickListener=(q)=>{q.preventDefault(),q.stopPropagation(),this.close()},this.backdrop.addEventListener("click",this._backdropClickListener)},400)}close(){let $=this._inavbarCard.shadowRoot?.querySelector(".navbar-popup");if(this._backdropClickListener&&this.backdrop)this.backdrop.removeEventListener("click",this._backdropClickListener),this._backdropClickListener=void 0;if($&&this.backdrop)$.classList.remove("visible"),this.backdrop.classList.remove("visible"),setTimeout(()=>{this._inavbarCard.focusedPopup=null},200);else this._inavbarCard.focusedPopup=null;window.removeEventListener("keydown",this._onPopupKeyDownListener)}_shouldShowLabelBackground=()=>{return!!(this._inavbarCard.isDesktop?this._inavbarCard.config?.desktop?.show_popup_label_backgrounds:this._inavbarCard.config?.mobile?.show_popup_label_backgrounds)};_getPopupStaggerStepSeconds($){let Y=0.25/Math.max($-1,1);return Math.max(0.01,Math.min(0.05,Y))}_getPopupStyles($,Q){let{top:Z,left:J,x:X,width:Y,height:q}=$,K=window.innerWidth,V={bottom:null,left:{dir:"open-right",label:"label-bottom",style:x`
          top: ${Z}px;
          left: ${X+Y}px;
        `},mobile:null,right:{dir:"open-left",label:"label-bottom",style:x`
          top: ${Z}px;
          right: ${K-X}px;
        `},top:{dir:"open-bottom",label:"label-right",style:x`
          top: ${Z+q}px;
          left: ${X}px;
        `}};if(V[Q])return{labelPositionClassName:V[Q].label,popupDirectionClassName:V[Q].dir,style:V[Q].style};return X>K/2?{labelPositionClassName:"label-left",popupDirectionClassName:"open-up",style:x`
            top: ${Z}px;
            right: ${K-X-Y}px;
          `}:{labelPositionClassName:"label-right",popupDirectionClassName:"open-up",style:x`
            top: ${Z}px;
            left: ${J}px;
          `}}_onPopupKeyDownListener=($)=>{if($.key==="Escape"&&this._inavbarCard.focusedPopup)$.preventDefault(),this.close()}}C();class P0 extends r0{_parentPopup;_index;constructor($,Q,Z,J){super($,Z);this._parentPopup=Q;this._index=J}closeParentPopup(){this._parentPopup.close()}render($,Q){if(this.hidden)return null;let Z=this._shouldShowLabelBackground();return z`<div
      class=${S({"popup-item":!0,[$]:!0,[Q]:!0,active:this.selected,popuplabelbackground:Z})}
      style=${T({"--index":this._index})}
      ${$0({context:this._inavbarCard,doubleTap:this.double_tap_action,hold:this.hold_action,popupItem:this,tap:this.tap_action??{action:"navigate",navigation_path:this.url??""}})}>
      <div
        class=${S({button:!0,popuplabelbackground:Z})}>
        ${this.icon.render()}
        <md-ripple></md-ripple>
        ${this.badge.render()}
        ${Z&&this.label?z`<div class="label">${this.label}</div>`:z``}
      </div>
      ${!Z&&this.label?z`<div class="label">${this.label}</div>`:z``}
    </div>`}}C();v();class $1 extends r0{_routeData;_popupInstance;constructor($,Q){super($,Q);this._routeData=Q;this._validateRoute()}get popup(){return this._popupInstance??=new e$(this._inavbarCard,F(this._inavbarCard._hass,this._inavbarCard,this._routeData.popup)??this._routeData.popup??this._routeData.submenu??[])}get isSelfOrChildActive(){if(this._inavbarCard.config?.layout?.reflect_child_state&&!this.selected)return this.popup.items.some(($)=>$.selected);return this.selected}render(){if(this.hidden)return null;let $=this.isSelfOrChildActive;return z`
      <div
        class=${S({active:$,route:!0})}
        style=${T({"--inavbar-primary-color":this.selected_color??null})}
        ${$0({context:this._inavbarCard,doubleTap:this.double_tap_action,hold:this.hold_action,route:this,tap:this.tap_action??{action:"navigate",navigation_path:this.url??""}})}>
        <div class="route-content">
          <div
            class=${S({active:$,button:!0})}
            style=${T({"--inavbar-primary-color":this.selected_color??null})}>
            ${this.icon.render()}
            ${this.badge.render()}
          </div>
          ${this.label?z`<div
                class=${S({active:$,label:!0})}>
                ${this.label}
              </div>`:z``}
        </div>
      </div>
    `}renderTint(){if(this.hidden)return null;let $=this.label;return z`
      <div
        class="tint-route"
        style=${T({"--inavbar-primary-color":this.selected_color??null})}>
        <div class="route-content">
          <div class="button active">
            ${this.icon.render(!0)} ${this.badge.render()}
          </div>
          ${$?z`<div class="label active">${$}</div>`:k}
        </div>
      </div>
    `}get detached(){let $=this._routeData.detached;if($==="start")return"start";return $===!0||$==="end"?"end":null}renderDetached(){if(this.hidden)return null;return z`
      <div
        class=${S({active:this.isSelfOrChildActive,"detached-route":!0})}
        role="button"
        aria-label=${this.data.label!=null?String(this.label??""):k}
        style=${T({"--inavbar-primary-color":this.selected_color??null})}
        ${$0({context:this._inavbarCard,doubleTap:this.double_tap_action,hold:this.hold_action,route:this,tap:this.tap_action??{action:"navigate",navigation_path:this.url??""}})}>
        <div class="button">${this.icon.render()} ${this.badge.render()}</div>
      </div>
    `}_validateRoute(){if(!(this.data.icon||this.data.image))throw Error('Each route must have either an "icon" or "image" property configured');if(!(this._routeData.popup||this.tap_action||this.hold_action||this.url||this.double_tap_action))throw Error("Each route must have at least one actionable property (url, popup, tap_action, hold_action, double_tap_action)");if(this.tap_action&&!this.tap_action.action)throw Error('"tap_action" must have an "action" property');if(this.hold_action&&!this.hold_action.action)throw Error('"hold_action" must have an "action" property');if(this.double_tap_action&&!this.double_tap_action.action)throw Error('"double_tap_action" must have an "action" property')}}C();var s0=2;var n0=($,Q)=>Math.min($/2,Q*0.5);var Q1=($)=>{return(1-(1-Math.min(1,Math.max(0,$)))**4)**0.25},m2=($)=>{let{bezel:Q,thickness:Z,depth:J,ior:X}=$,Y=[],q=0.0005;for(let K=0;K<128;K++){let V=(K+0.5)/128,B=(Q1(V+0.0005)-Q1(V-0.0005))/0.001*(Z/Q),W=Math.atan(B),U=Math.asin(Math.sin(W)/X),H=Q1(V)*Z+J,G=Math.cos(W),R=((1-X)/(1+X))**2,I=1-(R+(1-R)*(1-G)**5);Y.push(Math.tan(W-U)*H*I)}return Y},I3=($,Q)=>{let Z=Math.max(1,Math.round($.width)),J=Math.max(1,Math.round($.height)),X=Math.min($.radius,Z/2,J/2),Y=Math.max(1,Math.min(Q.bezel,Math.max(X,1))),q=m2({...Q,bezel:Y}),K=Math.max(...q,0.001),V=new Uint8ClampedArray(Z*J*4),B=Z/2,W=J/2;for(let U=0;U<J;U++)for(let H=0;H<Z;H++){let G=(U*Z+H)*4;V[G]=128,V[G+1]=128,V[G+2]=128,V[G+3]=255;let R=H+0.5-B,I=U+0.5-W,M=Math.abs(R)-(B-X),P=Math.abs(I)-(W-X),D,O=0,_=0;if(M>0&&P>0){let h=Math.hypot(M,P);D=X-h,O=-M/(h||1)*Math.sign(R),_=-P/(h||1)*Math.sign(I)}else if(M>P)D=X-M,O=-Math.sign(R);else D=X-P,_=-Math.sign(I);if(D<=0||D>=Y)continue;let Z0=Math.min(127,Math.floor(D/Y*128)),m=q[Z0]/K;V[G]=128+O*m*127,V[G+1]=128+_*m*127}return{data:V,height:J,maxDisplacement:K,width:Z}},A3=($,Q=1,Z)=>{let J=Math.max(1,Math.round($.width*Q)),X=Math.max(1,Math.round($.height*Q)),Y=J/Q,q=X/Q,K=Math.min($.radius,Y/2,q/2),V=new Uint8ClampedArray(J*X*4),B=Y/2,W=q/2;for(let U=0;U<X;U++)for(let H=0;H<J;H++){let G=(H+0.5)/Q-B,R=(U+0.5)/Q-W,I=Math.abs(G)-(B-K),M=Math.abs(R)-(W-K),P,D=0;if(Z){let g=Y>=q,U0=g?n0(Y,q):B,G0=g?W:n0(q,Y),N0=Math.max(0,Math.abs(G)-(B-U0))/U0,S0=Math.max(0,Math.abs(R)-(W-G0))/G0,S$=N0**Z+S0**Z,I$=Z/U0*N0**(Z-1),o0=Z/G0*S0**(Z-1),t0=Math.hypot(I$,o0)||1;P=(1-S$)/t0,D=o0/t0}else if(I>0&&M>0){let g=Math.hypot(I,M);P=K-g,D=M/(g||1)}else if(I>M)P=K-I;else P=K-M,D=1;if(P*Q<=-0.5||P>=5)continue;let O=0.62*D**10+0.38*D**1.2,_=Math.max(0,P),Z0=_<1?0.31-0.21*_:0,m=_>=1?0.058*(1-(_-1)/4):0,h=Math.min(1,P*Q+0.5),E=(U*J+H)*4;V[E]=255,V[E+1]=255,V[E+2]=255,V[E+3]=O*(Z0+m)*h*255}return{data:V,height:X,width:J}},Z1=($)=>{let Q=document.createElement("canvas");Q.width=$.width,Q.height=$.height;let Z=Q.getContext("2d");if(!Z)return null;let J=Z.createImageData($.width,$.height);return J.data.set($.data),Z.putImageData(J,0,0),Q.toDataURL("image/png")},O3=()=>{if(typeof navigator>"u"||typeof CSS>"u")return!1;let $=navigator.userAgentData?.brands;return($?.length?$.some(({brand:Z})=>Z==="Chromium"):/Chrome\/\d+/.test(navigator.userAgent)&&!/\b(Edge|OPR)\//.test(navigator.userAgent))&&CSS.supports("backdrop-filter","blur(1px)")};var c2="navbar-glass-bar",_3="navbar-glass-lens",p2={bezel:14,depth:10,ior:1.5,thickness:14},l2={bezel:16,depth:10,ior:1.5,thickness:16},r2=0.14,n2=[{matrix:"1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",spread:1},{matrix:"0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",spread:0.5},{matrix:"0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0",spread:0}];class J1{_host;_bar;_lens;_supported=O3();_speculars=new WeakMap;constructor($){this._host=$}isEnabled($){if($==="off")return!1;return $==="on"||this._supported}sync($){let Q=this._host.shadowRoot,Z=Q?.querySelector(".glass"),J=Q?.querySelector(".routes > .route"),X=Q?.querySelector(".lens");if(Z)this._light(Z,Z.offsetWidth,Z.offsetHeight,Number.parseFloat(getComputedStyle(Z).borderTopLeftRadius)||0);if(X&&J)this._light(X,J.offsetWidth,J.offsetHeight,J.offsetHeight/2,s0);for(let V of Array.from(Q?.querySelectorAll(".detached-route")??[]))this._light(V,V.offsetWidth,V.offsetHeight,Math.min(V.offsetWidth,V.offsetHeight)/2);if(!($&&Z)){if(this._bar||this._lens)this._bar=void 0,this._lens=void 0,this._host.requestUpdate();return}let Y=Number.parseFloat(getComputedStyle(Z).borderTopLeftRadius),q=this._build(c2,this._bar,Z.offsetWidth,Z.offsetHeight,Number.isFinite(Y)?Y:0,p2,{blur:3.5,saturation:1.6}),K=J?this._build(_3,this._lens,J.offsetWidth,J.offsetHeight,J.offsetHeight/2,l2,{blur:0.4,saturation:1.6}):void 0;if(q!==this._bar||K!==this._lens)this._bar=q,this._lens=K,this._host.requestUpdate()}resizeLens($,Q){this._host.shadowRoot?.getElementById(_3)?.querySelectorAll("feImage").forEach((J)=>{J.setAttribute("width",$.toFixed(1)),J.setAttribute("height",Q.toFixed(1))})}render(){let $=[this._bar,this._lens].filter((Q)=>Q!=null);if($.length===0)return k;return q$`
      <svg class="glass-filters" aria-hidden="true" width="0" height="0">
        <defs>
          ${$.map((Q)=>q$`
              <filter
                id=${Q.id}
                color-interpolation-filters="sRGB"
                x="0"
                y="0"
                width="100%"
                height="100%">
                <feImage
                  href=${Q.href}
                  x="0"
                  y="0"
                  width=${Q.width}
                  height=${Q.height}
                  preserveAspectRatio="none"
                  result="map" />
                ${n2.map((Z,J)=>q$`
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="map"
                      scale=${(Q.scale*(1+r2*Z.spread)).toFixed(2)}
                      xChannelSelector="R"
                      yChannelSelector="G"
                      result=${`bent${J}`} />
                    <feColorMatrix
                      in=${`bent${J}`}
                      type="matrix"
                      values=${Z.matrix}
                      result=${`channel${J}`} />
                  `)}
                <feBlend in="channel0" in2="channel1" mode="screen" result="rg" />
                <feBlend in="rg" in2="channel2" mode="screen" result="rgb" />
                <feGaussianBlur in="rgb" stdDeviation=${Q.blur} result="soft" />
                <feColorMatrix in="soft" type="saturate" values=${Q.saturation} />
              </filter>
            `)}
        </defs>
      </svg>
    `}_light($,Q,Z,J,X){if(Q<2||Z<2)return;let Y=Math.min(3,Math.max(1,window.devicePixelRatio||1)),q=`${Q}x${Z}r${Math.round(J)}@${Y}`;if(this._speculars.get($)===q)return;this._speculars.set($,q);let K=Z1(A3({height:Z,radius:J,width:Q},Y,X));if(!K)return;$.style.setProperty("--inavbar-glass-specular",`url("${K}")`),$.classList.add("specular")}_build($,Q,Z,J,X,Y,q){if(Z<2||J<2)return;let K=`${Z}x${J}r${Math.round(X)}`;if(Q?.key===K)return Q;let V=I3({height:J,radius:X,width:Z},Y),B=Z1(V);if(!B)return;return{...q,height:V.height,href:B,id:$,key:K,scale:V.maxDisplacement*2,width:V.width}}}var X1=["x","y","w","h","lift"],s2=304.1,i2=29.4,C3=420,E3=36,a2=92.5,o2=0.5,t2=0.491,e2=81.8,$5=12.6,Q5=250,Z5=652.7,J5=36.6,X5=2.5,Y5=8.8,q5=4,v3=6,K5=4.5,z5=0.09,V5=250,W5=12,B5=0.25,j$=1,U5=0.65,G5=0.2,b3=9,H5=7.5,T3=9,F5=2,w5=67.2,j5=0.143,y3=42,k5=0.18,f3=440,h3=25,M5=0.04,g3=60,L5=0.007,Y1=3,P5=0.0045,D5=3600,R5=0.22,u3=0.28,d3=0.25,x5=6,m3=14,N5=160,S5=450,I5=400,A5=900,q1=null,k$=Array.from({length:72},($,Q)=>{let Z=Q/72*Math.PI*2,J=Math.cos(Z),X=Math.sin(Z);return[Math.sign(J)*Math.abs(J)**(2/s0),Math.sign(X)*Math.abs(X)**(2/s0)]}),c3=($,Q,Z=0)=>{let J=$>=Q,X=J?n0($,Q):n0(Q,$),Y=(J?$:Q)/2,q=X+(Y-X)*Math.min(1,Math.max(0,Z));return J?[q,Q/2]:[$/2,q]},K1=({x:$,y:Q,w:Z,h:J},X=0)=>{let[Y,q]=c3(Z,J,X),K=$+Z/2,V=Q+J/2,B=[],W=(U,H,G,R)=>B.push(`${(K+G*(Z/2-Y)+U*Y).toFixed(2)} ${(V+R*(J/2-q)+H*q).toFixed(2)}`);return k$.forEach(([U,H],G)=>{let[R,I]=k$[(G+k$.length-1)%k$.length],M=Math.abs(U)<0.000000001,P=Math.abs(H)<0.000000001;if(M||P){let D=M?Math.sign(R):Math.sign(U),O=P?Math.sign(I):Math.sign(H);W(U,H,D,O),W(U,H,M?-D:D,P?-O:O)}else W(U,H,Math.sign(U),Math.sign(H))}),`M${B.join("L")}Z`},Q0={h:0,lift:0,w:0,x:0,y:0},r=($,Q,Z)=>Math.min(Z,Math.max(Q,$)),B0=($)=>({h:$.offsetHeight,w:$.offsetWidth,x:$.offsetLeft,y:$.offsetTop}),D0=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;class z1{_host;_onResize;_routes;_lens;_tint;_abort;_resizeObserver;_current={...Q0};_velocity={...Q0};_target={...Q0};_axis="x";_size={h:0,w:0};_initialized=!1;_visible=!1;_frame;_pressedAt=0;_touching=!1;_bar={lean:0,leanV:0,swell:0,swellV:0};_lastFrameTime=0;_liftedAt=0;_dropOnArrival=!1;_stretch={direction:1,glass:!1,size:0,speed:0};_trip={active:!1,fromEnd:!1,liftUntil:0,mix:0,mixV:0};_resumeFrom=0;_leadingLift=0;_animating=!1;_pointer;_held;_settleTimer;_suppressClickUntil=0;_tabs;_pointerPosition;_hoverBlockedAt;constructor($,Q){this._host=$;this._onResize=Q}sync($=!0){let Q=this._host.shadowRoot?.querySelector(".routes")??void 0;if(Q!==this._routes)this._attach(Q);if(!this._routes)return;if(this._watchTabs(),this._pointer)return;this._measure();let Z=this._activeRoute();if(this._held){if(Z!==this._held)return;this._clearHold()}this._rest(Z,$)}disconnect(){if(this._visible&&this._initialized)this._handOff();this._attach(void 0),this._initialized=!1,this._visible=!1}_attach($){if(this._abort?.abort(),this._abort=void 0,this._resizeObserver?.disconnect(),this._resizeObserver=void 0,this._stop(),this._clearHold(),this._pointer=void 0,this._routes=$,this._lens=$?.querySelector(".lens")??void 0,this._tint=$?.querySelector(".tint")??void 0,!$)return;this._abort=new AbortController;let{signal:Q}=this._abort;if($.addEventListener("pointerdown",this._onPointerDown,{signal:Q}),$.addEventListener("pointermove",this._onPointerMove,{signal:Q}),$.addEventListener("pointerup",this._onPointerUp,{signal:Q}),$.addEventListener("pointercancel",this._onPointerCancel,{signal:Q}),$.addEventListener("pointerleave",this._onPointerLeave,{signal:Q}),$.addEventListener("pointermove",this._onHoverMove,{signal:Q}),$.addEventListener("pointerleave",this._clearHover,{signal:Q}),window.addEventListener("pointermove",this._trackPointer,{passive:!0,signal:Q}),$.addEventListener("click",this._onClickCapture,{capture:!0,signal:Q}),typeof ResizeObserver<"u")this._resizeObserver=new ResizeObserver(()=>{this.sync(this._frame!=null)}),this._resizeObserver.observe($)}_measure(){if(!this._routes)return;this._axis=getComputedStyle(this._routes).flexDirection.startsWith("column")?"y":"x",this._size={h:this._routes.offsetHeight,w:this._routes.offsetWidth};let $=this._routeElements().map((Z)=>Z.offsetWidth),Q=Math.min(...$);this._routes.parentElement?.toggleAttribute("compact",this._axis==="x"&&Q>0&&Q<y3)}_routeElements(){return Array.from(this._routes?.children??[]).filter(($)=>$ instanceof HTMLElement&&$.classList.contains("route"))}_activeRoute(){return this._routeElements().find(($)=>$.classList.contains("active"))}_rest($,Q){let Z=$?this._restRect($):void 0;if(!Z||Z.w===0||Z.h===0){this._hide();return}let J=!1;if(!this._initialized){this._initialized=!0;let X=q1;if(q1=null,X&&Date.now()-X.time<A5&&X.state.x+X.state.w<=this._size.w+1&&X.state.y+X.state.h<=this._size.h+1){if(this._current={...X.state},this._target={...X.target},this._velocity={...X.velocity},this._stretch={...X.stretch},this._trip={...X.trip},this._resumeFrom=X.frame,this._leadingLift=X.leadingLift,this._bar={...X.bar},this._visible=!0,J=!0,!D0())this._apply()}}if(!(this._visible&&(Q||J))||D0()){this._snap(Z);return}this._travel(Z)}_travel($){if(this._kick($),this._target={...$,lift:this._pointer?this._target.lift:0},this._dropOnArrival=!1,!(X1.every((Z)=>Math.abs(this._current[Z]-this._target[Z])<0.5)&&Math.abs(this._stretch.speed)<1))this._start()}_kick($){let Q=this._axis,Z=Q==="x"?"w":"h",J=$[Q]+$[Z]/2-(this._target[Q]+this._target[Z]/2);if(Math.abs(J)<1||D0())return;this._stretch.direction=Math.sign(J),this._stretch.speed+=t2*Math.abs(J),this._stretch.glass=!0;let X=Q==="x"?this._size.w:this._size.h,Y=this._target[Q],q=Y<=v3||Y+this._target[Z]>=X-v3,K=Math.abs(this._current.lift)>0.02;this._trip={active:!0,fromEnd:q,liftUntil:performance.now()+Q5,mix:K?this._trip.mix:1,mixV:K?this._trip.mixV:0}}_snap($){this._stop(),this._dropOnArrival=!1,this._current={...$,lift:0},this._target={...this._current},this._velocity={...Q0},this._stretch={direction:1,glass:!1,size:0,speed:0},this._visible=!0,this._apply()}_hide(){if(this._stop(),this._dropOnArrival=!1,this._visible=!1,this._velocity={...Q0},this._current.lift=0,this._lens?.classList.add("hidden"),this._cutRoutes(void 0),this._lens?.classList.remove("lifted"),this._tint)this._tint.style.clipPath="inset(50%)",this._tint.style.transform=""}_restRect($){let Q=B0($);if(Q.w===0||Q.h===0)return Q;let Z=this._routeElements(),J=this._axis,X=J==="x"?"w":"h",Y=Math.min(Q[J==="x"?"y":"x"],B0(Z[0])[J]),q=this._size[X],K=J==="y"?0:r(Math.min((Q[X]-y3)/2.8,T3-(Q[X]-w5)*j5),F5,T3),V=Math.max(Y,Q[J]-K),B=Math.min(q-Y,Q[J]+Q[X]+K);return{...Q,[J]:V,[X]:B-V}}_clearHold(){window.clearTimeout(this._settleTimer),this._settleTimer=void 0,this._held=void 0}_onPointerDown=($)=>{if(this._pointer||!$.isPrimary||$.button!==0)return;let Q=$.target?.closest?.(".route");if(!(Q instanceof HTMLElement)||Q.parentElement!==this._routes)return;this._clearHold(),this._measure(),this._pointer={dragging:!1,id:$.pointerId,route:Q,startX:$.clientX,startY:$.clientY},this._setPressed(!0),this._pressedAt=performance.now(),this._touching=$.pointerType!=="mouse";let Z=B0(Q);if(!this._visible)this._current={...Z,lift:0},this._target={...this._current},this._velocity={...Q0},this._visible=!0;this._liftedAt=performance.now(),this._kick(Z),this._target={...Z,lift:D0()?0:1},this._dropOnArrival=!1,this._start()};_onPointerMove=($)=>{let Q=this._pointer;if(!Q||$.pointerId!==Q.id||!this._routes)return;if(!Q.dragging){if(Math.hypot($.clientX-Q.startX,$.clientY-Q.startY)<x5)return;Q.dragging=!0;try{this._routes.setPointerCapture($.pointerId)}catch(H){}if(typeof PointerEvent<"u")Q.route.dispatchEvent(new PointerEvent("pointercancel"))}let Z=this._routeElements();if(Z.length===0)return;let J=this._axis,X=this._routes.getBoundingClientRect(),Y=J==="x"?$.clientX-X.left:$.clientY-X.top,q=B0(this._nearestRoute(Y)??Z[0]),K=J==="x"?q.w:q.h,V=B0(Z[0])[J],B=B0(Z[Z.length-1])[J],W=Y-K/2;if(W<V)W=V-(V-W)*u3;if(W>B)W=B+(W-B)*u3;this._target={...q,lift:this._target.lift,[J]:W},this._start()};_onPointerUp=($)=>{let Q=this._pointer;if(!Q||$.pointerId!==Q.id)return;let Z=Q.dragging?this._nearestRoute(this._lensCenter()):Q.route;this._release(Z,Q.dragging)};_onPointerCancel=($)=>{let Q=this._pointer;if(!Q||$.pointerId!==Q.id)return;this._release(void 0,Q.dragging)};_onPointerLeave=($)=>{let Q=this._pointer;if(!Q||$.pointerId!==Q.id||Q.dragging)return;this._release(void 0,!1)};_trackPointer=($)=>{this._pointerPosition={x:$.clientX,y:$.clientY}};_onHoverMove=($)=>{if($.pointerType!=="mouse")return;let Q=this._hoverBlockedAt;if(Q){if(Math.hypot($.clientX-Q.x,$.clientY-Q.y)<3)return;this._hoverBlockedAt=void 0}let Z=$.target?.closest?.(".route"),J=Z instanceof HTMLElement&&Z.parentElement===this._routes?Z:void 0;for(let X of this._routeElements())X.toggleAttribute("hovered",X===J)};_clearHover=()=>{for(let $ of this._routeElements())$.removeAttribute("hovered")};_watchTabs(){let $=this._routeElements().map((Z)=>Z.textContent?.trim()??"").join("\x00");if($===this._tabs)return;let Q=this._tabs===void 0;if(this._tabs=$,Q)return;this._clearHover(),this._hoverBlockedAt=this._pointerPosition}_onClickCapture=($)=>{if(!$.isTrusted)return;if(performance.now()<this._suppressClickUntil){$.preventDefault(),$.stopPropagation();return}let Q=$.target?.closest?.(".route"),Z=this._axis,J=Math.abs(this._current[Z]-this._target[Z])>m3;if(!(Q instanceof HTMLElement&&J)||Q.parentElement!==this._routes||D0())return;$.preventDefault(),$.stopPropagation(),requestAnimationFrame(()=>window.setTimeout(()=>Q.click(),0))};_release($,Q){let Z=this._pointer;if(this._pointer=void 0,this._setPressed(!1),Z?.dragging)try{this._routes?.releasePointerCapture(Z.id)}catch(X){}if(Q)this._suppressClickUntil=performance.now()+I5;if(!$){this._rest(this._activeRoute(),!0);return}let J=this._restRect($);if(Q)this._kick(J);if(this._target={...J,lift:0},this._dropOnArrival=!1,this._held=$,this._settleTimer=window.setTimeout(()=>{this._clearHold(),this.sync()},S5),this._start(),Q&&$!==this._activeRoute())$.click()}_setPressed($){this._routes?.closest(".inavbar-card")?.toggleAttribute("pressed",$)}_lensCenter(){return this._axis==="x"?this._target.x+this._target.w/2:this._target.y+this._target.h/2}_nearestRoute($){let Q,Z=Number.POSITIVE_INFINITY;for(let J of this._routeElements()){let X=B0(J),Y=this._axis==="x"?X.x+X.w/2:X.y+X.h/2,q=Math.abs(Y-$);if(q<Z)Q=J,Z=q}return Q}_start(){if(D0()||typeof requestAnimationFrame>"u"){this._current={...this._target,lift:0},this._target.lift=0,this._velocity={...Q0},this._stretch={direction:1,glass:!1,size:0,speed:0},this._dropOnArrival=!1,this._apply();return}if(this._frame!=null)return;this._lastFrameTime=this._resumeFrom,this._resumeFrom=0,this._animating=!0,this._frame=requestAnimationFrame(this._tick)}_stop(){if(this._frame!=null)cancelAnimationFrame(this._frame);this._frame=void 0,this._animating=!1}_tick=($)=>{this._frame=void 0;let Q=this._lastFrameTime?($-this._lastFrameTime)/1000:0;this._lastFrameTime=$;let Z=Math.max(1,Math.ceil(Math.min(Q,d3)/0.004)),J=Math.min(Q,d3)/Z;for(let q=0;q<Z&&J>0;q++){let K=performance.now(),V=this._trip;if(this._pointer&&K-this._pressedAt>V5)V.active=!1;let B=V.active?1:0;V.mixV+=(-C3*(V.mix-B)-E3*V.mixV)*J,V.mix+=V.mixV*J;for(let M of X1){let P=M==="lift",D=!P?s2:V.active?Z5:C3,O=!P?i2:V.active?J5:E3,_=P&&V.active&&K<V.liftUntil?1:this._target[M],Z0=-D*(this._current[M]-_)-O*this._velocity[M];this._velocity[M]+=Z0*J,this._current[M]+=this._velocity[M]*J}let W=Math.max(0,this._current.lift);this._leadingLift=W>=this._leadingLift?W:this._leadingLift+(W-this._leadingLift)*J/z5;let U=this._stretch,H=U.size<0&&U.speed>0;if(U.speed+=(-(H?e2:a2)*U.size-(H?$5:o2)*U.speed)*J,U.size+=U.speed*J,U.size<=0)U.glass=!1;let G=this._bar,R=this._touching&&(this._pointer||performance.now()-this._pressedAt<g3)?1:0,I=r((this._touching?this._dragDistance():0)*L5,-Y1,Y1);G.swellV+=(-f3*(G.swell-R)-h3*G.swellV)*J,G.swell+=G.swellV*J,G.leanV+=(-f3*(G.lean-I)-h3*G.leanV)*J,G.lean+=G.leanV*J}let X=this._axis;if(this._dropOnArrival&&!this._pointer&&Math.abs(this._current[X]-this._target[X])<m3&&performance.now()-this._liftedAt>N5)this._target.lift=0,this._dropOnArrival=!1;if(this._apply(),!(this._pointer||this._dropOnArrival)&&X1.every((q)=>Math.abs(this._current[q]-this._target[q])<(q==="lift"?0.005:0.25)&&Math.abs(this._velocity[q])<(q==="lift"?0.05:4))&&[this._bar.lean,this._bar.leanV,this._bar.swell,this._bar.swellV].every((q)=>Math.abs(q)<0.004)&&performance.now()>=this._trip.liftUntil&&this._leadingLift<0.02&&Math.abs(this._stretch.size)<0.15&&Math.abs(this._stretch.speed)<1.5&&performance.now()-this._pressedAt>=g3){this._animating=!1,this._leadingLift=0,this._current={...this._target},this._velocity={...Q0},this._stretch={...this._stretch,glass:!1,size:0,speed:0},this._bar={lean:0,leanV:0,swell:0,swellV:0},this._apply();return}this._frame=requestAnimationFrame(this._tick)};_cutRoutes($,Q=0){for(let Z of this._routeElements()){let J=Z.querySelector(":scope > .route-content")??Z.firstElementChild;if(!J)continue;let X=Z.offsetLeft+J.offsetLeft,Y=Z.offsetTop+J.offsetTop,q=J.offsetWidth,K=J.offsetHeight,V=24;if(!($&&$.x<X+q+V&&$.x+$.w>X-V&&$.y<Y+K+V&&$.y+$.h>Y-V)){if(J.style.clipPath)J.style.clipPath="";continue}let W=(G)=>G.toFixed(2),U=`M${-V} ${-V}H${W(q+V)}V${W(K+V)}H${-V}Z`,H=K1({...$,x:$.x-X,y:$.y-Y},Q);J.style.clipPath=`path(evenodd, "${U}${H}")`}}_dragDistance(){let $=this._pointer,Q=this._pointerPosition;if(!($?.dragging&&Q))return 0;return this._axis==="x"?Q.x-$.startX:Q.y-$.startY}_moveBar($){let Q=this._routes?.parentElement;if(!Q)return;let{lean:Z,swell:J}=this._bar;if(Math.abs(Z)<0.01&&Math.abs(J)<0.002){if(Q.style.transform)Q.style.transform="";return}let X=1+M5*J,Y=X+P5*Math.abs(Z)/Y1,q=Z.toFixed(2);Q.style.transform=$?`translate3d(${q}px, 0, 0) scale(${Y.toFixed(4)}, ${X.toFixed(4)})`:`translate3d(0, ${q}px, 0) scale(${X.toFixed(4)}, ${Y.toFixed(4)})`}_apply(){if(!(this._lens&&this._tint&&this._visible))return;let $=this._axis==="x",Q=r(this._current.lift,-0.5,1.2),Z=this._stretch.glass?r(this._stretch.size/W5,0,1):0,J=Math.max(r(Q,0,1),Z),X=this._trip.mix,Y=(J0,c)=>J0+(c-J0)*X,q=Math.max(r(Q,0,Y(1.2,1)),Z),{x:K,y:V,w:B,h:W}=this._current,U=this._stretch.direction>0,H=Y(Q*b3,this._leadingLift*X5*(this._trip.fromEnd?K5:1)),G=Q*Y(b3,Y5),R=U?G:H,I=q*Y(H5,q5);if($)K-=R,B+=H+G,V-=I,W+=I*2;else V-=R,W+=H+G,K-=I,B+=I*2;let M=$?B:W,P=this._stretch.size<0?1-r(Q,0,1):1,D=Math.max(this._stretch.size*P,-B5*M),O=this._stretch.direction>0?D:0;if($)K-=O,B+=D;else V-=O,W+=D;let _=$?this._size.w:this._size.h;if(_>0){let J0=$?B:W,c=$?K:V,I0=c<j$?j$-c:c+J0>_-j$?_-j$-(c+J0):0;if($)K+=I0;else V+=I0}let Z0=$?this._current.w:this._current.h,m=Math.max(0,Z0-($?B:W))*U5;if($)V-=m/2,W+=m;else K-=m/2,B+=m;let h=r(D/(G5*M),0,1);if(this._pointer?.dragging){let J0=Math.abs($?this._velocity.x:this._velocity.y),c=r(J0/D5,0,R5),I0=B*c*($?1:-0.3),F1=W*c*($?-0.3:1);K-=I0/2,V-=F1/2,B=Math.max(0,B+I0),W=Math.max(0,W+F1)}let E=this._lens;E.style.transform=`translate3d(${K.toFixed(2)}px, ${V.toFixed(2)}px, 0)`,E.style.width=`${B.toFixed(2)}px`,E.style.height=`${W.toFixed(2)}px`,E.classList.remove("hidden"),E.classList.toggle("lifted",J>0.02),E.style.setProperty("--inavbar-lens-lift",J.toFixed(3)),this._moveBar($),this._onResize?.(B,W),this._cutRoutes({h:W,w:B,x:K,y:V},h);let g=1+k5*J,U0=K+B/2,G0=V+W/2,N0=B/g,S0=W/g,S$=U0-N0/2,I$=G0-S0/2;this._tint.style.transformOrigin=`${U0.toFixed(2)}px ${G0.toFixed(2)}px`,this._tint.style.transform=g>1.001?`scale(${g.toFixed(4)})`:"",this._tint.style.clipPath=`path("${K1({h:S0,w:N0,x:S$,y:I$},h)}")`,E.style.clipPath=`path("${K1({h:W,w:B,x:0,y:0},h)}")`;let[o0,t0]=c3(B,W,h);E.style.borderRadius=`${o0.toFixed(2)}px / ${t0.toFixed(2)}px`,this._handOff()}_handOff(){q1={bar:{...this._bar},frame:this._animating?this._lastFrameTime:0,leadingLift:this._leadingLift,state:{...this._current},stretch:{...this._stretch},target:{...this._target},time:Date.now(),trip:{...this._trip},velocity:{...this._velocity}}}}V1();e();v();U$();var i3="2.1.0";window.customCards=window.customCards||[];window.customCards.push({description:"Liquid Glass tab bar: a floating glass capsule on mobile and a flexible desktop nav that can be placed on any side.",documentationURL:"https://sitapix.github.io/lovelace-inavbar-card/",name:"iNavbar card",preview:!0,type:"inavbar-card"});class H1 extends p{constructor(){super(...arguments);this._routes=[];this.focusedPopup=null}_mediaPlayer=new i$(this);_lens=new z1(this,($,Q)=>this._refraction.resizeLens($,Q));_refraction=new J1(this);_desktopQuery;_mediaPlayerPosition=null;_isHidden=!1;_barSpace=0;_barObserver;_observedBar;_rawConfig;_unsubscribeSharedTemplates;set hass($){if(this._hass=$,this.toggleAttribute("dark",!!$?.themes?.darkMode),this._rawConfig?.template)H$($);let{visible:Q}=this._mediaPlayer.isVisible();this._mediaPlayerPosition=Q?this._mediaPlayer.desktop_position:null}get isInEditMode(){return!!this._inEditDashboardMode||!!this._inEditCardMode||!!this._inPreviewMode}get desktopPosition(){return e1(f0,this.config?.desktop?.position)??"bottom"}static getStubConfig(){return t1}static async getConfigElement(){return await Promise.resolve().then(() => (z2(),K2)),document.createElement("inavbar-card-editor")}connectedCallback(){super.connectedCallback(),W$(this),this._detectModes(),this._watchDesktop(),this._injectStyles(),this._applyDashboardPadding(),this._unsubscribeSharedTemplates=G$(this._applyTemplate),this._applyTemplate(),window.addEventListener("location-changed",this._onLocationChanged),window.addEventListener("popstate",this._onLocationChanged)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("location-changed",this._onLocationChanged),window.removeEventListener("popstate",this._onLocationChanged),this._lens.disconnect(),this._unsubscribeSharedTemplates?.(),this._unwatchDesktop(),this._barObserver?.disconnect(),this._barObserver=void 0,this._observedBar=void 0,m$(this),this.focusedPopup=null}setConfig($){this._rawConfig=$;let Q=$;if($?.template){let Z=V0()[$.template];if(Z)Q=j0(Z,$);else if(L0()===null)return;else console.warn(`[inavbar-card] Template "${$.template}" not found. Please refer to "templates" documentation for more information.

${z0.template}
`)}if(!Q.routes)throw Error('"routes" param is required for iNavbar card');if(JSON.stringify(Q)===JSON.stringify(this.config))return;if(this._routes=Q.routes.map((Z)=>new $1(this,Z)),this.config=Q,this.isConnected)this._watchDesktop(),this._injectStyles()}_injectStyles(){J3(this,n3(),this.config?.styles?Z$(this.config.styles):x``)}_applyTemplate=()=>{if(!this._rawConfig?.template)return;try{this.setConfig(this._rawConfig)}catch($){console.error("[inavbar-card]",$)}};willUpdate($){super.willUpdate($),this._isHidden=this._shouldHide()}updated($){if(super.updated($),this._watchBarSize(),$.has("config")||$.has("isDesktop"))this._barSpace=this._measureBarSpace();this._applyDashboardPadding(),this._lens.sync();let Q=this._refraction.isEnabled(this.config?.glass?.refraction);this.toggleAttribute("refraction",Q),this._refraction.sync(Q)}render(){if(!this.config||this._isHidden)return z``;let $=this.isDesktop?"desktop":"mobile",Q=this.isInEditMode?"edit-mode":"",Z=(this.config.mobile?.mode??j.mobile.mode)==="floating"?"floating":"",J=this.isDesktop&&this.config.desktop?.mode==="docked"?"docked":"",X=!this.isDesktop&&this.config.mobile?.safe_area?"safe-area":"",Y=this._shouldRenderMediaPlayerInsideNavbar(),q=this.isDesktop?J!=="docked":Z==="floating",K=(G)=>q?this._routes.filter((R)=>R.detached===G).map((R)=>R.renderDetached()).filter(Boolean):[],V=q?this._routes.filter((G)=>!G.detached):this._routes,B=K("start"),W=K("end"),U=V.map((G)=>G.render()).filter(Boolean),H=T({"--inavbar-detached-count":B.length+W.length,"--inavbar-tab-count":U.length});return z`
      ${!Y?this._mediaPlayer.render({isInsideNavbar:!1}):z``}
      <div
        class="navbar ${Q} ${$} ${this.desktopPosition} ${Z} ${J} ${X}">
        ${Y?this._mediaPlayer.render({isInsideNavbar:!0}):z``}
        <div class="navbar-row" style=${H}>
          ${B}
          <ha-card
            class="inavbar-card ${$} ${this.desktopPosition} ${Z} ${J}">
            <div class="glass"></div>
            <div class="routes">
              <div class="lens hidden"></div>
              ${U}
              <div class="tint" aria-hidden="true" inert>
                ${V.map((G)=>G.renderTint()).filter(Boolean)}
              </div>
            </div>
          </ha-card>
          ${W}
        </div>
      </div>
      ${this.focusedPopup??z``} ${this._refraction.render()}
    `}_shouldRenderMediaPlayerInsideNavbar(){if(!this.isDesktop)return!0;if(this.isInEditMode)return!0;if(this.hidden)return!1;let $=this._mediaPlayer.desktop_position,Q=this.desktopPosition;return Q==="bottom"&&$==="bottom-center"||Q==="top"&&$==="top-center"}_watchDesktop(){let $=`(min-width: ${this.config?.desktop?.min_width??768}px)`;if(this._desktopQuery?.media===$){this.isDesktop=this._desktopQuery.matches;return}this._unwatchDesktop(),this._desktopQuery=window.matchMedia($),this._desktopQuery.addEventListener("change",this._onDesktopChange),this.isDesktop=this._desktopQuery.matches}_unwatchDesktop(){this._desktopQuery?.removeEventListener("change",this._onDesktopChange),this._desktopQuery=void 0}_onDesktopChange=($)=>{this.isDesktop=$.matches};_onLocationChanged=()=>{this.requestUpdate()};_applyDashboardPadding(){if(!this.isConnected)return;if(this._isHidden||this.isInEditMode)m$(this);else B3(this,this.config,this._mediaPlayerPosition,{[this.isDesktop?"desktop":"mobile"]:this._barSpace})}_watchBarSize(){let $=this.shadowRoot?.querySelector(".navbar-row")??void 0;if($===this._observedBar)return;if(this._observedBar=$,this._barObserver?.disconnect(),!$||typeof ResizeObserver>"u")return;this._barObserver??=new ResizeObserver(()=>{this._barSpace=this._measureBarSpace(),this._applyDashboardPadding()}),this._barObserver.observe($)}_measureBarSpace(){let $=this.shadowRoot?.querySelector(".navbar-row");if(!$)return 0;let Z=this.isDesktop&&["left","right"].includes(this.desktopPosition)?$.offsetWidth:$.offsetHeight;if(!Z)return 0;let J;if(!this.isDesktop)J=window.innerHeight-$.getBoundingClientRect().bottom;else if(this.config?.desktop?.mode==="docked")J=0;else J=Number.parseFloat(getComputedStyle($).getPropertyValue("--inavbar-edge-inset"));return Math.round(Z+Math.max(0,J||0)*2)}_shouldHide(){if(this.isInEditMode)return!1;let $=F(this._hass,this,this.config?.desktop?.hidden),Q=F(this._hass,this,this.config?.mobile?.hidden);return!this.isInEditMode&&(this.isDesktop&&$||!this.isDesktop&&Q)}_detectModes(){let $=document.querySelector("body > home-assistant");this._inEditDashboardMode=this.parentElement?.closest("hui-card-edit-mode")!=null,this._inEditCardMode=!!$?.shadowRoot?.querySelector("hui-dialog-edit-card")?.shadowRoot?.querySelector("ha-dialog"),this._inPreviewMode=this.parentElement?.closest(".card > .preview")!=null}}L([K0({attribute:!1})],H1.prototype,"_hass",void 0),L([N()],H1.prototype,"_inEditDashboardMode",void 0),L([N()],H1.prototype,"_inEditCardMode",void 0),L([N()],H1.prototype,"_inPreviewMode",void 0),L([N()],H1.prototype,"config",void 0),L([N()],H1.prototype,"_routes",void 0),L([N()],H1.prototype,"focusedPopup",void 0),L([N()],H1.prototype,"isDesktop",void 0),H1=L([K$("inavbar-card")],H1);console.info(`%c inavbar-card%cv${i3} `,`background-color: #555;
      padding: 6px 8px;
      padding-right: 6px;
      color: #fff;
      font-weight: 800;
      font-family: 'Segoe UI', Roboto, system-ui, sans-serif;
      text-shadow: 0 1px 0 rgba(1, 1, 1, 0.3);
      border-radius: 16px 0 0 16px;`,`background-color:rgb(0, 135, 197);
      padding: 6px 8px;
      padding-left: 6px;
      color: #fff;
      font-weight: 800;
      font-family: 'Segoe UI', Roboto, system-ui, sans-serif;
      text-shadow: 0 1px 0 rgba(1, 1, 1, 0.3);
      border-radius: 0 16px 16px 0;`);export{H1 as InavbarCard};
