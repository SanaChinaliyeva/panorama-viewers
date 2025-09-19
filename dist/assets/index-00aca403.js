import{r as Be,a as hd,R as gn,L as Lc,u as mm,b as gm,d as Vr,B as vm}from"./vendor-b11c5aaa.js";import{V as _m,I as xm,a as ym,D as Em,S as Mm,b as Ln,M as dd,c as wm,d as Ic,P as bm,e as Sm,G as Tm,T as Am,f as Cm,Q as Rm,O as Pm,g as Lm,h as Nc,C as Im,s as Gr}from"./panorama-910cb170.js";import{Q as Nm,a as Dm}from"./ui-b9f5b9f3.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var ud={exports:{}},Da={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Um=Be,Om=Symbol.for("react.element"),Fm=Symbol.for("react.fragment"),km=Object.prototype.hasOwnProperty,zm=Um.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Bm={key:!0,ref:!0,__self:!0,__source:!0};function fd(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)km.call(e,i)&&!Bm.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Om,type:t,key:s,ref:a,props:r,_owner:zm.current}}Da.Fragment=Fm;Da.jsx=fd;Da.jsxs=fd;ud.exports=Da;var jl=ud.exports;const Hm=jl.Fragment,A=jl.jsx,X=jl.jsxs;var zo={},Dc=hd;zo.createRoot=Dc.createRoot,zo.hydrateRoot=Dc.hydrateRoot;var Ht=function(){return Ht=Object.assign||function(e){for(var n,i=1,r=arguments.length;i<r;i++){n=arguments[i];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(e[s]=n[s])}return e},Ht.apply(this,arguments)};function Sr(t,e,n){if(n||arguments.length===2)for(var i=0,r=e.length,s;i<r;i++)(s||!(i in e))&&(s||(s=Array.prototype.slice.call(e,0,i)),s[i]=e[i]);return t.concat(s||Array.prototype.slice.call(e))}var xt="-ms-",Qr="-moz-",dt="-webkit-",pd="comm",Ua="rule",Zl="decl",Vm="@import",md="@keyframes",Gm="@layer",gd=Math.abs,Kl=String.fromCharCode,Bo=Object.assign;function Wm(t,e){return kt(t,0)^45?(((e<<2^kt(t,0))<<2^kt(t,1))<<2^kt(t,2))<<2^kt(t,3):0}function vd(t){return t.trim()}function jn(t,e){return(t=e.exec(t))?t[0]:t}function nt(t,e,n){return t.replace(e,n)}function sa(t,e,n){return t.indexOf(e,n)}function kt(t,e){return t.charCodeAt(e)|0}function Tr(t,e,n){return t.slice(e,n)}function Un(t){return t.length}function _d(t){return t.length}function Zr(t,e){return e.push(t),t}function Xm(t,e){return t.map(e).join("")}function Uc(t,e){return t.filter(function(n){return!jn(n,e)})}var Oa=1,Ar=1,xd=0,_n=0,Nt=0,Dr="";function Fa(t,e,n,i,r,s,a,o){return{value:t,root:e,parent:n,type:i,props:r,children:s,line:Oa,column:Ar,length:a,return:"",siblings:o}}function ci(t,e){return Bo(Fa("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},e)}function Ki(t){for(;t.root;)t=ci(t.root,{children:[t]});Zr(t,t.siblings)}function $m(){return Nt}function Ym(){return Nt=_n>0?kt(Dr,--_n):0,Ar--,Nt===10&&(Ar=1,Oa--),Nt}function Cn(){return Nt=_n<xd?kt(Dr,_n++):0,Ar++,Nt===10&&(Ar=1,Oa++),Nt}function Bi(){return kt(Dr,_n)}function aa(){return _n}function ka(t,e){return Tr(Dr,t,e)}function Ho(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function qm(t){return Oa=Ar=1,xd=Un(Dr=t),_n=0,[]}function jm(t){return Dr="",t}function no(t){return vd(ka(_n-1,Vo(t===91?t+2:t===40?t+1:t)))}function Zm(t){for(;(Nt=Bi())&&Nt<33;)Cn();return Ho(t)>2||Ho(Nt)>3?"":" "}function Km(t,e){for(;--e&&Cn()&&!(Nt<48||Nt>102||Nt>57&&Nt<65||Nt>70&&Nt<97););return ka(t,aa()+(e<6&&Bi()==32&&Cn()==32))}function Vo(t){for(;Cn();)switch(Nt){case t:return _n;case 34:case 39:t!==34&&t!==39&&Vo(Nt);break;case 40:t===41&&Vo(t);break;case 92:Cn();break}return _n}function Jm(t,e){for(;Cn()&&t+Nt!==47+10;)if(t+Nt===42+42&&Bi()===47)break;return"/*"+ka(e,_n-1)+"*"+Kl(t===47?t:Cn())}function Qm(t){for(;!Ho(Bi());)Cn();return ka(t,_n)}function eg(t){return jm(oa("",null,null,null,[""],t=qm(t),0,[0],t))}function oa(t,e,n,i,r,s,a,o,l){for(var c=0,d=0,p=a,m=0,v=0,w=0,M=1,g=1,f=1,P=0,b="",T=r,N=s,S=i,_=b;g;)switch(w=P,P=Cn()){case 40:if(w!=108&&kt(_,p-1)==58){sa(_+=nt(no(P),"&","&\f"),"&\f",gd(c?o[c-1]:0))!=-1&&(f=-1);break}case 34:case 39:case 91:_+=no(P);break;case 9:case 10:case 13:case 32:_+=Zm(w);break;case 92:_+=Km(aa()-1,7);continue;case 47:switch(Bi()){case 42:case 47:Zr(tg(Jm(Cn(),aa()),e,n,l),l);break;default:_+="/"}break;case 123*M:o[c++]=Un(_)*f;case 125*M:case 59:case 0:switch(P){case 0:case 125:g=0;case 59+d:f==-1&&(_=nt(_,/\f/g,"")),v>0&&Un(_)-p&&Zr(v>32?Fc(_+";",i,n,p-1,l):Fc(nt(_," ","")+";",i,n,p-2,l),l);break;case 59:_+=";";default:if(Zr(S=Oc(_,e,n,c,d,r,o,b,T=[],N=[],p,s),s),P===123)if(d===0)oa(_,e,S,S,T,s,p,o,N);else switch(m===99&&kt(_,3)===110?100:m){case 100:case 108:case 109:case 115:oa(t,S,S,i&&Zr(Oc(t,S,S,0,0,r,o,b,r,T=[],p,N),N),r,N,p,o,i?T:N);break;default:oa(_,S,S,S,[""],N,0,o,N)}}c=d=v=0,M=f=1,b=_="",p=a;break;case 58:p=1+Un(_),v=w;default:if(M<1){if(P==123)--M;else if(P==125&&M++==0&&Ym()==125)continue}switch(_+=Kl(P),P*M){case 38:f=d>0?1:(_+="\f",-1);break;case 44:o[c++]=(Un(_)-1)*f,f=1;break;case 64:Bi()===45&&(_+=no(Cn())),m=Bi(),d=p=Un(b=_+=Qm(aa())),P++;break;case 45:w===45&&Un(_)==2&&(M=0)}}return s}function Oc(t,e,n,i,r,s,a,o,l,c,d,p){for(var m=r-1,v=r===0?s:[""],w=_d(v),M=0,g=0,f=0;M<i;++M)for(var P=0,b=Tr(t,m+1,m=gd(g=a[M])),T=t;P<w;++P)(T=vd(g>0?v[P]+" "+b:nt(b,/&\f/g,v[P])))&&(l[f++]=T);return Fa(t,e,n,r===0?Ua:o,l,c,d,p)}function tg(t,e,n,i){return Fa(t,e,n,pd,Kl($m()),Tr(t,2,-2),0,i)}function Fc(t,e,n,i,r){return Fa(t,e,n,Zl,Tr(t,0,i),Tr(t,i+1,-1),i,r)}function yd(t,e,n){switch(Wm(t,e)){case 5103:return dt+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return dt+t+t;case 4789:return Qr+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return dt+t+Qr+t+xt+t+t;case 5936:switch(kt(t,e+11)){case 114:return dt+t+xt+nt(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return dt+t+xt+nt(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return dt+t+xt+nt(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return dt+t+xt+t+t;case 6165:return dt+t+xt+"flex-"+t+t;case 5187:return dt+t+nt(t,/(\w+).+(:[^]+)/,dt+"box-$1$2"+xt+"flex-$1$2")+t;case 5443:return dt+t+xt+"flex-item-"+nt(t,/flex-|-self/g,"")+(jn(t,/flex-|baseline/)?"":xt+"grid-row-"+nt(t,/flex-|-self/g,""))+t;case 4675:return dt+t+xt+"flex-line-pack"+nt(t,/align-content|flex-|-self/g,"")+t;case 5548:return dt+t+xt+nt(t,"shrink","negative")+t;case 5292:return dt+t+xt+nt(t,"basis","preferred-size")+t;case 6060:return dt+"box-"+nt(t,"-grow","")+dt+t+xt+nt(t,"grow","positive")+t;case 4554:return dt+nt(t,/([^-])(transform)/g,"$1"+dt+"$2")+t;case 6187:return nt(nt(nt(t,/(zoom-|grab)/,dt+"$1"),/(image-set)/,dt+"$1"),t,"")+t;case 5495:case 3959:return nt(t,/(image-set\([^]*)/,dt+"$1$`$1");case 4968:return nt(nt(t,/(.+:)(flex-)?(.*)/,dt+"box-pack:$3"+xt+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+dt+t+t;case 4200:if(!jn(t,/flex-|baseline/))return xt+"grid-column-align"+Tr(t,e)+t;break;case 2592:case 3360:return xt+nt(t,"template-","")+t;case 4384:case 3616:return n&&n.some(function(i,r){return e=r,jn(i.props,/grid-\w+-end/)})?~sa(t+(n=n[e].value),"span",0)?t:xt+nt(t,"-start","")+t+xt+"grid-row-span:"+(~sa(n,"span",0)?jn(n,/\d+/):+jn(n,/\d+/)-+jn(t,/\d+/))+";":xt+nt(t,"-start","")+t;case 4896:case 4128:return n&&n.some(function(i){return jn(i.props,/grid-\w+-start/)})?t:xt+nt(nt(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return nt(t,/(.+)-inline(.+)/,dt+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Un(t)-1-e>6)switch(kt(t,e+1)){case 109:if(kt(t,e+4)!==45)break;case 102:return nt(t,/(.+:)(.+)-([^]+)/,"$1"+dt+"$2-$3$1"+Qr+(kt(t,e+3)==108?"$3":"$2-$3"))+t;case 115:return~sa(t,"stretch",0)?yd(nt(t,"stretch","fill-available"),e,n)+t:t}break;case 5152:case 5920:return nt(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(i,r,s,a,o,l,c){return xt+r+":"+s+c+(a?xt+r+"-span:"+(o?l:+l-+s)+c:"")+t});case 4949:if(kt(t,e+6)===121)return nt(t,":",":"+dt)+t;break;case 6444:switch(kt(t,kt(t,14)===45?18:11)){case 120:return nt(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+dt+(kt(t,14)===45?"inline-":"")+"box$3$1"+dt+"$2$3$1"+xt+"$2box$3")+t;case 100:return nt(t,":",":"+xt)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return nt(t,"scroll-","scroll-snap-")+t}return t}function xa(t,e){for(var n="",i=0;i<t.length;i++)n+=e(t[i],i,t,e)||"";return n}function ng(t,e,n,i){switch(t.type){case Gm:if(t.children.length)break;case Vm:case Zl:return t.return=t.return||t.value;case pd:return"";case md:return t.return=t.value+"{"+xa(t.children,i)+"}";case Ua:if(!Un(t.value=t.props.join(",")))return""}return Un(n=xa(t.children,i))?t.return=t.value+"{"+n+"}":""}function ig(t){var e=_d(t);return function(n,i,r,s){for(var a="",o=0;o<e;o++)a+=t[o](n,i,r,s)||"";return a}}function rg(t){return function(e){e.root||(e=e.return)&&t(e)}}function sg(t,e,n,i){if(t.length>-1&&!t.return)switch(t.type){case Zl:t.return=yd(t.value,t.length,n);return;case md:return xa([ci(t,{value:nt(t.value,"@","@"+dt)})],i);case Ua:if(t.length)return Xm(n=t.props,function(r){switch(jn(r,i=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Ki(ci(t,{props:[nt(r,/:(read-\w+)/,":"+Qr+"$1")]})),Ki(ci(t,{props:[r]})),Bo(t,{props:Uc(n,i)});break;case"::placeholder":Ki(ci(t,{props:[nt(r,/:(plac\w+)/,":"+dt+"input-$1")]})),Ki(ci(t,{props:[nt(r,/:(plac\w+)/,":"+Qr+"$1")]})),Ki(ci(t,{props:[nt(r,/:(plac\w+)/,xt+"input-$1")]})),Ki(ci(t,{props:[r]})),Bo(t,{props:Uc(n,i)});break}return""})}}var ag={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},Cr=typeof process<"u"&&process.env!==void 0&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||"data-styled",Ed="active",Md="data-styled-version",za="6.1.19",Jl=`/*!sc*/
`,ya=typeof window<"u"&&typeof document<"u",og=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&process.env!==void 0&&{}.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&{}.REACT_APP_SC_DISABLE_SPEEDY!==""?{}.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&{}.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&process.env!==void 0&&{}.SC_DISABLE_SPEEDY!==void 0&&{}.SC_DISABLE_SPEEDY!==""&&{}.SC_DISABLE_SPEEDY!=="false"&&{}.SC_DISABLE_SPEEDY),lg={},Ba=Object.freeze([]),Rr=Object.freeze({});function wd(t,e,n){return n===void 0&&(n=Rr),t.theme!==n.theme&&t.theme||e||n.theme}var bd=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),cg=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,hg=/(^-|-$)/g;function kc(t){return t.replace(cg,"-").replace(hg,"")}var dg=/(a)(d)/gi,Ns=52,zc=function(t){return String.fromCharCode(t+(t>25?39:97))};function Go(t){var e,n="";for(e=Math.abs(t);e>Ns;e=e/Ns|0)n=zc(e%Ns)+n;return(zc(e%Ns)+n).replace(dg,"$1-$2")}var io,Sd=5381,vr=function(t,e){for(var n=e.length;n;)t=33*t^e.charCodeAt(--n);return t},Td=function(t){return vr(Sd,t)};function Ql(t){return Go(Td(t)>>>0)}function ug(t){return t.displayName||t.name||"Component"}function ro(t){return typeof t=="string"&&!0}var Ad=typeof Symbol=="function"&&Symbol.for,Cd=Ad?Symbol.for("react.memo"):60115,fg=Ad?Symbol.for("react.forward_ref"):60112,pg={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},mg={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Rd={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},gg=((io={})[fg]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},io[Cd]=Rd,io);function Bc(t){return("type"in(e=t)&&e.type.$$typeof)===Cd?Rd:"$$typeof"in t?gg[t.$$typeof]:pg;var e}var vg=Object.defineProperty,_g=Object.getOwnPropertyNames,Hc=Object.getOwnPropertySymbols,xg=Object.getOwnPropertyDescriptor,yg=Object.getPrototypeOf,Vc=Object.prototype;function Pd(t,e,n){if(typeof e!="string"){if(Vc){var i=yg(e);i&&i!==Vc&&Pd(t,i,n)}var r=_g(e);Hc&&(r=r.concat(Hc(e)));for(var s=Bc(t),a=Bc(e),o=0;o<r.length;++o){var l=r[o];if(!(l in mg||n&&n[l]||a&&l in a||s&&l in s)){var c=xg(e,l);try{vg(t,l,c)}catch{}}}}return t}function Hi(t){return typeof t=="function"}function ec(t){return typeof t=="object"&&"styledComponentId"in t}function ki(t,e){return t&&e?"".concat(t," ").concat(e):t||e||""}function Ea(t,e){if(t.length===0)return"";for(var n=t[0],i=1;i<t.length;i++)n+=e?e+t[i]:t[i];return n}function ps(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function Wo(t,e,n){if(n===void 0&&(n=!1),!n&&!ps(t)&&!Array.isArray(t))return e;if(Array.isArray(e))for(var i=0;i<e.length;i++)t[i]=Wo(t[i],e[i]);else if(ps(e))for(var i in e)t[i]=Wo(t[i],e[i]);return t}function tc(t,e){Object.defineProperty(t,"toString",{value:e})}function Vi(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(t," for more information.").concat(e.length>0?" Args: ".concat(e.join(", ")):""))}var Eg=function(){function t(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}return t.prototype.indexOfGroup=function(e){for(var n=0,i=0;i<e;i++)n+=this.groupSizes[i];return n},t.prototype.insertRules=function(e,n){if(e>=this.groupSizes.length){for(var i=this.groupSizes,r=i.length,s=r;e>=s;)if((s<<=1)<0)throw Vi(16,"".concat(e));this.groupSizes=new Uint32Array(s),this.groupSizes.set(i),this.length=s;for(var a=r;a<s;a++)this.groupSizes[a]=0}for(var o=this.indexOfGroup(e+1),l=(a=0,n.length);a<l;a++)this.tag.insertRule(o,n[a])&&(this.groupSizes[e]++,o++)},t.prototype.clearGroup=function(e){if(e<this.length){var n=this.groupSizes[e],i=this.indexOfGroup(e),r=i+n;this.groupSizes[e]=0;for(var s=i;s<r;s++)this.tag.deleteRule(i)}},t.prototype.getGroup=function(e){var n="";if(e>=this.length||this.groupSizes[e]===0)return n;for(var i=this.groupSizes[e],r=this.indexOfGroup(e),s=r+i,a=r;a<s;a++)n+="".concat(this.tag.getRule(a)).concat(Jl);return n},t}(),la=new Map,Ma=new Map,ca=1,Ds=function(t){if(la.has(t))return la.get(t);for(;Ma.has(ca);)ca++;var e=ca++;return la.set(t,e),Ma.set(e,t),e},Mg=function(t,e){ca=e+1,la.set(t,e),Ma.set(e,t)},wg="style[".concat(Cr,"][").concat(Md,'="').concat(za,'"]'),bg=new RegExp("^".concat(Cr,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),Sg=function(t,e,n){for(var i,r=n.split(","),s=0,a=r.length;s<a;s++)(i=r[s])&&t.registerName(e,i)},Tg=function(t,e){for(var n,i=((n=e.textContent)!==null&&n!==void 0?n:"").split(Jl),r=[],s=0,a=i.length;s<a;s++){var o=i[s].trim();if(o){var l=o.match(bg);if(l){var c=0|parseInt(l[1],10),d=l[2];c!==0&&(Mg(d,c),Sg(t,d,l[3]),t.getTag().insertRules(c,r)),r.length=0}else r.push(o)}}},Gc=function(t){for(var e=document.querySelectorAll(wg),n=0,i=e.length;n<i;n++){var r=e[n];r&&r.getAttribute(Cr)!==Ed&&(Tg(t,r),r.parentNode&&r.parentNode.removeChild(r))}};function Ag(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var Ld=function(t){var e=document.head,n=t||e,i=document.createElement("style"),r=function(o){var l=Array.from(o.querySelectorAll("style[".concat(Cr,"]")));return l[l.length-1]}(n),s=r!==void 0?r.nextSibling:null;i.setAttribute(Cr,Ed),i.setAttribute(Md,za);var a=Ag();return a&&i.setAttribute("nonce",a),n.insertBefore(i,s),i},Cg=function(){function t(e){this.element=Ld(e),this.element.appendChild(document.createTextNode("")),this.sheet=function(n){if(n.sheet)return n.sheet;for(var i=document.styleSheets,r=0,s=i.length;r<s;r++){var a=i[r];if(a.ownerNode===n)return a}throw Vi(17)}(this.element),this.length=0}return t.prototype.insertRule=function(e,n){try{return this.sheet.insertRule(n,e),this.length++,!0}catch{return!1}},t.prototype.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},t.prototype.getRule=function(e){var n=this.sheet.cssRules[e];return n&&n.cssText?n.cssText:""},t}(),Rg=function(){function t(e){this.element=Ld(e),this.nodes=this.element.childNodes,this.length=0}return t.prototype.insertRule=function(e,n){if(e<=this.length&&e>=0){var i=document.createTextNode(n);return this.element.insertBefore(i,this.nodes[e]||null),this.length++,!0}return!1},t.prototype.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},t.prototype.getRule=function(e){return e<this.length?this.nodes[e].textContent:""},t}(),Pg=function(){function t(e){this.rules=[],this.length=0}return t.prototype.insertRule=function(e,n){return e<=this.length&&(this.rules.splice(e,0,n),this.length++,!0)},t.prototype.deleteRule=function(e){this.rules.splice(e,1),this.length--},t.prototype.getRule=function(e){return e<this.length?this.rules[e]:""},t}(),Wc=ya,Lg={isServer:!ya,useCSSOMInjection:!og},wa=function(){function t(e,n,i){e===void 0&&(e=Rr),n===void 0&&(n={});var r=this;this.options=Ht(Ht({},Lg),e),this.gs=n,this.names=new Map(i),this.server=!!e.isServer,!this.server&&ya&&Wc&&(Wc=!1,Gc(this)),tc(this,function(){return function(s){for(var a=s.getTag(),o=a.length,l="",c=function(p){var m=function(f){return Ma.get(f)}(p);if(m===void 0)return"continue";var v=s.names.get(m),w=a.getGroup(p);if(v===void 0||!v.size||w.length===0)return"continue";var M="".concat(Cr,".g").concat(p,'[id="').concat(m,'"]'),g="";v!==void 0&&v.forEach(function(f){f.length>0&&(g+="".concat(f,","))}),l+="".concat(w).concat(M,'{content:"').concat(g,'"}').concat(Jl)},d=0;d<o;d++)c(d);return l}(r)})}return t.registerId=function(e){return Ds(e)},t.prototype.rehydrate=function(){!this.server&&ya&&Gc(this)},t.prototype.reconstructWithOptions=function(e,n){return n===void 0&&(n=!0),new t(Ht(Ht({},this.options),e),this.gs,n&&this.names||void 0)},t.prototype.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},t.prototype.getTag=function(){return this.tag||(this.tag=(e=function(n){var i=n.useCSSOMInjection,r=n.target;return n.isServer?new Pg(r):i?new Cg(r):new Rg(r)}(this.options),new Eg(e)));var e},t.prototype.hasNameForId=function(e,n){return this.names.has(e)&&this.names.get(e).has(n)},t.prototype.registerName=function(e,n){if(Ds(e),this.names.has(e))this.names.get(e).add(n);else{var i=new Set;i.add(n),this.names.set(e,i)}},t.prototype.insertRules=function(e,n,i){this.registerName(e,n),this.getTag().insertRules(Ds(e),i)},t.prototype.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},t.prototype.clearRules=function(e){this.getTag().clearGroup(Ds(e)),this.clearNames(e)},t.prototype.clearTag=function(){this.tag=void 0},t}(),Ig=/&/g,Ng=/^\s*\/\/.*$/gm;function Id(t,e){return t.map(function(n){return n.type==="rule"&&(n.value="".concat(e," ").concat(n.value),n.value=n.value.replaceAll(",",",".concat(e," ")),n.props=n.props.map(function(i){return"".concat(e," ").concat(i)})),Array.isArray(n.children)&&n.type!=="@keyframes"&&(n.children=Id(n.children,e)),n})}function Dg(t){var e,n,i,r=t===void 0?Rr:t,s=r.options,a=s===void 0?Rr:s,o=r.plugins,l=o===void 0?Ba:o,c=function(m,v,w){return w.startsWith(n)&&w.endsWith(n)&&w.replaceAll(n,"").length>0?".".concat(e):m},d=l.slice();d.push(function(m){m.type===Ua&&m.value.includes("&")&&(m.props[0]=m.props[0].replace(Ig,n).replace(i,c))}),a.prefix&&d.push(sg),d.push(ng);var p=function(m,v,w,M){v===void 0&&(v=""),w===void 0&&(w=""),M===void 0&&(M="&"),e=M,n=v,i=new RegExp("\\".concat(n,"\\b"),"g");var g=m.replace(Ng,""),f=eg(w||v?"".concat(w," ").concat(v," { ").concat(g," }"):g);a.namespace&&(f=Id(f,a.namespace));var P=[];return xa(f,ig(d.concat(rg(function(b){return P.push(b)})))),P};return p.hash=l.length?l.reduce(function(m,v){return v.name||Vi(15),vr(m,v.name)},Sd).toString():"",p}var Ug=new wa,Xo=Dg(),Nd=gn.createContext({shouldForwardProp:void 0,styleSheet:Ug,stylis:Xo});Nd.Consumer;gn.createContext(void 0);function $o(){return Be.useContext(Nd)}var Dd=function(){function t(e,n){var i=this;this.inject=function(r,s){s===void 0&&(s=Xo);var a=i.name+s.hash;r.hasNameForId(i.id,a)||r.insertRules(i.id,a,s(i.rules,a,"@keyframes"))},this.name=e,this.id="sc-keyframes-".concat(e),this.rules=n,tc(this,function(){throw Vi(12,String(i.name))})}return t.prototype.getName=function(e){return e===void 0&&(e=Xo),this.name+e.hash},t}(),Og=function(t){return t>="A"&&t<="Z"};function Xc(t){for(var e="",n=0;n<t.length;n++){var i=t[n];if(n===1&&i==="-"&&t[0]==="-")return t;Og(i)?e+="-"+i.toLowerCase():e+=i}return e.startsWith("ms-")?"-"+e:e}var Ud=function(t){return t==null||t===!1||t===""},Od=function(t){var e,n,i=[];for(var r in t){var s=t[r];t.hasOwnProperty(r)&&!Ud(s)&&(Array.isArray(s)&&s.isCss||Hi(s)?i.push("".concat(Xc(r),":"),s,";"):ps(s)?i.push.apply(i,Sr(Sr(["".concat(r," {")],Od(s),!1),["}"],!1)):i.push("".concat(Xc(r),": ").concat((e=r,(n=s)==null||typeof n=="boolean"||n===""?"":typeof n!="number"||n===0||e in ag||e.startsWith("--")?String(n).trim():"".concat(n,"px")),";")))}return i};function fi(t,e,n,i){if(Ud(t))return[];if(ec(t))return[".".concat(t.styledComponentId)];if(Hi(t)){if(!Hi(s=t)||s.prototype&&s.prototype.isReactComponent||!e)return[t];var r=t(e);return fi(r,e,n,i)}var s;return t instanceof Dd?n?(t.inject(n,i),[t.getName(i)]):[t]:ps(t)?Od(t):Array.isArray(t)?Array.prototype.concat.apply(Ba,t.map(function(a){return fi(a,e,n,i)})):[t.toString()]}function Fd(t){for(var e=0;e<t.length;e+=1){var n=t[e];if(Hi(n)&&!ec(n))return!1}return!0}var Fg=Td(za),kg=function(){function t(e,n,i){this.rules=e,this.staticRulesId="",this.isStatic=(i===void 0||i.isStatic)&&Fd(e),this.componentId=n,this.baseHash=vr(Fg,n),this.baseStyle=i,wa.registerId(n)}return t.prototype.generateAndInjectStyles=function(e,n,i){var r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,n,i):"";if(this.isStatic&&!i.hash)if(this.staticRulesId&&n.hasNameForId(this.componentId,this.staticRulesId))r=ki(r,this.staticRulesId);else{var s=Ea(fi(this.rules,e,n,i)),a=Go(vr(this.baseHash,s)>>>0);if(!n.hasNameForId(this.componentId,a)){var o=i(s,".".concat(a),void 0,this.componentId);n.insertRules(this.componentId,a,o)}r=ki(r,a),this.staticRulesId=a}else{for(var l=vr(this.baseHash,i.hash),c="",d=0;d<this.rules.length;d++){var p=this.rules[d];if(typeof p=="string")c+=p;else if(p){var m=Ea(fi(p,e,n,i));l=vr(l,m+d),c+=m}}if(c){var v=Go(l>>>0);n.hasNameForId(this.componentId,v)||n.insertRules(this.componentId,v,i(c,".".concat(v),void 0,this.componentId)),r=ki(r,v)}}return r},t}(),ms=gn.createContext(void 0);ms.Consumer;function zg(t){var e=gn.useContext(ms),n=Be.useMemo(function(){return function(i,r){if(!i)throw Vi(14);if(Hi(i)){var s=i(r);return s}if(Array.isArray(i)||typeof i!="object")throw Vi(8);return r?Ht(Ht({},r),i):i}(t.theme,e)},[t.theme,e]);return t.children?gn.createElement(ms.Provider,{value:n},t.children):null}var so={};function Bg(t,e,n){var i=ec(t),r=t,s=!ro(t),a=e.attrs,o=a===void 0?Ba:a,l=e.componentId,c=l===void 0?function(T,N){var S=typeof T!="string"?"sc":kc(T);so[S]=(so[S]||0)+1;var _="".concat(S,"-").concat(Ql(za+S+so[S]));return N?"".concat(N,"-").concat(_):_}(e.displayName,e.parentComponentId):l,d=e.displayName,p=d===void 0?function(T){return ro(T)?"styled.".concat(T):"Styled(".concat(ug(T),")")}(t):d,m=e.displayName&&e.componentId?"".concat(kc(e.displayName),"-").concat(e.componentId):e.componentId||c,v=i&&r.attrs?r.attrs.concat(o).filter(Boolean):o,w=e.shouldForwardProp;if(i&&r.shouldForwardProp){var M=r.shouldForwardProp;if(e.shouldForwardProp){var g=e.shouldForwardProp;w=function(T,N){return M(T,N)&&g(T,N)}}else w=M}var f=new kg(n,m,i?r.componentStyle:void 0);function P(T,N){return function(S,_,G){var R=S.attrs,C=S.componentStyle,F=S.defaultProps,se=S.foldedComponentIds,ee=S.styledComponentId,V=S.target,ie=gn.useContext(ms),K=$o(),he=S.shouldForwardProp||K.shouldForwardProp,J=wd(_,ie,F)||Rr,de=function(I,re,Y){for(var q,H=Ht(Ht({},re),{className:void 0,theme:Y}),W=0;W<I.length;W+=1){var _e=Hi(q=I[W])?q(H):q;for(var ce in _e)H[ce]=ce==="className"?ki(H[ce],_e[ce]):ce==="style"?Ht(Ht({},H[ce]),_e[ce]):_e[ce]}return re.className&&(H.className=ki(H.className,re.className)),H}(R,_,J),xe=de.as||V,Re={};for(var Oe in de)de[Oe]===void 0||Oe[0]==="$"||Oe==="as"||Oe==="theme"&&de.theme===J||(Oe==="forwardedAs"?Re.as=de.forwardedAs:he&&!he(Oe,xe)||(Re[Oe]=de[Oe]));var lt=function(I,re){var Y=$o(),q=I.generateAndInjectStyles(re,Y.styleSheet,Y.stylis);return q}(C,de),z=ki(se,ee);return lt&&(z+=" "+lt),de.className&&(z+=" "+de.className),Re[ro(xe)&&!bd.has(xe)?"class":"className"]=z,G&&(Re.ref=G),Be.createElement(xe,Re)}(b,T,N)}P.displayName=p;var b=gn.forwardRef(P);return b.attrs=v,b.componentStyle=f,b.displayName=p,b.shouldForwardProp=w,b.foldedComponentIds=i?ki(r.foldedComponentIds,r.styledComponentId):"",b.styledComponentId=m,b.target=i?r.target:t,Object.defineProperty(b,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(T){this._foldedDefaultProps=i?function(N){for(var S=[],_=1;_<arguments.length;_++)S[_-1]=arguments[_];for(var G=0,R=S;G<R.length;G++)Wo(N,R[G],!0);return N}({},r.defaultProps,T):T}}),tc(b,function(){return".".concat(b.styledComponentId)}),s&&Pd(b,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),b}function $c(t,e){for(var n=[t[0]],i=0,r=e.length;i<r;i+=1)n.push(e[i],t[i+1]);return n}var Yc=function(t){return Object.assign(t,{isCss:!0})};function Ze(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];if(Hi(t)||ps(t))return Yc(fi($c(Ba,Sr([t],e,!0))));var i=t;return e.length===0&&i.length===1&&typeof i[0]=="string"?fi(i):Yc(fi($c(i,e)))}function Yo(t,e,n){if(n===void 0&&(n=Rr),!e)throw Vi(1,e);var i=function(r){for(var s=[],a=1;a<arguments.length;a++)s[a-1]=arguments[a];return t(e,n,Ze.apply(void 0,Sr([r],s,!1)))};return i.attrs=function(r){return Yo(t,e,Ht(Ht({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)}))},i.withConfig=function(r){return Yo(t,e,Ht(Ht({},n),r))},i}var kd=function(t){return Yo(Bg,t)},at=kd;bd.forEach(function(t){at[t]=kd(t)});var Hg=function(){function t(e,n){this.rules=e,this.componentId=n,this.isStatic=Fd(e),wa.registerId(this.componentId+1)}return t.prototype.createStyles=function(e,n,i,r){var s=r(Ea(fi(this.rules,n,i,r)),""),a=this.componentId+e;i.insertRules(a,a,s)},t.prototype.removeStyles=function(e,n){n.clearRules(this.componentId+e)},t.prototype.renderStyles=function(e,n,i,r){e>2&&wa.registerId(this.componentId+e),this.removeStyles(e,i),this.createStyles(e,n,i,r)},t}();function Vg(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var i=Ze.apply(void 0,Sr([t],e,!1)),r="sc-global-".concat(Ql(JSON.stringify(i))),s=new Hg(i,r),a=function(l){var c=$o(),d=gn.useContext(ms),p=gn.useRef(c.styleSheet.allocateGSInstance(r)).current;return c.styleSheet.server&&o(p,l,c.styleSheet,d,c.stylis),gn.useLayoutEffect(function(){if(!c.styleSheet.server)return o(p,l,c.styleSheet,d,c.stylis),function(){return s.removeStyles(p,c.styleSheet)}},[p,l,c.styleSheet,d,c.stylis]),null};function o(l,c,d,p,m){if(s.isStatic)s.renderStyles(l,lg,d,m);else{var v=Ht(Ht({},c),{theme:wd(c,p,a.defaultProps)});s.renderStyles(l,v,d,m)}}return gn.memo(a)}function nc(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var i=Ea(Ze.apply(void 0,Sr([t],e,!1))),r=Ql(i);return new Dd(r,i)}const Gg={currentPanorama:null,panoramas:[],isLoading:!1,error:null};function Wg(t,e){switch(e.type){case"SET_LOADING":return{...t,isLoading:e.payload};case"SET_ERROR":return{...t,error:e.payload,isLoading:!1};case"SET_PANORAMAS":return{...t,panoramas:e.payload,isLoading:!1};case"SET_CURRENT_PANORAMA":return{...t,currentPanorama:e.payload};case"NAVIGATE_TO_PANORAMA":const n=t.panoramas.find(i=>i.id===e.payload);return{...t,currentPanorama:n||t.currentPanorama};default:return t}}const Xg=Be.createContext(void 0);function $g({children:t}){const[e,n]=Be.useReducer(Wg,Gg),i=a=>{n({type:"SET_CURRENT_PANORAMA",payload:a})},r=a=>{n({type:"NAVIGATE_TO_PANORAMA",payload:a})},s={currentPanorama:e.currentPanorama,panoramas:e.panoramas,isLoading:e.isLoading,error:e.error,setCurrentPanorama:i,navigateToPanorama:r};return A(Xg.Provider,{value:s,children:t})}const Yg={currentProject:null,projects:[],isLoading:!1,error:null};function qg(t,e){switch(e.type){case"SET_LOADING":return{...t,isLoading:e.payload};case"SET_ERROR":return{...t,error:e.payload,isLoading:!1};case"SET_PROJECTS":return{...t,projects:e.payload,isLoading:!1};case"SET_CURRENT_PROJECT":return{...t,currentProject:e.payload};default:return t}}const jg=Be.createContext(void 0);function Zg({children:t}){const[e,n]=Be.useReducer(qg,Yg),i=a=>{n({type:"SET_CURRENT_PROJECT",payload:a})},r=a=>e.projects.find(o=>o.id===a),s={currentProject:e.currentProject,projects:e.projects,isLoading:e.isLoading,error:e.error,setCurrentProject:i,getProjectById:r};return A(jg.Provider,{value:s,children:t})}const Kg=t=>{switch(t){case"primary":return Ze`
        background-color: ${({theme:e})=>e.colors.primary};
        color: ${({theme:e})=>e.colors.textInverse};
        border-color: ${({theme:e})=>e.colors.primary};

        &:hover:not(:disabled) {
          background-color: ${({theme:e})=>e.colors.primaryDark};
          border-color: ${({theme:e})=>e.colors.primaryDark};
        }
      `;case"secondary":return Ze`
        background-color: ${({theme:e})=>e.colors.surface};
        color: ${({theme:e})=>e.colors.textPrimary};
        border-color: ${({theme:e})=>e.colors.border};

        &:hover:not(:disabled) {
          background-color: ${({theme:e})=>e.colors.surfaceElevated};
          border-color: ${({theme:e})=>e.colors.secondary};
        }
      `;case"outline":return Ze`
        background-color: transparent;
        color: ${({theme:e})=>e.colors.primary};
        border-color: ${({theme:e})=>e.colors.primary};

        &:hover:not(:disabled) {
          background-color: ${({theme:e})=>e.colors.primary};
          color: ${({theme:e})=>e.colors.textInverse};
        }
      `;case"ghost":return Ze`
        background-color: transparent;
        color: ${({theme:e})=>e.colors.textSecondary};
        border-color: transparent;

        &:hover:not(:disabled) {
          background-color: ${({theme:e})=>e.colors.surface};
          color: ${({theme:e})=>e.colors.textPrimary};
        }
      `;case"danger":return Ze`
        background-color: ${({theme:e})=>e.colors.error};
        color: ${({theme:e})=>e.colors.textInverse};
        border-color: ${({theme:e})=>e.colors.error};

        &:hover:not(:disabled) {
          background-color: #dc2626;
          border-color: #dc2626;
        }
      `;default:return Ze``}},Jg=t=>{switch(t){case"sm":return Ze`
        padding: 0.5rem 0.75rem;
        font-size: ${({theme:e})=>e.fontSizes.xs};
        gap: 0.25rem;
      `;case"md":return Ze`
        padding: 0.625rem 1rem;
        font-size: ${({theme:e})=>e.fontSizes.sm};
        gap: 0.375rem;
      `;case"lg":return Ze`
        padding: 0.75rem 1.5rem;
        font-size: ${({theme:e})=>e.fontSizes.base};
        gap: 0.5rem;
      `;default:return Ze``}},Qg=at.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({theme:t})=>t.radii.md};
  font-weight: ${({theme:t})=>t.fontWeights.medium};
  line-height: 1;
  text-decoration: none;
  border: 1px solid transparent;
  transition: all ${({theme:t})=>t.transitions.fast};
  cursor: pointer;
  outline: none;
  position: relative;
  white-space: nowrap;

  ${({$variant:t})=>Kg(t)}
  ${({$size:t})=>Jg(t)}

  ${({$isLoading:t})=>t&&Ze`
      color: transparent;
      pointer-events: none;
    `}

  ${({$fullWidth:t})=>t&&Ze`
      width: 100%;
    `}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }

  &:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.primary};
    outline-offset: 2px;
  }
`,ev=at.span`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 1em;
  height: 1em;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    to {
      transform: translate(-50%, -50%) rotate(360deg);
    }
  }
`,qc=at.span`
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 1em;
    height: 1em;
  }
`,tv=at.span`
  display: flex;
  align-items: center;
  justify-content: center;
`,Dt=Be.forwardRef(({children:t,variant:e="primary",size:n="md",isLoading:i=!1,leftIcon:r,rightIcon:s,fullWidth:a=!1,className:o="",disabled:l,as:c,...d},p)=>X(Qg,{ref:p,as:c,className:o,disabled:l||i,$variant:e,$size:n,$isLoading:i,$fullWidth:a,...d,children:[i&&A(ev,{}),!i&&r&&A(qc,{$position:"left",children:r}),A(tv,{children:t}),!i&&s&&A(qc,{$position:"right",children:s})]}));Dt.displayName="Button";const nv=t=>{switch(t){case"default":return Ze`
        border: 1px solid ${({theme:e})=>e.colors.border};
      `;case"elevated":return Ze`
        box-shadow: ${({theme:e})=>e.shadows.md};
        border: none;
      `;case"outlined":return Ze`
        border: 2px solid ${({theme:e})=>e.colors.border};
        box-shadow: none;
      `;default:return Ze``}},iv=t=>{switch(t){case"none":return Ze`
        padding: 0;
      `;case"sm":return Ze`
        padding: ${({theme:e})=>e.spacing.md};
      `;case"md":return Ze`
        padding: ${({theme:e})=>e.spacing.lg};
      `;case"lg":return Ze`
        padding: ${({theme:e})=>e.spacing.xl};
      `;default:return Ze``}},rv=at.div`
  background-color: ${({theme:t})=>t.colors.surfaceElevated};
  border-radius: ${({theme:t})=>t.radii.lg};
  transition: all ${({theme:t})=>t.transitions.normal};
  overflow: hidden;

  ${({$variant:t})=>nv(t)}
  ${({$padding:t})=>iv(t)}

  ${({$hover:t})=>t&&Ze`
      cursor: pointer;

      &:hover {
        transform: translateY(-2px);
        box-shadow: ${({theme:e})=>e.shadows.lg};
      }
    `}

  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    ${({$padding:t})=>t==="sm"&&Ze`
        padding: ${({theme:e})=>e.spacing.sm};
      `}
    
    ${({$padding:t})=>t==="md"&&Ze`
        padding: ${({theme:e})=>e.spacing.md};
      `}
    
    ${({$padding:t})=>t==="lg"&&Ze`
        padding: ${({theme:e})=>e.spacing.lg};
      `}
  }
`;at.div`
  padding: ${({theme:t})=>t.spacing.lg};
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};

  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    padding: ${({theme:t})=>t.spacing.md};
  }
`;at.h3`
  font-size: ${({theme:t})=>t.fontSizes.lg};
  font-weight: ${({theme:t})=>t.fontWeights.semibold};
  margin-bottom: ${({theme:t})=>t.spacing.sm};
  color: ${({theme:t})=>t.colors.textPrimary};
`;at.p`
  font-size: ${({theme:t})=>t.fontSizes.sm};
  color: ${({theme:t})=>t.colors.textSecondary};
  margin: 0;
`;const sv=at.div`
  padding: ${({theme:t})=>t.spacing.lg};

  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    padding: ${({theme:t})=>t.spacing.md};
  }
`;at.div`
  padding: ${({theme:t})=>t.spacing.lg};
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  background-color: ${({theme:t})=>t.colors.surface};

  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    padding: ${({theme:t})=>t.spacing.md};
  }
`;at.img`
  width: 100%;
  height: auto;
  display: block;
`;at.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.sm};
  justify-content: flex-end;
  align-items: center;
`;const At=Be.forwardRef(({children:t,variant:e="default",padding:n="md",hover:i=!1,className:r="",...s},a)=>A(rv,{ref:a,className:r,$variant:e,$padding:n,$hover:i,...s,children:t}));At.displayName="Card";const av=nc`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,ov=nc`
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`,lv=at.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: ${({theme:t})=>t.zIndices.modal};
  padding: ${({theme:t})=>t.spacing.md};
  animation: ${av} ${({theme:t})=>t.transitions.normal} ease-out;

  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    padding: ${({theme:t})=>t.spacing.sm};
  }
`,cv=t=>{switch(t){case"sm":return Ze`
        width: 100%;
        max-width: 400px;
      `;case"md":return Ze`
        width: 100%;
        max-width: 500px;
      `;case"lg":return Ze`
        width: 100%;
        max-width: 700px;
      `;case"xl":return Ze`
        width: 100%;
        max-width: 900px;
      `;case"full":return Ze`
        width: 100%;
        height: 100%;
        max-width: none;
        max-height: none;
        border-radius: 0;
      `;default:return Ze``}},hv=at.div`
  background-color: ${({theme:t})=>t.colors.surfaceElevated};
  border-radius: ${({theme:t})=>t.radii.xl};
  box-shadow: ${({theme:t})=>t.shadows.xl};
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: ${ov} ${({theme:t})=>t.transitions.normal} ease-out;

  ${({$size:t})=>cv(t)}

  &:focus {
    outline: none;
  }

  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    width: 100%;
    max-width: none;
    margin: 0;

    ${({$size:t})=>t!=="full"&&Ze`
        max-height: 90vh;
      `}
  }
`,dv=at.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({theme:t})=>t.spacing.lg};
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  flex-shrink: 0;

  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    padding: ${({theme:t})=>t.spacing.md};
  }
`,uv=at.h2`
  font-size: ${({theme:t})=>t.fontSizes.xl};
  font-weight: ${({theme:t})=>t.fontWeights.semibold};
  color: ${({theme:t})=>t.colors.textPrimary};
  margin: 0;

  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    font-size: ${({theme:t})=>t.fontSizes.lg};
  }
`,fv=at.div`
  padding: ${({theme:t})=>t.spacing.lg};
  overflow-y: auto;
  flex: 1;

  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    padding: ${({theme:t})=>t.spacing.md};
  }
`,zd=({isOpen:t,onClose:e,title:n,children:i,size:r="md",closeOnOverlayClick:s=!0,closeOnEscape:a=!0,showCloseButton:o=!0,className:l=""})=>{const c=Be.useRef(null),d=Be.useRef(null);Be.useEffect(()=>(t?(d.current=document.activeElement,document.body.style.overflow="hidden",c.current&&c.current.focus()):(document.body.style.overflow="unset",d.current&&d.current.focus()),()=>{document.body.style.overflow="unset"}),[t]),Be.useEffect(()=>{const v=w=>{a&&w.key==="Escape"&&e()};return t&&document.addEventListener("keydown",v),()=>{document.removeEventListener("keydown",v)}},[t,a,e]);const p=v=>{s&&v.target===v.currentTarget&&e()};if(!t)return null;const m=A(lv,{onClick:p,children:X(hv,{ref:c,className:l,$size:r,role:"dialog","aria-modal":"true","aria-labelledby":n?"modal-title":void 0,tabIndex:-1,children:[(n||o)&&X(dv,{children:[n&&A(uv,{id:"modal-title",children:n}),o&&A(Dt,{variant:"ghost",size:"sm",onClick:e,"aria-label":"Close modal",children:A(pv,{})})]}),A(fv,{children:i})]})});return hd.createPortal(m,document.body)},pv=()=>X("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[A("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),A("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]}),mv=nc`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`,gv=t=>{switch(t){case"sm":return Ze`
        width: 16px;
        height: 16px;
        border-width: 2px;
      `;case"md":return Ze`
        width: 24px;
        height: 24px;
        border-width: 3px;
      `;case"lg":return Ze`
        width: 32px;
        height: 32px;
        border-width: 3px;
      `;case"xl":return Ze`
        width: 48px;
        height: 48px;
        border-width: 4px;
      `;default:return Ze``}},vv=t=>{switch(t){case"primary":return Ze`
        border-top-color: ${({theme:e})=>e.colors.primary};
        border-right-color: ${({theme:e})=>e.colors.primary};
        border-bottom-color: transparent;
        border-left-color: transparent;
      `;case"secondary":return Ze`
        border-top-color: ${({theme:e})=>e.colors.secondary};
        border-right-color: ${({theme:e})=>e.colors.secondary};
        border-bottom-color: transparent;
        border-left-color: transparent;
      `;case"current":return Ze`
        border-top-color: currentColor;
        border-right-color: currentColor;
        border-bottom-color: transparent;
        border-left-color: transparent;
      `;default:return Ze``}},_v=at.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,xv=at.div`
  display: inline-block;
  position: relative;
`,yv=at.div`
  display: block;
  border-radius: 50%;
  border: 3px solid transparent;
  animation: ${mv} 1.2s linear infinite;

  ${({$size:t})=>gv(t)}
  ${({$color:t})=>vv(t)}
`,Ev=at.p`
  font-size: ${({theme:t})=>t.fontSizes.sm};
  color: ${({theme:t})=>t.colors.textSecondary};
  text-align: center;
  margin: 0;
`,Ha=({size:t="md",color:e="primary",className:n="",text:i})=>X(_v,{className:n,children:[A(xv,{role:"status","aria-label":"Loading",children:A(yv,{$size:t,$color:e})}),i&&A(Ev,{children:i})]}),Mv=at.div`
  min-height: 100vh;
`,wv=at.section`
  background: linear-gradient(135deg, ${({theme:t})=>t.colors.primary} 0%, ${({theme:t})=>t.colors.accent} 100%);
  color: white;
  padding: ${({theme:t})=>t.spacing["2xl"]} 0;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="%23ffffff" fill-opacity="0.1"><circle cx="30" cy="30" r="2"/></g></svg>') repeat;
    opacity: 0.3;
  }
`,bv=at.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({theme:t})=>t.spacing["2xl"]};
  align-items: center;
  position: relative;
  z-index: 1;

  @media (max-width: ${({theme:t})=>t.breakpoints.lg}) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: ${({theme:t})=>t.spacing.xl};
  }
`,Sv=at.h1`
  font-size: ${({theme:t})=>t.fontSizes["4xl"]};
  font-weight: ${({theme:t})=>t.fontWeights.bold};
  line-height: ${({theme:t})=>t.lineHeights.tight};
  margin-bottom: ${({theme:t})=>t.spacing.lg};

  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    font-size: ${({theme:t})=>t.fontSizes["2xl"]};
  }
`,Tv=at.span`
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`,Av=at.p`
  font-size: ${({theme:t})=>t.fontSizes.lg};
  line-height: ${({theme:t})=>t.lineHeights.relaxed};
  margin-bottom: ${({theme:t})=>t.spacing.xl};
  opacity: 0.9;

  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    font-size: ${({theme:t})=>t.fontSizes.base};
  }
`,Cv=at.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.lg};

  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    flex-direction: column;
    align-items: center;
    gap: ${({theme:t})=>t.spacing.md};

    .btn {
      width: 100%;
      max-width: 300px;
    }
  }
`,Rv=at.section`
  padding: ${({theme:t})=>t.spacing["2xl"]} 0;
  background-color: ${({theme:t})=>t.colors.surface};

  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    padding: ${({theme:t})=>t.spacing.xl} 0;
  }
`,Pv=at.div`
  text-align: center;
  margin-bottom: ${({theme:t})=>t.spacing["2xl"]};

  h2 {
    font-size: ${({theme:t})=>t.fontSizes["3xl"]};
    margin-bottom: ${({theme:t})=>t.spacing.md};
    color: ${({theme:t})=>t.colors.textPrimary};

    @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
      font-size: ${({theme:t})=>t.fontSizes["2xl"]};
    }
  }

  p {
    font-size: ${({theme:t})=>t.fontSizes.lg};
    color: ${({theme:t})=>t.colors.textSecondary};
    line-height: ${({theme:t})=>t.lineHeights.relaxed};
  }
`,Lv=at.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.xl};

  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${({theme:t})=>t.spacing.lg};
  }
`,Iv=at(At)`
  text-align: center;
  transition: all ${({theme:t})=>t.transitions.normal};
`,Nv=at.div`
  font-size: 3rem;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  display: block;
`,Dv=at.h3`
  font-size: ${({theme:t})=>t.fontSizes.xl};
  font-weight: ${({theme:t})=>t.fontWeights.semibold};
  margin-bottom: ${({theme:t})=>t.spacing.md};
  color: ${({theme:t})=>t.colors.textPrimary};
`,Uv=at.p`
  color: ${({theme:t})=>t.colors.textSecondary};
  line-height: ${({theme:t})=>t.lineHeights.relaxed};
  margin: 0;
`,Ov=()=>X(Mv,{children:[A(wv,{children:A("div",{className:"container",children:X(bv,{children:[X("div",{children:[X(Sv,{children:["Explore Properties in",A(Tv,{children:" 360°"})]}),A(Av,{children:"Experience immersive property exploration with interactive panoramic views. Navigate through spaces, discover details, and connect with developers seamlessly."}),X(Cv,{children:[A(Dt,{size:"lg",as:Lc,to:"/explore",children:"Start Exploring"}),A(Dt,{variant:"outline",size:"lg",as:Lc,to:"/compare-viewers",children:"Compare Viewers"})]})]}),A("div",{children:A("div",{style:{textAlign:"center",fontSize:"8rem"},children:"🌐"})})]})})}),A(Rv,{children:X("div",{className:"container",children:[X(Pv,{children:[A("h2",{children:"Powerful Features"}),A("p",{children:"Everything you need for immersive property exploration"})]}),A(Lv,{children:[{icon:"🌐",title:"Interactive 360° Views",description:"Explore properties with immersive panoramic views that let you look around naturally."},{icon:"📍",title:"Smart Hotspots",description:"Click on interactive markers to get detailed information about specific areas and features."},{icon:"📱",title:"Mobile Optimized",description:"Seamless experience across all devices with touch-friendly controls and responsive design."},{icon:"⚡",title:"Fast Loading",description:"Optimized image delivery and progressive loading for smooth performance on any connection."},{icon:"🖼️",title:"Photo Galleries",description:"Browse categorized photo collections to see every detail of the property."},{icon:"📞",title:"Easy Contact",description:"Connect directly with property developers through integrated contact forms."}].map((e,n)=>A(Iv,{hover:!0,children:X(sv,{children:[A(Nv,{children:e.icon}),A(Dv,{children:e.title}),A(Uv,{children:e.description})]})},n))})]})})]}),Bd=({panorama:t,onMarkerClick:e,onViewChange:n,onLoadComplete:i,onError:r,className:s="",style:a})=>{const o=Be.useRef(null),l=Be.useRef(null),c=Be.useRef(null),[d,p]=Be.useState(!0),[m,v]=Be.useState(null);Be.useEffect(()=>{if(o.current)try{const M=new _m({container:o.current,autoRotate:!1,autoRotateSpeed:.5,controlBar:!1,reverseDragging:!1});l.current=M;const g=new xm(t.imageUrl);if(c.current=g,t.initialView&&(M.setCameraFov(t.initialView.fov),M.camera.position.set(Math.cos(t.initialView.yaw)*Math.cos(t.initialView.pitch),Math.sin(t.initialView.pitch),Math.sin(t.initialView.yaw)*Math.cos(t.initialView.pitch))),t.markers.forEach(f=>{const P=new ym(300,Em.Info);P.position.set(f.position.x,f.position.y,f.position.z),P.addHoverText(f.title),f.infoContent&&P.addHoverElement(w(f),200),P.addEventListener("click",()=>{e&&e(f),f.targetPanoramaId&&console.log("Navigate to panorama:",f.targetPanoramaId)}),g.add(P)}),g.addEventListener("load",()=>{p(!1),i&&i()}),g.addEventListener("error",f=>{v("Failed to load panorama"),p(!1),r&&r(new Error(f.message||"Failed to load panorama"))}),n){const f=()=>{const P=M.camera,b=new Mm;b.setFromVector3(P.position),n({pitch:b.phi-Math.PI/2,yaw:b.theta,fov:P.fov})};M.addEventListener("view-change",f)}return M.add(g),()=>{l.current&&l.current.dispose()}}catch(M){v("Failed to initialize panorama viewer"),p(!1),r&&M instanceof Error&&r(M)}},[t,e,n,i,r]);const w=M=>{const g=document.createElement("div");return g.className="panolens-marker-popup",g.innerHTML=`
      <div class="marker-popup-content">
        <h3>${M.infoContent.title}</h3>
        <p>${M.infoContent.description}</p>
        ${M.infoContent.images?M.infoContent.images.map(f=>`<img src="${f}" alt="${M.infoContent.title}" class="marker-image" />`).join(""):""}
      </div>
    `,g};return m?A("div",{className:`panolens-viewer error ${s}`,style:a,children:A("div",{className:"error-message",children:A("p",{children:m})})}):X("div",{className:`panolens-viewer ${s}`,style:a,children:[A("div",{ref:o,className:"panolens-container"}),d&&A("div",{className:"panolens-loading",children:A(Ha,{size:"lg",text:"Loading panorama..."})})]})};window.libpannellum=function(t,e,n){function i(d){function p(z,I){return z.level==1&&I.level!=1?-1:I.level==1&&z.level!=1?1:I.timestamp-z.timestamp}function m(z,I){return z.level!=I.level?z.level-I.level:z.diff-I.diff}function v(z,I,re,Y,q,H){this.vertices=z,this.side=I,this.level=re,this.x=Y,this.y=q,this.path=H.replace("%s",I).replace("%l",re).replace("%x",Y).replace("%y",q)}function w(z,I,re,Y,q){var H,ce=I.vertices;H=b(z,ce.slice(0,3));var W=b(z,ce.slice(3,6)),_e=b(z,ce.slice(6,9)),ce=b(z,ce.slice(9,12)),L=H[0]+W[0]+_e[0]+ce[0];if(L==-4||L==4?H=!1:(L=H[1]+W[1]+_e[1]+ce[1],H=L==-4||L==4?!1:H[2]+W[2]+_e[2]+ce[2]!=4),H){for(H=I.vertices,W=H[0]+H[3]+H[6]+H[9],_e=H[1]+H[4]+H[7]+H[10],ce=H[2]+H[5]+H[8]+H[11],L=Math.sqrt(W*W+_e*_e+ce*ce),ce=Math.asin(ce/L),W=Math.atan2(_e,W)-Y,W+=W>Math.PI?-2*Math.PI:W<-Math.PI?2*Math.PI:0,W=Math.abs(W),I.diff=Math.acos(Math.sin(re)*Math.sin(ce)+Math.cos(re)*Math.cos(ce)*Math.cos(W)),W=!1,_e=0;_e<S.nodeCache.length;_e++)if(S.nodeCache[_e].path==I.path){W=!0,S.nodeCache[_e].timestamp=S.nodeCacheTimestamp++,S.nodeCache[_e].diff=I.diff,S.currentNodes.push(S.nodeCache[_e]);break}if(W||(I.timestamp=S.nodeCacheTimestamp++,S.currentNodes.push(I),S.nodeCache.push(I)),I.level<S.level){var ce=V.cubeResolution*Math.pow(2,I.level-V.maxLevel),W=Math.ceil(ce*V.invTileResolution)-1,_e=ce%V.tileResolution*2,Fe=2*ce%V.tileResolution;Fe===0&&(Fe=V.tileResolution),_e===0&&(_e=2*V.tileResolution),L=.5,(I.x==W||I.y==W)&&(L=1-V.tileResolution/(V.tileResolution+Fe));var fe=1-L,ce=[],Ge=L,Te=L,He=L,pe=fe,le=fe,ke=fe;for(Fe<V.tileResolution&&(I.x==W&&I.y!=W?(le=Te=.5,(I.side=="d"||I.side=="u")&&(ke=He=.5)):I.x!=W&&I.y==W&&(pe=Ge=.5,I.side=="l"||I.side=="r")&&(ke=He=.5)),_e<=V.tileResolution&&(I.x==W&&(Ge=0,pe=1,I.side=="l"||I.side=="r")&&(He=0,ke=1),I.y==W&&(Te=0,le=1,I.side=="d"||I.side=="u")&&(He=0,ke=1)),Fe=[H[0],H[1],H[2],H[0]*Ge+H[3]*pe,H[1]*L+H[4]*fe,H[2]*He+H[5]*ke,H[0]*Ge+H[6]*pe,H[1]*Te+H[7]*le,H[2]*He+H[8]*ke,H[0]*L+H[9]*fe,H[1]*Te+H[10]*le,H[2]*He+H[11]*ke],Fe=new v(Fe,I.side,I.level+1,2*I.x,2*I.y,V.fullpath),ce.push(Fe),I.x==W&&_e<=V.tileResolution||(Fe=[H[0]*Ge+H[3]*pe,H[1]*L+H[4]*fe,H[2]*He+H[5]*ke,H[3],H[4],H[5],H[3]*L+H[6]*fe,H[4]*Te+H[7]*le,H[5]*He+H[8]*ke,H[0]*Ge+H[6]*pe,H[1]*Te+H[7]*le,H[2]*He+H[8]*ke],Fe=new v(Fe,I.side,I.level+1,2*I.x+1,2*I.y,V.fullpath),ce.push(Fe)),I.x==W&&_e<=V.tileResolution||I.y==W&&_e<=V.tileResolution||(Fe=[H[0]*Ge+H[6]*pe,H[1]*Te+H[7]*le,H[2]*He+H[8]*ke,H[3]*L+H[6]*fe,H[4]*Te+H[7]*le,H[5]*He+H[8]*ke,H[6],H[7],H[8],H[9]*Ge+H[6]*pe,H[10]*L+H[7]*fe,H[11]*He+H[8]*ke],Fe=new v(Fe,I.side,I.level+1,2*I.x+1,2*I.y+1,V.fullpath),ce.push(Fe)),I.y==W&&_e<=V.tileResolution||(Fe=[H[0]*L+H[9]*fe,H[1]*Te+H[10]*le,H[2]*He+H[11]*ke,H[0]*Ge+H[6]*pe,H[1]*Te+H[7]*le,H[2]*He+H[8]*ke,H[9]*Ge+H[6]*pe,H[10]*L+H[7]*fe,H[11]*He+H[8]*ke,H[9],H[10],H[11]],Fe=new v(Fe,I.side,I.level+1,2*I.x,2*I.y+1,V.fullpath),ce.push(Fe)),I=0;I<ce.length;I++)w(z,ce[I],re,Y)}}}function M(){return[-1,1,-1,1,1,-1,1,-1,-1,-1,-1,-1,1,1,1,-1,1,1,-1,-1,1,1,-1,1,-1,1,1,1,1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1,1,-1,1,-1,-1,1,-1,1,1,-1,1,-1,-1,-1,-1,-1,-1,1,1,1,-1,1,1,1,1,-1,1,1,-1,-1]}function g(z,I,re){var Y=Math.sin(I);if(I=Math.cos(I),re=="x")return[z[0],I*z[1]+Y*z[2],I*z[2]-Y*z[1],z[3],I*z[4]+Y*z[5],I*z[5]-Y*z[4],z[6],I*z[7]+Y*z[8],I*z[8]-Y*z[7]];if(re=="y")return[I*z[0]-Y*z[2],z[1],I*z[2]+Y*z[0],I*z[3]-Y*z[5],z[4],I*z[5]+Y*z[3],I*z[6]-Y*z[8],z[7],I*z[8]+Y*z[6]];if(re=="z")return[I*z[0]+Y*z[1],I*z[1]-Y*z[0],z[2],I*z[3]+Y*z[4],I*z[4]-Y*z[3],z[5],I*z[6]+Y*z[7],I*z[7]-Y*z[6],z[8]]}function f(z){return[z[0],z[4],z[8],z[12],z[1],z[5],z[9],z[13],z[2],z[6],z[10],z[14],z[3],z[7],z[11],z[15]]}function P(z){lt(z,z.path+"."+V.extension,function(I,re){z.texture=I,z.textureLoaded=re?2:1},Re.crossOrigin)}function b(z,I){var q=[z[0]*I[0]+z[1]*I[1]+z[2]*I[2],z[4]*I[0]+z[5]*I[1]+z[6]*I[2],z[11]+z[8]*I[0]+z[9]*I[1]+z[10]*I[2],1/(z[12]*I[0]+z[13]*I[1]+z[14]*I[2])],re=q[0]*q[3],Y=q[1]*q[3],q=q[2]*q[3],H=[0,0,0];return-1>re&&(H[0]=-1),1<re&&(H[0]=1),-1>Y&&(H[1]=-1),1<Y&&(H[1]=1),(-1>q||1<q)&&(H[2]=1),H}function T(){console.log("Reducing canvas size due to error 1286!"),N.width=Math.round(N.width/2),N.height=Math.round(N.height/2)}var N=e.createElement("canvas");N.style.width=N.style.height="100%",d.appendChild(N);var S,_,G,R,C,F,se,ee,V,ie,K,he,J,de,xe,Re;this.init=function(z,I,re,Y,q,H,W,_e){function ce(pe){if(Fe){var le=pe*pe*4,ke=new Uint8ClampedArray(le),Je=_e.backgroundColor?_e.backgroundColor:[0,0,0];Je[0]*=255,Je[1]*=255,Je[2]*=255;for(var h=0;h<le;h++)ke[h++]=Je[0],ke[h++]=Je[1],ke[h++]=Je[2];for(pe=new ImageData(ke,pe,pe),L=0;6>L;L++)V[L].width==0&&(V[L]=pe)}}if(I===n&&(I="equirectangular"),I!="equirectangular"&&I!="cubemap"&&I!="multires")throw console.log("Error: invalid image type specified!"),{type:"config error"};if(ie=I,V=z,K=re,Re=_e||{},S){if(G&&(_.detachShader(S,G),_.deleteShader(G)),R&&(_.detachShader(S,R),_.deleteShader(R)),_.bindBuffer(_.ARRAY_BUFFER,null),_.bindBuffer(_.ELEMENT_ARRAY_BUFFER,null),S.texture&&_.deleteTexture(S.texture),S.nodeCache)for(z=0;z<S.nodeCache.length;z++)_.deleteTexture(S.nodeCache[z].texture);_.deleteProgram(S),S=n}ee=n;var L,Fe=!1,fe;if(ie=="cubemap")for(L=0;6>L;L++)0<V[L].width?(fe===n&&(fe=V[L].width),fe!=V[L].width&&console.log("Cube faces have inconsistent widths: "+fe+" vs. "+V[L].width)):Fe=!0;if(ie=="cubemap"&&fe&fe-1&&(navigator.userAgent.toLowerCase().match(/(iphone|ipod|ipad).* os 8_/)||navigator.userAgent.toLowerCase().match(/(iphone|ipod|ipad).* os 9_/)||navigator.userAgent.toLowerCase().match(/(iphone|ipod|ipad).* os 10_/)||navigator.userAgent.match(/Trident.*rv[ :]*11\./))||(_||(_=N.getContext("experimental-webgl",{alpha:!1,depth:!1})),_&&_.getError()==1286&&T()),!_&&(ie=="multires"&&V.hasOwnProperty("fallbackPath")||ie=="cubemap")&&("WebkitAppearance"in e.documentElement.style||navigator.userAgent.match(/Trident.*rv[ :]*11\./)||navigator.appVersion.indexOf("MSIE 10")!==-1)){F&&d.removeChild(F),F=e.createElement("div"),F.className="pnlm-world",Y=V.basePath?V.basePath+V.fallbackPath:V.fallbackPath;var Ge="frblud".split(""),Te=0;q=function(){var le=e.createElement("canvas");le.className="pnlm-face pnlm-"+Ge[this.side]+"face",F.appendChild(le);var ke=le.getContext("2d");le.style.width=this.width+4+"px",le.style.height=this.height+4+"px",le.width=this.width+4,le.height=this.height+4,ke.drawImage(this,2,2);var Je=ke.getImageData(0,0,le.width,le.height),h=Je.data,x,k;for(x=2;x<le.width-2;x++)for(k=0;4>k;k++)h[4*(x+le.width)+k]=h[4*(x+2*le.width)+k],h[4*(x+le.width*(le.height-2))+k]=h[4*(x+le.width*(le.height-3))+k];for(x=2;x<le.height-2;x++)for(k=0;4>k;k++)h[4*(x*le.width+1)+k]=h[4*(x*le.width+2)+k],h[4*((x+1)*le.width-2)+k]=h[4*((x+1)*le.width-3)+k];for(k=0;4>k;k++)h[4*(le.width+1)+k]=h[4*(2*le.width+2)+k],h[4*(2*le.width-2)+k]=h[4*(3*le.width-3)+k],h[4*(le.width*(le.height-2)+1)+k]=h[4*(le.width*(le.height-3)+2)+k],h[4*(le.width*(le.height-1)-2)+k]=h[4*(le.width*(le.height-2)-3)+k];for(x=1;x<le.width-1;x++)for(k=0;4>k;k++)h[4*x+k]=h[4*(x+le.width)+k],h[4*(x+le.width*(le.height-1))+k]=h[4*(x+le.width*(le.height-2))+k];for(x=1;x<le.height-1;x++)for(k=0;4>k;k++)h[x*le.width*4+k]=h[4*(x*le.width+1)+k],h[4*((x+1)*le.width-1)+k]=h[4*((x+1)*le.width-2)+k];for(k=0;4>k;k++)h[k]=h[4*(le.width+1)+k],h[4*(le.width-1)+k]=h[4*(2*le.width-2)+k],h[le.width*(le.height-1)*4+k]=h[4*(le.width*(le.height-2)+1)+k],h[4*(le.width*le.height-1)+k]=h[4*(le.width*(le.height-1)-2)+k];ke.putImageData(Je,0,0),He.call(this)};var He=function(){0<this.width?(C===n&&(C=this.width),C!=this.width&&console.log("Fallback faces have inconsistent widths: "+C+" vs. "+this.width)):Fe=!0,Te++,Te==6&&(C=this.width,d.appendChild(F),W())},Fe=!1;for(L=0;6>L;L++)H=new Image,H.crossOrigin=Re.crossOrigin?Re.crossOrigin:"anonymous",H.side=L,H.onload=q,H.onerror=He,H.src=ie=="multires"?Y.replace("%s",Ge[L])+"."+V.extension:V[L].src;ce(C)}else{if(!_)throw console.log("Error: no WebGL support detected!"),{type:"no webgl"};for(ie=="cubemap"&&ce(fe),V.fullpath=V.basePath?V.basePath+V.path:V.path,V.invTileResolution=1/V.tileResolution,z=M(),se=[],L=0;6>L;L++)se[L]=z.slice(12*L,12*L+12),z=M();if(z=0,ie=="equirectangular"){if(z=_.getParameter(_.MAX_TEXTURE_SIZE),Math.max(V.width/2,V.height)>z)throw console.log("Error: The image is too big; it's "+V.width+"px wide, but this device's maximum supported size is "+2*z+"px."),{type:"webgl size error",width:V.width,maxWidth:2*z}}else if(ie=="cubemap"&&fe>_.getParameter(_.MAX_CUBE_MAP_TEXTURE_SIZE))throw console.log("Error: The image is too big; it's "+fe+"px wide, but this device's maximum supported size is "+z+"px."),{type:"webgl size error",width:fe,maxWidth:z};if(_e===n||_e.horizonPitch===n&&_e.horizonRoll===n||(ee=[_e.horizonPitch==n?0:_e.horizonPitch,_e.horizonRoll==n?0:_e.horizonRoll]),fe=_.TEXTURE_2D,_.viewport(0,0,_.drawingBufferWidth,_.drawingBufferHeight),_.getShaderPrecisionFormat&&(I=_.getShaderPrecisionFormat(_.FRAGMENT_SHADER,_.HIGH_FLOAT))&&1>I.precision&&(a=a.replace("highp","mediump")),G=_.createShader(_.VERTEX_SHADER),I=r,ie=="multires"&&(I=s),_.shaderSource(G,I),_.compileShader(G),R=_.createShader(_.FRAGMENT_SHADER),I=l,ie=="cubemap"?(fe=_.TEXTURE_CUBE_MAP,I=o):ie=="multires"&&(I=c),_.shaderSource(R,I),_.compileShader(R),S=_.createProgram(),_.attachShader(S,G),_.attachShader(S,R),_.linkProgram(S),_.getShaderParameter(G,_.COMPILE_STATUS)||console.log(_.getShaderInfoLog(G)),_.getShaderParameter(R,_.COMPILE_STATUS)||console.log(_.getShaderInfoLog(R)),_.getProgramParameter(S,_.LINK_STATUS)||console.log(_.getProgramInfoLog(S)),_.useProgram(S),S.drawInProgress=!1,I=_e.backgroundColor?_e.backgroundColor:[0,0,0],_.clearColor(I[0],I[1],I[2],1),_.clear(_.COLOR_BUFFER_BIT),S.texCoordLocation=_.getAttribLocation(S,"a_texCoord"),_.enableVertexAttribArray(S.texCoordLocation),ie!="multires"?(he||(he=_.createBuffer()),_.bindBuffer(_.ARRAY_BUFFER,he),_.bufferData(_.ARRAY_BUFFER,new Float32Array([-1,1,1,1,1,-1,-1,1,1,-1,-1,-1]),_.STATIC_DRAW),_.vertexAttribPointer(S.texCoordLocation,2,_.FLOAT,!1,0,0),S.aspectRatio=_.getUniformLocation(S,"u_aspectRatio"),_.uniform1f(S.aspectRatio,_.drawingBufferWidth/_.drawingBufferHeight),S.psi=_.getUniformLocation(S,"u_psi"),S.theta=_.getUniformLocation(S,"u_theta"),S.f=_.getUniformLocation(S,"u_f"),S.h=_.getUniformLocation(S,"u_h"),S.v=_.getUniformLocation(S,"u_v"),S.vo=_.getUniformLocation(S,"u_vo"),S.rot=_.getUniformLocation(S,"u_rot"),_.uniform1f(S.h,Y/(2*Math.PI)),_.uniform1f(S.v,q/Math.PI),_.uniform1f(S.vo,H/Math.PI*2),ie=="equirectangular"&&(S.backgroundColor=_.getUniformLocation(S,"u_backgroundColor"),_.uniform4fv(S.backgroundColor,I.concat([1]))),S.texture=_.createTexture(),_.bindTexture(fe,S.texture),ie=="cubemap"?(_.texImage2D(_.TEXTURE_CUBE_MAP_POSITIVE_X,0,_.RGB,_.RGB,_.UNSIGNED_BYTE,V[1]),_.texImage2D(_.TEXTURE_CUBE_MAP_NEGATIVE_X,0,_.RGB,_.RGB,_.UNSIGNED_BYTE,V[3]),_.texImage2D(_.TEXTURE_CUBE_MAP_POSITIVE_Y,0,_.RGB,_.RGB,_.UNSIGNED_BYTE,V[4]),_.texImage2D(_.TEXTURE_CUBE_MAP_NEGATIVE_Y,0,_.RGB,_.RGB,_.UNSIGNED_BYTE,V[5]),_.texImage2D(_.TEXTURE_CUBE_MAP_POSITIVE_Z,0,_.RGB,_.RGB,_.UNSIGNED_BYTE,V[0]),_.texImage2D(_.TEXTURE_CUBE_MAP_NEGATIVE_Z,0,_.RGB,_.RGB,_.UNSIGNED_BYTE,V[2])):V.width<=z?(_.uniform1i(_.getUniformLocation(S,"u_splitImage"),0),_.texImage2D(fe,0,_.RGB,_.RGB,_.UNSIGNED_BYTE,V)):(_.uniform1i(_.getUniformLocation(S,"u_splitImage"),1),Y=e.createElement("canvas"),Y.width=V.width/2,Y.height=V.height,Y=Y.getContext("2d"),Y.drawImage(V,0,0),q=Y.getImageData(0,0,V.width/2,V.height),_.texImage2D(fe,0,_.RGB,_.RGB,_.UNSIGNED_BYTE,q),S.texture2=_.createTexture(),_.activeTexture(_.TEXTURE1),_.bindTexture(fe,S.texture2),_.uniform1i(_.getUniformLocation(S,"u_image1"),1),Y.drawImage(V,-V.width/2,0),q=Y.getImageData(0,0,V.width/2,V.height),_.texImage2D(fe,0,_.RGB,_.RGB,_.UNSIGNED_BYTE,q),_.texParameteri(fe,_.TEXTURE_WRAP_S,_.CLAMP_TO_EDGE),_.texParameteri(fe,_.TEXTURE_WRAP_T,_.CLAMP_TO_EDGE),_.texParameteri(fe,_.TEXTURE_MIN_FILTER,_.LINEAR),_.texParameteri(fe,_.TEXTURE_MAG_FILTER,_.LINEAR),_.activeTexture(_.TEXTURE0)),_.texParameteri(fe,_.TEXTURE_WRAP_S,_.CLAMP_TO_EDGE),_.texParameteri(fe,_.TEXTURE_WRAP_T,_.CLAMP_TO_EDGE),_.texParameteri(fe,_.TEXTURE_MIN_FILTER,_.LINEAR),_.texParameteri(fe,_.TEXTURE_MAG_FILTER,_.LINEAR)):(S.vertPosLocation=_.getAttribLocation(S,"a_vertCoord"),_.enableVertexAttribArray(S.vertPosLocation),J||(J=_.createBuffer()),de||(de=_.createBuffer()),xe||(xe=_.createBuffer()),_.bindBuffer(_.ARRAY_BUFFER,de),_.bufferData(_.ARRAY_BUFFER,new Float32Array([0,0,1,0,1,1,0,1]),_.STATIC_DRAW),_.bindBuffer(_.ELEMENT_ARRAY_BUFFER,xe),_.bufferData(_.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),_.STATIC_DRAW),S.perspUniform=_.getUniformLocation(S,"u_perspMatrix"),S.cubeUniform=_.getUniformLocation(S,"u_cubeMatrix"),S.level=-1,S.currentNodes=[],S.nodeCache=[],S.nodeCacheTimestamp=0),Y=_.getError(),Y!==0)throw console.log("Error: Something went wrong with WebGL!",Y),{type:"webgl error"};W()}},this.destroy=function(){if(d!==n&&(N!==n&&d.contains(N)&&d.removeChild(N),F!==n&&d.contains(F)&&d.removeChild(F)),_){var z=_.getExtension("WEBGL_lose_context");z&&z.loseContext()}},this.resize=function(){var z=t.devicePixelRatio||1;N.width=N.clientWidth*z,N.height=N.clientHeight*z,_&&(_.getError()==1286&&T(),_.viewport(0,0,_.drawingBufferWidth,_.drawingBufferHeight),ie!="multires"&&_.uniform1f(S.aspectRatio,N.clientWidth/N.clientHeight))},this.resize(),this.setPose=function(z,I){ee=[z,I]},this.render=function(z,I,re,Y){var q,H=0;if(Y===n&&(Y={}),Y.roll&&(H=Y.roll),ee!==n){q=ee[0];var W=ee[1],_e=z,ce=I,L=Math.cos(W)*Math.sin(z)*Math.sin(q)+Math.cos(z)*(Math.cos(q)*Math.cos(I)+Math.sin(W)*Math.sin(q)*Math.sin(I)),Fe=-Math.sin(z)*Math.sin(W)+Math.cos(z)*Math.cos(W)*Math.sin(I);z=Math.cos(W)*Math.cos(q)*Math.sin(z)+Math.cos(z)*(-Math.cos(I)*Math.sin(q)+Math.cos(q)*Math.sin(W)*Math.sin(I)),z=Math.asin(Math.max(Math.min(z,1),-1)),I=Math.atan2(Fe,L),q=[Math.cos(_e)*(Math.sin(W)*Math.sin(q)*Math.cos(ce)-Math.cos(q)*Math.sin(ce)),Math.cos(_e)*Math.cos(W)*Math.cos(ce),Math.cos(_e)*(Math.cos(q)*Math.sin(W)*Math.cos(ce)+Math.sin(ce)*Math.sin(q))],W=[-Math.cos(z)*Math.sin(I),Math.cos(z)*Math.cos(I)],W=Math.acos(Math.max(Math.min((q[0]*W[0]+q[1]*W[1])/(Math.sqrt(q[0]*q[0]+q[1]*q[1]+q[2]*q[2])*Math.sqrt(W[0]*W[0]+W[1]*W[1])),1),-1)),0>q[2]&&(W=2*Math.PI-W),H+=W}if(_||ie!="multires"&&ie!="cubemap"){if(ie!="multires")re=2*Math.atan(Math.tan(.5*re)/(_.drawingBufferWidth/_.drawingBufferHeight)),re=1/Math.tan(.5*re),_.uniform1f(S.psi,I),_.uniform1f(S.theta,z),_.uniform1f(S.rot,H),_.uniform1f(S.f,re),K===!0&&ie=="equirectangular"&&(_.bindTexture(_.TEXTURE_2D,S.texture),_.texImage2D(_.TEXTURE_2D,0,_.RGB,_.RGB,_.UNSIGNED_BYTE,V)),_.drawArrays(_.TRIANGLES,0,6);else{for(q=_.drawingBufferWidth/_.drawingBufferHeight,W=2*Math.atan(Math.tan(re/2)*_.drawingBufferHeight/_.drawingBufferWidth),W=1/Math.tan(W/2),q=[W/q,0,0,0,0,W,0,0,0,0,100.1/-99.9,20/-99.9,0,0,-1,0],W=1;W<V.maxLevel&&_.drawingBufferWidth>V.tileResolution*Math.pow(2,W-1)*Math.tan(re/2)*.707;)W++;if(S.level=W,W=[1,0,0,0,1,0,0,0,1],W=g(W,-H,"z"),W=g(W,-z,"x"),W=g(W,I,"y"),W=[W[0],W[1],W[2],0,W[3],W[4],W[5],0,W[6],W[7],W[8],0,0,0,0,1],_.uniformMatrix4fv(S.perspUniform,!1,new Float32Array(f(q))),_.uniformMatrix4fv(S.cubeUniform,!1,new Float32Array(f(W))),H=[q[0]*W[0],q[0]*W[1],q[0]*W[2],0,q[5]*W[4],q[5]*W[5],q[5]*W[6],0,q[10]*W[8],q[10]*W[9],q[10]*W[10],q[11],-W[8],-W[9],-W[10],0],S.nodeCache.sort(p),200<S.nodeCache.length&&S.nodeCache.length>S.currentNodes.length+50)for(q=S.nodeCache.splice(200,S.nodeCache.length-200),W=0;W<q.length;W++)_.deleteTexture(q[W].texture);for(S.currentNodes=[],W="fbudlr".split(""),q=0;6>q;q++)_e=new v(se[q],W[q],1,0,0,V.fullpath),w(H,_e,z,I);for(S.currentNodes.sort(m),z=Oe.length-1;0<=z;z--)S.currentNodes.indexOf(Oe[z].node)===-1&&(Oe[z].node.textureLoad=!1,Oe.splice(z,1));if(Oe.length===0){for(z=0;z<S.currentNodes.length;z++)if(I=S.currentNodes[z],!I.texture&&!I.textureLoad){I.textureLoad=!0,setTimeout(P,0,I);break}}if(!S.drawInProgress){for(S.drawInProgress=!0,_.clear(_.COLOR_BUFFER_BIT),z=0;z<S.currentNodes.length;z++)1<S.currentNodes[z].textureLoaded&&(_.bindBuffer(_.ARRAY_BUFFER,J),_.bufferData(_.ARRAY_BUFFER,new Float32Array(S.currentNodes[z].vertices),_.STATIC_DRAW),_.vertexAttribPointer(S.vertPosLocation,3,_.FLOAT,!1,0,0),_.bindBuffer(_.ARRAY_BUFFER,de),_.vertexAttribPointer(S.texCoordLocation,2,_.FLOAT,!1,0,0),_.bindTexture(_.TEXTURE_2D,S.currentNodes[z].texture),_.drawElements(_.TRIANGLES,6,_.UNSIGNED_SHORT,0));S.drawInProgress=!1}}if(Y.returnImage!==n)return N.toDataURL("image/png")}else for(q=C/2,Y={f:"translate3d(-"+(q+2)+"px, -"+(q+2)+"px, -"+q+"px)",b:"translate3d("+(q+2)+"px, -"+(q+2)+"px, "+q+"px) rotateX(180deg) rotateZ(180deg)",u:"translate3d(-"+(q+2)+"px, -"+q+"px, "+(q+2)+"px) rotateX(270deg)",d:"translate3d(-"+(q+2)+"px, "+q+"px, -"+(q+2)+"px) rotateX(90deg)",l:"translate3d(-"+q+"px, -"+(q+2)+"px, "+(q+2)+"px) rotateX(180deg) rotateY(90deg) rotateZ(180deg)",r:"translate3d("+q+"px, -"+(q+2)+"px, -"+(q+2)+"px) rotateY(270deg)"},re=1/Math.tan(re/2),re=re*N.clientWidth/2+"px",I="perspective("+re+") translateZ("+re+") rotateX("+z+"rad) rotateY("+I+"rad) ",re=Object.keys(Y),z=0;6>z;z++)(H=F.querySelector(".pnlm-"+re[z]+"face"))&&(H.style.webkitTransform=I+Y[re[z]],H.style.transform=I+Y[re[z]])},this.isLoading=function(){if(_&&ie=="multires"){for(var z=0;z<S.currentNodes.length;z++)if(!S.currentNodes[z].textureLoaded)return!0}return!1},this.getCanvas=function(){return N};var Oe=[],lt=function(){function z(){var W=this;this.texture=this.callback=null,this.image=new Image,this.image.crossOrigin=q||"anonymous";var _e=function(){if(0<W.image.width&&0<W.image.height){var ce=W.image;_.bindTexture(_.TEXTURE_2D,W.texture),_.texImage2D(_.TEXTURE_2D,0,_.RGB,_.RGB,_.UNSIGNED_BYTE,ce),_.texParameteri(_.TEXTURE_2D,_.TEXTURE_MAG_FILTER,_.LINEAR),_.texParameteri(_.TEXTURE_2D,_.TEXTURE_MIN_FILTER,_.LINEAR),_.texParameteri(_.TEXTURE_2D,_.TEXTURE_WRAP_S,_.CLAMP_TO_EDGE),_.texParameteri(_.TEXTURE_2D,_.TEXTURE_WRAP_T,_.CLAMP_TO_EDGE),_.bindTexture(_.TEXTURE_2D,null),W.callback(W.texture,!0)}else W.callback(W.texture,!1);Oe.length?(ce=Oe.shift(),W.loadTexture(ce.src,ce.texture,ce.callback)):Y[re++]=W};this.image.addEventListener("load",_e),this.image.addEventListener("error",_e)}function I(W,_e,ce,L){this.node=W,this.src=_e,this.texture=ce,this.callback=L}var re=4,Y={},q;z.prototype.loadTexture=function(W,_e,ce){this.texture=_e,this.callback=ce,this.image.src=W};for(var H=0;H<re;H++)Y[H]=new z;return function(W,_e,ce,L){return q=L,L=_.createTexture(),re?Y[--re].loadTexture(_e,L,ce):Oe.push(new I(W,_e,L,ce)),L}}()}var r="attribute vec2 a_texCoord;varying vec2 v_texCoord;void main() {gl_Position = vec4(a_texCoord, 0.0, 1.0);v_texCoord = a_texCoord;}",s="attribute vec3 a_vertCoord;attribute vec2 a_texCoord;uniform mat4 u_cubeMatrix;uniform mat4 u_perspMatrix;varying mediump vec2 v_texCoord;void main(void) {gl_Position = u_perspMatrix * u_cubeMatrix * vec4(a_vertCoord, 1.0);v_texCoord = a_texCoord;}",a=`precision highp float;
uniform float u_aspectRatio;
uniform float u_psi;
uniform float u_theta;
uniform float u_f;
uniform float u_h;
uniform float u_v;
uniform float u_vo;
uniform float u_rot;
const float PI = 3.14159265358979323846264;
uniform sampler2D u_image0;
uniform sampler2D u_image1;
uniform bool u_splitImage;
uniform samplerCube u_imageCube;
varying vec2 v_texCoord;
uniform vec4 u_backgroundColor;
void main() {
float x = v_texCoord.x * u_aspectRatio;
float y = v_texCoord.y;
float sinrot = sin(u_rot);
float cosrot = cos(u_rot);
float rot_x = x * cosrot - y * sinrot;
float rot_y = x * sinrot + y * cosrot;
float sintheta = sin(u_theta);
float costheta = cos(u_theta);
float a = u_f * costheta - rot_y * sintheta;
float root = sqrt(rot_x * rot_x + a * a);
float lambda = atan(rot_x / root, a / root) + u_psi;
float phi = atan((rot_y * costheta + u_f * sintheta) / root);`,o=a+`float cosphi = cos(phi);
gl_FragColor = textureCube(u_imageCube, vec3(cosphi*sin(lambda), sin(phi), cosphi*cos(lambda)));
}`,l=a+`lambda = mod(lambda + PI, PI * 2.0) - PI;
vec2 coord = vec2(lambda / PI, phi / (PI / 2.0));
if(coord.x < -u_h || coord.x > u_h || coord.y < -u_v + u_vo || coord.y > u_v + u_vo)
gl_FragColor = u_backgroundColor;
else {
if(u_splitImage) {
if(coord.x < 0.0)
gl_FragColor = texture2D(u_image0, vec2((coord.x + u_h) / u_h, (-coord.y + u_v + u_vo) / (u_v * 2.0)));
else
gl_FragColor = texture2D(u_image1, vec2((coord.x + u_h) / u_h - 1.0, (-coord.y + u_v + u_vo) / (u_v * 2.0)));
} else {
gl_FragColor = texture2D(u_image0, vec2((coord.x + u_h) / (u_h * 2.0), (-coord.y + u_v + u_vo) / (u_v * 2.0)));
}
}
}`,c="varying mediump vec2 v_texCoord;uniform sampler2D u_sampler;void main(void) {gl_FragColor = texture2D(u_sampler, v_texCoord);}";return{renderer:function(d,p,m,v){return new i(d)}}}(window,document);window.pannellum=function(t,e,n){function i(r,s){function a(){var E=e.createElement("div");if(E.innerHTML="<!--[if lte IE 9]><i></i><![endif]-->",E.getElementsByTagName("i").length==1)d();else{We=h.hfov,ct=h.pitch;var u;if(h.type=="cubemap"){for(ze=[],E=0;6>E;E++)ze.push(new Image),ze[E].crossOrigin=h.crossOrigin;Pe.load.lbox.style.display="block",Pe.load.lbar.style.display="none"}else if(h.type=="multires")E=JSON.parse(JSON.stringify(h.multiRes)),h.basePath&&h.multiRes.basePath&&!/^(?:[a-z]+:)?\/\//i.test(h.multiRes.basePath)?E.basePath=h.basePath+h.multiRes.basePath:h.multiRes.basePath?E.basePath=h.multiRes.basePath:h.basePath&&(E.basePath=h.basePath),ze=E;else if(h.dynamic===!0)ze=h.panorama;else{if(h.panorama===n){d(h.strings.noPanoramaError);return}ze=new Image}if(h.type=="cubemap")for(var y=6,D=function(){y--,y===0&&l()},O=function(ge){var Me=e.createElement("a");Me.href=ge.target.src,Me.textContent=Me.href,d(h.strings.fileAccessError.replace("%s",Me.outerHTML))},E=0;E<ze.length;E++)u=h.cubeMap[E],u=="null"?(console.log("Will use background instead of missing cubemap face "+E),D()):(h.basePath&&!o(u)&&(u=h.basePath+u),ze[E].onload=D,ze[E].onerror=O,ze[E].src=pe(u));else if(h.type=="multires")l();else if(u="",h.basePath&&(u=h.basePath),h.dynamic!==!0){u=o(h.panorama)?h.panorama:u+h.panorama,ze.onload=function(){t.URL.revokeObjectURL(this.src),l()};var U=new XMLHttpRequest;U.onloadend=function(){if(U.status!=200){var Z=e.createElement("a");Z.href=u,Z.textContent=Z.href,d(h.strings.fileAccessError.replace("%s",Z.outerHTML))}c(this.response),Pe.load.msg.innerHTML=""},U.onprogress=function(Z){if(Z.lengthComputable){Pe.load.lbarFill.style.width=Z.loaded/Z.total*100+"%";var ge,Me;1e6<Z.total?(ge="MB",Me=(Z.loaded/1e6).toFixed(2),Z=(Z.total/1e6).toFixed(2)):1e3<Z.total?(ge="kB",Me=(Z.loaded/1e3).toFixed(1),Z=(Z.total/1e3).toFixed(1)):(ge="B",Me=Z.loaded,Z=Z.total),Pe.load.msg.innerHTML=Me+" / "+Z+" "+ge}else Pe.load.lbox.style.display="block",Pe.load.lbar.style.display="none"};try{U.open("GET",u,!0)}catch{d(h.strings.malformedURLError)}U.responseType="blob",U.setRequestHeader("Accept","image/*,*/*;q=0.9"),U.withCredentials=h.crossOrigin==="use-credentials",U.send()}h.draggable&&bt.classList.add("pnlm-grab"),bt.classList.remove("pnlm-grabbing"),Si=h.dynamicUpdate===!0,h.dynamic&&Si&&(ze=h.panorama,l())}}function o(E){return/^(?:[a-z]+:)?\/\//i.test(E)||E[0]=="/"||E.slice(0,5)=="blob:"}function l(){x||(x=new libpannellum.renderer(St)),Ee||(Ee=!0,$t.addEventListener("mousedown",v,!1),e.addEventListener("mousemove",g,!1),e.addEventListener("mouseup",f,!1),h.mouseZoom&&(bt.addEventListener("mousewheel",G,!1),bt.addEventListener("DOMMouseScroll",G,!1)),h.doubleClickZoom&&$t.addEventListener("dblclick",w,!1),r.addEventListener("mozfullscreenchange",W,!1),r.addEventListener("webkitfullscreenchange",W,!1),r.addEventListener("msfullscreenchange",W,!1),r.addEventListener("fullscreenchange",W,!1),t.addEventListener("resize",ie,!1),t.addEventListener("orientationchange",ie,!1),h.disableKeyboardCtrl||(r.addEventListener("keydown",R,!1),r.addEventListener("keyup",F,!1),r.addEventListener("blur",C,!1)),e.addEventListener("mouseleave",f,!1),e.documentElement.style.pointerAction===""&&e.documentElement.style.touchAction===""?($t.addEventListener("pointerdown",N,!1),$t.addEventListener("pointermove",S,!1),$t.addEventListener("pointerup",_,!1),$t.addEventListener("pointerleave",_,!1)):($t.addEventListener("touchstart",P,!1),$t.addEventListener("touchmove",b,!1),$t.addEventListener("touchend",T,!1)),t.navigator.pointerEnabled&&(r.style.touchAction="none")),Re(),ce(h.hfov),setTimeout(function(){},500)}function c(E){var u=new FileReader;u.addEventListener("loadend",function(){var y=u.result;if(navigator.userAgent.toLowerCase().match(/(iphone|ipod|ipad).* os 8_/)){var D=y.indexOf("ÿÂ");(0>D||65536<D)&&d(h.strings.iOS8WebGLError)}if(D=y.indexOf("<x:xmpmeta"),-1<D&&h.ignoreGPanoXMP!==!0){var O=y.substring(D,y.indexOf("</x:xmpmeta>")+12),Le=function(Ke){var it;return 0<=O.indexOf(Ke+'="')?(it=O.substring(O.indexOf(Ke+'="')+Ke.length+2),it=it.substring(0,it.indexOf('"'))):0<=O.indexOf(Ke+">")&&(it=O.substring(O.indexOf(Ke+">")+Ke.length+1),it=it.substring(0,it.indexOf("<"))),it!==n?Number(it):null},y=Le("GPano:FullPanoWidthPixels"),D=Le("GPano:CroppedAreaImageWidthPixels"),U=Le("GPano:FullPanoHeightPixels"),Z=Le("GPano:CroppedAreaImageHeightPixels"),ge=Le("GPano:CroppedAreaTopPixels"),Me=Le("GPano:PoseHeadingDegrees"),we=Le("GPano:PosePitchDegrees"),Le=Le("GPano:PoseRollDegrees");y!==null&&D!==null&&U!==null&&Z!==null&&ge!==null&&(0>Ct.indexOf("haov")&&(h.haov=D/y*360),0>Ct.indexOf("vaov")&&(h.vaov=Z/U*180),0>Ct.indexOf("vOffset")&&(h.vOffset=-180*((ge+Z/2)/U-.5)),Me!==null&&0>Ct.indexOf("northOffset")&&(h.northOffset=Me,h.compass!==!1&&(h.compass=!0)),we!==null&&Le!==null&&(0>Ct.indexOf("horizonPitch")&&(h.horizonPitch=we),0>Ct.indexOf("horizonRoll")&&(h.horizonRoll=Le)))}ze.src=t.URL.createObjectURL(E)}),u.readAsBinaryString!==n?u.readAsBinaryString(E):u.readAsText(E)}function d(E){E===n&&(E=h.strings.genericWebGLError),Pe.errorMsg.innerHTML="<p>"+E+"</p>",$e.load.style.display="none",Pe.load.box.style.display="none",Pe.errorMsg.style.display="table",Ue=!0,Ce=n,St.style.display="none",ke("error",E)}function p(E){var u=m(E);Qt.style.left=u.x+"px",Qt.style.top=u.y+"px",clearTimeout(p.t1),clearTimeout(p.t2),Qt.style.display="block",Qt.style.opacity=1,p.t1=setTimeout(function(){Qt.style.opacity=0},2e3),p.t2=setTimeout(function(){Qt.style.display="none"},2500),E.preventDefault()}function m(E){var u=r.getBoundingClientRect(),y={};return y.x=(E.clientX||E.pageX)-u.left,y.y=(E.clientY||E.pageY)-u.top,y}function v(E){if(E.preventDefault(),r.focus(),Ce&&h.draggable){var u=m(E);if(h.hotSpotDebug){var y=M(E);console.log("Pitch: "+y[0]+", Yaw: "+y[1]+", Center Pitch: "+h.pitch+", Center Yaw: "+h.yaw+", HFOV: "+h.hfov)}L(),Ge(),h.roll=0,Q.hfov=0,ne=!0,ae=Date.now(),te=u.x,Ne=u.y,Ie=h.yaw,De=h.pitch,bt.classList.add("pnlm-grabbing"),bt.classList.remove("pnlm-grab"),ke("mousedown",E),K()}}function w(E){h.minHfov===h.hfov?Je.setHfov(We,1e3):(E=M(E),Je.lookAt(E[0],E[1],h.minHfov,1e3))}function M(E){var O=m(E);E=x.getCanvas();var U=E.clientWidth,Z=E.clientHeight;E=O.x/U*2-1;var Z=(1-O.y/Z*2)*Z/U,u=1/Math.tan(h.hfov*Math.PI/360),y=Math.sin(h.pitch*Math.PI/180),D=Math.cos(h.pitch*Math.PI/180),O=u*D-Z*y,U=Math.sqrt(E*E+O*O),Z=180*Math.atan((Z*D+u*y)/U)/Math.PI;return E=180*Math.atan2(E/U,O/U)/Math.PI+h.yaw,-180>E&&(E+=360),180<E&&(E-=360),[Z,E]}function g(E){if(ne&&Ce){ae=Date.now();var y=x.getCanvas(),u=y.clientWidth,y=y.clientHeight;E=m(E);var D=180*(Math.atan(te/u*2-1)-Math.atan(E.x/u*2-1))/Math.PI*h.hfov/90+Ie;Q.yaw=(D-h.yaw)%360*.2,h.yaw=D,u=360*Math.atan(Math.tan(h.hfov/360*Math.PI)*y/u)/Math.PI,u=180*(Math.atan(E.y/y*2-1)-Math.atan(Ne/y*2-1))/Math.PI*u/90+De,Q.pitch=.2*(u-h.pitch),h.pitch=u}}function f(E){ne&&(ne=!1,15<Date.now()-ae&&(Q.pitch=Q.yaw=0),bt.classList.add("pnlm-grab"),bt.classList.remove("pnlm-grabbing"),ae=Date.now(),ke("mouseup",E))}function P(E){if(Ce&&h.draggable){L(),Ge(),h.roll=0,Q.hfov=0;var u=m(E.targetTouches[0]);if(te=u.x,Ne=u.y,E.targetTouches.length==2){var y=m(E.targetTouches[1]);te+=.5*(y.x-u.x),Ne+=.5*(y.y-u.y),me=Math.sqrt((u.x-y.x)*(u.x-y.x)+(u.y-y.y)*(u.y-y.y))}ne=!0,ae=Date.now(),Ie=h.yaw,De=h.pitch,ke("touchstart",E),K()}}function b(E){if(h.draggable&&(E.preventDefault(),Ce&&(ae=Date.now()),ne&&Ce)){var u=m(E.targetTouches[0]),y=u.x,D=u.y;E.targetTouches.length==2&&me!=-1&&(E=m(E.targetTouches[1]),y+=.5*(E.x-u.x),D+=.5*(E.y-u.y),u=Math.sqrt((u.x-E.x)*(u.x-E.x)+(u.y-E.y)*(u.y-E.y)),ce(h.hfov+.1*(me-u)),me=u),u=h.hfov/360*h.touchPanSpeedCoeffFactor,y=(te-y)*u+Ie,Q.yaw=(y-h.yaw)%360*.2,h.yaw=y,D=(D-Ne)*u+De,Q.pitch=.2*(D-h.pitch),h.pitch=D}}function T(){ne=!1,150<Date.now()-ae&&(Q.pitch=Q.yaw=0),me=-1,ae=Date.now(),ke("touchend",event)}function N(E){E.pointerType=="touch"&&Ce&&h.draggable&&(In.push(E.pointerId),ni.push({clientX:E.clientX,clientY:E.clientY}),E.targetTouches=ni,P(E),E.preventDefault())}function S(E){if(E.pointerType=="touch"&&h.draggable){for(var u=0;u<In.length;u++)if(E.pointerId==In[u]){ni[u].clientX=E.clientX,ni[u].clientY=E.clientY,E.targetTouches=ni,b(E),E.preventDefault();break}}}function _(E){if(E.pointerType=="touch"){for(var u=!1,y=0;y<In.length;y++)E.pointerId==In[y]&&(In[y]=n),In[y]&&(u=!0);u||(In=[],ni=[],T()),E.preventDefault()}}function G(E){Ce&&(h.mouseZoom!="fullscreenonly"||ye)&&(E.preventDefault(),L(),ae=Date.now(),E.wheelDeltaY?(ce(h.hfov-.05*E.wheelDeltaY),Q.hfov=0>E.wheelDelta?1:-1):E.wheelDelta?(ce(h.hfov-.05*E.wheelDelta),Q.hfov=0>E.wheelDelta?1:-1):E.detail&&(ce(h.hfov+1.5*E.detail),Q.hfov=0<E.detail?1:-1),K())}function R(E){L(),ae=Date.now(),Ge(),h.roll=0;var u=E.which||E.keycode;0>h.capturedKeyNumbers.indexOf(u)||(E.preventDefault(),u==27?ye&&H():se(u,!0))}function C(){for(var E=0;10>E;E++)$[E]=!1}function F(E){var u=E.which||E.keycode;0>h.capturedKeyNumbers.indexOf(u)||(E.preventDefault(),se(u,!1))}function se(E,u){var y=!1;switch(E){case 109:case 189:case 17:case 173:$[0]!=u&&(y=!0),$[0]=u;break;case 107:case 187:case 16:case 61:$[1]!=u&&(y=!0),$[1]=u;break;case 38:$[2]!=u&&(y=!0),$[2]=u;break;case 87:$[6]!=u&&(y=!0),$[6]=u;break;case 40:$[3]!=u&&(y=!0),$[3]=u;break;case 83:$[7]!=u&&(y=!0),$[7]=u;break;case 37:$[4]!=u&&(y=!0),$[4]=u;break;case 65:$[8]!=u&&(y=!0),$[8]=u;break;case 39:$[5]!=u&&(y=!0),$[5]=u;break;case 68:$[9]!=u&&(y=!0),$[9]=u}y&&u&&(B=typeof performance<"u"&&performance.now()?performance.now():Date.now(),K())}function ee(){if(Ce){var E=!1,u=h.pitch,y=h.yaw,D=h.hfov,O;O=typeof performance<"u"&&performance.now()?performance.now():Date.now(),B===n&&(B=O);var U=(O-B)*h.hfov/1700,U=Math.min(U,1);if($[0]&&h.keyboardZoom===!0&&(ce(h.hfov+(.8*Q.hfov+.5)*U),E=!0),$[1]&&h.keyboardZoom===!0&&(ce(h.hfov+(.8*Q.hfov-.2)*U),E=!0),($[2]||$[6])&&(h.pitch+=(.8*Q.pitch+.2)*U,E=!0),($[3]||$[7])&&(h.pitch+=(.8*Q.pitch-.2)*U,E=!0),($[4]||$[8])&&(h.yaw+=(.8*Q.yaw-.2)*U,E=!0),($[5]||$[9])&&(h.yaw+=(.8*Q.yaw+.2)*U,E=!0),E&&(ae=Date.now()),h.autoRotate){if(.001<O-B){var E=(O-B)/1e3,Z=(Q.yaw/E*U-.2*h.autoRotate)*E,Z=(0<-h.autoRotate?1:-1)*Math.min(Math.abs(h.autoRotate*E),Math.abs(Z));h.yaw+=Z}h.autoRotateStopDelay&&(h.autoRotateStopDelay-=O-B,0>=h.autoRotateStopDelay&&(h.autoRotateStopDelay=!1,Ae=h.autoRotate,h.autoRotate=0))}qe.pitch&&(V("pitch"),u=h.pitch),qe.yaw&&(V("yaw"),y=h.yaw),qe.hfov&&(V("hfov"),D=h.hfov),0<U&&!h.autoRotate&&(E=1-h.friction,$[4]||$[5]||$[8]||$[9]||qe.yaw||(h.yaw+=Q.yaw*U*E),$[2]||$[3]||$[6]||$[7]||qe.pitch||(h.pitch+=Q.pitch*U*E),$[0]||$[1]||qe.hfov||ce(h.hfov+Q.hfov*U*E)),B=O,0<U&&(Q.yaw=.8*Q.yaw+(h.yaw-y)/U*.2,Q.pitch=.8*Q.pitch+(h.pitch-u)/U*.2,Q.hfov=.8*Q.hfov+(h.hfov-D)/U*.2,u=h.autoRotate?Math.abs(h.autoRotate):5,Q.yaw=Math.min(u,Math.max(Q.yaw,-u)),Q.pitch=Math.min(u,Math.max(Q.pitch,-u)),Q.hfov=Math.min(u,Math.max(Q.hfov,-u))),$[0]&&$[1]&&(Q.hfov=0),($[2]||$[6])&&($[3]||$[7])&&(Q.pitch=0),($[4]||$[8])&&($[5]||$[9])&&(Q.yaw=0)}}function V(E){var u=qe[E],y=Math.min(1,Math.max((Date.now()-u.startTime)/1e3/(u.duration/1e3),0)),y=u.startPosition+h.animationTimingFunction(y)*(u.endPosition-u.startPosition);(u.endPosition>u.startPosition&&y>=u.endPosition||u.endPosition<u.startPosition&&y<=u.endPosition||u.endPosition===u.startPosition)&&(y=u.endPosition,Q[E]=0,delete qe[E]),h[E]=y}function ie(){W("resize")}function K(){ve||(ve=!0,he())}function he(){if(!Yi)if(J(),oe&&clearTimeout(oe),ne||be===!0)requestAnimationFrame(he);else if($[0]||$[1]||$[2]||$[3]||$[4]||$[5]||$[6]||$[7]||$[8]||$[9]||h.autoRotate||qe.pitch||qe.yaw||qe.hfov||.01<Math.abs(Q.yaw)||.01<Math.abs(Q.pitch)||.01<Math.abs(Q.hfov))ee(),0<=h.autoRotateInactivityDelay&&Ae&&Date.now()-ae>h.autoRotateInactivityDelay&&!h.autoRotate&&(h.autoRotate=Ae,Je.lookAt(ct,n,We,3e3)),requestAnimationFrame(he);else if(x&&(x.isLoading()||h.dynamic===!0&&Si))requestAnimationFrame(he);else{ke("animatefinished",{pitch:Je.getPitch(),yaw:Je.getYaw(),hfov:Je.getHfov()}),ve=!1,B=n;var E=h.autoRotateInactivityDelay-(Date.now()-ae);0<E?oe=setTimeout(function(){h.autoRotate=Ae,Je.lookAt(ct,n,We,3e3),K()},E):0<=h.autoRotateInactivityDelay&&Ae&&(h.autoRotate=Ae,Je.lookAt(ct,n,We,3e3),K())}}function J(){var E;if(Ce){var u=x.getCanvas();h.autoRotate!==!1&&(360<h.yaw?h.yaw-=360:-360>h.yaw&&(h.yaw+=360)),E=h.yaw;var y=0;if(h.avoidShowingBackground){var D=h.hfov/2,O=180*Math.atan2(Math.tan(D/180*Math.PI),u.width/u.height)/Math.PI;h.vaov>h.haov?Math.min(Math.cos((h.pitch-D)/180*Math.PI),Math.cos((h.pitch+D)/180*Math.PI)):y=D*(1-Math.min(Math.cos((h.pitch-O)/180*Math.PI),Math.cos((h.pitch+O)/180*Math.PI)))}var D=h.maxYaw-h.minYaw,O=-180,U=180;360>D&&(O=h.minYaw+h.hfov/2+y,U=h.maxYaw-h.hfov/2-y,D<h.hfov&&(O=U=(O+U)/2),h.yaw=Math.max(O,Math.min(U,h.yaw))),h.autoRotate===!1&&(360<h.yaw?h.yaw-=360:-360>h.yaw&&(h.yaw+=360)),h.autoRotate!==!1&&E!=h.yaw&&B!==n&&(h.autoRotate*=-1),E=2*Math.atan(Math.tan(h.hfov/180*Math.PI*.5)/(u.width/u.height))/Math.PI*180,u=h.minPitch+E/2,y=h.maxPitch-E/2,h.maxPitch-h.minPitch<E&&(u=y=(u+y)/2),isNaN(u)&&(u=-90),isNaN(y)&&(y=90),h.pitch=Math.max(u,Math.min(y,h.pitch)),x.render(h.pitch*Math.PI/180,h.yaw*Math.PI/180,h.hfov*Math.PI/180,{roll:h.roll*Math.PI/180}),h.hotSpots.forEach(re),h.compass&&(Ti.style.transform="rotate("+(-h.yaw-h.northOffset)+"deg)",Ti.style.webkitTransform="rotate("+(-h.yaw-h.northOffset)+"deg)")}}function de(E,u,y,D){this.w=E,this.x=u,this.y=y,this.z=D}function xe(E){var u;u=E.alpha;var y=E.beta;E=E.gamma,y=[y?y*Math.PI/180/2:0,E?E*Math.PI/180/2:0,u?u*Math.PI/180/2:0],u=[Math.cos(y[0]),Math.cos(y[1]),Math.cos(y[2])],y=[Math.sin(y[0]),Math.sin(y[1]),Math.sin(y[2])],u=new de(u[0]*u[1]*u[2]-y[0]*y[1]*y[2],y[0]*u[1]*u[2]-u[0]*y[1]*y[2],u[0]*y[1]*u[2]+y[0]*u[1]*y[2],u[0]*u[1]*y[2]+y[0]*y[1]*u[2]),u=u.multiply(new de(Math.sqrt(.5),-Math.sqrt(.5),0,0)),y=t.orientation?-t.orientation*Math.PI/180/2:0,u=u.multiply(new de(Math.cos(y),0,-Math.sin(y),0)).toEulerAngles(),typeof be=="number"&&10>be?be+=1:be===10?(ue=u[2]/Math.PI*180+h.yaw,be=!0,requestAnimationFrame(he)):(h.pitch=u[0]/Math.PI*180,h.roll=-u[1]/Math.PI*180,h.yaw=-u[2]/Math.PI*180+ue)}function Re(){try{var E={};h.horizonPitch!==n&&(E.horizonPitch=h.horizonPitch*Math.PI/180),h.horizonRoll!==n&&(E.horizonRoll=h.horizonRoll*Math.PI/180),h.backgroundColor!==n&&(E.backgroundColor=h.backgroundColor),x.init(ze,h.type,h.dynamic,h.haov*Math.PI/180,h.vaov*Math.PI/180,h.vOffset*Math.PI/180,Oe,E),h.dynamic!==!0&&(ze=n)}catch(u){if(u.type=="webgl error"||u.type=="no webgl")d();else if(u.type=="webgl size error")d(h.strings.textureSizeError.replace("%s",u.width).replace("%s",u.maxWidth));else throw d(h.strings.unknownError),u}}function Oe(){if(h.sceneFadeDuration&&x.fadeImg!==n){x.fadeImg.style.opacity=0;var E=x.fadeImg;delete x.fadeImg,setTimeout(function(){St.removeChild(E),ke("scenechangefadedone")},h.sceneFadeDuration)}Ti.style.display=h.compass?"inline":"none",z(),Pe.load.box.style.display="none",k!==n&&(St.removeChild(k),k=n),Ce=!0,ke("load"),K()}function lt(E){E.pitch=Number(E.pitch)||0,E.yaw=Number(E.yaw)||0;var u=e.createElement("div");u.className="pnlm-hotspot-base",u.className=E.cssClass?u.className+(" "+E.cssClass):u.className+(" pnlm-hotspot pnlm-sprite pnlm-"+He(E.type));var y=e.createElement("span");E.text&&(y.innerHTML=He(E.text));var D;if(E.video){D=e.createElement("video");var O=E.video;h.basePath&&!o(O)&&(O=h.basePath+O),D.src=pe(O),D.controls=!0,D.style.width=E.width+"px",St.appendChild(u),y.appendChild(D)}else if(E.image){O=E.image,h.basePath&&!o(O)&&(O=h.basePath+O),D=e.createElement("a"),D.href=pe(E.URL?E.URL:O,!0),D.target="_blank",y.appendChild(D);var U=e.createElement("img");U.src=pe(O),U.style.width=E.width+"px",U.style.paddingTop="5px",St.appendChild(u),D.appendChild(U),y.style.maxWidth="initial"}else if(E.URL){if(D=e.createElement("a"),D.href=pe(E.URL,!0),E.attributes)for(O in E.attributes)D.setAttribute(O,E.attributes[O]);else D.target="_blank";St.appendChild(D),u.className+=" pnlm-pointer",y.className+=" pnlm-pointer",D.appendChild(u)}else E.sceneId&&(u.onclick=u.ontouchend=function(){return u.clicked||(u.clicked=!0,fe(E.sceneId,E.targetPitch,E.targetYaw,E.targetHfov)),!1},u.className+=" pnlm-pointer",y.className+=" pnlm-pointer"),St.appendChild(u);E.createTooltipFunc?E.createTooltipFunc(u,E.createTooltipArgs):(E.text||E.video||E.image)&&(u.classList.add("pnlm-tooltip"),u.appendChild(y),y.style.width=y.scrollWidth-20+"px",y.style.marginLeft=-(y.scrollWidth-u.offsetWidth)/2+"px",y.style.marginTop=-y.scrollHeight-12+"px"),E.clickHandlerFunc&&(u.addEventListener("click",function(Z){E.clickHandlerFunc(Z,E.clickHandlerArgs)},"false"),u.className+=" pnlm-pointer",y.className+=" pnlm-pointer"),E.div=u}function z(){yn||(h.hotSpots?(h.hotSpots=h.hotSpots.sort(function(E,u){return E.pitch<u.pitch}),h.hotSpots.forEach(lt)):h.hotSpots=[],yn=!0,h.hotSpots.forEach(re))}function I(){var E=h.hotSpots;if(yn=!1,delete h.hotSpots,E)for(var u=0;u<E.length;u++){var y=E[u].div;if(y){for(;y.parentNode&&y.parentNode!=St;)y=y.parentNode;St.removeChild(y)}delete E[u].div}}function re(E){var u=Math.sin(E.pitch*Math.PI/180),y=Math.cos(E.pitch*Math.PI/180),D=Math.sin(h.pitch*Math.PI/180),O=Math.cos(h.pitch*Math.PI/180),U=Math.cos((-E.yaw+h.yaw)*Math.PI/180),Z=u*D+y*U*O;if(90>=E.yaw&&-90<E.yaw&&0>=Z||(90<E.yaw||-90>=E.yaw)&&0>=Z)E.div.style.visibility="hidden";else{var ge=Math.sin((-E.yaw+h.yaw)*Math.PI/180),Me=Math.tan(h.hfov*Math.PI/360);E.div.style.visibility="visible";var Le=x.getCanvas(),we=Le.clientWidth,Le=Le.clientHeight,u=[-we/Me*ge*y/Z/2,-we/Me*(u*O-y*U*D)/Z/2],y=Math.sin(h.roll*Math.PI/180),D=Math.cos(h.roll*Math.PI/180),u=[u[0]*D-u[1]*y,u[0]*y+u[1]*D];u[0]+=(we-E.div.offsetWidth)/2,u[1]+=(Le-E.div.offsetHeight)/2,we="translate("+u[0]+"px, "+u[1]+"px) translateZ(9999px) rotate("+h.roll+"deg)",E.scale&&(we+=" scale("+We/h.hfov/Z+")"),E.div.style.webkitTransform=we,E.div.style.MozTransform=we,E.div.style.transform=we}}function Y(E){h={};var u,y,D="haov vaov vOffset northOffset horizonPitch horizonRoll".split(" ");Ct=[];for(u in qi)qi.hasOwnProperty(u)&&(h[u]=qi[u]);for(u in s.default)if(s.default.hasOwnProperty(u))if(u=="strings")for(y in s.default.strings)s.default.strings.hasOwnProperty(y)&&(h.strings[y]=He(s.default.strings[y]));else h[u]=s.default[u],0<=D.indexOf(u)&&Ct.push(u);if(E!==null&&E!==""&&s.scenes&&s.scenes[E]){var O=s.scenes[E];for(u in O)if(O.hasOwnProperty(u))if(u=="strings")for(y in O.strings)O.strings.hasOwnProperty(y)&&(h.strings[y]=He(O.strings[y]));else h[u]=O[u],0<=D.indexOf(u)&&Ct.push(u);h.scene=E}for(u in s)if(s.hasOwnProperty(u))if(u=="strings")for(y in s.strings)s.strings.hasOwnProperty(y)&&(h.strings[y]=He(s.strings[y]));else h[u]=s[u],0<=D.indexOf(u)&&Ct.push(u)}function q(E){if((E=E||!1)&&"preview"in h){var u=h.preview;h.basePath&&!o(u)&&(u=h.basePath+u),k=e.createElement("div"),k.className="pnlm-preview-img",k.style.backgroundImage="url('"+pe(u).replace(/"/g,"%22").replace(/'/g,"%27")+"')",St.appendChild(k)}var u=h.title,y=h.author;E&&("previewTitle"in h&&(h.title=h.previewTitle),"previewAuthor"in h&&(h.author=h.previewAuthor)),h.hasOwnProperty("title")||(Pe.title.innerHTML=""),h.hasOwnProperty("author")||(Pe.author.innerHTML=""),h.hasOwnProperty("title")||h.hasOwnProperty("author")||(Pe.container.style.display="none"),$e.load.innerHTML="<p>"+h.strings.loadButtonLabel+"</p>",Pe.load.boxp.innerHTML=h.strings.loadingLabel;for(var D in h)if(h.hasOwnProperty(D))switch(D){case"title":Pe.title.innerHTML=He(h[D]),Pe.container.style.display="inline";break;case"author":var O=He(h[D]);h.authorURL&&(O=e.createElement("a"),O.href=pe(h.authorURL,!0),O.target="_blank",O.innerHTML=He(h[D]),O=O.outerHTML),Pe.author.innerHTML=h.strings.bylineLabel.replace("%s",O),Pe.container.style.display="inline";break;case"fallback":O=e.createElement("a"),O.href=pe(h[D],!0),O.target="_blank",O.textContent="Click here to view this panorama in an alternative viewer.";var U=e.createElement("p");U.textContent="Your browser does not support WebGL.",U.appendChild(e.createElement("br")),U.appendChild(O),Pe.errorMsg.innerHTML="",Pe.errorMsg.appendChild(U);break;case"hfov":ce(Number(h[D]));break;case"autoLoad":h[D]===!0&&x===n&&(Pe.load.box.style.display="inline",$e.load.style.display="none",a());break;case"showZoomCtrl":$e.zoom.style.display=h[D]&&h.showControls!=!1?"block":"none";break;case"showFullscreenCtrl":$e.fullscreen.style.display=h[D]&&h.showControls!=!1&&("fullscreen"in e||"mozFullScreen"in e||"webkitIsFullScreen"in e||"msFullscreenElement"in e)?"block":"none";break;case"hotSpotDebug":ji.style.display=h[D]?"block":"none";break;case"showControls":h[D]||($e.orientation.style.display="none",$e.zoom.style.display="none",$e.fullscreen.style.display="none");break;case"orientationOnByDefault":h[D]&&Te()}E&&(u?h.title=u:delete h.title,y?h.author=y:delete h.author)}function H(){if(Ce&&!Ue)if(ye)e.exitFullscreen?e.exitFullscreen():e.mozCancelFullScreen?e.mozCancelFullScreen():e.webkitCancelFullScreen?e.webkitCancelFullScreen():e.msExitFullscreen&&e.msExitFullscreen();else try{r.requestFullscreen?r.requestFullscreen():r.mozRequestFullScreen?r.mozRequestFullScreen():r.msRequestFullscreen?r.msRequestFullscreen():r.webkitRequestFullScreen()}catch{}}function W(E){e.fullscreenElement||e.fullscreen||e.mozFullScreen||e.webkitIsFullScreen||e.msFullscreenElement?($e.fullscreen.classList.add("pnlm-fullscreen-toggle-button-active"),ye=!0):($e.fullscreen.classList.remove("pnlm-fullscreen-toggle-button-active"),ye=!1),E!=="resize"&&ke("fullscreenchange",ye),x.resize(),ce(h.hfov),K()}function _e(E){var u=h.minHfov;if(h.type=="multires"&&x&&!h.multiResMinHfov&&(u=Math.min(u,x.getCanvas().width/(h.multiRes.cubeResolution/90*.9))),u>h.maxHfov)return console.log("HFOV bounds do not make sense (minHfov > maxHfov)."),h.hfov;var y=h.hfov,y=E<u?u:E>h.maxHfov?h.maxHfov:E;return h.avoidShowingBackground&&x&&(E=x.getCanvas(),y=Math.min(y,360*Math.atan(Math.tan((h.maxPitch-h.minPitch)/360*Math.PI)/E.height*E.width)/Math.PI)),y}function ce(E){h.hfov=_e(E),ke("zoomchange",h.hfov)}function L(){qe={},Ae=h.autoRotate?h.autoRotate:Ae,h.autoRotate=!1}function Fe(){Ue&&(Pe.load.box.style.display="none",Pe.errorMsg.style.display="none",Ue=!1,St.style.display="block",ke("errorcleared")),Ce=!1,$e.load.style.display="none",Pe.load.box.style.display="inline",a()}function fe(E,u,y,D,O){Ce||(O=!0),Ce=!1,qe={};var U,Z;if(h.sceneFadeDuration&&!O&&(U=x.render(h.pitch*Math.PI/180,h.yaw*Math.PI/180,h.hfov*Math.PI/180,{returnImage:!0}),U!==n)){O=new Image,O.className="pnlm-fade-img",O.style.transition="opacity "+h.sceneFadeDuration/1e3+"s",O.style.width="100%",O.style.height="100%",O.onload=function(){fe(E,u,y,D,!0)},O.src=U,St.appendChild(O),x.fadeImg=O;return}O=u==="same"?h.pitch:u,U=y==="same"?h.yaw:y==="sameAzimuth"?h.yaw+(h.northOffset||0)-(s.scenes[E].northOffset||0):y,Z=D==="same"?h.hfov:D,I(),Y(E),Q.yaw=Q.pitch=Q.hfov=0,q(),O!==n&&(h.pitch=O),U!==n&&(h.yaw=U),Z!==n&&(h.hfov=Z),ke("scenechange",E),Fe()}function Ge(){t.removeEventListener("deviceorientation",xe),$e.orientation.classList.remove("pnlm-orientation-button-active"),be=!1}function Te(){typeof DeviceMotionEvent.requestPermission=="function"?DeviceOrientationEvent.requestPermission().then(function(E){E=="granted"&&(be=1,t.addEventListener("deviceorientation",xe),$e.orientation.classList.add("pnlm-orientation-button-active"))}):(be=1,t.addEventListener("deviceorientation",xe),$e.orientation.classList.add("pnlm-orientation-button-active"))}function He(E){return s.escapeHTML?String(E).split(/&/g).join("&amp;").split('"').join("&quot;").split("'").join("&#39;").split("<").join("&lt;").split(">").join("&gt;").split("/").join("&#x2f;").split(`
`).join("<br>"):String(E).split(`
`).join("<br>")}function pe(E,u){try{var y=decodeURIComponent(le(E)).replace(/[^\w:]/g,"").toLowerCase()}catch{return"about:blank"}return y.indexOf("javascript:")===0||y.indexOf("vbscript:")===0?(console.log("Script URL removed."),"about:blank"):u&&y.indexOf("data:")===0?(console.log("Data URI removed from link."),"about:blank"):E}function le(E){return E.replace(/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,function(u,y){return y=y.toLowerCase(),y==="colon"?":":y.charAt(0)==="#"?y.charAt(1)==="x"?String.fromCharCode(parseInt(y.substring(2),16)):String.fromCharCode(+y.substring(1)):""})}function ke(E){if(E in Et)for(var u=Et[E].length;0<u;u--)Et[E][Et[E].length-u].apply(null,[].slice.call(arguments,1))}var Je=this,h,x,k,ne=!1,ae=Date.now(),te=0,Ne=0,me=-1,Ie=0,De=0,$=Array(10),ye=!1,Ce,Ue=!1,Ee=!1,ze,B,Q={yaw:0,pitch:0,hfov:0},ve=!1,be=!1,ue=0,oe,Ae=0,We,ct,qe={},Et={},Ct=[],Si=!1,yn=!1,Yi=!1,qi={hfov:100,minHfov:50,multiResMinHfov:!1,maxHfov:120,pitch:0,minPitch:n,maxPitch:n,yaw:0,minYaw:-180,maxYaw:180,roll:0,haov:360,vaov:180,vOffset:0,autoRotate:!1,autoRotateInactivityDelay:-1,autoRotateStopDelay:n,type:"equirectangular",northOffset:0,showFullscreenCtrl:!0,dynamic:!1,dynamicUpdate:!1,doubleClickZoom:!0,keyboardZoom:!0,mouseZoom:!0,showZoomCtrl:!0,autoLoad:!1,showControls:!0,orientationOnByDefault:!1,hotSpotDebug:!1,backgroundColor:[0,0,0],avoidShowingBackground:!1,animationTimingFunction:function(E){return .5>E?2*E*E:-1+(4-2*E)*E},draggable:!0,disableKeyboardCtrl:!1,crossOrigin:"anonymous",touchPanSpeedCoeffFactor:1,capturedKeyNumbers:[16,17,27,37,38,39,40,61,65,68,83,87,107,109,173,187,189],friction:.15,strings:{loadButtonLabel:"Click to<br>Load<br>Panorama",loadingLabel:"Loading...",bylineLabel:"by %s",noPanoramaError:"No panorama image was specified.",fileAccessError:"The file %s could not be accessed.",malformedURLError:"There is something wrong with the panorama URL.",iOS8WebGLError:"Due to iOS 8's broken WebGL implementation, only progressive encoded JPEGs work for your device (this panorama uses standard encoding).",genericWebGLError:"Your browser does not have the necessary WebGL support to display this panorama.",textureSizeError:"This panorama is too big for your device! It's %spx wide, but your device only supports images up to %spx wide. Try another device. (If you're the author, try scaling down the image.)",unknownError:"Unknown error. Check developer console."}};r=typeof r=="string"?e.getElementById(r):r,r.classList.add("pnlm-container"),r.tabIndex=0;var bt=e.createElement("div");bt.className="pnlm-ui",r.appendChild(bt);var St=e.createElement("div");St.className="pnlm-render-container",r.appendChild(St);var $t=e.createElement("div");$t.className="pnlm-dragfix",bt.appendChild($t);var Qt=e.createElement("span");Qt.className="pnlm-about-msg",Qt.innerHTML='<a href="https://pannellum.org/" target="_blank">Pannellum</a> 2.5.6',bt.appendChild(Qt),$t.addEventListener("contextmenu",p);var Pe={},ji=e.createElement("div");ji.className="pnlm-sprite pnlm-hot-spot-debug-indicator",bt.appendChild(ji),Pe.container=e.createElement("div"),Pe.container.className="pnlm-panorama-info",Pe.title=e.createElement("div"),Pe.title.className="pnlm-title-box",Pe.container.appendChild(Pe.title),Pe.author=e.createElement("div"),Pe.author.className="pnlm-author-box",Pe.container.appendChild(Pe.author),bt.appendChild(Pe.container),Pe.load={},Pe.load.box=e.createElement("div"),Pe.load.box.className="pnlm-load-box",Pe.load.boxp=e.createElement("p"),Pe.load.box.appendChild(Pe.load.boxp),Pe.load.lbox=e.createElement("div"),Pe.load.lbox.className="pnlm-lbox",Pe.load.lbox.innerHTML='<div class="pnlm-loading"></div>',Pe.load.box.appendChild(Pe.load.lbox),Pe.load.lbar=e.createElement("div"),Pe.load.lbar.className="pnlm-lbar",Pe.load.lbarFill=e.createElement("div"),Pe.load.lbarFill.className="pnlm-lbar-fill",Pe.load.lbar.appendChild(Pe.load.lbarFill),Pe.load.box.appendChild(Pe.load.lbar),Pe.load.msg=e.createElement("p"),Pe.load.msg.className="pnlm-lmsg",Pe.load.box.appendChild(Pe.load.msg),bt.appendChild(Pe.load.box),Pe.errorMsg=e.createElement("div"),Pe.errorMsg.className="pnlm-error-msg pnlm-info-box",bt.appendChild(Pe.errorMsg);var $e={};$e.container=e.createElement("div"),$e.container.className="pnlm-controls-container",bt.appendChild($e.container),$e.load=e.createElement("div"),$e.load.className="pnlm-load-button",$e.load.addEventListener("click",function(){q(),Fe()}),bt.appendChild($e.load),$e.zoom=e.createElement("div"),$e.zoom.className="pnlm-zoom-controls pnlm-controls",$e.zoomIn=e.createElement("div"),$e.zoomIn.className="pnlm-zoom-in pnlm-sprite pnlm-control",$e.zoomIn.addEventListener("click",function(){Ce&&(ce(h.hfov-5),K())}),$e.zoom.appendChild($e.zoomIn),$e.zoomOut=e.createElement("div"),$e.zoomOut.className="pnlm-zoom-out pnlm-sprite pnlm-control",$e.zoomOut.addEventListener("click",function(){Ce&&(ce(h.hfov+5),K())}),$e.zoom.appendChild($e.zoomOut),$e.container.appendChild($e.zoom),$e.fullscreen=e.createElement("div"),$e.fullscreen.addEventListener("click",H),$e.fullscreen.className="pnlm-fullscreen-toggle-button pnlm-sprite pnlm-fullscreen-toggle-button-inactive pnlm-controls pnlm-control",(e.fullscreenEnabled||e.mozFullScreenEnabled||e.webkitFullscreenEnabled||e.msFullscreenEnabled)&&$e.container.appendChild($e.fullscreen),$e.orientation=e.createElement("div"),$e.orientation.addEventListener("click",function(E){be?Ge():Te()}),$e.orientation.addEventListener("mousedown",function(E){E.stopPropagation()}),$e.orientation.addEventListener("touchstart",function(E){E.stopPropagation()}),$e.orientation.addEventListener("pointerdown",function(E){E.stopPropagation()}),$e.orientation.className="pnlm-orientation-button pnlm-orientation-button-inactive pnlm-sprite pnlm-controls pnlm-control";var Br=!1;t.DeviceOrientationEvent&&location.protocol=="https:"&&0<=navigator.userAgent.toLowerCase().indexOf("mobi")&&($e.container.appendChild($e.orientation),Br=!0);var Ti=e.createElement("div");Ti.className="pnlm-compass pnlm-controls pnlm-control",bt.appendChild(Ti),s.firstScene?Y(s.firstScene):s.default&&s.default.firstScene?Y(s.default.firstScene):Y(null),q(!0);var In=[],ni=[];de.prototype.multiply=function(E){return new de(this.w*E.w-this.x*E.x-this.y*E.y-this.z*E.z,this.x*E.w+this.w*E.x+this.y*E.z-this.z*E.y,this.y*E.w+this.w*E.y+this.z*E.x-this.x*E.z,this.z*E.w+this.w*E.z+this.x*E.y-this.y*E.x)},de.prototype.toEulerAngles=function(){var E=Math.atan2(2*(this.w*this.x+this.y*this.z),1-2*(this.x*this.x+this.y*this.y)),u=Math.asin(2*(this.w*this.y-this.z*this.x)),y=Math.atan2(2*(this.w*this.z+this.x*this.y),1-2*(this.y*this.y+this.z*this.z));return[E,u,y]},this.isLoaded=function(){return!!Ce},this.getPitch=function(){return h.pitch},this.setPitch=function(E,u,y,D){return ae=Date.now(),1e-6>=Math.abs(E-h.pitch)?(typeof y=="function"&&y(D),this):((u=u==n?1e3:Number(u))?(qe.pitch={startTime:Date.now(),startPosition:h.pitch,endPosition:E,duration:u},typeof y=="function"&&setTimeout(function(){y(D)},u)):h.pitch=E,K(),this)},this.getPitchBounds=function(){return[h.minPitch,h.maxPitch]},this.setPitchBounds=function(E){return h.minPitch=Math.max(-90,Math.min(E[0],90)),h.maxPitch=Math.max(-90,Math.min(E[1],90)),this},this.getYaw=function(){return(h.yaw+540)%360-180},this.setYaw=function(E,u,y,D){return ae=Date.now(),1e-6>=Math.abs(E-h.yaw)?(typeof y=="function"&&y(D),this):(u=u==n?1e3:Number(u),E=(E+180)%360-180,u?(180<h.yaw-E?E+=360:180<E-h.yaw&&(E-=360),qe.yaw={startTime:Date.now(),startPosition:h.yaw,endPosition:E,duration:u},typeof y=="function"&&setTimeout(function(){y(D)},u)):h.yaw=E,K(),this)},this.getYawBounds=function(){return[h.minYaw,h.maxYaw]},this.setYawBounds=function(E){return h.minYaw=Math.max(-360,Math.min(E[0],360)),h.maxYaw=Math.max(-360,Math.min(E[1],360)),this},this.getHfov=function(){return h.hfov},this.setHfov=function(E,u,y,D){return ae=Date.now(),1e-6>=Math.abs(E-h.hfov)?(typeof y=="function"&&y(D),this):((u=u==n?1e3:Number(u))?(qe.hfov={startTime:Date.now(),startPosition:h.hfov,endPosition:_e(E),duration:u},typeof y=="function"&&setTimeout(function(){y(D)},u)):ce(E),K(),this)},this.getHfovBounds=function(){return[h.minHfov,h.maxHfov]},this.setHfovBounds=function(E){return h.minHfov=Math.max(0,E[0]),h.maxHfov=Math.max(0,E[1]),this},this.lookAt=function(E,u,y,D,O,U){return D=D==n?1e3:Number(D),E!==n&&1e-6<Math.abs(E-h.pitch)&&(this.setPitch(E,D,O,U),O=n),u!==n&&1e-6<Math.abs(u-h.yaw)&&(this.setYaw(u,D,O,U),O=n),y!==n&&1e-6<Math.abs(y-h.hfov)&&(this.setHfov(y,D,O,U),O=n),typeof O=="function"&&O(U),this},this.getNorthOffset=function(){return h.northOffset},this.setNorthOffset=function(E){return h.northOffset=Math.min(360,Math.max(0,E)),K(),this},this.getHorizonRoll=function(){return h.horizonRoll},this.setHorizonRoll=function(E){return h.horizonRoll=Math.min(90,Math.max(-90,E)),x.setPose(h.horizonPitch*Math.PI/180,h.horizonRoll*Math.PI/180),K(),this},this.getHorizonPitch=function(){return h.horizonPitch},this.setHorizonPitch=function(E){return h.horizonPitch=Math.min(90,Math.max(-90,E)),x.setPose(h.horizonPitch*Math.PI/180,h.horizonRoll*Math.PI/180),K(),this},this.startAutoRotate=function(E,u){return E=E||Ae||1,u=u===n?ct:u,h.autoRotate=E,Je.lookAt(u,n,We,3e3),K(),this},this.stopAutoRotate=function(){return Ae=h.autoRotate?h.autoRotate:Ae,h.autoRotate=!1,h.autoRotateInactivityDelay=-1,this},this.stopMovement=function(){L(),Q={yaw:0,pitch:0,hfov:0}},this.getRenderer=function(){return x},this.setUpdate=function(E){return Si=E===!0,x===n?l():K(),this},this.mouseEventToCoords=function(E){return M(E)},this.loadScene=function(E,u,y,D){return Ce!==!1&&fe(E,u,y,D),this},this.getScene=function(){return h.scene},this.addScene=function(E,u){return s.scenes[E]=u,this},this.removeScene=function(E){return h.scene===E||!s.scenes.hasOwnProperty(E)?!1:(delete s.scenes[E],!0)},this.toggleFullscreen=function(){return H(),this},this.getConfig=function(){return h},this.getContainer=function(){return r},this.addHotSpot=function(E,u){if(u===n&&h.scene===n)h.hotSpots.push(E);else{var y=u!==n?u:h.scene;if(s.scenes.hasOwnProperty(y))s.scenes[y].hasOwnProperty("hotSpots")||(s.scenes[y].hotSpots=[],y==h.scene&&(h.hotSpots=s.scenes[y].hotSpots)),s.scenes[y].hotSpots.push(E);else throw"Invalid scene ID!"}return(u===n||h.scene==u)&&(lt(E),Ce&&re(E)),this},this.removeHotSpot=function(E,u){if(u===n||h.scene==u){if(!h.hotSpots)return!1;for(var y=0;y<h.hotSpots.length;y++)if(h.hotSpots[y].hasOwnProperty("id")&&h.hotSpots[y].id===E){for(var D=h.hotSpots[y].div;D.parentNode!=St;)D=D.parentNode;return St.removeChild(D),delete h.hotSpots[y].div,h.hotSpots.splice(y,1),!0}}else if(s.scenes.hasOwnProperty(u)){if(!s.scenes[u].hasOwnProperty("hotSpots"))return!1;for(y=0;y<s.scenes[u].hotSpots.length;y++)if(s.scenes[u].hotSpots[y].hasOwnProperty("id")&&s.scenes[u].hotSpots[y].id===E)return s.scenes[u].hotSpots.splice(y,1),!0}else return!1},this.resize=function(){x&&ie()},this.isLoaded=function(){return Ce},this.isOrientationSupported=function(){return Br||!1},this.stopOrientation=function(){Ge()},this.startOrientation=function(){Br&&Te()},this.isOrientationActive=function(){return!!be},this.on=function(E,u){return Et[E]=Et[E]||[],Et[E].push(u),this},this.off=function(E,u){if(!E)return Et={},this;if(u){var y=Et[E].indexOf(u);0<=y&&Et[E].splice(y,1),Et[E].length==0&&delete Et[E]}else delete Et[E];return this},this.destroy=function(){Yi=!0,clearTimeout(oe),x&&x.destroy(),Ee&&(e.removeEventListener("mousemove",g,!1),e.removeEventListener("mouseup",f,!1),r.removeEventListener("mozfullscreenchange",W,!1),r.removeEventListener("webkitfullscreenchange",W,!1),r.removeEventListener("msfullscreenchange",W,!1),r.removeEventListener("fullscreenchange",W,!1),t.removeEventListener("resize",ie,!1),t.removeEventListener("orientationchange",ie,!1),r.removeEventListener("keydown",R,!1),r.removeEventListener("keyup",F,!1),r.removeEventListener("blur",C,!1),e.removeEventListener("mouseleave",f,!1)),r.innerHTML="",r.classList.remove("pnlm-container")}}return{viewer:function(r,s){return new i(r,s)}}}(window,document);const Fv=({panorama:t,onMarkerClick:e,onViewChange:n,onLoadComplete:i,onError:r,className:s="",style:a})=>{const o=Be.useRef(null),l=Be.useRef(null),[c,d]=Be.useState(!0),[p,m]=Be.useState(null);return Be.useEffect(()=>{var v,w,M;if(o.current)try{const g=(void 0)(o.current,{type:"equirectangular",panorama:t.imageUrl,pitch:((v=t.initialView)==null?void 0:v.pitch)||0,yaw:((w=t.initialView)==null?void 0:w.yaw)||0,hfov:((M=t.initialView)==null?void 0:M.fov)||100,autoLoad:!0,autoRotate:!1,showZoomCtrl:!0,showFullscreenCtrl:!0,showControls:!0});return l.current=g,g.on("load",()=>{d(!1),i&&i()}),g.on("error",f=>{m("Failed to load panorama"),d(!1),r&&r(new Error((f==null?void 0:f.message)||"Failed to load panorama"))}),n&&g.on("mouseup",()=>{const f=g.getPitch(),P=g.getYaw(),b=g.getHfov();n({pitch:f,yaw:P,fov:b})}),t.markers.forEach(f=>{g.addHotSpot({id:f.id,pitch:f.position.y,yaw:f.position.x,type:"info",text:f.title,clickHandlerFunc:()=>{e&&e(f)},createTooltipFunc:P=>{const b=document.createElement("div");return b.className="pannellum-tooltip",f.infoContent?b.innerHTML=`
                <div class="tooltip-content">
                  <h3>${f.infoContent.title}</h3>
                  <p>${f.infoContent.description}</p>
                  ${f.infoContent.images?f.infoContent.images.map(T=>{var N;return`<img src="${T}" alt="${(N=f.infoContent)==null?void 0:N.title}" class="tooltip-image" />`}).join(""):""}
                </div>
              `:b.innerHTML=`
                <div class="tooltip-content">
                  <h3>${f.title}</h3>
                  <p>${f.description}</p>
                </div>
              `,b}})}),()=>{l.current&&l.current.destroy()}}catch(g){m("Failed to initialize panorama viewer"),d(!1),r&&g instanceof Error&&r(g)}},[t,e,n,i,r]),p?A("div",{className:`relative w-full h-full min-h-96 bg-black rounded-lg overflow-hidden flex items-center justify-center ${s}`,style:a,children:A("div",{className:"text-white text-center",children:A("p",{children:p})})}):X("div",{className:`relative w-full h-full min-h-96 bg-black rounded-lg overflow-hidden ${s}`,style:a,children:[A("div",{ref:o,style:{width:"100%",height:"100%"}}),c&&A("div",{className:"absolute inset-0 flex items-center justify-center bg-black bg-opacity-50",children:A(Ha,{size:"lg",text:"Loading panorama..."})})]})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ic="179",kv=0,jc=1,zv=2,Hd=1,Bv=2,qn=3,yi=0,tn=1,Zn=2,pi=0,Er=1,Zc=2,Kc=3,Jc=4,Hv=5,Oi=100,Vv=101,Gv=102,Wv=103,Xv=104,$v=200,Yv=201,qv=202,jv=203,qo=204,jo=205,Zv=206,Kv=207,Jv=208,Qv=209,e0=210,t0=211,n0=212,i0=213,r0=214,Zo=0,Ko=1,Jo=2,Pr=3,Qo=4,el=5,tl=6,nl=7,Vd=0,s0=1,a0=2,mi=0,Gd=1,o0=2,l0=3,c0=4,h0=5,d0=6,u0=7,Wd=300,Lr=301,Ir=302,il=303,rl=304,Va=306,sl=1e3,zi=1001,al=1002,Rn=1003,f0=1004,Us=1005,Tn=1006,ao=1007,ui=1008,ei=1009,Xd=1010,$d=1011,gs=1012,rc=1013,Gi=1014,Kn=1015,Ss=1016,sc=1017,ac=1018,vs=1020,Yd=35902,qd=1021,jd=1022,An=1023,_s=1026,xs=1027,Zd=1028,oc=1029,Kd=1030,lc=1031,cc=1033,ha=33776,da=33777,ua=33778,fa=33779,ol=35840,ll=35841,cl=35842,hl=35843,dl=36196,ul=37492,fl=37496,pl=37808,ml=37809,gl=37810,vl=37811,_l=37812,xl=37813,yl=37814,El=37815,Ml=37816,wl=37817,bl=37818,Sl=37819,Tl=37820,Al=37821,pa=36492,Cl=36494,Rl=36495,Jd=36283,Pl=36284,Ll=36285,Il=36286,p0=3200,m0=3201,g0=0,v0=1,di="",pn="srgb",Wi="srgb-linear",ba="linear",mt="srgb",Ji=7680,Qc=519,_0=512,x0=513,y0=514,Qd=515,E0=516,M0=517,w0=518,b0=519,eh=35044,th="300 es",Fn=2e3,Sa=2001;class Ur{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nh=1234567;const es=Math.PI/180,ys=180/Math.PI;function Or(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[t&255]+Wt[t>>8&255]+Wt[t>>16&255]+Wt[t>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[n&63|128]+Wt[n>>8&255]+"-"+Wt[n>>16&255]+Wt[n>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function st(t,e,n){return Math.max(e,Math.min(n,t))}function hc(t,e){return(t%e+e)%e}function S0(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function T0(t,e,n){return t!==e?(n-t)/(e-t):0}function ts(t,e,n){return(1-n)*t+n*e}function A0(t,e,n,i){return ts(t,e,1-Math.exp(-n*i))}function C0(t,e=1){return e-Math.abs(hc(t,e*2)-e)}function R0(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function P0(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function L0(t,e){return t+Math.floor(Math.random()*(e-t+1))}function I0(t,e){return t+Math.random()*(e-t)}function N0(t){return t*(.5-Math.random())}function D0(t){t!==void 0&&(nh=t);let e=nh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function U0(t){return t*es}function O0(t){return t*ys}function F0(t){return(t&t-1)===0&&t!==0}function k0(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function z0(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function B0(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),d=a((e+i)/2),p=s((e-i)/2),m=a((e-i)/2),v=s((i-e)/2),w=a((i-e)/2);switch(r){case"XYX":t.set(o*d,l*p,l*m,o*c);break;case"YZY":t.set(l*m,o*d,l*p,o*c);break;case"ZXZ":t.set(l*p,l*m,o*d,o*c);break;case"XZX":t.set(o*d,l*w,l*v,o*c);break;case"YXY":t.set(l*v,o*d,l*w,o*c);break;case"ZYZ":t.set(l*w,l*v,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function fr(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function qt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const ft={DEG2RAD:es,RAD2DEG:ys,generateUUID:Or,clamp:st,euclideanModulo:hc,mapLinear:S0,inverseLerp:T0,lerp:ts,damp:A0,pingpong:C0,smoothstep:R0,smootherstep:P0,randInt:L0,randFloat:I0,randFloatSpread:N0,seededRandom:D0,degToRad:U0,radToDeg:O0,isPowerOfTwo:F0,ceilPowerOfTwo:k0,floorPowerOfTwo:z0,setQuaternionFromProperEuler:B0,normalize:qt,denormalize:fr};class pt{constructor(e=0,n=0){pt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fr{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],d=i[r+2],p=i[r+3];const m=s[a+0],v=s[a+1],w=s[a+2],M=s[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=d,e[n+3]=p;return}if(o===1){e[n+0]=m,e[n+1]=v,e[n+2]=w,e[n+3]=M;return}if(p!==M||l!==m||c!==v||d!==w){let g=1-o;const f=l*m+c*v+d*w+p*M,P=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const N=Math.sqrt(b),S=Math.atan2(N,f*P);g=Math.sin(g*S)/N,o=Math.sin(o*S)/N}const T=o*P;if(l=l*g+m*T,c=c*g+v*T,d=d*g+w*T,p=p*g+M*T,g===1-o){const N=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=N,c*=N,d*=N,p*=N}}e[n]=l,e[n+1]=c,e[n+2]=d,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],d=i[r+3],p=s[a],m=s[a+1],v=s[a+2],w=s[a+3];return e[n]=o*w+d*p+l*v-c*m,e[n+1]=l*w+d*m+c*p-o*v,e[n+2]=c*w+d*v+o*m-l*p,e[n+3]=d*w-o*p-l*m-c*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(r/2),p=o(s/2),m=l(i/2),v=l(r/2),w=l(s/2);switch(a){case"XYZ":this._x=m*d*p+c*v*w,this._y=c*v*p-m*d*w,this._z=c*d*w+m*v*p,this._w=c*d*p-m*v*w;break;case"YXZ":this._x=m*d*p+c*v*w,this._y=c*v*p-m*d*w,this._z=c*d*w-m*v*p,this._w=c*d*p+m*v*w;break;case"ZXY":this._x=m*d*p-c*v*w,this._y=c*v*p+m*d*w,this._z=c*d*w+m*v*p,this._w=c*d*p-m*v*w;break;case"ZYX":this._x=m*d*p-c*v*w,this._y=c*v*p+m*d*w,this._z=c*d*w-m*v*p,this._w=c*d*p+m*v*w;break;case"YZX":this._x=m*d*p+c*v*w,this._y=c*v*p+m*d*w,this._z=c*d*w-m*v*p,this._w=c*d*p-m*v*w;break;case"XZY":this._x=m*d*p-c*v*w,this._y=c*v*p-m*d*w,this._z=c*d*w+m*v*p,this._w=c*d*p+m*v*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],d=n[6],p=n[10],m=i+o+p;if(m>0){const v=.5/Math.sqrt(m+1);this._w=.25/v,this._x=(d-l)*v,this._y=(s-c)*v,this._z=(a-r)*v}else if(i>o&&i>p){const v=2*Math.sqrt(1+i-o-p);this._w=(d-l)/v,this._x=.25*v,this._y=(r+a)/v,this._z=(s+c)/v}else if(o>p){const v=2*Math.sqrt(1+o-i-p);this._w=(s-c)/v,this._x=(r+a)/v,this._y=.25*v,this._z=(l+d)/v}else{const v=2*Math.sqrt(1+p-i-o);this._w=(a-r)/v,this._x=(s+c)/v,this._y=(l+d)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,d=n._w;return this._x=i*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-i*c,this._z=s*d+a*c+i*l-r*o,this._w=a*d-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const v=1-n;return this._w=v*a+n*this._w,this._x=v*i+n*this._x,this._y=v*r+n*this._y,this._z=v*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),p=Math.sin((1-n)*d)/c,m=Math.sin(n*d)/c;return this._w=a*p+this._w*m,this._x=i*p+this._x*m,this._y=r*p+this._y*m,this._z=s*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{constructor(e=0,n=0,i=0){j.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ih.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ih.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),d=2*(o*n-s*r),p=2*(s*i-a*n);return this.x=n+l*c+a*p-o*d,this.y=i+l*d+o*c-s*p,this.z=r+l*p+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this.z=st(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this.z=st(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oo.copy(this).projectOnVector(e),this.sub(oo)}reflect(e){return this.sub(oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oo=new j,ih=new Fr;class et{constructor(e,n,i,r,s,a,o,l,c){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=n,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],p=i[7],m=i[2],v=i[5],w=i[8],M=r[0],g=r[3],f=r[6],P=r[1],b=r[4],T=r[7],N=r[2],S=r[5],_=r[8];return s[0]=a*M+o*P+l*N,s[3]=a*g+o*b+l*S,s[6]=a*f+o*T+l*_,s[1]=c*M+d*P+p*N,s[4]=c*g+d*b+p*S,s[7]=c*f+d*T+p*_,s[2]=m*M+v*P+w*N,s[5]=m*g+v*b+w*S,s[8]=m*f+v*T+w*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return n*a*d-n*o*c-i*s*d+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=d*a-o*c,m=o*l-d*s,v=c*s-a*l,w=n*p+i*m+r*v;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/w;return e[0]=p*M,e[1]=(r*c-d*i)*M,e[2]=(o*i-r*a)*M,e[3]=m*M,e[4]=(d*n-r*l)*M,e[5]=(r*s-o*n)*M,e[6]=v*M,e[7]=(i*l-c*n)*M,e[8]=(a*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(lo.makeScale(e,n)),this}rotate(e){return this.premultiply(lo.makeRotation(-e)),this}translate(e,n){return this.premultiply(lo.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const lo=new et;function eu(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Es(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function H0(){const t=Es("canvas");return t.style.display="block",t}const rh={};function Mr(t){t in rh||(rh[t]=!0,console.warn(t))}function V0(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const sh=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G0(){const t={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===mt&&(r.r=Jn(r.r),r.g=Jn(r.g),r.b=Jn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===di?ba:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Wi]:{primaries:e,whitePoint:i,transfer:ba,toXYZ:sh,fromXYZ:ah,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:sh,fromXYZ:ah,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),t}const ot=G0();function Jn(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function wr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Qi;class W0{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qi===void 0&&(Qi=Es("canvas")),Qi.width=e.width,Qi.height=e.height;const r=Qi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Qi}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Es("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Jn(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Jn(n[i]/255)*255):n[i]=Jn(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let X0=0;class dc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(co(r[a].image)):s.push(co(r[a]))}else s=co(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function co(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?W0.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $0=0;const ho=new j;class Jt extends Ur{constructor(e=Jt.DEFAULT_IMAGE,n=Jt.DEFAULT_MAPPING,i=zi,r=zi,s=Tn,a=ui,o=An,l=ei,c=Jt.DEFAULT_ANISOTROPY,d=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Or(),this.name="",this.source=new dc(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ho).x}get height(){return this.source.getSize(ho).y}get depth(){return this.source.getSize(ho).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sl:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sl:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Wd;Jt.DEFAULT_ANISOTROPY=1;class Rt{constructor(e=0,n=0,i=0,r=1){Rt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],d=l[4],p=l[8],m=l[1],v=l[5],w=l[9],M=l[2],g=l[6],f=l[10];if(Math.abs(d-m)<.01&&Math.abs(p-M)<.01&&Math.abs(w-g)<.01){if(Math.abs(d+m)<.1&&Math.abs(p+M)<.1&&Math.abs(w+g)<.1&&Math.abs(c+v+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const b=(c+1)/2,T=(v+1)/2,N=(f+1)/2,S=(d+m)/4,_=(p+M)/4,G=(w+g)/4;return b>T&&b>N?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=S/i,s=_/i):T>N?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=S/r,s=G/r):N<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),i=_/s,r=G/s),this.set(i,r,s,n),this}let P=Math.sqrt((g-w)*(g-w)+(p-M)*(p-M)+(m-d)*(m-d));return Math.abs(P)<.001&&(P=1),this.x=(g-w)/P,this.y=(p-M)/P,this.z=(m-d)/P,this.w=Math.acos((c+v+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this.z=st(this.z,e.z,n.z),this.w=st(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this.z=st(this.z,e,n),this.w=st(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Y0 extends Ur{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Rt(0,0,e,n),this.scissorTest=!1,this.viewport=new Rt(0,0,e,n);const r={width:e,height:n,depth:i.depth},s=new Jt(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const n={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new dc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends Y0{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class tu extends Jt{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class q0 extends Jt{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kr{constructor(e=new j(1/0,1/0,1/0),n=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(En.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(En.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=En.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(s,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Os.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Os.copy(i.boundingBox)),Os.applyMatrix4(e.matrixWorld),this.union(Os)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wr),Fs.subVectors(this.max,Wr),er.subVectors(e.a,Wr),tr.subVectors(e.b,Wr),nr.subVectors(e.c,Wr),ii.subVectors(tr,er),ri.subVectors(nr,tr),Ci.subVectors(er,nr);let n=[0,-ii.z,ii.y,0,-ri.z,ri.y,0,-Ci.z,Ci.y,ii.z,0,-ii.x,ri.z,0,-ri.x,Ci.z,0,-Ci.x,-ii.y,ii.x,0,-ri.y,ri.x,0,-Ci.y,Ci.x,0];return!uo(n,er,tr,nr,Fs)||(n=[1,0,0,0,1,0,0,0,1],!uo(n,er,tr,nr,Fs))?!1:(ks.crossVectors(ii,ri),n=[ks.x,ks.y,ks.z],uo(n,er,tr,nr,Fs))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vn=[new j,new j,new j,new j,new j,new j,new j,new j],En=new j,Os=new kr,er=new j,tr=new j,nr=new j,ii=new j,ri=new j,Ci=new j,Wr=new j,Fs=new j,ks=new j,Ri=new j;function uo(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Ri.fromArray(t,s);const o=r.x*Math.abs(Ri.x)+r.y*Math.abs(Ri.y)+r.z*Math.abs(Ri.z),l=e.dot(Ri),c=n.dot(Ri),d=i.dot(Ri);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const j0=new kr,Xr=new j,fo=new j;class uc{constructor(e=new j,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):j0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);const n=Xr.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Xr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(fo)),this.expandByPoint(Xr.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Gn=new j,po=new j,zs=new j,si=new j,mo=new j,Bs=new j,go=new j;class nu{constructor(e=new j,n=new j(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Gn.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,n),Gn.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){po.copy(e).add(n).multiplyScalar(.5),zs.copy(n).sub(e).normalize(),si.copy(this.origin).sub(po);const s=e.distanceTo(n)*.5,a=-this.direction.dot(zs),o=si.dot(this.direction),l=-si.dot(zs),c=si.lengthSq(),d=Math.abs(1-a*a);let p,m,v,w;if(d>0)if(p=a*l-o,m=a*o-l,w=s*d,p>=0)if(m>=-w)if(m<=w){const M=1/d;p*=M,m*=M,v=p*(p+a*m+2*o)+m*(a*p+m+2*l)+c}else m=s,p=Math.max(0,-(a*m+o)),v=-p*p+m*(m+2*l)+c;else m=-s,p=Math.max(0,-(a*m+o)),v=-p*p+m*(m+2*l)+c;else m<=-w?(p=Math.max(0,-(-a*s+o)),m=p>0?-s:Math.min(Math.max(-s,-l),s),v=-p*p+m*(m+2*l)+c):m<=w?(p=0,m=Math.min(Math.max(-s,-l),s),v=m*(m+2*l)+c):(p=Math.max(0,-(a*s+o)),m=p>0?s:Math.min(Math.max(-s,-l),s),v=-p*p+m*(m+2*l)+c);else m=a>0?-s:s,p=Math.max(0,-(a*m+o)),v=-p*p+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(po).addScaledVector(zs,m),v}intersectSphere(e,n){Gn.subVectors(e.center,this.origin);const i=Gn.dot(this.direction),r=Gn.dot(Gn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),d>=0?(s=(e.min.y-m.y)*d,a=(e.max.y-m.y)*d):(s=(e.max.y-m.y)*d,a=(e.min.y-m.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-m.z)*p,l=(e.max.z-m.z)*p):(o=(e.max.z-m.z)*p,l=(e.min.z-m.z)*p),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,n,i,r,s){mo.subVectors(n,e),Bs.subVectors(i,e),go.crossVectors(mo,Bs);let a=this.direction.dot(go),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,e);const l=o*this.direction.dot(Bs.crossVectors(si,Bs));if(l<0)return null;const c=o*this.direction.dot(mo.cross(si));if(c<0||l+c>a)return null;const d=-o*si.dot(go);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt{constructor(e,n,i,r,s,a,o,l,c,d,p,m,v,w,M,g){Pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,d,p,m,v,w,M,g)}set(e,n,i,r,s,a,o,l,c,d,p,m,v,w,M,g){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=p,f[14]=m,f[3]=v,f[7]=w,f[11]=M,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/ir.setFromMatrixColumn(e,0).length(),s=1/ir.setFromMatrixColumn(e,1).length(),a=1/ir.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const m=a*d,v=a*p,w=o*d,M=o*p;n[0]=l*d,n[4]=-l*p,n[8]=c,n[1]=v+w*c,n[5]=m-M*c,n[9]=-o*l,n[2]=M-m*c,n[6]=w+v*c,n[10]=a*l}else if(e.order==="YXZ"){const m=l*d,v=l*p,w=c*d,M=c*p;n[0]=m+M*o,n[4]=w*o-v,n[8]=a*c,n[1]=a*p,n[5]=a*d,n[9]=-o,n[2]=v*o-w,n[6]=M+m*o,n[10]=a*l}else if(e.order==="ZXY"){const m=l*d,v=l*p,w=c*d,M=c*p;n[0]=m-M*o,n[4]=-a*p,n[8]=w+v*o,n[1]=v+w*o,n[5]=a*d,n[9]=M-m*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const m=a*d,v=a*p,w=o*d,M=o*p;n[0]=l*d,n[4]=w*c-v,n[8]=m*c+M,n[1]=l*p,n[5]=M*c+m,n[9]=v*c-w,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const m=a*l,v=a*c,w=o*l,M=o*c;n[0]=l*d,n[4]=M-m*p,n[8]=w*p+v,n[1]=p,n[5]=a*d,n[9]=-o*d,n[2]=-c*d,n[6]=v*p+w,n[10]=m-M*p}else if(e.order==="XZY"){const m=a*l,v=a*c,w=o*l,M=o*c;n[0]=l*d,n[4]=-p,n[8]=c*d,n[1]=m*p+M,n[5]=a*d,n[9]=v*p-w,n[2]=w*p-v,n[6]=o*d,n[10]=M*p+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z0,e,K0)}lookAt(e,n,i){const r=this.elements;return an.subVectors(e,n),an.lengthSq()===0&&(an.z=1),an.normalize(),ai.crossVectors(i,an),ai.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ai.crossVectors(i,an)),ai.normalize(),Hs.crossVectors(an,ai),r[0]=ai.x,r[4]=Hs.x,r[8]=an.x,r[1]=ai.y,r[5]=Hs.y,r[9]=an.y,r[2]=ai.z,r[6]=Hs.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],p=i[5],m=i[9],v=i[13],w=i[2],M=i[6],g=i[10],f=i[14],P=i[3],b=i[7],T=i[11],N=i[15],S=r[0],_=r[4],G=r[8],R=r[12],C=r[1],F=r[5],se=r[9],ee=r[13],V=r[2],ie=r[6],K=r[10],he=r[14],J=r[3],de=r[7],xe=r[11],Re=r[15];return s[0]=a*S+o*C+l*V+c*J,s[4]=a*_+o*F+l*ie+c*de,s[8]=a*G+o*se+l*K+c*xe,s[12]=a*R+o*ee+l*he+c*Re,s[1]=d*S+p*C+m*V+v*J,s[5]=d*_+p*F+m*ie+v*de,s[9]=d*G+p*se+m*K+v*xe,s[13]=d*R+p*ee+m*he+v*Re,s[2]=w*S+M*C+g*V+f*J,s[6]=w*_+M*F+g*ie+f*de,s[10]=w*G+M*se+g*K+f*xe,s[14]=w*R+M*ee+g*he+f*Re,s[3]=P*S+b*C+T*V+N*J,s[7]=P*_+b*F+T*ie+N*de,s[11]=P*G+b*se+T*K+N*xe,s[15]=P*R+b*ee+T*he+N*Re,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],p=e[6],m=e[10],v=e[14],w=e[3],M=e[7],g=e[11],f=e[15];return w*(+s*l*p-r*c*p-s*o*m+i*c*m+r*o*v-i*l*v)+M*(+n*l*v-n*c*m+s*a*m-r*a*v+r*c*d-s*l*d)+g*(+n*c*p-n*o*v-s*a*p+i*a*v+s*o*d-i*c*d)+f*(-r*o*d-n*l*p+n*o*m+r*a*p-i*a*m+i*l*d)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=e[9],m=e[10],v=e[11],w=e[12],M=e[13],g=e[14],f=e[15],P=p*g*c-M*m*c+M*l*v-o*g*v-p*l*f+o*m*f,b=w*m*c-d*g*c-w*l*v+a*g*v+d*l*f-a*m*f,T=d*M*c-w*p*c+w*o*v-a*M*v-d*o*f+a*p*f,N=w*p*l-d*M*l-w*o*m+a*M*m+d*o*g-a*p*g,S=n*P+i*b+r*T+s*N;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const _=1/S;return e[0]=P*_,e[1]=(M*m*s-p*g*s-M*r*v+i*g*v+p*r*f-i*m*f)*_,e[2]=(o*g*s-M*l*s+M*r*c-i*g*c-o*r*f+i*l*f)*_,e[3]=(p*l*s-o*m*s-p*r*c+i*m*c+o*r*v-i*l*v)*_,e[4]=b*_,e[5]=(d*g*s-w*m*s+w*r*v-n*g*v-d*r*f+n*m*f)*_,e[6]=(w*l*s-a*g*s-w*r*c+n*g*c+a*r*f-n*l*f)*_,e[7]=(a*m*s-d*l*s+d*r*c-n*m*c-a*r*v+n*l*v)*_,e[8]=T*_,e[9]=(w*p*s-d*M*s-w*i*v+n*M*v+d*i*f-n*p*f)*_,e[10]=(a*M*s-w*o*s+w*i*c-n*M*c-a*i*f+n*o*f)*_,e[11]=(d*o*s-a*p*s-d*i*c+n*p*c+a*i*v-n*o*v)*_,e[12]=N*_,e[13]=(d*M*r-w*p*r+w*i*m-n*M*m-d*i*g+n*p*g)*_,e[14]=(w*o*r-a*M*r-w*i*l+n*M*l+a*i*g-n*o*g)*_,e[15]=(a*p*r-d*o*r+d*i*l-n*p*l-a*i*m+n*o*m)*_,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+i,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,d=a+a,p=o+o,m=s*c,v=s*d,w=s*p,M=a*d,g=a*p,f=o*p,P=l*c,b=l*d,T=l*p,N=i.x,S=i.y,_=i.z;return r[0]=(1-(M+f))*N,r[1]=(v+T)*N,r[2]=(w-b)*N,r[3]=0,r[4]=(v-T)*S,r[5]=(1-(m+f))*S,r[6]=(g+P)*S,r[7]=0,r[8]=(w+b)*_,r[9]=(g-P)*_,r[10]=(1-(m+M))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=ir.set(r[0],r[1],r[2]).length();const a=ir.set(r[4],r[5],r[6]).length(),o=ir.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Mn.copy(this);const c=1/s,d=1/a,p=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=d,Mn.elements[5]*=d,Mn.elements[6]*=d,Mn.elements[8]*=p,Mn.elements[9]*=p,Mn.elements[10]*=p,n.setFromRotationMatrix(Mn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=Fn,l=!1){const c=this.elements,d=2*s/(n-e),p=2*s/(i-r),m=(n+e)/(n-e),v=(i+r)/(i-r);let w,M;if(l)w=s/(a-s),M=a*s/(a-s);else if(o===Fn)w=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===Sa)w=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=p,c[9]=v,c[13]=0,c[2]=0,c[6]=0,c[10]=w,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Fn,l=!1){const c=this.elements,d=2/(n-e),p=2/(i-r),m=-(n+e)/(n-e),v=-(i+r)/(i-r);let w,M;if(l)w=1/(a-s),M=a/(a-s);else if(o===Fn)w=-2/(a-s),M=-(a+s)/(a-s);else if(o===Sa)w=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=p,c[9]=0,c[13]=v,c[2]=0,c[6]=0,c[10]=w,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const ir=new j,Mn=new Pt,Z0=new j(0,0,0),K0=new j(1,1,1),ai=new j,Hs=new j,an=new j,oh=new Pt,lh=new Fr;class Hn{constructor(e=0,n=0,i=0,r=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],p=r[2],m=r[6],v=r[10];switch(n){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,v),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,v),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,v),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oh,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return lh.setFromEuler(this),this.setFromQuaternion(lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class fc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let J0=0;const ch=new j,rr=new Fr,Wn=new Pt,Vs=new j,$r=new j,Q0=new j,e_=new Fr,hh=new j(1,0,0),dh=new j(0,1,0),uh=new j(0,0,1),fh={type:"added"},t_={type:"removed"},sr={type:"childadded",child:null},vo={type:"childremoved",child:null};class cn extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const e=new j,n=new Hn,i=new Fr,r=new j(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new et}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return rr.setFromAxisAngle(e,n),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,n){return rr.setFromAxisAngle(e,n),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(hh,e)}rotateY(e){return this.rotateOnAxis(dh,e)}rotateZ(e){return this.rotateOnAxis(uh,e)}translateOnAxis(e,n){return ch.copy(e).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(hh,e)}translateY(e){return this.translateOnAxis(dh,e)}translateZ(e){return this.translateOnAxis(uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Vs.copy(e):Vs.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt($r,Vs,this.up):Wn.lookAt(Vs,$r,this.up),this.quaternion.setFromRotationMatrix(Wn),r&&(Wn.extractRotation(r.matrixWorld),rr.setFromRotationMatrix(Wn),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fh),sr.child=e,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(t_),vo.child=e,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fh),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,Q0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),p=a(e.shapes),m=a(e.skeletons),v=a(e.animations),w=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),m.length>0&&(i.skeletons=m),v.length>0&&(i.animations=v),w.length>0&&(i.nodes=w)}return i.object=r,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}cn.DEFAULT_UP=new j(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new j,Xn=new j,_o=new j,$n=new j,ar=new j,or=new j,ph=new j,xo=new j,yo=new j,Eo=new j,Mo=new Rt,wo=new Rt,bo=new Rt;class Sn{constructor(e=new j,n=new j,i=new j){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),wn.subVectors(e,n),r.cross(wn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){wn.subVectors(r,n),Xn.subVectors(i,n),_o.subVectors(e,n);const a=wn.dot(wn),o=wn.dot(Xn),l=wn.dot(_o),c=Xn.dot(Xn),d=Xn.dot(_o),p=a*c-o*o;if(p===0)return s.set(0,0,0),null;const m=1/p,v=(c*l-o*d)*m,w=(a*d-o*l)*m;return s.set(1-v-w,w,v)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Mo.setScalar(0),wo.setScalar(0),bo.setScalar(0),Mo.fromBufferAttribute(e,n),wo.fromBufferAttribute(e,i),bo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Mo,s.x),a.addScaledVector(wo,s.y),a.addScaledVector(bo,s.z),a}static isFrontFacing(e,n,i,r){return wn.subVectors(i,n),Xn.subVectors(e,n),wn.cross(Xn).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),wn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Sn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Sn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;ar.subVectors(r,i),or.subVectors(s,i),xo.subVectors(e,i);const l=ar.dot(xo),c=or.dot(xo);if(l<=0&&c<=0)return n.copy(i);yo.subVectors(e,r);const d=ar.dot(yo),p=or.dot(yo);if(d>=0&&p<=d)return n.copy(r);const m=l*p-d*c;if(m<=0&&l>=0&&d<=0)return a=l/(l-d),n.copy(i).addScaledVector(ar,a);Eo.subVectors(e,s);const v=ar.dot(Eo),w=or.dot(Eo);if(w>=0&&v<=w)return n.copy(s);const M=v*c-l*w;if(M<=0&&c>=0&&w<=0)return o=c/(c-w),n.copy(i).addScaledVector(or,o);const g=d*w-v*p;if(g<=0&&p-d>=0&&v-w>=0)return ph.subVectors(s,r),o=(p-d)/(p-d+(v-w)),n.copy(r).addScaledVector(ph,o);const f=1/(g+M+m);return a=M*f,o=m*f,n.copy(i).addScaledVector(ar,a).addScaledVector(or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function So(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class gt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ot.workingColorSpace){return this.r=e,this.g=n,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ot.workingColorSpace){if(e=hc(e,1),n=st(n,0,1),i=st(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=So(a,s,e+1/3),this.g=So(a,s,e),this.b=So(a,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,n=pn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=pn){const i=iu[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return ot.workingToColorSpace(Xt.copy(this),e),Math.round(st(Xt.r*255,0,255))*65536+Math.round(st(Xt.g*255,0,255))*256+Math.round(st(Xt.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ot.workingColorSpace){ot.workingToColorSpace(Xt.copy(this),n);const i=Xt.r,r=Xt.g,s=Xt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const p=a-o;switch(c=d<=.5?p/(a+o):p/(2-a-o),a){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,n=ot.workingColorSpace){return ot.workingToColorSpace(Xt.copy(this),n),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=pn){ot.workingToColorSpace(Xt.copy(this),e);const n=Xt.r,i=Xt.g,r=Xt.b;return e!==pn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+n,oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(oi),e.getHSL(Gs);const i=ts(oi.h,Gs.h,n),r=ts(oi.s,Gs.s,n),s=ts(oi.l,Gs.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new gt;gt.NAMES=iu;let n_=0;class Ga extends Ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=Er,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=jo,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(i.blending=this.blending),this.side!==yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==qo&&(i.blendSrc=this.blendSrc),this.blendDst!==jo&&(i.blendDst=this.blendDst),this.blendEquation!==Oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Pr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ts extends Ga{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lt=new j,Ws=new pt;let i_=0;class zn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i_++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=eh,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ws.fromBufferAttribute(this,n),Ws.applyMatrix3(e),this.setXY(n,Ws.x,Ws.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.applyMatrix3(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.applyMatrix4(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.applyNormalMatrix(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.transformDirection(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=fr(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=qt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=fr(n,this.array)),n}setX(e,n){return this.normalized&&(n=qt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=fr(n,this.array)),n}setY(e,n){return this.normalized&&(n=qt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=fr(n,this.array)),n}setZ(e,n){return this.normalized&&(n=qt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=fr(n,this.array)),n}setW(e,n){return this.normalized&&(n=qt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=qt(n,this.array),i=qt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=qt(n,this.array),i=qt(i,this.array),r=qt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=qt(n,this.array),i=qt(i,this.array),r=qt(r,this.array),s=qt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==eh&&(e.usage=this.usage),e}}class ru extends zn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class su extends zn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Bn extends zn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let r_=0;const un=new Pt,To=new cn,lr=new j,on=new kr,Yr=new kr,Ft=new j;class bi extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eu(e)?su:ru)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,n,i){return un.makeTranslation(e,n,i),this.applyMatrix4(un),this}scale(e,n,i){return un.makeScale(e,n,i),this.applyMatrix4(un),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bn(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];on.setFromBufferAttribute(s),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const i=this.boundingSphere.center;if(on.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(on.min,Yr.min),on.expandByPoint(Ft),Ft.addVectors(on.max,Yr.max),on.expandByPoint(Ft)):(on.expandByPoint(Yr.min),on.expandByPoint(Yr.max))}on.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ft.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ft));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ft.fromBufferAttribute(o,c),l&&(lr.fromBufferAttribute(e,c),Ft.add(lr)),r=Math.max(r,i.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let G=0;G<i.count;G++)o[G]=new j,l[G]=new j;const c=new j,d=new j,p=new j,m=new pt,v=new pt,w=new pt,M=new j,g=new j;function f(G,R,C){c.fromBufferAttribute(i,G),d.fromBufferAttribute(i,R),p.fromBufferAttribute(i,C),m.fromBufferAttribute(s,G),v.fromBufferAttribute(s,R),w.fromBufferAttribute(s,C),d.sub(c),p.sub(c),v.sub(m),w.sub(m);const F=1/(v.x*w.y-w.x*v.y);isFinite(F)&&(M.copy(d).multiplyScalar(w.y).addScaledVector(p,-v.y).multiplyScalar(F),g.copy(p).multiplyScalar(v.x).addScaledVector(d,-w.x).multiplyScalar(F),o[G].add(M),o[R].add(M),o[C].add(M),l[G].add(g),l[R].add(g),l[C].add(g))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let G=0,R=P.length;G<R;++G){const C=P[G],F=C.start,se=C.count;for(let ee=F,V=F+se;ee<V;ee+=3)f(e.getX(ee+0),e.getX(ee+1),e.getX(ee+2))}const b=new j,T=new j,N=new j,S=new j;function _(G){N.fromBufferAttribute(r,G),S.copy(N);const R=o[G];b.copy(R),b.sub(N.multiplyScalar(N.dot(R))).normalize(),T.crossVectors(S,R);const F=T.dot(l[G])<0?-1:1;a.setXYZW(G,b.x,b.y,b.z,F)}for(let G=0,R=P.length;G<R;++G){const C=P[G],F=C.start,se=C.count;for(let ee=F,V=F+se;ee<V;ee+=3)_(e.getX(ee+0)),_(e.getX(ee+1)),_(e.getX(ee+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let m=0,v=i.count;m<v;m++)i.setXYZ(m,0,0,0);const r=new j,s=new j,a=new j,o=new j,l=new j,c=new j,d=new j,p=new j;if(e)for(let m=0,v=e.count;m<v;m+=3){const w=e.getX(m+0),M=e.getX(m+1),g=e.getX(m+2);r.fromBufferAttribute(n,w),s.fromBufferAttribute(n,M),a.fromBufferAttribute(n,g),d.subVectors(a,s),p.subVectors(r,s),d.cross(p),o.fromBufferAttribute(i,w),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(d),l.add(d),c.add(d),i.setXYZ(w,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let m=0,v=n.count;m<v;m+=3)r.fromBufferAttribute(n,m+0),s.fromBufferAttribute(n,m+1),a.fromBufferAttribute(n,m+2),d.subVectors(a,s),p.subVectors(r,s),d.cross(p),i.setXYZ(m+0,d.x,d.y,d.z),i.setXYZ(m+1,d.x,d.y,d.z),i.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Ft.fromBufferAttribute(e,n),Ft.normalize(),e.setXYZ(n,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,p=o.normalized,m=new c.constructor(l.length*d);let v=0,w=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?v=l[M]*o.data.stride+o.offset:v=l[M]*d;for(let f=0;f<d;f++)m[w++]=c[v++]}return new zn(m,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new bi,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,p=c.length;d<p;d++){const m=c[d],v=e(m,i);l.push(v)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let p=0,m=c.length;p<m;p++){const v=c[p];d.push(v.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(n))}const s=e.morphAttributes;for(const c in s){const d=[],p=s[c];for(let m=0,v=p.length;m<v;m++)d.push(p[m].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mh=new Pt,Pi=new nu,Xs=new uc,gh=new j,$s=new j,Ys=new j,qs=new j,Ao=new j,js=new j,vh=new j,Zs=new j;class vn extends cn{constructor(e=new bi,n=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){js.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],p=s[l];d!==0&&(Ao.fromBufferAttribute(p,e),a?js.addScaledVector(Ao,d):js.addScaledVector(Ao.sub(n),d))}n.add(js)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xs.copy(i.boundingSphere),Xs.applyMatrix4(s),Pi.copy(e.ray).recast(e.near),!(Xs.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Xs,gh)===null||Pi.origin.distanceToSquared(gh)>(e.far-e.near)**2))&&(mh.copy(s).invert(),Pi.copy(e.ray).applyMatrix4(mh),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Pi)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,p=s.attributes.normal,m=s.groups,v=s.drawRange;if(o!==null)if(Array.isArray(a))for(let w=0,M=m.length;w<M;w++){const g=m[w],f=a[g.materialIndex],P=Math.max(g.start,v.start),b=Math.min(o.count,Math.min(g.start+g.count,v.start+v.count));for(let T=P,N=b;T<N;T+=3){const S=o.getX(T),_=o.getX(T+1),G=o.getX(T+2);r=Ks(this,f,e,i,c,d,p,S,_,G),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const w=Math.max(0,v.start),M=Math.min(o.count,v.start+v.count);for(let g=w,f=M;g<f;g+=3){const P=o.getX(g),b=o.getX(g+1),T=o.getX(g+2);r=Ks(this,a,e,i,c,d,p,P,b,T),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let w=0,M=m.length;w<M;w++){const g=m[w],f=a[g.materialIndex],P=Math.max(g.start,v.start),b=Math.min(l.count,Math.min(g.start+g.count,v.start+v.count));for(let T=P,N=b;T<N;T+=3){const S=T,_=T+1,G=T+2;r=Ks(this,f,e,i,c,d,p,S,_,G),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const w=Math.max(0,v.start),M=Math.min(l.count,v.start+v.count);for(let g=w,f=M;g<f;g+=3){const P=g,b=g+1,T=g+2;r=Ks(this,a,e,i,c,d,p,P,b,T),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function s_(t,e,n,i,r,s,a,o){let l;if(e.side===tn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===yi,o),l===null)return null;Zs.copy(o),Zs.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Zs);return c<n.near||c>n.far?null:{distance:c,point:Zs.clone(),object:t}}function Ks(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,$s),t.getVertexPosition(l,Ys),t.getVertexPosition(c,qs);const d=s_(t,e,n,i,$s,Ys,qs,vh);if(d){const p=new j;Sn.getBarycoord(vh,$s,Ys,qs,p),r&&(d.uv=Sn.getInterpolatedAttribute(r,o,l,c,p,new pt)),s&&(d.uv1=Sn.getInterpolatedAttribute(s,o,l,c,p,new pt)),a&&(d.normal=Sn.getInterpolatedAttribute(a,o,l,c,p,new j),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const m={a:o,b:l,c,normal:new j,materialIndex:0};Sn.getNormal($s,Ys,qs,m.normal),d.face=m,d.barycoord=p}return d}class As extends bi{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],p=[];let m=0,v=0;w("z","y","x",-1,-1,i,n,e,a,s,0),w("z","y","x",1,-1,i,n,-e,a,s,1),w("x","z","y",1,1,e,i,n,r,a,2),w("x","z","y",1,-1,e,i,-n,r,a,3),w("x","y","z",1,-1,e,n,i,r,s,4),w("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Bn(c,3)),this.setAttribute("normal",new Bn(d,3)),this.setAttribute("uv",new Bn(p,2));function w(M,g,f,P,b,T,N,S,_,G,R){const C=T/_,F=N/G,se=T/2,ee=N/2,V=S/2,ie=_+1,K=G+1;let he=0,J=0;const de=new j;for(let xe=0;xe<K;xe++){const Re=xe*F-ee;for(let Oe=0;Oe<ie;Oe++){const lt=Oe*C-se;de[M]=lt*P,de[g]=Re*b,de[f]=V,c.push(de.x,de.y,de.z),de[M]=0,de[g]=0,de[f]=S>0?1:-1,d.push(de.x,de.y,de.z),p.push(Oe/_),p.push(1-xe/G),he+=1}}for(let xe=0;xe<G;xe++)for(let Re=0;Re<_;Re++){const Oe=m+Re+ie*xe,lt=m+Re+ie*(xe+1),z=m+(Re+1)+ie*(xe+1),I=m+(Re+1)+ie*xe;l.push(Oe,lt,I),l.push(lt,z,I),J+=6}o.addGroup(v,J,R),v+=J,m+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new As(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Nr(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function jt(t){const e={};for(let n=0;n<t.length;n++){const i=Nr(t[n]);for(const r in i)e[r]=i[r]}return e}function a_(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function au(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const o_={clone:Nr,merge:jt};var l_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends Ga{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l_,this.fragmentShader=c_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=a_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class ou extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new j,_h=new pt,xh=new pt;class mn extends ou{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,n){return this.getViewBounds(e,_h,xh),n.subVectors(xh,_h)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(es*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const cr=-90,hr=1;class h_ extends cn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new mn(cr,hr,e,n);r.layers=this.layers,this.add(r);const s=new mn(cr,hr,e,n);s.layers=this.layers,this.add(s);const a=new mn(cr,hr,e,n);a.layers=this.layers,this.add(a);const o=new mn(cr,hr,e,n);o.layers=this.layers,this.add(o);const l=new mn(cr,hr,e,n);l.layers=this.layers,this.add(l);const c=new mn(cr,hr,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,r),e.render(n,d),e.setRenderTarget(p,m,v),e.xr.enabled=w,i.texture.needsPMREMUpdate=!0}}class lu extends Jt{constructor(e=[],n=Lr,i,r,s,a,o,l,c,d){super(e,n,i,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class d_ extends Ei{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new lu(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new As(5,5,5),s=new Mi({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:pi});s.uniforms.tEquirect.value=n;const a=new vn(r,s),o=n.minFilter;return n.minFilter===ui&&(n.minFilter=Tn),new h_(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}class _r extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const u_={type:"move"};class Co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _r,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _r,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _r,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const g=n.getJointPose(M,i),f=this._getHandJoint(c,M);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],m=d.position.distanceTo(p.position),v=.02,w=.005;c.inputState.pinching&&m>v+w?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=v-w&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new _r;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class yh extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Ro=new j,f_=new j,p_=new et;class Di{constructor(e=new j(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Ro.subVectors(i,n).cross(f_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Ro),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||p_.getNormalMatrix(e),r=this.coplanarPoint(Ro).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new uc,m_=new pt(.5,.5),Js=new j;class pc{constructor(e=new Di,n=new Di,i=new Di,r=new Di,s=new Di,a=new Di){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Fn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],d=s[4],p=s[5],m=s[6],v=s[7],w=s[8],M=s[9],g=s[10],f=s[11],P=s[12],b=s[13],T=s[14],N=s[15];if(r[0].setComponents(c-a,v-d,f-w,N-P).normalize(),r[1].setComponents(c+a,v+d,f+w,N+P).normalize(),r[2].setComponents(c+o,v+p,f+M,N+b).normalize(),r[3].setComponents(c-o,v-p,f-M,N-b).normalize(),i)r[4].setComponents(l,m,g,T).normalize(),r[5].setComponents(c-l,v-m,f-g,N-T).normalize();else if(r[4].setComponents(c-l,v-m,f-g,N-T).normalize(),n===Fn)r[5].setComponents(c+l,v+m,f+g,N+T).normalize();else if(n===Sa)r[5].setComponents(l,m,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Li.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){Li.center.set(0,0,0);const n=m_.distanceTo(e.center);return Li.radius=.7071067811865476+n,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Js.x=r.normal.x>0?e.max.x:e.min.x,Js.y=r.normal.y>0?e.max.y:e.min.y,Js.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Js)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cu extends Jt{constructor(e,n,i=Gi,r,s,a,o=Rn,l=Rn,c,d=_s,p=1){if(d!==_s&&d!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:n,depth:p};super(m,r,s,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class Wa extends bi{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,d=l+1,p=e/o,m=n/l,v=[],w=[],M=[],g=[];for(let f=0;f<d;f++){const P=f*m-a;for(let b=0;b<c;b++){const T=b*p-s;w.push(T,-P,0),M.push(0,0,1),g.push(b/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let P=0;P<o;P++){const b=P+c*f,T=P+c*(f+1),N=P+1+c*(f+1),S=P+1+c*f;v.push(b,T,S),v.push(T,N,S)}this.setIndex(v),this.setAttribute("position",new Bn(w,3)),this.setAttribute("normal",new Bn(M,3)),this.setAttribute("uv",new Bn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.width,e.height,e.widthSegments,e.heightSegments)}}class Cs extends bi{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],p=new j,m=new j,v=[],w=[],M=[],g=[];for(let f=0;f<=i;f++){const P=[],b=f/i;let T=0;f===0&&a===0?T=.5/n:f===i&&l===Math.PI&&(T=-.5/n);for(let N=0;N<=n;N++){const S=N/n;p.x=-e*Math.cos(r+S*s)*Math.sin(a+b*o),p.y=e*Math.cos(a+b*o),p.z=e*Math.sin(r+S*s)*Math.sin(a+b*o),w.push(p.x,p.y,p.z),m.copy(p).normalize(),M.push(m.x,m.y,m.z),g.push(S+T,1-b),P.push(c++)}d.push(P)}for(let f=0;f<i;f++)for(let P=0;P<n;P++){const b=d[f][P+1],T=d[f][P],N=d[f+1][P],S=d[f+1][P+1];(f!==0||a>0)&&v.push(b,T,S),(f!==i-1||l<Math.PI)&&v.push(T,N,S)}this.setIndex(v),this.setAttribute("position",new Bn(w,3)),this.setAttribute("normal",new Bn(M,3)),this.setAttribute("uv",new Bn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class g_ extends Ga{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=p0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class v_ extends Ga{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const gi={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class __{constructor(e,n,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){const p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,m=c.length;p<m;p+=2){const v=c[p],w=c[p+1];if(v.global&&(v.lastIndex=0),v.test(d))return w}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const x_=new __;let mc=class{constructor(e){this.manager=e!==void 0?e:x_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Yn={};class y_ extends Error{constructor(e,n){super(e),this.response=n}}class E_ extends mc{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=gi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{n&&n(s),this.manager.itemEnd(e)},0),s;if(Yn[e]!==void 0){Yn[e].push({onLoad:n,onProgress:i,onError:r});return}Yn[e]=[],Yn[e].push({onLoad:n,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=Yn[e],p=c.body.getReader(),m=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),v=m?parseInt(m):0,w=v!==0;let M=0;const g=new ReadableStream({start(f){P();function P(){p.read().then(({done:b,value:T})=>{if(b)f.close();else{M+=T.byteLength;const N=new ProgressEvent("progress",{lengthComputable:w,loaded:M,total:v});for(let S=0,_=d.length;S<_;S++){const G=d[S];G.onProgress&&G.onProgress(N)}f.enqueue(T),P()}},b=>{f.error(b)})}}});return new Response(g)}else throw new y_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return c.json();default:if(o==="")return c.text();{const p=/charset="?([^;"\s]*)"?/i.exec(o),m=p&&p[1]?p[1].toLowerCase():void 0,v=new TextDecoder(m);return c.arrayBuffer().then(w=>v.decode(w))}}}).then(c=>{gi.add(`file:${e}`,c);const d=Yn[e];delete Yn[e];for(let p=0,m=d.length;p<m;p++){const v=d[p];v.onLoad&&v.onLoad(c)}}).catch(c=>{const d=Yn[e];if(d===void 0)throw this.manager.itemError(e),c;delete Yn[e];for(let p=0,m=d.length;p<m;p++){const v=d[p];v.onError&&v.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const dr=new WeakMap;class M_ extends mc{constructor(e){super(e)}load(e,n,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){n&&n(a),s.manager.itemEnd(e)},0);else{let p=dr.get(a);p===void 0&&(p=[],dr.set(a,p)),p.push({onLoad:n,onError:r})}return a}const o=Es("img");function l(){d(),n&&n(this);const p=dr.get(this)||[];for(let m=0;m<p.length;m++){const v=p[m];v.onLoad&&v.onLoad(this)}dr.delete(this),s.manager.itemEnd(e)}function c(p){d(),r&&r(p),gi.remove(`image:${e}`);const m=dr.get(this)||[];for(let v=0;v<m.length;v++){const w=m[v];w.onError&&w.onError(p)}dr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class w_ extends ou{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class b_ extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Eh=new Pt;class S_{constructor(e,n,i=0,r=1/0){this.ray=new nu(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new fc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Eh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eh),this}intersectObject(e,n=!0,i=[]){return Nl(e,this,i,n),i.sort(Mh),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Nl(e[r],this,i,n);return i.sort(Mh),i}}function Mh(t,e){return t.distance-e.distance}function Nl(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let a=0,o=s.length;a<o;a++)Nl(s[a],e,n,!0)}}function wh(t,e,n,i){const r=T_(i);switch(n){case qd:return t*e;case Zd:return t*e/r.components*r.byteLength;case oc:return t*e/r.components*r.byteLength;case Kd:return t*e*2/r.components*r.byteLength;case lc:return t*e*2/r.components*r.byteLength;case jd:return t*e*3/r.components*r.byteLength;case An:return t*e*4/r.components*r.byteLength;case cc:return t*e*4/r.components*r.byteLength;case ha:case da:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ua:case fa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ll:case hl:return Math.max(t,16)*Math.max(e,8)/4;case ol:case cl:return Math.max(t,8)*Math.max(e,8)/2;case dl:case ul:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case fl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case xl:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case El:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case bl:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Al:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case pa:case Cl:case Rl:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Jd:case Pl:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Ll:case Il:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function T_(t){switch(t){case ei:case Xd:return{byteLength:1,components:1};case gs:case $d:case Ss:return{byteLength:2,components:1};case sc:case ac:return{byteLength:2,components:4};case Gi:case rc:case Kn:return{byteLength:4,components:1};case Yd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ic}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ic);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hu(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function A_(t){const e=new WeakMap;function n(o,l){const c=o.array,d=o.usage,p=c.byteLength,m=t.createBuffer();t.bindBuffer(l,m),t.bufferData(l,c,d),o.onUploadCallback();let v;if(c instanceof Float32Array)v=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)v=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?v=t.HALF_FLOAT:v=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=t.SHORT;else if(c instanceof Uint32Array)v=t.UNSIGNED_INT;else if(c instanceof Int32Array)v=t.INT;else if(c instanceof Int8Array)v=t.BYTE;else if(c instanceof Uint8Array)v=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){const d=l.array,p=l.updateRanges;if(t.bindBuffer(c,o),p.length===0)t.bufferSubData(c,0,d);else{p.sort((v,w)=>v.start-w.start);let m=0;for(let v=1;v<p.length;v++){const w=p[m],M=p[v];M.start<=w.start+w.count+1?w.count=Math.max(w.count,M.start+M.count-w.start):(++m,p[m]=M)}p.length=m+1;for(let v=0,w=p.length;v<w;v++){const M=p[v];t.bufferSubData(c,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var C_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,P_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,U_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,F_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,H_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,V_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,K_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,J_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Q_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ax=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,yx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Tx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ax=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Px=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$x=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ny=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ay=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,uy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,py=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,my=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ey=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,My=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Dy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSEDEPTHBUF
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Uy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Oy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ky=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,By=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Vy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$y=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ky=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,nE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,aE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:C_,alphahash_pars_fragment:R_,alphamap_fragment:P_,alphamap_pars_fragment:L_,alphatest_fragment:I_,alphatest_pars_fragment:N_,aomap_fragment:D_,aomap_pars_fragment:U_,batching_pars_vertex:O_,batching_vertex:F_,begin_vertex:k_,beginnormal_vertex:z_,bsdfs:B_,iridescence_fragment:H_,bumpmap_pars_fragment:V_,clipping_planes_fragment:G_,clipping_planes_pars_fragment:W_,clipping_planes_pars_vertex:X_,clipping_planes_vertex:$_,color_fragment:Y_,color_pars_fragment:q_,color_pars_vertex:j_,color_vertex:Z_,common:K_,cube_uv_reflection_fragment:J_,defaultnormal_vertex:Q_,displacementmap_pars_vertex:ex,displacementmap_vertex:tx,emissivemap_fragment:nx,emissivemap_pars_fragment:ix,colorspace_fragment:rx,colorspace_pars_fragment:sx,envmap_fragment:ax,envmap_common_pars_fragment:ox,envmap_pars_fragment:lx,envmap_pars_vertex:cx,envmap_physical_pars_fragment:yx,envmap_vertex:hx,fog_vertex:dx,fog_pars_vertex:ux,fog_fragment:fx,fog_pars_fragment:px,gradientmap_pars_fragment:mx,lightmap_pars_fragment:gx,lights_lambert_fragment:vx,lights_lambert_pars_fragment:_x,lights_pars_begin:xx,lights_toon_fragment:Ex,lights_toon_pars_fragment:Mx,lights_phong_fragment:wx,lights_phong_pars_fragment:bx,lights_physical_fragment:Sx,lights_physical_pars_fragment:Tx,lights_fragment_begin:Ax,lights_fragment_maps:Cx,lights_fragment_end:Rx,logdepthbuf_fragment:Px,logdepthbuf_pars_fragment:Lx,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Nx,map_fragment:Dx,map_pars_fragment:Ux,map_particle_fragment:Ox,map_particle_pars_fragment:Fx,metalnessmap_fragment:kx,metalnessmap_pars_fragment:zx,morphinstance_vertex:Bx,morphcolor_vertex:Hx,morphnormal_vertex:Vx,morphtarget_pars_vertex:Gx,morphtarget_vertex:Wx,normal_fragment_begin:Xx,normal_fragment_maps:$x,normal_pars_fragment:Yx,normal_pars_vertex:qx,normal_vertex:jx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Kx,clearcoat_normal_fragment_maps:Jx,clearcoat_pars_fragment:Qx,iridescence_pars_fragment:ey,opaque_fragment:ty,packing:ny,premultiplied_alpha_fragment:iy,project_vertex:ry,dithering_fragment:sy,dithering_pars_fragment:ay,roughnessmap_fragment:oy,roughnessmap_pars_fragment:ly,shadowmap_pars_fragment:cy,shadowmap_pars_vertex:hy,shadowmap_vertex:dy,shadowmask_pars_fragment:uy,skinbase_vertex:fy,skinning_pars_vertex:py,skinning_vertex:my,skinnormal_vertex:gy,specularmap_fragment:vy,specularmap_pars_fragment:_y,tonemapping_fragment:xy,tonemapping_pars_fragment:yy,transmission_fragment:Ey,transmission_pars_fragment:My,uv_pars_fragment:wy,uv_pars_vertex:by,uv_vertex:Sy,worldpos_vertex:Ty,background_vert:Ay,background_frag:Cy,backgroundCube_vert:Ry,backgroundCube_frag:Py,cube_vert:Ly,cube_frag:Iy,depth_vert:Ny,depth_frag:Dy,distanceRGBA_vert:Uy,distanceRGBA_frag:Oy,equirect_vert:Fy,equirect_frag:ky,linedashed_vert:zy,linedashed_frag:By,meshbasic_vert:Hy,meshbasic_frag:Vy,meshlambert_vert:Gy,meshlambert_frag:Wy,meshmatcap_vert:Xy,meshmatcap_frag:$y,meshnormal_vert:Yy,meshnormal_frag:qy,meshphong_vert:jy,meshphong_frag:Zy,meshphysical_vert:Ky,meshphysical_frag:Jy,meshtoon_vert:Qy,meshtoon_frag:eE,points_vert:tE,points_frag:nE,shadow_vert:iE,shadow_frag:rE,sprite_vert:sE,sprite_frag:aE},Se={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},On={basic:{uniforms:jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new gt(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:jt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:jt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new gt(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:jt([Se.points,Se.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:jt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:jt([Se.common,Se.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:jt([Se.sprite,Se.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:jt([Se.common,Se.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:jt([Se.lights,Se.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};On.physical={uniforms:jt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const Qs={r:0,b:0,g:0},Ii=new Hn,oE=new Pt;function lE(t,e,n,i,r,s,a){const o=new gt(0);let l=s===!0?0:1,c,d,p=null,m=0,v=null;function w(b){let T=b.isScene===!0?b.background:null;return T&&T.isTexture&&(T=(b.backgroundBlurriness>0?n:e).get(T)),T}function M(b){let T=!1;const N=w(b);N===null?f(o,l):N&&N.isColor&&(f(N,1),T=!0);const S=t.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(b,T){const N=w(T);N&&(N.isCubeTexture||N.mapping===Va)?(d===void 0&&(d=new vn(new As(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Nr(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(S,_,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),Ii.copy(T.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),d.material.uniforms.envMap.value=N,d.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(oE.makeRotationFromEuler(Ii)),d.material.toneMapped=ot.getTransfer(N.colorSpace)!==mt,(p!==N||m!==N.version||v!==t.toneMapping)&&(d.material.needsUpdate=!0,p=N,m=N.version,v=t.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):N&&N.isTexture&&(c===void 0&&(c=new vn(new Wa(2,2),new Mi({name:"BackgroundMaterial",uniforms:Nr(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=N,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ot.getTransfer(N.colorSpace)!==mt,N.matrixAutoUpdate===!0&&N.updateMatrix(),c.material.uniforms.uvTransform.value.copy(N.matrix),(p!==N||m!==N.version||v!==t.toneMapping)&&(c.material.needsUpdate=!0,p=N,m=N.version,v=t.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,T){b.getRGB(Qs,au(t)),i.buffers.color.setClear(Qs.r,Qs.g,Qs.b,T,a)}function P(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,T=1){o.set(b),l=T,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:M,addToRenderList:g,dispose:P}}function cE(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=m(null);let s=r,a=!1;function o(C,F,se,ee,V){let ie=!1;const K=p(ee,se,F);s!==K&&(s=K,c(s.object)),ie=v(C,ee,se,V),ie&&w(C,ee,se,V),V!==null&&e.update(V,t.ELEMENT_ARRAY_BUFFER),(ie||a)&&(a=!1,T(C,F,se,ee),V!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return t.createVertexArray()}function c(C){return t.bindVertexArray(C)}function d(C){return t.deleteVertexArray(C)}function p(C,F,se){const ee=se.wireframe===!0;let V=i[C.id];V===void 0&&(V={},i[C.id]=V);let ie=V[F.id];ie===void 0&&(ie={},V[F.id]=ie);let K=ie[ee];return K===void 0&&(K=m(l()),ie[ee]=K),K}function m(C){const F=[],se=[],ee=[];for(let V=0;V<n;V++)F[V]=0,se[V]=0,ee[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:se,attributeDivisors:ee,object:C,attributes:{},index:null}}function v(C,F,se,ee){const V=s.attributes,ie=F.attributes;let K=0;const he=se.getAttributes();for(const J in he)if(he[J].location>=0){const xe=V[J];let Re=ie[J];if(Re===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(Re=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(Re=C.instanceColor)),xe===void 0||xe.attribute!==Re||Re&&xe.data!==Re.data)return!0;K++}return s.attributesNum!==K||s.index!==ee}function w(C,F,se,ee){const V={},ie=F.attributes;let K=0;const he=se.getAttributes();for(const J in he)if(he[J].location>=0){let xe=ie[J];xe===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(xe=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(xe=C.instanceColor));const Re={};Re.attribute=xe,xe&&xe.data&&(Re.data=xe.data),V[J]=Re,K++}s.attributes=V,s.attributesNum=K,s.index=ee}function M(){const C=s.newAttributes;for(let F=0,se=C.length;F<se;F++)C[F]=0}function g(C){f(C,0)}function f(C,F){const se=s.newAttributes,ee=s.enabledAttributes,V=s.attributeDivisors;se[C]=1,ee[C]===0&&(t.enableVertexAttribArray(C),ee[C]=1),V[C]!==F&&(t.vertexAttribDivisor(C,F),V[C]=F)}function P(){const C=s.newAttributes,F=s.enabledAttributes;for(let se=0,ee=F.length;se<ee;se++)F[se]!==C[se]&&(t.disableVertexAttribArray(se),F[se]=0)}function b(C,F,se,ee,V,ie,K){K===!0?t.vertexAttribIPointer(C,F,se,V,ie):t.vertexAttribPointer(C,F,se,ee,V,ie)}function T(C,F,se,ee){M();const V=ee.attributes,ie=se.getAttributes(),K=F.defaultAttributeValues;for(const he in ie){const J=ie[he];if(J.location>=0){let de=V[he];if(de===void 0&&(he==="instanceMatrix"&&C.instanceMatrix&&(de=C.instanceMatrix),he==="instanceColor"&&C.instanceColor&&(de=C.instanceColor)),de!==void 0){const xe=de.normalized,Re=de.itemSize,Oe=e.get(de);if(Oe===void 0)continue;const lt=Oe.buffer,z=Oe.type,I=Oe.bytesPerElement,re=z===t.INT||z===t.UNSIGNED_INT||de.gpuType===rc;if(de.isInterleavedBufferAttribute){const Y=de.data,q=Y.stride,H=de.offset;if(Y.isInstancedInterleavedBuffer){for(let W=0;W<J.locationSize;W++)f(J.location+W,Y.meshPerAttribute);C.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let W=0;W<J.locationSize;W++)g(J.location+W);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let W=0;W<J.locationSize;W++)b(J.location+W,Re/J.locationSize,z,xe,q*I,(H+Re/J.locationSize*W)*I,re)}else{if(de.isInstancedBufferAttribute){for(let Y=0;Y<J.locationSize;Y++)f(J.location+Y,de.meshPerAttribute);C.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Y=0;Y<J.locationSize;Y++)g(J.location+Y);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let Y=0;Y<J.locationSize;Y++)b(J.location+Y,Re/J.locationSize,z,xe,Re*I,Re/J.locationSize*Y*I,re)}}else if(K!==void 0){const xe=K[he];if(xe!==void 0)switch(xe.length){case 2:t.vertexAttrib2fv(J.location,xe);break;case 3:t.vertexAttrib3fv(J.location,xe);break;case 4:t.vertexAttrib4fv(J.location,xe);break;default:t.vertexAttrib1fv(J.location,xe)}}}}P()}function N(){G();for(const C in i){const F=i[C];for(const se in F){const ee=F[se];for(const V in ee)d(ee[V].object),delete ee[V];delete F[se]}delete i[C]}}function S(C){if(i[C.id]===void 0)return;const F=i[C.id];for(const se in F){const ee=F[se];for(const V in ee)d(ee[V].object),delete ee[V];delete F[se]}delete i[C.id]}function _(C){for(const F in i){const se=i[F];if(se[C.id]===void 0)continue;const ee=se[C.id];for(const V in ee)d(ee[V].object),delete ee[V];delete se[C.id]}}function G(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:G,resetDefaultState:R,dispose:N,releaseStatesOfGeometry:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:P}}function hE(t,e,n){let i;function r(c){i=c}function s(c,d){t.drawArrays(i,c,d),n.update(d,i,1)}function a(c,d,p){p!==0&&(t.drawArraysInstanced(i,c,d,p),n.update(d,i,p))}function o(c,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,p);let v=0;for(let w=0;w<p;w++)v+=d[w];n.update(v,i,1)}function l(c,d,p,m){if(p===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let w=0;w<c.length;w++)a(c[w],d[w],m[w]);else{v.multiDrawArraysInstancedWEBGL(i,c,0,d,0,m,0,p);let w=0;for(let M=0;M<p;M++)w+=d[M]*m[M];n.update(w,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dE(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==An&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const G=_===Ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ei&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==Kn&&!G)}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const p=n.logarithmicDepthBuffer===!0,m=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),w=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),P=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),T=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),N=w>0,S=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:v,maxVertexTextures:w,maxTextureSize:M,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:P,maxVaryings:b,maxFragmentUniforms:T,vertexTextures:N,maxSamples:S}}function uE(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Di,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){const v=p.length!==0||m||i!==0||r;return r=m,i=p.length,v},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,m){n=d(p,m,0)},this.setState=function(p,m,v){const w=p.clippingPlanes,M=p.clipIntersection,g=p.clipShadows,f=t.get(p);if(!r||w===null||w.length===0||s&&!g)s?d(null):c();else{const P=s?0:i,b=P*4;let T=f.clippingState||null;l.value=T,T=d(w,m,b,v);for(let N=0;N!==b;++N)T[N]=n[N];f.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=P}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,m,v,w){const M=p!==null?p.length:0;let g=null;if(M!==0){if(g=l.value,w!==!0||g===null){const f=v+M*4,P=m.matrixWorldInverse;o.getNormalMatrix(P),(g===null||g.length<f)&&(g=new Float32Array(f));for(let b=0,T=v;b!==M;++b,T+=4)a.copy(p[b]).applyMatrix4(P,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}function fE(t){let e=new WeakMap;function n(a,o){return o===il?a.mapping=Lr:o===rl&&(a.mapping=Ir),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===il||o===rl)if(e.has(a)){const l=e.get(a).texture;return n(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new d_(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",r),n(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const xr=4,bh=[.125,.215,.35,.446,.526,.582],Fi=20,Po=new w_,Sh=new gt;let Lo=null,Io=0,No=0,Do=!1;const Ui=(1+Math.sqrt(5))/2,ur=1/Ui,Th=[new j(-Ui,ur,0),new j(Ui,ur,0),new j(-ur,0,Ui),new j(ur,0,Ui),new j(0,Ui,-ur),new j(0,Ui,ur),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],pE=new j;class Ah{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=pE}=s;Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lo,Io,No),this._renderer.xr.enabled=Do,e.scissorTest=!1,ea(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Lr||e.mapping===Ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Ss,format:An,colorSpace:Wi,depthBuffer:!1},r=Ch(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mE(s)),this._blurMaterial=gE(s,e,n)}return r}_compileMaterial(e){const n=new vn(this._lodPlanes[0],e);this._renderer.compile(n,Po)}_sceneToCubeUV(e,n,i,r,s){const l=new mn(90,1,n,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],p=this._renderer,m=p.autoClear,v=p.toneMapping;p.getClearColor(Sh),p.toneMapping=mi,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(r),p.clearDepth(),p.setRenderTarget(null));const M=new Ts({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new vn(new As,M);let f=!1;const P=e.background;P?P.isColor&&(M.color.copy(P),e.background=null,f=!0):(M.color.copy(Sh),f=!0);for(let b=0;b<6;b++){const T=b%3;T===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[b],s.y,s.z)):T===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[b]));const N=this._cubeSize;ea(r,T*N,b>2?N:0,N,N),p.setRenderTarget(r),f&&p.render(g,l),p.render(e,l)}g.geometry.dispose(),g.material.dispose(),p.toneMapping=v,p.autoClear=m,e.background=P}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===Lr||e.mapping===Ir;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new vn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;ea(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Po)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Th[(r-s-1)%Th.length];this._blur(e,s-1,s,a,o)}n.autoClear=i}_blur(e,n,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,p=new vn(this._lodPlanes[r],c),m=c.uniforms,v=this._sizeLods[i]-1,w=isFinite(s)?Math.PI/(2*v):2*Math.PI/(2*Fi-1),M=s/w,g=isFinite(s)?1+Math.floor(d*M):Fi;g>Fi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fi}`);const f=[];let P=0;for(let _=0;_<Fi;++_){const G=_/M,R=Math.exp(-G*G/2);f.push(R),_===0?P+=R:_<g&&(P+=2*R)}for(let _=0;_<f.length;_++)f[_]=f[_]/P;m.envMap.value=e.texture,m.samples.value=g,m.weights.value=f,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);const{_lodMax:b}=this;m.dTheta.value=w,m.mipInt.value=b-i;const T=this._sizeLods[r],N=3*T*(r>b-xr?r-b+xr:0),S=4*(this._cubeSize-T);ea(n,N,S,3*T,2*T),l.setRenderTarget(n),l.render(p,Po)}}function mE(t){const e=[],n=[],i=[];let r=t;const s=t-xr+1+bh.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);n.push(o);let l=1/o;a>t-xr?l=bh[a-t+xr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),d=-c,p=1+c,m=[d,d,p,d,p,p,d,d,p,p,d,p],v=6,w=6,M=3,g=2,f=1,P=new Float32Array(M*w*v),b=new Float32Array(g*w*v),T=new Float32Array(f*w*v);for(let S=0;S<v;S++){const _=S%3*2/3-1,G=S>2?0:-1,R=[_,G,0,_+2/3,G,0,_+2/3,G+1,0,_,G,0,_+2/3,G+1,0,_,G+1,0];P.set(R,M*w*S),b.set(m,g*w*S);const C=[S,S,S,S,S,S];T.set(C,f*w*S)}const N=new bi;N.setAttribute("position",new zn(P,M)),N.setAttribute("uv",new zn(b,g)),N.setAttribute("faceIndex",new zn(T,f)),e.push(N),r>xr&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Ch(t,e,n){const i=new Ei(t,e,n);return i.texture.mapping=Va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ea(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function gE(t,e,n){const i=new Float32Array(Fi),r=new j(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Rh(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Ph(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function gc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function vE(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===il||l===rl,d=l===Lr||l===Ir;if(c||d){let p=e.get(o);const m=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return n===null&&(n=new Ah(t)),p=c?n.fromEquirectangular(o,p):n.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{const v=o.image;return c&&v&&v.height>0||d&&v&&r(v)?(n===null&&(n=new Ah(t)),p=c?n.fromEquirectangular(o):n.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",s),p.texture):null}}}return o}function r(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function _E(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Mr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function xE(t,e,n,i){const r={},s=new WeakMap;function a(p){const m=p.target;m.index!==null&&e.remove(m.index);for(const w in m.attributes)e.remove(m.attributes[w]);m.removeEventListener("dispose",a),delete r[m.id];const v=s.get(m);v&&(e.remove(v),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function o(p,m){return r[m.id]===!0||(m.addEventListener("dispose",a),r[m.id]=!0,n.memory.geometries++),m}function l(p){const m=p.attributes;for(const v in m)e.update(m[v],t.ARRAY_BUFFER)}function c(p){const m=[],v=p.index,w=p.attributes.position;let M=0;if(v!==null){const P=v.array;M=v.version;for(let b=0,T=P.length;b<T;b+=3){const N=P[b+0],S=P[b+1],_=P[b+2];m.push(N,S,S,_,_,N)}}else if(w!==void 0){const P=w.array;M=w.version;for(let b=0,T=P.length/3-1;b<T;b+=3){const N=b+0,S=b+1,_=b+2;m.push(N,S,S,_,_,N)}}else return;const g=new(eu(m)?su:ru)(m,1);g.version=M;const f=s.get(p);f&&e.remove(f),s.set(p,g)}function d(p){const m=s.get(p);if(m){const v=p.index;v!==null&&m.version<v.version&&c(p)}else c(p);return s.get(p)}return{get:o,update:l,getWireframeAttribute:d}}function yE(t,e,n){let i;function r(m){i=m}let s,a;function o(m){s=m.type,a=m.bytesPerElement}function l(m,v){t.drawElements(i,v,s,m*a),n.update(v,i,1)}function c(m,v,w){w!==0&&(t.drawElementsInstanced(i,v,s,m*a,w),n.update(v,i,w))}function d(m,v,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,s,m,0,w);let g=0;for(let f=0;f<w;f++)g+=v[f];n.update(g,i,1)}function p(m,v,w,M){if(w===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<m.length;f++)c(m[f]/a,v[f],M[f]);else{g.multiDrawElementsInstancedWEBGL(i,v,0,s,m,0,M,0,w);let f=0;for(let P=0;P<w;P++)f+=v[P]*M[P];n.update(f,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function EE(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function ME(t,e,n){const i=new WeakMap,r=new Rt;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0;let m=i.get(o);if(m===void 0||m.count!==p){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};m!==void 0&&m.texture.dispose();const v=o.morphAttributes.position!==void 0,w=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],P=o.morphAttributes.color||[];let b=0;v===!0&&(b=1),w===!0&&(b=2),M===!0&&(b=3);let T=o.attributes.position.count*b,N=1;T>e.maxTextureSize&&(N=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const S=new Float32Array(T*N*4*p),_=new tu(S,T,N,p);_.type=Kn,_.needsUpdate=!0;const G=b*4;for(let C=0;C<p;C++){const F=g[C],se=f[C],ee=P[C],V=T*N*4*C;for(let ie=0;ie<F.count;ie++){const K=ie*G;v===!0&&(r.fromBufferAttribute(F,ie),S[V+K+0]=r.x,S[V+K+1]=r.y,S[V+K+2]=r.z,S[V+K+3]=0),w===!0&&(r.fromBufferAttribute(se,ie),S[V+K+4]=r.x,S[V+K+5]=r.y,S[V+K+6]=r.z,S[V+K+7]=0),M===!0&&(r.fromBufferAttribute(ee,ie),S[V+K+8]=r.x,S[V+K+9]=r.y,S[V+K+10]=r.z,S[V+K+11]=ee.itemSize===4?r.w:1)}}m={count:p,texture:_,size:new pt(T,N)},i.set(o,m),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let v=0;for(let M=0;M<c.length;M++)v+=c[M];const w=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",w),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",m.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}return{update:s}}function wE(t,e,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,d=l.geometry,p=e.get(l,d);if(r.get(p)!==c&&(e.update(p),r.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const m=l.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return p}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:a}}const du=new Jt,Lh=new cu(1,1),uu=new tu,fu=new q0,pu=new lu,Ih=[],Nh=[],Dh=new Float32Array(16),Uh=new Float32Array(9),Oh=new Float32Array(4);function zr(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Ih[r];if(s===void 0&&(s=new Float32Array(r),Ih[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Ut(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ot(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Xa(t,e){let n=Nh[e];n===void 0&&(n=new Int32Array(e),Nh[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function bE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function SE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ut(n,e))return;t.uniform2fv(this.addr,e),Ot(n,e)}}function TE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ut(n,e))return;t.uniform3fv(this.addr,e),Ot(n,e)}}function AE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ut(n,e))return;t.uniform4fv(this.addr,e),Ot(n,e)}}function CE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ut(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ot(n,e)}else{if(Ut(n,i))return;Oh.set(i),t.uniformMatrix2fv(this.addr,!1,Oh),Ot(n,i)}}function RE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ut(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ot(n,e)}else{if(Ut(n,i))return;Uh.set(i),t.uniformMatrix3fv(this.addr,!1,Uh),Ot(n,i)}}function PE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ut(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ot(n,e)}else{if(Ut(n,i))return;Dh.set(i),t.uniformMatrix4fv(this.addr,!1,Dh),Ot(n,i)}}function LE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function IE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ut(n,e))return;t.uniform2iv(this.addr,e),Ot(n,e)}}function NE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ut(n,e))return;t.uniform3iv(this.addr,e),Ot(n,e)}}function DE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ut(n,e))return;t.uniform4iv(this.addr,e),Ot(n,e)}}function UE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function OE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ut(n,e))return;t.uniform2uiv(this.addr,e),Ot(n,e)}}function FE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ut(n,e))return;t.uniform3uiv(this.addr,e),Ot(n,e)}}function kE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ut(n,e))return;t.uniform4uiv(this.addr,e),Ot(n,e)}}function zE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(Lh.compareFunction=Qd,s=Lh):s=du,n.setTexture2D(e||s,r)}function BE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||fu,r)}function HE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||pu,r)}function VE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||uu,r)}function GE(t){switch(t){case 5126:return bE;case 35664:return SE;case 35665:return TE;case 35666:return AE;case 35674:return CE;case 35675:return RE;case 35676:return PE;case 5124:case 35670:return LE;case 35667:case 35671:return IE;case 35668:case 35672:return NE;case 35669:case 35673:return DE;case 5125:return UE;case 36294:return OE;case 36295:return FE;case 36296:return kE;case 35678:case 36198:case 36298:case 36306:case 35682:return zE;case 35679:case 36299:case 36307:return BE;case 35680:case 36300:case 36308:case 36293:return HE;case 36289:case 36303:case 36311:case 36292:return VE}}function WE(t,e){t.uniform1fv(this.addr,e)}function XE(t,e){const n=zr(e,this.size,2);t.uniform2fv(this.addr,n)}function $E(t,e){const n=zr(e,this.size,3);t.uniform3fv(this.addr,n)}function YE(t,e){const n=zr(e,this.size,4);t.uniform4fv(this.addr,n)}function qE(t,e){const n=zr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function jE(t,e){const n=zr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function ZE(t,e){const n=zr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function KE(t,e){t.uniform1iv(this.addr,e)}function JE(t,e){t.uniform2iv(this.addr,e)}function QE(t,e){t.uniform3iv(this.addr,e)}function eM(t,e){t.uniform4iv(this.addr,e)}function tM(t,e){t.uniform1uiv(this.addr,e)}function nM(t,e){t.uniform2uiv(this.addr,e)}function iM(t,e){t.uniform3uiv(this.addr,e)}function rM(t,e){t.uniform4uiv(this.addr,e)}function sM(t,e,n){const i=this.cache,r=e.length,s=Xa(n,r);Ut(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||du,s[a])}function aM(t,e,n){const i=this.cache,r=e.length,s=Xa(n,r);Ut(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||fu,s[a])}function oM(t,e,n){const i=this.cache,r=e.length,s=Xa(n,r);Ut(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||pu,s[a])}function lM(t,e,n){const i=this.cache,r=e.length,s=Xa(n,r);Ut(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||uu,s[a])}function cM(t){switch(t){case 5126:return WE;case 35664:return XE;case 35665:return $E;case 35666:return YE;case 35674:return qE;case 35675:return jE;case 35676:return ZE;case 5124:case 35670:return KE;case 35667:case 35671:return JE;case 35668:case 35672:return QE;case 35669:case 35673:return eM;case 5125:return tM;case 36294:return nM;case 36295:return iM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return aM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return lM}}class hM{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=GE(n.type)}}class dM{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=cM(n.type)}}class uM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Uo=/(\w+)(\])?(\[|\.)?/g;function Fh(t,e){t.seq.push(e),t.map[e.id]=e}function fM(t,e,n){const i=t.name,r=i.length;for(Uo.lastIndex=0;;){const s=Uo.exec(i),a=Uo.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Fh(n,c===void 0?new hM(o,t,e):new dM(o,t,e));break}else{let p=n.map[o];p===void 0&&(p=new uM(o),Fh(n,p)),n=p}}}class ma{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),a=e.getUniformLocation(n,s.name);fM(s,a,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function kh(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const pM=37297;let mM=0;function gM(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const zh=new et;function vM(t){ot._getMatrix(zh,ot.workingColorSpace,t);const e=`mat3( ${zh.elements.map(n=>n.toFixed(4))} )`;switch(ot.getTransfer(t)){case ba:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Bh(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+gM(t.getShaderSource(e),o)}else return s}function _M(t,e){const n=vM(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function xM(t,e){let n;switch(e){case Gd:n="Linear";break;case o0:n="Reinhard";break;case l0:n="Cineon";break;case c0:n="ACESFilmic";break;case d0:n="AgX";break;case u0:n="Neutral";break;case h0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ta=new j;function yM(){ot.getLuminanceCoefficients(ta);const t=ta.x.toFixed(4),e=ta.y.toFixed(4),n=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function MM(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function wM(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Kr(t){return t!==""}function Hh(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vh(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const bM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(t){return t.replace(bM,TM)}const SM=new Map;function TM(t,e){let n=tt[e];if(n===void 0){const i=SM.get(e);if(i!==void 0)n=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Dl(n)}const AM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(t){return t.replace(AM,CM)}function CM(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wh(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function RM(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Hd?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Bv?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function PM(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Lr:case Ir:e="ENVMAP_TYPE_CUBE";break;case Va:e="ENVMAP_TYPE_CUBE_UV";break}return e}function LM(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Ir:e="ENVMAP_MODE_REFRACTION";break}return e}function IM(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Vd:e="ENVMAP_BLENDING_MULTIPLY";break;case s0:e="ENVMAP_BLENDING_MIX";break;case a0:e="ENVMAP_BLENDING_ADD";break}return e}function NM(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function DM(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=RM(n),c=PM(n),d=LM(n),p=IM(n),m=NM(n),v=EM(n),w=MM(s),M=r.createProgram();let g,f,P=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w].filter(Kr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w].filter(Kr).join(`
`),f.length>0&&(f+=`
`)):(g=[Wh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),f=[Wh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+p:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==mi?"#define TONE_MAPPING":"",n.toneMapping!==mi?tt.tonemapping_pars_fragment:"",n.toneMapping!==mi?xM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,_M("linearToOutputTexel",n.outputColorSpace),yM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Kr).join(`
`)),a=Dl(a),a=Hh(a,n),a=Vh(a,n),o=Dl(o),o=Hh(o,n),o=Vh(o,n),a=Gh(a),o=Gh(o),n.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,g=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",n.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=P+g+a,T=P+f+o,N=kh(r,r.VERTEX_SHADER,b),S=kh(r,r.FRAGMENT_SHADER,T);r.attachShader(M,N),r.attachShader(M,S),n.index0AttributeName!==void 0?r.bindAttribLocation(M,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function _(F){if(t.debug.checkShaderErrors){const se=r.getProgramInfoLog(M)||"",ee=r.getShaderInfoLog(N)||"",V=r.getShaderInfoLog(S)||"",ie=se.trim(),K=ee.trim(),he=V.trim();let J=!0,de=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(J=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,M,N,S);else{const xe=Bh(r,N,"vertex"),Re=Bh(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ie+`
`+xe+`
`+Re)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(K===""||he==="")&&(de=!1);de&&(F.diagnostics={runnable:J,programLog:ie,vertexShader:{log:K,prefix:g},fragmentShader:{log:he,prefix:f}})}r.deleteShader(N),r.deleteShader(S),G=new ma(r,M),R=wM(r,M)}let G;this.getUniforms=function(){return G===void 0&&_(this),G};let R;this.getAttributes=function(){return R===void 0&&_(this),R};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(M,pM)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mM++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=N,this.fragmentShader=S,this}let UM=0;class OM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new FM(e),n.set(e,i)),i}}class FM{constructor(e){this.id=UM++,this.code=e,this.usedTimes=0}}function kM(t,e,n,i,r,s,a){const o=new fc,l=new OM,c=new Set,d=[],p=r.logarithmicDepthBuffer,m=r.vertexTextures;let v=r.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(R){return c.add(R),R===0?"uv":`uv${R}`}function g(R,C,F,se,ee){const V=se.fog,ie=ee.geometry,K=R.isMeshStandardMaterial?se.environment:null,he=(R.isMeshStandardMaterial?n:e).get(R.envMap||K),J=he&&he.mapping===Va?he.image.height:null,de=w[R.type];R.precision!==null&&(v=r.getMaxPrecision(R.precision),v!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",v,"instead."));const xe=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Re=xe!==void 0?xe.length:0;let Oe=0;ie.morphAttributes.position!==void 0&&(Oe=1),ie.morphAttributes.normal!==void 0&&(Oe=2),ie.morphAttributes.color!==void 0&&(Oe=3);let lt,z,I,re;if(de){const qe=On[de];lt=qe.vertexShader,z=qe.fragmentShader}else lt=R.vertexShader,z=R.fragmentShader,l.update(R),I=l.getVertexShaderID(R),re=l.getFragmentShaderID(R);const Y=t.getRenderTarget(),q=t.state.buffers.depth.getReversed(),H=ee.isInstancedMesh===!0,W=ee.isBatchedMesh===!0,_e=!!R.map,ce=!!R.matcap,L=!!he,Fe=!!R.aoMap,fe=!!R.lightMap,Ge=!!R.bumpMap,Te=!!R.normalMap,He=!!R.displacementMap,pe=!!R.emissiveMap,le=!!R.metalnessMap,ke=!!R.roughnessMap,Je=R.anisotropy>0,h=R.clearcoat>0,x=R.dispersion>0,k=R.iridescence>0,ne=R.sheen>0,ae=R.transmission>0,te=Je&&!!R.anisotropyMap,Ne=h&&!!R.clearcoatMap,me=h&&!!R.clearcoatNormalMap,Ie=h&&!!R.clearcoatRoughnessMap,De=k&&!!R.iridescenceMap,$=k&&!!R.iridescenceThicknessMap,ye=ne&&!!R.sheenColorMap,Ce=ne&&!!R.sheenRoughnessMap,Ue=!!R.specularMap,Ee=!!R.specularColorMap,ze=!!R.specularIntensityMap,B=ae&&!!R.transmissionMap,Q=ae&&!!R.thicknessMap,ve=!!R.gradientMap,be=!!R.alphaMap,ue=R.alphaTest>0,oe=!!R.alphaHash,Ae=!!R.extensions;let We=mi;R.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(We=t.toneMapping);const ct={shaderID:de,shaderType:R.type,shaderName:R.name,vertexShader:lt,fragmentShader:z,defines:R.defines,customVertexShaderID:I,customFragmentShaderID:re,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:v,batching:W,batchingColor:W&&ee._colorsTexture!==null,instancing:H,instancingColor:H&&ee.instanceColor!==null,instancingMorph:H&&ee.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Y===null?t.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Wi,alphaToCoverage:!!R.alphaToCoverage,map:_e,matcap:ce,envMap:L,envMapMode:L&&he.mapping,envMapCubeUVHeight:J,aoMap:Fe,lightMap:fe,bumpMap:Ge,normalMap:Te,displacementMap:m&&He,emissiveMap:pe,normalMapObjectSpace:Te&&R.normalMapType===v0,normalMapTangentSpace:Te&&R.normalMapType===g0,metalnessMap:le,roughnessMap:ke,anisotropy:Je,anisotropyMap:te,clearcoat:h,clearcoatMap:Ne,clearcoatNormalMap:me,clearcoatRoughnessMap:Ie,dispersion:x,iridescence:k,iridescenceMap:De,iridescenceThicknessMap:$,sheen:ne,sheenColorMap:ye,sheenRoughnessMap:Ce,specularMap:Ue,specularColorMap:Ee,specularIntensityMap:ze,transmission:ae,transmissionMap:B,thicknessMap:Q,gradientMap:ve,opaque:R.transparent===!1&&R.blending===Er&&R.alphaToCoverage===!1,alphaMap:be,alphaTest:ue,alphaHash:oe,combine:R.combine,mapUv:_e&&M(R.map.channel),aoMapUv:Fe&&M(R.aoMap.channel),lightMapUv:fe&&M(R.lightMap.channel),bumpMapUv:Ge&&M(R.bumpMap.channel),normalMapUv:Te&&M(R.normalMap.channel),displacementMapUv:He&&M(R.displacementMap.channel),emissiveMapUv:pe&&M(R.emissiveMap.channel),metalnessMapUv:le&&M(R.metalnessMap.channel),roughnessMapUv:ke&&M(R.roughnessMap.channel),anisotropyMapUv:te&&M(R.anisotropyMap.channel),clearcoatMapUv:Ne&&M(R.clearcoatMap.channel),clearcoatNormalMapUv:me&&M(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&M(R.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&M(R.iridescenceMap.channel),iridescenceThicknessMapUv:$&&M(R.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&M(R.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&M(R.sheenRoughnessMap.channel),specularMapUv:Ue&&M(R.specularMap.channel),specularColorMapUv:Ee&&M(R.specularColorMap.channel),specularIntensityMapUv:ze&&M(R.specularIntensityMap.channel),transmissionMapUv:B&&M(R.transmissionMap.channel),thicknessMapUv:Q&&M(R.thicknessMap.channel),alphaMapUv:be&&M(R.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(Te||Je),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!ie.attributes.uv&&(_e||be),fog:!!V,useFog:R.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:q,skinning:ee.isSkinnedMesh===!0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:Oe,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:t.shadowMap.enabled&&F.length>0,shadowMapType:t.shadowMap.type,toneMapping:We,decodeVideoTexture:_e&&R.map.isVideoTexture===!0&&ot.getTransfer(R.map.colorSpace)===mt,decodeVideoTextureEmissive:pe&&R.emissiveMap.isVideoTexture===!0&&ot.getTransfer(R.emissiveMap.colorSpace)===mt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Zn,flipSided:R.side===tn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Ae&&R.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&R.extensions.multiDraw===!0||W)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct}function f(R){const C=[];if(R.shaderID?C.push(R.shaderID):(C.push(R.customVertexShaderID),C.push(R.customFragmentShaderID)),R.defines!==void 0)for(const F in R.defines)C.push(F),C.push(R.defines[F]);return R.isRawShaderMaterial===!1&&(P(C,R),b(C,R),C.push(t.outputColorSpace)),C.push(R.customProgramCacheKey),C.join()}function P(R,C){R.push(C.precision),R.push(C.outputColorSpace),R.push(C.envMapMode),R.push(C.envMapCubeUVHeight),R.push(C.mapUv),R.push(C.alphaMapUv),R.push(C.lightMapUv),R.push(C.aoMapUv),R.push(C.bumpMapUv),R.push(C.normalMapUv),R.push(C.displacementMapUv),R.push(C.emissiveMapUv),R.push(C.metalnessMapUv),R.push(C.roughnessMapUv),R.push(C.anisotropyMapUv),R.push(C.clearcoatMapUv),R.push(C.clearcoatNormalMapUv),R.push(C.clearcoatRoughnessMapUv),R.push(C.iridescenceMapUv),R.push(C.iridescenceThicknessMapUv),R.push(C.sheenColorMapUv),R.push(C.sheenRoughnessMapUv),R.push(C.specularMapUv),R.push(C.specularColorMapUv),R.push(C.specularIntensityMapUv),R.push(C.transmissionMapUv),R.push(C.thicknessMapUv),R.push(C.combine),R.push(C.fogExp2),R.push(C.sizeAttenuation),R.push(C.morphTargetsCount),R.push(C.morphAttributeCount),R.push(C.numDirLights),R.push(C.numPointLights),R.push(C.numSpotLights),R.push(C.numSpotLightMaps),R.push(C.numHemiLights),R.push(C.numRectAreaLights),R.push(C.numDirLightShadows),R.push(C.numPointLightShadows),R.push(C.numSpotLightShadows),R.push(C.numSpotLightShadowsWithMaps),R.push(C.numLightProbes),R.push(C.shadowMapType),R.push(C.toneMapping),R.push(C.numClippingPlanes),R.push(C.numClipIntersection),R.push(C.depthPacking)}function b(R,C){o.disableAll(),C.supportsVertexTextures&&o.enable(0),C.instancing&&o.enable(1),C.instancingColor&&o.enable(2),C.instancingMorph&&o.enable(3),C.matcap&&o.enable(4),C.envMap&&o.enable(5),C.normalMapObjectSpace&&o.enable(6),C.normalMapTangentSpace&&o.enable(7),C.clearcoat&&o.enable(8),C.iridescence&&o.enable(9),C.alphaTest&&o.enable(10),C.vertexColors&&o.enable(11),C.vertexAlphas&&o.enable(12),C.vertexUv1s&&o.enable(13),C.vertexUv2s&&o.enable(14),C.vertexUv3s&&o.enable(15),C.vertexTangents&&o.enable(16),C.anisotropy&&o.enable(17),C.alphaHash&&o.enable(18),C.batching&&o.enable(19),C.dispersion&&o.enable(20),C.batchingColor&&o.enable(21),C.gradientMap&&o.enable(22),R.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),R.push(o.mask)}function T(R){const C=w[R.type];let F;if(C){const se=On[C];F=o_.clone(se.uniforms)}else F=R.uniforms;return F}function N(R,C){let F;for(let se=0,ee=d.length;se<ee;se++){const V=d[se];if(V.cacheKey===C){F=V,++F.usedTimes;break}}return F===void 0&&(F=new DM(t,C,R,s),d.push(F)),F}function S(R){if(--R.usedTimes===0){const C=d.indexOf(R);d[C]=d[d.length-1],d.pop(),R.destroy()}}function _(R){l.remove(R)}function G(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:T,acquireProgram:N,releaseProgram:S,releaseShaderCache:_,programs:d,dispose:G}}function zM(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function BM(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Xh(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function $h(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(p,m,v,w,M,g){let f=t[e];return f===void 0?(f={id:p.id,object:p,geometry:m,material:v,groupOrder:w,renderOrder:p.renderOrder,z:M,group:g},t[e]=f):(f.id=p.id,f.object=p,f.geometry=m,f.material=v,f.groupOrder=w,f.renderOrder=p.renderOrder,f.z=M,f.group=g),e++,f}function o(p,m,v,w,M,g){const f=a(p,m,v,w,M,g);v.transmission>0?i.push(f):v.transparent===!0?r.push(f):n.push(f)}function l(p,m,v,w,M,g){const f=a(p,m,v,w,M,g);v.transmission>0?i.unshift(f):v.transparent===!0?r.unshift(f):n.unshift(f)}function c(p,m){n.length>1&&n.sort(p||BM),i.length>1&&i.sort(m||Xh),r.length>1&&r.sort(m||Xh)}function d(){for(let p=e,m=t.length;p<m;p++){const v=t[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:d,sort:c}}function HM(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new $h,t.set(i,[a])):r>=s.length?(a=new $h,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function VM(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new j,color:new gt};break;case"SpotLight":n={position:new j,direction:new j,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new j,color:new gt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new j,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":n={color:new gt,position:new j,halfWidth:new j,halfHeight:new j};break}return t[e.id]=n,n}}}function GM(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let WM=0;function XM(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function $M(t){const e=new VM,n=GM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new j);const r=new j,s=new Pt,a=new Pt;function o(c){let d=0,p=0,m=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let v=0,w=0,M=0,g=0,f=0,P=0,b=0,T=0,N=0,S=0,_=0;c.sort(XM);for(let R=0,C=c.length;R<C;R++){const F=c[R],se=F.color,ee=F.intensity,V=F.distance,ie=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)d+=se.r*ee,p+=se.g*ee,m+=se.b*ee;else if(F.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(F.sh.coefficients[K],ee);_++}else if(F.isDirectionalLight){const K=e.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const he=F.shadow,J=n.get(F);J.shadowIntensity=he.intensity,J.shadowBias=he.bias,J.shadowNormalBias=he.normalBias,J.shadowRadius=he.radius,J.shadowMapSize=he.mapSize,i.directionalShadow[v]=J,i.directionalShadowMap[v]=ie,i.directionalShadowMatrix[v]=F.shadow.matrix,P++}i.directional[v]=K,v++}else if(F.isSpotLight){const K=e.get(F);K.position.setFromMatrixPosition(F.matrixWorld),K.color.copy(se).multiplyScalar(ee),K.distance=V,K.coneCos=Math.cos(F.angle),K.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),K.decay=F.decay,i.spot[M]=K;const he=F.shadow;if(F.map&&(i.spotLightMap[N]=F.map,N++,he.updateMatrices(F),F.castShadow&&S++),i.spotLightMatrix[M]=he.matrix,F.castShadow){const J=n.get(F);J.shadowIntensity=he.intensity,J.shadowBias=he.bias,J.shadowNormalBias=he.normalBias,J.shadowRadius=he.radius,J.shadowMapSize=he.mapSize,i.spotShadow[M]=J,i.spotShadowMap[M]=ie,T++}M++}else if(F.isRectAreaLight){const K=e.get(F);K.color.copy(se).multiplyScalar(ee),K.halfWidth.set(F.width*.5,0,0),K.halfHeight.set(0,F.height*.5,0),i.rectArea[g]=K,g++}else if(F.isPointLight){const K=e.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),K.distance=F.distance,K.decay=F.decay,F.castShadow){const he=F.shadow,J=n.get(F);J.shadowIntensity=he.intensity,J.shadowBias=he.bias,J.shadowNormalBias=he.normalBias,J.shadowRadius=he.radius,J.shadowMapSize=he.mapSize,J.shadowCameraNear=he.camera.near,J.shadowCameraFar=he.camera.far,i.pointShadow[w]=J,i.pointShadowMap[w]=ie,i.pointShadowMatrix[w]=F.shadow.matrix,b++}i.point[w]=K,w++}else if(F.isHemisphereLight){const K=e.get(F);K.skyColor.copy(F.color).multiplyScalar(ee),K.groundColor.copy(F.groundColor).multiplyScalar(ee),i.hemi[f]=K,f++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=m;const G=i.hash;(G.directionalLength!==v||G.pointLength!==w||G.spotLength!==M||G.rectAreaLength!==g||G.hemiLength!==f||G.numDirectionalShadows!==P||G.numPointShadows!==b||G.numSpotShadows!==T||G.numSpotMaps!==N||G.numLightProbes!==_)&&(i.directional.length=v,i.spot.length=M,i.rectArea.length=g,i.point.length=w,i.hemi.length=f,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=P,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=T+N-S,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=_,G.directionalLength=v,G.pointLength=w,G.spotLength=M,G.rectAreaLength=g,G.hemiLength=f,G.numDirectionalShadows=P,G.numPointShadows=b,G.numSpotShadows=T,G.numSpotMaps=N,G.numLightProbes=_,i.version=WM++)}function l(c,d){let p=0,m=0,v=0,w=0,M=0;const g=d.matrixWorldInverse;for(let f=0,P=c.length;f<P;f++){const b=c[f];if(b.isDirectionalLight){const T=i.directional[p];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),p++}else if(b.isSpotLight){const T=i.spot[v];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),v++}else if(b.isRectAreaLight){const T=i.rectArea[w];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),a.identity(),s.copy(b.matrixWorld),s.premultiply(g),a.extractRotation(s),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),w++}else if(b.isPointLight){const T=i.point[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),m++}else if(b.isHemisphereLight){const T=i.hemi[M];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),M++}}}return{setup:o,setupView:l,state:i}}function Yh(t){const e=new $M(t),n=[],i=[];function r(d){c.camera=d,n.length=0,i.length=0}function s(d){n.push(d)}function a(d){i.push(d)}function o(){e.setup(n)}function l(d){e.setupView(n,d)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function YM(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Yh(t),e.set(r,[o])):s>=a.length?(o=new Yh(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const qM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ZM(t,e,n){let i=new pc;const r=new pt,s=new pt,a=new Rt,o=new g_({depthPacking:m0}),l=new v_,c={},d=n.maxTextureSize,p={[yi]:tn,[tn]:yi,[Zn]:Zn},m=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:qM,fragmentShader:jM}),v=m.clone();v.defines.HORIZONTAL_PASS=1;const w=new bi;w.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new vn(w,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hd;let f=this.type;this.render=function(S,_,G){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const R=t.getRenderTarget(),C=t.getActiveCubeFace(),F=t.getActiveMipmapLevel(),se=t.state;se.setBlending(pi),se.buffers.depth.getReversed()?se.buffers.color.setClear(0,0,0,0):se.buffers.color.setClear(1,1,1,1),se.buffers.depth.setTest(!0),se.setScissorTest(!1);const ee=f!==qn&&this.type===qn,V=f===qn&&this.type!==qn;for(let ie=0,K=S.length;ie<K;ie++){const he=S[ie],J=he.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);const de=J.getFrameExtents();if(r.multiply(de),s.copy(J.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/de.x),r.x=s.x*de.x,J.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/de.y),r.y=s.y*de.y,J.mapSize.y=s.y)),J.map===null||ee===!0||V===!0){const Re=this.type!==qn?{minFilter:Rn,magFilter:Rn}:{};J.map!==null&&J.map.dispose(),J.map=new Ei(r.x,r.y,Re),J.map.texture.name=he.name+".shadowMap",J.camera.updateProjectionMatrix()}t.setRenderTarget(J.map),t.clear();const xe=J.getViewportCount();for(let Re=0;Re<xe;Re++){const Oe=J.getViewport(Re);a.set(s.x*Oe.x,s.y*Oe.y,s.x*Oe.z,s.y*Oe.w),se.viewport(a),J.updateMatrices(he,Re),i=J.getFrustum(),T(_,G,J.camera,he,this.type)}J.isPointLightShadow!==!0&&this.type===qn&&P(J,G),J.needsUpdate=!1}f=this.type,g.needsUpdate=!1,t.setRenderTarget(R,C,F)};function P(S,_){const G=e.update(M);m.defines.VSM_SAMPLES!==S.blurSamples&&(m.defines.VSM_SAMPLES=S.blurSamples,v.defines.VSM_SAMPLES=S.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ei(r.x,r.y)),m.uniforms.shadow_pass.value=S.map.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(_,null,G,m,M,null),v.uniforms.shadow_pass.value=S.mapPass.texture,v.uniforms.resolution.value=S.mapSize,v.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(_,null,G,v,M,null)}function b(S,_,G,R){let C=null;const F=G.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)C=F;else if(C=G.isPointLight===!0?l:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const se=C.uuid,ee=_.uuid;let V=c[se];V===void 0&&(V={},c[se]=V);let ie=V[ee];ie===void 0&&(ie=C.clone(),V[ee]=ie,_.addEventListener("dispose",N)),C=ie}if(C.visible=_.visible,C.wireframe=_.wireframe,R===qn?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:p[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,G.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const se=t.properties.get(C);se.light=G}return C}function T(S,_,G,R,C){if(S.visible===!1)return;if(S.layers.test(_.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===qn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld);const ee=e.update(S),V=S.material;if(Array.isArray(V)){const ie=ee.groups;for(let K=0,he=ie.length;K<he;K++){const J=ie[K],de=V[J.materialIndex];if(de&&de.visible){const xe=b(S,de,R,C);S.onBeforeShadow(t,S,_,G,ee,xe,J),t.renderBufferDirect(G,null,ee,xe,S,J),S.onAfterShadow(t,S,_,G,ee,xe,J)}}}else if(V.visible){const ie=b(S,V,R,C);S.onBeforeShadow(t,S,_,G,ee,ie,null),t.renderBufferDirect(G,null,ee,ie,S,null),S.onAfterShadow(t,S,_,G,ee,ie,null)}}const se=S.children;for(let ee=0,V=se.length;ee<V;ee++)T(se[ee],_,G,R,C)}function N(S){S.target.removeEventListener("dispose",N);for(const G in c){const R=c[G],C=S.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}const KM={[Zo]:Ko,[Jo]:tl,[Qo]:nl,[Pr]:el,[Ko]:Zo,[tl]:Jo,[nl]:Qo,[el]:Pr};function JM(t,e){function n(){let B=!1;const Q=new Rt;let ve=null;const be=new Rt(0,0,0,0);return{setMask:function(ue){ve!==ue&&!B&&(t.colorMask(ue,ue,ue,ue),ve=ue)},setLocked:function(ue){B=ue},setClear:function(ue,oe,Ae,We,ct){ct===!0&&(ue*=We,oe*=We,Ae*=We),Q.set(ue,oe,Ae,We),be.equals(Q)===!1&&(t.clearColor(ue,oe,Ae,We),be.copy(Q))},reset:function(){B=!1,ve=null,be.set(-1,0,0,0)}}}function i(){let B=!1,Q=!1,ve=null,be=null,ue=null;return{setReversed:function(oe){if(Q!==oe){const Ae=e.get("EXT_clip_control");oe?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),Q=oe;const We=ue;ue=null,this.setClear(We)}},getReversed:function(){return Q},setTest:function(oe){oe?Y(t.DEPTH_TEST):q(t.DEPTH_TEST)},setMask:function(oe){ve!==oe&&!B&&(t.depthMask(oe),ve=oe)},setFunc:function(oe){if(Q&&(oe=KM[oe]),be!==oe){switch(oe){case Zo:t.depthFunc(t.NEVER);break;case Ko:t.depthFunc(t.ALWAYS);break;case Jo:t.depthFunc(t.LESS);break;case Pr:t.depthFunc(t.LEQUAL);break;case Qo:t.depthFunc(t.EQUAL);break;case el:t.depthFunc(t.GEQUAL);break;case tl:t.depthFunc(t.GREATER);break;case nl:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}be=oe}},setLocked:function(oe){B=oe},setClear:function(oe){ue!==oe&&(Q&&(oe=1-oe),t.clearDepth(oe),ue=oe)},reset:function(){B=!1,ve=null,be=null,ue=null,Q=!1}}}function r(){let B=!1,Q=null,ve=null,be=null,ue=null,oe=null,Ae=null,We=null,ct=null;return{setTest:function(qe){B||(qe?Y(t.STENCIL_TEST):q(t.STENCIL_TEST))},setMask:function(qe){Q!==qe&&!B&&(t.stencilMask(qe),Q=qe)},setFunc:function(qe,Et,Ct){(ve!==qe||be!==Et||ue!==Ct)&&(t.stencilFunc(qe,Et,Ct),ve=qe,be=Et,ue=Ct)},setOp:function(qe,Et,Ct){(oe!==qe||Ae!==Et||We!==Ct)&&(t.stencilOp(qe,Et,Ct),oe=qe,Ae=Et,We=Ct)},setLocked:function(qe){B=qe},setClear:function(qe){ct!==qe&&(t.clearStencil(qe),ct=qe)},reset:function(){B=!1,Q=null,ve=null,be=null,ue=null,oe=null,Ae=null,We=null,ct=null}}}const s=new n,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let d={},p={},m=new WeakMap,v=[],w=null,M=!1,g=null,f=null,P=null,b=null,T=null,N=null,S=null,_=new gt(0,0,0),G=0,R=!1,C=null,F=null,se=null,ee=null,V=null;const ie=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,he=0;const J=t.getParameter(t.VERSION);J.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(J)[1]),K=he>=1):J.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),K=he>=2);let de=null,xe={};const Re=t.getParameter(t.SCISSOR_BOX),Oe=t.getParameter(t.VIEWPORT),lt=new Rt().fromArray(Re),z=new Rt().fromArray(Oe);function I(B,Q,ve,be){const ue=new Uint8Array(4),oe=t.createTexture();t.bindTexture(B,oe),t.texParameteri(B,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(B,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ae=0;Ae<ve;Ae++)B===t.TEXTURE_3D||B===t.TEXTURE_2D_ARRAY?t.texImage3D(Q,0,t.RGBA,1,1,be,0,t.RGBA,t.UNSIGNED_BYTE,ue):t.texImage2D(Q+Ae,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ue);return oe}const re={};re[t.TEXTURE_2D]=I(t.TEXTURE_2D,t.TEXTURE_2D,1),re[t.TEXTURE_CUBE_MAP]=I(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[t.TEXTURE_2D_ARRAY]=I(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),re[t.TEXTURE_3D]=I(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(t.DEPTH_TEST),a.setFunc(Pr),Ge(!1),Te(jc),Y(t.CULL_FACE),Fe(pi);function Y(B){d[B]!==!0&&(t.enable(B),d[B]=!0)}function q(B){d[B]!==!1&&(t.disable(B),d[B]=!1)}function H(B,Q){return p[B]!==Q?(t.bindFramebuffer(B,Q),p[B]=Q,B===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=Q),B===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=Q),!0):!1}function W(B,Q){let ve=v,be=!1;if(B){ve=m.get(Q),ve===void 0&&(ve=[],m.set(Q,ve));const ue=B.textures;if(ve.length!==ue.length||ve[0]!==t.COLOR_ATTACHMENT0){for(let oe=0,Ae=ue.length;oe<Ae;oe++)ve[oe]=t.COLOR_ATTACHMENT0+oe;ve.length=ue.length,be=!0}}else ve[0]!==t.BACK&&(ve[0]=t.BACK,be=!0);be&&t.drawBuffers(ve)}function _e(B){return w!==B?(t.useProgram(B),w=B,!0):!1}const ce={[Oi]:t.FUNC_ADD,[Vv]:t.FUNC_SUBTRACT,[Gv]:t.FUNC_REVERSE_SUBTRACT};ce[Wv]=t.MIN,ce[Xv]=t.MAX;const L={[$v]:t.ZERO,[Yv]:t.ONE,[qv]:t.SRC_COLOR,[qo]:t.SRC_ALPHA,[e0]:t.SRC_ALPHA_SATURATE,[Jv]:t.DST_COLOR,[Zv]:t.DST_ALPHA,[jv]:t.ONE_MINUS_SRC_COLOR,[jo]:t.ONE_MINUS_SRC_ALPHA,[Qv]:t.ONE_MINUS_DST_COLOR,[Kv]:t.ONE_MINUS_DST_ALPHA,[t0]:t.CONSTANT_COLOR,[n0]:t.ONE_MINUS_CONSTANT_COLOR,[i0]:t.CONSTANT_ALPHA,[r0]:t.ONE_MINUS_CONSTANT_ALPHA};function Fe(B,Q,ve,be,ue,oe,Ae,We,ct,qe){if(B===pi){M===!0&&(q(t.BLEND),M=!1);return}if(M===!1&&(Y(t.BLEND),M=!0),B!==Hv){if(B!==g||qe!==R){if((f!==Oi||T!==Oi)&&(t.blendEquation(t.FUNC_ADD),f=Oi,T=Oi),qe)switch(B){case Er:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Zc:t.blendFunc(t.ONE,t.ONE);break;case Kc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Jc:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Er:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Zc:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Kc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}P=null,b=null,N=null,S=null,_.set(0,0,0),G=0,g=B,R=qe}return}ue=ue||Q,oe=oe||ve,Ae=Ae||be,(Q!==f||ue!==T)&&(t.blendEquationSeparate(ce[Q],ce[ue]),f=Q,T=ue),(ve!==P||be!==b||oe!==N||Ae!==S)&&(t.blendFuncSeparate(L[ve],L[be],L[oe],L[Ae]),P=ve,b=be,N=oe,S=Ae),(We.equals(_)===!1||ct!==G)&&(t.blendColor(We.r,We.g,We.b,ct),_.copy(We),G=ct),g=B,R=!1}function fe(B,Q){B.side===Zn?q(t.CULL_FACE):Y(t.CULL_FACE);let ve=B.side===tn;Q&&(ve=!ve),Ge(ve),B.blending===Er&&B.transparent===!1?Fe(pi):Fe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),s.setMask(B.colorWrite);const be=B.stencilWrite;o.setTest(be),be&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),pe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Y(t.SAMPLE_ALPHA_TO_COVERAGE):q(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(B){C!==B&&(B?t.frontFace(t.CW):t.frontFace(t.CCW),C=B)}function Te(B){B!==kv?(Y(t.CULL_FACE),B!==F&&(B===jc?t.cullFace(t.BACK):B===zv?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):q(t.CULL_FACE),F=B}function He(B){B!==se&&(K&&t.lineWidth(B),se=B)}function pe(B,Q,ve){B?(Y(t.POLYGON_OFFSET_FILL),(ee!==Q||V!==ve)&&(t.polygonOffset(Q,ve),ee=Q,V=ve)):q(t.POLYGON_OFFSET_FILL)}function le(B){B?Y(t.SCISSOR_TEST):q(t.SCISSOR_TEST)}function ke(B){B===void 0&&(B=t.TEXTURE0+ie-1),de!==B&&(t.activeTexture(B),de=B)}function Je(B,Q,ve){ve===void 0&&(de===null?ve=t.TEXTURE0+ie-1:ve=de);let be=xe[ve];be===void 0&&(be={type:void 0,texture:void 0},xe[ve]=be),(be.type!==B||be.texture!==Q)&&(de!==ve&&(t.activeTexture(ve),de=ve),t.bindTexture(B,Q||re[B]),be.type=B,be.texture=Q)}function h(){const B=xe[de];B!==void 0&&B.type!==void 0&&(t.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function x(){try{t.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function k(){try{t.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{t.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{t.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{t.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{t.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{t.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{t.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{t.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{t.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(B){lt.equals(B)===!1&&(t.scissor(B.x,B.y,B.z,B.w),lt.copy(B))}function Ce(B){z.equals(B)===!1&&(t.viewport(B.x,B.y,B.z,B.w),z.copy(B))}function Ue(B,Q){let ve=c.get(Q);ve===void 0&&(ve=new WeakMap,c.set(Q,ve));let be=ve.get(B);be===void 0&&(be=t.getUniformBlockIndex(Q,B.name),ve.set(B,be))}function Ee(B,Q){const be=c.get(Q).get(B);l.get(Q)!==be&&(t.uniformBlockBinding(Q,be,B.__bindingPointIndex),l.set(Q,be))}function ze(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},de=null,xe={},p={},m=new WeakMap,v=[],w=null,M=!1,g=null,f=null,P=null,b=null,T=null,N=null,S=null,_=new gt(0,0,0),G=0,R=!1,C=null,F=null,se=null,ee=null,V=null,lt.set(0,0,t.canvas.width,t.canvas.height),z.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Y,disable:q,bindFramebuffer:H,drawBuffers:W,useProgram:_e,setBlending:Fe,setMaterial:fe,setFlipSided:Ge,setCullFace:Te,setLineWidth:He,setPolygonOffset:pe,setScissorTest:le,activeTexture:ke,bindTexture:Je,unbindTexture:h,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:De,texImage3D:$,updateUBOMapping:Ue,uniformBlockBinding:Ee,texStorage2D:me,texStorage3D:Ie,texSubImage2D:ne,texSubImage3D:ae,compressedTexSubImage2D:te,compressedTexSubImage3D:Ne,scissor:ye,viewport:Ce,reset:ze}}function QM(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,d=new WeakMap;let p;const m=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(h,x){return v?new OffscreenCanvas(h,x):Es("canvas")}function M(h,x,k){let ne=1;const ae=Je(h);if((ae.width>k||ae.height>k)&&(ne=k/Math.max(ae.width,ae.height)),ne<1)if(typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap||typeof VideoFrame<"u"&&h instanceof VideoFrame){const te=Math.floor(ne*ae.width),Ne=Math.floor(ne*ae.height);p===void 0&&(p=w(te,Ne));const me=x?w(te,Ne):p;return me.width=te,me.height=Ne,me.getContext("2d").drawImage(h,0,0,te,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+te+"x"+Ne+")."),me}else return"data"in h&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),h;return h}function g(h){return h.generateMipmaps}function f(h){t.generateMipmap(h)}function P(h){return h.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:h.isWebGL3DRenderTarget?t.TEXTURE_3D:h.isWebGLArrayRenderTarget||h.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function b(h,x,k,ne,ae=!1){if(h!==null){if(t[h]!==void 0)return t[h];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+h+"'")}let te=x;if(x===t.RED&&(k===t.FLOAT&&(te=t.R32F),k===t.HALF_FLOAT&&(te=t.R16F),k===t.UNSIGNED_BYTE&&(te=t.R8)),x===t.RED_INTEGER&&(k===t.UNSIGNED_BYTE&&(te=t.R8UI),k===t.UNSIGNED_SHORT&&(te=t.R16UI),k===t.UNSIGNED_INT&&(te=t.R32UI),k===t.BYTE&&(te=t.R8I),k===t.SHORT&&(te=t.R16I),k===t.INT&&(te=t.R32I)),x===t.RG&&(k===t.FLOAT&&(te=t.RG32F),k===t.HALF_FLOAT&&(te=t.RG16F),k===t.UNSIGNED_BYTE&&(te=t.RG8)),x===t.RG_INTEGER&&(k===t.UNSIGNED_BYTE&&(te=t.RG8UI),k===t.UNSIGNED_SHORT&&(te=t.RG16UI),k===t.UNSIGNED_INT&&(te=t.RG32UI),k===t.BYTE&&(te=t.RG8I),k===t.SHORT&&(te=t.RG16I),k===t.INT&&(te=t.RG32I)),x===t.RGB_INTEGER&&(k===t.UNSIGNED_BYTE&&(te=t.RGB8UI),k===t.UNSIGNED_SHORT&&(te=t.RGB16UI),k===t.UNSIGNED_INT&&(te=t.RGB32UI),k===t.BYTE&&(te=t.RGB8I),k===t.SHORT&&(te=t.RGB16I),k===t.INT&&(te=t.RGB32I)),x===t.RGBA_INTEGER&&(k===t.UNSIGNED_BYTE&&(te=t.RGBA8UI),k===t.UNSIGNED_SHORT&&(te=t.RGBA16UI),k===t.UNSIGNED_INT&&(te=t.RGBA32UI),k===t.BYTE&&(te=t.RGBA8I),k===t.SHORT&&(te=t.RGBA16I),k===t.INT&&(te=t.RGBA32I)),x===t.RGB&&k===t.UNSIGNED_INT_5_9_9_9_REV&&(te=t.RGB9_E5),x===t.RGBA){const Ne=ae?ba:ot.getTransfer(ne);k===t.FLOAT&&(te=t.RGBA32F),k===t.HALF_FLOAT&&(te=t.RGBA16F),k===t.UNSIGNED_BYTE&&(te=Ne===mt?t.SRGB8_ALPHA8:t.RGBA8),k===t.UNSIGNED_SHORT_4_4_4_4&&(te=t.RGBA4),k===t.UNSIGNED_SHORT_5_5_5_1&&(te=t.RGB5_A1)}return(te===t.R16F||te===t.R32F||te===t.RG16F||te===t.RG32F||te===t.RGBA16F||te===t.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function T(h,x){let k;return h?x===null||x===Gi||x===vs?k=t.DEPTH24_STENCIL8:x===Kn?k=t.DEPTH32F_STENCIL8:x===gs&&(k=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Gi||x===vs?k=t.DEPTH_COMPONENT24:x===Kn?k=t.DEPTH_COMPONENT32F:x===gs&&(k=t.DEPTH_COMPONENT16),k}function N(h,x){return g(h)===!0||h.isFramebufferTexture&&h.minFilter!==Rn&&h.minFilter!==Tn?Math.log2(Math.max(x.width,x.height))+1:h.mipmaps!==void 0&&h.mipmaps.length>0?h.mipmaps.length:h.isCompressedTexture&&Array.isArray(h.image)?x.mipmaps.length:1}function S(h){const x=h.target;x.removeEventListener("dispose",S),G(x),x.isVideoTexture&&d.delete(x)}function _(h){const x=h.target;x.removeEventListener("dispose",_),C(x)}function G(h){const x=i.get(h);if(x.__webglInit===void 0)return;const k=h.source,ne=m.get(k);if(ne){const ae=ne[x.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&R(h),Object.keys(ne).length===0&&m.delete(k)}i.remove(h)}function R(h){const x=i.get(h);t.deleteTexture(x.__webglTexture);const k=h.source,ne=m.get(k);delete ne[x.__cacheKey],a.memory.textures--}function C(h){const x=i.get(h);if(h.depthTexture&&(h.depthTexture.dispose(),i.remove(h.depthTexture)),h.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(x.__webglFramebuffer[ne]))for(let ae=0;ae<x.__webglFramebuffer[ne].length;ae++)t.deleteFramebuffer(x.__webglFramebuffer[ne][ae]);else t.deleteFramebuffer(x.__webglFramebuffer[ne]);x.__webglDepthbuffer&&t.deleteRenderbuffer(x.__webglDepthbuffer[ne])}else{if(Array.isArray(x.__webglFramebuffer))for(let ne=0;ne<x.__webglFramebuffer.length;ne++)t.deleteFramebuffer(x.__webglFramebuffer[ne]);else t.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&t.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&t.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ne=0;ne<x.__webglColorRenderbuffer.length;ne++)x.__webglColorRenderbuffer[ne]&&t.deleteRenderbuffer(x.__webglColorRenderbuffer[ne]);x.__webglDepthRenderbuffer&&t.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const k=h.textures;for(let ne=0,ae=k.length;ne<ae;ne++){const te=i.get(k[ne]);te.__webglTexture&&(t.deleteTexture(te.__webglTexture),a.memory.textures--),i.remove(k[ne])}i.remove(h)}let F=0;function se(){F=0}function ee(){const h=F;return h>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+h+" texture units while this GPU supports only "+r.maxTextures),F+=1,h}function V(h){const x=[];return x.push(h.wrapS),x.push(h.wrapT),x.push(h.wrapR||0),x.push(h.magFilter),x.push(h.minFilter),x.push(h.anisotropy),x.push(h.internalFormat),x.push(h.format),x.push(h.type),x.push(h.generateMipmaps),x.push(h.premultiplyAlpha),x.push(h.flipY),x.push(h.unpackAlignment),x.push(h.colorSpace),x.join()}function ie(h,x){const k=i.get(h);if(h.isVideoTexture&&le(h),h.isRenderTargetTexture===!1&&h.isExternalTexture!==!0&&h.version>0&&k.__version!==h.version){const ne=h.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(k,h,x);return}}else h.isExternalTexture&&(k.__webglTexture=h.sourceTexture?h.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+x)}function K(h,x){const k=i.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&k.__version!==h.version){re(k,h,x);return}n.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+x)}function he(h,x){const k=i.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&k.__version!==h.version){re(k,h,x);return}n.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+x)}function J(h,x){const k=i.get(h);if(h.version>0&&k.__version!==h.version){Y(k,h,x);return}n.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+x)}const de={[sl]:t.REPEAT,[zi]:t.CLAMP_TO_EDGE,[al]:t.MIRRORED_REPEAT},xe={[Rn]:t.NEAREST,[f0]:t.NEAREST_MIPMAP_NEAREST,[Us]:t.NEAREST_MIPMAP_LINEAR,[Tn]:t.LINEAR,[ao]:t.LINEAR_MIPMAP_NEAREST,[ui]:t.LINEAR_MIPMAP_LINEAR},Re={[_0]:t.NEVER,[b0]:t.ALWAYS,[x0]:t.LESS,[Qd]:t.LEQUAL,[y0]:t.EQUAL,[w0]:t.GEQUAL,[E0]:t.GREATER,[M0]:t.NOTEQUAL};function Oe(h,x){if(x.type===Kn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Tn||x.magFilter===ao||x.magFilter===Us||x.magFilter===ui||x.minFilter===Tn||x.minFilter===ao||x.minFilter===Us||x.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(h,t.TEXTURE_WRAP_S,de[x.wrapS]),t.texParameteri(h,t.TEXTURE_WRAP_T,de[x.wrapT]),(h===t.TEXTURE_3D||h===t.TEXTURE_2D_ARRAY)&&t.texParameteri(h,t.TEXTURE_WRAP_R,de[x.wrapR]),t.texParameteri(h,t.TEXTURE_MAG_FILTER,xe[x.magFilter]),t.texParameteri(h,t.TEXTURE_MIN_FILTER,xe[x.minFilter]),x.compareFunction&&(t.texParameteri(h,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(h,t.TEXTURE_COMPARE_FUNC,Re[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Rn||x.minFilter!==Us&&x.minFilter!==ui||x.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");t.texParameterf(h,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function lt(h,x){let k=!1;h.__webglInit===void 0&&(h.__webglInit=!0,x.addEventListener("dispose",S));const ne=x.source;let ae=m.get(ne);ae===void 0&&(ae={},m.set(ne,ae));const te=V(x);if(te!==h.__cacheKey){ae[te]===void 0&&(ae[te]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ae[te].usedTimes++;const Ne=ae[h.__cacheKey];Ne!==void 0&&(ae[h.__cacheKey].usedTimes--,Ne.usedTimes===0&&R(x)),h.__cacheKey=te,h.__webglTexture=ae[te].texture}return k}function z(h,x,k){return Math.floor(Math.floor(h/k)/x)}function I(h,x,k,ne){const te=h.updateRanges;if(te.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,x.width,x.height,k,ne,x.data);else{te.sort(($,ye)=>$.start-ye.start);let Ne=0;for(let $=1;$<te.length;$++){const ye=te[Ne],Ce=te[$],Ue=ye.start+ye.count,Ee=z(Ce.start,x.width,4),ze=z(ye.start,x.width,4);Ce.start<=Ue+1&&Ee===ze&&z(Ce.start+Ce.count-1,x.width,4)===Ee?ye.count=Math.max(ye.count,Ce.start+Ce.count-ye.start):(++Ne,te[Ne]=Ce)}te.length=Ne+1;const me=t.getParameter(t.UNPACK_ROW_LENGTH),Ie=t.getParameter(t.UNPACK_SKIP_PIXELS),De=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,x.width);for(let $=0,ye=te.length;$<ye;$++){const Ce=te[$],Ue=Math.floor(Ce.start/4),Ee=Math.ceil(Ce.count/4),ze=Ue%x.width,B=Math.floor(Ue/x.width),Q=Ee,ve=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,ze),t.pixelStorei(t.UNPACK_SKIP_ROWS,B),n.texSubImage2D(t.TEXTURE_2D,0,ze,B,Q,ve,k,ne,x.data)}h.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,me),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(t.UNPACK_SKIP_ROWS,De)}}function re(h,x,k){let ne=t.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ne=t.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ne=t.TEXTURE_3D);const ae=lt(h,x),te=x.source;n.bindTexture(ne,h.__webglTexture,t.TEXTURE0+k);const Ne=i.get(te);if(te.version!==Ne.__version||ae===!0){n.activeTexture(t.TEXTURE0+k);const me=ot.getPrimaries(ot.workingColorSpace),Ie=x.colorSpace===di?null:ot.getPrimaries(x.colorSpace),De=x.colorSpace===di||me===Ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let $=M(x.image,!1,r.maxTextureSize);$=ke(x,$);const ye=s.convert(x.format,x.colorSpace),Ce=s.convert(x.type);let Ue=b(x.internalFormat,ye,Ce,x.colorSpace,x.isVideoTexture);Oe(ne,x);let Ee;const ze=x.mipmaps,B=x.isVideoTexture!==!0,Q=Ne.__version===void 0||ae===!0,ve=te.dataReady,be=N(x,$);if(x.isDepthTexture)Ue=T(x.format===xs,x.type),Q&&(B?n.texStorage2D(t.TEXTURE_2D,1,Ue,$.width,$.height):n.texImage2D(t.TEXTURE_2D,0,Ue,$.width,$.height,0,ye,Ce,null));else if(x.isDataTexture)if(ze.length>0){B&&Q&&n.texStorage2D(t.TEXTURE_2D,be,Ue,ze[0].width,ze[0].height);for(let ue=0,oe=ze.length;ue<oe;ue++)Ee=ze[ue],B?ve&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,ye,Ce,Ee.data):n.texImage2D(t.TEXTURE_2D,ue,Ue,Ee.width,Ee.height,0,ye,Ce,Ee.data);x.generateMipmaps=!1}else B?(Q&&n.texStorage2D(t.TEXTURE_2D,be,Ue,$.width,$.height),ve&&I(x,$,ye,Ce)):n.texImage2D(t.TEXTURE_2D,0,Ue,$.width,$.height,0,ye,Ce,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){B&&Q&&n.texStorage3D(t.TEXTURE_2D_ARRAY,be,Ue,ze[0].width,ze[0].height,$.depth);for(let ue=0,oe=ze.length;ue<oe;ue++)if(Ee=ze[ue],x.format!==An)if(ye!==null)if(B){if(ve)if(x.layerUpdates.size>0){const Ae=wh(Ee.width,Ee.height,x.format,x.type);for(const We of x.layerUpdates){const ct=Ee.data.subarray(We*Ae/Ee.data.BYTES_PER_ELEMENT,(We+1)*Ae/Ee.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,We,Ee.width,Ee.height,1,ye,ct)}x.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,Ee.width,Ee.height,$.depth,ye,Ee.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ue,Ue,Ee.width,Ee.height,$.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ve&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,Ee.width,Ee.height,$.depth,ye,Ce,Ee.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ue,Ue,Ee.width,Ee.height,$.depth,0,ye,Ce,Ee.data)}else{B&&Q&&n.texStorage2D(t.TEXTURE_2D,be,Ue,ze[0].width,ze[0].height);for(let ue=0,oe=ze.length;ue<oe;ue++)Ee=ze[ue],x.format!==An?ye!==null?B?ve&&n.compressedTexSubImage2D(t.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,ye,Ee.data):n.compressedTexImage2D(t.TEXTURE_2D,ue,Ue,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ve&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,ye,Ce,Ee.data):n.texImage2D(t.TEXTURE_2D,ue,Ue,Ee.width,Ee.height,0,ye,Ce,Ee.data)}else if(x.isDataArrayTexture)if(B){if(Q&&n.texStorage3D(t.TEXTURE_2D_ARRAY,be,Ue,$.width,$.height,$.depth),ve)if(x.layerUpdates.size>0){const ue=wh($.width,$.height,x.format,x.type);for(const oe of x.layerUpdates){const Ae=$.data.subarray(oe*ue/$.data.BYTES_PER_ELEMENT,(oe+1)*ue/$.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,oe,$.width,$.height,1,ye,Ce,Ae)}x.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ye,Ce,$.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ue,$.width,$.height,$.depth,0,ye,Ce,$.data);else if(x.isData3DTexture)B?(Q&&n.texStorage3D(t.TEXTURE_3D,be,Ue,$.width,$.height,$.depth),ve&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ye,Ce,$.data)):n.texImage3D(t.TEXTURE_3D,0,Ue,$.width,$.height,$.depth,0,ye,Ce,$.data);else if(x.isFramebufferTexture){if(Q)if(B)n.texStorage2D(t.TEXTURE_2D,be,Ue,$.width,$.height);else{let ue=$.width,oe=$.height;for(let Ae=0;Ae<be;Ae++)n.texImage2D(t.TEXTURE_2D,Ae,Ue,ue,oe,0,ye,Ce,null),ue>>=1,oe>>=1}}else if(ze.length>0){if(B&&Q){const ue=Je(ze[0]);n.texStorage2D(t.TEXTURE_2D,be,Ue,ue.width,ue.height)}for(let ue=0,oe=ze.length;ue<oe;ue++)Ee=ze[ue],B?ve&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,ye,Ce,Ee):n.texImage2D(t.TEXTURE_2D,ue,Ue,ye,Ce,Ee);x.generateMipmaps=!1}else if(B){if(Q){const ue=Je($);n.texStorage2D(t.TEXTURE_2D,be,Ue,ue.width,ue.height)}ve&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ye,Ce,$)}else n.texImage2D(t.TEXTURE_2D,0,Ue,ye,Ce,$);g(x)&&f(ne),Ne.__version=te.version,x.onUpdate&&x.onUpdate(x)}h.__version=x.version}function Y(h,x,k){if(x.image.length!==6)return;const ne=lt(h,x),ae=x.source;n.bindTexture(t.TEXTURE_CUBE_MAP,h.__webglTexture,t.TEXTURE0+k);const te=i.get(ae);if(ae.version!==te.__version||ne===!0){n.activeTexture(t.TEXTURE0+k);const Ne=ot.getPrimaries(ot.workingColorSpace),me=x.colorSpace===di?null:ot.getPrimaries(x.colorSpace),Ie=x.colorSpace===di||Ne===me?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const De=x.isCompressedTexture||x.image[0].isCompressedTexture,$=x.image[0]&&x.image[0].isDataTexture,ye=[];for(let oe=0;oe<6;oe++)!De&&!$?ye[oe]=M(x.image[oe],!0,r.maxCubemapSize):ye[oe]=$?x.image[oe].image:x.image[oe],ye[oe]=ke(x,ye[oe]);const Ce=ye[0],Ue=s.convert(x.format,x.colorSpace),Ee=s.convert(x.type),ze=b(x.internalFormat,Ue,Ee,x.colorSpace),B=x.isVideoTexture!==!0,Q=te.__version===void 0||ne===!0,ve=ae.dataReady;let be=N(x,Ce);Oe(t.TEXTURE_CUBE_MAP,x);let ue;if(De){B&&Q&&n.texStorage2D(t.TEXTURE_CUBE_MAP,be,ze,Ce.width,Ce.height);for(let oe=0;oe<6;oe++){ue=ye[oe].mipmaps;for(let Ae=0;Ae<ue.length;Ae++){const We=ue[Ae];x.format!==An?Ue!==null?B?ve&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae,0,0,We.width,We.height,Ue,We.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae,ze,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ve&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae,0,0,We.width,We.height,Ue,Ee,We.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae,ze,We.width,We.height,0,Ue,Ee,We.data)}}}else{if(ue=x.mipmaps,B&&Q){ue.length>0&&be++;const oe=Je(ye[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,be,ze,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if($){B?ve&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ye[oe].width,ye[oe].height,Ue,Ee,ye[oe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ze,ye[oe].width,ye[oe].height,0,Ue,Ee,ye[oe].data);for(let Ae=0;Ae<ue.length;Ae++){const ct=ue[Ae].image[oe].image;B?ve&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae+1,0,0,ct.width,ct.height,Ue,Ee,ct.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae+1,ze,ct.width,ct.height,0,Ue,Ee,ct.data)}}else{B?ve&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ue,Ee,ye[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ze,Ue,Ee,ye[oe]);for(let Ae=0;Ae<ue.length;Ae++){const We=ue[Ae];B?ve&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae+1,0,0,Ue,Ee,We.image[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae+1,ze,Ue,Ee,We.image[oe])}}}g(x)&&f(t.TEXTURE_CUBE_MAP),te.__version=ae.version,x.onUpdate&&x.onUpdate(x)}h.__version=x.version}function q(h,x,k,ne,ae,te){const Ne=s.convert(k.format,k.colorSpace),me=s.convert(k.type),Ie=b(k.internalFormat,Ne,me,k.colorSpace),De=i.get(x),$=i.get(k);if($.__renderTarget=x,!De.__hasExternalTextures){const ye=Math.max(1,x.width>>te),Ce=Math.max(1,x.height>>te);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,te,Ie,ye,Ce,x.depth,0,Ne,me,null):n.texImage2D(ae,te,Ie,ye,Ce,0,Ne,me,null)}n.bindFramebuffer(t.FRAMEBUFFER,h),pe(x)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ne,ae,$.__webglTexture,0,He(x)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ne,ae,$.__webglTexture,te),n.bindFramebuffer(t.FRAMEBUFFER,null)}function H(h,x,k){if(t.bindRenderbuffer(t.RENDERBUFFER,h),x.depthBuffer){const ne=x.depthTexture,ae=ne&&ne.isDepthTexture?ne.type:null,te=T(x.stencilBuffer,ae),Ne=x.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=He(x);pe(x)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,me,te,x.width,x.height):k?t.renderbufferStorageMultisample(t.RENDERBUFFER,me,te,x.width,x.height):t.renderbufferStorage(t.RENDERBUFFER,te,x.width,x.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ne,t.RENDERBUFFER,h)}else{const ne=x.textures;for(let ae=0;ae<ne.length;ae++){const te=ne[ae],Ne=s.convert(te.format,te.colorSpace),me=s.convert(te.type),Ie=b(te.internalFormat,Ne,me,te.colorSpace),De=He(x);k&&pe(x)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,De,Ie,x.width,x.height):pe(x)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,De,Ie,x.width,x.height):t.renderbufferStorage(t.RENDERBUFFER,Ie,x.width,x.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function W(h,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,h),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=i.get(x.depthTexture);ne.__renderTarget=x,(!ne.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),ie(x.depthTexture,0);const ae=ne.__webglTexture,te=He(x);if(x.depthTexture.format===_s)pe(x)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0);else if(x.depthTexture.format===xs)pe(x)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function _e(h){const x=i.get(h),k=h.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==h.depthTexture){const ne=h.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ne){const ae=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",ae)};ne.addEventListener("dispose",ae),x.__depthDisposeCallback=ae}x.__boundDepthTexture=ne}if(h.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const ne=h.texture.mipmaps;ne&&ne.length>0?W(x.__webglFramebuffer[0],h):W(x.__webglFramebuffer,h)}else if(k){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=t.createRenderbuffer(),H(x.__webglDepthbuffer[ne],h,!1);else{const ae=h.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,te=x.__webglDepthbuffer[ne];t.bindRenderbuffer(t.RENDERBUFFER,te),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,te)}}else{const ne=h.texture.mipmaps;if(ne&&ne.length>0?n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=t.createRenderbuffer(),H(x.__webglDepthbuffer,h,!1);else{const ae=h.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,te=x.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,te),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,te)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ce(h,x,k){const ne=i.get(h);x!==void 0&&q(ne.__webglFramebuffer,h,h.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),k!==void 0&&_e(h)}function L(h){const x=h.texture,k=i.get(h),ne=i.get(x);h.addEventListener("dispose",_);const ae=h.textures,te=h.isWebGLCubeRenderTarget===!0,Ne=ae.length>1;if(Ne||(ne.__webglTexture===void 0&&(ne.__webglTexture=t.createTexture()),ne.__version=x.version,a.memory.textures++),te){k.__webglFramebuffer=[];for(let me=0;me<6;me++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[me]=[];for(let Ie=0;Ie<x.mipmaps.length;Ie++)k.__webglFramebuffer[me][Ie]=t.createFramebuffer()}else k.__webglFramebuffer[me]=t.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let me=0;me<x.mipmaps.length;me++)k.__webglFramebuffer[me]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(Ne)for(let me=0,Ie=ae.length;me<Ie;me++){const De=i.get(ae[me]);De.__webglTexture===void 0&&(De.__webglTexture=t.createTexture(),a.memory.textures++)}if(h.samples>0&&pe(h)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let me=0;me<ae.length;me++){const Ie=ae[me];k.__webglColorRenderbuffer[me]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[me]);const De=s.convert(Ie.format,Ie.colorSpace),$=s.convert(Ie.type),ye=b(Ie.internalFormat,De,$,Ie.colorSpace,h.isXRRenderTarget===!0),Ce=He(h);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ce,ye,h.width,h.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,k.__webglColorRenderbuffer[me])}t.bindRenderbuffer(t.RENDERBUFFER,null),h.depthBuffer&&(k.__webglDepthRenderbuffer=t.createRenderbuffer(),H(k.__webglDepthRenderbuffer,h,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(te){n.bindTexture(t.TEXTURE_CUBE_MAP,ne.__webglTexture),Oe(t.TEXTURE_CUBE_MAP,x);for(let me=0;me<6;me++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ie=0;Ie<x.mipmaps.length;Ie++)q(k.__webglFramebuffer[me][Ie],h,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie);else q(k.__webglFramebuffer[me],h,x,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);g(x)&&f(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ne){for(let me=0,Ie=ae.length;me<Ie;me++){const De=ae[me],$=i.get(De);let ye=t.TEXTURE_2D;(h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(ye=h.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ye,$.__webglTexture),Oe(ye,De),q(k.__webglFramebuffer,h,De,t.COLOR_ATTACHMENT0+me,ye,0),g(De)&&f(ye)}n.unbindTexture()}else{let me=t.TEXTURE_2D;if((h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(me=h.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(me,ne.__webglTexture),Oe(me,x),x.mipmaps&&x.mipmaps.length>0)for(let Ie=0;Ie<x.mipmaps.length;Ie++)q(k.__webglFramebuffer[Ie],h,x,t.COLOR_ATTACHMENT0,me,Ie);else q(k.__webglFramebuffer,h,x,t.COLOR_ATTACHMENT0,me,0);g(x)&&f(me),n.unbindTexture()}h.depthBuffer&&_e(h)}function Fe(h){const x=h.textures;for(let k=0,ne=x.length;k<ne;k++){const ae=x[k];if(g(ae)){const te=P(h),Ne=i.get(ae).__webglTexture;n.bindTexture(te,Ne),f(te),n.unbindTexture()}}}const fe=[],Ge=[];function Te(h){if(h.samples>0){if(pe(h)===!1){const x=h.textures,k=h.width,ne=h.height;let ae=t.COLOR_BUFFER_BIT;const te=h.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ne=i.get(h),me=x.length>1;if(me)for(let De=0;De<x.length;De++)n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);const Ie=h.texture.mipmaps;Ie&&Ie.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let De=0;De<x.length;De++){if(h.resolveDepthBuffer&&(h.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),h.stencilBuffer&&h.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),me){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ne.__webglColorRenderbuffer[De]);const $=i.get(x[De]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,$,0)}t.blitFramebuffer(0,0,k,ne,0,0,k,ne,ae,t.NEAREST),l===!0&&(fe.length=0,Ge.length=0,fe.push(t.COLOR_ATTACHMENT0+De),h.depthBuffer&&h.resolveDepthBuffer===!1&&(fe.push(te),Ge.push(te),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ge)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),me)for(let De=0;De<x.length;De++){n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.RENDERBUFFER,Ne.__webglColorRenderbuffer[De]);const $=i.get(x[De]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.TEXTURE_2D,$,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(h.depthBuffer&&h.resolveDepthBuffer===!1&&l){const x=h.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[x])}}}function He(h){return Math.min(r.maxSamples,h.samples)}function pe(h){const x=i.get(h);return h.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function le(h){const x=a.render.frame;d.get(h)!==x&&(d.set(h,x),h.update())}function ke(h,x){const k=h.colorSpace,ne=h.format,ae=h.type;return h.isCompressedTexture===!0||h.isVideoTexture===!0||k!==Wi&&k!==di&&(ot.getTransfer(k)===mt?(ne!==An||ae!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function Je(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement?(c.width=h.naturalWidth||h.width,c.height=h.naturalHeight||h.height):typeof VideoFrame<"u"&&h instanceof VideoFrame?(c.width=h.displayWidth,c.height=h.displayHeight):(c.width=h.width,c.height=h.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=se,this.setTexture2D=ie,this.setTexture2DArray=K,this.setTexture3D=he,this.setTextureCube=J,this.rebindTextures=ce,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=q,this.useMultisampledRTT=pe}function ew(t,e){function n(i,r=di){let s;const a=ot.getTransfer(r);if(i===ei)return t.UNSIGNED_BYTE;if(i===sc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===ac)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Yd)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Xd)return t.BYTE;if(i===$d)return t.SHORT;if(i===gs)return t.UNSIGNED_SHORT;if(i===rc)return t.INT;if(i===Gi)return t.UNSIGNED_INT;if(i===Kn)return t.FLOAT;if(i===Ss)return t.HALF_FLOAT;if(i===qd)return t.ALPHA;if(i===jd)return t.RGB;if(i===An)return t.RGBA;if(i===_s)return t.DEPTH_COMPONENT;if(i===xs)return t.DEPTH_STENCIL;if(i===Zd)return t.RED;if(i===oc)return t.RED_INTEGER;if(i===Kd)return t.RG;if(i===lc)return t.RG_INTEGER;if(i===cc)return t.RGBA_INTEGER;if(i===ha||i===da||i===ua||i===fa)if(a===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ol||i===ll||i===cl||i===hl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ol)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ll)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dl||i===ul||i===fl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===dl||i===ul)return a===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===fl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pl||i===ml||i===gl||i===vl||i===_l||i===xl||i===yl||i===El||i===Ml||i===wl||i===bl||i===Sl||i===Tl||i===Al)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===pl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===El)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tl)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Al)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pa||i===Cl||i===Rl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===pa)return a===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jd||i===Pl||i===Ll||i===Il)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===pa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ll)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Il)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vs?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class mu extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}}const tw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class iw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new mu(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Mi({vertexShader:tw,fragmentShader:nw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new vn(new Wa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rw extends Ur{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,p=null,m=null,v=null,w=null;const M=new iw,g={},f=n.getContextAttributes();let P=null,b=null;const T=[],N=[],S=new pt;let _=null;const G=new mn;G.viewport=new Rt;const R=new mn;R.viewport=new Rt;const C=[G,R],F=new b_;let se=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let re=T[I];return re===void 0&&(re=new Co,T[I]=re),re.getTargetRaySpace()},this.getControllerGrip=function(I){let re=T[I];return re===void 0&&(re=new Co,T[I]=re),re.getGripSpace()},this.getHand=function(I){let re=T[I];return re===void 0&&(re=new Co,T[I]=re),re.getHandSpace()};function V(I){const re=N.indexOf(I.inputSource);if(re===-1)return;const Y=T[re];Y!==void 0&&(Y.update(I.inputSource,I.frame,c||a),Y.dispatchEvent({type:I.type,data:I.inputSource}))}function ie(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",ie),r.removeEventListener("inputsourceschange",K);for(let I=0;I<T.length;I++){const re=N[I];re!==null&&(N[I]=null,T[I].disconnect(re))}se=null,ee=null,M.reset();for(const I in g)delete g[I];e.setRenderTarget(P),v=null,m=null,p=null,r=null,b=null,z.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){s=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return m!==null?m:v},this.getBinding=function(){return p},this.getFrame=function(){return w},this.getSession=function(){return r},this.setSession=async function(I){if(r=I,r!==null){if(P=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",ie),r.addEventListener("inputsourceschange",K),f.xrCompatible!==!0&&await n.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(S),typeof XRWebGLBinding<"u"&&(p=new XRWebGLBinding(r,n)),p!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,q=null,H=null;f.depth&&(H=f.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Y=f.stencil?xs:_s,q=f.stencil?vs:Gi);const W={colorFormat:n.RGBA8,depthFormat:H,scaleFactor:s};m=p.createProjectionLayer(W),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),b=new Ei(m.textureWidth,m.textureHeight,{format:An,type:ei,depthTexture:new cu(m.textureWidth,m.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const Y={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};v=new XRWebGLLayer(r,n,Y),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),b=new Ei(v.framebufferWidth,v.framebufferHeight,{format:An,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),z.setContext(r),z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function K(I){for(let re=0;re<I.removed.length;re++){const Y=I.removed[re],q=N.indexOf(Y);q>=0&&(N[q]=null,T[q].disconnect(Y))}for(let re=0;re<I.added.length;re++){const Y=I.added[re];let q=N.indexOf(Y);if(q===-1){for(let W=0;W<T.length;W++)if(W>=N.length){N.push(Y),q=W;break}else if(N[W]===null){N[W]=Y,q=W;break}if(q===-1)break}const H=T[q];H&&H.connect(Y)}}const he=new j,J=new j;function de(I,re,Y){he.setFromMatrixPosition(re.matrixWorld),J.setFromMatrixPosition(Y.matrixWorld);const q=he.distanceTo(J),H=re.projectionMatrix.elements,W=Y.projectionMatrix.elements,_e=H[14]/(H[10]-1),ce=H[14]/(H[10]+1),L=(H[9]+1)/H[5],Fe=(H[9]-1)/H[5],fe=(H[8]-1)/H[0],Ge=(W[8]+1)/W[0],Te=_e*fe,He=_e*Ge,pe=q/(-fe+Ge),le=pe*-fe;if(re.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(le),I.translateZ(pe),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),H[10]===-1)I.projectionMatrix.copy(re.projectionMatrix),I.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const ke=_e+pe,Je=ce+pe,h=Te-le,x=He+(q-le),k=L*ce/Je*ke,ne=Fe*ce/Je*ke;I.projectionMatrix.makePerspective(h,x,k,ne,ke,Je),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function xe(I,re){re===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(re.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(r===null)return;let re=I.near,Y=I.far;M.texture!==null&&(M.depthNear>0&&(re=M.depthNear),M.depthFar>0&&(Y=M.depthFar)),F.near=R.near=G.near=re,F.far=R.far=G.far=Y,(se!==F.near||ee!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),se=F.near,ee=F.far),F.layers.mask=I.layers.mask|6,G.layers.mask=F.layers.mask&3,R.layers.mask=F.layers.mask&5;const q=I.parent,H=F.cameras;xe(F,q);for(let W=0;W<H.length;W++)xe(H[W],q);H.length===2?de(F,G,R):F.projectionMatrix.copy(G.projectionMatrix),Re(I,F,q)};function Re(I,re,Y){Y===null?I.matrix.copy(re.matrixWorld):(I.matrix.copy(Y.matrixWorld),I.matrix.invert(),I.matrix.multiply(re.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(re.projectionMatrix),I.projectionMatrixInverse.copy(re.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=ys*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(m===null&&v===null))return l},this.setFoveation=function(I){l=I,m!==null&&(m.fixedFoveation=I),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=I)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(F)},this.getCameraTexture=function(I){return g[I]};let Oe=null;function lt(I,re){if(d=re.getViewerPose(c||a),w=re,d!==null){const Y=d.views;v!==null&&(e.setRenderTargetFramebuffer(b,v.framebuffer),e.setRenderTarget(b));let q=!1;Y.length!==F.cameras.length&&(F.cameras.length=0,q=!0);for(let ce=0;ce<Y.length;ce++){const L=Y[ce];let Fe=null;if(v!==null)Fe=v.getViewport(L);else{const Ge=p.getViewSubImage(m,L);Fe=Ge.viewport,ce===0&&(e.setRenderTargetTextures(b,Ge.colorTexture,Ge.depthStencilTexture),e.setRenderTarget(b))}let fe=C[ce];fe===void 0&&(fe=new mn,fe.layers.enable(ce),fe.viewport=new Rt,C[ce]=fe),fe.matrix.fromArray(L.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(L.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),ce===0&&(F.matrix.copy(fe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),q===!0&&F.cameras.push(fe)}const H=r.enabledFeatures;if(H&&H.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&p){const ce=p.getDepthInformation(Y[0]);ce&&ce.isValid&&ce.texture&&M.init(ce,r.renderState)}if(H&&H.includes("camera-access")&&(e.state.unbindTexture(),p))for(let ce=0;ce<Y.length;ce++){const L=Y[ce].camera;if(L){let Fe=g[L];Fe||(Fe=new mu,g[L]=Fe);const fe=p.getCameraImage(L);Fe.sourceTexture=fe}}}for(let Y=0;Y<T.length;Y++){const q=N[Y],H=T[Y];q!==null&&H!==void 0&&H.update(q,re,c||a)}Oe&&Oe(I,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),w=null}const z=new hu;z.setAnimationLoop(lt),this.setAnimationLoop=function(I){Oe=I},this.dispose=function(){}}}const Ni=new Hn,sw=new Pt;function aw(t,e){function n(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,au(t)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,P,b,T){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),p(g,f)):f.isMeshPhongMaterial?(s(g,f),d(g,f)):f.isMeshStandardMaterial?(s(g,f),m(g,f),f.isMeshPhysicalMaterial&&v(g,f,T)):f.isMeshMatcapMaterial?(s(g,f),w(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),M(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,P,b):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===tn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===tn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const P=e.get(f),b=P.envMap,T=P.envMapRotation;b&&(g.envMap.value=b,Ni.copy(T),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),g.envMapRotation.value.setFromMatrix4(sw.makeRotationFromEuler(Ni)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,P,b){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*P,g.scale.value=b*.5,f.map&&(g.map.value=f.map,n(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function p(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function m(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function v(g,f,P){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=P.texture,g.transmissionSamplerSize.value.set(P.width,P.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform))}function w(g,f){f.matcap&&(g.matcap.value=f.matcap)}function M(g,f){const P=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(P.matrixWorld),g.nearDistance.value=P.shadow.camera.near,g.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ow(t,e,n,i){let r={},s={},a=[];const o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(P,b){const T=b.program;i.uniformBlockBinding(P,T)}function c(P,b){let T=r[P.id];T===void 0&&(w(P),T=d(P),r[P.id]=T,P.addEventListener("dispose",g));const N=b.program;i.updateUBOMapping(P,N);const S=e.render.frame;s[P.id]!==S&&(m(P),s[P.id]=S)}function d(P){const b=p();P.__bindingPointIndex=b;const T=t.createBuffer(),N=P.__size,S=P.usage;return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,N,S),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,T),T}function p(){for(let P=0;P<o;P++)if(a.indexOf(P)===-1)return a.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(P){const b=r[P.id],T=P.uniforms,N=P.__cache;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let S=0,_=T.length;S<_;S++){const G=Array.isArray(T[S])?T[S]:[T[S]];for(let R=0,C=G.length;R<C;R++){const F=G[R];if(v(F,S,R,N)===!0){const se=F.__offset,ee=Array.isArray(F.value)?F.value:[F.value];let V=0;for(let ie=0;ie<ee.length;ie++){const K=ee[ie],he=M(K);typeof K=="number"||typeof K=="boolean"?(F.__data[0]=K,t.bufferSubData(t.UNIFORM_BUFFER,se+V,F.__data)):K.isMatrix3?(F.__data[0]=K.elements[0],F.__data[1]=K.elements[1],F.__data[2]=K.elements[2],F.__data[3]=0,F.__data[4]=K.elements[3],F.__data[5]=K.elements[4],F.__data[6]=K.elements[5],F.__data[7]=0,F.__data[8]=K.elements[6],F.__data[9]=K.elements[7],F.__data[10]=K.elements[8],F.__data[11]=0):(K.toArray(F.__data,V),V+=he.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,se,F.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function v(P,b,T,N){const S=P.value,_=b+"_"+T;if(N[_]===void 0)return typeof S=="number"||typeof S=="boolean"?N[_]=S:N[_]=S.clone(),!0;{const G=N[_];if(typeof S=="number"||typeof S=="boolean"){if(G!==S)return N[_]=S,!0}else if(G.equals(S)===!1)return G.copy(S),!0}return!1}function w(P){const b=P.uniforms;let T=0;const N=16;for(let _=0,G=b.length;_<G;_++){const R=Array.isArray(b[_])?b[_]:[b[_]];for(let C=0,F=R.length;C<F;C++){const se=R[C],ee=Array.isArray(se.value)?se.value:[se.value];for(let V=0,ie=ee.length;V<ie;V++){const K=ee[V],he=M(K),J=T%N,de=J%he.boundary,xe=J+de;T+=de,xe!==0&&N-xe<he.storage&&(T+=N-xe),se.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),se.__offset=T,T+=he.storage}}}const S=T%N;return S>0&&(T+=N-S),P.__size=T,P.__cache={},this}function M(P){const b={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(b.boundary=4,b.storage=4):P.isVector2?(b.boundary=8,b.storage=8):P.isVector3||P.isColor?(b.boundary=16,b.storage=12):P.isVector4?(b.boundary=16,b.storage=16):P.isMatrix3?(b.boundary=48,b.storage=48):P.isMatrix4?(b.boundary=64,b.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),b}function g(P){const b=P.target;b.removeEventListener("dispose",g);const T=a.indexOf(b.__bindingPointIndex);a.splice(T,1),t.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function f(){for(const P in r)t.deleteBuffer(r[P]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}class lw{constructor(e={}){const{canvas:n=H0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;const w=new Uint32Array(4),M=new Int32Array(4);let g=null,f=null;const P=[],b=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let N=!1;this._outputColorSpace=pn;let S=0,_=0,G=null,R=-1,C=null;const F=new Rt,se=new Rt;let ee=null;const V=new gt(0);let ie=0,K=n.width,he=n.height,J=1,de=null,xe=null;const Re=new Rt(0,0,K,he),Oe=new Rt(0,0,K,he);let lt=!1;const z=new pc;let I=!1,re=!1;const Y=new Pt,q=new j,H=new Rt,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function ce(){return G===null?J:1}let L=i;function Fe(u,y){return n.getContext(u,y)}try{const u={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${ic}`),n.addEventListener("webglcontextlost",ve,!1),n.addEventListener("webglcontextrestored",be,!1),n.addEventListener("webglcontextcreationerror",ue,!1),L===null){const y="webgl2";if(L=Fe(y,u),L===null)throw Fe(y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(u){throw console.error("THREE.WebGLRenderer: "+u.message),u}let fe,Ge,Te,He,pe,le,ke,Je,h,x,k,ne,ae,te,Ne,me,Ie,De,$,ye,Ce,Ue,Ee,ze;function B(){fe=new _E(L),fe.init(),Ue=new ew(L,fe),Ge=new dE(L,fe,e,Ue),Te=new JM(L,fe),Ge.reversedDepthBuffer&&m&&Te.buffers.depth.setReversed(!0),He=new EE(L),pe=new zM,le=new QM(L,fe,Te,pe,Ge,Ue,He),ke=new fE(T),Je=new vE(T),h=new A_(L),Ee=new cE(L,h),x=new xE(L,h,He,Ee),k=new wE(L,x,h,He),$=new ME(L,Ge,le),me=new uE(pe),ne=new kM(T,ke,Je,fe,Ge,Ee,me),ae=new aw(T,pe),te=new HM,Ne=new YM(fe),De=new lE(T,ke,Je,Te,k,v,l),Ie=new ZM(T,k,Ge),ze=new ow(L,He,Ge,Te),ye=new hE(L,fe,He),Ce=new yE(L,fe,He),He.programs=ne.programs,T.capabilities=Ge,T.extensions=fe,T.properties=pe,T.renderLists=te,T.shadowMap=Ie,T.state=Te,T.info=He}B();const Q=new rw(T,L);this.xr=Q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const u=fe.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){const u=fe.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(u){u!==void 0&&(J=u,this.setSize(K,he,!1))},this.getSize=function(u){return u.set(K,he)},this.setSize=function(u,y,D=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=u,he=y,n.width=Math.floor(u*J),n.height=Math.floor(y*J),D===!0&&(n.style.width=u+"px",n.style.height=y+"px"),this.setViewport(0,0,u,y)},this.getDrawingBufferSize=function(u){return u.set(K*J,he*J).floor()},this.setDrawingBufferSize=function(u,y,D){K=u,he=y,J=D,n.width=Math.floor(u*D),n.height=Math.floor(y*D),this.setViewport(0,0,u,y)},this.getCurrentViewport=function(u){return u.copy(F)},this.getViewport=function(u){return u.copy(Re)},this.setViewport=function(u,y,D,O){u.isVector4?Re.set(u.x,u.y,u.z,u.w):Re.set(u,y,D,O),Te.viewport(F.copy(Re).multiplyScalar(J).round())},this.getScissor=function(u){return u.copy(Oe)},this.setScissor=function(u,y,D,O){u.isVector4?Oe.set(u.x,u.y,u.z,u.w):Oe.set(u,y,D,O),Te.scissor(se.copy(Oe).multiplyScalar(J).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(u){Te.setScissorTest(lt=u)},this.setOpaqueSort=function(u){de=u},this.setTransparentSort=function(u){xe=u},this.getClearColor=function(u){return u.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(u=!0,y=!0,D=!0){let O=0;if(u){let U=!1;if(G!==null){const Z=G.texture.format;U=Z===cc||Z===lc||Z===oc}if(U){const Z=G.texture.type,ge=Z===ei||Z===Gi||Z===gs||Z===vs||Z===sc||Z===ac,Me=De.getClearColor(),we=De.getClearAlpha(),Le=Me.r,je=Me.g,Ve=Me.b;ge?(w[0]=Le,w[1]=je,w[2]=Ve,w[3]=we,L.clearBufferuiv(L.COLOR,0,w)):(M[0]=Le,M[1]=je,M[2]=Ve,M[3]=we,L.clearBufferiv(L.COLOR,0,M))}else O|=L.COLOR_BUFFER_BIT}y&&(O|=L.DEPTH_BUFFER_BIT),D&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ve,!1),n.removeEventListener("webglcontextrestored",be,!1),n.removeEventListener("webglcontextcreationerror",ue,!1),De.dispose(),te.dispose(),Ne.dispose(),pe.dispose(),ke.dispose(),Je.dispose(),k.dispose(),Ee.dispose(),ze.dispose(),ne.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Ct),Q.removeEventListener("sessionend",Si),yn.stop()};function ve(u){u.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const u=He.autoReset,y=Ie.enabled,D=Ie.autoUpdate,O=Ie.needsUpdate,U=Ie.type;B(),He.autoReset=u,Ie.enabled=y,Ie.autoUpdate=D,Ie.needsUpdate=O,Ie.type=U}function ue(u){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function oe(u){const y=u.target;y.removeEventListener("dispose",oe),Ae(y)}function Ae(u){We(u),pe.remove(u)}function We(u){const y=pe.get(u).programs;y!==void 0&&(y.forEach(function(D){ne.releaseProgram(D)}),u.isShaderMaterial&&ne.releaseShaderCache(u))}this.renderBufferDirect=function(u,y,D,O,U,Z){y===null&&(y=W);const ge=U.isMesh&&U.matrixWorld.determinant()<0,Me=$e(u,y,D,O,U);Te.setMaterial(O,ge);let we=D.index,Le=1;if(O.wireframe===!0){if(we=x.getWireframeAttribute(D),we===void 0)return;Le=2}const je=D.drawRange,Ve=D.attributes.position;let Ke=je.start*Le,it=(je.start+je.count)*Le;Z!==null&&(Ke=Math.max(Ke,Z.start*Le),it=Math.min(it,(Z.start+Z.count)*Le)),we!==null?(Ke=Math.max(Ke,0),it=Math.min(it,we.count)):Ve!=null&&(Ke=Math.max(Ke,0),it=Math.min(it,Ve.count));const Tt=it-Ke;if(Tt<0||Tt===1/0)return;Ee.setup(U,O,Me,D,we);let _t,vt=ye;if(we!==null&&(_t=h.get(we),vt=Ce,vt.setIndex(_t)),U.isMesh)O.wireframe===!0?(Te.setLineWidth(O.wireframeLinewidth*ce()),vt.setMode(L.LINES)):vt.setMode(L.TRIANGLES);else if(U.isLine){let Xe=O.linewidth;Xe===void 0&&(Xe=1),Te.setLineWidth(Xe*ce()),U.isLineSegments?vt.setMode(L.LINES):U.isLineLoop?vt.setMode(L.LINE_LOOP):vt.setMode(L.LINE_STRIP)}else U.isPoints?vt.setMode(L.POINTS):U.isSprite&&vt.setMode(L.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))vt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Xe=U._multiDrawStarts,Mt=U._multiDrawCounts,ht=U._multiDrawCount,rn=we?h.get(we).bytesPerElement:1,Zi=pe.get(O).currentProgram.getUniforms();for(let sn=0;sn<ht;sn++)Zi.setValue(L,"_gl_DrawID",sn),vt.render(Xe[sn]/rn,Mt[sn])}else if(U.isInstancedMesh)vt.renderInstances(Ke,Tt,U.count);else if(D.isInstancedBufferGeometry){const Xe=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,Mt=Math.min(D.instanceCount,Xe);vt.renderInstances(Ke,Tt,Mt)}else vt.render(Ke,Tt)};function ct(u,y,D){u.transparent===!0&&u.side===Zn&&u.forceSinglePass===!1?(u.side=tn,u.needsUpdate=!0,Qt(u,y,D),u.side=yi,u.needsUpdate=!0,Qt(u,y,D),u.side=Zn):Qt(u,y,D)}this.compile=function(u,y,D=null){D===null&&(D=u),f=Ne.get(D),f.init(y),b.push(f),D.traverseVisible(function(U){U.isLight&&U.layers.test(y.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),u!==D&&u.traverseVisible(function(U){U.isLight&&U.layers.test(y.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const O=new Set;return u.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const Z=U.material;if(Z)if(Array.isArray(Z))for(let ge=0;ge<Z.length;ge++){const Me=Z[ge];ct(Me,D,U),O.add(Me)}else ct(Z,D,U),O.add(Z)}),f=b.pop(),O},this.compileAsync=function(u,y,D=null){const O=this.compile(u,y,D);return new Promise(U=>{function Z(){if(O.forEach(function(ge){pe.get(ge).currentProgram.isReady()&&O.delete(ge)}),O.size===0){U(u);return}setTimeout(Z,10)}fe.get("KHR_parallel_shader_compile")!==null?Z():setTimeout(Z,10)})};let qe=null;function Et(u){qe&&qe(u)}function Ct(){yn.stop()}function Si(){yn.start()}const yn=new hu;yn.setAnimationLoop(Et),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(u){qe=u,Q.setAnimationLoop(u),u===null?yn.stop():yn.start()},Q.addEventListener("sessionstart",Ct),Q.addEventListener("sessionend",Si),this.render=function(u,y){if(y!==void 0&&y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(y),y=Q.getCamera()),u.isScene===!0&&u.onBeforeRender(T,u,y,G),f=Ne.get(u,b.length),f.init(y),b.push(f),Y.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),z.setFromProjectionMatrix(Y,Fn,y.reversedDepth),re=this.localClippingEnabled,I=me.init(this.clippingPlanes,re),g=te.get(u,P.length),g.init(),P.push(g),Q.enabled===!0&&Q.isPresenting===!0){const Z=T.xr.getDepthSensingMesh();Z!==null&&Yi(Z,y,-1/0,T.sortObjects)}Yi(u,y,0,T.sortObjects),g.finish(),T.sortObjects===!0&&g.sort(de,xe),_e=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,_e&&De.addToRenderList(g,u),this.info.render.frame++,I===!0&&me.beginShadows();const D=f.state.shadowsArray;Ie.render(D,u,y),I===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const O=g.opaque,U=g.transmissive;if(f.setupLights(),y.isArrayCamera){const Z=y.cameras;if(U.length>0)for(let ge=0,Me=Z.length;ge<Me;ge++){const we=Z[ge];bt(O,U,u,we)}_e&&De.render(u);for(let ge=0,Me=Z.length;ge<Me;ge++){const we=Z[ge];qi(g,u,we,we.viewport)}}else U.length>0&&bt(O,U,u,y),_e&&De.render(u),qi(g,u,y);G!==null&&_===0&&(le.updateMultisampleRenderTarget(G),le.updateRenderTargetMipmap(G)),u.isScene===!0&&u.onAfterRender(T,u,y),Ee.resetDefaultState(),R=-1,C=null,b.pop(),b.length>0?(f=b[b.length-1],I===!0&&me.setGlobalState(T.clippingPlanes,f.state.camera)):f=null,P.pop(),P.length>0?g=P[P.length-1]:g=null};function Yi(u,y,D,O){if(u.visible===!1)return;if(u.layers.test(y.layers)){if(u.isGroup)D=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(y);else if(u.isLight)f.pushLight(u),u.castShadow&&f.pushShadow(u);else if(u.isSprite){if(!u.frustumCulled||z.intersectsSprite(u)){O&&H.setFromMatrixPosition(u.matrixWorld).applyMatrix4(Y);const ge=k.update(u),Me=u.material;Me.visible&&g.push(u,ge,Me,D,H.z,null)}}else if((u.isMesh||u.isLine||u.isPoints)&&(!u.frustumCulled||z.intersectsObject(u))){const ge=k.update(u),Me=u.material;if(O&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),H.copy(u.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),H.copy(ge.boundingSphere.center)),H.applyMatrix4(u.matrixWorld).applyMatrix4(Y)),Array.isArray(Me)){const we=ge.groups;for(let Le=0,je=we.length;Le<je;Le++){const Ve=we[Le],Ke=Me[Ve.materialIndex];Ke&&Ke.visible&&g.push(u,ge,Ke,D,H.z,Ve)}}else Me.visible&&g.push(u,ge,Me,D,H.z,null)}}const Z=u.children;for(let ge=0,Me=Z.length;ge<Me;ge++)Yi(Z[ge],y,D,O)}function qi(u,y,D,O){const U=u.opaque,Z=u.transmissive,ge=u.transparent;f.setupLightsView(D),I===!0&&me.setGlobalState(T.clippingPlanes,D),O&&Te.viewport(F.copy(O)),U.length>0&&St(U,y,D),Z.length>0&&St(Z,y,D),ge.length>0&&St(ge,y,D),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function bt(u,y,D,O){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[O.id]===void 0&&(f.state.transmissionRenderTarget[O.id]=new Ei(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?Ss:ei,minFilter:ui,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const Z=f.state.transmissionRenderTarget[O.id],ge=O.viewport||F;Z.setSize(ge.z*T.transmissionResolutionScale,ge.w*T.transmissionResolutionScale);const Me=T.getRenderTarget(),we=T.getActiveCubeFace(),Le=T.getActiveMipmapLevel();T.setRenderTarget(Z),T.getClearColor(V),ie=T.getClearAlpha(),ie<1&&T.setClearColor(16777215,.5),T.clear(),_e&&De.render(D);const je=T.toneMapping;T.toneMapping=mi;const Ve=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),f.setupLightsView(O),I===!0&&me.setGlobalState(T.clippingPlanes,O),St(u,D,O),le.updateMultisampleRenderTarget(Z),le.updateRenderTargetMipmap(Z),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let it=0,Tt=y.length;it<Tt;it++){const _t=y[it],vt=_t.object,Xe=_t.geometry,Mt=_t.material,ht=_t.group;if(Mt.side===Zn&&vt.layers.test(O.layers)){const rn=Mt.side;Mt.side=tn,Mt.needsUpdate=!0,$t(vt,D,O,Xe,Mt,ht),Mt.side=rn,Mt.needsUpdate=!0,Ke=!0}}Ke===!0&&(le.updateMultisampleRenderTarget(Z),le.updateRenderTargetMipmap(Z))}T.setRenderTarget(Me,we,Le),T.setClearColor(V,ie),Ve!==void 0&&(O.viewport=Ve),T.toneMapping=je}function St(u,y,D){const O=y.isScene===!0?y.overrideMaterial:null;for(let U=0,Z=u.length;U<Z;U++){const ge=u[U],Me=ge.object,we=ge.geometry,Le=ge.group;let je=ge.material;je.allowOverride===!0&&O!==null&&(je=O),Me.layers.test(D.layers)&&$t(Me,y,D,we,je,Le)}}function $t(u,y,D,O,U,Z){u.onBeforeRender(T,y,D,O,U,Z),u.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),U.onBeforeRender(T,y,D,O,u,Z),U.transparent===!0&&U.side===Zn&&U.forceSinglePass===!1?(U.side=tn,U.needsUpdate=!0,T.renderBufferDirect(D,y,O,U,u,Z),U.side=yi,U.needsUpdate=!0,T.renderBufferDirect(D,y,O,U,u,Z),U.side=Zn):T.renderBufferDirect(D,y,O,U,u,Z),u.onAfterRender(T,y,D,O,U,Z)}function Qt(u,y,D){y.isScene!==!0&&(y=W);const O=pe.get(u),U=f.state.lights,Z=f.state.shadowsArray,ge=U.state.version,Me=ne.getParameters(u,U.state,Z,y,D),we=ne.getProgramCacheKey(Me);let Le=O.programs;O.environment=u.isMeshStandardMaterial?y.environment:null,O.fog=y.fog,O.envMap=(u.isMeshStandardMaterial?Je:ke).get(u.envMap||O.environment),O.envMapRotation=O.environment!==null&&u.envMap===null?y.environmentRotation:u.envMapRotation,Le===void 0&&(u.addEventListener("dispose",oe),Le=new Map,O.programs=Le);let je=Le.get(we);if(je!==void 0){if(O.currentProgram===je&&O.lightsStateVersion===ge)return ji(u,Me),je}else Me.uniforms=ne.getUniforms(u),u.onBeforeCompile(Me,T),je=ne.acquireProgram(Me,we),Le.set(we,je),O.uniforms=Me.uniforms;const Ve=O.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(Ve.clippingPlanes=me.uniform),ji(u,Me),O.needsLights=Ti(u),O.lightsStateVersion=ge,O.needsLights&&(Ve.ambientLightColor.value=U.state.ambient,Ve.lightProbe.value=U.state.probe,Ve.directionalLights.value=U.state.directional,Ve.directionalLightShadows.value=U.state.directionalShadow,Ve.spotLights.value=U.state.spot,Ve.spotLightShadows.value=U.state.spotShadow,Ve.rectAreaLights.value=U.state.rectArea,Ve.ltc_1.value=U.state.rectAreaLTC1,Ve.ltc_2.value=U.state.rectAreaLTC2,Ve.pointLights.value=U.state.point,Ve.pointLightShadows.value=U.state.pointShadow,Ve.hemisphereLights.value=U.state.hemi,Ve.directionalShadowMap.value=U.state.directionalShadowMap,Ve.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ve.spotShadowMap.value=U.state.spotShadowMap,Ve.spotLightMatrix.value=U.state.spotLightMatrix,Ve.spotLightMap.value=U.state.spotLightMap,Ve.pointShadowMap.value=U.state.pointShadowMap,Ve.pointShadowMatrix.value=U.state.pointShadowMatrix),O.currentProgram=je,O.uniformsList=null,je}function Pe(u){if(u.uniformsList===null){const y=u.currentProgram.getUniforms();u.uniformsList=ma.seqWithValue(y.seq,u.uniforms)}return u.uniformsList}function ji(u,y){const D=pe.get(u);D.outputColorSpace=y.outputColorSpace,D.batching=y.batching,D.batchingColor=y.batchingColor,D.instancing=y.instancing,D.instancingColor=y.instancingColor,D.instancingMorph=y.instancingMorph,D.skinning=y.skinning,D.morphTargets=y.morphTargets,D.morphNormals=y.morphNormals,D.morphColors=y.morphColors,D.morphTargetsCount=y.morphTargetsCount,D.numClippingPlanes=y.numClippingPlanes,D.numIntersection=y.numClipIntersection,D.vertexAlphas=y.vertexAlphas,D.vertexTangents=y.vertexTangents,D.toneMapping=y.toneMapping}function $e(u,y,D,O,U){y.isScene!==!0&&(y=W),le.resetTextureUnits();const Z=y.fog,ge=O.isMeshStandardMaterial?y.environment:null,Me=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Wi,we=(O.isMeshStandardMaterial?Je:ke).get(O.envMap||ge),Le=O.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,je=!!D.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ve=!!D.morphAttributes.position,Ke=!!D.morphAttributes.normal,it=!!D.morphAttributes.color;let Tt=mi;O.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Tt=T.toneMapping);const _t=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,vt=_t!==void 0?_t.length:0,Xe=pe.get(O),Mt=f.state.lights;if(I===!0&&(re===!0||u!==C)){const Yt=u===C&&O.id===R;me.setState(O,u,Yt)}let ht=!1;O.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Mt.state.version||Xe.outputColorSpace!==Me||U.isBatchedMesh&&Xe.batching===!1||!U.isBatchedMesh&&Xe.batching===!0||U.isBatchedMesh&&Xe.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Xe.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Xe.instancing===!1||!U.isInstancedMesh&&Xe.instancing===!0||U.isSkinnedMesh&&Xe.skinning===!1||!U.isSkinnedMesh&&Xe.skinning===!0||U.isInstancedMesh&&Xe.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Xe.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Xe.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Xe.instancingMorph===!1&&U.morphTexture!==null||Xe.envMap!==we||O.fog===!0&&Xe.fog!==Z||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==me.numPlanes||Xe.numIntersection!==me.numIntersection)||Xe.vertexAlphas!==Le||Xe.vertexTangents!==je||Xe.morphTargets!==Ve||Xe.morphNormals!==Ke||Xe.morphColors!==it||Xe.toneMapping!==Tt||Xe.morphTargetsCount!==vt)&&(ht=!0):(ht=!0,Xe.__version=O.version);let rn=Xe.currentProgram;ht===!0&&(rn=Qt(O,y,U));let Zi=!1,sn=!1,Hr=!1;const wt=rn.getUniforms(),hn=Xe.uniforms;if(Te.useProgram(rn.program)&&(Zi=!0,sn=!0,Hr=!0),O.id!==R&&(R=O.id,sn=!0),Zi||C!==u){Te.buffers.depth.getReversed()&&u.reversedDepth!==!0&&(u._reversedDepth=!0,u.updateProjectionMatrix()),wt.setValue(L,"projectionMatrix",u.projectionMatrix),wt.setValue(L,"viewMatrix",u.matrixWorldInverse);const en=wt.map.cameraPosition;en!==void 0&&en.setValue(L,q.setFromMatrixPosition(u.matrixWorld)),Ge.logarithmicDepthBuffer&&wt.setValue(L,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&wt.setValue(L,"isOrthographic",u.isOrthographicCamera===!0),C!==u&&(C=u,sn=!0,Hr=!0)}if(U.isSkinnedMesh){wt.setOptional(L,U,"bindMatrix"),wt.setOptional(L,U,"bindMatrixInverse");const Yt=U.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),wt.setValue(L,"boneTexture",Yt.boneTexture,le))}U.isBatchedMesh&&(wt.setOptional(L,U,"batchingTexture"),wt.setValue(L,"batchingTexture",U._matricesTexture,le),wt.setOptional(L,U,"batchingIdTexture"),wt.setValue(L,"batchingIdTexture",U._indirectTexture,le),wt.setOptional(L,U,"batchingColorTexture"),U._colorsTexture!==null&&wt.setValue(L,"batchingColorTexture",U._colorsTexture,le));const dn=D.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&$.update(U,D,rn),(sn||Xe.receiveShadow!==U.receiveShadow)&&(Xe.receiveShadow=U.receiveShadow,wt.setValue(L,"receiveShadow",U.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(hn.envMap.value=we,hn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&y.environment!==null&&(hn.envMapIntensity.value=y.environmentIntensity),sn&&(wt.setValue(L,"toneMappingExposure",T.toneMappingExposure),Xe.needsLights&&Br(hn,Hr),Z&&O.fog===!0&&ae.refreshFogUniforms(hn,Z),ae.refreshMaterialUniforms(hn,O,J,he,f.state.transmissionRenderTarget[u.id]),ma.upload(L,Pe(Xe),hn,le)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ma.upload(L,Pe(Xe),hn,le),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&wt.setValue(L,"center",U.center),wt.setValue(L,"modelViewMatrix",U.modelViewMatrix),wt.setValue(L,"normalMatrix",U.normalMatrix),wt.setValue(L,"modelMatrix",U.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const Yt=O.uniformsGroups;for(let en=0,to=Yt.length;en<to;en++){const Ai=Yt[en];ze.update(Ai,rn),ze.bind(Ai,rn)}}return rn}function Br(u,y){u.ambientLightColor.needsUpdate=y,u.lightProbe.needsUpdate=y,u.directionalLights.needsUpdate=y,u.directionalLightShadows.needsUpdate=y,u.pointLights.needsUpdate=y,u.pointLightShadows.needsUpdate=y,u.spotLights.needsUpdate=y,u.spotLightShadows.needsUpdate=y,u.rectAreaLights.needsUpdate=y,u.hemisphereLights.needsUpdate=y}function Ti(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(u,y,D){const O=pe.get(u);O.__autoAllocateDepthBuffer=u.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),pe.get(u.texture).__webglTexture=y,pe.get(u.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:D,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(u,y){const D=pe.get(u);D.__webglFramebuffer=y,D.__useDefaultFramebuffer=y===void 0};const In=L.createFramebuffer();this.setRenderTarget=function(u,y=0,D=0){G=u,S=y,_=D;let O=!0,U=null,Z=!1,ge=!1;if(u){const we=pe.get(u);if(we.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(L.FRAMEBUFFER,null),O=!1;else if(we.__webglFramebuffer===void 0)le.setupRenderTarget(u);else if(we.__hasExternalTextures)le.rebindTextures(u,pe.get(u.texture).__webglTexture,pe.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){const Ve=u.depthTexture;if(we.__boundDepthTexture!==Ve){if(Ve!==null&&pe.has(Ve)&&(u.width!==Ve.image.width||u.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(u)}}const Le=u.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ge=!0);const je=pe.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(je[y])?U=je[y][D]:U=je[y],Z=!0):u.samples>0&&le.useMultisampledRTT(u)===!1?U=pe.get(u).__webglMultisampledFramebuffer:Array.isArray(je)?U=je[D]:U=je,F.copy(u.viewport),se.copy(u.scissor),ee=u.scissorTest}else F.copy(Re).multiplyScalar(J).floor(),se.copy(Oe).multiplyScalar(J).floor(),ee=lt;if(D!==0&&(U=In),Te.bindFramebuffer(L.FRAMEBUFFER,U)&&O&&Te.drawBuffers(u,U),Te.viewport(F),Te.scissor(se),Te.setScissorTest(ee),Z){const we=pe.get(u.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+y,we.__webglTexture,D)}else if(ge){const we=y;for(let Le=0;Le<u.textures.length;Le++){const je=pe.get(u.textures[Le]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Le,je.__webglTexture,D,we)}}else if(u!==null&&D!==0){const we=pe.get(u.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,we.__webglTexture,D)}R=-1},this.readRenderTargetPixels=function(u,y,D,O,U,Z,ge,Me=0){if(!(u&&u.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=pe.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&ge!==void 0&&(we=we[ge]),we){Te.bindFramebuffer(L.FRAMEBUFFER,we);try{const Le=u.textures[Me],je=Le.format,Ve=Le.type;if(!Ge.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=u.width-O&&D>=0&&D<=u.height-U&&(u.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Me),L.readPixels(y,D,O,U,Ue.convert(je),Ue.convert(Ve),Z))}finally{const Le=G!==null?pe.get(G).__webglFramebuffer:null;Te.bindFramebuffer(L.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(u,y,D,O,U,Z,ge,Me=0){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=pe.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&ge!==void 0&&(we=we[ge]),we)if(y>=0&&y<=u.width-O&&D>=0&&D<=u.height-U){Te.bindFramebuffer(L.FRAMEBUFFER,we);const Le=u.textures[Me],je=Le.format,Ve=Le.type;if(!Ge.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ke),L.bufferData(L.PIXEL_PACK_BUFFER,Z.byteLength,L.STREAM_READ),u.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Me),L.readPixels(y,D,O,U,Ue.convert(je),Ue.convert(Ve),0);const it=G!==null?pe.get(G).__webglFramebuffer:null;Te.bindFramebuffer(L.FRAMEBUFFER,it);const Tt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await V0(L,Tt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ke),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Z),L.deleteBuffer(Ke),L.deleteSync(Tt),Z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(u,y=null,D=0){const O=Math.pow(2,-D),U=Math.floor(u.image.width*O),Z=Math.floor(u.image.height*O),ge=y!==null?y.x:0,Me=y!==null?y.y:0;le.setTexture2D(u,0),L.copyTexSubImage2D(L.TEXTURE_2D,D,0,0,ge,Me,U,Z),Te.unbindTexture()};const ni=L.createFramebuffer(),E=L.createFramebuffer();this.copyTextureToTexture=function(u,y,D=null,O=null,U=0,Z=null){Z===null&&(U!==0?(Mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Z=U,U=0):Z=0);let ge,Me,we,Le,je,Ve,Ke,it,Tt;const _t=u.isCompressedTexture?u.mipmaps[Z]:u.image;if(D!==null)ge=D.max.x-D.min.x,Me=D.max.y-D.min.y,we=D.isBox3?D.max.z-D.min.z:1,Le=D.min.x,je=D.min.y,Ve=D.isBox3?D.min.z:0;else{const dn=Math.pow(2,-U);ge=Math.floor(_t.width*dn),Me=Math.floor(_t.height*dn),u.isDataArrayTexture?we=_t.depth:u.isData3DTexture?we=Math.floor(_t.depth*dn):we=1,Le=0,je=0,Ve=0}O!==null?(Ke=O.x,it=O.y,Tt=O.z):(Ke=0,it=0,Tt=0);const vt=Ue.convert(y.format),Xe=Ue.convert(y.type);let Mt;y.isData3DTexture?(le.setTexture3D(y,0),Mt=L.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(le.setTexture2DArray(y,0),Mt=L.TEXTURE_2D_ARRAY):(le.setTexture2D(y,0),Mt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,y.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,y.unpackAlignment);const ht=L.getParameter(L.UNPACK_ROW_LENGTH),rn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Zi=L.getParameter(L.UNPACK_SKIP_PIXELS),sn=L.getParameter(L.UNPACK_SKIP_ROWS),Hr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,_t.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_t.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Le),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ve);const wt=u.isDataArrayTexture||u.isData3DTexture,hn=y.isDataArrayTexture||y.isData3DTexture;if(u.isDepthTexture){const dn=pe.get(u),Yt=pe.get(y),en=pe.get(dn.__renderTarget),to=pe.get(Yt.__renderTarget);Te.bindFramebuffer(L.READ_FRAMEBUFFER,en.__webglFramebuffer),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,to.__webglFramebuffer);for(let Ai=0;Ai<we;Ai++)wt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pe.get(u).__webglTexture,U,Ve+Ai),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pe.get(y).__webglTexture,Z,Tt+Ai)),L.blitFramebuffer(Le,je,ge,Me,Ke,it,ge,Me,L.DEPTH_BUFFER_BIT,L.NEAREST);Te.bindFramebuffer(L.READ_FRAMEBUFFER,null),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(U!==0||u.isRenderTargetTexture||pe.has(u)){const dn=pe.get(u),Yt=pe.get(y);Te.bindFramebuffer(L.READ_FRAMEBUFFER,ni),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,E);for(let en=0;en<we;en++)wt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dn.__webglTexture,U,Ve+en):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dn.__webglTexture,U),hn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Yt.__webglTexture,Z,Tt+en):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Yt.__webglTexture,Z),U!==0?L.blitFramebuffer(Le,je,ge,Me,Ke,it,ge,Me,L.COLOR_BUFFER_BIT,L.NEAREST):hn?L.copyTexSubImage3D(Mt,Z,Ke,it,Tt+en,Le,je,ge,Me):L.copyTexSubImage2D(Mt,Z,Ke,it,Le,je,ge,Me);Te.bindFramebuffer(L.READ_FRAMEBUFFER,null),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else hn?u.isDataTexture||u.isData3DTexture?L.texSubImage3D(Mt,Z,Ke,it,Tt,ge,Me,we,vt,Xe,_t.data):y.isCompressedArrayTexture?L.compressedTexSubImage3D(Mt,Z,Ke,it,Tt,ge,Me,we,vt,_t.data):L.texSubImage3D(Mt,Z,Ke,it,Tt,ge,Me,we,vt,Xe,_t):u.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Z,Ke,it,ge,Me,vt,Xe,_t.data):u.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Z,Ke,it,_t.width,_t.height,vt,_t.data):L.texSubImage2D(L.TEXTURE_2D,Z,Ke,it,ge,Me,vt,Xe,_t);L.pixelStorei(L.UNPACK_ROW_LENGTH,ht),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,rn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Zi),L.pixelStorei(L.UNPACK_SKIP_ROWS,sn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Hr),Z===0&&y.generateMipmaps&&L.generateMipmap(Mt),Te.unbindTexture()},this.copyTextureToTexture3D=function(u,y,D=null,O=null,U=0){return Mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(u,y,D,O,U)},this.initRenderTarget=function(u){pe.get(u).__webglFramebuffer===void 0&&le.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?le.setTextureCube(u,0):u.isData3DTexture?le.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?le.setTexture2DArray(u,0):le.setTexture2D(u,0),Te.unbindTexture()},this.resetState=function(){S=0,_=0,G=null,Te.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),n.unpackColorSpace=ot._getUnpackColorSpace()}}/*!
 * Photo Sphere Viewer 5.14.0
 * @copyright 2014-2015 Jérémy Heleine
 * @copyright 2015-2025 Damien "Mistic" Sorel
 * @licence MIT (https://opensource.org/licenses/MIT)
 */var cw=Object.defineProperty,vc=(t,e)=>{for(var n in e)cw(t,n,{get:e[n],enumerable:!0})},Ms={};vc(Ms,{ACTIONS:()=>Eu,ANIMATION_MIN_DURATION:()=>Ul,CAPTURE_EVENTS_CLASS:()=>Rs,CTRLZOOM_TIMEOUT:()=>yu,DBLCLICK_DELAY:()=>vu,EASINGS:()=>ga,ICONS:()=>Pn,IDS:()=>Vt,KEY_CODES:()=>zt,LONGTOUCH_DELAY:()=>_u,MOVE_THRESHOLD:()=>gu,SPHERE_RADIUS:()=>Xi,TWOFINGERSOVERLAY_DELAY:()=>xu,VIEWER_DATA:()=>wi});var hw=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="40 40 432 432"><g transform="rotate(0, 256, 256)"><path fill="currentColor" d="M425.23 210.55H227.39a5 5 0 01-3.53-8.53l56.56-56.57a45.5 45.5 0 000-64.28 45.15 45.15 0 00-32.13-13.3 45.15 45.15 0 00-32.14 13.3L41.32 256l174.83 174.83a45.15 45.15 0 0032.14 13.3 45.15 45.15 0 0032.13-13.3 45.5 45.5 0 000-64.28l-56.57-56.57a5 5 0 013.54-8.53h197.84c25.06 0 45.45-20.39 45.45-45.45s-20.4-45.45-45.45-45.45z"/></g><!-- Created by Flatart from the Noun Project --></svg>
`,dw='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="currentColor" transform=" translate(50, 50) rotate(45)"><rect x="-5" y="-65" width="10" height="130"/><rect x="-65" y="-5" width="130" height="10"/></g></svg>',uw=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M83.3 35.6h-17V3H32.2v32.6H16.6l33.6 32.7 33-32.7z"/><path fill="currentColor" d="M83.3 64.2v16.3H16.6V64.2H-.1v32.6H100V64.2H83.3z"/><!--Created by Michael Zenaty from the Noun Project--></svg>
`,fw=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M100 40H87.1V18.8h-21V6H100zM100 93.2H66V80.3h21.1v-21H100zM34 93.2H0v-34h12.9v21.1h21zM12.9 40H0V6h34v12.9H12.8z"/><!--Created by Garrett Knoll from the Noun Project--></svg>
`,pw=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M66 7h13v21h21v13H66zM66 60.3h34v12.9H79v21H66zM0 60.3h34v34H21V73.1H0zM21 7h13v34H0V28h21z"/><!--Created by Garrett Knoll from the Noun Project--></svg>
`,mw=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="currentColor" d="M28.3 26.1c-1 2.6-1.9 4.8-2.6 7-2.5 7.4-5 14.7-7.2 22-1.3 4.4.5 7.2 4.3 7.8 1.3.2 2.8.2 4.2-.1 8.2-2 11.9-8.6 15.7-15.2l-2.2 2a18.8 18.8 0 0 1-7.4 5.2 2 2 0 0 1-1.6-.2c-.2-.1 0-1 0-1.4l.8-1.8L41.9 28c.5-1.4.9-3 .7-4.4-.2-2.6-3-4.4-6.3-4.4-8.8.2-15 4.5-19.5 11.8-.2.3-.2.6-.3 1.3 3.7-2.8 6.8-6.1 11.8-6.2z"/><circle fill="currentColor" cx="39.3" cy="9.2" r="8.2"/><!--Created by Arafat Uddin from the Noun Project--></svg>
`,gw=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 10 80 80"><g fill="currentColor"><circle r="10" cx="20" cy="20"/><circle r="10" cx="50" cy="20"/><circle r="10" cx="80" cy="20"/><circle r="10" cx="20" cy="50"/><circle r="10" cx="50" cy="50"/><circle r="10" cx="80" cy="50"/><circle r="10" cx="20" cy="80"/><circle r="10" cx="50" cy="80"/><circle r="10" cx="80" cy="80"/></g><!-- Created by Richard Kunák from the Noun Project--></svg>
`,vw=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill="currentColor" d="M14.043 12.22a7.738 7.738 0 1 0-1.823 1.822l4.985 4.985c.503.504 1.32.504 1.822 0a1.285 1.285 0 0 0 0-1.822l-4.984-4.985zm-6.305 1.043a5.527 5.527 0 1 1 0-11.053 5.527 5.527 0 0 1 0 11.053z"/><path fill="currentColor" d="M8.728 4.009H6.744v2.737H4.006V8.73h2.738v2.736h1.984V8.73h2.737V6.746H8.728z"/><!--Created by Ryan Canning from the Noun Project--></svg>
`,_w=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill="currentColor" d="M14.043 12.22a7.738 7.738 0 1 0-1.823 1.822l4.985 4.985c.503.504 1.32.504 1.822 0a1.285 1.285 0 0 0 0-1.822l-4.984-4.985zm-6.305 1.043a5.527 5.527 0 1 1 0-11.053 5.527 5.527 0 0 1 0 11.053z"/><path fill="currentColor" d="M4.006 6.746h7.459V8.73H4.006z"/><!--Created by Ryan Canning from the Noun Project--></svg>
`,Ul=500,gu=4,vu=300,_u=500,xu=100,yu=2e3,Xi=10,wi="photoSphereViewer",Rs="psv--capture-event",Eu=(t=>(t.ROTATE_UP="ROTATE_UP",t.ROTATE_DOWN="ROTATE_DOWN",t.ROTATE_RIGHT="ROTATE_RIGHT",t.ROTATE_LEFT="ROTATE_LEFT",t.ZOOM_IN="ZOOM_IN",t.ZOOM_OUT="ZOOM_OUT",t))(Eu||{}),Vt={MENU:"menu",TWO_FINGERS:"twoFingers",CTRL_ZOOM:"ctrlZoom",ERROR:"error",DESCRIPTION:"description"},zt={Enter:"Enter",Control:"Control",Escape:"Escape",Space:" ",PageUp:"PageUp",PageDown:"PageDown",ArrowLeft:"ArrowLeft",ArrowUp:"ArrowUp",ArrowRight:"ArrowRight",ArrowDown:"ArrowDown",Delete:"Delete",Plus:"+",Minus:"-"},Pn={arrow:hw,close:dw,download:uw,fullscreenIn:fw,fullscreenOut:pw,info:mw,menu:gw,zoomIn:vw,zoomOut:_w},ga={linear:t=>t,inQuad:t=>t*t,outQuad:t=>t*(2-t),inOutQuad:t=>t<.5?2*t*t:-1+(4-2*t)*t,inCubic:t=>t*t*t,outCubic:t=>--t*t*t+1,inOutCubic:t=>t<.5?4*t*t*t:(t-1)*(2*t-2)*(2*t-2)+1,inQuart:t=>t*t*t*t,outQuart:t=>1- --t*t*t*t,inOutQuart:t=>t<.5?8*t*t*t*t:1-8*--t*t*t*t,inQuint:t=>t*t*t*t*t,outQuint:t=>1+--t*t*t*t*t,inOutQuint:t=>t<.5?16*t*t*t*t*t:1+16*--t*t*t*t*t,inSine:t=>1-Math.cos(t*(Math.PI/2)),outSine:t=>Math.sin(t*(Math.PI/2)),inOutSine:t=>.5-.5*Math.cos(Math.PI*t),inExpo:t=>Math.pow(2,10*(t-1)),outExpo:t=>1-Math.pow(2,-10*t),inOutExpo:t=>(t=t*2-1)<0?.5*Math.pow(2,10*t):1-.5*Math.pow(2,-10*t),inCirc:t=>1-Math.sqrt(1-t*t),outCirc:t=>Math.sqrt(1-(t-1)*(t-1)),inOutCirc:t=>(t*=2)<1?.5-.5*Math.sqrt(1-t*t):.5+.5*Math.sqrt(1-(t-=2)*t)},rt={};vc(rt,{Animation:()=>Pa,Dynamic:()=>Jr,MultiDynamic:()=>Wu,PressHandler:()=>Za,Slider:()=>$u,SliderDirection:()=>Xu,addClasses:()=>_c,angle:()=>wu,applyEulerInverse:()=>Bl,checkClosedShadowDom:()=>Vu,checkStylesheet:()=>Hu,checkVersion:()=>bc,cleanCssPosition:()=>zu,clone:()=>Ya,createTexture:()=>zl,cssPositionIsOrdered:()=>wc,dasherize:()=>ww,deepEqual:()=>Ou,deepmerge:()=>Du,distance:()=>Mu,exitFullscreen:()=>Iu,firstNonNull:()=>hi,getAbortError:()=>Fl,getAngle:()=>Su,getClosest:()=>Au,getConfigParser:()=>ja,getElement:()=>Tu,getEventTarget:()=>Ta,getMatchingTarget:()=>Cu,getPosition:()=>Ru,getShortestArc:()=>bu,getStyleProperty:()=>kn,getTouchData:()=>Ol,getXMPValue:()=>ln,greatArcDistance:()=>yw,hasParent:()=>Mw,invertResolvableBoolean:()=>qa,isAbortError:()=>ku,isEmpty:()=>Uu,isExtendedPosition:()=>Mc,isFullscreenEnabled:()=>Pu,isNil:()=>Bt,isPlainObject:()=>yc,keyPressMatch:()=>xc,logWarn:()=>Gt,mergePanoData:()=>Gu,parseAngle:()=>Dn,parsePoint:()=>bw,parseSpeed:()=>Bu,removeClasses:()=>Ew,requestFullscreen:()=>Lu,resolveBoolean:()=>Ec,speedToDuration:()=>kl,sum:()=>xw,throttle:()=>Nu,toggleClass:()=>$a,wrap:()=>ns});function ns(t,e){let n=t%e;return n<0&&(n+=e),n}function xw(t){return t.reduce((e,n)=>e+n,0)}function Mu(t,e){return Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2))}function wu(t,e){return Math.atan2(e.y-t.y,e.x-t.x)}function bu(t,e){return[0,Math.PI*2,-Math.PI*2].reduce((i,r)=>{const s=e-t+r;return Math.abs(s)<Math.abs(i)?s:i},1/0)}function Su(t,e){return Math.acos(Math.cos(t.pitch)*Math.cos(e.pitch)*Math.cos(t.yaw-e.yaw)+Math.sin(t.pitch)*Math.sin(e.pitch))}function yw([t,e],[n,i]){t-n>Math.PI?t-=2*Math.PI:t-n<-Math.PI&&(t+=2*Math.PI);const r=(n-t)*Math.cos((e+i)/2),s=i-e;return Math.sqrt(r*r+s*s)}function Tu(t){return typeof t=="string"?t.match(/^[a-z]/i)?document.getElementById(t):document.querySelector(t):t}function $a(t,e,n){n===void 0?t.classList.toggle(e):n?t.classList.add(e):n||t.classList.remove(e)}function _c(t,e){t.classList.add(...e.split(" ").filter(n=>!!n))}function Ew(t,e){t.classList.remove(...e.split(" ").filter(n=>!!n))}function Mw(t,e){let n=t;do{if(n===e)return!0;n=n.parentElement}while(n);return!1}function Au(t,e){if(!(t!=null&&t.matches))return null;let n=t;do{if(n.matches(e))return n;n=n.parentElement}while(n);return null}function Ta(t){return(t==null?void 0:t.composedPath()[0])||null}function Cu(t,e){return t?t.composedPath().find(n=>!(n instanceof HTMLElement)&&!(n instanceof SVGElement)?!1:n.matches(e)):null}function Ru(t){let e=0,n=0,i=t;for(;i;)e+=i.offsetLeft-i.scrollLeft+i.clientLeft,n+=i.offsetTop-i.scrollTop+i.clientTop,i=i.offsetParent;return e-=window.scrollX,n-=window.scrollY,{x:e,y:n}}function kn(t,e){return window.getComputedStyle(t).getPropertyValue(e)}function Ol(t){if(t.touches.length<2)return null;const e={x:t.touches[0].clientX,y:t.touches[0].clientY},n={x:t.touches[1].clientX,y:t.touches[1].clientY};return{distance:Mu(e,n),angle:wu(e,n),center:{x:(e.x+n.x)/2,y:(e.y+n.y)/2}}}var Aa;function Pu(t,e=!1){return e?t===Aa:document.fullscreenElement===t}function Lu(t,e=!1){e?(Aa=t,t.classList.add("psv-fullscreen-emulation"),document.dispatchEvent(new Event("fullscreenchange"))):t.requestFullscreen()}function Iu(t=!1){t?(Aa.classList.remove("psv-fullscreen-emulation"),Aa=null,document.dispatchEvent(new Event("fullscreenchange"))):document.exitFullscreen()}function xc(t,e){let n,i=!1,r=!1,s=!1,a=!1;return e==="+"?n=e:e.split("+").forEach(o=>{switch(o){case"Shift":i=!0;break;case"Ctrl":r=!0;break;case"Alt":s=!0;break;case"Meta":a=!0;break;case"Plus":n="+";break;case"Minus":n="-";break;default:n=o;break}}),i===t.shiftKey&&r===t.ctrlKey&&s===t.altKey&&a===t.metaKey&&n===t.key}function ww(t){return t.replace(/[A-Z](?:(?=[^A-Z])|[A-Z]*(?=[A-Z][^A-Z]|$))/g,(e,n)=>(n>0?"-":"")+e.toLowerCase())}function Nu(t,e){let n=!1;return function(...i){n||(n=!0,setTimeout(()=>{t.apply(this,i),n=!1},e))}}function yc(t){if(typeof t!="object"||t===null||Object.prototype.toString.call(t)!=="[object Object]")return!1;if(Object.getPrototypeOf(t)===null)return!0;let e=t;for(;Object.getPrototypeOf(e)!==null;)e=Object.getPrototypeOf(e);return Object.getPrototypeOf(t)===e}function Du(t,e){const n=e;return function i(r,s){return Array.isArray(s)?(!r||!Array.isArray(r)?r=[]:r.length=0,s.forEach((a,o)=>{r[o]=i(null,a)})):typeof s=="object"?((!r||Array.isArray(r))&&(r={}),Object.keys(s).forEach(a=>{a!=="__proto__"&&(typeof s[a]!="object"||!s[a]||!yc(s[a])?r[a]=s[a]:s[a]!==n&&(r[a]?i(r[a],s[a]):r[a]=i(null,s[a])))})):r=s,r}(t,e)}function Ya(t){return Du(null,t)}function Uu(t){return!t||Object.keys(t).length===0&&t.constructor===Object}function Bt(t){return t==null}function hi(...t){for(const e of t)if(!Bt(e))return e;return null}function Ou(t,e){if(t===e)return!0;if(qh(t)&&qh(e)){if(Object.keys(t).length!==Object.keys(e).length)return!1;for(const n of Object.keys(t))if(!Ou(t[n],e[n]))return!1;return!0}else return!1}function qh(t){return typeof t=="object"&&t!==null}var Ye=class Fu extends Error{constructor(e,n){var i;super(n&&n instanceof Error?`${e}: ${n.message}`:e),this.name="PSVError",(i=Error.captureStackTrace)==null||i.call(Error,this,Fu)}};function Ec(t,e){yc(t)?(e(t.initial,!0),t.promise.then(n=>e(n,!1))):e(t,!0)}function qa(t){return{initial:!t.initial,promise:t.promise.then(e=>!e)}}function Fl(){const t=new Error("Loading was aborted.");return t.name="AbortError",t}function ku(t){return(t==null?void 0:t.name)==="AbortError"}function Gt(t){console.warn(`PhotoSphereViewer: ${t}`)}function Mc(t){return!t||Array.isArray(t)?!1:[["textureX","textureY"],["yaw","pitch"]].some(([e,n])=>t[e]!==void 0&&t[n]!==void 0)}function ln(t,e,n=!0){let i=t.match("<GPano:"+e+">(.*)</GPano:"+e+">");if(i!==null){const r=n?parseInt(i[1],10):parseFloat(i[1]);return isNaN(r)?null:r}if(i=t.match("GPano:"+e+'="(.*?)"'),i!==null){const r=n?parseInt(i[1],10):parseFloat(i[1]);return isNaN(r)?null:r}return null}var jh={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Ca=["left","center","right"],Ra=["top","center","bottom"],Zh=[...Ca,...Ra],fn="center";function bw(t){if(!t)return{x:.5,y:.5};if(typeof t=="object")return t;let e=t.toLocaleLowerCase().split(" ").slice(0,2);e.length===1&&(jh[e[0]]?e=[e[0],fn]:e=[e[0],e[0]]);const n=e[1]!=="left"&&e[1]!=="right"&&e[0]!=="top"&&e[0]!=="bottom";e=e.map(r=>jh[r]||r),n||e.reverse();const i=e.join(" ").match(/^([0-9.]+)% ([0-9.]+)%$/);return i?{x:parseFloat(i[1])/100,y:parseFloat(i[2])/100}:{x:.5,y:.5}}function zu(t,{allowCenter:e,cssOrder:n}={allowCenter:!0,cssOrder:!0}){return t?(typeof t=="string"&&(t=t.split(" ")),t.length===1&&(t[0]===fn?t=[fn,fn]:Ca.indexOf(t[0])!==-1?t=[fn,t[0]]:Ra.indexOf(t[0])!==-1&&(t=[t[0],fn])),t.length!==2||Zh.indexOf(t[0])===-1||Zh.indexOf(t[1])===-1?(Gt(`Unparsable position ${t}`),null):!e&&t[0]===fn&&t[1]===fn?(Gt("Invalid position center center"),null):(n&&!wc(t)&&(t=[t[1],t[0]]),t[1]===fn&&Ca.indexOf(t[0])!==-1&&(t=[fn,t[0]]),t[0]===fn&&Ra.indexOf(t[1])!==-1&&(t=[t[1],fn]),t)):null}function wc(t){return Ra.indexOf(t[0])!==-1&&Ca.indexOf(t[1])!==-1}function Bu(t){let e;if(typeof t=="string"){const n=t.toString().trim();let i=parseFloat(n.replace(/^(-?[0-9]+(?:\.[0-9]*)?).*$/,"$1"));const r=n.replace(/^-?[0-9]+(?:\.[0-9]*)?(.*)$/,"$1").trim();switch(r.match(/(pm|per minute)$/)&&(i/=60),r){case"dpm":case"degrees per minute":case"dps":case"degrees per second":e=ft.degToRad(i);break;case"rdpm":case"radians per minute":case"rdps":case"radians per second":e=i;break;case"rpm":case"revolutions per minute":case"rps":case"revolutions per second":e=i*Math.PI*2;break;default:throw new Ye(`Unknown speed unit "${r}"`)}}else e=t;return e}function kl(t,e){if(typeof t!="number"){const n=Bu(t);return e/Math.abs(n)*1e3}else return Math.abs(t)}function Dn(t,e=!1,n=e){let i;if(typeof t=="string"){const r=t.toLowerCase().trim().match(/^(-?[0-9]+(?:\.[0-9]*)?)(.*)$/);if(!r)throw new Ye(`Unknown angle "${t}"`);const s=parseFloat(r[1]),a=r[2];if(a)switch(a){case"deg":case"degs":i=ft.degToRad(s);break;case"rad":case"rads":i=s;break;default:throw new Ye(`Unknown angle unit "${a}"`)}else i=s}else if(typeof t=="number"&&!isNaN(t))i=t;else throw new Ye(`Unknown angle "${t}"`);return i=ns(e?i+Math.PI:i,Math.PI*2),e?ft.clamp(i-Math.PI,-Math.PI/(n?2:1),Math.PI/(n?2:1)):i}function zl(t,e=!1){const n=new Jt(t);return n.needsUpdate=!0,n.minFilter=e?ui:Tn,n.generateMipmaps=e,n.anisotropy=e?2:1,n}var Kh=new Fr;function Bl(t,e){Kh.setFromEuler(e).invert(),t.applyQuaternion(Kh)}function ja(t,e){const n=function(i){const r=Ya({...t,...i}),s={};for(let[a,o]of Object.entries(r)){if(e&&a in e)o=e[a](o,{rawConfig:r,defValue:t[a]});else if(!(a in t)){Gt(`Unknown option ${a}`);continue}s[a]=o}return s};return n.defaults=t,n.parsers=e||{},n}function Hu(t,e){kn(t,`--psv-${e}-loaded`)!=="true"&&console.error(`PhotoSphereViewer: stylesheet "@photo-sphere-viewer/${e}/index.css" is not loaded`)}function bc(t,e,n){e&&e!==n&&console.error(`PhotoSphereViewer: @photo-sphere-viewer/${t} is in version ${e} but @photo-sphere-viewer/core is in version ${n}`)}function Vu(t){do{if(t instanceof ShadowRoot&&t.mode==="closed"){console.error("PhotoSphereViewer: closed shadow DOM detected, the viewer might not work as expected");return}t=t.parentNode}while(t)}function Gu(t,e,n,i){const r={isEquirectangular:!0,fullWidth:hi(n==null?void 0:n.fullWidth,i==null?void 0:i.fullWidth),fullHeight:hi(n==null?void 0:n.fullHeight,i==null?void 0:i.fullHeight),croppedWidth:t,croppedHeight:e,croppedX:hi(n==null?void 0:n.croppedX,i==null?void 0:i.croppedX),croppedY:hi(n==null?void 0:n.croppedY,i==null?void 0:i.croppedY),poseHeading:hi(n==null?void 0:n.poseHeading,i==null?void 0:i.poseHeading,0),posePitch:hi(n==null?void 0:n.posePitch,i==null?void 0:i.posePitch,0),poseRoll:hi(n==null?void 0:n.poseRoll,i==null?void 0:i.poseRoll,0),initialHeading:i==null?void 0:i.initialHeading,initialPitch:i==null?void 0:i.initialPitch,initialFov:i==null?void 0:i.initialFov};return!r.fullWidth&&!r.fullHeight&&(r.fullWidth=Math.max(t,e*2),r.fullHeight=Math.round(r.fullWidth/2)),r.fullWidth||(r.fullWidth=r.fullHeight*2),r.fullHeight||(r.fullHeight=Math.round(r.fullWidth/2)),r.croppedX===null&&(r.croppedX=Math.round((r.fullWidth-t)/2)),r.croppedY===null&&(r.croppedY=Math.round((r.fullHeight-e)/2)),Math.abs(r.fullWidth-r.fullHeight*2)>1&&(Gt("Invalid panoData, fullWidth should be twice fullHeight"),r.fullHeight=Math.round(r.fullWidth/2)),r.croppedX+r.croppedWidth>r.fullWidth&&(Gt("Invalid panoData, croppedX + croppedWidth > fullWidth"),r.croppedX=r.fullWidth-r.croppedWidth),r.croppedY+r.croppedHeight>r.fullHeight&&(Gt("Invalid panoData, croppedY + croppedHeight > fullHeight"),r.croppedY=r.fullHeight-r.croppedHeight),r.croppedX<0&&(Gt("Invalid panoData, croppedX < 0"),r.croppedX=0),r.croppedY<0&&(Gt("Invalid panoData, croppedY < 0"),r.croppedY=0),r}var Pa=class{constructor(t){this.easing=ga.linear,this.callbacks=[],this.resolved=!1,this.cancelled=!1,this.options=t,t?(t.easing&&(this.easing=typeof t.easing=="function"?t.easing:ga[t.easing]||ga.linear),this.delayTimeout=setTimeout(()=>{this.delayTimeout=void 0,this.animationFrame=window.requestAnimationFrame(e=>this.__run(e))},t.delay||0)):this.resolved=!0}__run(t){if(this.cancelled)return;this.start||(this.start=t);const e=(t-this.start)/this.options.duration,n={};if(e<1){for(const[i,r]of Object.entries(this.options.properties))if(r){const s=r.start+(r.end-r.start)*this.easing(e);n[i]=s}this.options.onTick(n,e),this.animationFrame=window.requestAnimationFrame(i=>this.__run(i))}else{for(const[i,r]of Object.entries(this.options.properties))r&&(n[i]=r.end);this.options.onTick(n,1),this.__resolve(!0),this.animationFrame=void 0}}__resolve(t){t?this.resolved=!0:this.cancelled=!0,this.callbacks.forEach(e=>e(t)),this.callbacks.length=0}then(t){return this.resolved||this.cancelled?Promise.resolve(this.resolved).then(t):new Promise(e=>{this.callbacks.push(e)}).then(t)}cancel(){!this.cancelled&&!this.resolved&&(this.__resolve(!1),this.delayTimeout&&(window.clearTimeout(this.delayTimeout),this.delayTimeout=void 0),this.animationFrame&&(window.cancelAnimationFrame(this.animationFrame),this.animationFrame=void 0))}},Jr=class{constructor(t,e){if(this.fn=t,this.mode=0,this.speed=0,this.speedMult=0,this.currentSpeed=0,this.target=0,this.__current=0,this.min=e.min,this.max=e.max,this.wrap=e.wrap,this.current=e.defaultValue,this.wrap&&this.min!==0)throw new Ye("invalid config");this.fn&&this.fn(this.current)}get current(){return this.__current}set current(t){this.__current=t}setSpeed(t){this.speed=t}goto(t,e=1){this.mode=2,this.target=this.wrap?ns(t,this.max):ft.clamp(t,this.min,this.max),this.speedMult=e}step(t,e=1){e===0?this.setValue(this.current+t):(this.mode!==2&&(this.target=this.current),this.goto(this.target+t,e))}roll(t=!1,e=1){this.mode=1,this.target=t?-1/0:1/0,this.speedMult=e}stop(){this.mode=0}setValue(t){return this.target=this.wrap?ns(t,this.max):ft.clamp(t,this.min,this.max),this.mode=0,this.currentSpeed=0,this.target!==this.current?(this.current=this.target,this.fn&&this.fn(this.current),!0):!1}update(t){if(this.mode===2){this.wrap&&Math.abs(this.target-this.current)>this.max/2&&(this.current=this.current<this.target?this.current+this.max:this.current-this.max);const i=this.currentSpeed*this.currentSpeed/(this.speed*this.speedMult*4);Math.abs(this.target-this.current)<=i&&(this.mode=0)}let e=this.mode===0?0:this.speed*this.speedMult;this.target<this.current&&(e=-e),this.currentSpeed<e?this.currentSpeed=Math.min(e,this.currentSpeed+t/1e3*this.speed*this.speedMult*2):this.currentSpeed>e&&(this.currentSpeed=Math.max(e,this.currentSpeed-t/1e3*this.speed*this.speedMult*2));let n=null;return this.current>this.target&&this.currentSpeed?n=Math.max(this.target,this.current+this.currentSpeed*t/1e3):this.current<this.target&&this.currentSpeed&&(n=Math.min(this.target,this.current+this.currentSpeed*t/1e3)),n!==null&&(n=this.wrap?ns(n,this.max):ft.clamp(n,this.min,this.max),n!==this.current)?(this.current=n,this.fn&&this.fn(this.current),!0):!1}},Wu=class{constructor(t,e){this.fn=t,this.dynamics=e,this.fn&&this.fn(this.current)}get current(){return Object.entries(this.dynamics).reduce((t,[e,n])=>(t[e]=n.current,t),{})}setSpeed(t){for(const e of Object.values(this.dynamics))e.setSpeed(t)}goto(t,e=1){for(const[n,i]of Object.entries(t))this.dynamics[n].goto(i,e)}step(t,e=1){if(e===0)this.setValue(Object.keys(t).reduce((n,i)=>(n[i]=t[i]+this.dynamics[i].current,n),{}));else for(const[n,i]of Object.entries(t))this.dynamics[n].step(i,e)}roll(t,e=1){for(const[n,i]of Object.entries(t))this.dynamics[n].roll(i,e)}stop(){for(const t of Object.values(this.dynamics))t.stop()}setValue(t){let e=!1;for(const[n,i]of Object.entries(t))e=this.dynamics[n].setValue(i)||e;return e&&this.fn&&this.fn(this.current),e}update(t){let e=!1;for(const n of Object.values(this.dynamics))e=n.update(t)||e;return e&&this.fn&&this.fn(this.current),e}},Za=class{constructor(t=200){this.delay=t,this.time=0,this.delay=t}get pending(){return this.time!==0}down(t){this.timeout&&(clearTimeout(this.timeout),this.timeout=void 0),this.time=new Date().getTime(),this.data=t}up(t){if(!this.time)return;Date.now()-this.time<this.delay?this.timeout=setTimeout(()=>{t(this.data),this.timeout=void 0,this.time=0,this.data=void 0},this.delay):(t(this.data),this.time=0,this.data=void 0)}},Xu=(t=>(t.VERTICAL="VERTICAL",t.HORIZONTAL="HORIZONTAL",t))(Xu||{}),$u=class{constructor(t,e,n){this.container=t,this.direction=e,this.listener=n,this.mousedown=!1,this.mouseover=!1,this.container.addEventListener("click",this),this.container.addEventListener("mousedown",this),this.container.addEventListener("mouseenter",this),this.container.addEventListener("mouseleave",this),this.container.addEventListener("touchstart",this),this.container.addEventListener("mousemove",this,!0),this.container.addEventListener("touchmove",this,!0),window.addEventListener("mouseup",this),window.addEventListener("touchend",this)}get isVertical(){return this.direction==="VERTICAL"}get isHorizontal(){return this.direction==="HORIZONTAL"}destroy(){window.removeEventListener("mouseup",this),window.removeEventListener("touchend",this)}handleEvent(t){switch(t.type){case"click":t.stopPropagation();break;case"mousedown":this.__onMouseDown(t);break;case"mouseenter":this.__onMouseEnter(t);break;case"mouseleave":this.__onMouseLeave(t);break;case"touchstart":this.__onTouchStart(t);break;case"mousemove":this.__onMouseMove(t);break;case"touchmove":this.__onTouchMove(t);break;case"mouseup":this.__onMouseUp(t);break;case"touchend":this.__onTouchEnd(t);break}}__onMouseDown(t){this.mousedown=!0,this.__update(t.clientX,t.clientY,!0)}__onMouseEnter(t){this.mouseover=!0,this.__update(t.clientX,t.clientY,!0)}__onTouchStart(t){this.mouseover=!0,this.mousedown=!0;const e=t.changedTouches[0];this.__update(e.clientX,e.clientY,!0)}__onMouseMove(t){(this.mousedown||this.mouseover)&&(t.stopPropagation(),this.__update(t.clientX,t.clientY,!0))}__onTouchMove(t){if(this.mousedown||this.mouseover){t.stopPropagation();const e=t.changedTouches[0];this.__update(e.clientX,e.clientY,!0)}}__onMouseUp(t){this.mousedown&&(this.mousedown=!1,this.__update(t.clientX,t.clientY,!1))}__onMouseLeave(t){this.mouseover&&(this.mouseover=!1,this.__update(t.clientX,t.clientY,!0))}__onTouchEnd(t){if(this.mousedown){this.mouseover=!1,this.mousedown=!1;const e=t.changedTouches[0];this.__update(e.clientX,e.clientY,!1)}}__update(t,e,n){const i=this.container.getBoundingClientRect();let r;this.isVertical?r=ft.clamp((i.bottom-e)/i.height,0,1):r=ft.clamp((t-i.left)/i.width,0,1),this.listener({value:r,click:!n,mousedown:this.mousedown,mouseover:this.mouseover,cursor:{clientX:t,clientY:e}})}},Qe={};vc(Qe,{BeforeAnimateEvent:()=>Sc,BeforeRenderEvent:()=>is,BeforeRotateEvent:()=>tf,ClickEvent:()=>sf,ConfigChangedEvent:()=>nn,DoubleClickEvent:()=>hf,FullscreenEvent:()=>rs,HideNotificationEvent:()=>ss,HideOverlayEvent:()=>vf,HidePanelEvent:()=>vi,HideTooltipEvent:()=>Mf,KeypressEvent:()=>_i,LoadProgressEvent:()=>Af,ObjectEnterEvent:()=>up,ObjectEvent:()=>Ka,ObjectHoverEvent:()=>vp,ObjectLeaveEvent:()=>Hl,PanoramaErrorEvent:()=>Uf,PanoramaLoadEvent:()=>Pf,PanoramaLoadedEvent:()=>br,PositionUpdatedEvent:()=>as,ReadyEvent:()=>ls,RenderEvent:()=>Yf,RollUpdatedEvent:()=>os,ShowNotificationEvent:()=>cs,ShowOverlayEvent:()=>Jf,ShowPanelEvent:()=>xi,ShowTooltipEvent:()=>ip,SizeUpdatedEvent:()=>hs,StopAllEvent:()=>ds,TransitionDoneEvent:()=>kf,ViewerEvent:()=>ut,ZoomUpdatedEvent:()=>Qn});var Yu=class extends Event{constructor(t,e=!1){super(t,{cancelable:e})}},qu=class extends EventTarget{dispatchEvent(t){return super.dispatchEvent(t)}addEventListener(t,e,n){super.addEventListener(t,e,n)}removeEventListener(t,e,n){super.removeEventListener(t,e,n)}},ut=class extends Yu{},ju=class Zu extends ut{constructor(e,n){super(Zu.type,!0),this.position=e,this.zoomLevel=n}};ju.type="before-animate";var Sc=ju,Ku=class Ju extends ut{constructor(e,n){super(Ju.type),this.timestamp=e,this.elapsed=n}};Ku.type="before-render";var is=Ku,Qu=class ef extends ut{constructor(e){super(ef.type,!0),this.position=e}};Qu.type="before-rotate";var tf=Qu,nf=class rf extends ut{constructor(e){super(rf.type),this.data=e}};nf.type="click";var sf=nf,af=class of extends ut{constructor(e){super(of.type),this.options=e}containsOptions(...e){return e.some(n=>this.options.includes(n))}};af.type="config-changed";var nn=af,lf=class cf extends ut{constructor(e){super(cf.type),this.data=e}};lf.type="dblclick";var hf=lf,df=class uf extends ut{constructor(e){super(uf.type),this.fullscreenEnabled=e}};df.type="fullscreen";var rs=df,ff=class pf extends ut{constructor(e){super(pf.type),this.notificationId=e}};ff.type="hide-notification";var ss=ff,mf=class gf extends ut{constructor(e){super(gf.type),this.overlayId=e}};mf.type="hide-overlay";var vf=mf,_f=class xf extends ut{constructor(e){super(xf.type),this.panelId=e}};_f.type="hide-panel";var vi=_f,yf=class Ef extends ut{constructor(e){super(Ef.type),this.tooltipData=e}};yf.type="hide-tooltip";var Mf=yf,wf=class bf extends ut{constructor(e,n){super(bf.type,!0),this.key=e,this.originalEvent=n}matches(e){return xc(this.originalEvent,e)}};wf.type="key-press";var _i=wf,Sf=class Tf extends ut{constructor(e){super(Tf.type),this.progress=e}};Sf.type="load-progress";var Af=Sf,Cf=class Rf extends ut{constructor(e){super(Rf.type),this.panorama=e}};Cf.type="panorama-load";var Pf=Cf,Lf=class If extends ut{constructor(e){super(If.type),this.data=e}};Lf.type="panorama-loaded";var br=Lf,Nf=class Df extends ut{constructor(e,n){super(Df.type),this.panorama=e,this.error=n}};Nf.type="panorama-error";var Uf=Nf,Of=class Ff extends ut{constructor(e){super(Ff.type),this.completed=e}};Of.type="transition-done";var kf=Of,zf=class Bf extends ut{constructor(e){super(Bf.type),this.position=e}};zf.type="position-updated";var as=zf,Hf=class Vf extends ut{constructor(e){super(Vf.type),this.roll=e}};Hf.type="roll-updated";var os=Hf,Gf=class Wf extends ut{constructor(){super(Wf.type)}};Gf.type="ready";var ls=Gf,Xf=class $f extends ut{constructor(){super($f.type)}};Xf.type="render";var Yf=Xf,qf=class jf extends ut{constructor(e){super(jf.type),this.notificationId=e}};qf.type="show-notification";var cs=qf,Zf=class Kf extends ut{constructor(e){super(Kf.type),this.overlayId=e}};Zf.type="show-overlay";var Jf=Zf,Qf=class ep extends ut{constructor(e){super(ep.type),this.panelId=e}};Qf.type="show-panel";var xi=Qf,tp=class np extends ut{constructor(e,n){super(np.type),this.tooltip=e,this.tooltipData=n}};tp.type="show-tooltip";var ip=tp,rp=class sp extends ut{constructor(e){super(sp.type),this.size=e}};rp.type="size-updated";var hs=rp,ap=class op extends ut{constructor(){super(op.type)}};ap.type="stop-all";var ds=ap,lp=class cp extends ut{constructor(e){super(cp.type),this.zoomLevel=e}};lp.type="zoom-updated";var Qn=lp,Ka=class extends ut{constructor(t,e,n,i,r){super(t),this.originalEvent=e,this.object=n,this.viewerPoint=i,this.userDataKey=r}},hp=class dp extends Ka{constructor(e,n,i,r){super(dp.type,e,n,i,r)}};hp.type="enter-object";var up=hp,fp=class pp extends Ka{constructor(e,n,i,r){super(pp.type,e,n,i,r)}};fp.type="leave-object";var Hl=fp,mp=class gp extends Ka{constructor(e,n,i,r){super(gp.type,e,n,i,r)}};mp.type="hover-object";var vp=mp,Tc=class{constructor(t){this.viewer=t}init(){}destroy(){}supportsTransition(t){return!1}supportsPreload(t){return!1}textureCoordsToSphericalCoords(t,e){throw new Ye("Current adapter does not support texture coordinates.")}sphericalCoordsToTextureCoords(t,e){throw new Ye("Current adapter does not support texture coordinates.")}};Tc.supportsDownload=!1;function Jh(t){if(t){for(const[,e]of[["_",t],...Object.entries(t)])if(e.prototype instanceof Tc)return bc(e.id,e.VERSION,"5.14.0"),e}return null}var qr=`${wi}_touchSupport`,Zt={loaded:!1,pixelRatio:1,isWebGLSupported:!1,maxTextureWidth:0,isTouchEnabled:null,__maxCanvasWidth:null,isIphone:!1,get maxCanvasWidth(){return this.__maxCanvasWidth===null&&(this.__maxCanvasWidth=Aw(this.maxTextureWidth)),this.__maxCanvasWidth},load(){if(!this.loaded){const t=Sw();this.pixelRatio=window.devicePixelRatio||1,this.isWebGLSupported=!!t,this.maxTextureWidth=t?t.getParameter(t.MAX_TEXTURE_SIZE):0,this.isTouchEnabled=Tw(),this.isIphone=/iPhone/i.test(navigator.userAgent),this.loaded=!0}if(!Zt.isWebGLSupported)throw new Ye("WebGL 2 is not supported.");if(Zt.maxTextureWidth===0)throw new Ye("Unable to detect system capabilities")}};function Sw(){try{return document.createElement("canvas").getContext("webgl2")}catch{return null}}function Tw(){let t="ontouchstart"in window||navigator.maxTouchPoints>0;qr in localStorage&&(t=localStorage[qr]==="true");const e=new Promise(n=>{const i=()=>{window.removeEventListener("mousedown",r),window.removeEventListener("touchstart",s),clearTimeout(o)},r=()=>{i(),localStorage[qr]=!1,n(!1)},s=()=>{i(),localStorage[qr]=!0,n(!0)},a=()=>{i(),localStorage[qr]=t,n(t)};window.addEventListener("mousedown",r,!1),window.addEventListener("touchstart",s,!1);const o=setTimeout(a,1e4)});return{initial:t,promise:e}}function Aw(t){let e=t,n=!1;const i=document.createElement("canvas"),r=i.getContext("2d");for(i.width=1,i.height=1;e>1024&&!n;){const s=document.createElement("canvas"),a=s.getContext("2d");s.width=e,s.height=e/2;try{a.fillStyle="white",a.fillRect(e-1,e/2-1,1,1),r.drawImage(s,e-1,e/2-1,1,1,0,0,1,1),r.getImageData(0,0,1,1).data[0]>0&&(n=!0)}catch{}s.width=0,s.height=0,n||(e/=2)}if(n)return e;throw new Ye("Unable to detect system capabilities")}var Cw=ja({resolution:64,useXmpData:!0,blur:!1},{resolution:t=>{if(!t||!ft.isPowerOfTwo(t))throw new Ye("EquirectangularAdapter resolution must be power of two.");return t}}),Ja=class _p extends Tc{static withConfig(e){return[_p,e]}constructor(e,n){super(e),this.config=Cw(n),this.SPHERE_SEGMENTS=this.config.resolution,this.SPHERE_HORIZONTAL_SEGMENTS=this.SPHERE_SEGMENTS/2}supportsTransition(){return!0}supportsPreload(){return!0}textureCoordsToSphericalCoords(e,n){if(Bt(e.textureX)||Bt(e.textureY))throw new Ye("Texture position is missing 'textureX' or 'textureY'");const i=(e.textureX+n.croppedX)/n.fullWidth*Math.PI*2,r=(e.textureY+n.croppedY)/n.fullHeight*Math.PI;return{yaw:i>=Math.PI?i-Math.PI:i+Math.PI,pitch:Math.PI/2-r}}sphericalCoordsToTextureCoords(e,n){const i=e.yaw/Math.PI/2*n.fullWidth,r=e.pitch/Math.PI*n.fullHeight;let s=Math.round(e.yaw<Math.PI?i+n.fullWidth/2:i-n.fullWidth/2)-n.croppedX,a=Math.round(n.fullHeight/2-r)-n.croppedY;return(s<0||s>n.croppedWidth||a<0||a>n.croppedHeight)&&(s=a=void 0),{textureX:s,textureY:a}}async loadTexture(e,n=!0,i,r=this.config.useXmpData){if(typeof e!="string"&&(typeof e!="object"||!e.path))return Promise.reject(new Ye("Invalid panorama url, are you using the right adapter?"));let s;typeof e=="string"?s={path:e,data:i}:s={data:i,...e};const a=await this.viewer.textureLoader.loadFile(s.path,n?p=>this.viewer.textureLoader.dispatchProgress(p):null,s.path),o=r?await this.loadXMP(a):null,l=await this.viewer.textureLoader.blobToImage(a);typeof s.data=="function"&&(s.data=s.data(l,o));const c=Gu(l.width,l.height,s.data,o),d=this.createEquirectangularTexture(l);return{panorama:e,texture:d,panoData:c,cacheKey:s.path}}async loadXMP(e){const n=await this.loadBlobAsString(e),i=n.indexOf("<x:xmpmeta");if(i===-1)return null;const r=n.indexOf("</x:xmpmeta>",i);if(r===-1)return null;const s=n.substring(i,r);return s.includes("GPano:")?{fullWidth:ln(s,"FullPanoWidthPixels"),fullHeight:ln(s,"FullPanoHeightPixels"),croppedWidth:ln(s,"CroppedAreaImageWidthPixels"),croppedHeight:ln(s,"CroppedAreaImageHeightPixels"),croppedX:ln(s,"CroppedAreaLeftPixels"),croppedY:ln(s,"CroppedAreaTopPixels"),poseHeading:ln(s,"PoseHeadingDegrees",!1),posePitch:ln(s,"PosePitchDegrees",!1),poseRoll:ln(s,"PoseRollDegrees",!1),initialHeading:ln(s,"InitialViewHeadingDegrees",!1),initialPitch:ln(s,"InitialViewPitchDegrees",!1),initialFov:ln(s,"InitialHorizontalFOVDegrees",!1)}:null}loadBlobAsString(e){return new Promise((n,i)=>{const r=new FileReader;r.onload=()=>n(r.result),r.onerror=i,r.readAsText(e)})}createEquirectangularTexture(e){if(this.config.blur||e.width>Zt.maxTextureWidth){const n=Math.min(1,Zt.maxCanvasWidth/e.width),i=new OffscreenCanvas(Math.floor(e.width*n),Math.floor(e.height*n)),r=i.getContext("2d");return this.config.blur&&(r.filter=`blur(${i.width/2048}px)`),r.drawImage(e,0,0,i.width,i.height),zl(i)}return zl(e)}createMesh(e){const n=e.croppedX/e.fullWidth*2*Math.PI,i=e.croppedWidth/e.fullWidth*2*Math.PI,r=e.croppedY/e.fullHeight*Math.PI,s=e.croppedHeight/e.fullHeight*Math.PI,a=new Cs(Xi,Math.round(this.SPHERE_SEGMENTS/(2*Math.PI)*i),Math.round(this.SPHERE_HORIZONTAL_SEGMENTS/Math.PI*s),-Math.PI/2+n,i,r,s).scale(-1,1,1),o=new Ts({depthTest:!1,depthWrite:!1});return new vn(a,o)}setTexture(e,n){e.material.map=n.texture}setTextureOpacity(e,n){e.material.opacity=n,e.material.transparent=n<1}disposeTexture({texture:e}){e.dispose()}disposeMesh(e){e.geometry.dispose(),e.material.dispose()}};Ja.id="equirectangular";Ja.VERSION="5.14.0";Ja.supportsDownload=!0;var xp=Ja,yp=class Ep extends xp{static withConfig(e){return[Ep,e]}constructor(e,n){super(e,{resolution:(n==null?void 0:n.resolution)??64,useXmpData:!1})}async loadTexture(e,n){const i=await super.loadTexture(e,n,null,!1);return i.panoData=null,i}createMesh(){const e=new Cs(Xi,this.SPHERE_SEGMENTS,this.SPHERE_HORIZONTAL_SEGMENTS).scale(-1,1,1).toNonIndexed(),n=e.getAttribute("uv"),i=e.getAttribute("normal");for(let s=0;s<n.count;s++)for(let a=0;a<3;a++){const o=s*3+a,l=i.getX(o),c=i.getY(o),d=i.getZ(o),p=.947;if(s<n.count/6){const m=l===0&&d===0?1:Math.acos(c)/Math.sqrt(l*l+d*d)*(2/Math.PI);n.setXY(o,l*(p/4)*m+1/4,d*(p/2)*m+1/2)}else{const m=l===0&&d===0?1:Math.acos(-c)/Math.sqrt(l*l+d*d)*(2/Math.PI);n.setXY(o,-l*(p/4)*m+3/4,d*(p/2)*m+1/2)}}e.rotateX(-Math.PI/2),e.rotateY(Math.PI);const r=new Ts({depthTest:!1,depthWrite:!1});return new vn(e,r)}};yp.id="dual-fisheye";yp.VERSION="5.14.0";var $i=class Mp{constructor(e,n){this.parent=e,this.children=[],this.state={visible:!0},this.viewer=e instanceof Mp?e.viewer:e,this.container=document.createElement(n.tagName??"div"),this.container.className=n.className||"",this.parent.children.push(this),this.parent.container.appendChild(this.container)}destroy(){this.parent.container.removeChild(this.container);const e=this.parent.children.indexOf(this);e!==-1&&this.parent.children.splice(e,1),this.children.slice().forEach(n=>n.destroy()),this.children.length=0}toggle(e=!this.isVisible()){e?this.show():this.hide()}hide(e){this.container.style.display="none",this.state.visible=!1}show(e){this.container.style.display="",this.state.visible=!0}isVisible(){return this.state.visible}},Rw=ja({id:null,tagName:null,className:null,title:null,hoverScale:!1,collapsable:!1,tabbable:!0,icon:null,iconActive:null}),Kt=class extends $i{constructor(t,e){super(t,{tagName:e.tagName,className:`psv-button ${e.hoverScale?"psv-button--hover-scale":""} ${e.className||""}`}),this.state={visible:!0,enabled:!0,supported:!0,collapsed:!1,active:!1,width:0},this.config=Rw(e),e.id||(this.config.id=this.constructor.id),e.icon&&this.__setIcon(e.icon),this.state.width=this.container.offsetWidth,this.config.title?this.container.title=this.viewer.config.lang[this.config.title]??this.config.title:this.id&&this.id in this.viewer.config.lang&&(this.container.title=this.viewer.config.lang[this.id]),e.tabbable&&(this.container.tabIndex=0),this.container.addEventListener("click",n=>{this.state.enabled&&this.onClick(),n.stopPropagation()}),this.container.addEventListener("keydown",n=>{n.key===zt.Enter&&this.state.enabled&&(this.onClick(),n.stopPropagation())})}get id(){return this.config.id}get title(){return this.container.title}get content(){return this.container.innerHTML}get width(){return this.state.width}get collapsable(){return this.config.collapsable}show(t=!0){this.isVisible()||(this.state.visible=!0,this.state.collapsed||(this.container.style.display=""),t&&this.viewer.navbar.autoSize())}hide(t=!0){this.isVisible()&&(this.state.visible=!1,this.container.style.display="none",t&&this.viewer.navbar.autoSize())}checkSupported(){Ec(this.isSupported(),(t,e)=>{this.state&&(this.state.supported=t,e?t||this.hide():this.toggle(t))})}autoSize(){}isSupported(){return!0}toggleActive(t=!this.state.active){t!==this.state.active&&(this.state.active=t,$a(this.container,"psv-button--active",this.state.active),this.config.iconActive&&this.__setIcon(this.state.active?this.config.iconActive:this.config.icon))}disable(){this.container.classList.add("psv-button--disabled"),this.state.enabled=!1}enable(){this.container.classList.remove("psv-button--disabled"),this.state.enabled=!0}collapse(){this.state.collapsed=!0,this.container.style.display="none"}uncollapse(){this.state.collapsed=!1,this.state.visible&&(this.container.style.display="")}__setIcon(t){this.container.innerHTML=t,_c(this.container.querySelector("svg"),"psv-button-svg")}},Pw=class extends Kt{constructor(t,e){var n,i;super(t,{id:e.id??`psvButton-${Math.random().toString(36).substring(2)}`,className:`psv-custom-button ${e.className||""}`,hoverScale:!1,collapsable:e.collapsable!==!1,tabbable:e.tabbable!==!1,title:e.title}),this.customOnClick=e.onClick,e.content&&(typeof e.content=="string"?this.container.innerHTML=e.content:(this.container.classList.add("psv-custom-button--no-padding"),e.content.style.height="100%",(i=(n=e.content).attachViewer)==null||i.call(n,this.viewer),this.container.appendChild(e.content))),this.state.width=this.container.offsetWidth,e.disabled&&this.disable(),e.visible===!1&&this.hide()}onClick(){var t;(t=this.customOnClick)==null||t.call(this,this.viewer)}},ws=class extends Kt{constructor(t){super(t,{className:"psv-description-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:Pn.info}),this.mode=0,this.viewer.addEventListener(ss.type,this),this.viewer.addEventListener(cs.type,this),this.viewer.addEventListener(vi.type,this),this.viewer.addEventListener(xi.type,this),this.viewer.addEventListener(nn.type,this)}destroy(){this.viewer.removeEventListener(ss.type,this),this.viewer.removeEventListener(cs.type,this),this.viewer.removeEventListener(vi.type,this),this.viewer.removeEventListener(xi.type,this),this.viewer.removeEventListener(nn.type,this),super.destroy()}handleEvent(t){if(t instanceof nn){t.containsOptions("description")&&this.autoSize(!0);return}if(!this.mode)return;let e=!1;t instanceof ss?e=this.mode===1:t instanceof cs?e=this.mode===1&&t.notificationId!==Vt.DESCRIPTION:t instanceof vi?e=this.mode===2:t instanceof xi&&(e=this.mode===2&&t.panelId!==Vt.DESCRIPTION),e&&(this.toggleActive(!1),this.mode=0)}onClick(){this.mode?this.__close():this.__open()}hide(t){super.hide(t),this.mode&&this.__close()}autoSize(t=!1){if(t){const e=this.viewer.navbar.getButton("caption",!1),n=e&&!e.isVisible(),i=!!this.viewer.config.description;n||i?this.show(!1):this.hide(!1)}}__close(){switch(this.mode){case 1:this.viewer.notification.hide(Vt.DESCRIPTION);break;case 2:this.viewer.panel.hide(Vt.DESCRIPTION);break}}__open(){this.toggleActive(!0),this.viewer.config.description?(this.mode=2,this.viewer.panel.show({id:Vt.DESCRIPTION,content:`${this.viewer.config.caption?`<p>${this.viewer.config.caption}</p>`:""}${this.viewer.config.description}`})):(this.mode=1,this.viewer.notification.show({id:Vt.DESCRIPTION,content:this.viewer.config.caption}))}};ws.id="description";var wp=class extends Kt{constructor(t){super(t,{tagName:"a",className:"psv-download-button",hoverScale:!0,collapsable:!0,tabbable:!0,icon:Pn.download}),this.viewer.addEventListener(nn.type,this),this.viewer.addEventListener(br.type,this)}destroy(){this.viewer.removeEventListener(nn.type,this),this.viewer.removeEventListener(br.type,this),super.destroy()}handleEvent(t){t instanceof nn?(t.containsOptions("downloadUrl")&&this.checkSupported(),t.containsOptions("downloadUrl","downloadName")&&this.__update()):t instanceof br&&this.__update()}onClick(){}checkSupported(){this.viewer.adapter.constructor.supportsDownload||this.viewer.config.downloadUrl?this.show():this.hide()}__update(){const t=this.container;t.href=this.viewer.config.downloadUrl||this.viewer.config.panorama,t.target="_blank",t.href.startsWith("data:")&&!this.viewer.config.downloadName?t.download="panorama."+t.href.substring(0,t.href.indexOf(";")).split("/").pop():t.download=this.viewer.config.downloadName||t.href.split("/").pop()}};wp.id="download";var bp=class extends Kt{constructor(t){super(t,{className:"psv-fullscreen-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:Pn.fullscreenIn,iconActive:Pn.fullscreenOut}),this.viewer.addEventListener(rs.type,this)}destroy(){this.viewer.removeEventListener(rs.type,this),super.destroy()}handleEvent(t){t instanceof rs&&this.toggleActive(t.fullscreenEnabled)}onClick(){this.viewer.toggleFullscreen()}};bp.id="fullscreen";var Lw="psvButton",Iw=(t,e)=>`
<div class="psv-panel-menu psv-panel-menu--stripped">
  <h1 class="psv-panel-menu-title">${Pn.menu} ${e}</h1>
  <ul class="psv-panel-menu-list">
    ${t.map(n=>`
    <li data-psv-button="${n.id}" class="psv-panel-menu-item" tabindex="0">
      <span class="psv-panel-menu-item-icon">${n.content}</span>
      <span class="psv-panel-menu-item-label">${n.title}</span>
    </li>
    `).join("")}
  </ul>
</div>
`,va=class extends Kt{constructor(t){super(t,{className:"psv-menu-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:Pn.menu}),this.viewer.addEventListener(xi.type,this),this.viewer.addEventListener(vi.type,this),super.hide()}destroy(){this.viewer.removeEventListener(xi.type,this),this.viewer.removeEventListener(vi.type,this),super.destroy()}handleEvent(t){t instanceof xi?this.toggleActive(t.panelId===Vt.MENU):t instanceof vi&&this.toggleActive(!1)}onClick(){this.state.active?this.__hideMenu():this.__showMenu()}hide(t){super.hide(t),this.__hideMenu()}show(t){super.show(t),this.state.active&&this.__showMenu()}__showMenu(){this.viewer.panel.show({id:Vt.MENU,content:Iw(this.viewer.navbar.collapsed,this.viewer.config.lang.menu),noMargin:!0,clickHandler:t=>{const e=t?Au(t,".psv-panel-menu-item"):void 0,n=e?e.dataset[Lw]:void 0;n&&(this.viewer.navbar.getButton(n).onClick(),this.__hideMenu())}})}__hideMenu(){this.viewer.panel.hide(Vt.MENU)}};va.id="menu";function Nw(t){let e=0;switch(t){case 0:e=90;break;case 1:e=-90;break;case 3:e=180;break;default:e=0;break}return Pn.arrow.replace("rotate(0",`rotate(${e}`)}var Ps=class extends Kt{constructor(t,e){super(t,{className:"psv-move-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:Nw(e)}),this.direction=e,this.handler=new Za,this.container.addEventListener("mousedown",this),this.container.addEventListener("keydown",this),this.container.addEventListener("keyup",this),this.viewer.container.addEventListener("mouseup",this),this.viewer.container.addEventListener("touchend",this)}destroy(){this.__onMouseUp(),this.viewer.container.removeEventListener("mouseup",this),this.viewer.container.removeEventListener("touchend",this),super.destroy()}handleEvent(t){switch(t.type){case"mousedown":this.__onMouseDown();break;case"mouseup":this.__onMouseUp();break;case"touchend":this.__onMouseUp();break;case"keydown":t.key===zt.Enter&&this.__onMouseDown();break;case"keyup":t.key===zt.Enter&&this.__onMouseUp();break}}onClick(){}isSupported(){return qa(Zt.isTouchEnabled)}__onMouseDown(){if(!this.state.enabled)return;const t={};switch(this.direction){case 0:t.pitch=!1;break;case 1:t.pitch=!0;break;case 3:t.yaw=!1;break;default:t.yaw=!0;break}this.viewer.stopAll(),this.viewer.dynamics.position.roll(t),this.handler.down()}__onMouseUp(){this.state.enabled&&this.handler.up(()=>{this.viewer.dynamics.position.stop(),this.viewer.resetIdleTimer()})}};Ps.groupId="move";var Sp=class extends Ps{constructor(t){super(t,1)}};Sp.id="moveDown";var Tp=class extends Ps{constructor(t){super(t,2)}};Tp.id="moveLeft";var Ap=class extends Ps{constructor(t){super(t,3)}};Ap.id="moveRight";var Cp=class extends Ps{constructor(t){super(t,0)}};Cp.id="moveUp";var Ac=class extends Kt{constructor(t,e,n){super(t,{className:"psv-zoom-button",hoverScale:!0,collapsable:!1,tabbable:!0,icon:e}),this.direction=n,this.handler=new Za,this.container.addEventListener("mousedown",this),this.container.addEventListener("keydown",this),this.container.addEventListener("keyup",this),this.viewer.container.addEventListener("mouseup",this),this.viewer.container.addEventListener("touchend",this)}destroy(){this.__onMouseUp(),this.viewer.container.removeEventListener("mouseup",this),this.viewer.container.removeEventListener("touchend",this),super.destroy()}handleEvent(t){switch(t.type){case"mousedown":this.__onMouseDown();break;case"mouseup":this.__onMouseUp();break;case"touchend":this.__onMouseUp();break;case"keydown":t.key===zt.Enter&&this.__onMouseDown();break;case"keyup":t.key===zt.Enter&&this.__onMouseUp();break}}onClick(){}isSupported(){return qa(Zt.isTouchEnabled)}__onMouseDown(){this.state.enabled&&(this.viewer.dynamics.zoom.roll(this.direction===1),this.handler.down())}__onMouseUp(){this.state.enabled&&this.handler.up(()=>this.viewer.dynamics.zoom.stop())}};Ac.groupId="zoom";var Rp=class extends Ac{constructor(t){super(t,Pn.zoomIn,0)}};Rp.id="zoomIn";var Pp=class extends Ac{constructor(t){super(t,Pn.zoomOut,1)}};Pp.id="zoomOut";var Cc=class extends Kt{constructor(t){super(t,{className:"psv-zoom-range",hoverScale:!1,collapsable:!1,tabbable:!1}),this.zoomRange=document.createElement("div"),this.zoomRange.className="psv-zoom-range-line",this.container.appendChild(this.zoomRange),this.zoomValue=document.createElement("div"),this.zoomValue.className="psv-zoom-range-handle",this.zoomRange.appendChild(this.zoomValue),this.slider=new $u(this.container,"HORIZONTAL",e=>this.__onSliderUpdate(e)),this.mediaMinWidth=parseInt(kn(this.container,"max-width"),10),this.viewer.addEventListener(Qn.type,this),this.viewer.state.ready?this.__moveZoomValue(this.viewer.getZoomLevel()):this.viewer.addEventListener(ls.type,this)}destroy(){this.slider.destroy(),this.viewer.removeEventListener(Qn.type,this),this.viewer.removeEventListener(ls.type,this),super.destroy()}handleEvent(t){t instanceof Qn?this.__moveZoomValue(t.zoomLevel):t instanceof ls&&this.__moveZoomValue(this.viewer.getZoomLevel())}onClick(){}isSupported(){return qa(Zt.isTouchEnabled)}autoSize(){this.state.supported&&(this.viewer.state.size.width<=this.mediaMinWidth&&this.state.visible?this.hide(!1):this.viewer.state.size.width>this.mediaMinWidth&&!this.state.visible&&this.show(!1))}__moveZoomValue(t){this.zoomValue.style.left=t/100*this.zoomRange.offsetWidth-this.zoomValue.offsetWidth/2+"px"}__onSliderUpdate(t){t.mousedown&&this.viewer.zoom(t.value*100)}};Cc.id="zoomRange";Cc.groupId="zoom";var Lp=class extends qu{constructor(t){super(),this.viewer=t}init(){}destroy(){}},Ip=class extends Lp{constructor(t,e){super(t),this.config=this.constructor.configParser(e)}setOption(t,e){this.setOptions({[t]:e})}setOptions(t){const e={...this.config,...t},n=this.constructor,i=n.configParser,r=n.readonlyOptions,s=n.id;for(let[a,o]of Object.entries(t)){if(!(a in i.defaults)){Gt(`${s}: Unknown option "${a}"`);continue}if(r.includes(a)){Gt(`${s}: Option "${a}" cannot be updated`);continue}a in i.parsers&&(o=i.parsers[a](o,{rawConfig:e,defValue:i.defaults[a]})),this.config[a]=o}}};Ip.readonlyOptions=[];function Vl(t){if(t){for(const[,e]of[["_",t],...Object.entries(t)])if(e.prototype instanceof Lp)return bc(e.id,e.VERSION,"5.14.0"),e}return null}var ti={panorama:null,container:null,adapter:[xp,null],plugins:[],caption:null,description:null,downloadUrl:null,downloadName:null,loadingImg:null,loadingTxt:"",size:null,fisheye:0,minFov:30,maxFov:90,defaultZoomLvl:50,defaultYaw:0,defaultPitch:0,sphereCorrection:null,moveSpeed:1,zoomSpeed:1,moveInertia:.8,mousewheel:!0,mousemove:!0,mousewheelCtrlKey:!1,touchmoveTwoFingers:!1,panoData:null,requestHeaders:null,canvasBackground:"#000",defaultTransition:{speed:1500,rotation:!0,effect:"fade"},rendererParameters:{alpha:!0,antialias:!0},withCredentials:()=>!1,navbar:["zoom","move","download","description","caption","fullscreen"],lang:{zoom:"Zoom",zoomOut:"Zoom out",zoomIn:"Zoom in",moveUp:"Move up",moveDown:"Move down",moveLeft:"Move left",moveRight:"Move right",description:"Description",download:"Download",fullscreen:"Fullscreen",loading:"Loading...",menu:"Menu",close:"Close",twoFingers:"Use two fingers to navigate",ctrlZoom:"Use ctrl + scroll to zoom the image",loadError:"The panorama cannot be loaded",webglError:"Your browser does not seem to support WebGL"},keyboard:"fullscreen",keyboardActions:{[zt.ArrowUp]:"ROTATE_UP",[zt.ArrowDown]:"ROTATE_DOWN",[zt.ArrowRight]:"ROTATE_RIGHT",[zt.ArrowLeft]:"ROTATE_LEFT",[zt.PageUp]:"ZOOM_IN",[zt.PageDown]:"ZOOM_OUT",[zt.Plus]:"ZOOM_IN",[zt.Minus]:"ZOOM_OUT"}},Qh={panorama:"Use setPanorama method to change the panorama",panoData:"Use setPanorama method to change the panorama",container:"Cannot change viewer container",adapter:"Cannot change adapter",plugins:"Cannot change plugins"},Gl={container:t=>{if(!t)throw new Ye("No value given for container.");return t},adapter:(t,{defValue:e})=>{if(t?Array.isArray(t)?t=[Jh(t[0]),t[1]]:t=[Jh(t),null]:t=e,!t[0])throw new Ye("An undefined value was given for adapter.");if(!t[0].id)throw new Ye("Adapter has no id.");return t},defaultYaw:t=>Dn(t),defaultPitch:t=>Dn(t,!0),defaultZoomLvl:t=>ft.clamp(t,0,100),minFov:(t,{rawConfig:e})=>(e.maxFov<t&&(Gt("maxFov cannot be lower than minFov"),t=e.maxFov),ft.clamp(t,1,179)),maxFov:(t,{rawConfig:e})=>(t<e.minFov&&(t=e.minFov),ft.clamp(t,1,179)),moveInertia:(t,{defValue:e})=>t===!0?e:t===!1?0:t,lang:t=>({...ti.lang,...t}),fisheye:t=>t===!0?1:t===!1?0:t,requestHeaders:t=>t&&typeof t=="object"?()=>t:typeof t=="function"?t:null,withCredentials:t=>typeof t=="boolean"?()=>t:typeof t=="function"?t:()=>!1,defaultTransition:(t,{defValue:e})=>t===null||t.speed===0?null:{...e,...t},rendererParameters:(t,{defValue:e})=>({...t,...e}),plugins:t=>t.map((e,n)=>{if(Array.isArray(e)?e=[Vl(e[0]),e[1]]:e=[Vl(e),null],!e[0])throw new Ye(`An undefined value was given for plugin ${n}.`);if(!e[0].id)throw new Ye(`Plugin ${n} has no id.`);return e}),navbar:t=>t===!1?null:t===!0?Ya(ti.navbar):typeof t=="string"?t.split(/[ ,]/):t},Dw=ja(ti,Gl),yr=class extends Kt{constructor(t){super(t,{className:"psv-caption",hoverScale:!1,collapsable:!1,tabbable:!0}),this.contentWidth=0,this.state.width=0,this.contentElt=document.createElement("div"),this.contentElt.className="psv-caption-content",this.container.appendChild(this.contentElt),this.setCaption(this.viewer.config.caption)}hide(){this.contentElt.style.display="none",this.state.visible=!1}show(){this.contentElt.style.display="",this.state.visible=!0}onClick(){}setCaption(t){this.show(),this.contentElt.innerHTML=t??"",this.contentElt.innerHTML?this.contentWidth=this.contentElt.offsetWidth:this.contentWidth=0,this.autoSize()}autoSize(){this.toggle(this.container.offsetWidth>=this.contentWidth),this.__refreshButton()}__refreshButton(){var t;(t=this.viewer.navbar.getButton(ws.id,!1))==null||t.autoSize(!0)}};yr.id="caption";var Wl={},La={};function Rc(t,e){if(!t.id)throw new Ye("Button id is required");if(Wl[t.id]=t,t.groupId&&(La[t.groupId]=La[t.groupId]||[]).push(t),e){const n=ti.navbar;switch(e){case"start":n.unshift(t.id);break;case"end":n.push(t.id);break;default:{const[i,r]=e.split(":"),s=n.indexOf(i);if(!i||!r||s===-1)throw new Ye(`Invalid defaultPosition ${e}`);n.splice(s+(r==="right"?1:0),0,t.id)}}}}[Pp,Cc,Rp,ws,yr,wp,bp,Tp,Ap,Cp,Sp].forEach(t=>Rc(t));var Uw=class extends $i{constructor(t){super(t,{className:`psv-navbar ${Rs}`}),this.collapsed=[],this.state.visible=!1}show(){this.viewer.container.classList.add("psv--has-navbar"),this.container.classList.add("psv-navbar--open"),this.state.visible=!0}hide(){this.viewer.container.classList.remove("psv--has-navbar"),this.container.classList.remove("psv-navbar--open"),this.state.visible=!1}setButtons(t){this.children.slice().forEach(e=>e.destroy()),this.children.length=0,t.indexOf(yr.id)!==-1&&t.indexOf(ws.id)===-1&&t.splice(t.indexOf(yr.id),0,ws.id),t.forEach(e=>{typeof e=="object"?new Pw(this,e):Wl[e]?new Wl[e](this):La[e]?La[e].forEach(n=>{new n(this)}):Gt(`Unknown button ${e}`)}),new va(this),this.children.forEach(e=>{e instanceof Kt&&e.checkSupported()}),this.autoSize()}setCaption(t){this.children.some(e=>e instanceof yr?(e.setCaption(t),!0):!1)}getButton(t,e=!0){const n=this.children.find(i=>i instanceof Kt&&i.id===t);return!n&&e&&Gt(`button "${t}" not found in the navbar`),n}focusButton(t){var e,n;this.isVisible()&&((n=((e=this.getButton(t,!1))==null?void 0:e.container)||this.container.firstElementChild)==null||n.focus())}autoSize(){var i;this.children.forEach(r=>{r instanceof Kt&&r.autoSize()});const t=this.container.offsetWidth;let e=0;const n=[];this.children.forEach(r=>{r.isVisible()&&r instanceof Kt&&(e+=r.width,r.collapsable&&n.push(r))}),e!==0&&(t<e&&n.length>0?(n.forEach(r=>r.collapse()),this.collapsed=n,this.getButton(va.id).show(!1)):t>=e&&this.collapsed.length>0&&(this.collapsed.forEach(r=>r.uncollapse()),this.collapsed=[],this.getButton(va.id).hide(!1)),(i=this.getButton(yr.id,!1))==null||i.autoSize())}};gi.enabled=!1;var pr={enabled:!0,maxItems:10,ttl:10*60,items:{},purgeInterval:null,init(){gi.enabled&&(Gt("ThreeJS cache should be disabled"),gi.enabled=!1),!this.purgeInterval&&this.enabled&&(this.purgeInterval=setInterval(()=>this.purge(),60*1e3))},add(t,e,n){this.enabled&&e&&(this.items[e]=this.items[e]??{files:{},lastAccess:null},this.items[e].files[t]=n,this.items[e].lastAccess=Date.now())},get(t,e){if(this.enabled&&e&&this.items[e])return this.items[e].lastAccess=Date.now(),this.items[e].files[t]},remove(t,e){this.enabled&&e&&this.items[e]&&(delete this.items[e].files[t],Object.keys(this.items[e].files).length===0&&delete this.items[e])},purge(){Object.entries(this.items).sort(([,t],[,e])=>e.lastAccess-t.lastAccess).forEach(([t,{lastAccess:e}],n)=>{n>0&&(Date.now()-e>=this.ttl*1e3||n>=this.maxItems)&&delete this.items[t]})}},Ow=class extends $i{constructor(t){super(t,{className:"psv-loader-container"}),this.loader=document.createElement("div"),this.loader.className="psv-loader",this.container.appendChild(this.loader),this.size=this.loader.offsetWidth,this.canvas=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.canvas.setAttribute("class","psv-loader-canvas"),this.canvas.setAttribute("viewBox",`0 0 ${this.size} ${this.size}`),this.loader.appendChild(this.canvas),this.textColor=kn(this.loader,"color"),this.color=kn(this.canvas,"color"),this.border=parseInt(kn(this.loader,"--psv-loader-border"),10),this.thickness=parseInt(kn(this.loader,"--psv-loader-tickness"),10);const e=this.size/2;this.canvas.innerHTML=`
            <circle cx="${e}" cy="${e}" r="${e}" fill="${this.color}"/>
            <path d="" fill="none" stroke="${this.textColor}" stroke-width="${this.thickness}" stroke-linecap="round"/>
        `,this.viewer.addEventListener(nn.type,this),this.__updateContent(),this.hide()}destroy(){this.viewer.removeEventListener(nn.type,this),super.destroy()}handleEvent(t){t instanceof nn&&t.containsOptions("loadingImg","loadingTxt","lang")&&this.__updateContent()}setProgress(t){this.container.classList.remove("psv-loader--undefined");const e=ft.clamp(t,0,99.999)/100*Math.PI*2,n=this.size/2,i=n,r=this.thickness/2+this.border,s=(this.size-this.thickness)/2-this.border,a=Math.sin(e)*s+n,o=-Math.cos(e)*s+n,l=t>50?"1":"0";this.canvas.querySelector("path").setAttributeNS(null,"d",`M ${i} ${r} A ${s} ${s} 0 ${l} 1 ${a} ${o}`)}showUndefined(){this.show(),this.setProgress(25),this.container.classList.add("psv-loader--undefined")}__updateContent(){const t=this.loader.querySelector(".psv-loader-image, .psv-loader-text");t&&this.loader.removeChild(t);let e;if(this.viewer.config.loadingImg?(e=document.createElement("img"),e.className="psv-loader-image",e.src=this.viewer.config.loadingImg):this.viewer.config.loadingTxt!==null&&(e=document.createElement("div"),e.className="psv-loader-text",e.innerHTML=this.viewer.config.loadingTxt||this.viewer.config.lang.loading),e){const n=Math.round(Math.sqrt(2*Math.pow(this.size/2-this.thickness/2-this.border,2)));e.style.maxWidth=n+"px",e.style.maxHeight=n+"px",this.loader.appendChild(e)}}},Fw=class extends $i{constructor(t){super(t,{className:"psv-notification"}),this.state={visible:!1,contentId:null,timeout:null},this.content=document.createElement("div"),this.content.className="psv-notification-content",this.container.appendChild(this.content),this.content.addEventListener("click",()=>this.hide())}isVisible(t){return this.state.visible&&(!t||!this.state.contentId||this.state.contentId===t)}toggle(){throw new Ye("Notification cannot be toggled")}show(t){this.state.timeout&&(clearTimeout(this.state.timeout),this.state.timeout=null),typeof t=="string"&&(t={content:t}),this.state.contentId=t.id||null,this.content.innerHTML=t.content,this.container.classList.add("psv-notification--visible"),this.state.visible=!0,this.viewer.dispatchEvent(new cs(this.state.contentId)),t.timeout&&(this.state.timeout=setTimeout(()=>this.hide(this.state.contentId),t.timeout))}hide(t){if(this.isVisible(t)){const e=this.state.contentId;this.container.classList.remove("psv-notification--visible"),this.state.visible=!1,this.state.contentId=null,this.viewer.dispatchEvent(new ss(e))}}},kw=class extends $i{constructor(t){super(t,{className:`psv-overlay ${Rs}`}),this.state={visible:!1,contentId:null,dismissible:!0},this.image=document.createElement("div"),this.image.className="psv-overlay-image",this.container.appendChild(this.image),this.title=document.createElement("div"),this.title.className="psv-overlay-title",this.container.appendChild(this.title),this.text=document.createElement("div"),this.text.className="psv-overlay-text",this.container.appendChild(this.text),this.container.addEventListener("click",this),this.viewer.addEventListener(_i.type,this),super.hide()}destroy(){this.viewer.removeEventListener(_i.type,this),super.destroy()}handleEvent(t){t.type==="click"?this.isVisible()&&this.state.dismissible&&(this.hide(),t.stopPropagation()):t instanceof _i&&this.isVisible()&&this.state.dismissible&&t.matches(zt.Escape)&&(this.hide(),t.preventDefault())}isVisible(t){return this.state.visible&&(!t||!this.state.contentId||this.state.contentId===t)}toggle(){throw new Ye("Overlay cannot be toggled")}show(t){typeof t=="string"&&(t={title:t}),this.state.contentId=t.id||null,this.state.dismissible=t.dismissible!==!1,this.image.innerHTML=t.image||"",this.title.innerHTML=t.title||"",this.text.innerHTML=t.text||"",super.show(),this.viewer.dispatchEvent(new Jf(this.state.contentId))}hide(t){if(this.isVisible(t)){const e=this.state.contentId;super.hide(),this.state.contentId=null,this.viewer.dispatchEvent(new vf(e))}}},zw=200,Oo="psv-panel-content--no-interaction",Bw=class extends $i{constructor(t){super(t,{className:`psv-panel ${Rs}`}),this.state={visible:!1,contentId:null,mouseX:0,mouseY:0,mousedown:!1,clickHandler:null,keyHandler:null,width:{}};const e=document.createElement("div");e.className="psv-panel-resizer",this.container.appendChild(e);const n=document.createElement("div");n.className="psv-panel-close-button",n.innerHTML=Pn.close,n.title=t.config.lang.close,this.container.appendChild(n),this.content=document.createElement("div"),this.content.className="psv-panel-content",this.container.appendChild(this.content),n.addEventListener("click",()=>this.hide()),e.addEventListener("mousedown",this),e.addEventListener("touchstart",this),this.viewer.container.addEventListener("mouseup",this),this.viewer.container.addEventListener("touchend",this),this.viewer.container.addEventListener("mousemove",this),this.viewer.container.addEventListener("touchmove",this),this.viewer.addEventListener(_i.type,this)}destroy(){this.viewer.removeEventListener(_i.type,this),this.viewer.container.removeEventListener("mousemove",this),this.viewer.container.removeEventListener("touchmove",this),this.viewer.container.removeEventListener("mouseup",this),this.viewer.container.removeEventListener("touchend",this),super.destroy()}handleEvent(t){switch(t.type){case"mousedown":this.__onMouseDown(t);break;case"touchstart":this.__onTouchStart(t);break;case"mousemove":this.__onMouseMove(t);break;case"touchmove":this.__onTouchMove(t);break;case"mouseup":this.__onMouseUp(t);break;case"touchend":this.__onTouchEnd(t);break;case _i.type:this.__onKeyPress(t);break}}isVisible(t){return this.state.visible&&(!t||!this.state.contentId||this.state.contentId===t)}toggle(){throw new Ye("Panel cannot be toggled")}show(t){typeof t=="string"&&(t={content:t});const e=this.isVisible(t.id);this.state.contentId=t.id||null,this.state.visible=!0,this.state.clickHandler&&(this.content.removeEventListener("click",this.state.clickHandler),this.content.removeEventListener("keydown",this.state.keyHandler),this.state.clickHandler=null,this.state.keyHandler=null),t.id&&this.state.width[t.id]?this.container.style.width=this.state.width[t.id]:t.width?this.container.style.width=t.width:this.container.style.width=null,this.content.innerHTML=t.content,this.content.scrollTop=0,this.container.classList.add("psv-panel--open"),$a(this.content,"psv-panel-content--no-margin",t.noMargin===!0),t.clickHandler&&(this.state.clickHandler=n=>{t.clickHandler(Ta(n))},this.state.keyHandler=n=>{n.key===zt.Enter&&t.clickHandler(Ta(n))},this.content.addEventListener("click",this.state.clickHandler),this.content.addEventListener("keydown",this.state.keyHandler),e||setTimeout(()=>{var n;(n=this.content.querySelector("a,button,[tabindex]"))==null||n.focus()},300)),this.viewer.dispatchEvent(new xi(this.state.contentId))}hide(t){if(this.isVisible(t)){const e=this.state.contentId;this.state.visible=!1,this.state.contentId=null,this.content.innerHTML=null,this.container.classList.remove("psv-panel--open"),this.state.clickHandler&&(this.content.removeEventListener("click",this.state.clickHandler),this.content.removeEventListener("keydown",this.state.keyHandler),this.state.clickHandler=null,this.state.keyHandler=null),this.viewer.dispatchEvent(new vi(e))}}__onMouseDown(t){t.stopPropagation(),this.__startResize(t.clientX,t.clientY)}__onTouchStart(t){if(t.stopPropagation(),t.touches.length===1){const e=t.touches[0];this.__startResize(e.clientX,e.clientY)}}__onMouseUp(t){this.state.mousedown&&(t.stopPropagation(),this.state.mousedown=!1,this.content.classList.remove(Oo))}__onTouchEnd(t){this.state.mousedown&&(t.stopPropagation(),t.touches.length===0&&(this.state.mousedown=!1,this.content.classList.remove(Oo)))}__onMouseMove(t){this.state.mousedown&&(t.stopPropagation(),this.__resize(t.clientX,t.clientY))}__onTouchMove(t){if(this.state.mousedown){const e=t.touches[0];this.__resize(e.clientX,e.clientY)}}__onKeyPress(t){this.isVisible()&&t.matches(zt.Escape)&&(this.hide(),t.preventDefault())}__startResize(t,e){this.state.mouseX=t,this.state.mouseY=e,this.state.mousedown=!0,this.content.classList.add(Oo)}__resize(t,e){const n=t,i=e,r=Math.max(zw,this.container.offsetWidth-(n-this.state.mouseX))+"px";this.state.contentId&&(this.state.width[this.state.contentId]=r),this.container.style.width=r,this.state.mouseX=n,this.state.mouseY=i}},Hw=class extends $i{constructor(t,e){super(t,{className:"psv-tooltip"}),this.state={visible:!0,arrow:0,border:0,state:0,width:0,height:0,pos:"",config:null,data:null,hideTimeout:null},this.content=document.createElement("div"),this.content.className="psv-tooltip-content",this.container.appendChild(this.content),this.arrow=document.createElement("div"),this.arrow.className="psv-tooltip-arrow",this.container.appendChild(this.arrow),this.container.addEventListener("transitionend",this),this.container.addEventListener("touchdown",n=>n.stopPropagation()),this.container.addEventListener("mousedown",n=>n.stopPropagation()),this.container.style.top="-1000px",this.container.style.left="-1000px",this.show(e)}handleEvent(t){t.type==="transitionend"&&this.__onTransitionEnd(t)}destroy(){clearTimeout(this.state.hideTimeout),delete this.state.data,super.destroy()}toggle(){throw new Ye("Tooltip cannot be toggled")}show(t){if(this.state.state!==0)throw new Ye("Initialized tooltip cannot be re-initialized");t.className&&_c(this.container,t.className),t.style&&Object.assign(this.container.style,t.style),this.state.state=3,this.update(t.content,t),this.state.data=t.data,this.state.state=1,this.viewer.dispatchEvent(new ip(this,this.state.data)),this.__waitImages()}update(t,e){this.content.innerHTML=t;const n=this.container.getBoundingClientRect();this.state.width=n.right-n.left,this.state.height=n.bottom-n.top,this.state.arrow=parseInt(kn(this.arrow,"border-top-width"),10),this.state.border=parseInt(kn(this.container,"border-top-left-radius"),10),this.move(e??this.state.config),this.__waitImages()}move(t){var o;if(this.state.state!==1&&this.state.state!==3)throw new Ye("Uninitialized tooltip cannot be moved");t.box=t.box??((o=this.state.config)==null?void 0:o.box)??{width:0,height:0},this.state.config=t;const e=this.container,n=this.arrow,i={posClass:zu(t.position,{allowCenter:!1,cssOrder:!1})||["top","center"],width:this.state.width,height:this.state.height,top:0,left:0,arrowTop:0,arrowLeft:0};this.__computeTooltipPosition(i,t);let r=null,s=null;if(i.top<0?r="bottom":i.top+i.height>this.viewer.state.size.height&&(r="top"),i.left<0?s="right":i.left+i.width>this.viewer.state.size.width&&(s="left"),s||r){const l=wc(i.posClass);r&&(i.posClass[l?0:1]=r),s&&(i.posClass[l?1:0]=s),this.__computeTooltipPosition(i,t)}e.style.top=i.top+"px",e.style.left=i.left+"px",n.style.top=i.arrowTop+"px",n.style.left=i.arrowLeft+"px";const a=i.posClass.join("-");a!==this.state.pos&&(e.classList.remove(`psv-tooltip--${this.state.pos}`),this.state.pos=a,e.classList.add(`psv-tooltip--${this.state.pos}`))}hide(){this.container.classList.remove("psv-tooltip--visible"),this.state.state=2,this.viewer.dispatchEvent(new Mf(this.state.data));const t=parseFloat(kn(this.container,"transition-duration"));this.state.hideTimeout=setTimeout(()=>{this.destroy()},t*2)}__onTransitionEnd(t){if(t.propertyName==="transform")switch(this.state.state){case 1:this.container.classList.add("psv-tooltip--visible"),this.state.state=3;break;case 2:this.state.state=0,this.destroy();break}}__computeTooltipPosition(t,e){const n=this.state.arrow,i=e.top,r=t.height,s=e.left,a=t.width,o=n+this.state.border,l=e.box.width/2+n*2,c=e.box.height/2+n*2;switch(t.posClass.join("-")){case"top-left":t.top=i-c-r,t.left=s+o-a,t.arrowTop=r,t.arrowLeft=a-o-n;break;case"top-center":t.top=i-c-r,t.left=s-a/2,t.arrowTop=r,t.arrowLeft=a/2-n;break;case"top-right":t.top=i-c-r,t.left=s-o,t.arrowTop=r,t.arrowLeft=n;break;case"bottom-left":t.top=i+c,t.left=s+o-a,t.arrowTop=-n*2,t.arrowLeft=a-o-n;break;case"bottom-center":t.top=i+c,t.left=s-a/2,t.arrowTop=-n*2,t.arrowLeft=a/2-n;break;case"bottom-right":t.top=i+c,t.left=s-o,t.arrowTop=-n*2,t.arrowLeft=n;break;case"left-top":t.top=i+o-r,t.left=s-l-a,t.arrowTop=r-o-n,t.arrowLeft=a;break;case"center-left":t.top=i-r/2,t.left=s-l-a,t.arrowTop=r/2-n,t.arrowLeft=a;break;case"left-bottom":t.top=i-o,t.left=s-l-a,t.arrowTop=n,t.arrowLeft=a;break;case"right-top":t.top=i+o-r,t.left=s+l,t.arrowTop=r-o-n,t.arrowLeft=-n*2;break;case"center-right":t.top=i-r/2,t.left=s+l,t.arrowTop=r/2-n,t.arrowLeft=-n*2;break;case"right-bottom":t.top=i-o,t.left=s+l,t.arrowTop=n,t.arrowLeft=-n*2;break}}__waitImages(){const t=this.content.querySelectorAll("img");if(t.length>0){const e=[];t.forEach(n=>{n.complete||e.push(new Promise(i=>{n.onload=i,n.onerror=i}))}),e.length&&Promise.all(e).then(()=>{if(this.state.state===1||this.state.state===3){const n=this.container.getBoundingClientRect();this.state.width=n.right-n.left,this.state.height=n.bottom-n.top,this.move(this.state.config)}})}}},Vw=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="15 15 70 70"><path fill="currentColor" d="M50,16.2c-18.6,0-33.8,15.1-33.8,33.8S31.4,83.7,50,83.7S83.8,68.6,83.8,50S68.6,16.2,50,16.2z M50,80.2c-16.7,0-30.2-13.6-30.2-30.2S33.3,19.7,50,19.7S80.3,33.3,80.3,50S66.7,80.2,50,80.2z"/><rect fill="currentColor" x="48" y="31.7" width="4" height="28"/><rect fill="currentColor" x="48" y="63.2" width="4" height="5"/><!--Created by Shastry from the Noun Project--></svg>
`,Ls=class{constructor(t){this.viewer=t,this.config=t.config,this.state=t.state}destroy(){}},bn=new j,na=new Hn(0,0,0,"ZXY"),Gw=class extends Ls{constructor(t){super(t)}fovToZoomLevel(t){const e=Math.round((t-this.config.minFov)/(this.config.maxFov-this.config.minFov)*100);return ft.clamp(e-2*(e-50),0,100)}zoomLevelToFov(t){return this.config.maxFov+t/100*(this.config.minFov-this.config.maxFov)}vFovToHFov(t){return ft.radToDeg(2*Math.atan(Math.tan(ft.degToRad(t)/2)*this.state.aspect))}hFovToVFov(t){return ft.radToDeg(2*Math.atan(Math.tan(ft.degToRad(t)/2)/this.state.aspect))}getAnimationProperties(t,e,n){const i=!Bt(e),r=!Bt(n),s={};let a=null;if(i){const o=this.viewer.getPosition(),l=bu(o.yaw,e.yaw);s.yaw={start:o.yaw,end:o.yaw+l},s.pitch={start:o.pitch,end:e.pitch},a=kl(t,Su(o,e))}if(r){const o=this.viewer.getZoomLevel(),l=Math.abs(n-o);s.zoom={start:o,end:n},a===null&&(a=kl(t,Math.PI/4*l/100))}return a===null?typeof t=="number"?a=t:a=Ul:a=Math.max(Ul,a),{duration:a,properties:s}}getTransitionOptions(t){let e;const n=this.config.defaultTransition??ti.defaultTransition;return t.transition===!1||t.transition===null?e=null:t.transition===!0?e={...n}:typeof t.transition=="object"?e={...n,...t.transition}:e=this.config.defaultTransition,e}textureCoordsToSphericalCoords(t){var n;if(!((n=this.state.textureData)!=null&&n.panoData))throw new Ye("Current adapter does not support texture coordinates or no texture has been loaded");const e=this.viewer.adapter.textureCoordsToSphericalCoords(t,this.state.textureData.panoData);return!na.equals(this.viewer.renderer.panoramaPose)||!na.equals(this.viewer.renderer.sphereCorrection)?(this.sphericalCoordsToVector3(e,bn),bn.applyEuler(this.viewer.renderer.panoramaPose),bn.applyEuler(this.viewer.renderer.sphereCorrection),this.vector3ToSphericalCoords(bn)):e}sphericalCoordsToTextureCoords(t){var e;if(!((e=this.state.textureData)!=null&&e.panoData))throw new Ye("Current adapter does not support texture coordinates or no texture has been loaded");return(!na.equals(this.viewer.renderer.panoramaPose)||!na.equals(this.viewer.renderer.sphereCorrection))&&(this.sphericalCoordsToVector3(t,bn),Bl(bn,this.viewer.renderer.sphereCorrection),Bl(bn,this.viewer.renderer.panoramaPose),t=this.vector3ToSphericalCoords(bn)),this.viewer.adapter.sphericalCoordsToTextureCoords(t,this.state.textureData.panoData)}sphericalCoordsToVector3(t,e,n=Xi){return e||(e=new j),e.x=n*-Math.cos(t.pitch)*Math.sin(t.yaw),e.y=n*Math.sin(t.pitch),e.z=n*Math.cos(t.pitch)*Math.cos(t.yaw),e}vector3ToSphericalCoords(t){const e=Math.acos(t.y/Math.sqrt(t.x*t.x+t.y*t.y+t.z*t.z)),n=Math.atan2(t.x,t.z);return{yaw:n<0?-n:Math.PI*2-n,pitch:Math.PI/2-e}}viewerCoordsToVector3(t){const e=this.viewer.renderer.getIntersections(t).filter(n=>n.object.userData[wi]);return e.length?e[0].point:null}viewerCoordsToSphericalCoords(t){const e=this.viewerCoordsToVector3(t);return e?this.vector3ToSphericalCoords(e):null}vector3ToViewerCoords(t){const e=t.clone();return e.project(this.viewer.renderer.camera),{x:Math.round((e.x+1)/2*this.state.size.width),y:Math.round((1-e.y)/2*this.state.size.height)}}sphericalCoordsToViewerCoords(t){return this.sphericalCoordsToVector3(t,bn),this.vector3ToViewerCoords(bn)}isPointVisible(t){let e,n;if(t instanceof j)e=t,n=this.vector3ToViewerCoords(t);else if(Mc(t))e=this.sphericalCoordsToVector3(t,bn),n=this.vector3ToViewerCoords(e);else return!1;return e.dot(this.viewer.state.direction)>0&&n.x>=0&&n.x<=this.viewer.state.size.width&&n.y>=0&&n.y<=this.viewer.state.size.height}cleanPosition(t){if("yaw"in t||"pitch"in t){if(!("yaw"in t)||!("pitch"in t))throw new Ye("Position is missing 'yaw' or 'pitch'");return{yaw:Dn(t.yaw),pitch:Dn(t.pitch,!0)}}else return this.textureCoordsToSphericalCoords(t)}cleanSphereCorrection(t){return{pan:Dn((t==null?void 0:t.pan)||0),tilt:Dn((t==null?void 0:t.tilt)||0,!0),roll:Dn((t==null?void 0:t.roll)||0,!0,!1)}}cleanPanoramaPose(t){return{pan:ft.degToRad((t==null?void 0:t.poseHeading)||0),tilt:ft.degToRad((t==null?void 0:t.posePitch)||0),roll:ft.degToRad((t==null?void 0:t.poseRoll)||0)}}cleanPanoramaOptions(t,e){return e!=null&&e.isEquirectangular&&(Bt(t.zoom)&&!Bt(e.initialFov)&&(t={...t,zoom:this.fovToZoomLevel(this.hFovToVFov(e.initialFov))}),Bt(t.position)&&!Bt(e.initialHeading)&&!Bt(e.initialPitch)&&(t={...t,position:{yaw:Dn(e.initialHeading),pitch:Dn(e.initialPitch,!0)}})),t}},Ww=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M33.38 33.2a1.96 1.96 0 0 0 1.5-3.23 10.61 10.61 0 0 1 7.18-17.51c.7-.06 1.31-.49 1.61-1.12a13.02 13.02 0 0 1 11.74-7.43c7.14 0 12.96 5.8 12.96 12.9 0 3.07-1.1 6.05-3.1 8.38-.7.82-.61 2.05.21 2.76.83.7 2.07.6 2.78-.22a16.77 16.77 0 0 0 4.04-10.91C72.3 7.54 64.72 0 55.4 0a16.98 16.98 0 0 0-14.79 8.7 14.6 14.6 0 0 0-12.23 14.36c0 3.46 1.25 6.82 3.5 9.45.4.45.94.69 1.5.69m45.74 43.55a22.13 22.13 0 0 1-5.23 12.4c-4 4.55-9.53 6.86-16.42 6.86-12.6 0-20.1-10.8-20.17-10.91a1.82 1.82 0 0 0-.08-.1c-5.3-6.83-14.55-23.82-17.27-28.87-.05-.1 0-.21.02-.23a6.3 6.3 0 0 1 8.24 1.85l9.38 12.59a1.97 1.97 0 0 0 3.54-1.17V25.34a4 4 0 0 1 1.19-2.87 3.32 3.32 0 0 1 2.4-.95c1.88.05 3.4 1.82 3.4 3.94v24.32a1.96 1.96 0 0 0 3.93 0v-33.1a3.5 3.5 0 0 1 7 0v35.39a1.96 1.96 0 0 0 3.93 0v-.44c.05-2.05 1.6-3.7 3.49-3.7 1.93 0 3.5 1.7 3.5 3.82v5.63c0 .24.04.48.13.71l.1.26a1.97 1.97 0 0 0 3.76-.37c.33-1.78 1.77-3.07 3.43-3.07 1.9 0 3.45 1.67 3.5 3.74l-1.77 18.1zM77.39 51c-1.25 0-2.45.32-3.5.9v-.15c0-4.27-3.33-7.74-7.42-7.74-1.26 0-2.45.33-3.5.9V16.69a7.42 7.42 0 0 0-14.85 0v1.86a7 7 0 0 0-3.28-.94 7.21 7.21 0 0 0-5.26 2.07 7.92 7.92 0 0 0-2.38 5.67v37.9l-5.83-7.82a10.2 10.2 0 0 0-13.35-2.92 4.1 4.1 0 0 0-1.53 5.48C20 64.52 28.74 80.45 34.07 87.34c.72 1.04 9.02 12.59 23.4 12.59 7.96 0 14.66-2.84 19.38-8.2a26.06 26.06 0 0 0 6.18-14.6l1.78-18.2v-.2c0-4.26-3.32-7.73-7.42-7.73z"/><!--Created by AomAm from the Noun Project--></svg>
`,Xw=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 17 79 79"><path fill="currentColor" d="M38.1 29.27c-.24 0-.44.2-.44.45v10.7a.45.45 0 00.9 0v-10.7c0-.25-.2-.45-.45-.45zm10.2 26.66a11.54 11.54 0 01-8.48-6.14.45.45 0 10-.8.41 12.45 12.45 0 009.22 6.62.45.45 0 00.07-.9zm24.55-13.08a23.04 23.04 0 00-22.56-23v7.07l-.01.05a2.83 2.83 0 012.39 2.78v14.03l.09-.02h8.84v-9.22a.45.45 0 11.9 0v9.22h10.35v-.9zm0 27.33V44.66H62.5c-.02 2.01-.52 4-1.47 5.76a.45.45 0 01-.61.18.45.45 0 01-.19-.61 11.54 11.54 0 001.36-5.33h-8.83l-.1-.01a2.83 2.83 0 01-2.83 2.84h-.04-.04a2.83 2.83 0 01-2.83-2.83v-14.9a2.82 2.82 0 012.47-2.8v-7.11a23.04 23.04 0 00-22.57 23v.91h14.72V29.88a8.2 8.2 0 015.02-7.57c.22-.1.5.01.59.24.1.23-.01.5-.24.6a7.3 7.3 0 00-4.47 6.73v13.88h3.9a.45.45 0 110 .9h-3.9v.15a7.32 7.32 0 0011.23 6.17.45.45 0 01.49.76 8.22 8.22 0 01-12.62-6.93v-.15H26.82v25.52a23.04 23.04 0 0023.01 23.01 23.04 23.04 0 0023.02-23.01zm1.8-27.33v27.33A24.85 24.85 0 0149.84 95a24.85 24.85 0 01-24.82-24.82V42.85a24.85 24.85 0 0124.82-24.82 24.85 24.85 0 0124.83 24.82zM57.98 29.88v9.36a.45.45 0 11-.9 0v-9.36a7.28 7.28 0 00-3.4-6.17.45.45 0 01.49-.76 8.18 8.18 0 013.8 6.93z"/><!-- Created by Icon Island from the Noun Project --></svg>
`,Qa=class Np{constructor(){this.$=Np.IDLE}is(...e){return e.some(n=>this.$&n)}set(e){this.$=e}add(e){this.$|=e}remove(e){this.$&=~e}};Qa.IDLE=0;Qa.CLICK=1;Qa.MOVING=2;var It=Qa,$w=class extends Ls{constructor(t){super(t),this.data={startMouseX:0,startMouseY:0,mouseX:0,mouseY:0,pinchDist:0,moveDelta:{yaw:0,pitch:0,zoom:0},accumulatorFactor:0,ctrlKeyDown:!1,dblclickData:null,dblclickTimeout:null,longtouchTimeout:null,twofingersTimeout:null,ctrlZoomTimeout:null},this.step=new It,this.keyHandler=new Za,this.resizeObserver=new ResizeObserver(Nu(()=>this.viewer.autoSize(),50)),this.moveThreshold=gu*Zt.pixelRatio}init(){window.addEventListener("keydown",this,{passive:!1}),window.addEventListener("keyup",this),this.viewer.container.addEventListener("mousedown",this),window.addEventListener("mousemove",this,{passive:!1}),window.addEventListener("mouseup",this),this.viewer.container.addEventListener("touchstart",this,{passive:!1}),window.addEventListener("touchmove",this,{passive:!1}),window.addEventListener("touchend",this,{passive:!1}),this.viewer.container.addEventListener("wheel",this,{passive:!1}),document.addEventListener("fullscreenchange",this),this.resizeObserver.observe(this.viewer.container),this.viewer.addEventListener(is.type,this),this.viewer.addEventListener(ds.type,this)}destroy(){window.removeEventListener("keydown",this),window.removeEventListener("keyup",this),this.viewer.container.removeEventListener("mousedown",this),window.removeEventListener("mousemove",this),window.removeEventListener("mouseup",this),this.viewer.container.removeEventListener("touchstart",this),window.removeEventListener("touchmove",this),window.removeEventListener("touchend",this),this.viewer.container.removeEventListener("wheel",this),document.removeEventListener("fullscreenchange",this),this.resizeObserver.disconnect(),this.viewer.removeEventListener(is.type,this),this.viewer.removeEventListener(ds.type,this),clearTimeout(this.data.dblclickTimeout),clearTimeout(this.data.longtouchTimeout),clearTimeout(this.data.twofingersTimeout),clearTimeout(this.data.ctrlZoomTimeout),super.destroy()}handleEvent(t){switch(t.type){case"keydown":this.__onKeyDown(t);break;case"keyup":this.__onKeyUp();break;case"mousemove":this.__onMouseMove(t);break;case"mouseup":this.__onMouseUp(t);break;case"touchmove":this.__onTouchMove(t);break;case"touchend":this.__onTouchEnd(t);break;case"fullscreenchange":this.__onFullscreenChange();break;case is.type:this.__applyMoveDelta();break;case ds.type:this.__clearMoveDelta();break}if(!Cu(t,"."+Rs))switch(t.type){case"mousedown":this.__onMouseDown(t);break;case"touchstart":this.__onTouchStart(t);break;case"wheel":this.__onMouseWheel(t);break}}__onKeyDown(t){if(this.config.mousewheelCtrlKey&&(this.data.ctrlKeyDown=t.key===zt.Control,this.data.ctrlKeyDown&&(clearTimeout(this.data.ctrlZoomTimeout),this.viewer.overlay.hide(Vt.CTRL_ZOOM))),!!this.viewer.dispatchEvent(new _i(t.key,t))&&!(!this.state.keyboardEnabled||!this.config.keyboardActions||this.keyHandler.pending)){for(const[e,n]of Object.entries(this.config.keyboardActions))if(xc(t,e)){if(typeof n=="function")n(this.viewer,t);else{switch(n!=="ZOOM_IN"&&n!=="ZOOM_OUT"&&this.viewer.stopAll(),n){case"ROTATE_UP":this.viewer.dynamics.position.roll({pitch:!1});break;case"ROTATE_DOWN":this.viewer.dynamics.position.roll({pitch:!0});break;case"ROTATE_RIGHT":this.viewer.dynamics.position.roll({yaw:!1});break;case"ROTATE_LEFT":this.viewer.dynamics.position.roll({yaw:!0});break;case"ZOOM_IN":this.viewer.dynamics.zoom.roll(!1);break;case"ZOOM_OUT":this.viewer.dynamics.zoom.roll(!0);break}this.keyHandler.down(n)}t.preventDefault();return}}}__onKeyUp(){this.data.ctrlKeyDown=!1,this.state.keyboardEnabled&&this.keyHandler.up(t=>{t==="ZOOM_IN"||t==="ZOOM_OUT"?this.viewer.dynamics.zoom.stop():(this.viewer.dynamics.position.stop(),this.viewer.resetIdleTimer())})}__onMouseDown(t){this.step.add(It.CLICK),this.data.startMouseX=t.clientX,this.data.startMouseY=t.clientY,this.config.mousemove&&t.preventDefault()}__onMouseUp(t){this.step.is(It.CLICK,It.MOVING)&&this.__stopMove(t.clientX,t.clientY,t,t.button===2)}__onMouseMove(t){this.config.mousemove&&this.step.is(It.CLICK,It.MOVING)&&(t.preventDefault(),this.__doMove(t.clientX,t.clientY)),this.__handleObjectsEvents(t)}__onTouchStart(t){t.touches.length===1?(this.step.add(It.CLICK),this.data.startMouseX=t.touches[0].clientX,this.data.startMouseY=t.touches[0].clientY,this.data.longtouchTimeout||(this.data.longtouchTimeout=setTimeout(()=>{const e=t.touches[0];this.__stopMove(e.clientX,e.clientY,t,!0),this.data.longtouchTimeout=null},_u))):t.touches.length===2&&(this.step.set(It.IDLE),this.__cancelLongTouch(),this.config.mousemove&&(this.__cancelTwoFingersOverlay(),this.__startMoveZoom(t),t.preventDefault()))}__onTouchEnd(t){if(this.__cancelLongTouch(),this.step.is(It.CLICK,It.MOVING)){if(t.preventDefault(),this.__cancelTwoFingersOverlay(),t.touches.length===1)this.__stopMove(this.data.mouseX,this.data.mouseY);else if(t.touches.length===0){const e=t.changedTouches[0];this.__stopMove(e.clientX,e.clientY,t)}}}__onTouchMove(t){if(this.__cancelLongTouch(),!!this.config.mousemove)if(t.touches.length===1){if(this.config.touchmoveTwoFingers)this.step.is(It.CLICK)&&!this.data.twofingersTimeout&&(this.data.twofingersTimeout=setTimeout(()=>{this.viewer.overlay.show({id:Vt.TWO_FINGERS,image:Ww,title:this.config.lang.twoFingers})},xu));else if(this.step.is(It.CLICK,It.MOVING)){t.preventDefault();const e=t.touches[0];this.__doMove(e.clientX,e.clientY)}}else this.__doMoveZoom(t),this.__cancelTwoFingersOverlay()}__cancelLongTouch(){this.data.longtouchTimeout&&(clearTimeout(this.data.longtouchTimeout),this.data.longtouchTimeout=null)}__cancelTwoFingersOverlay(){this.config.touchmoveTwoFingers&&(this.data.twofingersTimeout&&(clearTimeout(this.data.twofingersTimeout),this.data.twofingersTimeout=null),this.viewer.overlay.hide(Vt.TWO_FINGERS))}__onMouseWheel(t){if(!this.config.mousewheel||!t.deltaY)return;if(this.config.mousewheelCtrlKey&&!this.data.ctrlKeyDown){this.viewer.overlay.show({id:Vt.CTRL_ZOOM,image:Xw,title:this.config.lang.ctrlZoom}),clearTimeout(this.data.ctrlZoomTimeout),this.data.ctrlZoomTimeout=setTimeout(()=>this.viewer.overlay.hide(Vt.CTRL_ZOOM),yu);return}t.preventDefault(),t.stopPropagation();const e=t.deltaY/Math.abs(t.deltaY)*5*this.config.zoomSpeed;e!==0&&this.viewer.dynamics.zoom.step(-e,5)}__onFullscreenChange(){const t=this.viewer.isFullscreenEnabled();this.config.keyboard==="fullscreen"&&(t?this.viewer.startKeyboardControl():this.viewer.stopKeyboardControl()),this.viewer.dispatchEvent(new rs(t))}__resetMove(){this.step.set(It.IDLE),this.data.mouseX=0,this.data.mouseY=0,this.data.startMouseX=0,this.data.startMouseY=0}__startMoveZoom(t){this.viewer.stopAll(),this.__resetMove();const e=Ol(t);this.step.set(It.MOVING),this.data.accumulatorFactor=this.config.moveInertia,{distance:this.data.pinchDist,center:{x:this.data.mouseX,y:this.data.mouseY}}=e}__stopMove(t,e,n,i=!1){this.step.is(It.CLICK)&&!this.__moveThresholdReached(t,e)&&this.__doClick(t,e,n,i),this.config.moveInertia&&(this.data.accumulatorFactor=Math.pow(this.config.moveInertia,.5)),this.__resetMove(),this.viewer.resetIdleTimer()}__doClick(t,e,n,i=!1){const r=this.viewer.container.getBoundingClientRect(),s=t-r.left,a=e-r.top,o=this.viewer.renderer.getIntersections({x:s,y:a}),l=o.find(c=>c.object.userData[wi]);if(l){const c=this.viewer.dataHelper.vector3ToSphericalCoords(l.point),d={rightclick:i,originalEvent:n,target:Ta(n),clientX:t,clientY:e,viewerX:s,viewerY:a,yaw:c.yaw,pitch:c.pitch,objects:o.map(p=>p.object).filter(p=>!p.userData[wi])};try{const p=this.viewer.dataHelper.sphericalCoordsToTextureCoords(d);Object.assign(d,p)}catch{}this.data.dblclickTimeout?(Math.abs(this.data.dblclickData.clientX-d.clientX)<this.moveThreshold&&Math.abs(this.data.dblclickData.clientY-d.clientY)<this.moveThreshold&&this.viewer.dispatchEvent(new hf(this.data.dblclickData)),clearTimeout(this.data.dblclickTimeout),this.data.dblclickTimeout=null,this.data.dblclickData=null):(this.viewer.dispatchEvent(new sf(d)),this.data.dblclickData=Ya(d),this.data.dblclickTimeout=setTimeout(()=>{this.data.dblclickTimeout=null,this.data.dblclickData=null},vu))}}__handleObjectsEvents(t){if(!Uu(this.state.objectsObservers)&&t.composedPath().includes(this.viewer.container)){const e=Ru(this.viewer.container),n={x:t.clientX-e.x,y:t.clientY-e.y},i=this.viewer.renderer.getIntersections(n),r=(s,a,o)=>{this.viewer.dispatchEvent(new o(t,s,n,a))};for(const[s,a]of Object.entries(this.state.objectsObservers)){const o=i.find(l=>l.object.userData[s]);o?(a&&o.object!==a&&(r(a,s,Hl),this.state.objectsObservers[s]=null),a?r(o.object,s,vp):(this.state.objectsObservers[s]=o.object,r(o.object,s,up))):a&&(r(a,s,Hl),this.state.objectsObservers[s]=null)}}}__doMove(t,e){if(this.step.is(It.CLICK)&&this.__moveThresholdReached(t,e))this.viewer.stopAll(),this.__resetMove(),this.step.set(It.MOVING),this.data.mouseX=t,this.data.mouseY=e,this.data.accumulatorFactor=this.config.moveInertia;else if(this.step.is(It.MOVING)){const n=(t-this.data.mouseX)*Math.cos(this.state.roll)-(e-this.data.mouseY)*Math.sin(this.state.roll),i=(e-this.data.mouseY)*Math.cos(this.state.roll)+(t-this.data.mouseX)*Math.sin(this.state.roll),r={yaw:this.config.moveSpeed*(n/this.state.size.width)*ft.degToRad(this.state.hFov),pitch:this.config.moveSpeed*(i/this.state.size.height)*ft.degToRad(this.state.vFov)};this.data.moveDelta.yaw+=r.yaw,this.data.moveDelta.pitch+=r.pitch,this.data.mouseX=t,this.data.mouseY=e}}__moveThresholdReached(t,e){return Math.abs(t-this.data.startMouseX)>=this.moveThreshold||Math.abs(e-this.data.startMouseY)>=this.moveThreshold}__doMoveZoom(t){if(this.step.is(It.MOVING)){t.preventDefault();const e=Ol(t);this.__doMove(e.center.x,e.center.y),this.data.moveDelta.zoom+=this.config.zoomSpeed*((e.distance-this.data.pinchDist)/Zt.pixelRatio),this.data.pinchDist=e.distance}}__applyMoveDelta(){if(Math.abs(this.data.moveDelta.yaw)>0||Math.abs(this.data.moveDelta.pitch)>0){const e=this.viewer.getPosition();this.viewer.rotate({yaw:e.yaw-this.data.moveDelta.yaw*(1-this.config.moveInertia),pitch:e.pitch+this.data.moveDelta.pitch*(1-this.config.moveInertia)}),this.data.moveDelta.yaw*=this.data.accumulatorFactor,this.data.moveDelta.pitch*=this.data.accumulatorFactor,Math.abs(this.data.moveDelta.yaw)<=.001&&(this.data.moveDelta.yaw=0),Math.abs(this.data.moveDelta.pitch)<=.001&&(this.data.moveDelta.pitch=0)}if(Math.abs(this.data.moveDelta.zoom)>0){const e=this.viewer.getZoomLevel();this.viewer.zoom(e+this.data.moveDelta.zoom*(1-this.config.moveInertia)),this.data.moveDelta.zoom*=this.config.moveInertia,Math.abs(this.data.moveDelta.zoom)<=.001&&(this.data.moveDelta.zoom=0)}}__clearMoveDelta(){this.data.moveDelta.yaw=0,this.data.moveDelta.pitch=0,this.data.moveDelta.zoom=0}};ot.enabled=!1;var ia=new pt,ed=new Pt,td=new kr,Yw=class extends Ls{constructor(t){super(t),this.frustumNeedsUpdate=!0,this.renderer=new lw(this.config.rendererParameters),this.renderer.setPixelRatio(Zt.pixelRatio),this.renderer.outputColorSpace=Wi,this.renderer.toneMapping=Gd,this.renderer.domElement.className="psv-canvas",this.renderer.domElement.style.background=this.config.canvasBackground,this.scene=new yh,this.camera=new mn(50,16/9,.1,2*Xi),this.camera.matrixAutoUpdate=!1;const e=new vn(new Cs(Xi).scale(-1,1,1),new Ts({opacity:0,transparent:!0,depthTest:!1,depthWrite:!1}));e.userData={[wi]:!0},this.scene.add(e),this.raycaster=new S_,this.frustum=new pc,this.container=document.createElement("div"),this.container.className="psv-canvas-container",this.container.appendChild(this.renderer.domElement),this.viewer.container.appendChild(this.container),this.container.addEventListener("contextmenu",n=>n.preventDefault()),this.viewer.addEventListener(hs.type,this),this.viewer.addEventListener(Qn.type,this),this.viewer.addEventListener(as.type,this),this.viewer.addEventListener(os.type,this),this.viewer.addEventListener(nn.type,this),this.hide()}get panoramaPose(){return this.mesh.rotation}get sphereCorrection(){return this.meshContainer.rotation}init(){this.show(),this.renderer.setAnimationLoop(t=>this.__renderLoop(t))}destroy(){this.renderer.setAnimationLoop(null),this.cleanScene(this.scene),this.renderer.dispose(),this.viewer.container.removeChild(this.container),this.viewer.removeEventListener(hs.type,this),this.viewer.removeEventListener(Qn.type,this),this.viewer.removeEventListener(as.type,this),this.viewer.removeEventListener(os.type,this),this.viewer.removeEventListener(nn.type,this),super.destroy()}handleEvent(t){switch(t.type){case hs.type:this.__onSizeUpdated();break;case Qn.type:this.__onZoomUpdated();break;case as.type:this.__onPositionUpdated();break;case os.type:this.__onPositionUpdated();break;case nn.type:t.containsOptions("fisheye")&&this.__onPositionUpdated(),t.containsOptions("canvasBackground")&&(this.renderer.domElement.style.background=this.config.canvasBackground);break}}hide(){this.container.style.opacity="0"}show(){this.container.style.opacity="1"}setCustomRenderer(t){t?this.customRenderer=t(this.renderer):this.customRenderer=null,this.viewer.needsUpdate()}__onSizeUpdated(){this.renderer.setSize(this.state.size.width,this.state.size.height),this.camera.aspect=this.state.aspect,this.camera.updateProjectionMatrix(),this.viewer.needsUpdate(),this.frustumNeedsUpdate=!0}__onZoomUpdated(){this.camera.fov=this.state.vFov,this.camera.updateProjectionMatrix(),this.viewer.needsUpdate(),this.frustumNeedsUpdate=!0}__onPositionUpdated(){this.camera.position.set(0,0,0),this.camera.lookAt(this.state.direction),this.config.fisheye&&this.camera.position.copy(this.state.direction).multiplyScalar(this.config.fisheye/2).negate(),this.camera.rotateZ(-this.state.roll),this.camera.updateMatrix(),this.camera.updateMatrixWorld(),this.viewer.needsUpdate(),this.frustumNeedsUpdate=!0}__renderLoop(t){const e=this.timestamp?t-this.timestamp:0;this.timestamp=t,this.viewer.dispatchEvent(new is(t,e)),this.viewer.dynamics.update(e),(this.state.needsUpdate||this.state.continuousUpdateCount>0)&&(this.state.needsUpdate=!1,(this.customRenderer||this.renderer).render(this.scene,this.camera),this.viewer.dispatchEvent(new Yf))}setTexture(t){this.meshContainer||(this.meshContainer=new _r,this.scene.add(this.meshContainer)),this.state.textureData&&this.viewer.adapter.disposeTexture(this.state.textureData),this.mesh&&(this.meshContainer.remove(this.mesh),this.viewer.adapter.disposeMesh(this.mesh)),this.mesh=this.viewer.adapter.createMesh(t.panoData),this.viewer.adapter.setTexture(this.mesh,t,!1),this.meshContainer.add(this.mesh),this.state.textureData=t,this.viewer.needsUpdate()}setPanoramaPose(t,e=this.mesh){const n=this.viewer.dataHelper.cleanPanoramaPose(t);e.rotation.set(n.tilt,n.pan,n.roll,"YXZ")}setSphereCorrection(t,e=this.meshContainer){const n=this.viewer.dataHelper.cleanSphereCorrection(t);e.rotation.set(n.tilt,n.pan,n.roll,"YXZ")}transition(t,e,n){const i=n.effect==="fade"||n.rotation,r=!Bt(e.position),s=!Bt(e.zoom),a=new Sc(r?this.viewer.dataHelper.cleanPosition(e.position):void 0,e.zoom);this.viewer.dispatchEvent(a);const o=new _r,l=this.viewer.adapter.createMesh(t.panoData);if(this.viewer.adapter.setTexture(l,t,!0),this.viewer.adapter.setTextureOpacity(l,0),this.setPanoramaPose(t.panoData,l),this.setSphereCorrection(e.sphereCorrection,o),r&&!n.rotation){const m=this.viewer.getPosition(),v=new j(0,1,0);o.rotateOnWorldAxis(v,a.position.yaw-m.yaw);const w=new j(0,1,0).cross(this.camera.getWorldDirection(new j)).normalize();o.rotateOnWorldAxis(w,a.position.pitch-m.pitch)}o.add(l),this.scene.add(o),this.renderer.setRenderTarget(new Ei),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null);const{duration:c,properties:d}=this.viewer.dataHelper.getAnimationProperties(n.speed,n.rotation?a.position:null,i?a.zoomLevel:null),p=new Pa({properties:{...d,opacity:{start:0,end:1}},duration:c,easing:"inOutCubic",onTick:m=>{switch(n.effect){case"fade":this.viewer.adapter.setTextureOpacity(l,m.opacity);break;case"black":case"white":m.opacity<.5?this.renderer.toneMappingExposure=n.effect==="black"?ft.mapLinear(m.opacity,0,.5,1,0):ft.mapLinear(m.opacity,0,.5,1,5):(this.renderer.toneMappingExposure=n.effect==="black"?ft.mapLinear(m.opacity,.5,1,0,1):ft.mapLinear(m.opacity,.5,1,5,1),this.mesh.visible=!1,this.viewer.adapter.setTextureOpacity(l,1),s&&!i&&this.viewer.dynamics.zoom.setValue(a.zoomLevel));break}r&&n.rotation&&this.viewer.dynamics.position.setValue({yaw:m.yaw,pitch:m.pitch}),s&&i&&this.viewer.dynamics.zoom.setValue(m.zoom),this.viewer.needsUpdate()}});return p.then(m=>{o.remove(l),this.scene.remove(o),m?(this.viewer.adapter.disposeTexture(this.state.textureData),this.meshContainer.remove(this.mesh),this.viewer.adapter.disposeMesh(this.mesh),this.mesh=l,this.meshContainer.add(l),this.state.textureData=t,this.setPanoramaPose(t.panoData),this.setSphereCorrection(e.sphereCorrection),r&&!n.rotation&&this.viewer.rotate(e.position)):(this.viewer.adapter.disposeTexture(t),this.viewer.adapter.disposeMesh(l))}),p}getIntersections(t){var n;ia.x=2*t.x/this.state.size.width-1,ia.y=-2*t.y/this.state.size.height+1,this.raycaster.setFromCamera(ia,this.camera);const e=this.raycaster.intersectObjects(this.scene.children,!0).filter(i=>i.object.visible).filter(i=>i.object.isMesh&&!!i.object.userData);return(n=this.customRenderer)!=null&&n.getIntersections&&e.push(...this.customRenderer.getIntersections(this.raycaster,ia)),e}isObjectVisible(t){if(!t)return!1;if(this.frustumNeedsUpdate&&(ed.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.frustum.setFromProjectionMatrix(ed),this.frustumNeedsUpdate=!1),t.isVector3)return this.frustum.containsPoint(t);if(t.isMesh&&t.geometry){const e=t;return e.geometry.boundingBox||e.geometry.computeBoundingBox(),td.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld),this.frustum.intersectsBox(td)}else return t.isObject3D?this.frustum.intersectsObject(t):!1}addObject(t){this.scene.add(t)}removeObject(t){this.scene.remove(t)}cleanScene(t){const e=n=>{var i;(i=n.map)==null||i.dispose(),n.uniforms&&Object.values(n.uniforms).forEach(r=>{var s,a;(a=(s=r.value)==null?void 0:s.dispose)==null||a.call(s)}),n.dispose()};t.traverse(n=>{var i,r;(i=n.geometry)==null||i.dispose(),n.material&&(Array.isArray(n.material)?n.material.forEach(s=>{e(s)}):e(n.material)),n instanceof yh||(r=n.dispose)==null||r.call(n),n!==t&&this.cleanScene(n)})}},qw=class extends M_{constructor(){super(...arguments),this._abortController=new AbortController}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}load(t,e,n,i){const r=this._abortController.signal,s=super.load(t,l=>{o(),e(l)},n,l=>{if(o(),r.aborted){const c=new Error;c.name="AbortError",c.message="The operation was aborted.",i(c)}else i(l)});function a(){s.src=""}function o(){r.removeEventListener("abort",a,!1)}return r.addEventListener("abort",a,!1),s}},jw=class extends Ls{constructor(t){super(t),this.fileLoader=new E_,this.fileLoader.setResponseType("blob"),this.imageLoader=new qw}destroy(){this.abortLoading(),super.destroy()}abortLoading(){var t,e;(e=(t=this.fileLoader).abort)==null||e.call(t),this.imageLoader.abort()}loadFile(t,e,n){const i=pr.get(t,n);if(i){if(i instanceof Blob)return e==null||e(100),Promise.resolve(i);pr.remove(t,n)}this.config.requestHeaders&&this.fileLoader.setRequestHeader(this.config.requestHeaders(t)),this.fileLoader.setWithCredentials(this.config.withCredentials(t));let r=0;return e==null||e(r),this.fileLoader.loadAsync(t,s=>{if(s.lengthComputable){const a=s.loaded/s.total*100;a>r&&(r=a,e==null||e(r))}}).then(s=>(r=100,e==null||e(r),pr.add(t,n,s),s))}loadImage(t,e,n){const i=pr.get(t,n);return i?(e==null||e(100),i instanceof Blob?this.blobToImage(i):Promise.resolve(i)):!e&&!this.config.requestHeaders?(this.imageLoader.setWithCredentials(this.config.withCredentials(t)),this.imageLoader.loadAsync(t).then(r=>(pr.add(t,n,r),r))):this.loadFile(t,e,n).then(r=>this.blobToImage(r))}blobToImage(t){return new Promise((e,n)=>{const i=document.createElement("img");i.onload=()=>{URL.revokeObjectURL(i.src),e(i)},i.onerror=n,i.src=URL.createObjectURL(t)})}preloadPanorama(t){return this.viewer.adapter.supportsPreload(t)?this.viewer.adapter.loadTexture(t,!1):Promise.reject(new Ye("Current adapter does not support preload"))}dispatchProgress(t){this.viewer.loader.setProgress(t),this.viewer.dispatchEvent(new Af(Math.round(t)))}},Zw=class extends Ls{constructor(t){super(t),this.zoom=new Jr(e=>{this.viewer.state.vFov=this.viewer.dataHelper.zoomLevelToFov(e),this.viewer.state.hFov=this.viewer.dataHelper.vFovToHFov(this.viewer.state.vFov),this.viewer.dispatchEvent(new Qn(e))},{defaultValue:this.viewer.config.defaultZoomLvl,min:0,max:100,wrap:!1}),this.position=new Wu(e=>{this.viewer.dataHelper.sphericalCoordsToVector3(e,this.viewer.state.direction),this.viewer.dispatchEvent(new as(e))},{yaw:new Jr(null,{defaultValue:this.config.defaultYaw,min:0,max:2*Math.PI,wrap:!0}),pitch:new Jr(null,{defaultValue:this.config.defaultPitch,min:-Math.PI/2,max:Math.PI/2,wrap:!1})}),this.roll=new Jr(e=>{this.viewer.state.roll=e,this.viewer.dispatchEvent(new os(e))},{defaultValue:0,min:-Math.PI,max:Math.PI,wrap:!1}),this.updateSpeeds()}updateSpeeds(){this.zoom.setSpeed(this.config.zoomSpeed*50),this.position.setSpeed(ft.degToRad(this.config.moveSpeed*50)),this.roll.setSpeed(ft.degToRad(this.config.moveSpeed*50))}update(t){this.zoom.update(t),this.position.update(t),this.roll.update(t)}},Kw=class{constructor(){this.ready=!1,this.needsUpdate=!1,this.continuousUpdateCount=0,this.keyboardEnabled=!1,this.direction=new j(0,0,Xi),this.roll=0,this.vFov=60,this.hFov=60,this.aspect=1,this.animation=null,this.transitionAnimation=null,this.loadingPromise=null,this.idleTime=-1,this.objectsObservers={},this.size={width:0,height:0}}},Jw=class extends qu{constructor(t){var e,n,i;if(super(),this.plugins={},this.children=[],this.parent=Tu(t.container),!this.parent)throw new Ye('"container" element not found.');this.parent[wi]=this,this.container=document.createElement("div"),this.container.classList.add("psv-container"),this.parent.appendChild(this.container),Vu(this.parent),Hu(this.container,"core"),this.state=new Kw,this.config=Dw(t),this.__setSize(this.config.size),this.overlay=new kw(this);try{Zt.load()}catch(r){console.error(r),this.showError(this.config.lang.webglError);return}pr.init(),this.adapter=new this.config.adapter[0](this,this.config.adapter[1]),this.renderer=new Yw(this),this.textureLoader=new jw(this),this.eventsHandler=new $w(this),this.dataHelper=new Gw(this),this.dynamics=new Zw(this),(n=(e=this.adapter).init)==null||n.call(e),this.loader=new Ow(this),this.navbar=new Uw(this),this.panel=new Bw(this),this.notification=new Fw(this),this.autoSize(),this.setCursor(null),Ec(Zt.isTouchEnabled,r=>{$a(this.container,"psv--is-touch",r)}),this.config.plugins.forEach(([r,s])=>{this.plugins[r.id]=new r(this,s)});for(const r of Object.values(this.plugins))(i=r.init)==null||i.call(r);this.config.navbar&&this.navbar.setButtons(this.config.navbar),this.state.loadingPromise||(this.config.panorama?this.setPanorama(this.config.panorama,{sphereCorrection:this.config.sphereCorrection,panoData:this.config.panoData}):this.loader.show())}destroy(){var t,e,n,i,r,s;this.stopAll(),this.stopKeyboardControl(),this.exitFullscreen();for(const[a,o]of Object.entries(this.plugins))o.destroy(),delete this.plugins[a];this.children.slice().forEach(a=>a.destroy()),this.children.length=0,(t=this.eventsHandler)==null||t.destroy(),(e=this.renderer)==null||e.destroy(),(n=this.textureLoader)==null||n.destroy(),(i=this.dataHelper)==null||i.destroy(),(r=this.adapter)==null||r.destroy(),(s=this.dynamics)==null||s.destroy(),this.parent.removeChild(this.container),delete this.parent[wi]}init(){this.eventsHandler.init(),this.renderer.init(),this.config.navbar&&this.navbar.show(),this.config.keyboard==="always"&&this.startKeyboardControl(),this.resetIdleTimer(),this.state.ready=!0,this.dispatchEvent(new ls)}resetIdleTimer(){this.state.idleTime=performance.now()}disableIdleTimer(){this.state.idleTime=-1}getPlugin(t){if(typeof t=="string")return this.plugins[t];{const e=Vl(t);return e?this.plugins[e.id]:null}}getPosition(){return this.dataHelper.cleanPosition(this.dynamics.position.current)}getZoomLevel(){return this.dynamics.zoom.current}getSize(){return{...this.state.size}}isFullscreenEnabled(){return Pu(this.parent,Zt.isIphone)}needsUpdate(){this.state.needsUpdate=!0}needsContinuousUpdate(t){t?this.state.continuousUpdateCount++:this.state.continuousUpdateCount>0&&this.state.continuousUpdateCount--}autoSize(){(this.container.clientWidth!==this.state.size.width||this.container.clientHeight!==this.state.size.height)&&(this.state.size.width=Math.round(this.container.clientWidth),this.state.size.height=Math.round(this.container.clientHeight),this.state.aspect=this.state.size.width/this.state.size.height,this.state.hFov=this.dataHelper.vFovToHFov(this.state.vFov),this.dispatchEvent(new hs(this.getSize())),this.navbar.autoSize())}setPanorama(t,e={}){var s;this.textureLoader.abortLoading(),(s=this.state.transitionAnimation)==null||s.cancel();const n=this.dataHelper.getTransitionOptions(e);e.showLoader===void 0&&(e.showLoader=!0),e.caption===void 0&&(e.caption=this.config.caption),e.description===void 0&&(e.description=this.config.description),!e.panoData&&typeof this.config.panoData=="function"&&(e.panoData=this.config.panoData),this.hideError(),this.resetIdleTimer(),this.config.panorama=t,this.config.caption=e.caption,this.config.description=e.description,this.config.sphereCorrection=e.sphereCorrection,(typeof this.config.panoData!="function"||typeof e.panoData=="function")&&(this.config.panoData=e.panoData);const i=a=>{if(ku(a))return!1;if(this.loader.hide(),this.state.loadingPromise=null,a)throw this.navbar.setCaption(null),this.showError(this.config.lang.loadError),console.error(a),this.dispatchEvent(new Uf(t,a)),a;return this.navbar.setCaption(this.config.caption),!0};this.navbar.setCaption(`<em>${this.config.lang.loading}</em>`),(e.showLoader||!this.state.ready)&&this.loader.show(),this.dispatchEvent(new Pf(t));const r=this.adapter.loadTexture(this.config.panorama,!0,e.panoData).then(a=>{if(a.panorama!==this.config.panorama)throw this.adapter.disposeTexture(a),Fl();const o=this.dataHelper.cleanPanoramaOptions(e,a.panoData);return(!Bt(o.zoom)||!Bt(o.position))&&this.stopAll(),{textureData:a,cleanOptions:o}});return!n||!this.state.ready||!this.adapter.supportsTransition(this.config.panorama)?this.state.loadingPromise=r.then(({textureData:a,cleanOptions:o})=>{this.renderer.show(),this.renderer.setTexture(a),this.renderer.setPanoramaPose(a.panoData),this.renderer.setSphereCorrection(e.sphereCorrection),this.state.ready||this.init(),this.dispatchEvent(new br(a)),Bt(o.zoom)||this.zoom(o.zoom),Bt(o.position)||this.rotate(o.position)}).then(()=>i(),a=>i(a)):this.state.loadingPromise=r.then(({textureData:a,cleanOptions:o})=>(this.loader.hide(),this.dispatchEvent(new br(a)),this.state.transitionAnimation=this.renderer.transition(a,o,n),this.state.transitionAnimation)).then(a=>{if(this.state.transitionAnimation=null,this.dispatchEvent(new kf(a)),!a)throw Fl()}).then(()=>i(),a=>i(a)),this.state.loadingPromise}setOptions(t){const e={...this.config,...t};for(let[n,i]of Object.entries(t)){if(!(n in ti)){Gt(`Unknown option ${n}`);continue}if(n in Qh){Gt(Qh[n]);continue}switch(n in Gl&&(i=Gl[n](i,{rawConfig:e,defValue:ti[n]})),this.config[n]=i,n){case"mousemove":this.state.cursorOverride||this.setCursor(null);break;case"caption":this.navbar.setCaption(this.config.caption);break;case"size":this.resize(this.config.size);break;case"sphereCorrection":this.renderer.setSphereCorrection(this.config.sphereCorrection);break;case"navbar":case"lang":this.navbar.setButtons(this.config.navbar);break;case"moveSpeed":case"zoomSpeed":this.dynamics.updateSpeeds();break;case"minFov":case"maxFov":this.dynamics.zoom.setValue(this.dataHelper.fovToZoomLevel(this.state.vFov)),this.dispatchEvent(new Qn(this.getZoomLevel()));break;case"keyboard":this.config.keyboard==="always"?this.startKeyboardControl():this.stopKeyboardControl();break}}this.needsUpdate(),this.dispatchEvent(new nn(Object.keys(t)))}setOption(t,e){this.setOptions({[t]:e})}showError(t){this.overlay.show({id:Vt.ERROR,image:Vw,title:t,dismissible:!1})}hideError(){this.overlay.hide(Vt.ERROR)}rotate(t){const e=new tf(this.dataHelper.cleanPosition(t));this.dispatchEvent(e),!e.defaultPrevented&&this.dynamics.position.setValue(e.position)}zoom(t){this.dynamics.zoom.setValue(t)}zoomIn(t=1){this.dynamics.zoom.step(t)}zoomOut(t=1){this.dynamics.zoom.step(-t)}animate(t){const e=Mc(t),n=!Bt(t.zoom),i=new Sc(e?this.dataHelper.cleanPosition(t):void 0,t.zoom);if(this.dispatchEvent(i),i.defaultPrevented)return;this.stopAll();const{duration:r,properties:s}=this.dataHelper.getAnimationProperties(t.speed,i.position,i.zoomLevel);return r?(this.state.animation=new Pa({properties:s,duration:r,easing:t.easing||"inOutSine",onTick:a=>{e&&this.dynamics.position.setValue({yaw:a.yaw,pitch:a.pitch}),n&&this.dynamics.zoom.setValue(a.zoom)}}),this.state.animation.then(()=>{this.state.animation=null,this.resetIdleTimer()}),this.state.animation):(e&&this.rotate(i.position),n&&this.zoom(i.zoomLevel),new Pa(null))}stopAnimation(){return this.state.animation?(this.state.animation.cancel(),this.state.animation):Promise.resolve()}resize(t){this.__setSize(t),this.autoSize()}__setSize(t){["width","height"].forEach(e=>{t!=null&&t[e]&&(/^[0-9.]+$/.test(t[e])&&(t[e]+="px"),this.parent.style[e]=t[e])})}enterFullscreen(){this.isFullscreenEnabled()||Lu(this.parent,Zt.isIphone)}exitFullscreen(){this.isFullscreenEnabled()&&Iu(Zt.isIphone)}toggleFullscreen(){this.isFullscreenEnabled()?this.exitFullscreen():this.enterFullscreen()}startKeyboardControl(){this.state.keyboardEnabled=!0}stopKeyboardControl(){this.state.keyboardEnabled=!1}createTooltip(t){return new Hw(this,t)}setCursor(t){this.state.cursorOverride=t,t?this.container.style.cursor=t:this.container.style.cursor=this.config.mousemove?"move":"default"}observeObjects(t){this.state.objectsObservers[t]||(this.state.objectsObservers[t]=null)}unobserveObjects(t){delete this.state.objectsObservers[t]}stopAll(){return this.dispatchEvent(new ds),this.disableIdleTimer(),this.stopAnimation()}};/*!
 * Photo Sphere Viewer / Markers Plugin 5.14.0
 * @copyright 2015-2025 Damien "Mistic" Sorel
 * @licence MIT (https://opensource.org/licenses/MIT)
 */var Qw=Object.defineProperty,eb=(t,e)=>{for(var n in e)Qw(t,n,{get:e[n],enumerable:!0})},tb={};eb(tb,{EnterMarkerEvent:()=>Wp,GotoMarkerDoneEvent:()=>Xl,HideMarkersEvent:()=>us,LeaveMarkerEvent:()=>Hp,MarkerVisibilityEvent:()=>Op,MarkersPluginEvent:()=>xn,RenderMarkersListEvent:()=>cm,SelectMarkerEvent:()=>Yp,SelectMarkerListEvent:()=>Zp,SetMarkersEvent:()=>rm,ShowMarkersEvent:()=>fs,UnselectMarkerEvent:()=>Qp});var xn=class extends Yu{},Dp=class Up extends xn{constructor(e,n){super(Up.type),this.marker=e,this.visible=n}};Dp.type="marker-visibility";var Op=Dp,Fp=class kp extends xn{constructor(e){super(kp.type),this.marker=e}};Fp.type="goto-marker-done";var Xl=Fp,zp=class Bp extends xn{constructor(e){super(Bp.type),this.marker=e}};zp.type="leave-marker";var Hp=zp,Vp=class Gp extends xn{constructor(e){super(Gp.type),this.marker=e}};Vp.type="enter-marker";var Wp=Vp,Xp=class $p extends xn{constructor(e,n,i){super($p.type),this.marker=e,this.doubleClick=n,this.rightClick=i}};Xp.type="select-marker";var Yp=Xp,qp=class jp extends xn{constructor(e){super(jp.type),this.marker=e}};qp.type="select-marker-list";var Zp=qp,Kp=class Jp extends xn{constructor(e){super(Jp.type),this.marker=e}};Kp.type="unselect-marker";var Qp=Kp,em=class tm extends xn{constructor(){super(tm.type)}};em.type="hide-markers";var us=em,nm=class im extends xn{constructor(e){super(im.type),this.markers=e}};nm.type="set-markers";var rm=nm,sm=class am extends xn{constructor(){super(am.type)}};sm.type="show-markers";var fs=sm,om=class lm extends xn{constructor(e){super(lm.type),this.markers=e}};om.type="render-markers-list";var cm=om,nb=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 9 81 81"><path fill="currentColor" d="M50.5 90S22.9 51.9 22.9 36.6 35.2 9 50.5 9s27.6 12.4 27.6 27.6S50.5 90 50.5 90zm0-66.3c-6.1 0-11 4.9-11 11s4.9 11 11 11 11-4.9 11-11-4.9-11-11-11z"/><!--Created by Rohith M S from the Noun Project--></svg>
`,bs=class extends Kt{constructor(t){super(t,{className:"psv-markers-button",icon:nb,hoverScale:!0,collapsable:!0,tabbable:!0}),this.plugin=this.viewer.getPlugin("markers"),this.plugin&&(this.plugin.addEventListener(fs.type,this),this.plugin.addEventListener(us.type,this),this.toggleActive(!0))}destroy(){this.plugin&&(this.plugin.removeEventListener(fs.type,this),this.plugin.removeEventListener(us.type,this)),super.destroy()}isSupported(){return!!this.plugin}handleEvent(t){t instanceof fs?this.toggleActive(!0):t instanceof us&&this.toggleActive(!1)}onClick(){this.plugin.toggleAllMarkers()}};bs.id="markers";var hm=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="9 9 81 81"><path fill="currentColor" d="M37.5 90S9.9 51.9 9.9 36.6 22.2 9 37.5 9s27.6 12.4 27.6 27.6S37.5 90 37.5 90zm0-66.3c-6.1 0-11 4.9-11 11s4.9 11 11 11 11-4.9 11-11-4.9-11-11-11zM86.7 55H70c-1.8 0-3.3-1.5-3.3-3.3s1.5-3.3 3.3-3.3h16.7c1.8 0 3.3 1.5 3.3 3.3S88.5 55 86.7 55zm0-25h-15a3.3 3.3 0 0 1-3.3-3.3c0-1.8 1.5-3.3 3.3-3.3h15c1.8 0 3.3 1.5 3.3 3.3 0 1.8-1.5 3.3-3.3 3.3zM56.5 73h30c1.8 0 3.3 1.5 3.3 3.3 0 1.8-1.5 3.3-3.3 3.3h-30a3.3 3.3 0 0 1-3.3-3.3 3.2 3.2 0 0 1 3.3-3.3z"/><!--Created by Rohith M S from the Noun Project--></svg>
`,Ia="http://www.w3.org/2000/svg",yt="psvMarker",ib=rt.dasherize(yt),jr="marker",mr="markersList",$l={amount:2,duration:100,easing:"linear"},rb=(t,e)=>`
<div class="psv-panel-menu psv-panel-menu--stripped">
    <h1 class="psv-panel-menu-title">${hm} ${e}</h1>
    <ul class="psv-panel-menu-list">
    ${t.map(n=>`
        <li data-${ib}="${n.id}" class="psv-panel-menu-item" tabindex="0">
          ${n.type==="image"?`<span class="psv-panel-menu-item-icon"><img src="${n.definition}"/></span>`:""}
          <span class="psv-panel-menu-item-label">${n.getListContent()}</span>
        </li>
    `).join("")}
    </ul>
</div>
`,eo=class extends Kt{constructor(t){super(t,{className:" psv-markers-list-button",icon:hm,hoverScale:!0,collapsable:!0,tabbable:!0}),this.plugin=this.viewer.getPlugin("markers"),this.plugin&&(this.viewer.addEventListener(Qe.ShowPanelEvent.type,this),this.viewer.addEventListener(Qe.HidePanelEvent.type,this))}destroy(){this.viewer.removeEventListener(Qe.ShowPanelEvent.type,this),this.viewer.removeEventListener(Qe.HidePanelEvent.type,this),super.destroy()}isSupported(){return!!this.plugin}handleEvent(t){t instanceof Qe.ShowPanelEvent?this.toggleActive(t.panelId===mr):t instanceof Qe.HidePanelEvent&&this.toggleActive(!1)}onClick(){this.plugin.toggleMarkersList()}};eo.id="markersList";var nd=new Ln,sb=new Rm,id=new Ln,ab=class extends Pm{constructor(t=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this}},Nn=new dd,ob=new dd,lb=class{constructor(t={}){const e=this;let n,i,r,s;const a={camera:{style:""},objects:new WeakMap},o=t.element!==void 0?t.element:document.createElement("div");o.style.overflow="hidden",this.domElement=o;const l=document.createElement("div");l.style.transformOrigin="0 0",l.style.pointerEvents="none",o.appendChild(l);const c=document.createElement("div");c.style.transformStyle="preserve-3d",l.appendChild(c),this.getSize=function(){return{width:n,height:i}},this.render=function(M,g){const f=g.projectionMatrix.elements[5]*s;g.view&&g.view.enabled?(l.style.transform=`translate( ${-g.view.offsetX*(n/g.view.width)}px, ${-g.view.offsetY*(i/g.view.height)}px )`,l.style.transform+=`scale( ${g.view.fullWidth/g.view.width}, ${g.view.fullHeight/g.view.height} )`):l.style.transform="",M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld();let P,b;g.isOrthographicCamera&&(P=-(g.right+g.left)/2,b=(g.top+g.bottom)/2);const T=g.view&&g.view.enabled?g.view.height/g.view.fullHeight:1,N=g.isOrthographicCamera?`scale( ${T} )scale(`+f+")translate("+d(P)+"px,"+d(b)+"px)"+p(g.matrixWorldInverse):`scale( ${T} )translateZ(`+f+"px)"+p(g.matrixWorldInverse),_=(g.isPerspectiveCamera?"perspective("+f+"px) ":"")+N+"translate("+r+"px,"+s+"px)";a.camera.style!==_&&(c.style.transform=_,a.camera.style=_),w(M,M,g)},this.setSize=function(M,g){n=M,i=g,r=n/2,s=i/2,o.style.width=M+"px",o.style.height=g+"px",l.style.width=M+"px",l.style.height=g+"px",c.style.width=M+"px",c.style.height=g+"px"};function d(M){return Math.abs(M)<1e-10?0:M}function p(M){const g=M.elements;return"matrix3d("+d(g[0])+","+d(-g[1])+","+d(g[2])+","+d(g[3])+","+d(g[4])+","+d(-g[5])+","+d(g[6])+","+d(g[7])+","+d(g[8])+","+d(-g[9])+","+d(g[10])+","+d(g[11])+","+d(g[12])+","+d(-g[13])+","+d(g[14])+","+d(g[15])+")"}function m(M){const g=M.elements;return"translate(-50%,-50%)"+("matrix3d("+d(g[0])+","+d(g[1])+","+d(g[2])+","+d(g[3])+","+d(-g[4])+","+d(-g[5])+","+d(-g[6])+","+d(-g[7])+","+d(g[8])+","+d(g[9])+","+d(g[10])+","+d(g[11])+","+d(g[12])+","+d(g[13])+","+d(g[14])+","+d(g[15])+")")}function v(M){M.isCSS3DObject&&(M.element.style.display="none");for(let g=0,f=M.children.length;g<f;g++)v(M.children[g])}function w(M,g,f,P){if(M.visible===!1){v(M);return}if(M.isCSS3DObject){const b=M.layers.test(f.layers)===!0,T=M.element;if(T.style.display=b===!0?"":"none",b===!0){M.onBeforeRender(e,g,f);let N;M.isCSS3DSprite?(Nn.copy(f.matrixWorldInverse),Nn.transpose(),M.rotation2D!==0&&Nn.multiply(ob.makeRotationZ(M.rotation2D)),M.matrixWorld.decompose(nd,sb,id),Nn.setPosition(nd),Nn.scale(id),Nn.elements[3]=0,Nn.elements[7]=0,Nn.elements[11]=0,Nn.elements[15]=1,N=m(Nn)):N=m(M.matrixWorld);const S=a.objects.get(M);if(S===void 0||S.style!==N){T.style.transform=N;const _={style:N};a.objects.set(M,_)}T.parentNode!==c&&c.appendChild(T),M.onAfterRender(e,g,f)}}for(let b=0,T=M.children.length;b<T;b++)w(M.children[b],g,f)}}},cb=class{constructor(t){this.viewer=t,this.element=document.createElement("div"),this.element.className="psv-markers-css3d-container",this.renderer=new lb({element:this.element}),this.scene=new wm,this.intersectionObserver=new IntersectionObserver(e=>{e.forEach(n=>{const i=n.target[yt];i.config.visible&&(i.viewportIntersection=n.isIntersecting)})},{root:this.element}),t.addEventListener(Qe.ReadyEvent.type,this,{once:!0}),t.addEventListener(Qe.SizeUpdatedEvent.type,this),t.addEventListener(Qe.RenderEvent.type,this)}handleEvent(t){switch(t.type){case Qe.ReadyEvent.type:case Qe.SizeUpdatedEvent.type:this.updateSize();break;case Qe.RenderEvent.type:this.render();break}}destroy(){this.viewer.removeEventListener(Qe.ReadyEvent.type,this),this.viewer.removeEventListener(Qe.SizeUpdatedEvent.type,this),this.viewer.removeEventListener(Qe.RenderEvent.type,this),this.intersectionObserver.disconnect()}updateSize(){const t=this.viewer.getSize();this.renderer.setSize(t.width,t.height)}render(){this.renderer.render(this.scene,this.viewer.renderer.camera)}addObject(t){this.scene.add(t.threeElement),this.intersectionObserver.observe(t.domElement)}removeObject(t){this.scene.remove(t.threeElement),this.intersectionObserver.unobserve(t.domElement)}},_a=(t=>(t.image="image",t.html="html",t.element="element",t.imageLayer="imageLayer",t.videoLayer="videoLayer",t.elementLayer="elementLayer",t.polygon="polygon",t.polygonPixels="polygonPixels",t.polyline="polyline",t.polylinePixels="polylinePixels",t.square="square",t.rect="rect",t.circle="circle",t.ellipse="ellipse",t.path="path",t))(_a||{});function Yl(t,e=!1){const n=[];if(Object.keys(_a).forEach(i=>{t[i]&&n.push(i)}),n.length===0&&!e)throw new Ye(`missing marker content, either ${Object.keys(_a).join(", ")}`);if(n.length>1)throw new Ye(`multiple marker content, either ${Object.keys(_a).join(", ")}`);return n[0]}var dm=class{constructor(t,e,n){if(this.viewer=t,this.plugin=e,this.state={anchor:null,visible:!1,staticTooltip:!1,position:null,position2D:null,positions3D:null,size:null},!n.id)throw new Ye("missing marker id");this.type=Yl(n),this.createElement(),this.update(n)}get id(){return this.config.id}get data(){return this.config.data}get domElement(){return null}get threeElement(){return null}get video(){return null}destroy(){delete this.viewer,delete this.plugin,delete this.element,this.hideTooltip()}is3d(){return!1}isNormal(){return!1}isPoly(){return!1}isSvg(){return!1}isCss3d(){return!1}update(t){const e=Yl(t,!0);if(e!==void 0&&e!==this.type)throw new Ye(`cannot change marker ${t.id} type`);if(this.config=rt.deepmerge(this.config,t),typeof this.config.tooltip=="string"&&(this.config.tooltip={content:this.config.tooltip}),this.config.tooltip&&!this.config.tooltip.trigger&&(this.config.tooltip.trigger="hover"),rt.isNil(this.config.visible)&&(this.config.visible=!0),rt.isNil(this.config.zIndex)&&(this.config.zIndex=1),rt.isNil(this.config.opacity)&&(this.config.opacity=1),this.config.rotation){const n=this.config.rotation;typeof n=="object"?this.config.rotation={yaw:n.yaw?rt.parseAngle(n.yaw,!0,!1):0,pitch:n.pitch?rt.parseAngle(n.pitch,!0,!1):0,roll:n.roll?rt.parseAngle(n.roll,!0,!1):0}:this.config.rotation={yaw:0,pitch:0,roll:rt.parseAngle(n,!0,!1)}}else this.config.rotation={yaw:0,pitch:0,roll:0};this.state.anchor=rt.parsePoint(this.config.anchor)}getListContent(){var t;return this.config.listContent?this.config.listContent:(t=this.config.tooltip)!=null&&t.content?this.config.tooltip.content:this.config.html?this.config.html:this.id}showTooltip(t,e,n=!1){var i;if(this.state.visible&&((i=this.config.tooltip)!=null&&i.content)&&this.state.position2D){const r={...this.config.tooltip,style:{pointerEvents:this.state.staticTooltip?"auto":"none"},data:this,top:0,left:0};if(this.isPoly()||this.is3d()||this.isCss3d())if(t||e){const s=rt.getPosition(this.viewer.container);r.top=e-s.y+10,r.left=t-s.x,r.box={width:20,height:20}}else r.top=this.state.position2D.y,r.left=this.state.position2D.x;else{const s=this.viewer.dataHelper.vector3ToViewerCoords(this.state.positions3D[0]);let a=this.state.size.width,o=this.state.size.height;this.config.hoverScale&&!this.state.staticTooltip&&(a*=this.config.hoverScale.amount,o*=this.config.hoverScale.amount),r.top=s.y-o*this.state.anchor.y+o/2,r.left=s.x-a*this.state.anchor.x+a/2,r.box={width:a,height:o}}this.tooltip?n?this.tooltip.update(this.config.tooltip.content,r):this.tooltip.move(r):this.tooltip=this.viewer.createTooltip(r)}}hideTooltip(){this.tooltip&&(this.tooltip.hide(),this.tooltip=null)}},Pc=class extends dm{get domElement(){return this.element}constructor(t,e,n){super(t,e,n)}afterCreateElement(){this.element[yt]=this}destroy(){delete this.element[yt],super.destroy()}update(t){super.update(t);const e=this.domElement;e.id=`psv-marker-${this.config.id}`,e.setAttribute("class","psv-marker"),this.state.visible&&e.classList.add("psv-marker--visible"),this.config.tooltip&&e.classList.add("psv-marker--has-tooltip"),this.config.content&&e.classList.add("psv-marker--has-content"),this.config.className&&rt.addClasses(e,this.config.className),e.style.opacity=`${this.config.opacity}`,e.style.zIndex=`${30+this.config.zIndex}`,this.config.style&&Object.assign(e.style,this.config.style)}},Na=class extends Pc{constructor(t,e,n){super(t,e,n)}afterCreateElement(){super.afterCreateElement(),this.domElement.addEventListener("transitionend",()=>{this.domElement.style.transition=""})}render({viewerPosition:t,zoomLevel:e,hoveringMarker:n}){this.__updateSize();const i=this.viewer.dataHelper.vector3ToViewerCoords(this.state.positions3D[0]);return i.x-=this.state.size.width*this.state.anchor.x,i.y-=this.state.size.height*this.state.anchor.y,this.state.positions3D[0].dot(this.viewer.state.direction)>0&&i.x+this.state.size.width>=0&&i.x-this.state.size.width<=this.viewer.state.size.width&&i.y+this.state.size.height>=0&&i.y-this.state.size.height<=this.viewer.state.size.height?(this.domElement.style.translate=`${i.x}px ${i.y}px 0px`,this.applyScale({zoomLevel:e,viewerPosition:t,mouseover:this===n}),i):null}update(t){if(super.update(t),!rt.isExtendedPosition(this.config.position))throw new Ye(`missing marker ${this.id} position`);try{this.state.position=this.viewer.dataHelper.cleanPosition(this.config.position)}catch(n){throw new Ye(`invalid marker ${this.id} position`,n)}this.state.positions3D=[this.viewer.dataHelper.sphericalCoordsToVector3(this.state.position)];const e=this.domElement;e.classList.add("psv-marker--normal"),this.config.scale&&Array.isArray(this.config.scale)&&(this.config.scale={zoom:this.config.scale}),typeof this.config.hoverScale=="boolean"?this.config.hoverScale=this.config.hoverScale?this.plugin.config.defaultHoverScale||$l:null:typeof this.config.hoverScale=="number"?this.config.hoverScale={amount:this.config.hoverScale}:this.config.hoverScale||(this.config.hoverScale=this.plugin.config.defaultHoverScale),this.config.hoverScale&&(this.config.hoverScale={...this.plugin.config.defaultHoverScale,...this.config.hoverScale}),e.style.rotate=this.config.rotation.roll!==0?Ic.radToDeg(this.config.rotation.roll)+"deg":null,e.style.transformOrigin=`${this.state.anchor.x*100}% ${this.state.anchor.y*100}%`}__updateSize(){if(!this.needsUpdateSize)return;const t=this.domElement,e=!this.state.visible||!this.state.size;if(e&&t.classList.add("psv-marker--transparent"),this.isSvg()){const n=t.firstElementChild.getBoundingClientRect();this.state.size={width:n.width,height:n.height}}else this.state.size={width:t.offsetWidth,height:t.offsetHeight};e&&t.classList.remove("psv-marker--transparent"),this.isSvg()&&(t.style.width=this.state.size.width+"px",t.style.height=this.state.size.height+"px"),this.type!=="element"&&(this.needsUpdateSize=!1)}applyScale({zoomLevel:t,viewerPosition:e,mouseover:n}){n!==null&&this.config.hoverScale&&(this.domElement.style.transition=`scale ${this.config.hoverScale.duration}ms ${this.config.hoverScale.easing}`);let i=1;if(typeof this.config.scale=="function")i=this.config.scale(t,e);else if(this.config.scale){if(Array.isArray(this.config.scale.zoom)){const[r,s]=this.config.scale.zoom;i*=r+(s-r)*Ms.EASINGS.inQuad(t/100)}if(Array.isArray(this.config.scale.yaw)){const[r,s]=this.config.scale.yaw,a=Ic.degToRad(this.viewer.state.hFov)/2,o=Math.abs(rt.getShortestArc(this.state.position.yaw,e.yaw));i*=s+(r-s)*Ms.EASINGS.outQuad(Math.max(0,(a-o)/a))}}n&&this.config.hoverScale&&(i*=this.config.hoverScale.amount),this.domElement.style.scale=`${i}`}},hb=`// https://www.8thwall.com/playground/chromakey-threejs

uniform sampler2D map;
uniform float alpha;
uniform bool keying;
uniform vec3 color;
uniform float similarity;
uniform float smoothness;
uniform float spill;

varying vec2 vUv;

vec2 RGBtoUV(vec3 rgb) {
    return vec2(
        rgb.r * -0.169 + rgb.g * -0.331 + rgb.b *  0.5    + 0.5,
        rgb.r *  0.5   + rgb.g * -0.419 + rgb.b * -0.081  + 0.5
    );
}

void main(void) {
    gl_FragColor = texture2D(map, vUv);

    if (keying) {
        float chromaDist = distance(RGBtoUV(gl_FragColor.rgb), RGBtoUV(color));

        float baseMask = chromaDist - similarity;
        float fullMask = pow(clamp(baseMask / smoothness, 0., 1.), 1.5);
        gl_FragColor.a *= fullMask * alpha;

        float spillVal = pow(clamp(baseMask / spill, 0., 1.), 1.5);
        float desat = clamp(gl_FragColor.r * 0.2126 + gl_FragColor.g * 0.7152 + gl_FragColor.b * 0.0722, 0., 1.);
        gl_FragColor.rgb = mix(vec3(desat, desat, desat), gl_FragColor.rgb, spillVal);
    } else {
        gl_FragColor.a *= alpha;
    }
}
`,db=`varying vec2 vUv;
uniform vec2 repeat;
uniform vec2 offset;

void main() {
    vUv = uv * repeat + offset;
    gl_Position = projectionMatrix *  modelViewMatrix * vec4( position, 1.0 );
}
`,ub=class extends Lm{get map(){return this.uniforms.map.value}set map(t){this.uniforms.map.value=t}set alpha(t){this.uniforms.alpha.value=t}get offset(){return this.uniforms.offset.value}get repeat(){return this.uniforms.repeat.value}set chromaKey(t){this.uniforms.keying.value=(t==null?void 0:t.enabled)===!0,t!=null&&t.enabled&&(typeof t.color=="object"&&"r"in t.color?this.uniforms.color.value.set(t.color.r/255,t.color.g/255,t.color.b/255):this.uniforms.color.value.set(t.color??65280),this.uniforms.similarity.value=t.similarity??.2,this.uniforms.smoothness.value=t.smoothness??.2)}constructor(t){super({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{map:{value:t==null?void 0:t.map},repeat:{value:new Nc(1,1)},offset:{value:new Nc(0,0)},alpha:{value:(t==null?void 0:t.alpha)??1},keying:{value:!1},color:{value:new Im(65280)},similarity:{value:.2},smoothness:{value:.2},spill:{value:.1}},vertexShader:db,fragmentShader:hb}),this.chromaKey=t==null?void 0:t.chromaKey}};function fb({src:t,withCredentials:e,muted:n,autoplay:i}){const r=document.createElement("video");return r.crossOrigin=e?"use-credentials":"anonymous",r.loop=!0,r.playsInline=!0,r.autoplay=i,r.muted=n,r.preload="metadata",t instanceof MediaStream?r.srcObject=t:r.src=t,r}function pb(t,e,n){const[i,r]=t,[s,a]=e,o=rt.greatArcDistance(t,e),l=Math.sin((1-n)*o)/Math.sin(o),c=Math.sin(n*o)/Math.sin(o),d=l*Math.cos(r)*Math.cos(i)+c*Math.cos(a)*Math.cos(s),p=l*Math.cos(r)*Math.sin(i)+c*Math.cos(a)*Math.sin(s),m=l*Math.sin(r)+c*Math.sin(a);return[Math.atan2(p,d),Math.atan2(m,Math.sqrt(d*d+p*p))]}function mb(t){const e=[t[0]];let n=0;for(let i=1;i<t.length;i++){const r=t[i-1][0]-t[i][0];r>Math.PI?n+=1:r<-Math.PI&&(n-=1),e.push([t[i][0]+n*2*Math.PI,t[i][1]])}return e}function um(t){return t.reduce((e,n)=>e.add(n),new Ln).normalize()}function gb(t){const e=mb(t);let n=0;const i=[];for(let s=0;s<e.length-1;s++){const a=rt.greatArcDistance(e[s],e[s+1])*Ms.SPHERE_RADIUS;i.push(a),n+=a}let r=0;for(let s=0;s<e.length-1;s++){if(r+i[s]>n/2){const a=(n/2-r)/i[s];return pb(e[s],e[s+1],a)}r+=i[s]}return e[Math.round(e.length/2)]}var ra=new Ln,rd=new Ln,Fo=new Ln,sd=new Ln,ad=new Ln,od=new Ln;function vb(t,e,n){ra.copy(n).normalize(),rd.crossVectors(t,e).normalize(),Fo.crossVectors(rd,t).normalize(),sd.copy(t).multiplyScalar(-ra.dot(Fo)),ad.copy(Fo).multiplyScalar(ra.dot(t));const i=new Ln().addVectors(sd,ad).normalize();return od.crossVectors(i,ra),i.applyAxisAngle(od,.01).multiplyScalar(Ms.SPHERE_RADIUS)}var _b=class extends dm{get threeElement(){return this.element}get threeMesh(){return this.threeElement.children[0]}get video(){return this.type==="videoLayer"?this.threeMesh.material.map.image:null}constructor(t,e,n){super(t,e,n)}is3d(){return!0}createElement(){const t=new ub({alpha:0}),e=new bm(1,1),n=new Sm(e,t);n.userData={[yt]:this},Object.defineProperty(n,"visible",{enumerable:!0,get:function(){return this.userData[yt].config.visible},set:function(i){this.userData[yt].config.visible=i}}),this.element=new Tm().add(n),this.type==="videoLayer"&&this.viewer.needsContinuousUpdate(!0)}destroy(){delete this.threeMesh.userData[yt],this.type==="videoLayer"&&(this.video.pause(),this.viewer.needsContinuousUpdate(!1)),super.destroy()}render(){return this.viewer.renderer.isObjectVisible(this.threeMesh)?this.viewer.dataHelper.sphericalCoordsToViewerCoords(this.state.position):null}update(t){var r,s,a;super.update(t);const e=this.threeMesh,n=e.parent,i=e.material;if(rt.isExtendedPosition(this.config.position)){try{this.state.position=this.viewer.dataHelper.cleanPosition(this.config.position)}catch(l){throw new Ye(`invalid marker ${this.id} position`,l)}if(!this.config.size)throw new Ye(`missing marker ${this.id} size`);this.state.size=this.config.size,e.scale.set(this.config.size.width/100,this.config.size.height/100,1),e.position.set(e.scale.x*(.5-this.state.anchor.x),e.scale.y*(this.state.anchor.y-.5),0),e.rotation.set(0,0,0),this.viewer.dataHelper.sphericalCoordsToVector3(this.state.position,n.position),n.lookAt(0,n.position.y,0),e.rotateY(-this.config.rotation.yaw),e.rotateX(-this.config.rotation.pitch),e.rotateZ(-this.config.rotation.roll);const o=e.geometry.getAttribute("position");this.state.positions3D=[0,1,3,2].map(l=>{const c=new Ln;return c.fromBufferAttribute(o,l),e.localToWorld(c)})}else{if(((r=this.config.position)==null?void 0:r.length)!==4)throw new Ye(`missing marker ${this.id} position`);let o;try{o=this.config.position.map(p=>this.viewer.dataHelper.cleanPosition(p))}catch(p){throw new Ye(`invalid marker ${this.id} position`,p)}const l=o.map(p=>this.viewer.dataHelper.sphericalCoordsToVector3(p)),c=um(l);this.state.position=this.viewer.dataHelper.vector3ToSphericalCoords(c),this.state.positions3D=l;const d=e.geometry.getAttribute("position");[l[0],l[1],l[3],l[2]].forEach((p,m)=>{d.setX(m,p.x),d.setY(m,p.y),d.setZ(m,p.z)}),d.needsUpdate=!0,this.__setTextureWrap(i)}switch(this.type){case"videoLayer":if(this.definition!==this.config.videoLayer){(s=i.map)==null||s.dispose();const o=fb({src:this.config.videoLayer,withCredentials:this.viewer.config.withCredentials(this.config.videoLayer),muted:!0,autoplay:this.config.autoplay??!0}),l=new Cm(o);i.map=l,i.alpha=0,o.addEventListener("loadedmetadata",()=>{this.viewer&&(i.alpha=this.config.opacity,rt.isExtendedPosition(this.config.position)||(e.material.userData[yt]={width:o.videoWidth,height:o.videoHeight},this.__setTextureWrap(i)))},{once:!0}),o.autoplay&&o.play(),this.definition=this.config.videoLayer}else i.alpha=this.config.opacity;break;case"imageLayer":if(this.definition!==this.config.imageLayer){(a=i.map)==null||a.dispose();const o=new Am;i.map=o,i.alpha=0,this.viewer.textureLoader.loadImage(this.config.imageLayer).then(l=>{this.viewer&&(rt.isExtendedPosition(this.config.position)||(e.material.userData[yt]={width:l.width,height:l.height},this.__setTextureWrap(i)),o.image=l,o.anisotropy=4,o.needsUpdate=!0,i.alpha=this.config.opacity,this.viewer.needsUpdate())}),this.definition=this.config.imageLayer}else i.alpha=this.config.opacity;break}i.chromaKey=this.config.chromaKey,e.renderOrder=1e3+this.config.zIndex,e.geometry.boundingBox=null}__setTextureWrap(t){const e=t.userData[yt];if(!e||!e.height||!e.width){t.repeat.set(1,1),t.offset.set(0,0);return}const n=this.config.position.map(p=>this.viewer.dataHelper.cleanPosition(p)),i=rt.greatArcDistance([n[0].yaw,n[0].pitch],[n[1].yaw,n[1].pitch]),r=rt.greatArcDistance([n[3].yaw,n[3].pitch],[n[2].yaw,n[2].pitch]),s=rt.greatArcDistance([n[1].yaw,n[1].pitch],[n[2].yaw,n[2].pitch]),a=rt.greatArcDistance([n[0].yaw,n[0].pitch],[n[3].yaw,n[3].pitch]),o=(i+r)/(s+a),l=e.width/e.height;let c=0,d=0;o<l?c=l-o:d=1/l-1/o,t.repeat.set(1-c,1-d),t.offset.set(c/2,d/2)}},xb=class extends Pc{constructor(t,e,n){super(t,e,n),this.viewportIntersection=!1}get threeElement(){return this.object}isCss3d(){return!0}createElement(){this.element=document.createElement("div"),this.object=new ab(this.element),this.object.userData={[yt]:this},Object.defineProperty(this.object,"visible",{enumerable:!0,get:function(){return this.userData[yt].config.visible},set:function(t){this.userData[yt].config.visible=t}}),this.afterCreateElement()}destroy(){delete this.object.userData[yt],delete this.object,super.destroy()}render({viewerPosition:t,zoomLevel:e}){var r,s;const n=this.domElement;if(this.state.size={width:n.offsetWidth,height:n.offsetHeight},this.state.positions3D[0].dot(this.viewer.state.direction)>0&&this.viewportIntersection){const a=this.viewer.dataHelper.sphericalCoordsToViewerCoords(this.state.position);return(s=(r=this.config.elementLayer).updateMarker)==null||s.call(r,{marker:this,position:a,viewerPosition:t,zoomLevel:e,viewerSize:this.viewer.state.size}),a}else return null}update(t){if(super.update(t),!rt.isExtendedPosition(this.config.position))throw new Ye(`missing marker ${this.id} position`);try{this.state.position=this.viewer.dataHelper.cleanPosition(this.config.position)}catch(i){throw new Ye(`invalid marker ${this.id} position`,i)}this.state.positions3D=[this.viewer.dataHelper.sphericalCoordsToVector3(this.state.position)];const e=this.threeElement,n=this.domElement;n.classList.add("psv-marker--css3d"),n.childNodes.forEach(i=>i.remove()),n.appendChild(this.config.elementLayer),this.config.elementLayer.style.display="block",e.position.copy(this.state.positions3D[0]).multiplyScalar(100),e.lookAt(0,this.state.positions3D[0].y*100,0),e.rotateY(-this.config.rotation.yaw),e.rotateX(-this.config.rotation.pitch),e.rotateZ(-this.config.rotation.roll)}},yb=class extends Na{constructor(t,e,n){super(t,e,n)}isNormal(){return!0}createElement(){this.element=document.createElement("div"),this.afterCreateElement()}render(t){var n,i;const e=super.render(t);return e&&this.type==="element"&&((i=(n=this.config.element).updateMarker)==null||i.call(n,{marker:this,position:e,viewerPosition:t.viewerPosition,zoomLevel:t.zoomLevel,viewerSize:this.viewer.state.size})),e}update(t){super.update(t);const e=this.domElement;if(this.config.image&&!this.config.size)throw new Ye(`missing marker ${this.id} size`);switch(this.config.size?(this.needsUpdateSize=!1,this.state.size=this.config.size,e.style.width=this.config.size.width+"px",e.style.height=this.config.size.height+"px"):this.needsUpdateSize=!0,this.type){case"image":this.definition=this.config.image,e.style.backgroundImage=`url("${this.config.image}")`;break;case"html":this.definition=this.config.html,e.innerHTML=this.config.html;break;case"element":this.definition!==this.config.element&&(this.definition=this.config.element,e.childNodes.forEach(n=>n.remove()),e.appendChild(this.config.element),this.config.element.style.display="block");break}}},Eb=class extends Pc{constructor(t,e,n){super(t,e,n)}createElement(){this.element=document.createElementNS(Ia,"path"),this.element[yt]=this}isPoly(){return!0}get isPixels(){return this.type==="polygonPixels"||this.type==="polylinePixels"}get isPolygon(){return this.type==="polygon"||this.type==="polygonPixels"}get isPolyline(){return this.type==="polyline"||this.type==="polylinePixels"}get coords(){return this.definition}render(){const t=this.__getAllPolyPositions();if(t[0].length>(this.isPolygon?2:1)){const n=this.viewer.dataHelper.sphericalCoordsToViewerCoords(this.state.position),i=t.filter(r=>r.length>0).map(r=>{let s="M";return s+=r.map(a=>`${a.x-n.x},${a.y-n.y}`).join("L"),this.isPolygon&&(s+="Z"),s}).join(" ");return this.domElement.setAttributeNS(null,"d",i),this.domElement.setAttributeNS(null,"transform",`translate(${n.x} ${n.y})`),n}else return null}update(t){super.update(t);const e=this.domElement;e.classList.add("psv-marker--poly"),this.config.svgStyle?(Object.entries(this.config.svgStyle).forEach(([n,i])=>{e.setAttributeNS(null,rt.dasherize(n),i)}),this.isPolyline&&!this.config.svgStyle.fill&&e.setAttributeNS(null,"fill","none")):this.isPolygon?e.setAttributeNS(null,"fill","rgba(0,0,0,0.5)"):this.isPolyline&&(e.setAttributeNS(null,"fill","none"),e.setAttributeNS(null,"stroke","rgb(0,0,0)"));try{let n=this.config[this.type];if(!Array.isArray(n[0])&&typeof n[0]!="object")for(let i=0;i<n.length;i++)n.splice(i,2,[n[i],n[i+1]]);if(!Array.isArray(n[0][0])&&typeof n[0][0]!="object"&&(n=[n]),this.isPolyline&&n.length>1)throw new Ye("polylines cannot have holes");this.isPixels?this.definition=n.map(i=>i.map(r=>{let s;return rt.isExtendedPosition(r)?s=this.viewer.dataHelper.cleanPosition(r):s=this.viewer.dataHelper.textureCoordsToSphericalCoords({textureX:r[0],textureY:r[1]}),[s.yaw,s.pitch]})):this.definition=n.map(i=>i.map(r=>{let s;return rt.isExtendedPosition(r)?s=this.viewer.dataHelper.cleanPosition(r):s=this.viewer.dataHelper.cleanPosition({yaw:r[0],pitch:r[1]}),[s.yaw,s.pitch]}))}catch(n){throw new Ye(`invalid marker ${this.id} position`,n)}if(this.positions3D=this.coords.map(n=>n.map(i=>this.viewer.dataHelper.sphericalCoordsToVector3({yaw:i[0],pitch:i[1]}))),this.isPolygon){const n=um(this.positions3D[0]);this.state.position=this.viewer.dataHelper.vector3ToSphericalCoords(n)}else{const n=gb(this.coords[0]);this.state.position={yaw:n[0],pitch:n[1]}}this.state.positions3D=this.positions3D[0]}__getAllPolyPositions(){return this.positions3D.map(t=>this.__getPolyPositions(t))}__getPolyPositions(t){const e=t.length,n=t.map(r=>({vector:r,visible:r.dot(this.viewer.state.direction)>0})),i=[];return n.forEach((r,s)=>{r.visible||[s===0?n[e-1]:n[s-1],s===e-1?n[0]:n[s+1]].forEach(o=>{o.visible&&i.push({visible:o.vector,invisible:r.vector,index:s})})}),i.reverse().forEach(r=>{n.splice(r.index,0,{vector:vb(r.visible,r.invisible,this.viewer.state.direction),visible:!0})}),n.filter(r=>r.visible).map(r=>this.viewer.dataHelper.vector3ToViewerCoords(r.vector))}},Mb=class extends Na{get svgElement(){return this.domElement.firstElementChild}constructor(t,e,n){super(t,e,n)}isSvg(){return!0}createElement(){const t=this.type==="square"?"rect":this.type,e=document.createElementNS(Ia,t);this.element=document.createElementNS(Ia,"svg"),this.element.appendChild(e),this.afterCreateElement()}update(t){super.update(t);const e=this.svgElement;switch(this.needsUpdateSize=!0,this.type){case"square":this.definition={x:0,y:0,width:this.config.square,height:this.config.square};break;case"rect":Array.isArray(this.config.rect)?this.definition={x:0,y:0,width:this.config.rect[0],height:this.config.rect[1]}:this.definition={x:0,y:0,width:this.config.rect.width,height:this.config.rect.height};break;case"circle":this.definition={cx:this.config.circle,cy:this.config.circle,r:this.config.circle};break;case"ellipse":Array.isArray(this.config.ellipse)?this.definition={cx:this.config.ellipse[0],cy:this.config.ellipse[1],rx:this.config.ellipse[0],ry:this.config.ellipse[1]}:this.definition={cx:this.config.ellipse.rx,cy:this.config.ellipse.ry,rx:this.config.ellipse.rx,ry:this.config.ellipse.ry};break;case"path":this.definition={d:this.config.path};break}Object.entries(this.definition).forEach(([n,i])=>{e.setAttributeNS(null,n,i)}),this.config.svgStyle?Object.entries(this.config.svgStyle).forEach(([n,i])=>{e.setAttributeNS(null,rt.dasherize(n),i)}):e.setAttributeNS(null,"fill","rgba(0,0,0,0.5)")}},wb=rt.getConfigParser({clickEventOnMarker:!1,gotoMarkerSpeed:"8rpm",markers:null,defaultHoverScale:null},{defaultHoverScale(t){return t?(t===!0&&(t=$l),typeof t=="number"&&(t={amount:t}),{...$l,...t}):null}});function bb(t){switch(Yl(t,!1)){case"image":case"html":case"element":return yb;case"imageLayer":case"videoLayer":return _b;case"elementLayer":return xb;case"polygon":case"polyline":case"polygonPixels":case"polylinePixels":return Eb;case"square":case"rect":case"circle":case"ellipse":case"path":return Mb;default:throw new Ye("invalid marker type")}}var Is=class fm extends Ip{constructor(e,n){super(e,n),this.markers={},this.state={allVisible:!0,showAllTooltips:!1,currentMarker:null,hoveringMarker:null,needsReRender:!1,lastClientX:null,lastClientY:null},this.container=document.createElement("div"),this.container.className="psv-markers",this.viewer.container.appendChild(this.container),this.container.addEventListener("contextmenu",i=>i.preventDefault()),this.svgContainer=document.createElementNS(Ia,"svg"),this.svgContainer.setAttribute("class","psv-markers-svg-container"),this.container.appendChild(this.svgContainer),this.css3DContainer=new cb(e),this.container.appendChild(this.css3DContainer.element),this.container.addEventListener("mouseenter",this,!0),this.container.addEventListener("mouseleave",this,!0),this.container.addEventListener("mousemove",this,!0)}static withConfig(e){return[fm,e]}init(){super.init(),rt.checkStylesheet(this.viewer.container,"markers-plugin"),this.viewer.addEventListener(Qe.ClickEvent.type,this),this.viewer.addEventListener(Qe.DoubleClickEvent.type,this),this.viewer.addEventListener(Qe.RenderEvent.type,this),this.viewer.addEventListener(Qe.ConfigChangedEvent.type,this),this.viewer.addEventListener(Qe.ObjectEnterEvent.type,this),this.viewer.addEventListener(Qe.ObjectHoverEvent.type,this),this.viewer.addEventListener(Qe.ObjectLeaveEvent.type,this),this.viewer.addEventListener(Qe.ReadyEvent.type,this,{once:!0})}destroy(){this.clearMarkers(!1),this.viewer.unobserveObjects(yt),this.viewer.removeEventListener(Qe.ClickEvent.type,this),this.viewer.removeEventListener(Qe.DoubleClickEvent.type,this),this.viewer.removeEventListener(Qe.RenderEvent.type,this),this.viewer.removeEventListener(Qe.ObjectEnterEvent.type,this),this.viewer.removeEventListener(Qe.ObjectHoverEvent.type,this),this.viewer.removeEventListener(Qe.ObjectLeaveEvent.type,this),this.viewer.removeEventListener(Qe.ReadyEvent.type,this),this.css3DContainer.destroy(),this.viewer.container.removeChild(this.container),super.destroy()}handleEvent(e){var n;switch(e.type){case Qe.ReadyEvent.type:this.config.markers&&(this.setMarkers(this.config.markers),delete this.config.markers);break;case Qe.RenderEvent.type:this.renderMarkers();break;case Qe.ClickEvent.type:this.__onClick(e,!1);break;case Qe.DoubleClickEvent.type:this.__onClick(e,!0);break;case Qe.ObjectEnterEvent.type:case Qe.ObjectLeaveEvent.type:case Qe.ObjectHoverEvent.type:if(e.userDataKey===yt){const i=e.originalEvent,r=e.object.userData[yt];switch(e.type){case Qe.ObjectEnterEvent.type:(n=r.config.style)!=null&&n.cursor?this.viewer.setCursor(r.config.style.cursor):(r.config.tooltip||r.config.content)&&this.viewer.setCursor("pointer"),this.__onEnterMarker(i,r);break;case Qe.ObjectLeaveEvent.type:this.viewer.setCursor(null),this.__onLeaveMarker(r);break;case Qe.ObjectHoverEvent.type:this.__onHoverMarker(i,r);break}}break;case"mouseenter":{const i=this.__getTargetMarker(rt.getEventTarget(e));this.__onEnterMarker(e,i);break}case"mouseleave":{const i=this.__getTargetMarker(rt.getEventTarget(e));this.__onLeaveMarker(i);break}case"mousemove":{const i=this.__getTargetMarker(rt.getEventTarget(e),!0);this.__onHoverMarker(e,i);break}}}toggleAllMarkers(){this.state.allVisible?this.hideAllMarkers():this.showAllMarkers()}showAllMarkers(){this.state.allVisible=!0,Object.values(this.markers).forEach(e=>{e.config.visible=!0}),this.renderMarkers(),this.dispatchEvent(new fs)}hideAllMarkers(){this.state.allVisible=!1,Object.values(this.markers).forEach(e=>{e.config.visible=!1}),this.renderMarkers(),this.dispatchEvent(new us)}toggleAllTooltips(){this.state.showAllTooltips?this.hideAllTooltips():this.showAllTooltips()}showAllTooltips(){this.state.showAllTooltips=!0,Object.values(this.markers).forEach(e=>{e.state.staticTooltip=!0,e.showTooltip()})}hideAllTooltips(){this.state.showAllTooltips=!1,Object.values(this.markers).forEach(e=>{e.state.staticTooltip=!1,e.hideTooltip()})}getNbMarkers(){return Object.keys(this.markers).length}getMarkers(){return Object.values(this.markers)}addMarker(e,n=!0){if(this.markers[e.id])throw new Ye(`marker "${e.id}" already exists`);const i=new(bb(e))(this.viewer,this,e);i.isPoly()?this.svgContainer.appendChild(i.domElement):i.isCss3d()?this.css3DContainer.addObject(i):i.is3d()?this.viewer.renderer.addObject(i.threeElement):this.container.appendChild(i.domElement),this.markers[i.id]=i,this.state.showAllTooltips&&(i.state.staticTooltip=!0),n&&this.__afterChangeMarkers()}getMarker(e){const n=typeof e=="object"?e.id:e;if(!this.markers[n])throw new Ye(`cannot find marker "${n}"`);return this.markers[n]}getCurrentMarker(){return this.state.currentMarker}updateMarker(e,n=!0){var r;const i=this.getMarker(e.id);i.update(e),n&&(this.__afterChangeMarkers(),(i===this.state.hoveringMarker&&((r=i.config.tooltip)==null?void 0:r.trigger)==="hover"||i.state.staticTooltip)&&i.showTooltip(this.state.lastClientX,this.state.lastClientY,!0))}removeMarker(e,n=!0){const i=this.getMarker(e);i.isPoly()?this.svgContainer.removeChild(i.domElement):i.isCss3d()?this.css3DContainer.removeObject(i):i.is3d()?this.viewer.renderer.removeObject(i.threeElement):this.container.removeChild(i.domElement),this.state.hoveringMarker===i&&(this.state.hoveringMarker=null),this.state.currentMarker===i&&(this.state.currentMarker=null),i.destroy(),delete this.markers[i.id],n&&this.__afterChangeMarkers()}removeMarkers(e,n=!0){e.forEach(i=>this.removeMarker(i,!1)),n&&this.__afterChangeMarkers()}setMarkers(e,n=!0){this.clearMarkers(!1),e==null||e.forEach(i=>{this.addMarker(i,!1)}),n&&this.__afterChangeMarkers()}clearMarkers(e=!0){Object.keys(this.markers).forEach(n=>{this.removeMarker(n,!1)}),e&&this.__afterChangeMarkers()}gotoMarker(e,n=this.config.gotoMarkerSpeed){const i=this.getMarker(e);return n?this.viewer.animate({...i.state.position,zoom:i.config.zoomLvl,speed:n}).then(()=>{this.dispatchEvent(new Xl(i))}):(this.viewer.rotate(i.state.position),rt.isNil(i.config.zoomLvl)||this.viewer.zoom(i.config.zoomLvl),this.dispatchEvent(new Xl(i)),Promise.resolve())}hideMarker(e){this.toggleMarker(e,!1)}showMarker(e){this.toggleMarker(e,!0)}showMarkerTooltip(e){const n=this.getMarker(e);n.state.staticTooltip=!0,n.showTooltip()}hideMarkerTooltip(e){const n=this.getMarker(e);n.state.staticTooltip=!1,n.hideTooltip()}toggleMarker(e,n){const i=this.getMarker(e);i.config.visible=rt.isNil(n)?!i.config.visible:n,this.renderMarkers()}showMarkerPanel(e){const n=this.getMarker(e);n.config.content?this.viewer.panel.show({id:jr,content:n.config.content}):this.hideMarkerPanel()}hideMarkerPanel(){this.viewer.panel.hide(jr)}toggleMarkersList(){this.viewer.panel.isVisible(mr)?this.hideMarkersList():this.showMarkersList()}showMarkersList(){let e=[];Object.values(this.markers).forEach(i=>{i.config.visible&&!i.config.hideList&&e.push(i)});const n=new cm(e);this.dispatchEvent(n),e=n.markers,this.viewer.panel.show({id:mr,content:rb(e,this.viewer.config.lang[bs.id]),noMargin:!0,clickHandler:i=>{const r=rt.getClosest(i,".psv-panel-menu-item"),s=r?r.dataset[yt]:void 0;if(s){const a=this.getMarker(s);this.dispatchEvent(new Zp(a)),this.gotoMarker(a.id),this.hideMarkersList()}}})}hideMarkersList(){this.viewer.panel.hide(mr)}renderMarkers(){if(this.state.needsReRender){this.state.needsReRender=!1;return}const e=this.viewer.getZoomLevel(),n=this.viewer.getPosition(),i=this.state.hoveringMarker;Object.values(this.markers).forEach(r=>{let s=r.config.visible,a=!1,o=null;s&&(o=r.render({viewerPosition:n,zoomLevel:e,hoveringMarker:i}),s=!!o),a=r.state.visible!==s,r.state.visible=s,r.state.position2D=o,r.domElement&&rt.toggleClass(r.domElement,"psv-marker--visible",s),s?r.state.staticTooltip?r.showTooltip():r!==this.state.hoveringMarker&&r.hideTooltip():r.hideTooltip(),a&&(this.dispatchEvent(new Op(r,s)),(r.is3d()||r.isCss3d())&&(this.state.needsReRender=!0))}),this.state.needsReRender&&this.viewer.needsUpdate()}__getTargetMarker(e,n=!1){if(e instanceof Node){const i=n?rt.getClosest(e,".psv-marker"):e;return i?i[yt]:void 0}else return Array.isArray(e)?e.map(i=>i.userData[yt]).filter(i=>!!i).sort((i,r)=>r.config.zIndex-i.config.zIndex)[0]:null}__onEnterMarker(e,n){var i;n&&(this.state.hoveringMarker=n,this.state.lastClientX=e.clientX,this.state.lastClientY=e.clientY,this.dispatchEvent(new Wp(n)),n instanceof Na&&n.applyScale({zoomLevel:this.viewer.getZoomLevel(),viewerPosition:this.viewer.getPosition(),mouseover:!0}),!n.state.staticTooltip&&((i=n.config.tooltip)==null?void 0:i.trigger)==="hover"&&n.showTooltip(e.clientX,e.clientY))}__onLeaveMarker(e){var n;e&&(this.dispatchEvent(new Hp(e)),e instanceof Na&&e.applyScale({zoomLevel:this.viewer.getZoomLevel(),viewerPosition:this.viewer.getPosition(),mouseover:!1}),this.state.hoveringMarker=null,!e.state.staticTooltip&&((n=e.config.tooltip)==null?void 0:n.trigger)==="hover"?e.hideTooltip():e.state.staticTooltip&&e.showTooltip())}__onHoverMarker(e,n){var i;n&&(this.state.lastClientX=e.clientX,this.state.lastClientY=e.clientY,(n.isPoly()||n.is3d()||n.isCss3d())&&((i=n.config.tooltip)==null?void 0:i.trigger)==="hover"&&n.showTooltip(e.clientX,e.clientY))}__onClick(e,n){var a,o;const i=this.__getTargetMarker(e.data.objects),s=this.__getTargetMarker(e.data.target,!0)||i;this.state.currentMarker&&this.state.currentMarker!==s&&(this.dispatchEvent(new Qp(this.state.currentMarker)),this.viewer.panel.hide(jr),!this.state.showAllTooltips&&((a=this.state.currentMarker.config.tooltip)==null?void 0:a.trigger)==="click"&&this.hideMarkerTooltip(this.state.currentMarker.id),this.state.currentMarker=null),s&&(this.state.currentMarker=s,this.dispatchEvent(new Yp(s,n,e.data.rightclick)),this.config.clickEventOnMarker?e.data.marker=s:e.stopImmediatePropagation(),this.markers[s.id]&&!e.data.rightclick&&(((o=s.config.tooltip)==null?void 0:o.trigger)==="click"?s.tooltip?this.hideMarkerTooltip(s.id):this.showMarkerTooltip(s.id):this.showMarkerPanel(s.id)))}__afterChangeMarkers(){this.__refreshUi(),this.__checkObjectsObserver(),this.viewer.needsUpdate(),this.dispatchEvent(new rm(this.getMarkers()))}__refreshUi(){var n,i;const e=Object.values(this.markers).filter(r=>!r.config.hideList).length;e===0?(this.viewer.panel.hide(jr),this.viewer.panel.hide(mr)):this.viewer.panel.isVisible(mr)?this.showMarkersList():this.viewer.panel.isVisible(jr)&&(this.state.currentMarker?this.showMarkerPanel(this.state.currentMarker.id):this.viewer.panel.hide()),(n=this.viewer.navbar.getButton(bs.id,!1))==null||n.toggle(e>0),(i=this.viewer.navbar.getButton(eo.id,!1))==null||i.toggle(e>0)}__checkObjectsObserver(){Object.values(this.markers).some(n=>n.is3d())?this.viewer.observeObjects(yt):this.viewer.unobserveObjects(yt)}};Is.id="markers";Is.VERSION="5.14.0";Is.configParser=wb;Is.readonlyOptions=["markers"];var ld=Is;ti.lang[bs.id]="Markers";ti.lang[eo.id]="Markers list";Rc(bs,"caption:left");Rc(eo,"caption:left");const Sb=({panorama:t,onMarkerClick:e,onViewChange:n,onLoadComplete:i,onError:r,className:s="",style:a})=>{const o=Be.useRef(null),l=Be.useRef(null),[c,d]=Be.useState(!0),[p,m]=Be.useState(null);Be.useEffect(()=>{var w,M,g;if(o.current)try{const f=new Jw({container:o.current,panorama:t.imageUrl,plugins:[[ld,{markers:t.markers.map(b=>({id:b.id,position:{yaw:b.position.x,pitch:b.position.y},image:v(b.type),size:{width:32,height:32},anchor:"bottom center",tooltip:{content:b.title,position:"top center"},data:b}))}]],defaultYaw:((w=t.initialView)==null?void 0:w.yaw)||0,defaultPitch:((M=t.initialView)==null?void 0:M.pitch)||0,defaultZoomLvl:(g=t.initialView)!=null&&g.fov?(120-t.initialView.fov)/60:50,minFov:30,maxFov:120,navbar:["zoom","move","fullscreen"]});return l.current=f,f.addEventListener("ready",()=>{d(!1),i&&i()}),f.addEventListener("panorama-error",b=>{m("Failed to load panorama"),d(!1),r&&r(new Error((b==null?void 0:b.message)||"Failed to load panorama"))}),n&&f.addEventListener("position-updated",b=>{n({pitch:b.pitch,yaw:b.yaw,fov:120-b.zoomLevel*60})}),f.getPlugin(ld).addEventListener("select-marker",b=>{const T=b.marker.data;e&&T&&e(T)}),()=>{l.current&&l.current.destroy()}}catch(f){m("Failed to initialize panorama viewer"),d(!1),r&&f instanceof Error&&r(f)}},[t,e,n,i,r]);const v=w=>{switch(w){case"navigation":return"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTQiIGZpbGw9IiMyNTYzZWIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iNCIvPgo8cGF0aCBkPSJtMTYgOSA0IDcgLTQgLTIgLTQgMiA0IC03eiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+";case"information":return"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTQiIGZpbGw9IiNmNTllMGIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iNCIvPgo8dGV4dCB4PSIxNiIgeT0iMjEiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5pPC90ZXh0Pgo8L3N2Zz4=";case"feature":return"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTQiIGZpbGw9IiMxMGI5ODEiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iNCIvPgo8cGF0aCBkPSJtMTEgMTYgMyAzIDcgLTciIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPg==";default:return"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTQiIGZpbGw9IiM2NDc0OGIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iNCIvPgo8L3N2Zz4="}};return p?A("div",{className:`photosphere-viewer error ${s}`,style:a,children:A("div",{className:"error-message",children:A("p",{children:p})})}):X("div",{className:`photosphere-viewer ${s}`,style:a,children:[A("div",{ref:o,className:"photosphere-container"}),c&&A("div",{className:"photosphere-loading",children:A(Ha,{size:"lg",text:"Loading panorama..."})})]})},Tb=({panorama:t,onMarkerClick:e,onViewChange:n,onLoadComplete:i,onError:r,className:s="",style:a})=>{const o=Be.useRef(null),l=Be.useRef(null),c=Be.useRef(null),[d,p]=Be.useState(!0),[m,v]=Be.useState(null);Be.useEffect(()=>{if(o.current)try{const g=new Gr.Viewer(o.current,{controls:{mouseViewMode:"drag"},stageType:"webgl"});l.current=g;const f=new Gr.EquirectGeometry([{width:4e3}]),P=Gr.RectilinearView.limit.traditional(1024,100*Math.PI/180,120*Math.PI/180),b=new Gr.RectilinearView(t.initialView?{yaw:t.initialView.yaw,pitch:t.initialView.pitch,fov:t.initialView.fov*Math.PI/180}:null,P),T=Gr.ImageUrlSource.fromString(t.imageUrl),N=g.createScene({source:T,geometry:f,view:b,pinFirstLevel:!0});return c.current=N,t.markers.forEach(S=>{const _=w(S);N.hotspotContainer().createHotspot(_,{yaw:S.position.x,pitch:S.position.y}),_.addEventListener("click",()=>{e&&e(S),S.targetPanoramaId&&console.log("Navigate to panorama:",S.targetPanoramaId)})}),N.addEventListener("viewChange",()=>{if(n){const S=b.parameters();n({pitch:S.pitch,yaw:S.yaw,fov:S.fov*180/Math.PI})}}),N.switchTo().then(()=>{p(!1),i&&i()}).catch(S=>{v("Failed to load panorama"),p(!1),r&&r(new Error((S==null?void 0:S.message)||"Failed to load panorama"))}),()=>{l.current&&l.current.destroy()}}catch(g){v("Failed to initialize panorama viewer"),p(!1),r&&g instanceof Error&&r(g)}},[t,e,n,i,r]);const w=g=>{const f=document.createElement("div");return f.className=`marzipano-hotspot marzipano-hotspot--${g.type}`,f.innerHTML=`
      <div class="hotspot-icon">
        ${M(g.type)}
      </div>
      <div class="hotspot-tooltip">
        <div class="tooltip-content">
          <h3>${g.title}</h3>
          <p>${g.description}</p>
          ${g.infoContent?`
            <div class="info-content">
              <h4>${g.infoContent.title}</h4>
              <p>${g.infoContent.description}</p>
              ${g.infoContent.images?g.infoContent.images.map(P=>`<img src="${P}" alt="${g.infoContent.title}" class="info-image" />`).join(""):""}
            </div>
          `:""}
        </div>
      </div>
    `,f},M=g=>{switch(g){case"navigation":return`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L15.09 8.26L22 9L17 14.74L18.18 21.02L12 17.77L5.82 21.02L7 14.74L2 9L8.91 8.26L12 2Z"/>
        </svg>`;case"information":return`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="16" x2="12" y2="12"/>
          <line x1="12" y1="8" x2="12.01" y2="8"/>
        </svg>`;case"feature":return`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <polyline points="9,11 12,14 22,4"/>
          <path d="m21,3-6.5,18a.55.55,0,0,1-1,0l-3.17-5.2L4.24,12.74a.55.55,0,0,1,0-1L21,3Z"/>
        </svg>`;default:return`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="8"/>
        </svg>`}};return m?A("div",{className:`marzipano-viewer error ${s}`,style:a,children:A("div",{className:"error-message",children:A("p",{children:m})})}):X("div",{className:`marzipano-viewer ${s}`,style:a,children:[A("div",{ref:o,className:"marzipano-container"}),d&&A("div",{className:"marzipano-loading",children:A(Ha,{size:"lg",text:"Loading panorama..."})})]})},ko=[{id:"living-room",title:"Modern Living Room",imageUrl:"https://pannellum.org/images/alma.jpg",thumbnailUrl:"https://pannellum.org/images/alma-thumb.jpg",initialView:{pitch:0,yaw:0,fov:100},markers:[{id:"kitchen",position:{x:.5,y:.1,z:-.8},title:"Kitchen View",description:"Navigate to kitchen area",type:"navigation",targetPanoramaId:"kitchen"},{id:"balcony-info",position:{x:-.7,y:.2,z:.5},title:"Balcony Access",description:"Private balcony with city views",type:"information",infoContent:{title:"Private Balcony",description:"Enjoy stunning city views from your private balcony. Perfect for morning coffee or evening relaxation.",images:[]}}],metadata:{captureDate:"2024-01-15",location:"Living Room",photographer:"Professional Photography"}},{id:"kitchen",title:"Modern Kitchen",imageUrl:"https://pannellum.org/images/bma-0.jpg",thumbnailUrl:"https://pannellum.org/images/bma-0.jpg",initialView:{pitch:0,yaw:180,fov:100},markers:[{id:"living-room-nav",position:{x:.8,y:.1,z:.3},title:"Living Room",description:"Return to living room",type:"navigation",targetPanoramaId:"living-room"},{id:"appliances",position:{x:-.2,y:-.1,z:-.9},title:"Premium Appliances",description:"High-end kitchen appliances included",type:"feature",infoContent:{title:"Premium Kitchen Appliances",description:"All units come with premium stainless steel appliances including refrigerator, dishwasher, and gas range.",images:[]}}],metadata:{captureDate:"2024-01-15",location:"Kitchen",photographer:"Professional Photography"}}],Ab=()=>{var d,p;const[t,e]=Be.useState(ko[0]);Be.useState("panolens");const[n,i]=Be.useState(!1),[r,s]=Be.useState(null),a=m=>{if(m.type==="navigation"&&m.targetPanoramaId){const v=ko.find(w=>w.id===m.targetPanoramaId);v&&e(v)}else s(m),i(!0)},o=m=>{console.log("View changed:",m)},l=()=>{console.log("Panorama loaded")},c=m=>{console.error("Panorama error:",m)};return X("div",{className:"panorama-explorer",children:[X("div",{className:"explorer-container",children:[X("div",{className:"panorama-section",children:[X("div",{className:"panorama-header",children:[X("div",{className:"panorama-info",children:[A("h1",{children:t.title}),X("p",{className:"panorama-meta",children:["📍 ",(d=t.metadata)==null?void 0:d.location," • 📅 ",new Date(((p=t.metadata)==null?void 0:p.captureDate)||"").toLocaleDateString()]})]}),A("div",{className:"panorama-controls",children:A(Dt,{variant:"outline",size:"sm",onClick:()=>i(!n),children:n?"Hide Info":"Show Info"})})]}),A("div",{className:"panorama-viewer-container",children:A(Bd,{panorama:t,onMarkerClick:a,onViewChange:o,onLoadComplete:l,onError:c,className:"main-panorama-viewer"})})]}),A("div",{className:`side-panel ${n?"open":""}`,children:X(At,{className:"info-panel",children:[X("div",{className:"card__header",children:[A("h3",{className:"card__title",children:r?r.title:"Navigation"}),A(Dt,{variant:"ghost",size:"sm",onClick:()=>i(!1),className:"close-panel-btn",children:"✕"})]}),A("div",{className:"card__content",children:r?X("div",{className:"marker-details",children:[A("p",{className:"marker-description",children:r.description}),r.infoContent&&X("div",{className:"marker-info-content",children:[A("h4",{children:r.infoContent.title}),A("p",{children:r.infoContent.description})]}),A(Dt,{variant:"outline",size:"sm",onClick:()=>{s(null),i(!1)},children:"Close Details"})]}):X("div",{className:"navigation-panel",children:[A("h4",{children:"Available Views"}),A("div",{className:"panorama-list",children:ko.map(m=>{var v;return X("div",{className:`panorama-item ${m.id===t.id?"active":""}`,onClick:()=>e(m),children:[A("img",{src:m.thumbnailUrl,alt:m.title,className:"panorama-thumbnail"}),X("div",{className:"panorama-item-info",children:[A("h5",{children:m.title}),A("p",{children:(v=m.metadata)==null?void 0:v.location})]})]},m.id)})}),X("div",{className:"markers-info",children:[A("h4",{children:"Interactive Elements"}),A("div",{className:"markers-list",children:t.markers.map(m=>X("div",{className:"marker-info-item",children:[X("div",{className:"marker-type-icon",children:[m.type==="navigation"&&"🧭",m.type==="information"&&"ℹ️",m.type==="feature"&&"⭐"]}),X("div",{className:"marker-info-text",children:[A("h6",{children:m.title}),A("p",{children:m.description})]})]},m.id))})]})]})})]})})]}),A("div",{className:"instructions-overlay",children:A(At,{className:"instructions-card",children:A("div",{className:"card__content",children:X("div",{className:"instructions",children:[X("div",{className:"instruction-item",children:[A("span",{className:"instruction-icon",children:"🖱️"}),A("span",{children:"Click and drag to look around"})]}),X("div",{className:"instruction-item",children:[A("span",{className:"instruction-icon",children:"🔍"}),A("span",{children:"Scroll to zoom in/out"})]}),X("div",{className:"instruction-item",children:[A("span",{className:"instruction-icon",children:"📍"}),A("span",{children:"Click markers for more information"})]})]})})})})]})},Cb=({project:t,onContactClick:e,className:n=""})=>{const i=(s,a)=>new Intl.NumberFormat("en-US",{style:"currency",currency:a,minimumFractionDigits:0,maximumFractionDigits:0}).format(s),r=s=>new Date(s).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});return X("div",{className:`project-details ${n}`,children:[A(At,{className:"project-header",variant:"elevated",children:X("div",{className:"project-hero",children:[X("div",{className:"project-info",children:[A("h1",{className:"project-name",children:t.name}),X("div",{className:"project-location",children:[A("span",{className:"location-icon",children:"📍"}),X("span",{children:[t.location.address,", ",t.location.city]})]}),A("p",{className:"project-description",children:t.description})]}),X("div",{className:"project-pricing",children:[X("div",{className:"price-main",children:[A("span",{className:"price-label",children:"Starting from"}),A("span",{className:"price-value",children:i(t.pricing.startingPrice,t.pricing.currency)})]}),t.pricing.priceRange&&A("div",{className:"price-range",children:X("span",{className:"price-range-text",children:["Range: ",i(t.pricing.priceRange.min,t.pricing.currency)," - ",i(t.pricing.priceRange.max,t.pricing.currency)]})})]})]})}),X("div",{className:"info-grid",children:[X(At,{className:"developer-card",children:[A("div",{className:"card__header",children:A("h3",{className:"card__title",children:"Developer"})}),A("div",{className:"card__content",children:X("div",{className:"developer-info",children:[t.developer.logo&&A("img",{src:t.developer.logo,alt:t.developer.name,className:"developer-logo"}),X("div",{className:"developer-details",children:[A("h4",{children:t.developer.name}),t.developer.website&&A("a",{href:t.developer.website,target:"_blank",rel:"noopener noreferrer",className:"developer-website",children:"Visit Website"})]})]})})]}),X(At,{className:"specs-card",children:[A("div",{className:"card__header",children:A("h3",{className:"card__title",children:"Specifications"})}),A("div",{className:"card__content",children:X("div",{className:"specs-grid",children:[X("div",{className:"spec-item",children:[A("span",{className:"spec-label",children:"Total Units"}),A("span",{className:"spec-value",children:t.specifications.totalUnits})]}),X("div",{className:"spec-item",children:[A("span",{className:"spec-label",children:"Floors"}),A("span",{className:"spec-value",children:t.specifications.floors})]}),X("div",{className:"spec-item",children:[A("span",{className:"spec-label",children:"Completion"}),A("span",{className:"spec-value",children:r(t.specifications.completionDate)})]}),X("div",{className:"spec-item unit-types",children:[A("span",{className:"spec-label",children:"Unit Types"}),A("div",{className:"unit-type-tags",children:t.specifications.unitTypes.map((s,a)=>A("span",{className:"unit-type-tag",children:s},a))})]})]})})]})]}),X(At,{className:"features-card",children:[A("div",{className:"card__header",children:A("h3",{className:"card__title",children:"Features & Amenities"})}),A("div",{className:"card__content",children:A("div",{className:"features-grid",children:t.features.map(s=>X("div",{className:"feature-item",children:[s.icon&&A("div",{className:"feature-icon",children:A("img",{src:s.icon,alt:s.name})}),X("div",{className:"feature-details",children:[A("h4",{className:"feature-name",children:s.name}),A("p",{className:"feature-description",children:s.description})]})]},s.id))})})]}),X(At,{className:"contact-card",children:[A("div",{className:"card__header",children:A("h3",{className:"card__title",children:"Get in Touch"})}),A("div",{className:"card__content",children:X("div",{className:"contact-info",children:[X("div",{className:"contact-methods",children:[X("div",{className:"contact-item",children:[A("span",{className:"contact-icon",children:"📞"}),X("div",{className:"contact-details",children:[A("span",{className:"contact-label",children:"Phone"}),A("a",{href:`tel:${t.contactInfo.phone}`,className:"contact-value",children:t.contactInfo.phone})]})]}),X("div",{className:"contact-item",children:[A("span",{className:"contact-icon",children:"📧"}),X("div",{className:"contact-details",children:[A("span",{className:"contact-label",children:"Email"}),A("a",{href:`mailto:${t.contactInfo.email}`,className:"contact-value",children:t.contactInfo.email})]})]})]}),t.contactInfo.salesOffice&&X("div",{className:"sales-office",children:[A("h4",{children:"Sales Office"}),A("p",{className:"office-address",children:t.contactInfo.salesOffice.address}),X("p",{className:"office-hours",children:["Hours: ",t.contactInfo.salesOffice.hours]})]}),X("div",{className:"contact-actions",children:[A(Dt,{size:"lg",onClick:e,children:"Contact Developer"}),A(Dt,{variant:"outline",size:"lg",children:"Schedule Viewing"})]})]})})]})]})},Rb=({photos:t,categories:e,className:n=""})=>{var P;const[i,r]=Be.useState("all"),[s,a]=Be.useState(null),[o,l]=Be.useState(0),c=Be.useMemo(()=>[...e].sort((b,T)=>b.order-T.order),[e]),d=Be.useMemo(()=>i==="all"?t:t.filter(b=>b.category.id===i),[t,i]),p=Be.useMemo(()=>{const b={};return d.forEach(T=>{const N=T.category.id;b[N]||(b[N]=[]),b[N].push(T)}),b},[d]),m=b=>{a(b);const T=d.findIndex(N=>N.id===b.id);l(T)},v=()=>{a(null)},w=()=>{const b=o>0?o-1:d.length-1;l(b),a(d[b])},M=()=>{const b=o<d.length-1?o+1:0;l(b),a(d[b])},g=b=>new Date(b).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"}),f=b=>t.filter(T=>T.category.id===b).length;return X("div",{className:`photo-gallery ${n}`,children:[X(At,{className:"filter-card",children:[X("div",{className:"card__header",children:[A("h3",{className:"card__title",children:"Photo Gallery"}),X("p",{className:"card__subtitle",children:["Browse through ",t.length," photos across ",e.length," categories"]})]}),A("div",{className:"card__content",children:X("div",{className:"category-filters",children:[X(Dt,{variant:i==="all"?"primary":"outline",size:"sm",onClick:()=>r("all"),className:"category-button",children:["All Photos (",t.length,")"]}),c.map(b=>X(Dt,{variant:i===b.id?"primary":"outline",size:"sm",onClick:()=>r(b.id),className:"category-button",children:[b.name," (",f(b.id),")"]},b.id))]})})]}),A("div",{className:"photos-section",children:i==="all"?c.map(b=>{const T=p[b.id];return!T||T.length===0?null:X(At,{className:"category-section",children:[X("div",{className:"card__header",children:[A("h4",{className:"card__title",children:b.name}),b.description&&A("p",{className:"card__subtitle",children:b.description})]}),A("div",{className:"card__content",children:A("div",{className:"photo-grid",children:T.map(N=>A("div",{className:"photo-item",onClick:()=>m(N),children:X("div",{className:"photo-container",children:[A("img",{src:N.thumbnailUrl,alt:N.title,className:"photo-thumbnail",loading:"lazy"}),A("div",{className:"photo-overlay",children:X("div",{className:"photo-info",children:[A("h5",{className:"photo-title",children:N.title}),A("p",{className:"photo-date",children:g(N.captureDate)})]})})]})},N.id))})})]},b.id)}):X(At,{className:"photos-card",children:[X("div",{className:"card__header",children:[A("h4",{className:"card__title",children:((P=e.find(b=>b.id===i))==null?void 0:P.name)||"Photos"}),X("p",{className:"card__subtitle",children:[d.length," photo",d.length!==1?"s":""]})]}),A("div",{className:"card__content",children:A("div",{className:"photo-grid",children:d.map(b=>A("div",{className:"photo-item",onClick:()=>m(b),children:X("div",{className:"photo-container",children:[A("img",{src:b.thumbnailUrl,alt:b.title,className:"photo-thumbnail",loading:"lazy"}),A("div",{className:"photo-overlay",children:X("div",{className:"photo-info",children:[A("h5",{className:"photo-title",children:b.title}),A("p",{className:"photo-date",children:g(b.captureDate)})]})})]})},b.id))})})]})}),A(zd,{isOpen:!!s,onClose:v,size:"xl",className:"photo-modal",showCloseButton:!1,children:s&&X("div",{className:"lightbox",children:[X("div",{className:"lightbox-header",children:[X("div",{className:"lightbox-info",children:[A("h3",{className:"lightbox-title",children:s.title}),X("p",{className:"lightbox-meta",children:[s.category.name," • ",g(s.captureDate)]})]}),X("div",{className:"lightbox-controls",children:[X("span",{className:"image-counter",children:[o+1," of ",d.length]}),A(Dt,{variant:"ghost",size:"sm",onClick:v,children:"✕"})]})]}),X("div",{className:"lightbox-content",children:[A(Dt,{variant:"ghost",className:"nav-button nav-prev",onClick:w,disabled:d.length<=1,children:"‹"}),A("div",{className:"lightbox-image-container",children:A("img",{src:s.url,alt:s.title,className:"lightbox-image"})}),A(Dt,{variant:"ghost",className:"nav-button nav-next",onClick:M,disabled:d.length<=1,children:"›"})]}),s.description&&X("div",{className:"lightbox-footer",children:[A("p",{className:"photo-description",children:s.description}),s.tags&&s.tags.length>0&&A("div",{className:"photo-tags",children:s.tags.map((b,T)=>X("span",{className:"photo-tag",children:["#",b]},T))})]})]})})]})},pm=({onSubmit:t,projectId:e,className:n=""})=>{const[i,r]=Be.useState({name:"",email:"",phone:"",message:"",interestedIn:"",preferredContactMethod:"email",projectId:e}),[s,a]=Be.useState(!1),[o,l]=Be.useState({}),[c,d]=Be.useState(!1),p=()=>{const w={};return i.name.trim()||(w.name="Name is required"),i.email.trim()?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.email)||(w.email="Please enter a valid email address"):w.email="Email is required",i.phone.trim()?/^[\+]?[1-9][\d]{0,15}$/.test(i.phone.replace(/[\s\-\(\)]/g,""))||(w.phone="Please enter a valid phone number"):w.phone="Phone number is required",i.message.trim()?i.message.trim().length<10&&(w.message="Message must be at least 10 characters long"):w.message="Message is required",l(w),Object.keys(w).length===0},m=async w=>{if(w.preventDefault(),!!p()){a(!0);try{await t(i),d(!0),r({name:"",email:"",phone:"",message:"",interestedIn:"",preferredContactMethod:"email",projectId:e})}catch(M){console.error("Form submission error:",M),l({message:"Failed to submit form. Please try again."})}finally{a(!1)}}},v=w=>{const{name:M,value:g}=w.target;r(f=>({...f,[M]:g})),o[M]&&l(f=>({...f,[M]:void 0})),c&&d(!1)};return c?X("div",{className:`text-center p-8 ${n}`,children:[A("div",{className:"text-4xl mb-4",children:"✅"}),A("h3",{children:"Thank you for your inquiry!"}),A("p",{children:"We've received your message and will get back to you within 24 hours."}),A(Dt,{onClick:()=>d(!1),children:"Send Another Message"})]}):X("form",{className:`max-w-2xl mx-auto p-8 ${n}`,onSubmit:m,children:[X("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mb-4",children:[X("div",{className:"flex flex-col",children:[A("label",{htmlFor:"name",className:"mb-2 font-medium",children:"Full Name *"}),A("input",{type:"text",id:"name",name:"name",value:i.name,onChange:v,className:`p-3 border rounded-md ${o.name?"border-red-500":"border-gray-300"}`,placeholder:"Enter your full name",disabled:s}),o.name&&A("span",{className:"text-red-500 text-sm mt-1",children:o.name})]}),X("div",{className:"flex flex-col",children:[A("label",{htmlFor:"email",className:"mb-2 font-medium",children:"Email Address *"}),A("input",{type:"email",id:"email",name:"email",value:i.email,onChange:v,className:`p-3 border rounded-md ${o.email?"border-red-500":"border-gray-300"}`,placeholder:"Enter your email address",disabled:s}),o.email&&A("span",{className:"text-red-500 text-sm mt-1",children:o.email})]})]}),X("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mb-4",children:[X("div",{className:"flex flex-col",children:[A("label",{htmlFor:"phone",className:"mb-2 font-medium",children:"Phone Number *"}),A("input",{type:"tel",id:"phone",name:"phone",value:i.phone,onChange:v,className:`p-3 border rounded-md ${o.phone?"border-red-500":"border-gray-300"}`,placeholder:"Enter your phone number",disabled:s}),o.phone&&A("span",{className:"text-red-500 text-sm mt-1",children:o.phone})]}),X("div",{className:"flex flex-col",children:[A("label",{htmlFor:"preferredContactMethod",className:"mb-2 font-medium",children:"Preferred Contact Method"}),X("select",{id:"preferredContactMethod",name:"preferredContactMethod",value:i.preferredContactMethod,onChange:v,className:"p-3 border border-gray-300 rounded-md",disabled:s,children:[A("option",{value:"email",children:"Email"}),A("option",{value:"phone",children:"Phone Call"}),A("option",{value:"whatsapp",children:"WhatsApp"})]})]})]}),X("div",{className:"flex flex-col mb-4",children:[A("label",{htmlFor:"interestedIn",className:"mb-2 font-medium",children:"What are you interested in?"}),A("input",{type:"text",id:"interestedIn",name:"interestedIn",value:i.interestedIn,onChange:v,className:"p-3 border border-gray-300 rounded-md",placeholder:"e.g., 2-bedroom apartment, office space, etc.",disabled:s})]}),X("div",{className:"flex flex-col mb-4",children:[A("label",{htmlFor:"message",className:"mb-2 font-medium",children:"Message *"}),A("textarea",{id:"message",name:"message",value:i.message,onChange:v,className:`p-3 border rounded-md resize-vertical ${o.message?"border-red-500":"border-gray-300"}`,placeholder:"Tell us about your requirements, questions, or any specific details...",rows:5,disabled:s}),o.message&&A("span",{className:"text-red-500 text-sm mt-1",children:o.message})]}),A("div",{className:"mt-8",children:A(Dt,{type:"submit",size:"lg",fullWidth:!0,isLoading:s,disabled:s,children:s?"Sending Message...":"Send Message"})}),A("div",{className:"mt-4 text-center",children:A("p",{className:"text-sm text-gray-600",children:"By submitting this form, you agree to our privacy policy. We'll only use your information to respond to your inquiry."})})]})},Pb={id:"sample-project-1",name:"Skyline Residences",description:"Experience luxury living at its finest with panoramic city views, premium amenities, and modern design. These exclusive residences offer the perfect blend of comfort and sophistication in the heart of the city.",location:{address:"123 Premium Avenue",city:"San Francisco, CA",coordinates:{lat:37.7749,lng:-122.4194}},developer:{name:"Premium Developments Inc.",logo:"https://via.placeholder.com/100x100/2563eb/ffffff?text=PD",website:"https://premiumdev.com"},pricing:{startingPrice:85e4,currency:"USD",priceRange:{min:85e4,max:25e5}},features:[{id:"gym",name:"Fitness Center",description:"State-of-the-art fitness facility with modern equipment",icon:"https://via.placeholder.com/40x40/10b981/ffffff?text=🏋️"},{id:"pool",name:"Rooftop Pool",description:"Infinity pool with stunning city views",icon:"https://via.placeholder.com/40x40/3b82f6/ffffff?text=🏊"},{id:"concierge",name:"24/7 Concierge",description:"Round-the-clock concierge and security services",icon:"https://via.placeholder.com/40x40/8b5cf6/ffffff?text=🛎️"},{id:"parking",name:"Valet Parking",description:"Secure underground parking with valet service",icon:"https://via.placeholder.com/40x40/f59e0b/ffffff?text=🚗"},{id:"garden",name:"Sky Garden",description:"Beautiful landscaped garden spaces on multiple levels",icon:"https://via.placeholder.com/40x40/10b981/ffffff?text=🌿"},{id:"lounge",name:"Resident Lounge",description:"Elegant lounge area for relaxation and socializing",icon:"https://via.placeholder.com/40x40/6366f1/ffffff?text=🛋️"}],specifications:{totalUnits:150,floors:25,completionDate:"2025-06-01",unitTypes:["Studio","1BR","2BR","3BR","Penthouse"]},photos:[],panoramas:["living-room","kitchen"],contactInfo:{phone:"+1 (555) 123-4567",email:"info@skylineresidences.com",salesOffice:{address:"456 Sales Center Blvd, San Francisco, CA 94105",hours:"Mon-Sat: 9AM-7PM, Sun: 11AM-5PM"}}},gr=[{id:"exterior",name:"Exterior",description:"Building exterior and surroundings",order:1},{id:"interior",name:"Interior",description:"Unit interiors and layouts",order:2},{id:"amenities",name:"Amenities",description:"Building amenities and facilities",order:3},{id:"views",name:"Views",description:"City and surrounding views",order:4}],Lb=[{id:"ext-1",url:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",thumbnailUrl:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400",title:"Building Facade",description:"Modern architectural design with glass and steel",category:gr[0],captureDate:"2024-01-15",tags:["architecture","modern","facade"]},{id:"int-1",url:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",thumbnailUrl:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",title:"Living Room",description:"Spacious living area with modern furnishings",category:gr[1],captureDate:"2024-01-16",tags:["living room","modern","spacious"]},{id:"int-2",url:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800",thumbnailUrl:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400",title:"Modern Kitchen",description:"Fully equipped kitchen with premium appliances",category:gr[1],captureDate:"2024-01-16",tags:["kitchen","appliances","modern"]},{id:"am-1",url:"https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800",thumbnailUrl:"https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400",title:"Rooftop Pool",description:"Infinity pool with city skyline views",category:gr[2],captureDate:"2024-01-17",tags:["pool","rooftop","amenities"]},{id:"view-1",url:"https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800",thumbnailUrl:"https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400",title:"City Views",description:"Panoramic city skyline from upper floors",category:gr[3],captureDate:"2024-01-18",tags:["views","city","skyline"]}],Ib=()=>{mm();const[t,e]=Be.useState("overview"),[n,i]=Be.useState(!1),r={...Pb,photos:Lb},s=async l=>new Promise((c,d)=>{setTimeout(()=>{Math.random()>.1?(console.log("Contact form submitted:",l),c()):d(new Error("Failed to submit form"))},2e3)}),a=()=>{i(!0)},o=()=>{i(!1)};return X("div",{className:"project-details-page",children:[X("div",{className:"container",children:[A("div",{className:"project-nav",children:X("div",{className:"nav-tabs",children:[A("button",{className:`nav-tab ${t==="overview"?"active":""}`,onClick:()=>e("overview"),children:"Project Overview"}),X("button",{className:`nav-tab ${t==="gallery"?"active":""}`,onClick:()=>e("gallery"),children:["Photo Gallery (",r.photos.length,")"]})]})}),X("div",{className:"tab-content",children:[t==="overview"&&A("div",{className:"overview-tab",children:A(Cb,{project:r,onContactClick:a})}),t==="gallery"&&A("div",{className:"gallery-tab",children:A(Rb,{photos:r.photos,categories:gr})})]}),A(At,{className:"quick-actions-card",children:A("div",{className:"card__content",children:X("div",{className:"quick-actions",children:[X("div",{className:"action-info",children:[A("h3",{children:"Interested in this project?"}),A("p",{children:"Get in touch with our sales team for more information, pricing, and to schedule a viewing."})]}),X("div",{className:"action-buttons",children:[A(Dt,{size:"lg",onClick:a,children:"Contact Sales Team"}),A(Dt,{variant:"outline",size:"lg",children:"Schedule Viewing"}),A(Dt,{variant:"ghost",size:"lg",children:"Download Brochure"})]})]})})})]}),A(zd,{isOpen:n,onClose:o,title:"Contact Sales Team",size:"lg",children:X("div",{className:"contact-modal-content",children:[X("p",{className:"modal-description",children:["Fill out the form below and our sales team will get back to you within 24 hours with detailed information about ",r.name,"."]}),A(pm,{onSubmit:s,projectId:r.id})]})})]})},Nb=()=>{const t=async i=>new Promise((r,s)=>{setTimeout(()=>{Math.random()>.1?(console.log("Contact form submitted:",i),r()):s(new Error("Failed to submit form"))},2e3)}),e=[{icon:"📧",title:"Email",value:"hello@panoramamvp.com",description:"Send us an email anytime"},{icon:"📞",title:"Phone",value:"+1 (555) 123-4567",description:"Call us during business hours"},{icon:"💬",title:"WhatsApp",value:"+1 (555) 123-4567",description:"Message us on WhatsApp"},{icon:"🏢",title:"Office",value:"123 Business Ave, Suite 100",description:"San Francisco, CA 94105"}],n=[{day:"Monday - Friday",hours:"9:00 AM - 6:00 PM"},{day:"Saturday",hours:"10:00 AM - 4:00 PM"},{day:"Sunday",hours:"Closed"}];return A("div",{className:"contact-page",children:X("div",{className:"container",children:[X("div",{className:"contact-header",children:[A("h1",{children:"Get in Touch"}),A("p",{className:"text-secondary",children:"Have questions about our panorama viewers or need help with implementation? We'd love to hear from you."})]}),X("div",{className:"contact-grid",children:[A("div",{className:"contact-form-section",children:X(At,{className:"form-card",children:[X("div",{className:"card__header",children:[A("h2",{className:"card__title",children:"Send us a Message"}),A("p",{className:"card__subtitle",children:"Fill out the form below and we'll get back to you within 24 hours."})]}),A("div",{className:"card__content",children:A(pm,{onSubmit:t})})]})}),X("div",{className:"contact-info-section",children:[X(At,{className:"info-card",children:[A("div",{className:"card__header",children:A("h3",{className:"card__title",children:"Contact Information"})}),A("div",{className:"card__content",children:A("div",{className:"contact-methods",children:e.map((i,r)=>X("div",{className:"contact-method",children:[A("div",{className:"method-icon",children:i.icon}),X("div",{className:"method-details",children:[A("h4",{children:i.title}),A("p",{className:"method-value",children:i.value}),A("p",{className:"method-description",children:i.description})]})]},r))})})]}),X(At,{className:"hours-card",children:[A("div",{className:"card__header",children:A("h3",{className:"card__title",children:"Business Hours"})}),A("div",{className:"card__content",children:A("div",{className:"business-hours",children:n.map((i,r)=>X("div",{className:"hours-row",children:[A("span",{className:"hours-day",children:i.day}),A("span",{className:"hours-time",children:i.hours})]},r))})})]}),X(At,{className:"faq-card",children:[A("div",{className:"card__header",children:A("h3",{className:"card__title",children:"Quick Answers"})}),A("div",{className:"card__content",children:X("div",{className:"faq-list",children:[X("div",{className:"faq-item",children:[A("h4",{children:"What panorama formats do you support?"}),A("p",{children:"We support equirectangular panoramas, cube maps, and multi-resolution formats."})]}),X("div",{className:"faq-item",children:[A("h4",{children:"Can I customize the viewer appearance?"}),A("p",{children:"Yes! All viewers are highly customizable with CSS and configuration options."})]}),X("div",{className:"faq-item",children:[A("h4",{children:"Is mobile support included?"}),A("p",{children:"Absolutely. All viewers are optimized for touch devices and responsive design."})]})]})})]})]})]}),A("div",{className:"contact-footer",children:A(At,{className:"footer-card",children:A("div",{className:"card__content",children:X("div",{className:"footer-content",children:[X("div",{className:"footer-section",children:[A("h3",{children:"Need Immediate Help?"}),A("p",{children:"For urgent technical support or implementation questions, you can reach us directly via phone or WhatsApp during business hours."})]}),X("div",{className:"footer-section",children:[A("h3",{children:"Looking for Documentation?"}),A("p",{children:"Check out our comprehensive guides and API documentation for detailed implementation instructions and examples."})]}),X("div",{className:"footer-section",children:[A("h3",{children:"Want to See More?"}),A("p",{children:"Try our interactive viewer comparison to test different panorama libraries and find the perfect fit for your project."})]})]})})})})]})})},cd={id:"sample-1",title:"Sample Panorama",imageUrl:"https://pannellum.org/images/alma.jpg",thumbnailUrl:"https://pannellum.org/images/alma-thumb.jpg",initialView:{pitch:0,yaw:0,fov:100},markers:[{id:"marker-1",position:{x:.5,y:.2,z:-.8},title:"Information Point",description:"This is a sample information marker",type:"information",infoContent:{title:"Sample Information",description:"This is detailed information about this location.",images:[]}},{id:"marker-2",position:{x:-.7,y:.1,z:.5},title:"Navigation Point",description:"Click to navigate to another view",type:"navigation",targetPanoramaId:"sample-2"},{id:"marker-3",position:{x:.8,y:-.1,z:.3},title:"Feature Highlight",description:"This highlights a special feature",type:"feature"}],metadata:{captureDate:"2024-01-01",location:"Sample Location",photographer:"Test Photographer"}},Db=()=>{var m,v,w,M,g,f;const[t,e]=Be.useState("panolens"),[n,i]=Be.useState(null),[r,s]=Be.useState({panolens:!0,pannellum:!0,photosphere:!0,marzipano:!0}),a=[{id:"panolens",name:"Panolens.js",description:"Three.js-based panorama viewer with advanced 3D features"},{id:"pannellum",name:"Pannellum",description:"Lightweight WebGL panorama viewer with good performance"},{id:"photosphere",name:"Photo Sphere Viewer",description:"Feature-rich panorama viewer with plugin system"},{id:"marzipano",name:"Marzipano",description:"Google-developed panorama viewer optimized for virtual tours"}],o=P=>{console.log("Marker clicked:",P),alert(`Clicked marker: ${P.title}
${P.description}`)},l=P=>{i(P)},c=P=>{s(b=>({...b,[P]:!1}))},d=P=>{console.error("Panorama viewer error:",P)},p=P=>{const b={panorama:cd,onMarkerClick:o,onViewChange:l,onLoadComplete:()=>c(P),onError:d,className:"comparison-viewer"};switch(P){case"panolens":return A(Bd,{...b});case"pannellum":return A(Fv,{...b});case"photosphere":return A(Sb,{...b});case"marzipano":return A(Tb,{...b});default:return null}};return A("div",{className:"viewer-comparison",children:X("div",{className:"container",children:[X("header",{className:"comparison-header",children:[A("h1",{children:"Panorama Viewer Comparison"}),A("p",{className:"text-secondary",children:"Compare different panorama viewer libraries to find the best fit for your needs."})]}),X("div",{className:"viewer-selector",children:[A("h2",{children:"Select Viewer Library"}),A("div",{className:"viewer-buttons",children:a.map(P=>A(Dt,{variant:t===P.id?"primary":"outline",onClick:()=>e(P.id),className:"viewer-button",children:P.name},P.id))})]}),X("div",{className:"comparison-grid",children:[A("div",{className:"viewer-section",children:X(At,{className:"viewer-card",children:[X("div",{className:"card__header",children:[A("h3",{className:"card__title",children:(m=a.find(P=>P.id===t))==null?void 0:m.name}),A("p",{className:"card__subtitle",children:(v=a.find(P=>P.id===t))==null?void 0:v.description})]}),A("div",{className:"card__content",children:A("div",{className:"viewer-container",children:p(t)})})]})}),X("div",{className:"info-section",children:[X(At,{className:"info-card",children:[A("div",{className:"card__header",children:A("h3",{className:"card__title",children:"Viewer Information"})}),A("div",{className:"card__content",children:X("div",{className:"info-grid",children:[X("div",{className:"info-item",children:[A("strong",{children:"Library:"}),A("span",{children:(w=a.find(P=>P.id===t))==null?void 0:w.name})]}),X("div",{className:"info-item",children:[A("strong",{children:"Status:"}),A("span",{className:r[t]?"status-loading":"status-ready",children:r[t]?"Loading...":"Ready"})]}),X("div",{className:"info-item",children:[A("strong",{children:"Markers:"}),X("span",{children:[cd.markers.length," markers"]})]}),n&&X(Hm,{children:[X("div",{className:"info-item",children:[A("strong",{children:"Pitch:"}),X("span",{children:[(M=n.pitch)==null?void 0:M.toFixed(2),"°"]})]}),X("div",{className:"info-item",children:[A("strong",{children:"Yaw:"}),X("span",{children:[(g=n.yaw)==null?void 0:g.toFixed(2),"°"]})]}),X("div",{className:"info-item",children:[A("strong",{children:"FOV:"}),X("span",{children:[(f=n.fov)==null?void 0:f.toFixed(2),"°"]})]})]})]})})]}),X(At,{className:"features-card",children:[A("div",{className:"card__header",children:A("h3",{className:"card__title",children:"Test Features"})}),A("div",{className:"card__content",children:X("ul",{className:"feature-list",children:[A("li",{children:"✓ 360° Panorama Display"}),A("li",{children:"✓ Interactive Markers/Hotspots"}),A("li",{children:"✓ Mouse/Touch Navigation"}),A("li",{children:"✓ Zoom Controls"}),A("li",{children:"✓ Initial View Positioning"}),A("li",{children:"✓ Marker Click Events"}),A("li",{children:"✓ View Change Tracking"}),A("li",{children:"✓ Error Handling"}),A("li",{children:"✓ Loading States"}),A("li",{children:"✓ Responsive Design"})]})})]}),X(At,{className:"performance-card",children:[A("div",{className:"card__header",children:A("h3",{className:"card__title",children:"Performance Notes"})}),A("div",{className:"card__content",children:X("div",{className:"performance-info",children:[t==="panolens"&&X("div",{children:[A("strong",{children:"Panolens.js:"}),A("p",{children:"Built on Three.js, provides excellent 3D capabilities but larger bundle size. Great for complex interactions and animations."})]}),t==="pannellum"&&X("div",{children:[A("strong",{children:"Pannellum:"}),A("p",{children:"Lightweight and fast WebGL implementation. Excellent performance on mobile devices with good cross-browser compatibility."})]}),t==="photosphere"&&X("div",{children:[A("strong",{children:"Photo Sphere Viewer:"}),A("p",{children:"Feature-rich with extensive plugin ecosystem. Good balance between features and performance."})]}),t==="marzipano"&&X("div",{children:[A("strong",{children:"Marzipano:"}),A("p",{children:"Google-developed, optimized for virtual tours. Excellent performance with multi-resolution support."})]})]})})]})]})]})]})})};function Ub(){return A(Zg,{children:A($g,{children:A("div",{className:"app",children:X(gm,{children:[A(Vr,{path:"/",element:A(Ov,{})}),A(Vr,{path:"/explore",element:A(Ab,{})}),A(Vr,{path:"/project/:id",element:A(Ib,{})}),A(Vr,{path:"/contact",element:A(Nb,{})}),A(Vr,{path:"/compare-viewers",element:A(Db,{})})]})})})})}const Ob=Vg`
  /* Global Reset */
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  /* Base Styles */
  html {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    line-height: ${({theme:t})=>t.lineHeights.normal};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    background-color: ${({theme:t})=>t.colors.background};
    color: ${({theme:t})=>t.colors.textPrimary};
    font-size: ${({theme:t})=>t.fontSizes.base};
    min-height: 100vh;
    transition: background-color ${({theme:t})=>t.transitions.normal};
  }

  /* Typography */
  h1, h2, h3, h4, h5, h6 {
    line-height: ${({theme:t})=>t.lineHeights.tight};
    font-weight: ${({theme:t})=>t.fontWeights.semibold};
    letter-spacing: -0.025em;
  }

  h1 { font-size: ${({theme:t})=>t.fontSizes["4xl"]}; }
  h2 { font-size: ${({theme:t})=>t.fontSizes["3xl"]}; }
  h3 { font-size: ${({theme:t})=>t.fontSizes["2xl"]}; }
  h4 { font-size: ${({theme:t})=>t.fontSizes.xl}; }
  h5 { font-size: ${({theme:t})=>t.fontSizes.lg}; }
  h6 { font-size: ${({theme:t})=>t.fontSizes.base}; }

  p {
    margin-bottom: ${({theme:t})=>t.spacing.md};
    line-height: ${({theme:t})=>t.lineHeights.relaxed};
  }

  a {
    color: ${({theme:t})=>t.colors.primary};
    text-decoration: none;
    transition: color ${({theme:t})=>t.transitions.fast};

    &:hover {
      color: ${({theme:t})=>t.colors.primaryDark};
    }
  }

  /* Form Elements */
  input, textarea, select {
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
  }

  button {
    font-family: inherit;
    cursor: pointer;
  }

  /* Utility Classes */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 ${({theme:t})=>t.spacing.md};

    @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
      padding: 0 ${({theme:t})=>t.spacing.sm};
    }
  }

  /* App Layout */
  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  /* Loading and Error States */
  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes slideUp {
    from { 
      opacity: 0;
      transform: translateY(20px);
    }
    to { 
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Responsive Design */
  @media (max-width: ${({theme:t})=>t.breakpoints.md}) {
    h1 { font-size: ${({theme:t})=>t.fontSizes["3xl"]}; }
    h2 { font-size: ${({theme:t})=>t.fontSizes["2xl"]}; }
    h3 { font-size: ${({theme:t})=>t.fontSizes.xl}; }
  }

  /* Focus styles for accessibility */
  *:focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.primary};
    outline-offset: 2px;
  }

  /* Scrollbar styling */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${({theme:t})=>t.colors.surface};
  }

  ::-webkit-scrollbar-thumb {
    background: ${({theme:t})=>t.colors.border};
    border-radius: ${({theme:t})=>t.radii.sm};

    &:hover {
      background: ${({theme:t})=>t.colors.secondary};
    }
  }
`,ql={colors:{primary:"#2563eb",primaryDark:"#1d4ed8",secondary:"#64748b",accent:"#f59e0b",success:"#10b981",warning:"#f59e0b",error:"#ef4444",background:"#ffffff",surface:"#f8fafc",surfaceElevated:"#ffffff",border:"#e2e8f0",divider:"#f1f5f9",textPrimary:"#0f172a",textSecondary:"#475569",textTertiary:"#94a3b8",textInverse:"#ffffff"},shadows:{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",md:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"},radii:{sm:"0.25rem",md:"0.375rem",lg:"0.5rem",xl:"0.75rem"},spacing:{xs:"0.25rem",sm:"0.5rem",md:"1rem",lg:"1.5rem",xl:"2rem","2xl":"3rem"},fontSizes:{xs:"0.75rem",sm:"0.875rem",base:"1rem",lg:"1.125rem",xl:"1.25rem","2xl":"1.5rem","3xl":"1.875rem","4xl":"2.25rem"},fontWeights:{normal:400,medium:500,semibold:600,bold:700},lineHeights:{tight:1.25,normal:1.5,relaxed:1.75},transitions:{fast:"150ms ease-in-out",normal:"250ms ease-in-out",slow:"350ms ease-in-out"},breakpoints:{sm:"640px",md:"768px",lg:"1024px",xl:"1280px"},zIndices:{hide:-1,auto:"auto",base:0,docked:10,dropdown:1e3,sticky:1100,banner:1200,overlay:1300,modal:1400,popover:1500,skipLink:1600,toast:1700,tooltip:1800}};({...ql,colors:{...ql.colors}});const Fb=new Nm({defaultOptions:{queries:{staleTime:5*60*1e3,cacheTime:10*60*1e3}}});zo.createRoot(document.getElementById("root")).render(A(gn.StrictMode,{children:A(Dm,{client:Fb,children:X(zg,{theme:ql,children:[A(Ob,{}),A(vm,{children:A(Ub,{})})]})})}));
