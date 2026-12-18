var Uc=Object.defineProperty;var Nc=(s,t,e)=>t in s?Uc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var U=(s,t,e)=>Nc(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ar="170",Oc=0,Dr=1,Fc=2,cr=1,_o=2,hn=3,Pn=0,Ue=1,me=2,bn=0,di=1,Ur=2,Nr=3,Or=4,Bc=5,kn=100,zc=101,kc=102,Gc=103,Vc=104,Hc=200,Wc=201,Xc=202,qc=203,xo=204,Mo=205,Yc=206,Kc=207,Zc=208,$c=209,Jc=210,jc=211,Qc=212,tl=213,el=214,yo=0,So=1,wo=2,mi=3,Eo=4,To=5,bo=6,Ao=7,qa=0,nl=1,il=2,An=0,sl=1,ol=2,rl=3,Ya=4,al=5,cl=6,ll=7,Ka=300,gi=301,vi=302,Co=303,Po=304,Ls=306,un=1e3,Vn=1001,Ro=1002,Ze=1003,hl=1004,Ji=1005,Qe=1006,Bs=1007,Hn=1008,mn=1009,Za=1010,$a=1011,ki=1012,lr=1013,Wn=1014,dn=1015,Xi=1016,hr=1017,ur=1018,_i=1020,Ja=35902,ja=1021,Qa=1022,Ke=1023,tc=1024,ec=1025,fi=1026,xi=1027,nc=1028,dr=1029,ic=1030,fr=1031,pr=1033,ys=33776,Ss=33777,ws=33778,Es=33779,Lo=35840,Io=35841,Do=35842,Uo=35843,No=36196,Oo=37492,Fo=37496,Bo=37808,zo=37809,ko=37810,Go=37811,Vo=37812,Ho=37813,Wo=37814,Xo=37815,qo=37816,Yo=37817,Ko=37818,Zo=37819,$o=37820,Jo=37821,Ts=36492,jo=36494,Qo=36495,sc=36283,tr=36284,er=36285,nr=36286,ul=3200,dl=3201,oc=0,fl=1,Tn="",te="srgb",Si="srgb-linear",Is="linear",se="srgb",Zn=7680,Fr=519,pl=512,ml=513,gl=514,rc=515,vl=516,_l=517,xl=518,Ml=519,Br=35044,zr="300 es",fn=2e3,As=2001;class wi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kr=1234567;const Ui=Math.PI/180,Mi=180/Math.PI;function Yn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[s&255]+Te[s>>8&255]+Te[s>>16&255]+Te[s>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function we(s,t,e){return Math.max(t,Math.min(e,s))}function mr(s,t){return(s%t+t)%t}function yl(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Sl(s,t,e){return s!==t?(e-s)/(t-s):0}function Ni(s,t,e){return(1-e)*s+e*t}function wl(s,t,e,n){return Ni(s,t,1-Math.exp(-e*n))}function El(s,t=1){return t-Math.abs(mr(s,t*2)-t)}function Tl(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function bl(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Al(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Cl(s,t){return s+Math.random()*(t-s)}function Pl(s){return s*(.5-Math.random())}function Rl(s){s!==void 0&&(kr=s);let t=kr+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ll(s){return s*Ui}function Il(s){return s*Mi}function Dl(s){return(s&s-1)===0&&s!==0}function Ul(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Nl(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ol(s,t,e,n,i){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),h=r((t+n)/2),u=o((t-n)/2),d=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function li(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ce(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const oe={DEG2RAD:Ui,RAD2DEG:Mi,generateUUID:Yn,clamp:we,euclideanModulo:mr,mapLinear:yl,inverseLerp:Sl,lerp:Ni,damp:wl,pingpong:El,smoothstep:Tl,smootherstep:bl,randInt:Al,randFloat:Cl,randFloatSpread:Pl,seededRandom:Rl,degToRad:Ll,radToDeg:Il,isPowerOfTwo:Dl,ceilPowerOfTwo:Ul,floorPowerOfTwo:Nl,setQuaternionFromProperEuler:Ol,normalize:Ce,denormalize:li};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,i,o,r,a,c,l){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l)}set(t,e,n,i,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],y=i[1],x=i[4],_=i[7],P=i[2],b=i[5],A=i[8];return o[0]=r*v+a*y+c*P,o[3]=r*m+a*x+c*b,o[6]=r*p+a*_+c*A,o[1]=l*v+h*y+u*P,o[4]=l*m+h*x+u*b,o[7]=l*p+h*_+u*A,o[2]=d*v+f*y+g*P,o[5]=d*m+f*x+g*b,o[8]=d*p+f*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+i*o*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,d=a*c-h*o,f=l*o-r*c,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*r)*v,t[3]=d*v,t[4]=(h*e-i*c)*v,t[5]=(i*o-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-i*l,i*c,-i*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zs.makeScale(t,e)),this}rotate(t){return this.premultiply(zs.makeRotation(-t)),this}translate(t,e){return this.premultiply(zs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zs=new Wt;function ac(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Cs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fl(){const s=Cs("canvas");return s.style.display="block",s}const Gr={};function Ii(s){s in Gr||(Gr[s]=!0,console.warn(s))}function Bl(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function zl(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function kl(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const jt={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(s.r=pn(s.r),s.g=pn(s.g),s.b=pn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Tn?Is:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function pn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function pi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Vr=[.64,.33,.3,.6,.15,.06],Hr=[.2126,.7152,.0722],Wr=[.3127,.329],Xr=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qr=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[Si]:{primaries:Vr,whitePoint:Wr,transfer:Is,toXYZ:Xr,fromXYZ:qr,luminanceCoefficients:Hr,workingColorSpaceConfig:{unpackColorSpace:te},outputColorSpaceConfig:{drawingBufferColorSpace:te}},[te]:{primaries:Vr,whitePoint:Wr,transfer:se,toXYZ:Xr,fromXYZ:qr,luminanceCoefficients:Hr,outputColorSpaceConfig:{drawingBufferColorSpace:te}}});let $n;class Gl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$n===void 0&&($n=Cs("canvas")),$n.width=t.width,$n.height=t.height;const n=$n.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$n}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Cs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=pn(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pn(e[n]/255)*255):e[n]=pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vl=0;class cc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vl++}),this.uuid=Yn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(ks(i[r].image)):o.push(ks(i[r]))}else o=ks(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function ks(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Gl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hl=0;class Le extends wi{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,n=Vn,i=Vn,o=Qe,r=Hn,a=Ke,c=mn,l=Le.DEFAULT_ANISOTROPY,h=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hl++}),this.uuid=Yn(),this.name="",this.source=new cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ka)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case un:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case Ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case un:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case Ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=Ka;Le.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,n=0,i=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(f+1)/2,P=(p+1)/2,b=(h+d)/4,A=(u+v)/4,R=(g+m)/4;return x>_&&x>P?x<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(x),i=b/n,o=A/n):_>P?_<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(_),n=b/i,o=R/i):P<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(P),n=A/o,i=R/o),this.set(n,i,o,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wl extends wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Le(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new cc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends Wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class lc extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xl extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const P=Math.sqrt(x),b=Math.atan2(P,p*y);m=Math.sin(m*b)/P,a=Math.sin(a*b)/P}const _=a*y;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(o/2),d=c(n/2),f=c(i/2),g=c(o/2);switch(r){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(o-l)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(o+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+i*l-o*c,this._y=i*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-i*a,this._w=r*h-n*a-i*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yr.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*i-a*n),h=2*(a*e-o*i),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-o*u,this.z=i+c*u+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-o*a,this.y=o*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gs.copy(this).projectOnVector(t),this.sub(Gs)}reflect(t){return this.sub(Gs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gs=new D,Yr=new qi;class Yi{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(He.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(He.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=He.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,He):He.fromBufferAttribute(o,r),He.applyMatrix4(t.matrixWorld),this.expandByPoint(He);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ji.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ji.copy(n.boundingBox)),ji.applyMatrix4(t.matrixWorld),this.union(ji)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,He),He.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ai),Qi.subVectors(this.max,Ai),Jn.subVectors(t.a,Ai),jn.subVectors(t.b,Ai),Qn.subVectors(t.c,Ai),_n.subVectors(jn,Jn),xn.subVectors(Qn,jn),In.subVectors(Jn,Qn);let e=[0,-_n.z,_n.y,0,-xn.z,xn.y,0,-In.z,In.y,_n.z,0,-_n.x,xn.z,0,-xn.x,In.z,0,-In.x,-_n.y,_n.x,0,-xn.y,xn.x,0,-In.y,In.x,0];return!Vs(e,Jn,jn,Qn,Qi)||(e=[1,0,0,0,1,0,0,0,1],!Vs(e,Jn,jn,Qn,Qi))?!1:(ts.crossVectors(_n,xn),e=[ts.x,ts.y,ts.z],Vs(e,Jn,jn,Qn,Qi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,He).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(He).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const on=[new D,new D,new D,new D,new D,new D,new D,new D],He=new D,ji=new Yi,Jn=new D,jn=new D,Qn=new D,_n=new D,xn=new D,In=new D,Ai=new D,Qi=new D,ts=new D,Dn=new D;function Vs(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){Dn.fromArray(s,o);const a=i.x*Math.abs(Dn.x)+i.y*Math.abs(Dn.y)+i.z*Math.abs(Dn.z),c=t.dot(Dn),l=e.dot(Dn),h=n.dot(Dn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const ql=new Yi,Ci=new D,Hs=new D;class gr{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ql.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ci.subVectors(t,this.center);const e=Ci.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ci,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ci.copy(t.center).add(Hs)),this.expandByPoint(Ci.copy(t.center).sub(Hs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const rn=new D,Ws=new D,es=new D,Mn=new D,Xs=new D,ns=new D,qs=new D;class Yl{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rn.copy(this.origin).addScaledVector(this.direction,e),rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ws.copy(t).add(e).multiplyScalar(.5),es.copy(e).sub(t).normalize(),Mn.copy(this.origin).sub(Ws);const o=t.distanceTo(e)*.5,r=-this.direction.dot(es),a=Mn.dot(this.direction),c=-Mn.dot(es),l=Mn.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*c-a,d=r*a-c,g=o*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*a)+d*(r*u+d+2*c)+l}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-c),o),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-o,-c),o),f=d*(d+2*c)+l):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-c),o),f=-u*u+d*(d+2*c)+l);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ws).addScaledVector(es,d),f}intersectSphere(t,e){rn.subVectors(t.center,this.origin);const n=rn.dot(this.direction),i=rn.dot(rn)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,rn)!==null}intersectTriangle(t,e,n,i,o){Xs.subVectors(e,t),ns.subVectors(n,t),qs.crossVectors(Xs,ns);let r=this.direction.dot(qs),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Mn.subVectors(this.origin,t);const c=a*this.direction.dot(ns.crossVectors(Mn,ns));if(c<0)return null;const l=a*this.direction.dot(Xs.cross(Mn));if(l<0||c+l>r)return null;const h=-a*Mn.dot(qs);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,n,i,o,r,a,c,l,h,u,d,f,g,v,m){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,c,l,h,u,d,f,g,v,m)}set(t,e,n,i,o,r,a,c,l,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ti.setFromMatrixColumn(t,0).length(),o=1/ti.setFromMatrixColumn(t,1).length(),r=1/ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kl,t,Zl)}lookAt(t,e,n){const i=this.elements;return Fe.subVectors(t,e),Fe.lengthSq()===0&&(Fe.z=1),Fe.normalize(),yn.crossVectors(n,Fe),yn.lengthSq()===0&&(Math.abs(n.z)===1?Fe.x+=1e-4:Fe.z+=1e-4,Fe.normalize(),yn.crossVectors(n,Fe)),yn.normalize(),is.crossVectors(Fe,yn),i[0]=yn.x,i[4]=is.x,i[8]=Fe.x,i[1]=yn.y,i[5]=is.y,i[9]=Fe.y,i[2]=yn.z,i[6]=is.z,i[10]=Fe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],x=n[7],_=n[11],P=n[15],b=i[0],A=i[4],R=i[8],w=i[12],M=i[1],L=i[5],G=i[9],k=i[13],Y=i[2],Z=i[6],q=i[10],$=i[14],H=i[3],ct=i[7],pt=i[11],wt=i[15];return o[0]=r*b+a*M+c*Y+l*H,o[4]=r*A+a*L+c*Z+l*ct,o[8]=r*R+a*G+c*q+l*pt,o[12]=r*w+a*k+c*$+l*wt,o[1]=h*b+u*M+d*Y+f*H,o[5]=h*A+u*L+d*Z+f*ct,o[9]=h*R+u*G+d*q+f*pt,o[13]=h*w+u*k+d*$+f*wt,o[2]=g*b+v*M+m*Y+p*H,o[6]=g*A+v*L+m*Z+p*ct,o[10]=g*R+v*G+m*q+p*pt,o[14]=g*w+v*k+m*$+p*wt,o[3]=y*b+x*M+_*Y+P*H,o[7]=y*A+x*L+_*Z+P*ct,o[11]=y*R+x*G+_*q+P*pt,o[15]=y*w+x*k+_*$+P*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+o*c*u-i*l*u-o*a*d+n*l*d+i*a*f-n*c*f)+v*(+e*c*f-e*l*d+o*r*d-i*r*f+i*l*h-o*c*h)+m*(+e*l*u-e*a*f-o*r*u+n*r*f+o*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*d+i*r*u-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,x=g*d*l-h*m*l-g*c*f+r*m*f+h*c*p-r*d*p,_=h*v*l-g*u*l+g*a*f-r*v*f-h*a*p+r*u*p,P=g*u*c-h*v*c-g*a*d+r*v*d+h*a*m-r*u*m,b=e*y+n*x+i*_+o*P;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=y*A,t[1]=(v*d*o-u*m*o-v*i*f+n*m*f+u*i*p-n*d*p)*A,t[2]=(a*m*o-v*c*o+v*i*l-n*m*l-a*i*p+n*c*p)*A,t[3]=(u*c*o-a*d*o-u*i*l+n*d*l+a*i*f-n*c*f)*A,t[4]=x*A,t[5]=(h*m*o-g*d*o+g*i*f-e*m*f-h*i*p+e*d*p)*A,t[6]=(g*c*o-r*m*o-g*i*l+e*m*l+r*i*p-e*c*p)*A,t[7]=(r*d*o-h*c*o+h*i*l-e*d*l-r*i*f+e*c*f)*A,t[8]=_*A,t[9]=(g*u*o-h*v*o-g*n*f+e*v*f+h*n*p-e*u*p)*A,t[10]=(r*v*o-g*a*o+g*n*l-e*v*l-r*n*p+e*a*p)*A,t[11]=(h*a*o-r*u*o-h*n*l+e*u*l+r*n*f-e*a*f)*A,t[12]=P*A,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*m+e*u*m)*A,t[14]=(g*a*i-r*v*i-g*n*c+e*v*c+r*n*m-e*a*m)*A,t[15]=(r*u*i-h*a*i+h*n*c-e*u*c-r*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*r,0,l*c-i*a,h*c+i*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,u=a+a,d=o*l,f=o*h,g=o*u,v=r*h,m=r*u,p=a*u,y=c*l,x=c*h,_=c*u,P=n.x,b=n.y,A=n.z;return i[0]=(1-(v+p))*P,i[1]=(f+_)*P,i[2]=(g-x)*P,i[3]=0,i[4]=(f-_)*b,i[5]=(1-(d+p))*b,i[6]=(m+y)*b,i[7]=0,i[8]=(g+x)*A,i[9]=(m-y)*A,i[10]=(1-(d+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=ti.set(i[0],i[1],i[2]).length();const r=ti.set(i[4],i[5],i[6]).length(),a=ti.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],We.copy(this);const l=1/o,h=1/r,u=1/a;return We.elements[0]*=l,We.elements[1]*=l,We.elements[2]*=l,We.elements[4]*=h,We.elements[5]*=h,We.elements[6]*=h,We.elements[8]*=u,We.elements[9]*=u,We.elements[10]*=u,e.setFromRotationMatrix(We),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=fn){const c=this.elements,l=2*o/(e-t),h=2*o/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===fn)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===As)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=fn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(r-o),d=(e+t)*l,f=(n+i)*h;let g,v;if(a===fn)g=(r+o)*u,v=-2*u;else if(a===As)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ti=new D,We=new ue,Kl=new D(0,0,0),Zl=new D(1,1,1),yn=new D,is=new D,Fe=new D,Kr=new ue,Zr=new qi;class tn{constructor(t=0,e=0,n=0,i=tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-we(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zr.setFromEuler(this),this.setFromQuaternion(Zr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tn.DEFAULT_ORDER="XYZ";class hc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $l=0;const $r=new D,ei=new qi,an=new ue,ss=new D,Pi=new D,Jl=new D,jl=new qi,Jr=new D(1,0,0),jr=new D(0,1,0),Qr=new D(0,0,1),ta={type:"added"},Ql={type:"removed"},ni={type:"childadded",child:null},Ys={type:"childremoved",child:null};class _e extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$l++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new D,e=new tn,n=new qi,i=new D(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new Wt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ei.setFromAxisAngle(t,e),this.quaternion.multiply(ei),this}rotateOnWorldAxis(t,e){return ei.setFromAxisAngle(t,e),this.quaternion.premultiply(ei),this}rotateX(t){return this.rotateOnAxis(Jr,t)}rotateY(t){return this.rotateOnAxis(jr,t)}rotateZ(t){return this.rotateOnAxis(Qr,t)}translateOnAxis(t,e){return $r.copy(t).applyQuaternion(this.quaternion),this.position.add($r.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jr,t)}translateY(t){return this.translateOnAxis(jr,t)}translateZ(t){return this.translateOnAxis(Qr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ss.copy(t):ss.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Pi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(Pi,ss,this.up):an.lookAt(ss,Pi,this.up),this.quaternion.setFromRotationMatrix(an),i&&(an.extractRotation(i.matrixWorld),ei.setFromRotationMatrix(an),this.quaternion.premultiply(ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ta),ni.child=t,this.dispatchEvent(ni),ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ql),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),an.multiply(t.parent.matrixWorld)),t.applyMatrix4(an),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ta),ni.child=t,this.dispatchEvent(ni),ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,t,Jl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,jl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}_e.DEFAULT_UP=new D(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xe=new D,cn=new D,Ks=new D,ln=new D,ii=new D,si=new D,ea=new D,Zs=new D,$s=new D,Js=new D,js=new re,Qs=new re,to=new re;class Ye{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Xe.subVectors(t,e),i.cross(Xe);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){Xe.subVectors(i,e),cn.subVectors(n,e),Ks.subVectors(t,e);const r=Xe.dot(Xe),a=Xe.dot(cn),c=Xe.dot(Ks),l=cn.dot(cn),h=cn.dot(Ks),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(r*h-a*c)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ln)===null?!1:ln.x>=0&&ln.y>=0&&ln.x+ln.y<=1}static getInterpolation(t,e,n,i,o,r,a,c){return this.getBarycoord(t,e,n,i,ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,ln.x),c.addScaledVector(r,ln.y),c.addScaledVector(a,ln.z),c)}static getInterpolatedAttribute(t,e,n,i,o,r){return js.setScalar(0),Qs.setScalar(0),to.setScalar(0),js.fromBufferAttribute(t,e),Qs.fromBufferAttribute(t,n),to.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(js,o.x),r.addScaledVector(Qs,o.y),r.addScaledVector(to,o.z),r}static isFrontFacing(t,e,n,i){return Xe.subVectors(n,e),cn.subVectors(t,e),Xe.cross(cn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xe.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),Xe.cross(cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ye.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ye.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return Ye.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return Ye.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ye.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;ii.subVectors(i,n),si.subVectors(o,n),Zs.subVectors(t,n);const c=ii.dot(Zs),l=si.dot(Zs);if(c<=0&&l<=0)return e.copy(n);$s.subVectors(t,i);const h=ii.dot($s),u=si.dot($s);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(ii,r);Js.subVectors(t,o);const f=ii.dot(Js),g=si.dot(Js);if(g>=0&&f<=g)return e.copy(o);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(si,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return ea.subVectors(o,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(ea,a);const p=1/(m+v+d);return r=v*p,a=d*p,e.copy(n).addScaledVector(ii,r).addScaledVector(si,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},os={h:0,s:0,l:0};function eo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=mr(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=eo(r,o,t+1/3),this.g=eo(r,o,t),this.b=eo(r,o,t-1/3)}return jt.toWorkingColorSpace(this,i),this}setStyle(t,e=te){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=te){const n=uc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pn(t.r),this.g=pn(t.g),this.b=pn(t.b),this}copyLinearToSRGB(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=te){return jt.fromWorkingColorSpace(be.copy(this),t),Math.round(we(be.r*255,0,255))*65536+Math.round(we(be.g*255,0,255))*256+Math.round(we(be.b*255,0,255))}getHexString(t=te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(be.copy(this),e);const n=be.r,i=be.g,o=be.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(i-o)/u+(i<o?6:0);break;case i:c=(o-n)/u+2;break;case o:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(be.copy(this),e),t.r=be.r,t.g=be.g,t.b=be.b,t}getStyle(t=te){jt.fromWorkingColorSpace(be.copy(this),t);const e=be.r,n=be.g,i=be.b;return t!==te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(os);const n=Ni(Sn.h,os.h,e),i=Ni(Sn.s,os.s,e),o=Ni(Sn.l,os.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const be=new Zt;Zt.NAMES=uc;let th=0;class Ki extends wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=Yn(),this.name="",this.blending=di,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xo,this.blendDst=Mo,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zn,this.stencilZFail=Zn,this.stencilZPass=Zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==di&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xo&&(n.blendSrc=this.blendSrc),this.blendDst!==Mo&&(n.blendDst=this.blendDst),this.blendEquation!==kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Re extends Ki{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new D,rs=new dt;class $e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Br,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.applyMatrix3(t),this.setXY(e,rs.x,rs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array),o=Ce(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Br&&(t.usage=this.usage),t}}class dc extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class fc extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let eh=0;const ke=new ue,no=new _e,oi=new D,Be=new Yi,Ri=new Yi,ye=new D;class Ne extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ac(t)?fc:dc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Wt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ke.makeRotationFromQuaternion(t),this.applyMatrix4(ke),this}rotateX(t){return ke.makeRotationX(t),this.applyMatrix4(ke),this}rotateY(t){return ke.makeRotationY(t),this.applyMatrix4(ke),this}rotateZ(t){return ke.makeRotationZ(t),this.applyMatrix4(ke),this}translate(t,e,n){return ke.makeTranslation(t,e,n),this.applyMatrix4(ke),this}scale(t,e,n){return ke.makeScale(t,e,n),this.applyMatrix4(ke),this}lookAt(t){return no.lookAt(t),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,i=e.count;n<i;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];Be.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ri.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(Be.min,Ri.min),Be.expandByPoint(ye),ye.addVectors(Be.max,Ri.max),Be.expandByPoint(ye)):(Be.expandByPoint(Ri.min),Be.expandByPoint(Ri.max))}Be.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)ye.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(ye));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ye.fromBufferAttribute(a,l),c&&(oi.fromBufferAttribute(t,l),ye.add(oi)),i=Math.max(i,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new D,c[R]=new D;const l=new D,h=new D,u=new D,d=new dt,f=new dt,g=new dt,v=new D,m=new D;function p(R,w,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(o,R),f.fromBufferAttribute(o,w),g.fromBufferAttribute(o,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[R].add(v),a[w].add(v),a[M].add(v),c[R].add(m),c[w].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,w=y.length;R<w;++R){const M=y[R],L=M.start,G=M.count;for(let k=L,Y=L+G;k<Y;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const x=new D,_=new D,P=new D,b=new D;function A(R){P.fromBufferAttribute(i,R),b.copy(P);const w=a[R];x.copy(w),x.sub(P.multiplyScalar(P.dot(w))).normalize(),_.crossVectors(b,w);const L=_.dot(c[R])<0?-1:1;r.setXYZW(R,x.x,x.y,x.z,L)}for(let R=0,w=y.length;R<w;++R){const M=y[R],L=M.start,G=M.count;for(let k=L,Y=L+G;k<Y;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new D,o=new D,r=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new $e(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const na=new ue,Un=new Yl,as=new gr,ia=new D,cs=new D,ls=new D,hs=new D,io=new D,us=new D,sa=new D,ds=new D;class T extends _e{constructor(t=new Ne,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){us.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(io.fromBufferAttribute(u,t),r?us.addScaledVector(io,h):us.addScaledVector(io.sub(e),h))}e.add(us)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere),as.applyMatrix4(o),Un.copy(t.ray).recast(t.near),!(as.containsPoint(Un.origin)===!1&&(Un.intersectSphere(as,ia)===null||Un.origin.distanceToSquared(ia)>(t.far-t.near)**2))&&(na.copy(o).invert(),Un.copy(t.ray).applyMatrix4(na),!(n.boundingBox!==null&&Un.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Un)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,P=x;_<P;_+=3){const b=a.getX(_),A=a.getX(_+1),R=a.getX(_+2);i=fs(this,p,t,n,l,h,u,b,A,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);i=fs(this,r,t,n,l,h,u,y,x,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,P=x;_<P;_+=3){const b=_,A=_+1,R=_+2;i=fs(this,p,t,n,l,h,u,b,A,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,x=m+1,_=m+2;i=fs(this,r,t,n,l,h,u,y,x,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function nh(s,t,e,n,i,o,r,a){let c;if(t.side===Ue?c=n.intersectTriangle(r,o,i,!0,a):c=n.intersectTriangle(i,o,r,t.side===Pn,a),c===null)return null;ds.copy(a),ds.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(ds);return l<e.near||l>e.far?null:{distance:l,point:ds.clone(),object:s}}function fs(s,t,e,n,i,o,r,a,c,l){s.getVertexPosition(a,cs),s.getVertexPosition(c,ls),s.getVertexPosition(l,hs);const h=nh(s,t,e,n,cs,ls,hs,sa);if(h){const u=new D;Ye.getBarycoord(sa,cs,ls,hs,u),i&&(h.uv=Ye.getInterpolatedAttribute(i,a,c,l,u,new dt)),o&&(h.uv1=Ye.getInterpolatedAttribute(o,a,c,l,u,new dt)),r&&(h.normal=Ye.getInterpolatedAttribute(r,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new D,materialIndex:0};Ye.getNormal(cs,ls,hs,d.normal),h.face=d,h.barycoord=u}return h}class O extends Ne{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function g(v,m,p,y,x,_,P,b,A,R,w){const M=_/A,L=P/R,G=_/2,k=P/2,Y=b/2,Z=A+1,q=R+1;let $=0,H=0;const ct=new D;for(let pt=0;pt<q;pt++){const wt=pt*L-k;for(let zt=0;zt<Z;zt++){const Jt=zt*M-G;ct[v]=Jt*y,ct[m]=wt*x,ct[p]=Y,l.push(ct.x,ct.y,ct.z),ct[v]=0,ct[m]=0,ct[p]=b>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(zt/A),u.push(1-pt/R),$+=1}}for(let pt=0;pt<R;pt++)for(let wt=0;wt<A;wt++){const zt=d+wt+Z*pt,Jt=d+wt+Z*(pt+1),J=d+(wt+1)+Z*(pt+1),rt=d+(wt+1)+Z*pt;c.push(zt,Jt,rt),c.push(Jt,J,rt),H+=6}a.addGroup(f,H,w),f+=H,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new O(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function yi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Pe(s){const t={};for(let e=0;e<s.length;e++){const n=yi(s[e]);for(const i in n)t[i]=n[i]}return t}function ih(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function pc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const sh={clone:yi,merge:Pe};var oh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends Ki{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oh,this.fragmentShader=rh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yi(t.uniforms),this.uniformsGroups=ih(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class mc extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=fn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wn=new D,oa=new dt,ra=new dt;class De extends mc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ui*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mi*2*Math.atan(Math.tan(Ui*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wn.x,wn.y).multiplyScalar(-t/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wn.x,wn.y).multiplyScalar(-t/wn.z)}getViewSize(t,e){return this.getViewBounds(t,oa,ra),e.subVectors(ra,oa)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ui*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ri=-90,ai=1;class ah extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new De(ri,ai,t,e);i.layers=this.layers,this.add(i);const o=new De(ri,ai,t,e);o.layers=this.layers,this.add(o);const r=new De(ri,ai,t,e);r.layers=this.layers,this.add(r);const a=new De(ri,ai,t,e);a.layers=this.layers,this.add(a);const c=new De(ri,ai,t,e);c.layers=this.layers,this.add(c);const l=new De(ri,ai,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class gc extends Le{constructor(t,e,n,i,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:gi,super(t,e,n,i,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ch extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new gc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new O(5,5,5),o=new Rn({name:"CubemapFromEquirect",uniforms:yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:bn});o.uniforms.tEquirect.value=e;const r=new T(i,o),a=e.minFilter;return e.minFilter===Hn&&(e.minFilter=Qe),new ah(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}const so=new D,lh=new D,hh=new Wt;class Bn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=so.subVectors(n,e).cross(lh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(so),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||hh.getNormalMatrix(t),i=this.coplanarPoint(so).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Nn=new gr,ps=new D;class vr{constructor(t=new Bn,e=new Bn,n=new Bn,i=new Bn,o=new Bn,r=new Bn){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],y=i[13],x=i[14],_=i[15];if(n[0].setComponents(c-o,d-l,m-f,_-p).normalize(),n[1].setComponents(c+o,d+l,m+f,_+p).normalize(),n[2].setComponents(c+r,d+h,m+g,_+y).normalize(),n[3].setComponents(c-r,d-h,m-g,_-y).normalize(),n[4].setComponents(c-a,d-u,m-v,_-x).normalize(),e===fn)n[5].setComponents(c+a,d+u,m+v,_+x).normalize();else if(e===As)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Nn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nn)}intersectsSprite(t){return Nn.center.set(0,0,0),Nn.radius=.7071067811865476,Nn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ps.x=i.normal.x>0?t.max.x:t.min.x,ps.y=i.normal.y>0?t.max.y:t.min.y,ps.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ps)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function vc(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function uh(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:o,update:r}}class Se extends Ne{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*d-r;for(let x=0;x<l;x++){const _=x*u-o;g.push(_,-y,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const x=y+l*p,_=y+l*(p+1),P=y+1+l*(p+1),b=y+1+l*p;f.push(x,_,b),f.push(_,P,b)}this.setIndex(f),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.width,t.height,t.widthSegments,t.heightSegments)}}var dh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fh=`#ifdef USE_ALPHAHASH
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
#endif`,ph=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_h=`#ifdef USE_AOMAP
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
#endif`,xh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mh=`#ifdef USE_BATCHING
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
#endif`,yh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Th=`#ifdef USE_IRIDESCENCE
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
#endif`,bh=`#ifdef USE_BUMPMAP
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
#endif`,Ah=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ih=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nh=`#define PI 3.141592653589793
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
} // validated`,Oh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fh=`vec3 transformedNormal = objectNormal;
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
#endif`,Bh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wh=`#ifdef USE_ENVMAP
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
#endif`,Xh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qh=`#ifdef USE_ENVMAP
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
#endif`,Yh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kh=`#ifdef USE_ENVMAP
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
#endif`,Zh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$h=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qh=`#ifdef USE_GRADIENTMAP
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
}`,tu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iu=`uniform bool receiveShadow;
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
#endif`,su=`#ifdef USE_ENVMAP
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
#endif`,ou=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,au=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lu=`PhysicalMaterial material;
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
#endif`,hu=`struct PhysicalMaterial {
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
}`,uu=`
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
#endif`,du=`#if defined( RE_IndirectDiffuse )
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
#endif`,fu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_u=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yu=`#if defined( USE_POINTS_UV )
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
#endif`,Su=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Au=`#ifdef USE_MORPHTARGETS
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
#endif`,Cu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ru=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Du=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uu=`#ifdef USE_NORMALMAP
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
#endif`,Nu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ou=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ku=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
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
#endif`,Ku=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$u=`float getShadowMask() {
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
}`,Ju=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ju=`#ifdef USE_SKINNING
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
#endif`,Qu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,td=`#ifdef USE_SKINNING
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
#endif`,ed=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,id=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,od=`#ifdef USE_TRANSMISSION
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
#endif`,rd=`#ifdef USE_TRANSMISSION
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
#endif`,ad=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ud=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dd=`uniform sampler2D t2D;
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
}`,fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vd=`#include <common>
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
}`,_d=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xd=`#define DISTANCE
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
}`,Md=`#define DISTANCE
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
}`,yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wd=`uniform float scale;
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
}`,Ed=`uniform vec3 diffuse;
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
}`,Td=`#include <common>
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
}`,bd=`uniform vec3 diffuse;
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
}`,Ad=`#define LAMBERT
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
}`,Cd=`#define LAMBERT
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
}`,Pd=`#define MATCAP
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
}`,Rd=`#define MATCAP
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
}`,Ld=`#define NORMAL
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
}`,Id=`#define NORMAL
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
}`,Dd=`#define PHONG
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
}`,Ud=`#define PHONG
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
}`,Nd=`#define STANDARD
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
}`,Od=`#define STANDARD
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
}`,Fd=`#define TOON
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
}`,Bd=`#define TOON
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
}`,zd=`uniform float size;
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
}`,kd=`uniform vec3 diffuse;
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
}`,Gd=`#include <common>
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
}`,Vd=`uniform vec3 color;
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
}`,Hd=`uniform float rotation;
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
}`,Wd=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:dh,alphahash_pars_fragment:fh,alphamap_fragment:ph,alphamap_pars_fragment:mh,alphatest_fragment:gh,alphatest_pars_fragment:vh,aomap_fragment:_h,aomap_pars_fragment:xh,batching_pars_vertex:Mh,batching_vertex:yh,begin_vertex:Sh,beginnormal_vertex:wh,bsdfs:Eh,iridescence_fragment:Th,bumpmap_pars_fragment:bh,clipping_planes_fragment:Ah,clipping_planes_pars_fragment:Ch,clipping_planes_pars_vertex:Ph,clipping_planes_vertex:Rh,color_fragment:Lh,color_pars_fragment:Ih,color_pars_vertex:Dh,color_vertex:Uh,common:Nh,cube_uv_reflection_fragment:Oh,defaultnormal_vertex:Fh,displacementmap_pars_vertex:Bh,displacementmap_vertex:zh,emissivemap_fragment:kh,emissivemap_pars_fragment:Gh,colorspace_fragment:Vh,colorspace_pars_fragment:Hh,envmap_fragment:Wh,envmap_common_pars_fragment:Xh,envmap_pars_fragment:qh,envmap_pars_vertex:Yh,envmap_physical_pars_fragment:su,envmap_vertex:Kh,fog_vertex:Zh,fog_pars_vertex:$h,fog_fragment:Jh,fog_pars_fragment:jh,gradientmap_pars_fragment:Qh,lightmap_pars_fragment:tu,lights_lambert_fragment:eu,lights_lambert_pars_fragment:nu,lights_pars_begin:iu,lights_toon_fragment:ou,lights_toon_pars_fragment:ru,lights_phong_fragment:au,lights_phong_pars_fragment:cu,lights_physical_fragment:lu,lights_physical_pars_fragment:hu,lights_fragment_begin:uu,lights_fragment_maps:du,lights_fragment_end:fu,logdepthbuf_fragment:pu,logdepthbuf_pars_fragment:mu,logdepthbuf_pars_vertex:gu,logdepthbuf_vertex:vu,map_fragment:_u,map_pars_fragment:xu,map_particle_fragment:Mu,map_particle_pars_fragment:yu,metalnessmap_fragment:Su,metalnessmap_pars_fragment:wu,morphinstance_vertex:Eu,morphcolor_vertex:Tu,morphnormal_vertex:bu,morphtarget_pars_vertex:Au,morphtarget_vertex:Cu,normal_fragment_begin:Pu,normal_fragment_maps:Ru,normal_pars_fragment:Lu,normal_pars_vertex:Iu,normal_vertex:Du,normalmap_pars_fragment:Uu,clearcoat_normal_fragment_begin:Nu,clearcoat_normal_fragment_maps:Ou,clearcoat_pars_fragment:Fu,iridescence_pars_fragment:Bu,opaque_fragment:zu,packing:ku,premultiplied_alpha_fragment:Gu,project_vertex:Vu,dithering_fragment:Hu,dithering_pars_fragment:Wu,roughnessmap_fragment:Xu,roughnessmap_pars_fragment:qu,shadowmap_pars_fragment:Yu,shadowmap_pars_vertex:Ku,shadowmap_vertex:Zu,shadowmask_pars_fragment:$u,skinbase_vertex:Ju,skinning_pars_vertex:ju,skinning_vertex:Qu,skinnormal_vertex:td,specularmap_fragment:ed,specularmap_pars_fragment:nd,tonemapping_fragment:id,tonemapping_pars_fragment:sd,transmission_fragment:od,transmission_pars_fragment:rd,uv_pars_fragment:ad,uv_pars_vertex:cd,uv_vertex:ld,worldpos_vertex:hd,background_vert:ud,background_frag:dd,backgroundCube_vert:fd,backgroundCube_frag:pd,cube_vert:md,cube_frag:gd,depth_vert:vd,depth_frag:_d,distanceRGBA_vert:xd,distanceRGBA_frag:Md,equirect_vert:yd,equirect_frag:Sd,linedashed_vert:wd,linedashed_frag:Ed,meshbasic_vert:Td,meshbasic_frag:bd,meshlambert_vert:Ad,meshlambert_frag:Cd,meshmatcap_vert:Pd,meshmatcap_frag:Rd,meshnormal_vert:Ld,meshnormal_frag:Id,meshphong_vert:Dd,meshphong_frag:Ud,meshphysical_vert:Nd,meshphysical_frag:Od,meshtoon_vert:Fd,meshtoon_frag:Bd,points_vert:zd,points_frag:kd,shadow_vert:Gd,shadow_frag:Vd,sprite_vert:Hd,sprite_frag:Wd},ft={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},je={basic:{uniforms:Pe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Pe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Zt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Pe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Pe([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Pe([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Zt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Pe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Pe([ft.points,ft.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Pe([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Pe([ft.common,ft.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Pe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Pe([ft.sprite,ft.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Pe([ft.common,ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Pe([ft.lights,ft.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};je.physical={uniforms:Pe([je.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const ms={r:0,b:0,g:0},On=new tn,Xd=new ue;function qd(s,t,e,n,i,o,r){const a=new Zt(0);let c=o===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const _=g(y);_===null?p(a,c):_&&_.isColor&&(p(_,1),x=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,x){const _=g(x);_&&(_.isCubeTexture||_.mapping===Ls)?(h===void 0&&(h=new T(new O(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:yi(je.backgroundCube.uniforms),vertexShader:je.backgroundCube.vertexShader,fragmentShader:je.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),On.copy(x.backgroundRotation),On.x*=-1,On.y*=-1,On.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(On.y*=-1,On.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xd.makeRotationFromEuler(On)),h.material.toneMapped=jt.getTransfer(_.colorSpace)!==se,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new T(new Se(2,2),new Rn({name:"BackgroundMaterial",uniforms:yi(je.background.uniforms),vertexShader:je.background.vertexShader,fragmentShader:je.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=jt.getTransfer(_.colorSpace)!==se,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(ms,pc(s)),n.buffers.color.setClear(ms.r,ms.g,ms.b,x,r)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m}}function Yd(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let o=i,r=!1;function a(M,L,G,k,Y){let Z=!1;const q=u(k,G,L);o!==q&&(o=q,l(o.object)),Z=f(M,k,G,Y),Z&&g(M,k,G,Y),Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,_(M,L,G,k),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,L,G){const k=G.wireframe===!0;let Y=n[M.id];Y===void 0&&(Y={},n[M.id]=Y);let Z=Y[L.id];Z===void 0&&(Z={},Y[L.id]=Z);let q=Z[k];return q===void 0&&(q=d(c()),Z[k]=q),q}function d(M){const L=[],G=[],k=[];for(let Y=0;Y<e;Y++)L[Y]=0,G[Y]=0,k[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,L,G,k){const Y=o.attributes,Z=L.attributes;let q=0;const $=G.getAttributes();for(const H in $)if($[H].location>=0){const pt=Y[H];let wt=Z[H];if(wt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor)),pt===void 0||pt.attribute!==wt||wt&&pt.data!==wt.data)return!0;q++}return o.attributesNum!==q||o.index!==k}function g(M,L,G,k){const Y={},Z=L.attributes;let q=0;const $=G.getAttributes();for(const H in $)if($[H].location>=0){let pt=Z[H];pt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor));const wt={};wt.attribute=pt,pt&&pt.data&&(wt.data=pt.data),Y[H]=wt,q++}o.attributes=Y,o.attributesNum=q,o.index=k}function v(){const M=o.newAttributes;for(let L=0,G=M.length;L<G;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const G=o.newAttributes,k=o.enabledAttributes,Y=o.attributeDivisors;G[M]=1,k[M]===0&&(s.enableVertexAttribArray(M),k[M]=1),Y[M]!==L&&(s.vertexAttribDivisor(M,L),Y[M]=L)}function y(){const M=o.newAttributes,L=o.enabledAttributes;for(let G=0,k=L.length;G<k;G++)L[G]!==M[G]&&(s.disableVertexAttribArray(G),L[G]=0)}function x(M,L,G,k,Y,Z,q){q===!0?s.vertexAttribIPointer(M,L,G,Y,Z):s.vertexAttribPointer(M,L,G,k,Y,Z)}function _(M,L,G,k){v();const Y=k.attributes,Z=G.getAttributes(),q=L.defaultAttributeValues;for(const $ in Z){const H=Z[$];if(H.location>=0){let ct=Y[$];if(ct===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){const pt=ct.normalized,wt=ct.itemSize,zt=t.get(ct);if(zt===void 0)continue;const Jt=zt.buffer,J=zt.type,rt=zt.bytesPerElement,ht=J===s.INT||J===s.UNSIGNED_INT||ct.gpuType===lr;if(ct.isInterleavedBufferAttribute){const nt=ct.data,Pt=nt.stride,Bt=ct.offset;if(nt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<H.locationSize;Nt++)p(H.location+Nt,nt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Nt=0;Nt<H.locationSize;Nt++)m(H.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let Nt=0;Nt<H.locationSize;Nt++)x(H.location+Nt,wt/H.locationSize,J,pt,Pt*rt,(Bt+wt/H.locationSize*Nt)*rt,ht)}else{if(ct.isInstancedBufferAttribute){for(let nt=0;nt<H.locationSize;nt++)p(H.location+nt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let nt=0;nt<H.locationSize;nt++)m(H.location+nt);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let nt=0;nt<H.locationSize;nt++)x(H.location+nt,wt/H.locationSize,J,pt,wt*rt,wt/H.locationSize*nt*rt,ht)}}else if(q!==void 0){const pt=q[$];if(pt!==void 0)switch(pt.length){case 2:s.vertexAttrib2fv(H.location,pt);break;case 3:s.vertexAttrib3fv(H.location,pt);break;case 4:s.vertexAttrib4fv(H.location,pt);break;default:s.vertexAttrib1fv(H.location,pt)}}}}y()}function P(){R();for(const M in n){const L=n[M];for(const G in L){const k=L[G];for(const Y in k)h(k[Y].object),delete k[Y];delete L[G]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const G in L){const k=L[G];for(const Y in k)h(k[Y].object),delete k[Y];delete L[G]}delete n[M.id]}function A(M){for(const L in n){const G=n[L];if(G[M.id]===void 0)continue;const k=G[M.id];for(const Y in k)h(k[Y].object),delete k[Y];delete G[M.id]}}function R(){w(),r=!0,o!==i&&(o=i,l(o.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Kd(s,t,e){let n;function i(l){n=l}function o(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Zd(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==Ke&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===Xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==mn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==dn&&!R)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:P,maxSamples:b}}function $d(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new Bn,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||o&&!m)o?h(null):l();else{const y=o?0:n,x=y*4;let _=p.clippingState||null;c.value=_,_=h(g,d,x,f);for(let P=0;P!==x;++P)_[P]=e[P];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)r.copy(u[x]).applyMatrix4(y,a),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Jd(s){let t=new WeakMap;function e(r,a){return a===Co?r.mapping=gi:a===Po&&(r.mapping=vi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Co||a===Po)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new ch(c.height);return l.fromEquirectangularTexture(s,r),t.set(r,l),r.addEventListener("dispose",i),e(l.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class _c extends mc{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const hi=4,aa=[.125,.215,.35,.446,.526,.582],Gn=20,oo=new _c,ca=new Zt;let ro=null,ao=0,co=0,lo=!1;const zn=(1+Math.sqrt(5))/2,ci=1/zn,la=[new D(-zn,ci,0),new D(zn,ci,0),new D(-ci,0,zn),new D(ci,0,zn),new D(0,zn,-ci),new D(0,zn,ci),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class ha{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ro=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,i,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=da(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ro,ao,co),this._renderer.xr.enabled=lo,t.scissorTest=!1,gs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gi||t.mapping===vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ro=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:Xi,format:Ke,colorSpace:Si,depthBuffer:!1},i=ua(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ua(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jd(o)),this._blurMaterial=Qd(o,t,e)}return i}_compileMaterial(t){const e=new T(this._lodPlanes[0],t);this._renderer.compile(e,oo)}_sceneToCubeUV(t,e,n,i){const a=new De(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ca),h.toneMapping=An,h.autoClear=!1;const f=new Re({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),g=new T(new O,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(ca),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const x=this._cubeSize;gs(i,y*x,p>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===gi||t.mapping===vi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=fa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=da());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new T(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;gs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,oo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=la[(i-o-1)%la.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new T(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Gn-1),v=o/g,m=isFinite(o)?1+Math.floor(h*v):Gn;m>Gn&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gn}`);const p=[];let y=0;for(let A=0;A<Gn;++A){const R=A/v,w=Math.exp(-R*R/2);p.push(w),A===0?y+=w:A<m&&(y+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const _=this._sizeLods[i],P=3*_*(i>x-hi?i-x+hi:0),b=4*(this._cubeSize-_);gs(e,P,b,3*_,2*_),c.setRenderTarget(e),c.render(u,oo)}}function jd(s){const t=[],e=[],n=[];let i=s;const o=s-hi+1+aa.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let c=1/a;r>s-hi?c=aa[r-s+hi-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),x=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let b=0;b<f;b++){const A=b%3*2/3-1,R=b>2?0:-1,w=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(w,v*g*b),x.set(d,m*g*b);const M=[b,b,b,b,b,b];_.set(M,p*g*b)}const P=new Ne;P.setAttribute("position",new $e(y,v)),P.setAttribute("uv",new $e(x,m)),P.setAttribute("faceIndex",new $e(_,p)),t.push(P),i>hi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ua(s,t,e){const n=new Xn(s,t,e);return n.texture.mapping=Ls,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Qd(s,t,e){const n=new Float32Array(Gn),i=new D(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:Gn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_r(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function da(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_r(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function fa(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_r(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function _r(){return`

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
	`}function tf(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Co||c===Po,h=c===gi||c===vi;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ha(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new ha(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function ef(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ii("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function nf(s,t,e,n){const i={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",r),delete i[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)t.update(d[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],s.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){const P=y[x+0],b=y[x+1],A=y[x+2];d.push(P,b,b,A,A,P)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const P=x+0,b=x+1,A=x+2;d.push(P,b,b,A,A,P)}}else return;const m=new(ac(d)?fc:dc)(d,1);m.version=v;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function h(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function sf(s,t,e){let n;function i(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,f){s.drawElements(n,f,o,d*r),e.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function of(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function rf(s,t,e){const n=new WeakMap,i=new re;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let P=a.attributes.position.count*_,b=1;P>t.maxTextureSize&&(b=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*b*4*u),R=new lc(A,P,b,u);R.type=dn,R.needsUpdate=!0;const w=_*4;for(let L=0;L<u;L++){const G=p[L],k=y[L],Y=x[L],Z=P*b*4*L;for(let q=0;q<G.count;q++){const $=q*w;g===!0&&(i.fromBufferAttribute(G,q),A[Z+$+0]=i.x,A[Z+$+1]=i.y,A[Z+$+2]=i.z,A[Z+$+3]=0),v===!0&&(i.fromBufferAttribute(k,q),A[Z+$+4]=i.x,A[Z+$+5]=i.y,A[Z+$+6]=i.z,A[Z+$+7]=0),m===!0&&(i.fromBufferAttribute(Y,q),A[Z+$+8]=i.x,A[Z+$+9]=i.y,A[Z+$+10]=i.z,A[Z+$+11]=Y.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new dt(P,b)},n.set(a,d),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function af(s,t,e,n){let i=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function r(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class xc extends Le{constructor(t,e,n,i,o,r,a,c,l,h=fi){if(h!==fi&&h!==xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fi&&(n=Wn),n===void 0&&h===xi&&(n=_i),super(null,i,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ze,this.minFilter=c!==void 0?c:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Mc=new Le,pa=new xc(1,1),yc=new lc,Sc=new Xl,wc=new gc,ma=[],ga=[],va=new Float32Array(16),_a=new Float32Array(9),xa=new Float32Array(4);function Ei(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=ma[i];if(o===void 0&&(o=new Float32Array(i),ma[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Me(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ds(s,t){let e=ga[t];e===void 0&&(e=new Int32Array(t),ga[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function cf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function lf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2fv(this.addr,t),Me(e,t)}}function hf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;s.uniform3fv(this.addr,t),Me(e,t)}}function uf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4fv(this.addr,t),Me(e,t)}}function df(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;xa.set(n),s.uniformMatrix2fv(this.addr,!1,xa),Me(e,n)}}function ff(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;_a.set(n),s.uniformMatrix3fv(this.addr,!1,_a),Me(e,n)}}function pf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;va.set(n),s.uniformMatrix4fv(this.addr,!1,va),Me(e,n)}}function mf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function gf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2iv(this.addr,t),Me(e,t)}}function vf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;s.uniform3iv(this.addr,t),Me(e,t)}}function _f(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4iv(this.addr,t),Me(e,t)}}function xf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Mf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2uiv(this.addr,t),Me(e,t)}}function yf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;s.uniform3uiv(this.addr,t),Me(e,t)}}function Sf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4uiv(this.addr,t),Me(e,t)}}function wf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(pa.compareFunction=rc,o=pa):o=Mc,e.setTexture2D(t||o,i)}function Ef(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Sc,i)}function Tf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||wc,i)}function bf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yc,i)}function Af(s){switch(s){case 5126:return cf;case 35664:return lf;case 35665:return hf;case 35666:return uf;case 35674:return df;case 35675:return ff;case 35676:return pf;case 5124:case 35670:return mf;case 35667:case 35671:return gf;case 35668:case 35672:return vf;case 35669:case 35673:return _f;case 5125:return xf;case 36294:return Mf;case 36295:return yf;case 36296:return Sf;case 35678:case 36198:case 36298:case 36306:case 35682:return wf;case 35679:case 36299:case 36307:return Ef;case 35680:case 36300:case 36308:case 36293:return Tf;case 36289:case 36303:case 36311:case 36292:return bf}}function Cf(s,t){s.uniform1fv(this.addr,t)}function Pf(s,t){const e=Ei(t,this.size,2);s.uniform2fv(this.addr,e)}function Rf(s,t){const e=Ei(t,this.size,3);s.uniform3fv(this.addr,e)}function Lf(s,t){const e=Ei(t,this.size,4);s.uniform4fv(this.addr,e)}function If(s,t){const e=Ei(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Df(s,t){const e=Ei(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Uf(s,t){const e=Ei(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Nf(s,t){s.uniform1iv(this.addr,t)}function Of(s,t){s.uniform2iv(this.addr,t)}function Ff(s,t){s.uniform3iv(this.addr,t)}function Bf(s,t){s.uniform4iv(this.addr,t)}function zf(s,t){s.uniform1uiv(this.addr,t)}function kf(s,t){s.uniform2uiv(this.addr,t)}function Gf(s,t){s.uniform3uiv(this.addr,t)}function Vf(s,t){s.uniform4uiv(this.addr,t)}function Hf(s,t,e){const n=this.cache,i=t.length,o=Ds(e,i);xe(n,o)||(s.uniform1iv(this.addr,o),Me(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Mc,o[r])}function Wf(s,t,e){const n=this.cache,i=t.length,o=Ds(e,i);xe(n,o)||(s.uniform1iv(this.addr,o),Me(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Sc,o[r])}function Xf(s,t,e){const n=this.cache,i=t.length,o=Ds(e,i);xe(n,o)||(s.uniform1iv(this.addr,o),Me(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||wc,o[r])}function qf(s,t,e){const n=this.cache,i=t.length,o=Ds(e,i);xe(n,o)||(s.uniform1iv(this.addr,o),Me(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||yc,o[r])}function Yf(s){switch(s){case 5126:return Cf;case 35664:return Pf;case 35665:return Rf;case 35666:return Lf;case 35674:return If;case 35675:return Df;case 35676:return Uf;case 5124:case 35670:return Nf;case 35667:case 35671:return Of;case 35668:case 35672:return Ff;case 35669:case 35673:return Bf;case 5125:return zf;case 36294:return kf;case 36295:return Gf;case 36296:return Vf;case 35678:case 36198:case 36298:case 36306:case 35682:return Hf;case 35679:case 36299:case 36307:return Wf;case 35680:case 36300:case 36308:case 36293:return Xf;case 36289:case 36303:case 36311:case 36292:return qf}}class Kf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Af(e.type)}}class Zf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yf(e.type)}}class $f{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const ho=/(\w+)(\])?(\[|\.)?/g;function Ma(s,t){s.seq.push(t),s.map[t.id]=t}function Jf(s,t,e){const n=s.name,i=n.length;for(ho.lastIndex=0;;){const o=ho.exec(n),r=ho.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===i){Ma(e,l===void 0?new Kf(a,s,t):new Zf(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new $f(a),Ma(e,u)),e=u}}}class bs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);Jf(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function ya(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const jf=37297;let Qf=0;function tp(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Sa=new Wt;function ep(s){jt._getMatrix(Sa,jt.workingColorSpace,s);const t=`mat3( ${Sa.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(s)){case Is:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function wa(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+tp(s.getShaderSource(t),r)}else return i}function np(s,t){const e=ep(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ip(s,t){let e;switch(t){case sl:e="Linear";break;case ol:e="Reinhard";break;case rl:e="Cineon";break;case Ya:e="ACESFilmic";break;case cl:e="AgX";break;case ll:e="Neutral";break;case al:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vs=new D;function sp(){jt.getLuminanceCoefficients(vs);const s=vs.x.toFixed(4),t=vs.y.toFixed(4),e=vs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function op(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Di).join(`
`)}function rp(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ap(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function Di(s){return s!==""}function Ea(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ta(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ir(s){return s.replace(cp,hp)}const lp=new Map;function hp(s,t){let e=qt[t];if(e===void 0){const n=lp.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ir(e)}const up=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ba(s){return s.replace(up,dp)}function dp(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Aa(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===cr?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===_o?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===hn&&(t="SHADOWMAP_TYPE_VSM"),t}function pp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case gi:case vi:t="ENVMAP_TYPE_CUBE";break;case Ls:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mp(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case vi:t="ENVMAP_MODE_REFRACTION";break}return t}function gp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case qa:t="ENVMAP_BLENDING_MULTIPLY";break;case nl:t="ENVMAP_BLENDING_MIX";break;case il:t="ENVMAP_BLENDING_ADD";break}return t}function vp(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function _p(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=fp(e),l=pp(e),h=mp(e),u=gp(e),d=vp(e),f=op(e),g=rp(o),v=i.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Di).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Di).join(`
`),p.length>0&&(p+=`
`)):(m=[Aa(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Di).join(`
`),p=[Aa(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?qt.tonemapping_pars_fragment:"",e.toneMapping!==An?ip("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,np("linearToOutputTexel",e.outputColorSpace),sp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Di).join(`
`)),r=ir(r),r=Ea(r,e),r=Ta(r,e),a=ir(a),a=Ea(a,e),a=Ta(a,e),r=ba(r),a=ba(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===zr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+r,_=y+p+a,P=ya(i,i.VERTEX_SHADER,x),b=ya(i,i.FRAGMENT_SHADER,_);i.attachShader(v,P),i.attachShader(v,b),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(L){if(s.debug.checkShaderErrors){const G=i.getProgramInfoLog(v).trim(),k=i.getShaderInfoLog(P).trim(),Y=i.getShaderInfoLog(b).trim();let Z=!0,q=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,P,b);else{const $=wa(i,P,"vertex"),H=wa(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+$+`
`+H)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||Y==="")&&(q=!1);q&&(L.diagnostics={runnable:Z,programLog:G,vertexShader:{log:k,prefix:m},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(P),i.deleteShader(b),R=new bs(i,v),w=ap(i,v)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,jf)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qf++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=b,this}let xp=0;class Mp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yp(t),e.set(t,n)),n}}class yp{constructor(t){this.id=xp++,this.code=t,this.usedTimes=0}}function Sp(s,t,e,n,i,o,r){const a=new hc,c=new Mp,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,L,G,k){const Y=G.fog,Z=k.geometry,q=w.isMeshStandardMaterial?G.environment:null,$=(w.isMeshStandardMaterial?e:t).get(w.envMap||q),H=$&&$.mapping===Ls?$.image.height:null,ct=g[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,wt=pt!==void 0?pt.length:0;let zt=0;Z.morphAttributes.position!==void 0&&(zt=1),Z.morphAttributes.normal!==void 0&&(zt=2),Z.morphAttributes.color!==void 0&&(zt=3);let Jt,J,rt,ht;if(ct){const ie=je[ct];Jt=ie.vertexShader,J=ie.fragmentShader}else Jt=w.vertexShader,J=w.fragmentShader,c.update(w),rt=c.getVertexShaderID(w),ht=c.getFragmentShaderID(w);const nt=s.getRenderTarget(),Pt=s.state.buffers.depth.getReversed(),Bt=k.isInstancedMesh===!0,Nt=k.isBatchedMesh===!0,Yt=!!w.map,tt=!!w.matcap,at=!!$,I=!!w.aoMap,Dt=!!w.lightMap,st=!!w.bumpMap,Et=!!w.normalMap,ut=!!w.displacementMap,Ot=!!w.emissiveMap,yt=!!w.metalnessMap,C=!!w.roughnessMap,S=w.anisotropy>0,V=w.clearcoat>0,j=w.dispersion>0,it=w.iridescence>0,Q=w.sheen>0,Ct=w.transmission>0,mt=S&&!!w.anisotropyMap,St=V&&!!w.clearcoatMap,Kt=V&&!!w.clearcoatNormalMap,ot=V&&!!w.clearcoatRoughnessMap,bt=it&&!!w.iridescenceMap,Ft=it&&!!w.iridescenceThicknessMap,kt=Q&&!!w.sheenColorMap,At=Q&&!!w.sheenRoughnessMap,$t=!!w.specularMap,Xt=!!w.specularColorMap,ae=!!w.specularIntensityMap,F=Ct&&!!w.transmissionMap,gt=Ct&&!!w.thicknessMap,K=!!w.gradientMap,et=!!w.alphaMap,xt=w.alphaTest>0,vt=!!w.alphaHash,Vt=!!w.extensions;let pe=An;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(pe=s.toneMapping);const Ee={shaderID:ct,shaderType:w.type,shaderName:w.name,vertexShader:Jt,fragmentShader:J,defines:w.defines,customVertexShaderID:rt,customFragmentShaderID:ht,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Nt,batchingColor:Nt&&k._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&k.instanceColor!==null,instancingMorph:Bt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?s.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Si,alphaToCoverage:!!w.alphaToCoverage,map:Yt,matcap:tt,envMap:at,envMapMode:at&&$.mapping,envMapCubeUVHeight:H,aoMap:I,lightMap:Dt,bumpMap:st,normalMap:Et,displacementMap:d&&ut,emissiveMap:Ot,normalMapObjectSpace:Et&&w.normalMapType===fl,normalMapTangentSpace:Et&&w.normalMapType===oc,metalnessMap:yt,roughnessMap:C,anisotropy:S,anisotropyMap:mt,clearcoat:V,clearcoatMap:St,clearcoatNormalMap:Kt,clearcoatRoughnessMap:ot,dispersion:j,iridescence:it,iridescenceMap:bt,iridescenceThicknessMap:Ft,sheen:Q,sheenColorMap:kt,sheenRoughnessMap:At,specularMap:$t,specularColorMap:Xt,specularIntensityMap:ae,transmission:Ct,transmissionMap:F,thicknessMap:gt,gradientMap:K,opaque:w.transparent===!1&&w.blending===di&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:xt,alphaHash:vt,combine:w.combine,mapUv:Yt&&v(w.map.channel),aoMapUv:I&&v(w.aoMap.channel),lightMapUv:Dt&&v(w.lightMap.channel),bumpMapUv:st&&v(w.bumpMap.channel),normalMapUv:Et&&v(w.normalMap.channel),displacementMapUv:ut&&v(w.displacementMap.channel),emissiveMapUv:Ot&&v(w.emissiveMap.channel),metalnessMapUv:yt&&v(w.metalnessMap.channel),roughnessMapUv:C&&v(w.roughnessMap.channel),anisotropyMapUv:mt&&v(w.anisotropyMap.channel),clearcoatMapUv:St&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:At&&v(w.sheenRoughnessMap.channel),specularMapUv:$t&&v(w.specularMap.channel),specularColorMapUv:Xt&&v(w.specularColorMap.channel),specularIntensityMapUv:ae&&v(w.specularIntensityMap.channel),transmissionMapUv:F&&v(w.transmissionMap.channel),thicknessMapUv:gt&&v(w.thicknessMap.channel),alphaMapUv:et&&v(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Et||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Z.attributes.uv&&(Yt||et),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pt,skinning:k.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:zt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:pe,decodeVideoTexture:Yt&&w.map.isVideoTexture===!0&&jt.getTransfer(w.map.colorSpace)===se,decodeVideoTextureEmissive:Ot&&w.emissiveMap.isVideoTexture===!0&&jt.getTransfer(w.emissiveMap.colorSpace)===se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===me,flipSided:w.side===Ue,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Vt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&w.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(y(M,w),x(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const M=g[w.type];let L;if(M){const G=je[M];L=sh.clone(G.uniforms)}else L=w.uniforms;return L}function P(w,M){let L;for(let G=0,k=h.length;G<k;G++){const Y=h[G];if(Y.cacheKey===M){L=Y,++L.usedTimes;break}}return L===void 0&&(L=new _p(s,M,w,o),h.push(L)),L}function b(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function A(w){c.remove(w)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:R}}function wp(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,c){s.get(r)[a]=c}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function Ep(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ca(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Pa(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,g,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Ep),n.length>1&&n.sort(d||Ca),i.length>1&&i.sort(d||Ca)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:c,finish:h,sort:l}}function Tp(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new Pa,s.set(n,[r])):i>=o.length?(r=new Pa,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function bp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Zt};break;case"SpotLight":e={position:new D,direction:new D,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Ap(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Cp=0;function Pp(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Rp(s){const t=new bp,e=Ap(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const i=new D,o=new ue,r=new ue;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,x=0,_=0,P=0,b=0,A=0;l.sort(Pp);for(let w=0,M=l.length;w<M;w++){const L=l[w],G=L.color,k=L.intensity,Y=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=G.r*k,u+=G.g*k,d+=G.b*k;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],k);A++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,H=e.get(L);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=L.shadow.matrix,y++}n.directional[f]=q,f++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(G).multiplyScalar(k),q.distance=Y,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[v]=q;const $=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,$.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[v]=$.matrix,L.castShadow){const H=e.get(L);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=Z,_++}v++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(G).multiplyScalar(k),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=q,m++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const $=L.shadow,H=e.get(L);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=q,g++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(k),q.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[p]=q,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==_||R.numSpotMaps!==P||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+P-b,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=_,R.numSpotMaps=P,R.numLightProbes=A,n.version=Cp++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(x.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),r.identity(),o.copy(x.matrixWorld),o.premultiply(m),r.extractRotation(o),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Ra(s){const t=new Rp(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Lp(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new Ra(s),t.set(i,[a])):o>=r.length?(a=new Ra(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Ip extends Ki{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ul,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dp extends Ki{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Up=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Np=`uniform sampler2D shadow_pass;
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
}`;function Op(s,t,e){let n=new vr;const i=new dt,o=new dt,r=new re,a=new Ip({depthPacking:dl}),c=new Dp,l={},h=e.maxTextureSize,u={[Pn]:Ue,[Ue]:Pn,[me]:me},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Up,fragmentShader:Np}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ne;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new T(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let p=this.type;this.render=function(b,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const w=s.getRenderTarget(),M=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),G=s.state;G.setBlending(bn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const k=p!==hn&&this.type===hn,Y=p===hn&&this.type!==hn;for(let Z=0,q=b.length;Z<q;Z++){const $=b[Z],H=$.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const ct=H.getFrameExtents();if(i.multiply(ct),o.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/ct.x),i.x=o.x*ct.x,H.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/ct.y),i.y=o.y*ct.y,H.mapSize.y=o.y)),H.map===null||k===!0||Y===!0){const wt=this.type!==hn?{minFilter:Ze,magFilter:Ze}:{};H.map!==null&&H.map.dispose(),H.map=new Xn(i.x,i.y,wt),H.map.texture.name=$.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const pt=H.getViewportCount();for(let wt=0;wt<pt;wt++){const zt=H.getViewport(wt);r.set(o.x*zt.x,o.y*zt.y,o.x*zt.z,o.y*zt.w),G.viewport(r),H.updateMatrices($,wt),n=H.getFrustum(),_(A,R,H.camera,$,this.type)}H.isPointLightShadow!==!0&&this.type===hn&&y(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,M,L)};function y(b,A){const R=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Xn(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(A,null,R,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(A,null,R,f,v,null)}function x(b,A,R,w){let M=null;const L=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const G=M.uuid,k=A.uuid;let Y=l[G];Y===void 0&&(Y={},l[G]=Y);let Z=Y[k];Z===void 0&&(Z=M.clone(),Y[k]=Z,A.addEventListener("dispose",P)),M=Z}if(M.visible=A.visible,M.wireframe=A.wireframe,w===hn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const G=s.properties.get(M);G.light=R}return M}function _(b,A,R,w,M){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===hn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const k=t.update(b),Y=b.material;if(Array.isArray(Y)){const Z=k.groups;for(let q=0,$=Z.length;q<$;q++){const H=Z[q],ct=Y[H.materialIndex];if(ct&&ct.visible){const pt=x(b,ct,w,M);b.onBeforeShadow(s,b,A,R,k,pt,H),s.renderBufferDirect(R,null,k,pt,b,H),b.onAfterShadow(s,b,A,R,k,pt,H)}}}else if(Y.visible){const Z=x(b,Y,w,M);b.onBeforeShadow(s,b,A,R,k,Z,null),s.renderBufferDirect(R,null,k,Z,b,null),b.onAfterShadow(s,b,A,R,k,Z,null)}}const G=b.children;for(let k=0,Y=G.length;k<Y;k++)_(G[k],A,R,w,M)}function P(b){b.target.removeEventListener("dispose",P);for(const R in l){const w=l[R],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Fp={[yo]:So,[wo]:bo,[Eo]:Ao,[mi]:To,[So]:yo,[bo]:wo,[Ao]:Eo,[To]:mi};function Bp(s,t){function e(){let F=!1;const gt=new re;let K=null;const et=new re(0,0,0,0);return{setMask:function(xt){K!==xt&&!F&&(s.colorMask(xt,xt,xt,xt),K=xt)},setLocked:function(xt){F=xt},setClear:function(xt,vt,Vt,pe,Ee){Ee===!0&&(xt*=pe,vt*=pe,Vt*=pe),gt.set(xt,vt,Vt,pe),et.equals(gt)===!1&&(s.clearColor(xt,vt,Vt,pe),et.copy(gt))},reset:function(){F=!1,K=null,et.set(-1,0,0,0)}}}function n(){let F=!1,gt=!1,K=null,et=null,xt=null;return{setReversed:function(vt){if(gt!==vt){const Vt=t.get("EXT_clip_control");gt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const pe=xt;xt=null,this.setClear(pe)}gt=vt},getReversed:function(){return gt},setTest:function(vt){vt?nt(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(vt){K!==vt&&!F&&(s.depthMask(vt),K=vt)},setFunc:function(vt){if(gt&&(vt=Fp[vt]),et!==vt){switch(vt){case yo:s.depthFunc(s.NEVER);break;case So:s.depthFunc(s.ALWAYS);break;case wo:s.depthFunc(s.LESS);break;case mi:s.depthFunc(s.LEQUAL);break;case Eo:s.depthFunc(s.EQUAL);break;case To:s.depthFunc(s.GEQUAL);break;case bo:s.depthFunc(s.GREATER);break;case Ao:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=vt}},setLocked:function(vt){F=vt},setClear:function(vt){xt!==vt&&(gt&&(vt=1-vt),s.clearDepth(vt),xt=vt)},reset:function(){F=!1,K=null,et=null,xt=null,gt=!1}}}function i(){let F=!1,gt=null,K=null,et=null,xt=null,vt=null,Vt=null,pe=null,Ee=null;return{setTest:function(ie){F||(ie?nt(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(ie){gt!==ie&&!F&&(s.stencilMask(ie),gt=ie)},setFunc:function(ie,Ge,nn){(K!==ie||et!==Ge||xt!==nn)&&(s.stencilFunc(ie,Ge,nn),K=ie,et=Ge,xt=nn)},setOp:function(ie,Ge,nn){(vt!==ie||Vt!==Ge||pe!==nn)&&(s.stencilOp(ie,Ge,nn),vt=ie,Vt=Ge,pe=nn)},setLocked:function(ie){F=ie},setClear:function(ie){Ee!==ie&&(s.clearStencil(ie),Ee=ie)},reset:function(){F=!1,gt=null,K=null,et=null,xt=null,vt=null,Vt=null,pe=null,Ee=null}}}const o=new e,r=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,x=null,_=null,P=null,b=null,A=new Zt(0,0,0),R=0,w=!1,M=null,L=null,G=null,k=null,Y=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,$=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),q=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),q=$>=2);let ct=null,pt={};const wt=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),Jt=new re().fromArray(wt),J=new re().fromArray(zt);function rt(F,gt,K,et){const xt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(F,vt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<K;Vt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(gt,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(gt+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return vt}const ht={};ht[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),ht[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ht[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),nt(s.DEPTH_TEST),r.setFunc(mi),st(!1),Et(Dr),nt(s.CULL_FACE),I(bn);function nt(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Pt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Bt(F,gt){return u[F]!==gt?(s.bindFramebuffer(F,gt),u[F]=gt,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=gt),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=gt),!0):!1}function Nt(F,gt){let K=f,et=!1;if(F){K=d.get(gt),K===void 0&&(K=[],d.set(gt,K));const xt=F.textures;if(K.length!==xt.length||K[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,Vt=xt.length;vt<Vt;vt++)K[vt]=s.COLOR_ATTACHMENT0+vt;K.length=xt.length,et=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,et=!0);et&&s.drawBuffers(K)}function Yt(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const tt={[kn]:s.FUNC_ADD,[zc]:s.FUNC_SUBTRACT,[kc]:s.FUNC_REVERSE_SUBTRACT};tt[Gc]=s.MIN,tt[Vc]=s.MAX;const at={[Hc]:s.ZERO,[Wc]:s.ONE,[Xc]:s.SRC_COLOR,[xo]:s.SRC_ALPHA,[Jc]:s.SRC_ALPHA_SATURATE,[Zc]:s.DST_COLOR,[Yc]:s.DST_ALPHA,[qc]:s.ONE_MINUS_SRC_COLOR,[Mo]:s.ONE_MINUS_SRC_ALPHA,[$c]:s.ONE_MINUS_DST_COLOR,[Kc]:s.ONE_MINUS_DST_ALPHA,[jc]:s.CONSTANT_COLOR,[Qc]:s.ONE_MINUS_CONSTANT_COLOR,[tl]:s.CONSTANT_ALPHA,[el]:s.ONE_MINUS_CONSTANT_ALPHA};function I(F,gt,K,et,xt,vt,Vt,pe,Ee,ie){if(F===bn){v===!0&&(Pt(s.BLEND),v=!1);return}if(v===!1&&(nt(s.BLEND),v=!0),F!==Bc){if(F!==m||ie!==w){if((p!==kn||_!==kn)&&(s.blendEquation(s.FUNC_ADD),p=kn,_=kn),ie)switch(F){case di:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ur:s.blendFunc(s.ONE,s.ONE);break;case Nr:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Or:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case di:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ur:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Nr:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Or:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,x=null,P=null,b=null,A.set(0,0,0),R=0,m=F,w=ie}return}xt=xt||gt,vt=vt||K,Vt=Vt||et,(gt!==p||xt!==_)&&(s.blendEquationSeparate(tt[gt],tt[xt]),p=gt,_=xt),(K!==y||et!==x||vt!==P||Vt!==b)&&(s.blendFuncSeparate(at[K],at[et],at[vt],at[Vt]),y=K,x=et,P=vt,b=Vt),(pe.equals(A)===!1||Ee!==R)&&(s.blendColor(pe.r,pe.g,pe.b,Ee),A.copy(pe),R=Ee),m=F,w=!1}function Dt(F,gt){F.side===me?Pt(s.CULL_FACE):nt(s.CULL_FACE);let K=F.side===Ue;gt&&(K=!K),st(K),F.blending===di&&F.transparent===!1?I(bn):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),o.setMask(F.colorWrite);const et=F.stencilWrite;a.setTest(et),et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ot(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function st(F){M!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),M=F)}function Et(F){F!==Oc?(nt(s.CULL_FACE),F!==L&&(F===Dr?s.cullFace(s.BACK):F===Fc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),L=F}function ut(F){F!==G&&(q&&s.lineWidth(F),G=F)}function Ot(F,gt,K){F?(nt(s.POLYGON_OFFSET_FILL),(k!==gt||Y!==K)&&(s.polygonOffset(gt,K),k=gt,Y=K)):Pt(s.POLYGON_OFFSET_FILL)}function yt(F){F?nt(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function C(F){F===void 0&&(F=s.TEXTURE0+Z-1),ct!==F&&(s.activeTexture(F),ct=F)}function S(F,gt,K){K===void 0&&(ct===null?K=s.TEXTURE0+Z-1:K=ct);let et=pt[K];et===void 0&&(et={type:void 0,texture:void 0},pt[K]=et),(et.type!==F||et.texture!==gt)&&(ct!==K&&(s.activeTexture(K),ct=K),s.bindTexture(F,gt||ht[F]),et.type=F,et.texture=gt)}function V(){const F=pt[ct];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Kt(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(F){Jt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Jt.copy(F))}function At(F){J.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),J.copy(F))}function $t(F,gt){let K=l.get(gt);K===void 0&&(K=new WeakMap,l.set(gt,K));let et=K.get(F);et===void 0&&(et=s.getUniformBlockIndex(gt,F.name),K.set(F,et))}function Xt(F,gt){const et=l.get(gt).get(F);c.get(gt)!==et&&(s.uniformBlockBinding(gt,et,F.__bindingPointIndex),c.set(gt,et))}function ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ct=null,pt={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,x=null,_=null,P=null,b=null,A=new Zt(0,0,0),R=0,w=!1,M=null,L=null,G=null,k=null,Y=null,Jt.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:nt,disable:Pt,bindFramebuffer:Bt,drawBuffers:Nt,useProgram:Yt,setBlending:I,setMaterial:Dt,setFlipSided:st,setCullFace:Et,setLineWidth:ut,setPolygonOffset:Ot,setScissorTest:yt,activeTexture:C,bindTexture:S,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:bt,texImage3D:Ft,updateUBOMapping:$t,uniformBlockBinding:Xt,texStorage2D:Kt,texStorage3D:ot,texSubImage2D:Q,texSubImage3D:Ct,compressedTexSubImage2D:mt,compressedTexSubImage3D:St,scissor:kt,viewport:At,reset:ae}}function La(s,t,e,n){const i=zp(n);switch(e){case ja:return s*t;case tc:return s*t;case ec:return s*t*2;case nc:return s*t/i.components*i.byteLength;case dr:return s*t/i.components*i.byteLength;case ic:return s*t*2/i.components*i.byteLength;case fr:return s*t*2/i.components*i.byteLength;case Qa:return s*t*3/i.components*i.byteLength;case Ke:return s*t*4/i.components*i.byteLength;case pr:return s*t*4/i.components*i.byteLength;case ys:case Ss:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ws:case Es:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Io:case Uo:return Math.max(s,16)*Math.max(t,8)/4;case Lo:case Do:return Math.max(s,8)*Math.max(t,8)/2;case No:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case $o:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ts:case jo:case Qo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case sc:case tr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case er:case nr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zp(s){switch(s){case mn:case Za:return{byteLength:1,components:1};case ki:case $a:case Xi:return{byteLength:2,components:1};case hr:case ur:return{byteLength:2,components:4};case Wn:case lr:case dn:return{byteLength:4,components:1};case Ja:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function kp(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):Cs("canvas")}function v(C,S,V){let j=1;const it=yt(C);if((it.width>V||it.height>V)&&(j=V/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Q=Math.floor(j*it.width),Ct=Math.floor(j*it.height);u===void 0&&(u=g(Q,Ct));const mt=S?g(Q,Ct):u;return mt.width=Q,mt.height=Ct,mt.getContext("2d").drawImage(C,0,0,Q,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Ct+")."),mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(C,S,V,j,it=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=S;if(S===s.RED&&(V===s.FLOAT&&(Q=s.R32F),V===s.HALF_FLOAT&&(Q=s.R16F),V===s.UNSIGNED_BYTE&&(Q=s.R8)),S===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.R8UI),V===s.UNSIGNED_SHORT&&(Q=s.R16UI),V===s.UNSIGNED_INT&&(Q=s.R32UI),V===s.BYTE&&(Q=s.R8I),V===s.SHORT&&(Q=s.R16I),V===s.INT&&(Q=s.R32I)),S===s.RG&&(V===s.FLOAT&&(Q=s.RG32F),V===s.HALF_FLOAT&&(Q=s.RG16F),V===s.UNSIGNED_BYTE&&(Q=s.RG8)),S===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RG8UI),V===s.UNSIGNED_SHORT&&(Q=s.RG16UI),V===s.UNSIGNED_INT&&(Q=s.RG32UI),V===s.BYTE&&(Q=s.RG8I),V===s.SHORT&&(Q=s.RG16I),V===s.INT&&(Q=s.RG32I)),S===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),V===s.UNSIGNED_INT&&(Q=s.RGB32UI),V===s.BYTE&&(Q=s.RGB8I),V===s.SHORT&&(Q=s.RGB16I),V===s.INT&&(Q=s.RGB32I)),S===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),V===s.UNSIGNED_INT&&(Q=s.RGBA32UI),V===s.BYTE&&(Q=s.RGBA8I),V===s.SHORT&&(Q=s.RGBA16I),V===s.INT&&(Q=s.RGBA32I)),S===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),S===s.RGBA){const Ct=it?Is:jt.getTransfer(j);V===s.FLOAT&&(Q=s.RGBA32F),V===s.HALF_FLOAT&&(Q=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Q=Ct===se?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(C,S){let V;return C?S===null||S===Wn||S===_i?V=s.DEPTH24_STENCIL8:S===dn?V=s.DEPTH32F_STENCIL8:S===ki&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wn||S===_i?V=s.DEPTH_COMPONENT24:S===dn?V=s.DEPTH_COMPONENT32F:S===ki&&(V=s.DEPTH_COMPONENT16),V}function P(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ze&&C.minFilter!==Qe?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function b(C){const S=C.target;S.removeEventListener("dispose",b),R(S),S.isVideoTexture&&h.delete(S)}function A(C){const S=C.target;S.removeEventListener("dispose",A),M(S)}function R(C){const S=n.get(C);if(S.__webglInit===void 0)return;const V=C.source,j=d.get(V);if(j){const it=j[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&w(C),Object.keys(j).length===0&&d.delete(V)}n.remove(C)}function w(C){const S=n.get(C);s.deleteTexture(S.__webglTexture);const V=C.source,j=d.get(V);delete j[S.__cacheKey],r.memory.textures--}function M(C){const S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let it=0;it<S.__webglFramebuffer[j].length;it++)s.deleteFramebuffer(S.__webglFramebuffer[j][it]);else s.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)s.deleteFramebuffer(S.__webglFramebuffer[j]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const V=C.textures;for(let j=0,it=V.length;j<it;j++){const Q=n.get(V[j]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),r.memory.textures--),n.remove(V[j])}n.remove(C)}let L=0;function G(){L=0}function k(){const C=L;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),L+=1,C}function Y(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Z(C,S){const V=n.get(C);if(C.isVideoTexture&&ut(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,C,S);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+S)}function q(C,S){const V=n.get(C);if(C.version>0&&V.__version!==C.version){J(V,C,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+S)}function $(C,S){const V=n.get(C);if(C.version>0&&V.__version!==C.version){J(V,C,S);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+S)}function H(C,S){const V=n.get(C);if(C.version>0&&V.__version!==C.version){rt(V,C,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+S)}const ct={[un]:s.REPEAT,[Vn]:s.CLAMP_TO_EDGE,[Ro]:s.MIRRORED_REPEAT},pt={[Ze]:s.NEAREST,[hl]:s.NEAREST_MIPMAP_NEAREST,[Ji]:s.NEAREST_MIPMAP_LINEAR,[Qe]:s.LINEAR,[Bs]:s.LINEAR_MIPMAP_NEAREST,[Hn]:s.LINEAR_MIPMAP_LINEAR},wt={[pl]:s.NEVER,[Ml]:s.ALWAYS,[ml]:s.LESS,[rc]:s.LEQUAL,[gl]:s.EQUAL,[xl]:s.GEQUAL,[vl]:s.GREATER,[_l]:s.NOTEQUAL};function zt(C,S){if(S.type===dn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Qe||S.magFilter===Bs||S.magFilter===Ji||S.magFilter===Hn||S.minFilter===Qe||S.minFilter===Bs||S.minFilter===Ji||S.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,ct[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ct[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ct[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,pt[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,pt[S.minFilter]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,wt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ze||S.minFilter!==Ji&&S.minFilter!==Hn||S.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Jt(C,S){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",b));const j=S.source;let it=d.get(j);it===void 0&&(it={},d.set(j,it));const Q=Y(S);if(Q!==C.__cacheKey){it[Q]===void 0&&(it[Q]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,V=!0),it[Q].usedTimes++;const Ct=it[C.__cacheKey];Ct!==void 0&&(it[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&w(S)),C.__cacheKey=Q,C.__webglTexture=it[Q].texture}return V}function J(C,S,V){let j=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=s.TEXTURE_3D);const it=Jt(C,S),Q=S.source;e.bindTexture(j,C.__webglTexture,s.TEXTURE0+V);const Ct=n.get(Q);if(Q.version!==Ct.__version||it===!0){e.activeTexture(s.TEXTURE0+V);const mt=jt.getPrimaries(jt.workingColorSpace),St=S.colorSpace===Tn?null:jt.getPrimaries(S.colorSpace),Kt=S.colorSpace===Tn||mt===St?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let ot=v(S.image,!1,i.maxTextureSize);ot=Ot(S,ot);const bt=o.convert(S.format,S.colorSpace),Ft=o.convert(S.type);let kt=x(S.internalFormat,bt,Ft,S.colorSpace,S.isVideoTexture);zt(j,S);let At;const $t=S.mipmaps,Xt=S.isVideoTexture!==!0,ae=Ct.__version===void 0||it===!0,F=Q.dataReady,gt=P(S,ot);if(S.isDepthTexture)kt=_(S.format===xi,S.type),ae&&(Xt?e.texStorage2D(s.TEXTURE_2D,1,kt,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,kt,ot.width,ot.height,0,bt,Ft,null));else if(S.isDataTexture)if($t.length>0){Xt&&ae&&e.texStorage2D(s.TEXTURE_2D,gt,kt,$t[0].width,$t[0].height);for(let K=0,et=$t.length;K<et;K++)At=$t[K],Xt?F&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,At.width,At.height,bt,Ft,At.data):e.texImage2D(s.TEXTURE_2D,K,kt,At.width,At.height,0,bt,Ft,At.data);S.generateMipmaps=!1}else Xt?(ae&&e.texStorage2D(s.TEXTURE_2D,gt,kt,ot.width,ot.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot.width,ot.height,bt,Ft,ot.data)):e.texImage2D(s.TEXTURE_2D,0,kt,ot.width,ot.height,0,bt,Ft,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,kt,$t[0].width,$t[0].height,ot.depth);for(let K=0,et=$t.length;K<et;K++)if(At=$t[K],S.format!==Ke)if(bt!==null)if(Xt){if(F)if(S.layerUpdates.size>0){const xt=La(At.width,At.height,S.format,S.type);for(const vt of S.layerUpdates){const Vt=At.data.subarray(vt*xt/At.data.BYTES_PER_ELEMENT,(vt+1)*xt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,vt,At.width,At.height,1,bt,Vt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,ot.depth,bt,At.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,kt,At.width,At.height,ot.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,ot.depth,bt,Ft,At.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,kt,At.width,At.height,ot.depth,0,bt,Ft,At.data)}else{Xt&&ae&&e.texStorage2D(s.TEXTURE_2D,gt,kt,$t[0].width,$t[0].height);for(let K=0,et=$t.length;K<et;K++)At=$t[K],S.format!==Ke?bt!==null?Xt?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,At.width,At.height,bt,At.data):e.compressedTexImage2D(s.TEXTURE_2D,K,kt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?F&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,At.width,At.height,bt,Ft,At.data):e.texImage2D(s.TEXTURE_2D,K,kt,At.width,At.height,0,bt,Ft,At.data)}else if(S.isDataArrayTexture)if(Xt){if(ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,kt,ot.width,ot.height,ot.depth),F)if(S.layerUpdates.size>0){const K=La(ot.width,ot.height,S.format,S.type);for(const et of S.layerUpdates){const xt=ot.data.subarray(et*K/ot.data.BYTES_PER_ELEMENT,(et+1)*K/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,ot.width,ot.height,1,bt,Ft,xt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,bt,Ft,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,kt,ot.width,ot.height,ot.depth,0,bt,Ft,ot.data);else if(S.isData3DTexture)Xt?(ae&&e.texStorage3D(s.TEXTURE_3D,gt,kt,ot.width,ot.height,ot.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,bt,Ft,ot.data)):e.texImage3D(s.TEXTURE_3D,0,kt,ot.width,ot.height,ot.depth,0,bt,Ft,ot.data);else if(S.isFramebufferTexture){if(ae)if(Xt)e.texStorage2D(s.TEXTURE_2D,gt,kt,ot.width,ot.height);else{let K=ot.width,et=ot.height;for(let xt=0;xt<gt;xt++)e.texImage2D(s.TEXTURE_2D,xt,kt,K,et,0,bt,Ft,null),K>>=1,et>>=1}}else if($t.length>0){if(Xt&&ae){const K=yt($t[0]);e.texStorage2D(s.TEXTURE_2D,gt,kt,K.width,K.height)}for(let K=0,et=$t.length;K<et;K++)At=$t[K],Xt?F&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,bt,Ft,At):e.texImage2D(s.TEXTURE_2D,K,kt,bt,Ft,At);S.generateMipmaps=!1}else if(Xt){if(ae){const K=yt(ot);e.texStorage2D(s.TEXTURE_2D,gt,kt,K.width,K.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,Ft,ot)}else e.texImage2D(s.TEXTURE_2D,0,kt,bt,Ft,ot);m(S)&&p(j),Ct.__version=Q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function rt(C,S,V){if(S.image.length!==6)return;const j=Jt(C,S),it=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+V);const Q=n.get(it);if(it.version!==Q.__version||j===!0){e.activeTexture(s.TEXTURE0+V);const Ct=jt.getPrimaries(jt.workingColorSpace),mt=S.colorSpace===Tn?null:jt.getPrimaries(S.colorSpace),St=S.colorSpace===Tn||Ct===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Kt=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,bt=[];for(let et=0;et<6;et++)!Kt&&!ot?bt[et]=v(S.image[et],!0,i.maxCubemapSize):bt[et]=ot?S.image[et].image:S.image[et],bt[et]=Ot(S,bt[et]);const Ft=bt[0],kt=o.convert(S.format,S.colorSpace),At=o.convert(S.type),$t=x(S.internalFormat,kt,At,S.colorSpace),Xt=S.isVideoTexture!==!0,ae=Q.__version===void 0||j===!0,F=it.dataReady;let gt=P(S,Ft);zt(s.TEXTURE_CUBE_MAP,S);let K;if(Kt){Xt&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,$t,Ft.width,Ft.height);for(let et=0;et<6;et++){K=bt[et].mipmaps;for(let xt=0;xt<K.length;xt++){const vt=K[xt];S.format!==Ke?kt!==null?Xt?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,0,0,vt.width,vt.height,kt,vt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,$t,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,0,0,vt.width,vt.height,kt,At,vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt,$t,vt.width,vt.height,0,kt,At,vt.data)}}}else{if(K=S.mipmaps,Xt&&ae){K.length>0&&gt++;const et=yt(bt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,$t,et.width,et.height)}for(let et=0;et<6;et++)if(ot){Xt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,bt[et].width,bt[et].height,kt,At,bt[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,bt[et].width,bt[et].height,0,kt,At,bt[et].data);for(let xt=0;xt<K.length;xt++){const Vt=K[xt].image[et].image;Xt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,0,0,Vt.width,Vt.height,kt,At,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,$t,Vt.width,Vt.height,0,kt,At,Vt.data)}}else{Xt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,kt,At,bt[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,kt,At,bt[et]);for(let xt=0;xt<K.length;xt++){const vt=K[xt];Xt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,0,0,kt,At,vt.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,xt+1,$t,kt,At,vt.image[et])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),Q.__version=it.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ht(C,S,V,j,it,Q){const Ct=o.convert(V.format,V.colorSpace),mt=o.convert(V.type),St=x(V.internalFormat,Ct,mt,V.colorSpace),Kt=n.get(S),ot=n.get(V);if(ot.__renderTarget=S,!Kt.__hasExternalTextures){const bt=Math.max(1,S.width>>Q),Ft=Math.max(1,S.height>>Q);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,St,bt,Ft,S.depth,0,Ct,mt,null):e.texImage2D(it,Q,St,bt,Ft,0,Ct,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),Et(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,it,ot.__webglTexture,0,st(S)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,it,ot.__webglTexture,Q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(C,S,V){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){const j=S.depthTexture,it=j&&j.isDepthTexture?j.type:null,Q=_(S.stencilBuffer,it),Ct=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=st(S);Et(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,Q,S.width,S.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,Q,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Q,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,C)}else{const j=S.textures;for(let it=0;it<j.length;it++){const Q=j[it],Ct=o.convert(Q.format,Q.colorSpace),mt=o.convert(Q.type),St=x(Q.internalFormat,Ct,mt,Q.colorSpace),Kt=st(S);V&&Et(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,St,S.width,S.height):Et(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Kt,St,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,St,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);const it=j.__webglTexture,Q=st(S);if(S.depthTexture.format===fi)Et(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(S.depthTexture.format===xi)Et(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Bt(C){const S=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const j=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=j}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Pt(S.__webglFramebuffer,C)}else if(V){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=s.createRenderbuffer(),nt(S.__webglDepthbuffer[j],C,!1);else{const it=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),nt(S.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,it)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Nt(C,S,V){const j=n.get(C);S!==void 0&&ht(j.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Bt(C)}function Yt(C){const S=C.texture,V=n.get(C),j=n.get(S);C.addEventListener("dispose",A);const it=C.textures,Q=C.isWebGLCubeRenderTarget===!0,Ct=it.length>1;if(Ct||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=S.version,r.memory.textures++),Q){V.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[mt]=[];for(let St=0;St<S.mipmaps.length;St++)V.__webglFramebuffer[mt][St]=s.createFramebuffer()}else V.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)V.__webglFramebuffer[mt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Ct)for(let mt=0,St=it.length;mt<St;mt++){const Kt=n.get(it[mt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=s.createTexture(),r.memory.textures++)}if(C.samples>0&&Et(C)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){const St=it[mt];V.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[mt]);const Kt=o.convert(St.format,St.colorSpace),ot=o.convert(St.type),bt=x(St.internalFormat,Kt,ot,St.colorSpace,C.isXRRenderTarget===!0),Ft=st(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft,bt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,V.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),nt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),zt(s.TEXTURE_CUBE_MAP,S);for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)ht(V.__webglFramebuffer[mt][St],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,St);else ht(V.__webglFramebuffer[mt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let mt=0,St=it.length;mt<St;mt++){const Kt=it[mt],ot=n.get(Kt);e.bindTexture(s.TEXTURE_2D,ot.__webglTexture),zt(s.TEXTURE_2D,Kt),ht(V.__webglFramebuffer,C,Kt,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,0),m(Kt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,j.__webglTexture),zt(mt,S),S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)ht(V.__webglFramebuffer[St],C,S,s.COLOR_ATTACHMENT0,mt,St);else ht(V.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,mt,0);m(S)&&p(mt),e.unbindTexture()}C.depthBuffer&&Bt(C)}function tt(C){const S=C.textures;for(let V=0,j=S.length;V<j;V++){const it=S[V];if(m(it)){const Q=y(C),Ct=n.get(it).__webglTexture;e.bindTexture(Q,Ct),p(Q),e.unbindTexture()}}}const at=[],I=[];function Dt(C){if(C.samples>0){if(Et(C)===!1){const S=C.textures,V=C.width,j=C.height;let it=s.COLOR_BUFFER_BIT;const Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=n.get(C),mt=S.length>1;if(mt)for(let St=0;St<S.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let St=0;St<S.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[St]);const Kt=n.get(S[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Kt,0)}s.blitFramebuffer(0,0,V,j,0,0,V,j,it,s.NEAREST),c===!0&&(at.length=0,I.length=0,at.push(s.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(at.push(Q),I.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let St=0;St<S.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[St]);const Kt=n.get(S[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,Kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function st(C){return Math.min(i.maxSamples,C.samples)}function Et(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ut(C){const S=r.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ot(C,S){const V=C.colorSpace,j=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Si&&V!==Tn&&(jt.getTransfer(V)===se?(j!==Ke||it!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=G,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=Nt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Et}function Gp(s,t){function e(n,i=Tn){let o;const r=jt.getTransfer(i);if(n===mn)return s.UNSIGNED_BYTE;if(n===hr)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ur)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ja)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Za)return s.BYTE;if(n===$a)return s.SHORT;if(n===ki)return s.UNSIGNED_SHORT;if(n===lr)return s.INT;if(n===Wn)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===Xi)return s.HALF_FLOAT;if(n===ja)return s.ALPHA;if(n===Qa)return s.RGB;if(n===Ke)return s.RGBA;if(n===tc)return s.LUMINANCE;if(n===ec)return s.LUMINANCE_ALPHA;if(n===fi)return s.DEPTH_COMPONENT;if(n===xi)return s.DEPTH_STENCIL;if(n===nc)return s.RED;if(n===dr)return s.RED_INTEGER;if(n===ic)return s.RG;if(n===fr)return s.RG_INTEGER;if(n===pr)return s.RGBA_INTEGER;if(n===ys||n===Ss||n===ws||n===Es)if(r===se)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ys)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ss)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ws)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Es)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ys)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ss)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ws)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Es)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lo||n===Io||n===Do||n===Uo)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Lo)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Do)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uo)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Oo||n===Fo)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===No||n===Oo)return r===se?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Fo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bo||n===zo||n===ko||n===Go||n===Vo||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===Ko||n===Zo||n===$o||n===Jo)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Bo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ko)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$o)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ts||n===jo||n===Qo)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ts)return r===se?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jo)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===tr||n===er||n===nr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ts)return o.COMPRESSED_RED_RGTC1_EXT;if(n===tr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===er)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_i?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Vp extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Mt extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hp={type:"move"};class uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Wp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xp=`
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

}`;class qp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Le,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Rn({vertexShader:Wp,fragmentShader:Xp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new T(new Se(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yp extends wi{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const v=new qp,m=e.getContextAttributes();let p=null,y=null;const x=[],_=[],P=new dt;let b=null;const A=new De;A.viewport=new re;const R=new De;R.viewport=new re;const w=[A,R],M=new Vp;let L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let rt=x[J];return rt===void 0&&(rt=new uo,x[J]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(J){let rt=x[J];return rt===void 0&&(rt=new uo,x[J]=rt),rt.getGripSpace()},this.getHand=function(J){let rt=x[J];return rt===void 0&&(rt=new uo,x[J]=rt),rt.getHandSpace()};function k(J){const rt=_.indexOf(J.inputSource);if(rt===-1)return;const ht=x[rt];ht!==void 0&&(ht.update(J.inputSource,J.frame,l||r),ht.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",Z);for(let J=0;J<x.length;J++){const rt=_[J];rt!==null&&(_[J]=null,x[J].disconnect(rt))}L=null,G=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,y=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){const rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Xn(f.framebufferWidth,f.framebufferHeight,{format:Ke,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,ht=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?xi:fi,ht=m.stencil?_i:Wn);const Pt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:o};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Pt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Xn(d.textureWidth,d.textureHeight,{format:Ke,type:mn,depthTexture:new xc(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(a),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(J){for(let rt=0;rt<J.removed.length;rt++){const ht=J.removed[rt],nt=_.indexOf(ht);nt>=0&&(_[nt]=null,x[nt].disconnect(ht))}for(let rt=0;rt<J.added.length;rt++){const ht=J.added[rt];let nt=_.indexOf(ht);if(nt===-1){for(let Bt=0;Bt<x.length;Bt++)if(Bt>=_.length){_.push(ht),nt=Bt;break}else if(_[Bt]===null){_[Bt]=ht,nt=Bt;break}if(nt===-1)break}const Pt=x[nt];Pt&&Pt.connect(ht)}}const q=new D,$=new D;function H(J,rt,ht){q.setFromMatrixPosition(rt.matrixWorld),$.setFromMatrixPosition(ht.matrixWorld);const nt=q.distanceTo($),Pt=rt.projectionMatrix.elements,Bt=ht.projectionMatrix.elements,Nt=Pt[14]/(Pt[10]-1),Yt=Pt[14]/(Pt[10]+1),tt=(Pt[9]+1)/Pt[5],at=(Pt[9]-1)/Pt[5],I=(Pt[8]-1)/Pt[0],Dt=(Bt[8]+1)/Bt[0],st=Nt*I,Et=Nt*Dt,ut=nt/(-I+Dt),Ot=ut*-I;if(rt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ot),J.translateZ(ut),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Pt[10]===-1)J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const yt=Nt+ut,C=Yt+ut,S=st-Ot,V=Et+(nt-Ot),j=tt*Yt/C*yt,it=at*Yt/C*yt;J.projectionMatrix.makePerspective(S,V,j,it,yt,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ct(J,rt){rt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(rt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let rt=J.near,ht=J.far;v.texture!==null&&(v.depthNear>0&&(rt=v.depthNear),v.depthFar>0&&(ht=v.depthFar)),M.near=R.near=A.near=rt,M.far=R.far=A.far=ht,(L!==M.near||G!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,G=M.far),A.layers.mask=J.layers.mask|2,R.layers.mask=J.layers.mask|4,M.layers.mask=A.layers.mask|R.layers.mask;const nt=J.parent,Pt=M.cameras;ct(M,nt);for(let Bt=0;Bt<Pt.length;Bt++)ct(Pt[Bt],nt);Pt.length===2?H(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),pt(J,M,nt)};function pt(J,rt,ht){ht===null?J.matrix.copy(rt.matrixWorld):(J.matrix.copy(ht.matrixWorld),J.matrix.invert(),J.matrix.multiply(rt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Mi*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let wt=null;function zt(J,rt){if(h=rt.getViewerPose(l||r),g=rt,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let nt=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,nt=!0);for(let Bt=0;Bt<ht.length;Bt++){const Nt=ht[Bt];let Yt=null;if(f!==null)Yt=f.getViewport(Nt);else{const at=u.getViewSubImage(d,Nt);Yt=at.viewport,Bt===0&&(t.setRenderTargetTextures(y,at.colorTexture,d.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(y))}let tt=w[Bt];tt===void 0&&(tt=new De,tt.layers.enable(Bt),tt.viewport=new re,w[Bt]=tt),tt.matrix.fromArray(Nt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Nt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Bt===0&&(M.matrix.copy(tt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),nt===!0&&M.cameras.push(tt)}const Pt=i.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const Bt=u.getDepthInformation(ht[0]);Bt&&Bt.isValid&&Bt.texture&&v.init(t,Bt,i.renderState)}}for(let ht=0;ht<x.length;ht++){const nt=_[ht],Pt=x[ht];nt!==null&&Pt!==void 0&&Pt.update(nt,rt,l||r)}wt&&wt(J,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const Jt=new vc;Jt.setAnimationLoop(zt),this.setAnimationLoop=function(J){wt=J},this.dispose=function(){}}}const Fn=new tn,Kp=new ue;function Zp(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,pc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ue&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ue&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,Fn.copy(_),Fn.x*=-1,Fn.y*=-1,Fn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Fn.y*=-1,Fn.z*=-1),m.envMapRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(Fn)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $p(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=i[y.id];_===void 0&&(g(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",m));const P=x.program;n.updateUBOMapping(y,P);const b=t.render.frame;o[y.id]!==b&&(d(y),o[y.id]=b)}function h(y){const x=u();y.__bindingPointIndex=x;const _=s.createBuffer(),P=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,P,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function u(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=i[y.id],_=y.uniforms,P=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let b=0,A=_.length;b<A;b++){const R=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,M=R.length;w<M;w++){const L=R[w];if(f(L,b,w,P)===!0){const G=L.__offset,k=Array.isArray(L.value)?L.value:[L.value];let Y=0;for(let Z=0;Z<k.length;Z++){const q=k[Z],$=v(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,G+Y,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,Y),Y+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,G,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,_,P){const b=y.value,A=x+"_"+_;if(P[A]===void 0)return typeof b=="number"||typeof b=="boolean"?P[A]=b:P[A]=b.clone(),!0;{const R=P[A];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return P[A]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(y){const x=y.uniforms;let _=0;const P=16;for(let A=0,R=x.length;A<R;A++){const w=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,L=w.length;M<L;M++){const G=w[M],k=Array.isArray(G.value)?G.value:[G.value];for(let Y=0,Z=k.length;Y<Z;Y++){const q=k[Y],$=v(q),H=_%P,ct=H%$.boundary,pt=H+ct;_+=ct,pt!==0&&P-pt<$.storage&&(_+=P-pt),G.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=$.storage}}}const b=_%P;return b>0&&(_+=P-b),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const _=r.indexOf(x.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete o[x.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);r=[],i={},o={}}return{bind:c,update:l,dispose:p}}class Jp{constructor(t={}){const{canvas:e=Fl(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=te,this.toneMapping=An,this.toneMappingExposure=1;const _=this;let P=!1,b=0,A=0,R=null,w=-1,M=null;const L=new re,G=new re;let k=null;const Y=new Zt(0);let Z=0,q=e.width,$=e.height,H=1,ct=null,pt=null;const wt=new re(0,0,q,$),zt=new re(0,0,q,$);let Jt=!1;const J=new vr;let rt=!1,ht=!1;const nt=new ue,Pt=new ue,Bt=new D,Nt=new re,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function at(){return R===null?H:1}let I=n;function Dt(E,B){return e.getContext(E,B)}try{const E={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ar}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),I===null){const B="webgl2";if(I=Dt(B,E),I===null)throw Dt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let st,Et,ut,Ot,yt,C,S,V,j,it,Q,Ct,mt,St,Kt,ot,bt,Ft,kt,At,$t,Xt,ae,F;function gt(){st=new ef(I),st.init(),Xt=new Gp(I,st),Et=new Zd(I,st,t,Xt),ut=new Bp(I,st),Et.reverseDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),Ot=new of(I),yt=new wp,C=new kp(I,st,ut,yt,Et,Xt,Ot),S=new Jd(_),V=new tf(_),j=new uh(I),ae=new Yd(I,j),it=new nf(I,j,Ot,ae),Q=new af(I,it,j,Ot),kt=new rf(I,Et,C),ot=new $d(yt),Ct=new Sp(_,S,V,st,Et,ae,ot),mt=new Zp(_,yt),St=new Tp,Kt=new Lp(st),Ft=new qd(_,S,V,ut,Q,f,c),bt=new Op(_,Q,Et),F=new $p(I,Ot,Et,ut),At=new Kd(I,st,Ot),$t=new sf(I,st,Ot),Ot.programs=Ct.programs,_.capabilities=Et,_.extensions=st,_.properties=yt,_.renderLists=St,_.shadowMap=bt,_.state=ut,_.info=Ot}gt();const K=new Yp(_,I);this.xr=K,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=st.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=st.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(q,$,!1))},this.getSize=function(E){return E.set(q,$)},this.setSize=function(E,B,W=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,$=B,e.width=Math.floor(E*H),e.height=Math.floor(B*H),W===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(q*H,$*H).floor()},this.setDrawingBufferSize=function(E,B,W){q=E,$=B,H=W,e.width=Math.floor(E*W),e.height=Math.floor(B*W),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(wt)},this.setViewport=function(E,B,W,X){E.isVector4?wt.set(E.x,E.y,E.z,E.w):wt.set(E,B,W,X),ut.viewport(L.copy(wt).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(zt)},this.setScissor=function(E,B,W,X){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,B,W,X),ut.scissor(G.copy(zt).multiplyScalar(H).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(E){ut.setScissorTest(Jt=E)},this.setOpaqueSort=function(E){ct=E},this.setTransparentSort=function(E){pt=E},this.getClearColor=function(E){return E.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(E=!0,B=!0,W=!0){let X=0;if(E){let z=!1;if(R!==null){const lt=R.texture.format;z=lt===pr||lt===fr||lt===dr}if(z){const lt=R.texture.type,_t=lt===mn||lt===Wn||lt===ki||lt===_i||lt===hr||lt===ur,Rt=Ft.getClearColor(),Lt=Ft.getClearAlpha(),Gt=Rt.r,Ht=Rt.g,It=Rt.b;_t?(g[0]=Gt,g[1]=Ht,g[2]=It,g[3]=Lt,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Gt,v[1]=Ht,v[2]=It,v[3]=Lt,I.clearBufferiv(I.COLOR,0,v))}else X|=I.COLOR_BUFFER_BIT}B&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),St.dispose(),Kt.dispose(),yt.dispose(),S.dispose(),V.dispose(),Q.dispose(),ae.dispose(),F.dispose(),Ct.dispose(),K.dispose(),K.removeEventListener("sessionstart",Tr),K.removeEventListener("sessionend",br),Ln.stop()};function et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const E=Ot.autoReset,B=bt.enabled,W=bt.autoUpdate,X=bt.needsUpdate,z=bt.type;gt(),Ot.autoReset=E,bt.enabled=B,bt.autoUpdate=W,bt.needsUpdate=X,bt.type=z}function vt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Vt(E){const B=E.target;B.removeEventListener("dispose",Vt),pe(B)}function pe(E){Ee(E),yt.remove(E)}function Ee(E){const B=yt.get(E).programs;B!==void 0&&(B.forEach(function(W){Ct.releaseProgram(W)}),E.isShaderMaterial&&Ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,W,X,z,lt){B===null&&(B=Yt);const _t=z.isMesh&&z.matrixWorld.determinant()<0,Rt=Lc(E,B,W,X,z);ut.setMaterial(X,_t);let Lt=W.index,Gt=1;if(X.wireframe===!0){if(Lt=it.getWireframeAttribute(W),Lt===void 0)return;Gt=2}const Ht=W.drawRange,It=W.attributes.position;let Qt=Ht.start*Gt,ce=(Ht.start+Ht.count)*Gt;lt!==null&&(Qt=Math.max(Qt,lt.start*Gt),ce=Math.min(ce,(lt.start+lt.count)*Gt)),Lt!==null?(Qt=Math.max(Qt,0),ce=Math.min(ce,Lt.count)):It!=null&&(Qt=Math.max(Qt,0),ce=Math.min(ce,It.count));const le=ce-Qt;if(le<0||le===1/0)return;ae.setup(z,X,Rt,W,Lt);let Ie,ee=At;if(Lt!==null&&(Ie=j.get(Lt),ee=$t,ee.setIndex(Ie)),z.isMesh)X.wireframe===!0?(ut.setLineWidth(X.wireframeLinewidth*at()),ee.setMode(I.LINES)):ee.setMode(I.TRIANGLES);else if(z.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),ut.setLineWidth(Ut*at()),z.isLineSegments?ee.setMode(I.LINES):z.isLineLoop?ee.setMode(I.LINE_LOOP):ee.setMode(I.LINE_STRIP)}else z.isPoints?ee.setMode(I.POINTS):z.isSprite&&ee.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ee.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))ee.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ut=z._multiDrawStarts,sn=z._multiDrawCounts,ne=z._multiDrawCount,Ve=Lt?j.get(Lt).bytesPerElement:1,Kn=yt.get(X).currentProgram.getUniforms();for(let Oe=0;Oe<ne;Oe++)Kn.setValue(I,"_gl_DrawID",Oe),ee.render(Ut[Oe]/Ve,sn[Oe])}else if(z.isInstancedMesh)ee.renderInstances(Qt,le,z.count);else if(W.isInstancedBufferGeometry){const Ut=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,sn=Math.min(W.instanceCount,Ut);ee.renderInstances(Qt,le,sn)}else ee.render(Qt,le)};function ie(E,B,W){E.transparent===!0&&E.side===me&&E.forceSinglePass===!1?(E.side=Ue,E.needsUpdate=!0,$i(E,B,W),E.side=Pn,E.needsUpdate=!0,$i(E,B,W),E.side=me):$i(E,B,W)}this.compile=function(E,B,W=null){W===null&&(W=E),p=Kt.get(W),p.init(B),x.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==W&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const X=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const lt=z.material;if(lt)if(Array.isArray(lt))for(let _t=0;_t<lt.length;_t++){const Rt=lt[_t];ie(Rt,W,z),X.add(Rt)}else ie(lt,W,z),X.add(lt)}),x.pop(),p=null,X},this.compileAsync=function(E,B,W=null){const X=this.compile(E,B,W);return new Promise(z=>{function lt(){if(X.forEach(function(_t){yt.get(_t).currentProgram.isReady()&&X.delete(_t)}),X.size===0){z(E);return}setTimeout(lt,10)}st.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Ge=null;function nn(E){Ge&&Ge(E)}function Tr(){Ln.stop()}function br(){Ln.start()}const Ln=new vc;Ln.setAnimationLoop(nn),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(E){Ge=E,K.setAnimationLoop(E),E===null?Ln.stop():Ln.start()},K.addEventListener("sessionstart",Tr),K.addEventListener("sessionend",br),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,B,R),p=Kt.get(E,x.length),p.init(B),x.push(p),Pt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),J.setFromProjectionMatrix(Pt),ht=this.localClippingEnabled,rt=ot.init(this.clippingPlanes,ht),m=St.get(E,y.length),m.init(),y.push(m),K.enabled===!0&&K.isPresenting===!0){const lt=_.xr.getDepthSensingMesh();lt!==null&&Fs(lt,B,-1/0,_.sortObjects)}Fs(E,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ct,pt),tt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,tt&&Ft.addToRenderList(m,E),this.info.render.frame++,rt===!0&&ot.beginShadows();const W=p.state.shadowsArray;bt.render(W,E,B),rt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){const lt=B.cameras;if(z.length>0)for(let _t=0,Rt=lt.length;_t<Rt;_t++){const Lt=lt[_t];Cr(X,z,E,Lt)}tt&&Ft.render(E);for(let _t=0,Rt=lt.length;_t<Rt;_t++){const Lt=lt[_t];Ar(m,E,Lt,Lt.viewport)}}else z.length>0&&Cr(X,z,E,B),tt&&Ft.render(E),Ar(m,E,B);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(_,E,B),ae.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],rt===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Fs(E,B,W,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){X&&Nt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pt);const _t=Q.update(E),Rt=E.material;Rt.visible&&m.push(E,_t,Rt,W,Nt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){const _t=Q.update(E),Rt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Nt.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Nt.copy(_t.boundingSphere.center)),Nt.applyMatrix4(E.matrixWorld).applyMatrix4(Pt)),Array.isArray(Rt)){const Lt=_t.groups;for(let Gt=0,Ht=Lt.length;Gt<Ht;Gt++){const It=Lt[Gt],Qt=Rt[It.materialIndex];Qt&&Qt.visible&&m.push(E,_t,Qt,W,Nt.z,It)}}else Rt.visible&&m.push(E,_t,Rt,W,Nt.z,null)}}const lt=E.children;for(let _t=0,Rt=lt.length;_t<Rt;_t++)Fs(lt[_t],B,W,X)}function Ar(E,B,W,X){const z=E.opaque,lt=E.transmissive,_t=E.transparent;p.setupLightsView(W),rt===!0&&ot.setGlobalState(_.clippingPlanes,W),X&&ut.viewport(L.copy(X)),z.length>0&&Zi(z,B,W),lt.length>0&&Zi(lt,B,W),_t.length>0&&Zi(_t,B,W),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Cr(E,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Xn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Xi:mn,minFilter:Hn,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const lt=p.state.transmissionRenderTarget[X.id],_t=X.viewport||L;lt.setSize(_t.z,_t.w);const Rt=_.getRenderTarget();_.setRenderTarget(lt),_.getClearColor(Y),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),tt&&Ft.render(W);const Lt=_.toneMapping;_.toneMapping=An;const Gt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),rt===!0&&ot.setGlobalState(_.clippingPlanes,X),Zi(E,W,X),C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let It=0,Qt=B.length;It<Qt;It++){const ce=B[It],le=ce.object,Ie=ce.geometry,ee=ce.material,Ut=ce.group;if(ee.side===me&&le.layers.test(X.layers)){const sn=ee.side;ee.side=Ue,ee.needsUpdate=!0,Pr(le,W,X,Ie,ee,Ut),ee.side=sn,ee.needsUpdate=!0,Ht=!0}}Ht===!0&&(C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt))}_.setRenderTarget(Rt),_.setClearColor(Y,Z),Gt!==void 0&&(X.viewport=Gt),_.toneMapping=Lt}function Zi(E,B,W){const X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,lt=E.length;z<lt;z++){const _t=E[z],Rt=_t.object,Lt=_t.geometry,Gt=X===null?_t.material:X,Ht=_t.group;Rt.layers.test(W.layers)&&Pr(Rt,B,W,Lt,Gt,Ht)}}function Pr(E,B,W,X,z,lt){E.onBeforeRender(_,B,W,X,z,lt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(_,B,W,X,E,lt),z.transparent===!0&&z.side===me&&z.forceSinglePass===!1?(z.side=Ue,z.needsUpdate=!0,_.renderBufferDirect(W,B,X,z,E,lt),z.side=Pn,z.needsUpdate=!0,_.renderBufferDirect(W,B,X,z,E,lt),z.side=me):_.renderBufferDirect(W,B,X,z,E,lt),E.onAfterRender(_,B,W,X,z,lt)}function $i(E,B,W){B.isScene!==!0&&(B=Yt);const X=yt.get(E),z=p.state.lights,lt=p.state.shadowsArray,_t=z.state.version,Rt=Ct.getParameters(E,z.state,lt,B,W),Lt=Ct.getProgramCacheKey(Rt);let Gt=X.programs;X.environment=E.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(E.isMeshStandardMaterial?V:S).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Gt===void 0&&(E.addEventListener("dispose",Vt),Gt=new Map,X.programs=Gt);let Ht=Gt.get(Lt);if(Ht!==void 0){if(X.currentProgram===Ht&&X.lightsStateVersion===_t)return Lr(E,Rt),Ht}else Rt.uniforms=Ct.getUniforms(E),E.onBeforeCompile(Rt,_),Ht=Ct.acquireProgram(Rt,Lt),Gt.set(Lt,Ht),X.uniforms=Rt.uniforms;const It=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=ot.uniform),Lr(E,Rt),X.needsLights=Dc(E),X.lightsStateVersion=_t,X.needsLights&&(It.ambientLightColor.value=z.state.ambient,It.lightProbe.value=z.state.probe,It.directionalLights.value=z.state.directional,It.directionalLightShadows.value=z.state.directionalShadow,It.spotLights.value=z.state.spot,It.spotLightShadows.value=z.state.spotShadow,It.rectAreaLights.value=z.state.rectArea,It.ltc_1.value=z.state.rectAreaLTC1,It.ltc_2.value=z.state.rectAreaLTC2,It.pointLights.value=z.state.point,It.pointLightShadows.value=z.state.pointShadow,It.hemisphereLights.value=z.state.hemi,It.directionalShadowMap.value=z.state.directionalShadowMap,It.directionalShadowMatrix.value=z.state.directionalShadowMatrix,It.spotShadowMap.value=z.state.spotShadowMap,It.spotLightMatrix.value=z.state.spotLightMatrix,It.spotLightMap.value=z.state.spotLightMap,It.pointShadowMap.value=z.state.pointShadowMap,It.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Ht,X.uniformsList=null,Ht}function Rr(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=bs.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Lr(E,B){const W=yt.get(E);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Lc(E,B,W,X,z){B.isScene!==!0&&(B=Yt),C.resetTextureUnits();const lt=B.fog,_t=X.isMeshStandardMaterial?B.environment:null,Rt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Si,Lt=(X.isMeshStandardMaterial?V:S).get(X.envMap||_t),Gt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ht=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!W.morphAttributes.position,Qt=!!W.morphAttributes.normal,ce=!!W.morphAttributes.color;let le=An;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(le=_.toneMapping);const Ie=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ee=Ie!==void 0?Ie.length:0,Ut=yt.get(X),sn=p.state.lights;if(rt===!0&&(ht===!0||E!==M)){const ze=E===M&&X.id===w;ot.setState(X,E,ze)}let ne=!1;X.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==sn.state.version||Ut.outputColorSpace!==Rt||z.isBatchedMesh&&Ut.batching===!1||!z.isBatchedMesh&&Ut.batching===!0||z.isBatchedMesh&&Ut.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ut.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ut.instancing===!1||!z.isInstancedMesh&&Ut.instancing===!0||z.isSkinnedMesh&&Ut.skinning===!1||!z.isSkinnedMesh&&Ut.skinning===!0||z.isInstancedMesh&&Ut.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ut.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ut.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ut.instancingMorph===!1&&z.morphTexture!==null||Ut.envMap!==Lt||X.fog===!0&&Ut.fog!==lt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ot.numPlanes||Ut.numIntersection!==ot.numIntersection)||Ut.vertexAlphas!==Gt||Ut.vertexTangents!==Ht||Ut.morphTargets!==It||Ut.morphNormals!==Qt||Ut.morphColors!==ce||Ut.toneMapping!==le||Ut.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Ut.__version=X.version);let Ve=Ut.currentProgram;ne===!0&&(Ve=$i(X,B,z));let Kn=!1,Oe=!1,Ti=!1;const he=Ve.getUniforms(),Je=Ut.uniforms;if(ut.useProgram(Ve.program)&&(Kn=!0,Oe=!0,Ti=!0),X.id!==w&&(w=X.id,Oe=!0),Kn||M!==E){ut.buffers.depth.getReversed()?(nt.copy(E.projectionMatrix),zl(nt),kl(nt),he.setValue(I,"projectionMatrix",nt)):he.setValue(I,"projectionMatrix",E.projectionMatrix),he.setValue(I,"viewMatrix",E.matrixWorldInverse);const gn=he.map.cameraPosition;gn!==void 0&&gn.setValue(I,Bt.setFromMatrixPosition(E.matrixWorld)),Et.logarithmicDepthBuffer&&he.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&he.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Oe=!0,Ti=!0)}if(z.isSkinnedMesh){he.setOptional(I,z,"bindMatrix"),he.setOptional(I,z,"bindMatrixInverse");const ze=z.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),he.setValue(I,"boneTexture",ze.boneTexture,C))}z.isBatchedMesh&&(he.setOptional(I,z,"batchingTexture"),he.setValue(I,"batchingTexture",z._matricesTexture,C),he.setOptional(I,z,"batchingIdTexture"),he.setValue(I,"batchingIdTexture",z._indirectTexture,C),he.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&he.setValue(I,"batchingColorTexture",z._colorsTexture,C));const bi=W.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&kt.update(z,W,Ve),(Oe||Ut.receiveShadow!==z.receiveShadow)&&(Ut.receiveShadow=z.receiveShadow,he.setValue(I,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Je.envMap.value=Lt,Je.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(Je.envMapIntensity.value=B.environmentIntensity),Oe&&(he.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&Ic(Je,Ti),lt&&X.fog===!0&&mt.refreshFogUniforms(Je,lt),mt.refreshMaterialUniforms(Je,X,H,$,p.state.transmissionRenderTarget[E.id]),bs.upload(I,Rr(Ut),Je,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(bs.upload(I,Rr(Ut),Je,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&he.setValue(I,"center",z.center),he.setValue(I,"modelViewMatrix",z.modelViewMatrix),he.setValue(I,"normalMatrix",z.normalMatrix),he.setValue(I,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const ze=X.uniformsGroups;for(let gn=0,vn=ze.length;gn<vn;gn++){const Ir=ze[gn];F.update(Ir,Ve),F.bind(Ir,Ve)}}return Ve}function Ic(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Dc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,B,W){yt.get(E.texture).__webglTexture=B,yt.get(E.depthTexture).__webglTexture=W;const X=yt.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const W=yt.get(E);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,W=0){R=E,b=B,A=W;let X=!0,z=null,lt=!1,_t=!1;if(E){const Lt=yt.get(E);if(Lt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Lt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Lt.__hasExternalTextures)C.rebindTextures(E,yt.get(E.texture).__webglTexture,yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const It=E.depthTexture;if(Lt.__boundDepthTexture!==It){if(It!==null&&yt.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Gt=E.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(_t=!0);const Ht=yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[B])?z=Ht[B][W]:z=Ht[B],lt=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?z=yt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?z=Ht[W]:z=Ht,L.copy(E.viewport),G.copy(E.scissor),k=E.scissorTest}else L.copy(wt).multiplyScalar(H).floor(),G.copy(zt).multiplyScalar(H).floor(),k=Jt;if(ut.bindFramebuffer(I.FRAMEBUFFER,z)&&X&&ut.drawBuffers(E,z),ut.viewport(L),ut.scissor(G),ut.setScissorTest(k),lt){const Lt=yt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Lt.__webglTexture,W)}else if(_t){const Lt=yt.get(E.texture),Gt=B||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Lt.__webglTexture,W||0,Gt)}w=-1},this.readRenderTargetPixels=function(E,B,W,X,z,lt,_t){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(Rt=Rt[_t]),Rt){ut.bindFramebuffer(I.FRAMEBUFFER,Rt);try{const Lt=E.texture,Gt=Lt.format,Ht=Lt.type;if(!Et.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&W>=0&&W<=E.height-z&&I.readPixels(B,W,X,z,Xt.convert(Gt),Xt.convert(Ht),lt)}finally{const Lt=R!==null?yt.get(R).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(E,B,W,X,z,lt,_t){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(Rt=Rt[_t]),Rt){const Lt=E.texture,Gt=Lt.format,Ht=Lt.type;if(!Et.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-X&&W>=0&&W<=E.height-z){ut.bindFramebuffer(I.FRAMEBUFFER,Rt);const It=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.bufferData(I.PIXEL_PACK_BUFFER,lt.byteLength,I.STREAM_READ),I.readPixels(B,W,X,z,Xt.convert(Gt),Xt.convert(Ht),0);const Qt=R!==null?yt.get(R).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,Qt);const ce=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Bl(I,ce,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,lt),I.deleteBuffer(It),I.deleteSync(ce),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,W=0){E.isTexture!==!0&&(Ii("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-W),z=Math.floor(E.image.width*X),lt=Math.floor(E.image.height*X),_t=B!==null?B.x:0,Rt=B!==null?B.y:0;C.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,_t,Rt,z,lt),ut.unbindTexture()},this.copyTextureToTexture=function(E,B,W=null,X=null,z=0){E.isTexture!==!0&&(Ii("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],B=arguments[2],z=arguments[3]||0,W=null);let lt,_t,Rt,Lt,Gt,Ht,It,Qt,ce;const le=E.isCompressedTexture?E.mipmaps[z]:E.image;W!==null?(lt=W.max.x-W.min.x,_t=W.max.y-W.min.y,Rt=W.isBox3?W.max.z-W.min.z:1,Lt=W.min.x,Gt=W.min.y,Ht=W.isBox3?W.min.z:0):(lt=le.width,_t=le.height,Rt=le.depth||1,Lt=0,Gt=0,Ht=0),X!==null?(It=X.x,Qt=X.y,ce=X.z):(It=0,Qt=0,ce=0);const Ie=Xt.convert(B.format),ee=Xt.convert(B.type);let Ut;B.isData3DTexture?(C.setTexture3D(B,0),Ut=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),Ut=I.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),Ut=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const sn=I.getParameter(I.UNPACK_ROW_LENGTH),ne=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ve=I.getParameter(I.UNPACK_SKIP_PIXELS),Kn=I.getParameter(I.UNPACK_SKIP_ROWS),Oe=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,le.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,le.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Lt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Gt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ht);const Ti=E.isDataArrayTexture||E.isData3DTexture,he=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Je=yt.get(E),bi=yt.get(B),ze=yt.get(Je.__renderTarget),gn=yt.get(bi.__renderTarget);ut.bindFramebuffer(I.READ_FRAMEBUFFER,ze.__webglFramebuffer),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let vn=0;vn<Rt;vn++)Ti&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(E).__webglTexture,z,Ht+vn),E.isDepthTexture?(he&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(B).__webglTexture,z,ce+vn),I.blitFramebuffer(Lt,Gt,lt,_t,It,Qt,lt,_t,I.DEPTH_BUFFER_BIT,I.NEAREST)):he?I.copyTexSubImage3D(Ut,z,It,Qt,ce+vn,Lt,Gt,lt,_t):I.copyTexSubImage2D(Ut,z,It,Qt,ce+vn,Lt,Gt,lt,_t);ut.bindFramebuffer(I.READ_FRAMEBUFFER,null),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else he?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ut,z,It,Qt,ce,lt,_t,Rt,Ie,ee,le.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Ut,z,It,Qt,ce,lt,_t,Rt,Ie,le.data):I.texSubImage3D(Ut,z,It,Qt,ce,lt,_t,Rt,Ie,ee,le):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,z,It,Qt,lt,_t,Ie,ee,le.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,z,It,Qt,le.width,le.height,Ie,le.data):I.texSubImage2D(I.TEXTURE_2D,z,It,Qt,lt,_t,Ie,ee,le);I.pixelStorei(I.UNPACK_ROW_LENGTH,sn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ne),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ve),I.pixelStorei(I.UNPACK_SKIP_ROWS,Kn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Oe),z===0&&B.generateMipmaps&&I.generateMipmap(Ut),ut.unbindTexture()},this.copyTextureToTexture3D=function(E,B,W=null,X=null,z=0){return E.isTexture!==!0&&(Ii("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],B=arguments[3],z=arguments[4]||0),Ii('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,W,X,z)},this.initRenderTarget=function(E){yt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),ut.unbindTexture()},this.resetState=function(){b=0,A=0,R=null,ut.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}class Ps{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new Ps(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class jp extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ve extends Le{constructor(t,e,n,i,o,r,a,c,l){super(t,e,n,i,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class en{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(o-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),c=e||(r.isVector2?new dt:new D);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,i=[],o=[],r=[],a=new D,c=new ue;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new D)}o[0]=new D,r[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(we(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(i[f],o[f])}if(e===!0){let f=Math.acos(we(o[0].dot(o[t]),-1,1));f/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class xr extends en{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Qp extends xr{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Mr(){let s=0,t=0,e=0,n=0;function i(o,r,a,c){s=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){i(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,u){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,f=(a-r)/h-(c-r)/(h+u)+(c-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const _s=new D,fo=new Mr,po=new Mr,mo=new Mr;class tm extends en{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%o]:(_s.subVectors(i[0],i[1]).add(i[0]),l=_s);const u=i[a%o],d=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(_s.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=_s),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),fo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),po.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),mo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(fo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),po.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),mo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(fo.calc(c),po.calc(c),mo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ia(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*s+e}function em(s,t){const e=1-s;return e*e*t}function nm(s,t){return 2*(1-s)*s*t}function im(s,t){return s*s*t}function Oi(s,t,e,n){return em(s,t)+nm(s,e)+im(s,n)}function sm(s,t){const e=1-s;return e*e*e*t}function om(s,t){const e=1-s;return 3*e*e*s*t}function rm(s,t){return 3*(1-s)*s*s*t}function am(s,t){return s*s*s*t}function Fi(s,t,e,n,i){return sm(s,t)+om(s,e)+rm(s,n)+am(s,i)}class Ec extends en{constructor(t=new dt,e=new dt,n=new dt,i=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new dt){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Fi(t,i.x,o.x,r.x,a.x),Fi(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cm extends en{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Fi(t,i.x,o.x,r.x,a.x),Fi(t,i.y,o.y,r.y,a.y),Fi(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tc extends en{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lm extends en{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bc extends en{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Oi(t,i.x,o.x,r.x),Oi(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hm extends en{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Oi(t,i.x,o.x,r.x),Oi(t,i.y,o.y,r.y),Oi(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ac extends en{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,c=i[r===0?r:r-1],l=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Ia(a,c.x,l.x,h.x,u.x),Ia(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new dt().fromArray(i))}return this}}var sr=Object.freeze({__proto__:null,ArcCurve:Qp,CatmullRomCurve3:tm,CubicBezierCurve:Ec,CubicBezierCurve3:cm,EllipseCurve:xr,LineCurve:Tc,LineCurve3:lm,QuadraticBezierCurve:bc,QuadraticBezierCurve3:hm,SplineCurve:Ac});class um extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new sr[i.type]().fromJSON(i))}return this}}class Da extends um{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Tc(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new bc(this.currentPoint.clone(),new dt(t,e),new dt(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new Ec(this.currentPoint.clone(),new dt(t,e),new dt(n,i),new dt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ac(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,o,r,a,c),this}absellipse(t,e,n,i,o,r,a,c){const l=new xr(t,e,n,i,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Tt extends Ne{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;y(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(f,2));function y(){const _=new D,P=new D;let b=0;const A=(e-t)/n;for(let R=0;R<=o;R++){const w=[],M=R/o,L=M*(e-t)+t;for(let G=0;G<=i;G++){const k=G/i,Y=k*c+a,Z=Math.sin(Y),q=Math.cos(Y);P.x=L*Z,P.y=-M*n+m,P.z=L*q,u.push(P.x,P.y,P.z),_.set(Z,A,q).normalize(),d.push(_.x,_.y,_.z),f.push(k,1-M),w.push(g++)}v.push(w)}for(let R=0;R<i;R++)for(let w=0;w<o;w++){const M=v[w][R],L=v[w+1][R],G=v[w+1][R+1],k=v[w][R+1];(t>0||w!==0)&&(h.push(M,L,k),b+=3),(e>0||w!==o-1)&&(h.push(L,G,k),b+=3)}l.addGroup(p,b,0),p+=b}function x(_){const P=g,b=new dt,A=new D;let R=0;const w=_===!0?t:e,M=_===!0?1:-1;for(let G=1;G<=i;G++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const L=g;for(let G=0;G<=i;G++){const Y=G/i*c+a,Z=Math.cos(Y),q=Math.sin(Y);A.x=w*q,A.y=m*M,A.z=w*Z,u.push(A.x,A.y,A.z),d.push(0,M,0),b.x=Z*.5+.5,b.y=q*.5*M+.5,f.push(b.x,b.y),g++}for(let G=0;G<i;G++){const k=P+G,Y=L+G;_===!0?h.push(Y,Y+1,k):h.push(Y+1,Y,k),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qe extends Tt{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new qe(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yr extends Ne{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),l(n),h(),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(o.slice(),3)),this.setAttribute("uv",new de(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new D,_=new D,P=new D;for(let b=0;b<e.length;b+=3)f(e[b+0],x),f(e[b+1],_),f(e[b+2],P),c(x,_,P,y)}function c(y,x,_,P){const b=P+1,A=[];for(let R=0;R<=b;R++){A[R]=[];const w=y.clone().lerp(_,R/b),M=x.clone().lerp(_,R/b),L=b-R;for(let G=0;G<=L;G++)G===0&&R===b?A[R][G]=w:A[R][G]=w.clone().lerp(M,G/L)}for(let R=0;R<b;R++)for(let w=0;w<2*(b-R)-1;w++){const M=Math.floor(w/2);w%2===0?(d(A[R][M+1]),d(A[R+1][M]),d(A[R][M])):(d(A[R][M+1]),d(A[R+1][M+1]),d(A[R+1][M]))}}function l(y){const x=new D;for(let _=0;_<o.length;_+=3)x.x=o[_+0],x.y=o[_+1],x.z=o[_+2],x.normalize().multiplyScalar(y),o[_+0]=x.x,o[_+1]=x.y,o[_+2]=x.z}function h(){const y=new D;for(let x=0;x<o.length;x+=3){y.x=o[x+0],y.y=o[x+1],y.z=o[x+2];const _=m(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;r.push(_,1-P)}g(),u()}function u(){for(let y=0;y<r.length;y+=6){const x=r[y+0],_=r[y+2],P=r[y+4],b=Math.max(x,_,P),A=Math.min(x,_,P);b>.9&&A<.1&&(x<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),P<.2&&(r[y+4]+=1))}}function d(y){o.push(y.x,y.y,y.z)}function f(y,x){const _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function g(){const y=new D,x=new D,_=new D,P=new D,b=new dt,A=new dt,R=new dt;for(let w=0,M=0;w<o.length;w+=9,M+=6){y.set(o[w+0],o[w+1],o[w+2]),x.set(o[w+3],o[w+4],o[w+5]),_.set(o[w+6],o[w+7],o[w+8]),b.set(r[M+0],r[M+1]),A.set(r[M+2],r[M+3]),R.set(r[M+4],r[M+5]),P.copy(y).add(x).add(_).divideScalar(3);const L=m(P);v(b,M+0,y,L),v(A,M+2,x,L),v(R,M+4,_,L)}}function v(y,x,_,P){P<0&&y.x===1&&(r[x]=y.x-1),_.x===0&&_.z===0&&(r[x]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yr(t.vertices,t.indices,t.radius,t.details)}}class Sr extends yr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sr(t.radius,t.detail)}}class Rs extends Da{constructor(t){super(t),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Da().fromJSON(i))}return this}}const dm={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=Cc(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,u,d,f;if(n&&(o=vm(s,t,o,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let g=e;g<i;g+=e)u=s[g],d=s[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Gi(o,r,e,a,c,f,0),r}};function Cc(s,t,e,n,i){let o,r;if(i===Cm(s,t,e,n)>0)for(o=t;o<e;o+=n)r=Ua(o,s[o],s[o+1],r);else for(o=e-n;o>=t;o-=n)r=Ua(o,s[o],s[o+1],r);return r&&Us(r,r.next)&&(Hi(r),r=r.next),r}function qn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Us(e,e.next)||fe(e.prev,e,e.next)===0)){if(Hi(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gi(s,t,e,n,i,o,r){if(!s)return;!r&&o&&Sm(s,n,i,o);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,o?pm(s,n,i,o):fm(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Hi(s),s=l.next,a=l.next;continue}if(s=l,s===a){r?r===1?(s=mm(qn(s),t,e),Gi(s,t,e,n,i,o,2)):r===2&&gm(s,t,e,n,i,o):Gi(qn(s),t,e,n,i,o,1);break}}}function fm(s){const t=s.prev,e=s,n=s.next;if(fe(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=i<o?i<r?i:r:o<r?o:r,u=a<c?a<l?a:l:c<l?c:l,d=i>o?i>r?i:r:o>r?o:r,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ui(i,a,o,c,r,l,g.x,g.y)&&fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function pm(s,t,e,n){const i=s.prev,o=s,r=s.next;if(fe(i,o,r)>=0)return!1;const a=i.x,c=o.x,l=r.x,h=i.y,u=o.y,d=r.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,v=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=or(f,g,t,e,n),y=or(v,m,t,e,n);let x=s.prevZ,_=s.nextZ;for(;x&&x.z>=p&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&ui(a,h,c,u,l,d,x.x,x.y)&&fe(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==r&&ui(a,h,c,u,l,d,_.x,_.y)&&fe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&ui(a,h,c,u,l,d,x.x,x.y)&&fe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==r&&ui(a,h,c,u,l,d,_.x,_.y)&&fe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function mm(s,t,e){let n=s;do{const i=n.prev,o=n.next.next;!Us(i,o)&&Pc(i,n,n.next,o)&&Vi(i,o)&&Vi(o,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Hi(n),Hi(n.next),n=s=o),n=n.next}while(n!==s);return qn(n)}function gm(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Tm(r,a)){let c=Rc(r,a);r=qn(r,r.next),c=qn(c,c.next),Gi(r,t,e,n,i,o,0),Gi(c,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function vm(s,t,e,n){const i=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:s.length,l=Cc(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Em(l));for(i.sort(_m),o=0;o<i.length;o++)e=xm(i[o],e);return e}function _m(s,t){return s.x-t.x}function xm(s,t){const e=Mm(s,t);if(!e)return t;const n=Rc(e,s);return qn(n,n.next),qn(e,e.next)}function Mm(s,t){let e=t,n=-1/0,i;const o=s.x,r=s.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===o))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;e=i;do o>=e.x&&e.x>=c&&o!==e.x&&ui(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),Vi(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&ym(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function ym(s,t){return fe(s.prev,s,t.prev)<0&&fe(t.next,s,s.next)<0}function Sm(s,t,e,n){let i=s;do i.z===0&&(i.z=or(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,wm(i)}function wm(s){let t,e,n,i,o,r,a,c,l=1;do{for(e=s,s=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;e=n}o.nextZ=null,l*=2}while(r>1);return s}function or(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Em(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ui(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function Tm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!bm(s,t)&&(Vi(s,t)&&Vi(t,s)&&Am(s,t)&&(fe(s.prev,s,t.prev)||fe(s,t.prev,t))||Us(s,t)&&fe(s.prev,s,s.next)>0&&fe(t.prev,t,t.next)>0)}function fe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Us(s,t){return s.x===t.x&&s.y===t.y}function Pc(s,t,e,n){const i=Ms(fe(s,t,e)),o=Ms(fe(s,t,n)),r=Ms(fe(e,n,s)),a=Ms(fe(e,n,t));return!!(i!==o&&r!==a||i===0&&xs(s,e,t)||o===0&&xs(s,n,t)||r===0&&xs(e,s,n)||a===0&&xs(e,t,n))}function xs(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ms(s){return s>0?1:s<0?-1:0}function bm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Pc(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Vi(s,t){return fe(s.prev,s,s.next)<0?fe(s,t,s.next)>=0&&fe(s,s.prev,t)>=0:fe(s,t,s.prev)<0||fe(s,s.next,t)<0}function Am(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Rc(s,t){const e=new rr(s.i,s.x,s.y),n=new rr(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Ua(s,t,e,n){const i=new rr(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Hi(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function rr(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cm(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class Bi{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return Bi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];Na(t),Oa(n,t);let r=t.length;e.forEach(Na);for(let c=0;c<e.length;c++)i.push(r),r+=e[c].length,Oa(n,e[c]);const a=dm.triangulate(n,i);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Na(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Oa(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Wi extends Ne{constructor(t=new Rs([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new de(i,3)),this.setAttribute("uv",new de(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Pm;let x,_=!1,P,b,A,R;p&&(x=p.getSpacedPoints(h),_=!0,d=!1,P=p.computeFrenetFrames(h,!1),b=new D,A=new D,R=new D),d||(m=0,f=0,g=0,v=0);const w=a.extractPoints(l);let M=w.shape;const L=w.holes;if(!Bi.isClockWise(M)){M=M.reverse();for(let tt=0,at=L.length;tt<at;tt++){const I=L[tt];Bi.isClockWise(I)&&(L[tt]=I.reverse())}}const k=Bi.triangulateShape(M,L),Y=M;for(let tt=0,at=L.length;tt<at;tt++){const I=L[tt];M=M.concat(I)}function Z(tt,at,I){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(at,I)}const q=M.length,$=k.length;function H(tt,at,I){let Dt,st,Et;const ut=tt.x-at.x,Ot=tt.y-at.y,yt=I.x-tt.x,C=I.y-tt.y,S=ut*ut+Ot*Ot,V=ut*C-Ot*yt;if(Math.abs(V)>Number.EPSILON){const j=Math.sqrt(S),it=Math.sqrt(yt*yt+C*C),Q=at.x-Ot/j,Ct=at.y+ut/j,mt=I.x-C/it,St=I.y+yt/it,Kt=((mt-Q)*C-(St-Ct)*yt)/(ut*C-Ot*yt);Dt=Q+ut*Kt-tt.x,st=Ct+Ot*Kt-tt.y;const ot=Dt*Dt+st*st;if(ot<=2)return new dt(Dt,st);Et=Math.sqrt(ot/2)}else{let j=!1;ut>Number.EPSILON?yt>Number.EPSILON&&(j=!0):ut<-Number.EPSILON?yt<-Number.EPSILON&&(j=!0):Math.sign(Ot)===Math.sign(C)&&(j=!0),j?(Dt=-Ot,st=ut,Et=Math.sqrt(S)):(Dt=ut,st=Ot,Et=Math.sqrt(S/2))}return new dt(Dt/Et,st/Et)}const ct=[];for(let tt=0,at=Y.length,I=at-1,Dt=tt+1;tt<at;tt++,I++,Dt++)I===at&&(I=0),Dt===at&&(Dt=0),ct[tt]=H(Y[tt],Y[I],Y[Dt]);const pt=[];let wt,zt=ct.concat();for(let tt=0,at=L.length;tt<at;tt++){const I=L[tt];wt=[];for(let Dt=0,st=I.length,Et=st-1,ut=Dt+1;Dt<st;Dt++,Et++,ut++)Et===st&&(Et=0),ut===st&&(ut=0),wt[Dt]=H(I[Dt],I[Et],I[ut]);pt.push(wt),zt=zt.concat(wt)}for(let tt=0;tt<m;tt++){const at=tt/m,I=f*Math.cos(at*Math.PI/2),Dt=g*Math.sin(at*Math.PI/2)+v;for(let st=0,Et=Y.length;st<Et;st++){const ut=Z(Y[st],ct[st],Dt);nt(ut.x,ut.y,-I)}for(let st=0,Et=L.length;st<Et;st++){const ut=L[st];wt=pt[st];for(let Ot=0,yt=ut.length;Ot<yt;Ot++){const C=Z(ut[Ot],wt[Ot],Dt);nt(C.x,C.y,-I)}}}const Jt=g+v;for(let tt=0;tt<q;tt++){const at=d?Z(M[tt],zt[tt],Jt):M[tt];_?(A.copy(P.normals[0]).multiplyScalar(at.x),b.copy(P.binormals[0]).multiplyScalar(at.y),R.copy(x[0]).add(A).add(b),nt(R.x,R.y,R.z)):nt(at.x,at.y,0)}for(let tt=1;tt<=h;tt++)for(let at=0;at<q;at++){const I=d?Z(M[at],zt[at],Jt):M[at];_?(A.copy(P.normals[tt]).multiplyScalar(I.x),b.copy(P.binormals[tt]).multiplyScalar(I.y),R.copy(x[tt]).add(A).add(b),nt(R.x,R.y,R.z)):nt(I.x,I.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){const at=tt/m,I=f*Math.cos(at*Math.PI/2),Dt=g*Math.sin(at*Math.PI/2)+v;for(let st=0,Et=Y.length;st<Et;st++){const ut=Z(Y[st],ct[st],Dt);nt(ut.x,ut.y,u+I)}for(let st=0,Et=L.length;st<Et;st++){const ut=L[st];wt=pt[st];for(let Ot=0,yt=ut.length;Ot<yt;Ot++){const C=Z(ut[Ot],wt[Ot],Dt);_?nt(C.x,C.y+x[h-1].y,x[h-1].x+I):nt(C.x,C.y,u+I)}}}J(),rt();function J(){const tt=i.length/3;if(d){let at=0,I=q*at;for(let Dt=0;Dt<$;Dt++){const st=k[Dt];Pt(st[2]+I,st[1]+I,st[0]+I)}at=h+m*2,I=q*at;for(let Dt=0;Dt<$;Dt++){const st=k[Dt];Pt(st[0]+I,st[1]+I,st[2]+I)}}else{for(let at=0;at<$;at++){const I=k[at];Pt(I[2],I[1],I[0])}for(let at=0;at<$;at++){const I=k[at];Pt(I[0]+q*h,I[1]+q*h,I[2]+q*h)}}n.addGroup(tt,i.length/3-tt,0)}function rt(){const tt=i.length/3;let at=0;ht(Y,at),at+=Y.length;for(let I=0,Dt=L.length;I<Dt;I++){const st=L[I];ht(st,at),at+=st.length}n.addGroup(tt,i.length/3-tt,1)}function ht(tt,at){let I=tt.length;for(;--I>=0;){const Dt=I;let st=I-1;st<0&&(st=tt.length-1);for(let Et=0,ut=h+m*2;Et<ut;Et++){const Ot=q*Et,yt=q*(Et+1),C=at+Dt+Ot,S=at+st+Ot,V=at+st+yt,j=at+Dt+yt;Bt(C,S,V,j)}}}function nt(tt,at,I){c.push(tt),c.push(at),c.push(I)}function Pt(tt,at,I){Nt(tt),Nt(at),Nt(I);const Dt=i.length/3,st=y.generateTopUV(n,i,Dt-3,Dt-2,Dt-1);Yt(st[0]),Yt(st[1]),Yt(st[2])}function Bt(tt,at,I,Dt){Nt(tt),Nt(at),Nt(Dt),Nt(at),Nt(I),Nt(Dt);const st=i.length/3,Et=y.generateSideWallUV(n,i,st-6,st-3,st-2,st-1);Yt(Et[0]),Yt(Et[1]),Yt(Et[3]),Yt(Et[1]),Yt(Et[2]),Yt(Et[3])}function Nt(tt){i.push(c[tt*3+0]),i.push(c[tt*3+1]),i.push(c[tt*3+2])}function Yt(tt){o.push(tt.x),o.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rm(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new sr[i.type]().fromJSON(i)),new Wi(n,t.options)}}const Pm={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new dt(o,r),new dt(a,c),new dt(l,h)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],v=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new dt(r,1-c),new dt(l,1-u),new dt(d,1-g),new dt(v,1-p)]:[new dt(a,1-c),new dt(h,1-u),new dt(f,1-g),new dt(m,1-p)]}};function Rm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Cn extends Ne{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/i,f=new D,g=new dt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=o+m/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const y=p+m,x=y,_=y+n+1,P=y+n+2,b=y+1;a.push(x,_,b),a.push(_,P,b)}}this.setIndex(a),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ae extends Ne{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new D,d=new D,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let _=0;p===0&&r===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){const b=P/e;u.x=-t*Math.cos(i+b*o)*Math.sin(r+x*a),u.y=t*Math.cos(r+x*a),u.z=t*Math.sin(i+b*o)*Math.sin(r+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(b+_,1-x),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=h[p][y+1],_=h[p][y],P=h[p+1][y],b=h[p+1][y+1];(p!==0||r>0)&&f.push(x,_,b),(p!==n-1||c<Math.PI)&&f.push(_,P,b)}this.setIndex(f),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wr extends Ne{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],c=[],l=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*o,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;r.push(v,m,y),r.push(m,p,y)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class N extends Ki{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ns extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Lm extends Ns{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const go=new ue,Fa=new D,Ba=new D;class Er{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Fa.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fa),Ba.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ba),e.updateMatrixWorld(),go.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(go)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Im extends Er{constructor(){super(new De(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Mi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Dm extends Ns{constructor(t,e,n=0,i=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Im}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const za=new ue,Li=new D,vo=new D;class Um extends Er{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Li.setFromMatrixPosition(t.matrixWorld),n.position.copy(Li),vo.copy(n.position),vo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vo),n.updateMatrixWorld(),i.makeTranslation(-Li.x,-Li.y,-Li.z),za.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(za)}}class zi extends Ns{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Um}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Nm extends Er{constructor(){super(new _c(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Om extends Ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Nm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Fm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ka(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ka();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ka(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ar}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ar);function Bm(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,c=new Ne;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(const h in o){const u=Ga(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][d]);const g=Ga(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Ga(s){let t,e,n,i=-1,o=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new $e(r,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else r.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}class zm{constructor(t,e,n,i){U(this,"group",new Mt);U(this,"palacePosition",new D(0,0,-295));U(this,"policePosition",new D(-175,0,-28));U(this,"policeBeacons",[]);U(this,"passatStrobes",[]);U(this,"flags",[]);U(this,"figureGroup",new Mt);U(this,"figureRightArm",new Mt);U(this,"figureHead",new Mt);U(this,"pedestrians",[]);this.buildPoliceStation(t,e,n,i),this.buildPresidentialComplex(t,e,n),this.buildKulliyeFigure(),this.buildDiagonalPassats(t),this.buildPedestrians()}loadTextureWithFallback(t,e){const n=new ve(e);n.colorSpace=te;const i=new Image;return i.crossOrigin="anonymous",i.onload=()=>{const o=e.getContext("2d");if(o){const r=e.width,a=e.height;o.clearRect(0,0,r,a),o.fillStyle="#0f294a",o.fillRect(0,0,r,a);const c=Math.round(r*.06);o.drawImage(i,c,c,r-c*2,a-c*2),n.needsUpdate=!0}},i.src=t,n}createPoliceLogoCanvas(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#0f294a",e.fillRect(0,0,256,256),e.strokeStyle="#fbbf24",e.lineWidth=10,e.beginPath(),e.arc(128,128,102,0,Math.PI*2),e.stroke(),e.fillStyle="#fbbf24",e.beginPath();for(let n=0;n<16;n++){const i=n%2===0?78:38,o=n*Math.PI/8-Math.PI/2,r=128+Math.cos(o)*i,a=128+Math.sin(o)*i;n===0?e.moveTo(r,a):e.lineTo(r,a)}return e.closePath(),e.fill(),e.fillStyle="#0f294a",e.beginPath(),e.arc(128,128,30,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.font="900 22px Segoe UI, sans-serif",e.textAlign="center",e.fillText("POLİS",128,136),t}createPresidentialLogoCanvas(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#7f1d1d",e.fillRect(0,0,256,256),e.strokeStyle="#fbbf24",e.lineWidth=8,e.beginPath(),e.arc(128,128,110,0,Math.PI*2),e.stroke(),e.fillStyle="#facc15",e.beginPath();for(let n=0;n<32;n++){const i=n%2===0?52:26,o=n*Math.PI/16,r=128+Math.cos(o)*i,a=128+Math.sin(o)*i;n===0?e.moveTo(r,a):e.lineTo(r,a)}e.closePath(),e.fill();for(let n=0;n<16;n++){const i=n*Math.PI*2/16-Math.PI/2,o=128+Math.cos(i)*84,r=128+Math.sin(i)*84;e.beginPath(),e.arc(o,r,6,0,Math.PI*2),e.fill()}return t}createTurkishFlagTexture(){const t=document.createElement("canvas");t.width=256,t.height=160;const e=t.getContext("2d");e.fillStyle="#e30a17",e.fillRect(0,0,256,160),e.fillStyle="#ffffff",e.beginPath(),e.arc(92,80,38,0,Math.PI*2),e.fill(),e.fillStyle="#e30a17",e.beginPath(),e.arc(102,80,30,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.beginPath();for(let i=0;i<10;i++){const o=i%2===0?16:6.5,r=i*Math.PI/5-Math.PI/2,a=148+Math.cos(r)*o,c=80+Math.sin(r)*o;i===0?e.moveTo(a,c):e.lineTo(a,c)}e.closePath(),e.fill();const n=new ve(t);return n.colorSpace=te,n}buildPoliceStation(t,e,n,i){const o=this.policePosition.x,r=this.policePosition.z,a=24,c=18,l=10,h=new Mt;h.position.set(o,0,r);const u=new N({color:15857145,roughness:.7}),d=new N({color:1920728,roughness:.55}),f=new N({color:993610,roughness:.6}),g=new N({color:9684477,transparent:!0,opacity:.35,roughness:.1,metalness:.15}),v=new T(new Se(a-.8,c-.8),new N({color:14412542,roughness:.65}));v.rotation.x=-Math.PI/2,v.position.y=.05,v.receiveShadow=!0,h.add(v);const m=new T(new O(a,l,.5),u);m.position.set(0,l/2,-c/2+.25),m.castShadow=!0,m.receiveShadow=!0,h.add(m);const p=new T(new O(.5,l,c),u);p.position.set(-a/2+.25,l/2,0),p.castShadow=!0,h.add(p);const y=new T(new O(.5,l,c),u);y.position.set(a/2-.25,l/2,0),y.castShadow=!0,h.add(y);const x=new T(new O(a+.4,1,c+.4),u);x.position.y=l+.5,x.castShadow=!0,h.add(x);const _=new T(new O(a,5.4,.4),u);_.position.set(0,7.3,c/2-.2),h.add(_);const P=new T(new O(a+.3,1.5,c+.3),d);P.position.y=5.4,h.add(P),[-7.5,7.5].forEach(ht=>{const nt=new T(new O(8.2,4.4,.14),g);nt.position.set(ht,2.3,c/2-.2),h.add(nt)});const b=new T(new O(2.2,3.8,.12),g);b.position.set(-1.8,1.95,c/2-1.2),b.rotation.y=Math.PI*.4,h.add(b);for(let ht=0;ht<3;ht++){const nt=new T(new O(8-ht*.4,.22,1.8-ht*.4),new N({color:13358561}));nt.position.set(0,.11+ht*.18,c/2+1.2-ht*.45),h.add(nt)}const A=new T(new O(9.5,1.15,1.4),new N({color:1981066,roughness:.6}));A.position.set(-1,.58,.2);const R=new T(new O(9.8,.14,1.65),new N({color:9584654,roughness:.5}));R.position.set(-1,1.22,.2),h.add(A,R),[-3.2,1.2].forEach(ht=>{const nt=new T(new O(.95,.65,.1),new N({color:988970,emissive:3718648,emissiveIntensity:.35}));nt.position.set(ht,1.68,.2);const Pt=new T(new O(.18,.22,.18),f);Pt.position.set(ht,1.38,.2),h.add(nt,Pt)});const w=new T(new O(.55,.14,.42),new N({color:16707722}));w.position.set(-1.1,1.36,.35);const M=new T(new O(.2,.36,.14),new N({color:1579035}));M.position.set(2.8,1.46,.35),h.add(w,M);const L=new T(new O(4.2,2.2,.14),new N({color:11817737,roughness:.8}));L.position.set(-7.2,3.2,-c/2+.6),h.add(L),[4.5,6.2,7.9].forEach(ht=>{const nt=new T(new O(.85,.5,.8),new N({color:2450411}));nt.position.set(ht,.45,4.2),h.add(nt)});const G=new T(new O(.3,4.5,6.5),u);G.position.set(4.5,2.25,-c/2+3.5),h.add(G);const k=new N({color:3359061,metalness:.75,roughness:.3});for(let ht=5.2;ht<=11.2;ht+=.65){const nt=new T(new Tt(.05,.05,4.2,8),k);nt.position.set(ht,2.1,-c/2+6.6),h.add(nt)}const Y=new zi(14742270,10,24,1.5);Y.position.set(0,6.5,0),h.add(Y);const Z=this.createPoliceOfficerNPC();Z.position.set(-1.2,.05,-1.6);const q=this.createPoliceOfficerNPC();q.position.set(5.2,.05,5.8),q.rotation.y=-.35,h.add(Z,q);const $=document.createElement("canvas");$.width=512,$.height=96;const H=$.getContext("2d");H.fillStyle="#0f294a",H.fillRect(0,0,512,96),H.strokeStyle="#38bdf8",H.lineWidth=6,H.strokeRect(4,4,504,88),H.fillStyle="#ffffff",H.font="900 36px Segoe UI, sans-serif",H.textAlign="center",H.fillText("T.C. POLİS KARAKOLU",256,60);const ct=new ve($);ct.colorSpace=te;const pt=new T(new O(14,2.2,.4),new N({map:ct,emissive:1920728,emissiveIntensity:.4}));pt.position.set(0,7.6,c/2+.3),h.add(pt);const wt=this.loadTextureWithFallback("./logos/polis-logo.png",this.createPoliceLogoCanvas()),zt=new N({map:wt,emissiveMap:wt,emissive:16777215,emissiveIntensity:.22,roughness:.4});[-9,9].forEach(ht=>{const nt=new T(new O(2.6,2.6,.25),zt);nt.position.set(ht,7.6,c/2+.25),h.add(nt)});const Jt=new T(new O(2.8,2.8,.12),zt);Jt.position.set(-1,4.4,-c/2+.6),h.add(Jt);const J=new T(new O(2.4,2.4,.25),zt);J.position.set(6.5,2.4,c/2+1.4);const rt=new T(new Tt(.1,.1,2.4,8),f);rt.position.set(6.5,1.2,c/2+1.4),h.add(J,rt),this.group.add(h),t.push({minX:o-a/2,maxX:o+a/2,minZ:r-c/2,maxZ:r-c/2+.8}),t.push({minX:o-a/2,maxX:o-a/2+.8,minZ:r-c/2,maxZ:r+c/2}),t.push({minX:o+a/2-.8,maxX:o+a/2,minZ:r-c/2,maxZ:r+c/2}),t.push({minX:o-11.6,maxX:o-3.2,minZ:r+c/2-.5,maxZ:r+c/2+.3}),t.push({minX:o+3.2,maxX:o+11.6,minZ:r+c/2-.5,maxZ:r+c/2+.3}),t.push({minX:o-5.8,maxX:o+3.8,minZ:r-.6,maxZ:r+1}),e.push({x:o,z:r,width:a,depth:c,height:l,color:"#1d4ed8",name:"T.C. Polis Karakolu"}),n.push({id:"spot-police",buildingName:"T.C. Polis Karakolu",district:"Batı Mahallesi",x:o,z:r+c/2+4.5}),[-7.5,7.5].forEach(ht=>{const{group:nt}=i("sedan",16317180);nt.position.set(o+ht,0,r+c/2+6.8),nt.rotation.y=Math.PI/2;const Pt=new T(new O(2.14,.22,4.44),d);Pt.position.y=.75,nt.add(Pt);const Bt=new N({color:15680580,emissive:15680580,emissiveIntensity:1.2}),Nt=new N({color:3900150,emissive:3900150,emissiveIntensity:.2}),Yt=new T(new O(.45,.18,.3),Bt);Yt.position.set(-.32,1.84,-.1);const tt=new T(new O(.45,.18,.3),Nt);tt.position.set(.32,1.84,-.1),nt.add(Yt,tt),this.policeBeacons.push({red:Bt,blue:Nt}),this.group.add(nt),t.push({minX:o+ht-2.4,maxX:o+ht+2.4,minZ:r+c/2+6.8-1.2,maxZ:r+c/2+6.8+1.2})})}createPoliceOfficerNPC(){const t=new Mt,e=new N({color:1981066,roughness:.7}),n=new N({color:15250570,roughness:.75}),i=new N({color:988970,roughness:.6}),o=new T(new O(.56,.78,.34),i);o.position.y=.39;const r=new T(new O(.66,.85,.42),e);r.position.y=1.2;const a=new T(new O(.42,.42,.4),n);a.position.y=1.86;const c=new T(new Tt(.26,.24,.18,12),e);c.position.y=2.14;const l=new T(new O(.38,.05,.22),i);return l.position.set(0,2.06,.22),t.add(o,r,a,c,l),t}buildPresidentialComplex(t,e,n){const i=this.palacePosition.x,o=this.palacePosition.z,r=new Mt;r.position.set(i,0,o);const a=new N({color:16117990,roughness:.65}),c=new N({color:14077890,roughness:.8}),l=new N({color:889992,roughness:.45}),h=new N({color:16436245,metalness:.65,roughness:.25}),u=new T(new O(72,.22,48),c);u.position.set(0,.11,21),u.receiveShadow=!0,r.add(u);const d=new T(new O(36,18,22),a);d.position.set(0,9,-4),d.castShadow=!0,d.receiveShadow=!0,r.add(d),[-26,26].forEach(P=>{const b=new T(new O(18,13,18),a);b.position.set(P,6.5,-2),b.castShadow=!0,b.receiveShadow=!0,r.add(b);const A=new T(new O(19,1.2,19),l);A.position.set(P,13.6,-2),r.add(A)});const f=new T(new O(38,1.5,24),l);f.position.set(0,18.7,-4),r.add(f);const g=new T(new O(38.4,.5,24.4),h);g.position.set(0,17.8,-4),r.add(g);for(let P=-3;P<=3;P++){if(P===0)continue;const b=new T(new Tt(.65,.75,16,12),a);b.position.set(P*4.2,8.5,8.2),b.castShadow=!0,r.add(b)}const v=new N({color:988970,roughness:.2,metalness:.4});for(let P=0;P<2;P++)for(let b=-3;b<=3;b++){if(P===0&&Math.abs(b)<=1)continue;const A=new T(new O(2,3.6,.2),v);A.position.set(b*4.5,5.2+P*6.5,7.05),r.add(A)}for(let P=0;P<5;P++){const b=new T(new O(16-P*.6,.35,6-P*.9),c);b.position.set(0,.25+P*.35,10.5-P*.5),r.add(b)}const m=this.loadTextureWithFallback("./logos/cb-logo.png",this.createPresidentialLogoCanvas()),p=new T(new Tt(2.2,2.2,.3,24),new N({map:m,roughness:.35}));p.rotation.x=Math.PI/2,p.position.set(0,12.8,7.3),r.add(p);const y=this.createTurkishFlagTexture(),x=new N({map:y,side:me,roughness:.6}),_=new N({color:14870768,metalness:.8,roughness:.2});[-11,11].forEach(P=>{const b=new T(new Tt(.12,.16,14,10),_);b.position.set(P,7,15),r.add(b);const A=new T(new Se(4.6,2.8,8,2),x);A.position.set(P+2.3,12.4,15),this.flags.push(A),r.add(A)}),this.group.add(r),t.push({minX:i-35,maxX:i+35,minZ:o-15,maxZ:o+9}),e.push({x:i,z:o-3,width:70,depth:24,height:19,color:"#facc15",name:"Cumhurbaşkanlığı Külliyesi"}),n.push({id:"spot-kulliye-vip",buildingName:"Cumhurbaşkanlığı Külliyesi (VIP)",district:"Kuzey Protokol Bulvarı",x:i,z:o+26})}createLeaderFaceTexture(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#e5b28a",e.fillRect(0,0,512,512),e.fillStyle="rgba(185, 110, 75, 0.16)",e.beginPath(),e.arc(140,310,42,0,Math.PI*2),e.arc(372,310,42,0,Math.PI*2),e.fill(),e.strokeStyle="#3b3f46",e.lineWidth=14,e.lineCap="round",e.beginPath(),e.moveTo(118,202),e.quadraticCurveTo(165,186,214,206),e.stroke(),e.beginPath(),e.moveTo(394,202),e.quadraticCurveTo(347,186,298,206),e.stroke(),[168,344].forEach(i=>{e.fillStyle="#ffffff",e.beginPath(),e.ellipse(i,238,30,18,0,0,Math.PI*2),e.fill(),e.fillStyle="#2d3748",e.beginPath(),e.arc(i,238,12,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(i-4,234,4,0,Math.PI*2),e.fill()}),e.fillStyle="rgba(160, 100, 68, 0.35)",e.beginPath(),e.moveTo(246,224),e.lineTo(266,224),e.lineTo(278,314),e.lineTo(234,314),e.closePath(),e.fill(),e.fillStyle="#c88c64",e.beginPath(),e.ellipse(256,314,24,14,0,0,Math.PI*2),e.fill(),e.fillStyle="#3f444e",e.beginPath(),e.roundRect(198,336,116,24,8),e.fill();for(let i=0;i<42;i++){e.fillStyle=i%3===0?"#e2e8f0":"#1e293b";const o=204+i*19%104,r=340+i*7%16;e.fillRect(o,r,4,4)}e.strokeStyle="#9c5a4a",e.lineWidth=8,e.beginPath(),e.moveTo(214,376),e.quadraticCurveTo(256,392,298,376),e.stroke();const n=new ve(t);return n.colorSpace=te,n}createPatternedTieTexture(){const t=document.createElement("canvas");t.width=64,t.height=128;const e=t.getContext("2d");e.fillStyle="#b91c1c",e.fillRect(0,0,64,128),e.strokeStyle="#fca5a5",e.lineWidth=3;for(let i=-32;i<160;i+=18)e.beginPath(),e.moveTo(0,i),e.lineTo(64,i+32),e.stroke();const n=new ve(t);return n.colorSpace=te,n}buildKulliyeFigure(){this.figureGroup.position.set(this.palacePosition.x,.22,this.palacePosition.z+20);const t=new N({color:988970,roughness:.65}),e=new N({color:1516884,roughness:.6}),n=new N({color:16317180,roughness:.55}),i=new N({map:this.createPatternedTieTexture(),roughness:.5}),o=new N({color:15053450,roughness:.75}),r=new N({color:2961979,roughness:.85}),a=new N({color:9741240,roughness:.8});[-.18,.18].forEach(A=>{const R=new T(new O(.26,.84,.28),t);R.position.set(A,.42,0),R.castShadow=!0,this.figureGroup.add(R)});const c=new T(new O(.8,.98,.48),t);c.position.y=1.32,c.castShadow=!0,this.figureGroup.add(c);const l=new T(new O(.38,.66,.5),e);l.position.set(0,1.32,.01);const h=new T(new O(.28,.26,.51),n);h.position.set(0,1.66,.01);const u=new T(new O(.11,.46,.52),i);u.position.set(0,1.44,.02),this.figureGroup.add(l,h,u);const d=new T(new O(.11,.08,.04),new N({map:this.createTurkishFlagTexture()}));d.position.set(-.22,1.56,.25),this.figureGroup.add(d);const f=new T(new O(.2,.72,.2),t);f.position.set(-.5,1.3,0);const g=new T(new Ae(.095,8,8),o);g.position.set(-.5,.9,0),this.figureGroup.add(f,g),this.figureRightArm.position.set(.5,1.68,0);const v=new T(new O(.2,.72,.2),t);v.position.y=-.34;const m=new T(new Ae(.095,8,8),o);m.position.y=-.72,this.figureRightArm.add(v,m),this.figureGroup.add(this.figureRightArm),this.figureHead.position.set(0,2.08,0);const p=[o,o,r,o,new N({map:this.createLeaderFaceTexture(),roughness:.72}),r],y=new T(new O(.5,.54,.48),p);y.castShadow=!0;const x=new T(new O(.52,.14,.4),r);x.position.set(0,.28,-.06);const _=new T(new O(.52,.36,.12),r);_.position.set(0,.08,-.24);const P=new T(new O(.05,.22,.28),a);P.position.set(-.26,.1,-.1);const b=P.clone();b.position.x=.26,this.figureHead.add(y,x,_,P,b),this.figureGroup.add(this.figureHead),this.group.add(this.figureGroup)}createVWLogoTexture(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#09090b",e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),e.strokeStyle="#e2e8f0",e.lineWidth=8,e.beginPath(),e.arc(64,64,54,0,Math.PI*2),e.stroke(),e.strokeStyle="#f8fafc",e.lineWidth=8,e.lineJoin="round",e.beginPath(),e.moveTo(36,28),e.lineTo(64,72),e.lineTo(92,28),e.stroke(),e.beginPath(),e.moveTo(26,48),e.lineTo(48,100),e.lineTo(64,74),e.lineTo(80,100),e.lineTo(102,48),e.stroke();const n=new ve(t);return n.colorSpace=te,n}buildDiagonalPassats(t){const e=new N({color:592139,roughness:.18,metalness:.45}),n=new N({color:14870768,metalness:.9,roughness:.15}),i=new N({color:1976635,roughness:.1,metalness:.5}),o=new N({color:1120295,roughness:.85}),r=this.createVWLogoTexture(),a=[{x:this.palacePosition.x-14.5,z:this.palacePosition.z+21,yaw:35*Math.PI/180},{x:this.palacePosition.x+14.5,z:this.palacePosition.z+21,yaw:-35*Math.PI/180}];for(const c of a){const l=new Mt;l.position.set(c.x,.22,c.z),l.rotation.y=c.yaw;const h=new T(new O(2.05,.72,4.75),e);h.position.y=.64,h.castShadow=!0,l.add(h);const u=new T(new O(1.78,.66,2.45),e);u.position.set(0,1.32,-.15),u.castShadow=!0,l.add(u);const d=new T(new O(1.82,.48,2),n);d.position.set(0,1.3,-.15);const f=new T(new O(1.84,.42,1.92),i);f.position.set(0,1.3,-.15);const g=new T(new O(1.66,.56,.1),i);g.position.set(0,1.3,1.12),g.rotation.x=-.4;const v=new T(new O(1.66,.56,.1),i);v.position.set(0,1.3,-1.42),v.rotation.x=.4,l.add(d,f,g,v);const m=new T(new O(1.25,.34,.08),new N({color:1579035,metalness:.5,roughness:.4}));m.position.set(0,.64,2.38),l.add(m);const p=new T(new Tt(.14,.14,.06,16),new N({map:r,roughness:.25}));p.rotation.x=Math.PI/2,p.position.set(0,.66,2.42),l.add(p);const y=new N({color:15680580,emissive:15680580,emissiveIntensity:.1}),x=new N({color:3900150,emissive:3900150,emissiveIntensity:.1}),_=new N({color:16777215,emissive:16777215,emissiveIntensity:.1}),P=new N({color:16777215,emissive:16777215,emissiveIntensity:.1}),b=new O(.18,.09,.06),A=new T(b,y);A.position.set(-.36,.72,2.42);const R=new T(b,x);R.position.set(.36,.72,2.42);const w=new T(b,_);w.position.set(-.36,.56,2.42);const M=new T(b,P);M.position.set(.36,.56,2.42),l.add(A,R,w,M);const L=new zi(15680580,0,12,1.8);L.position.set(0,.75,2.9),l.add(L),this.passatStrobes.push({topLeftRed:y,topRightBlue:x,botLeftWhite:_,botRightWhite:P,flashLight:L});const G=new N({color:16710083,emissive:16707722,emissiveIntensity:.6}),k=new N({color:15680580,emissive:14427686,emissiveIntensity:.6});[-.78,.78].forEach(q=>{const $=new T(new O(.32,.18,.08),G);$.position.set(q,.68,2.38);const H=new T(new O(.36,.18,.08),k);H.position.set(q,.72,-2.38),l.add($,H)});const Y=new Tt(.4,.4,.28,16);Y.rotateZ(Math.PI/2);const Z=new Tt(.25,.25,.3,10);Z.rotateZ(Math.PI/2),[[-1.02,.4,1.48],[1.02,.4,1.48],[-1.02,.4,-1.48],[1.02,.4,-1.48]].forEach(([q,$,H])=>{const ct=new T(Y,o);ct.position.set(q,$,H);const pt=new T(Z,n);pt.position.set(q,$,H),l.add(ct,pt)}),this.group.add(l),t.push({minX:c.x-1.9,maxX:c.x+1.9,minZ:c.z-2.3,maxZ:c.z+2.3})}}buildPedestrians(){const t=[15680580,3900150,1096065,16096779,9133302,15485081,440020],e=[1973016,7877903,14251782,4674921],n=new N({color:15250570,roughness:.75}),i=new N({color:1976635,roughness:.85});[[-14,-40],[14,-38],[-45,14],[45,-14],[-14,48],[14,48],[-80,-14],[80,14],[-135,-14],[135,14],[-40,-108],[40,-108],[-105,108],[105,108],[-140,288],[-30,288],[30,288],[140,288],[-14,-180],[14,-180]].forEach(([r,a],c)=>{const l=new Mt;l.position.set(r,0,a);const h=new N({color:t[c%t.length],roughness:.75}),u=new N({color:e[c%e.length],roughness:.85}),d=new T(new O(.56,.74,.36),h);d.position.y=1.12,d.castShadow=!0,l.add(d);const f=new T(new O(.4,.4,.38),n);f.position.y=1.72,f.castShadow=!0;const g=new T(new O(.42,.16,.4),u);g.position.y=1.94,l.add(f,g);const v=new Mt;v.position.set(-.36,1.44,0);const m=new T(new O(.16,.54,.16),h);m.position.y=-.25,v.add(m),l.add(v);const p=new Mt;p.position.set(.36,1.44,0);const y=new T(new O(.16,.54,.16),h);y.position.y=-.25,p.add(y),l.add(p);const x=new Mt;x.position.set(-.14,.74,0);const _=new T(new O(.2,.68,.2),i);_.position.y=-.34,x.add(_),l.add(x);const P=new Mt;P.position.set(.14,.74,0);const b=new T(new O(.2,.68,.2),i);b.position.y=-.34,P.add(b),l.add(P),this.group.add(l);const A=c*1.7%(Math.PI*2);this.pedestrians.push({group:l,leftArm:v,rightArm:p,leftLeg:x,rightLeg:P,homeX:r,homeZ:a,dirX:Math.cos(A),dirZ:Math.sin(A),walkCycle:c*.7,panicTimer:0,patrolRadius:18})})}update(t){const{elapsed:e,dt:n,playerPos:i,hornTriggered:o}=t,r=Math.sin(e*9)>0;for(const u of this.policeBeacons)u.red.emissiveIntensity=r?1.8:.15,u.blue.emissiveIntensity=r?.15:1.8;const a=e*3.2%1,c=a>0&&a<.14||a>.2&&a<.34,l=a>.5&&a<.64||a>.7&&a<.84;for(const u of this.passatStrobes)u.topLeftRed.emissiveIntensity=c?3:.08,u.botRightWhite.emissiveIntensity=c?3:.08,u.topRightBlue.emissiveIntensity=l?3:.08,u.botLeftWhite.emissiveIntensity=l?3:.08,c?(u.flashLight.color.setHex(15680580),u.flashLight.intensity=6):l?(u.flashLight.color.setHex(3900150),u.flashLight.intensity=6):u.flashLight.intensity=0;for(const u of this.flags)u.rotation.y=Math.sin(e*3.5)*.18;const h=this.figureGroup.position.distanceTo(i);this.figureHead.rotation.y=Math.sin(e*.8)*.22,h<16?this.figureRightArm.rotation.z=2.4+Math.sin(e*7)*.35:this.figureRightArm.rotation.z=oe.lerp(this.figureRightArm.rotation.z,0,n*6);for(const u of this.pedestrians){const d=u.group.position.x-i.x,f=u.group.position.z-i.z,g=Math.hypot(d,f);if(g<(o?16:6.5)&&(u.panicTimer=2.2,g>.01&&(u.dirX=d/g,u.dirZ=f/g)),g<1.8&&g>.001){const x=(1.8-g)*1.05;u.group.position.x+=d/g*x,u.group.position.z+=f/g*x}const m=u.panicTimer>0;if(m)u.panicTimer=Math.max(0,u.panicTimer-n);else{const x=u.group.position.x-u.homeX,_=u.group.position.z-u.homeZ;Math.hypot(x,_)>u.patrolRadius&&(u.dirX=-x/u.patrolRadius,u.dirZ=-_/u.patrolRadius)}const p=m?7.2:2.1;u.group.position.x+=u.dirX*p*n,u.group.position.z+=u.dirZ*p*n,u.group.rotation.y=Math.atan2(u.dirX,u.dirZ),u.walkCycle+=n*(m?14:6);const y=m?.85:.45;u.leftLeg.rotation.x=Math.sin(u.walkCycle)*y,u.rightLeg.rotation.x=-Math.sin(u.walkCycle)*y,m?(u.leftArm.rotation.x=-2.6+Math.sin(u.walkCycle)*.2,u.rightArm.rotation.x=-2.6-Math.sin(u.walkCycle)*.2):(u.leftArm.rotation.x=-Math.sin(u.walkCycle)*y*.7,u.rightArm.rotation.x=Math.sin(u.walkCycle)*y*.7)}}}class Os{constructor(t){U(this,"group",new Mt);U(this,"colliders",[]);U(this,"buildings",[]);U(this,"roads",[]);U(this,"deliverySpots",[]);U(this,"worldHalfSize",370);U(this,"shopPosition",new D(-26,0,-26));U(this,"pickupPosition",new D(-18,0,-10));U(this,"eatPosition",new D(-27.5,0,-24.5));U(this,"akasyaPosition",new D(142,0,22));U(this,"sinanTaxiPosition",new D(132,0,12));U(this,"kiraathanePosition",new D(95,0,68));U(this,"radarPosition",new D(0,0,62));U(this,"palacePosition");U(this,"landmarks");U(this,"streetLampBulbMat",new N({color:16708551,emissive:16498468,emissiveIntensity:.1}));U(this,"streetLampPositions",[]);U(this,"lampLightPool",[]);U(this,"isNightMode",!1);U(this,"shopSignMat");U(this,"ovenLight");U(this,"seaMesh");U(this,"pickupRingGroup",new Mt);U(this,"pickupRingMesh");U(this,"eatRingGroup",new Mt);U(this,"eatRingMesh");U(this,"trafficVehicles",[]);U(this,"tespihHands",[]);U(this,"radarBeacons",null);this.buildGroundAndRoads(),this.buildCoastAndSea(),this.buildKopernikPizzaShop(),this.buildCentralParkPlaza(),this.buildNeighborhoodBuildings(),this.buildNatureAndHills(),this.buildStreetPolishAndLamps(),this.buildParkedVehicles(),this.buildTrafficVehicles(),this.buildPickupRing(),this.buildEatRing(),this.landmarks=new zm(this.colliders,this.buildings,this.deliverySpots,(e,n)=>this.createDetailedVehicle(e,n)),this.palacePosition=this.landmarks.palacePosition,this.group.add(this.landmarks.group),this.buildDenseInfillAndParks(),this.buildAkasyaDuragi(),this.buildMahalleKiraathanesi(),this.buildSpeedRadarCheckpoint(),this.buildConstructionSites(),this.buildProceduralCityInfill();for(let e=0;e<3;e++){const n=new zi(16764784,0,28,1.8);n.position.set(0,5.2,0),this.lampLightPool.push(n),this.group.add(n)}this.batchStaticMeshes(),t.add(this.group)}static createKopernikLogoTexture(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#ff7b00"),n.addColorStop(1,"#d62800"),e.fillStyle=n,e.fillRect(0,0,256,256),e.strokeStyle="#ffd166",e.lineWidth=10,e.strokeRect(8,8,240,240),e.save(),e.translate(128,108),e.fillStyle="#ffd166",e.beginPath(),e.arc(0,0,44,0,Math.PI*2),e.fill(),e.fillStyle="#c1121f",[[-16,-12,7],[14,-18,6],[18,12,8],[-12,18,6],[2,2,5]].forEach(([o,r,a])=>{e.beginPath(),e.arc(o,r,a,0,Math.PI*2),e.fill()}),e.rotate(-.32),e.strokeStyle="#ffffff",e.lineWidth=8,e.beginPath(),e.ellipse(0,0,74,20,0,0,Math.PI*2),e.stroke(),e.strokeStyle="#ffbe0b",e.lineWidth=3,e.beginPath(),e.ellipse(0,0,74,20,0,0,Math.PI*2),e.stroke(),e.restore(),e.fillStyle="#ffffff",e.font='900 28px "Segoe UI", sans-serif',e.textAlign="center",e.fillText("KOPERNİK",128,198),e.fillStyle="#ffe066",e.font='800 24px "Segoe UI", sans-serif',e.fillText("PİZZA",128,228);const i=new ve(t);return i.colorSpace=te,i}createKopernikSignTexture(){const t=document.createElement("canvas");t.width=512,t.height=128;const e=t.getContext("2d");e.fillStyle="#1b100d",e.fillRect(0,0,512,128),e.strokeStyle="#ff7b00",e.lineWidth=8,e.strokeRect(6,6,500,116),e.save(),e.translate(64,64),e.fillStyle="#ffbe0b",e.beginPath(),e.arc(0,0,24,0,Math.PI*2),e.fill(),e.rotate(-.3),e.strokeStyle="#ffffff",e.lineWidth=4,e.beginPath(),e.ellipse(0,0,40,11,0,0,Math.PI*2),e.stroke(),e.restore(),e.fillStyle="#ff8800",e.font='900 44px "Segoe UI", sans-serif',e.textAlign="left",e.fillText("KOPERNİK PİZZA",118,78);const n=new ve(t);return n.colorSpace=te,n}createCheckerFloorTexture(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=32;for(let o=0;o<8;o++)for(let r=0;r<8;r++)e.fillStyle=(r+o)%2===0?"#f8fafc":"#1e293b",e.fillRect(r*n,o*n,n,n);const i=new ve(t);return i.wrapS=un,i.wrapT=un,i.repeat.set(3,3),i.colorSpace=te,i}createMenuBoardTexture(){const t=document.createElement("canvas");t.width=256,t.height=160;const e=t.getContext("2d");e.fillStyle="#14261c",e.fillRect(0,0,256,160),e.strokeStyle="#d97706",e.lineWidth=8,e.strokeRect(4,4,248,152),e.fillStyle="#fbbf24",e.font="bold 20px Segoe UI, sans-serif",e.fillText("KOPERNİK MENÜ",22,34),e.fillStyle="#f8fafc",e.font="14px Segoe UI, sans-serif",e.fillText("• Bol Sucuklu ........ 140 ₺",20,66),e.fillText("• Karışık Süper ...... 165 ₺",20,92),e.fillText("• Kavurmalı Özel ..... 190 ₺",20,118),e.fillText("• Recep İvedik XXL ... 220 ₺",20,144);const n=new ve(t);return n.colorSpace=te,n}createBuildingFacadeTexture(t,e,n,i){const o=document.createElement("canvas");o.width=256,o.height=256;const r=o.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,256),r.fillStyle="rgba(0,0,0,0.045)";for(let d=0;d<256;d+=16)r.fillRect(0,d,256,2);const a=18,c=16,l=(256-a*2)/i,h=(256-c*2)/n;for(let d=0;d<n;d++)for(let f=0;f<i;f++){const g=a+f*l+l*.18,v=c+d*h+h*.18,m=l*.64,p=h*.62;r.fillStyle="#3f3834",r.fillRect(g-3,v-3,m+6,p+6),r.fillStyle=e,r.fillRect(g,v,m,p),r.fillStyle="rgba(255,255,255,0.28)",r.fillRect(g+3,v+3,m*.35,p-6)}const u=new ve(o);return u.colorSpace=te,u}createAsphaltTexture(t){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle="#292d36",n.fillRect(0,0,256,256);for(let o=0;o<900;o++){const r=o*73%256,a=o*137%256;n.fillStyle=o%2===0?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.06)",n.fillRect(r,a,2,2)}if(t){n.fillStyle="#b93829",n.fillRect(0,0,256,20),n.fillRect(0,236,256,20),n.fillStyle="#e2e8f0";for(let o=8;o<256;o+=44)n.fillRect(o,124,24,8)}else{n.fillStyle="#b93829",n.fillRect(0,0,20,256),n.fillRect(236,0,20,256),n.fillStyle="#e2e8f0";for(let o=8;o<256;o+=44)n.fillRect(124,o,8,24)}const i=new ve(e);return i.wrapS=un,i.wrapT=un,i.colorSpace=te,i}createSidewalkTexture(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#cbd5e1",e.fillRect(0,0,128,128),e.strokeStyle="#94a3b8",e.lineWidth=2;for(let i=0;i<=128;i+=32)e.beginPath(),e.moveTo(i,0),e.lineTo(i,128),e.stroke(),e.beginPath(),e.moveTo(0,i),e.lineTo(128,i),e.stroke();const n=new ve(t);return n.wrapS=un,n.wrapT=un,n.repeat.set(95,95),n.colorSpace=te,n}buildGroundAndRoads(){const t=new T(new Se(920,920),new N({color:4952912,roughness:.95}));t.rotation.x=-Math.PI/2,t.position.y=-.06,t.receiveShadow=!0,this.group.add(t);const e=this.createSidewalkTexture(),n=new T(new Se(750,675),new N({map:e,roughness:.88}));n.rotation.x=-Math.PI/2,n.position.set(0,0,-40),n.receiveShadow=!0,this.group.add(n);const i=[-240,-120,0,120,240],o=[-240,-120,0,120,240],r=16,a=740,c=660,l=this.createAsphaltTexture(!0);l.repeat.set(42,1);const h=new N({map:l,roughness:.82}),u=this.createAsphaltTexture(!1);u.repeat.set(1,38);const d=new N({map:u,roughness:.82}),f=new N({color:9741240,roughness:.75});for(const m of o){const p=new T(new Se(a,r),h);p.rotation.x=-Math.PI/2,p.position.set(0,.02,m),p.receiveShadow=!0,this.group.add(p),this.roads.push({x:0,z:m,width:a,depth:r}),[-r/2-.35,r/2+.35].forEach(y=>{const x=new T(new O(a,.16,.5),f);x.position.set(0,.08,m+y),x.receiveShadow=!0,this.group.add(x)})}for(const m of i){const p=new T(new Se(r,c),d);p.rotation.x=-Math.PI/2,p.position.set(m,.025,-40),p.receiveShadow=!0,this.group.add(p),this.roads.push({x:m,z:-40,width:r,depth:c})}const g=new N({color:16317180,roughness:.7}),v=new N({color:2698550,roughness:.82});for(const m of i)for(const p of o){const y=new T(new Se(r,r),v);y.rotation.x=-Math.PI/2,y.position.set(m,.03,p),y.receiveShadow=!0,this.group.add(y);for(let x=-5;x<=5;x+=2.2){const _=new T(new Se(1.1,3.2),g);_.rotation.x=-Math.PI/2,_.position.set(m+x,.035,p-9.8),this.group.add(_);const P=_.clone();P.position.set(m+x,.035,p+9.8),this.group.add(P)}}}buildCoastAndSea(){const t=new T(new Se(880,28),new N({color:16639626,roughness:.92}));t.rotation.x=-Math.PI/2,t.position.set(0,-.02,312),t.receiveShadow=!0,this.group.add(t);const e=new T(new O(740,.18,10),new N({color:14870768,roughness:.8}));e.position.set(0,.09,294),e.receiveShadow=!0,this.group.add(e);const n=new Se(920,180,24,12),i=new N({color:165063,emissive:223649,emissiveIntensity:.18,roughness:.16,metalness:.35,transparent:!0,opacity:.92});this.seaMesh=new T(n,i),this.seaMesh.rotation.x=-Math.PI/2,this.seaMesh.position.set(0,-.15,405),this.group.add(this.seaMesh);const o=new N({color:7877903,roughness:.9}),r=new N({color:1483594,roughness:.7});for(let a=-320;a<=320;a+=40){if(Math.abs(a%120)<14)continue;const c=new Mt;c.position.set(a,0,296);const l=new T(new Tt(.24,.38,6.2,8),o);l.position.y=3.1,l.rotation.z=.08,l.castShadow=!0,c.add(l);for(let h=0;h<6;h++){const u=new T(new qe(.55,2.8,5),r);u.position.set(.2,6.1,0),u.rotation.z=1.15,u.rotation.y=h*Math.PI/3,u.castShadow=!0,c.add(u)}this.group.add(c),this.addCollider(a,296,1.2,1.2)}}buildKopernikPizzaShop(){const t=new Mt,e=this.shopPosition.x,n=this.shopPosition.z,i=18,o=16,r=7.2;t.position.set(e,0,n);const a=new N({color:16048577,roughness:.75}),c=new N({color:16708551,roughness:.8}),l=new T(new Se(i-.6,o-.6),new N({map:this.createCheckerFloorTexture(),roughness:.6}));l.rotation.x=-Math.PI/2,l.position.y=.04,l.receiveShadow=!0,t.add(l);const h=new T(new O(i,r,.5),a);h.position.set(0,r/2,-o/2+.25),h.castShadow=!0,h.receiveShadow=!0,t.add(h);const u=new T(new O(.5,r,o),a);u.position.set(-i/2+.25,r/2,0),u.castShadow=!0,u.receiveShadow=!0,t.add(u);const d=new T(new O(.5,r,o),a);d.position.set(i/2-.25,r/2,0),d.castShadow=!0,d.receiveShadow=!0,t.add(d);const f=new T(new O(i+.8,1.1,o+.8),new N({color:14239759,roughness:.65}));f.position.y=r+.55,f.castShadow=!0,t.add(f);const g=new N({color:12248829,transparent:!0,opacity:.3,roughness:.1,metalness:.15}),v=new N({color:3359061,roughness:.5});[-5.6,5.6].forEach($=>{const H=new T(new O(6.2,4.2,.12),g);H.position.set($,2.2,o/2-.15),t.add(H);const ct=new T(new O(6.4,.18,.2),v);ct.position.set($,4.35,o/2-.15),t.add(ct)});const m=new T(new O(2.1,3.6,.12),g);m.position.set(-1.3,1.85,o/2-1.2),m.rotation.y=Math.PI*.42,t.add(m),this.shopSignMat=new N({map:this.createKopernikSignTexture(),emissive:new Zt(16739098),emissiveIntensity:.5,roughness:.4});const p=new T(new O(13.5,2.8,.5),this.shopSignMat);p.position.set(0,6,o/2+.35),t.add(p);const y=new T(new O(15.5,.45,3.4),new N({color:16213767,roughness:.6}));y.position.set(0,4.1,o/2+1.5),y.rotation.x=.24,y.castShadow=!0,t.add(y);const x=new T(new O(8.5,1.15,1.5),new N({color:7877903,roughness:.7}));x.position.set(-1.5,.58,-1.2),x.castShadow=!0,t.add(x);const _=new T(new O(8.8,.14,1.7),new N({color:15857145,roughness:.3}));_.position.set(-1.5,1.22,-1.2),t.add(_);const P=new T(new O(.75,.48,.6),new N({color:1976635,roughness:.5}));P.position.set(1.6,1.52,-1.2),t.add(P);const b=Os.createKopernikLogoTexture(),A=new N({map:b,roughness:.5});for(let $=0;$<4;$++){const H=new T(new O(.95,.16,.95),A);H.position.set(-3.8,1.38+$*.16,-1.2),H.rotation.y=$%2*.12,t.add(H)}const R=new N({color:10105874,roughness:.85}),w=new T(new O(4.2,1.4,3.2),R);w.position.set(-4.5,.7,-o/2+2),t.add(w);const M=new T(new Ae(1.85,16,12,0,Math.PI*2,0,Math.PI*.55),R);M.position.set(-4.5,1.35,-o/2+2),t.add(M);const L=new T(new O(1.4,.9,.4),new N({color:16733184,emissive:16729344,emissiveIntensity:1.6}));L.position.set(-4.5,1.75,-o/2+3.45),t.add(L),this.ovenLight=new zi(16743168,12,18,1.5),this.ovenLight.position.set(-4.5,2.2,-o/2+4),t.add(this.ovenLight);const G=new T(new Tt(.05,.05,2.8,8),new N({color:10576391,roughness:.8}));G.position.set(-1.8,1.4,-o/2+1),G.rotation.z=-.15,t.add(G);const k=new T(new O(4.4,2.6,.14),new N({map:this.createMenuBoardTexture(),roughness:.5}));k.position.set(2.5,4,-o/2+.62),t.add(k);const Y=new zi(16708551,6,20,1.6);Y.position.set(0,5.5,0),t.add(Y);const Z=this.createPizzaChefNPC();Z.position.set(-.8,.05,-2.9),t.add(Z);const q=new T(new Se(i-1,r-.5),c);q.position.set(0,r/2,-o/2+.52),t.add(q),this.group.add(t),this.addCollider(e,n-o/2+.3,i,.7),this.addCollider(e-i/2+.3,n,.7,o),this.addCollider(e+i/2-.3,n,.7,o),this.addCollider(e-5.6,n+o/2-.2,6.2,.6),this.addCollider(e+5.6,n+o/2-.2,6.2,.6),this.addCollider(e-1.5,n-1.2,8.6,1.6),this.buildings.push({x:e,z:n,width:i,depth:o,height:r,color:"#ff6b1a",isShop:!0,name:"Kopernik Pizza"})}createPizzaChefNPC(){const t=new Mt,e=new N({color:15250570,roughness:.75}),n=new N({color:16317180,roughness:.7}),i=new N({color:15680580,roughness:.75}),o=new T(new O(.74,.95,.48),i);o.position.y=1.15,t.add(o);const r=new T(new O(.68,.85,.08),n);r.position.set(0,1.05,.26),t.add(r);const a=new T(new O(.46,.46,.44),e);a.position.y=1.88,t.add(a);const c=new T(new O(.28,.07,.08),new N({color:1973016}));c.position.set(0,1.8,.24),t.add(c);const l=new T(new Tt(.25,.25,.18,12),n);l.position.y=2.2;const h=new T(new Ae(.28,12,10),n);return h.position.y=2.36,t.add(l,h),t}buildCentralParkPlaza(){const n=new Mt;n.position.set(28,0,-28);const i=new T(new O(24,.12,24),new N({color:4906624,roughness:.9}));i.position.y=.06,i.receiveShadow=!0,n.add(i);const o=new T(new Tt(4.2,4.4,.65,20),new N({color:14870768,roughness:.7}));o.position.y=.35,o.castShadow=!0,n.add(o);const r=new T(new Tt(3.6,3.6,.68,20),new N({color:3718648,roughness:.15,metalness:.2}));r.position.y=.36,n.add(r);const a=new T(new Tt(.45,.7,2.2,12),new N({color:13358561,roughness:.6}));a.position.y=1.2,n.add(a),this.addCollider(28,-28,8.6,8.6);const c=new N({color:9584654,roughness:.8});[[-7,0,Math.PI/2],[7,0,-Math.PI/2],[0,7,0]].forEach(([g,v,m])=>{const p=new Mt;p.position.set(g,.12,v),p.rotation.y=m;const y=new T(new O(2.6,.14,.7),c);y.position.y=.45;const x=new T(new O(2.6,.55,.12),c);x.position.set(0,.78,-.3),p.add(y,x),n.add(p)});const l=new N({color:1409085,roughness:.6});[[-9,9],[9,9]].forEach(([g,v])=>{const m=new T(new Tt(.32,.28,.9,10),l);m.position.set(g,.55,v),n.add(m)});const h=new Mt;h.position.set(0,0,14);const u=new T(new O(4.2,2.4,.15),new N({color:3718648,transparent:!0,opacity:.35}));u.position.y=1.2;const d=new T(new O(4.6,.18,1.8),new N({color:1976635,roughness:.5}));d.position.set(0,2.45,.7);const f=new T(new Tt(.08,.08,2.8,8),new N({color:16436245}));f.position.set(2.6,1.4,.5),h.add(u,d,f),n.add(h),this.group.add(n)}buildNeighborhoodBuildings(){const t=["#f3e5ab","#efe2c8","#c85a32","#b84a27","#d46a43","#cbd5e1","#fed7aa","#bae6fd"],e=[{x:-65,z:-26,w:18,d:16,floors:5,pitched:!0,name:"Kiremit Apartmanı No:4",district:"Kopernik Meydanı",deliveryOffset:[0,11]},{x:-45,z:-68,w:22,d:14,floors:4,pitched:!1,name:"Menekşe Sitesi",district:"Kopernik Meydanı",deliveryOffset:[0,-10]},{x:65,z:-28,w:18,d:18,floors:7,pitched:!1,name:"Papatya Plaza",district:"Doğu Çarşısı",deliveryOffset:[0,12]},{x:68,z:-68,w:16,d:14,floors:3,pitched:!0,name:"Bakkal Hüseyin Üstü",district:"Doğu Çarşısı",deliveryOffset:[0,10]},{x:-32,z:32,w:18,d:16,floors:5,pitched:!0,name:"Lalezar Konağı",district:"Güney Sokak",deliveryOffset:[0,-11]},{x:-72,z:34,w:16,d:16,floors:4,pitched:!1},{x:-46,z:72,w:22,d:14,floors:6,pitched:!1,name:"Yıldız Öğrenci Yurdu",district:"Güney Sokak",deliveryOffset:[0,10]},{x:32,z:32,w:18,d:16,floors:4,pitched:!0,name:"Güneş Apartmanı",district:"Çarşı İçi",deliveryOffset:[0,-11]},{x:72,z:34,w:18,d:18,floors:8,pitched:!1,name:"Çamlık Rezidans",district:"Çarşı İçi",deliveryOffset:[-12,0]},{x:-175,z:-60,w:22,d:18,floors:7,pitched:!1,name:"Batı Park Kuleleri",district:"Batı Mahallesi",deliveryOffset:[14,0]},{x:-175,z:60,w:20,d:18,floors:5,pitched:!0,name:"Zümrüt Apartmanı",district:"Batı Mahallesi",deliveryOffset:[13,0]},{x:175,z:-60,w:22,d:20,floors:8,pitched:!1,name:"Doğu Yıldızı Kule",district:"Doğu Çarşısı",deliveryOffset:[-14,0]},{x:175,z:60,w:18,d:16,floors:5,pitched:!0},{x:-60,z:-175,w:24,d:18,floors:6,pitched:!1,name:"Kuzey Panorama Apt.",district:"Kuzey Gökdelenler",deliveryOffset:[0,12]},{x:60,z:-175,w:22,d:18,floors:9,pitched:!1,name:"Kopernik Gökdelen",district:"Kuzey Gökdelenler",deliveryOffset:[0,12]},{x:-175,z:-175,w:20,d:18,floors:5,pitched:!0},{x:175,z:-175,w:20,d:18,floors:6,pitched:!1},{x:-290,z:-60,w:18,d:18,floors:4,pitched:!0},{x:290,z:-60,w:18,d:18,floors:5,pitched:!1},{x:-180,z:268,w:20,d:14,floors:3,pitched:!0,name:"Martı Sahil Evleri",district:"Sahil Şeridi",deliveryOffset:[0,10]},{x:-60,z:268,w:22,d:14,floors:4,pitched:!1,name:"Yakamoz Villa",district:"Sahil Şeridi",deliveryOffset:[0,10]},{x:60,z:268,w:20,d:14,floors:3,pitched:!0,name:"Deniz Yıldızı Kafe",district:"Sahil Şeridi",deliveryOffset:[0,10]},{x:180,z:268,w:22,d:14,floors:4,pitched:!1,name:"Sahil Konakları",district:"Sahil Şeridi",deliveryOffset:[0,10]}],n=new N({color:14870768,roughness:.7}),i=new N({color:15857145,roughness:.5}),o=new N({color:3359061,roughness:.6});e.forEach((r,a)=>{const c=t[a%t.length],l=r.floors*3.5+1.8,h=a%3===0?"#fde68a":"#7dd3fc",u=this.createBuildingFacadeTexture(c,h,r.floors,3),d=new Mt;d.position.set(r.x,0,r.z);const f=new T(new O(r.w,l,r.d),new N({map:u,roughness:.8}));f.position.y=l/2,f.castShadow=!0,f.receiveShadow=!0,d.add(f);const g=new T(new O(2.2,2.8,.2),o);g.position.set(0,1.4,r.d/2+.08),d.add(g);for(let v=1;v<r.floors;v++){const m=new T(new O(r.w*.46,.35,1.2),n);if(m.position.set(0,v*3.5+.4,r.d/2+.55),m.castShadow=!0,d.add(m),v%2===1){const p=new T(new O(.85,.55,.45),i);p.position.set(r.w*.32,v*3.5+1.4,r.d/2+.22),d.add(p)}}if(r.pitched){const v=new T(new qe(Math.max(r.w,r.d)*.72,3.4,4),new N({color:10169370,roughness:.75}));v.rotation.y=Math.PI/4,v.position.y=l+1.7,v.castShadow=!0,d.add(v)}else{const v=new T(new O(r.w+.5,.8,r.d+.5),new N({color:6583435,roughness:.8}));v.position.y=l+.4,d.add(v)}this.group.add(d),this.addCollider(r.x,r.z,r.w,r.d),this.buildings.push({x:r.x,z:r.z,width:r.w,depth:r.d,height:l,color:c,name:r.name}),r.name&&r.deliveryOffset&&this.deliverySpots.push({id:`spot-${a}`,buildingName:r.name,district:r.district??"Kopernik Mahallesi",x:r.x+r.deliveryOffset[0],z:r.z+r.deliveryOffset[1]})})}buildNatureAndHills(){const t=new N({color:3901252,roughness:.95}),e=[[-410,-240,65,36],[-420,0,72,42],[-410,200,60,32],[410,-220,68,38],[420,20,74,44],[410,210,58,30],[-180,-415,76,40],[180,-415,72,38]];for(const[a,c,l,h]of e){const u=new T(new qe(l,h,10),t);u.position.set(a,h/2-1,c),u.receiveShadow=!0,this.group.add(u)}const n=new N({color:7029795,roughness:.9}),i=new N({color:2976335,roughness:.85}),o=new N({color:4231532,roughness:.85}),r=[[-95,-95],[95,-95],[-95,95],[95,95],[-205,-95],[205,-95],[-205,95],[205,95],[-95,-205],[95,-205],[-95,205],[95,205],[-285,-180],[285,-180],[-285,180],[285,180]];for(const[a,c]of r){const l=new Mt;l.position.set(a,0,c);const h=new T(new Tt(.38,.52,2.5,7),n);h.position.y=1.25,h.castShadow=!0;const u=new T(new qe(2.3,3.6,8),i);u.position.y=3.5,u.castShadow=!0;const d=new T(new qe(1.7,2.8,8),o);d.position.y=5.1,d.castShadow=!0,l.add(h,u,d),this.group.add(l),this.addCollider(a,c,1.4,1.4)}}buildStreetPolishAndLamps(){const t=new N({color:3359061,metalness:.5,roughness:.5}),e=new N({color:4674921,roughness:.6}),n=new N({color:988970}),i=new N({color:15680580,emissive:15680580,emissiveIntensity:.8}),o=new N({color:2278750,emissive:2278750,emissiveIntensity:.9}),r=new Tt(.14,.2,5.8,8),a=new O(1.4,.14,.14),c=new Ae(.28,8,8),l=new Tt(.12,.15,4.6,8),h=new O(.55,1.4,.45),u=new Ae(.14,8,8),d=new Tt(.16,.18,.85,8);for(let g=-200;g<=200;g+=50)Math.abs(g%120)<16||[[g,-10,0],[g,10,Math.PI],[-10,g,Math.PI/2],[10,g,-Math.PI/2]].forEach(([v,m,p])=>{const y=new Mt;y.position.set(v,0,m),y.rotation.y=p;const x=new T(r,t);x.position.y=2.9,x.castShadow=!0;const _=new T(a,t);_.position.set(.6,5.7,0);const P=new T(c,this.streetLampBulbMat);P.position.set(1.2,5.5,0),this.streetLampPositions.push({x:v+Math.cos(p)*1.2,z:m-Math.sin(p)*1.2}),y.add(x,_,P),this.group.add(y)});const f=[-120,0,120];for(const g of f)for(const v of f){const m=new Mt;m.position.set(g+9.5,0,v+9.5);const p=new T(l,t);p.position.y=2.3;const y=new T(h,n);y.position.y=4.2;const x=new T(u,i);x.position.set(0,4.55,.22);const _=new T(u,o);_.position.set(0,3.85,.22),m.add(p,y,x,_),this.group.add(m),[[g-9.5,v-9.5],[g+9.5,v-9.5],[g-9.5,v+9.5]].forEach(([P,b])=>{const A=new T(d,e);A.position.set(P,.42,b),this.group.add(A)})}}createDetailedVehicle(t,e){const n=new Mt,i=[],o=t==="taxi"?16436245:t==="van"?e??16317180:e??2450411,r=new N({color:o,roughness:.38,metalness:.12}),a=new N({color:1976635,roughness:.7}),c=new N({color:9684477,roughness:.15,metalness:.3}),l=new N({color:13358561,metalness:.8,roughness:.2}),h=new N({color:988970,roughness:.85}),u=t==="van"?5:4.4,d=t==="van"?2.25:2.1,f=new T(new O(d,.78,u),r);f.position.y=.68,f.castShadow=!0,n.add(f);const g=new T(new O(d+.08,.24,.22),a);g.position.set(0,.42,u/2+.04);const v=g.clone();v.position.set(0,.42,-u/2-.04),n.add(g,v);const m=new T(new O(1.1,.32,.08),a);m.position.set(0,.66,u/2+.02),n.add(m);const p=new N({color:16707722,emissive:16638023,emissiveIntensity:.7}),y=new N({color:15680580,emissive:14427686,emissiveIntensity:.7});if([-.74,.74].forEach(b=>{const A=new T(new O(.32,.2,.08),p);A.position.set(b,.72,u/2+.02);const R=new T(new O(.34,.2,.08),y);R.position.set(b,.72,-u/2-.02),n.add(A,R)}),t==="van"){const b=new T(new O(d-.06,1.15,4.4),r);b.position.set(0,1.6,-.2),b.castShadow=!0,n.add(b);const A=new T(new O(d-.28,.7,.1),c);A.position.set(0,1.55,2.02),A.rotation.x=-.15,n.add(A)}else{const b=new T(new O(d-.26,.72,2.35),r);b.position.set(0,1.4,-.15),b.castShadow=!0,n.add(b);const A=new T(new O(d-.36,.56,.1),c);A.position.set(0,1.38,1.05),A.rotation.x=-.35;const R=new T(new O(d-.36,.56,.1),c);R.position.set(0,1.38,-1.35),R.rotation.x=.35;const w=new T(new O(d-.2,.48,1.85),c);if(w.position.set(0,1.38,-.15),n.add(A,R,w),t==="taxi"){const M=new T(new O(.75,.24,.36),new N({color:16710083,emissive:16436245,emissiveIntensity:.9}));M.position.set(0,1.88,-.1),n.add(M)}}[-d/2-.12,d/2+.12].forEach(b=>{const A=new T(new O(.22,.14,.16),a);A.position.set(b,1.12,.95),n.add(A)});const x=new Tt(.4,.4,.3,14);x.rotateZ(Math.PI/2);const _=new Tt(.22,.22,.32,10);_.rotateZ(Math.PI/2);const P=u*.32;return[[-d/2,.4,P],[d/2,.4,P],[-d/2,.4,-P],[d/2,.4,-P]].forEach(([b,A,R])=>{const w=new Mt;w.position.set(b,A,R),w.add(new T(x,h),new T(_,l)),n.add(w),i.push(w)}),{group:n,wheels:i}}buildParkedVehicles(){const t=[[-35,-10,Math.PI/2,"taxi"],[45,-10,-Math.PI/2,"sedan",3900150],[-10,46,0,"van",16317180],[130,-45,0,"sedan",12456508],[-130,52,Math.PI,"taxi"],[55,250,Math.PI/2,"sedan",1096065]];for(const[e,n,i,o,r]of t){const{group:a}=this.createDetailedVehicle(o,r);a.position.set(e,0,n),a.rotation.y=i,this.group.add(a);const c=Math.abs(Math.sin(i))>.5;this.addCollider(e,n,c?4.8:2.2,c?2.2:4.8)}}buildTrafficVehicles(){const t=[{type:"taxi",axis:"x",dir:1,laneCoord:3.8,startPos:-180,speed:12},{type:"sedan",color:1920728,axis:"x",dir:-1,laneCoord:-3.8,startPos:190,speed:14},{type:"van",color:15857145,axis:"z",dir:1,laneCoord:-123.8,startPos:-220,speed:10},{type:"taxi",axis:"z",dir:-1,laneCoord:123.8,startPos:200,speed:13},{type:"sedan",color:366185,axis:"x",dir:1,laneCoord:123.8,startPos:-260,speed:12.5}];for(const e of t){const{group:n,wheels:i}=this.createDetailedVehicle(e.type,e.color);e.axis==="x"?(n.position.set(e.startPos,0,e.laneCoord),n.rotation.y=e.dir===1?Math.PI/2:-Math.PI/2):(n.position.set(e.laneCoord,0,e.startPos),n.rotation.y=e.dir===1?0:Math.PI),this.group.add(n),this.trafficVehicles.push({group:n,wheels:i,axis:e.axis,dir:e.dir,laneCoord:e.laneCoord,posCoord:e.startPos,minBound:-320,maxBound:260,baseSpeed:e.speed,currentSpeed:e.speed})}}buildPickupRing(){this.pickupRingGroup.position.copy(this.pickupPosition);const t=new Cn(2.2,2.8,32);t.rotateX(-Math.PI/2);const e=new Re({color:16436245,side:me,transparent:!0,opacity:.88});this.pickupRingMesh=new T(t,e),this.pickupRingMesh.position.y=.08,this.pickupRingGroup.add(this.pickupRingMesh);const n=new T(new Tt(2.2,2.4,2.8,24,1,!0),new Re({color:16436245,transparent:!0,opacity:.16,side:me,depthWrite:!1}));n.position.y=1.4,this.pickupRingGroup.add(n),this.group.add(this.pickupRingGroup)}buildEatRing(){this.eatRingGroup.position.copy(this.eatPosition);const t=new Cn(1.1,1.45,28);t.rotateX(-Math.PI/2),this.eatRingMesh=new T(t,new Re({color:2278750,side:me,transparent:!0,opacity:.9})),this.eatRingMesh.position.y=.08,this.eatRingGroup.add(this.eatRingMesh);const e=new Cn(.65,.95,24);e.rotateX(-Math.PI/2);const n=new T(e,new Re({color:16743168,side:me,transparent:!0,opacity:.85}));n.position.y=.09,this.eatRingGroup.add(n),this.group.add(this.eatRingGroup)}buildDenseInfillAndParks(){const t=[{x:-95,z:-26,label:"MARKET",color:16708551,accent:1483594},{x:95,z:-26,label:"BERBER",color:14870768,accent:2450411},{x:-95,z:32,label:"FIRIN",color:16639626,accent:14251782},{x:-165,z:24,label:"BÜFE",color:14412542,accent:15357964}];for(const c of t){const l=new Mt;l.position.set(c.x,0,c.z);const h=new T(new O(14,7.5,12),new N({color:c.color,roughness:.8}));h.position.y=3.75,h.castShadow=!0,h.receiveShadow=!0,l.add(h);const u=new T(new O(12,.4,2.4),new N({color:c.accent,roughness:.6}));u.position.set(0,3.2,6.9),u.rotation.x=.2,l.add(u);const d=document.createElement("canvas");d.width=256,d.height=64;const f=d.getContext("2d");f.fillStyle="#0f172a",f.fillRect(0,0,256,64),f.fillStyle="#facc15",f.font="900 28px Segoe UI, sans-serif",f.textAlign="center",f.fillText(c.label,128,42);const g=new ve(d);g.colorSpace=te;const v=new T(new O(8,1.6,.3),new N({map:g}));v.position.set(0,4.6,6.15),l.add(v),this.group.add(l),this.addCollider(c.x,c.z,14,12),this.buildings.push({x:c.x,z:c.z,width:14,depth:12,height:7.5,color:"#94a3b8",name:c.label})}const e=[[-175,175],[175,175],[-60,175],[60,175],[-290,60],[290,60]],n=new N({color:4906624,roughness:.9}),i=new N({color:2278750,roughness:.85}),o=new N({color:7877903,roughness:.9}),r=new N({color:9584654,roughness:.8});for(const[c,l]of e){const h=new Mt;h.position.set(c,0,l);const u=new T(new O(36,.1,36),n);u.position.y=.05,u.receiveShadow=!0,h.add(u),[[-12,-12],[12,-12],[-12,12],[12,12]].forEach(([f,g])=>{const v=new T(new Tt(.3,.4,2.6,7),o);v.position.set(f,1.3,g);const m=new T(new Sr(2.2,0),i);m.position.set(f,3.6,g),m.castShadow=!0,h.add(v,m)});const d=new T(new O(3.2,.5,.8),r);d.position.set(0,.35,0),h.add(d),this.group.add(h)}const a=new N({color:14078929,roughness:.85});[[-45,-80,32,.8],[65,-42,28,.8],[-46,86,30,.8]].forEach(([c,l,h,u])=>{const d=new T(new O(h,1.4,u),a);d.position.set(c,.7,l),d.castShadow=!0,this.group.add(d),this.addCollider(c,l,h,u)})}isAreaFree(t,e,n,i){const o=[-240,-120,0,120,240];for(const r of o)if(Math.abs(t-r)<n+12||Math.abs(e-r)<i+12)return!1;if(e+i>250||e-i<-330||Math.abs(t)+n>345||Math.abs(t)<56&&e<-240)return!1;for(const r of this.colliders)if(t+n+3>r.minX&&t-n-3<r.maxX&&e+i+3>r.minZ&&e-i-3<r.maxZ)return!1;return!0}buildConstructionSites(){const t=[[-175,-175],[175,175],[175,-175]],e=new N({color:9741240,roughness:.9}),n=new N({color:16436245,roughness:.45}),i=new N({color:4674921,metalness:.6,roughness:.5}),o=new N({color:2450411,roughness:.7}),r=new N({color:16347926,roughness:.7}),a=new N({color:12131356,roughness:.85}),c=new N({color:15381256,roughness:.95});for(const[l,h]of t){const u=new Mt;u.position.set(l,0,h);const d=4;for(let _=0;_<=d;_++){const P=new T(new O(16,.45,14),e);P.position.y=_*3.6+.25,P.castShadow=!0,P.receiveShadow=!0,u.add(P)}[-7.2,0,7.2].forEach(_=>{[-6.2,6.2].forEach(P=>{const b=new T(new O(.7,d*3.6,.7),e);b.position.set(_,d*3.6/2,P),b.castShadow=!0,u.add(b)})});for(let _=-7;_<=7;_+=3.5){const P=new T(new Tt(.08,.08,14,6),i);P.position.set(_,7,7.8),u.add(P)}for(let _=3.5;_<=11;_+=3.5){const P=new T(new O(15,.14,1),i);P.position.set(0,_,7.6),u.add(P)}const f=[[0,12,24,.25,!0],[0,-12,24,.25,!1],[-12,0,.25,24,!0],[12,0,.25,24,!1]];for(const[_,P,b,A,R]of f){const w=new T(new O(b,1.8,A),R?o:r);w.position.set(_,.9,P),u.add(w)}const g=new T(new O(2.2,1.2,1.6),a);g.position.set(-7,.6,9.5);const v=new T(new qe(2.1,1.5,8),c);v.position.set(7,.75,9.5),u.add(g,v);const m=new T(new O(1.4,28,1.4),n);m.position.set(9.5,14,-7.5),m.castShadow=!0;const p=new T(new O(22,1,1.1),n);p.position.set(2.5,27.5,-7.5),p.castShadow=!0;const y=new T(new O(3.2,1.8,1.8),e);y.position.set(12.2,27.2,-7.5);const x=new T(new Tt(.05,.05,9,6),i);x.position.set(-5,22.8,-7.5),u.add(m,p,y,x),this.group.add(u),this.addCollider(l,h,24,24),this.buildings.push({x:l,z:h,width:24,depth:24,height:15,color:"#facc15",name:"İnşaat Alanı"}),l===-175&&h===-175&&this.deliverySpots.push({id:"spot-construction",buildingName:"İnşaat Alanı (Kule Vinç)",district:"Kuzey Batı Şantiye",x:l,z:h+15})}}buildAkasyaDuragi(){const t=this.akasyaPosition.x,e=this.akasyaPosition.z,n=new Mt;n.position.set(t,0,e);const i=new T(new O(16,.22,13),new N({color:13358561,roughness:.85}));i.position.y=.11,i.receiveShadow=!0,n.add(i);const o=new N({color:16317180,roughness:.75}),r=new N({color:165063,roughness:.5}),a=new N({color:9584654,roughness:.8}),c=new N({color:12248829,roughness:.15,metalness:.2}),l=new T(new O(8.5,3.4,5.2),o);l.position.set(0,1.9,1.8),l.castShadow=!0,l.receiveShadow=!0,n.add(l);const h=new T(new O(8.62,.85,5.32),r);h.position.set(0,.75,1.8);const u=new T(new O(9.4,.45,6.2),r);u.position.set(0,3.8,1.8),u.castShadow=!0,n.add(h,u);const d=new T(new O(4.4,1.4,.14),c);d.position.set(-1.1,2.2,-.82);const f=new T(new O(1.4,2.4,.14),a);f.position.set(2.4,1.4,-.82),n.add(d,f);const g=document.createElement("canvas");g.width=512,g.height=128;const v=g.getContext("2d");v.fillStyle="#0284c7",v.fillRect(0,0,512,128),v.strokeStyle="#facc15",v.lineWidth=8,v.strokeRect(6,6,500,116),v.fillStyle="#facc15",v.font="900 44px Segoe UI, sans-serif",v.textAlign="center",v.fillText("AKASYA DURAĞI",256,72),v.fillStyle="#ffffff",v.font="bold 20px Segoe UI, sans-serif",v.fillText("7/24 TAKSİ · ÇAY & SOHBET",256,106);const m=new ve(g);m.colorSpace=te;const p=new T(new O(7.2,1.6,.35),new N({map:m,emissive:16436245,emissiveMap:m,emissiveIntensity:.45}));p.position.set(0,4.85,-.4),n.add(p);const y=new T(new Tt(.95,.95,.1,16),a);y.position.set(-2.2,.92,-3.2);const x=new T(new Tt(.12,.25,.72,10),a);x.position.set(-2.2,.54,-3.2),n.add(y,x);const _=new N({color:12131356,roughness:.2,transparent:!0,opacity:.88}),P=new N({color:16777215,roughness:.3});[[-2.5,-3],[-1.9,-3.4],[-2.1,-2.85]].forEach(([M,L])=>{const G=new T(new Tt(.13,.09,.03,10),P);G.position.set(M,.99,L);const k=new T(new Tt(.065,.045,.16,10),_);k.position.set(M,1.08,L),n.add(G,k)}),[[-3.3,-3.2],[-1.1,-3.2],[-2.2,-4.3]].forEach(([M,L])=>{const G=new T(new Tt(.28,.24,.48,10),a);G.position.set(M,.44,L),n.add(G)});const b=this.createDurakNPC(3359061,!0,!1);b.position.set(.2,.22,-2.8),b.rotation.y=Math.PI,n.add(b);const A=this.createDurakNPC(1982639,!1,!0);A.position.set(-4.2,.22,-2.5),A.rotation.y=Math.PI*.85,n.add(A);const R=this.createDurakNPC(4674921,!1,!0);R.position.set(3.2,.22,-2.7),R.rotation.y=-Math.PI*.8,n.add(R),this.group.add(n),this.addCollider(t,e+1.8,8.6,5.4),this.buildings.push({x:t,z:e,width:14,depth:10,height:5,color:"#facc15",name:"Akasya Durağı"});const w=[[this.sinanTaxiPosition.x,this.sinanTaxiPosition.z,-Math.PI/2],[t-2,e-8.5,-Math.PI/2],[t+5,e-8.5,-Math.PI/2]];for(const[M,L,G]of w){const{group:k}=this.createDetailedVehicle("taxi");k.position.set(M,0,L),k.rotation.y=G,this.group.add(k),this.addCollider(M,L,4.4,2.2)}this.deliverySpots.push({id:"spot-akasya",buildingName:"Akasya Durağı",district:"Doğu Çarşısı",x:t-6,z:e-10})}createDurakNPC(t,e,n){const i=new Mt,o=new N({color:15120540,roughness:.7}),r=new N({color:t,roughness:.75}),a=new N({color:15857145,roughness:.7}),c=new N({color:1976635,roughness:.8}),l=new N({color:e?13358561:2042167,roughness:.85}),h=new T(new O(.22,.75,.22),c);h.position.set(-.14,.375,0);const u=h.clone();u.position.set(.14,.375,0);const d=new T(new O(.56,.68,.32),r);d.position.y=1.08;const f=new T(new O(.32,.12,.33),a);f.position.y=1.38;const g=new T(new Ae(.21,12,10),o);g.position.y=1.62;const v=new T(new Ae(.22,10,8,0,Math.PI*2,0,Math.PI*.55),l);v.position.y=1.64;const m=new T(new O(.18,.045,.06),l);m.position.set(0,1.56,.2);const p=new T(new O(.16,.56,.16),a);p.position.set(-.36,1.06,0);const y=new Mt;y.position.set(.36,1.25,0);const x=new T(new O(.16,.52,.16),a);if(x.position.set(0,-.22,0),y.add(x),n){const _=new N({color:14251782,roughness:.3}),P=new T(new wr(.11,.022,6,12),_);P.position.set(0,-.52,.08),y.add(P),this.tespihHands.push(y)}return i.add(h,u,d,f,g,v,m,p,y),i}buildMahalleKiraathanesi(){const t=this.kiraathanePosition.x,e=this.kiraathanePosition.z,n=new Mt;n.position.set(t,0,e);const i=new N({color:16708551,roughness:.8}),o=new N({color:7877903,roughness:.75}),r=new N({color:12248829,roughness:.15,metalness:.2,transparent:!0,opacity:.72}),a=new N({color:10033947,roughness:.6}),c=new T(new O(15,6.2,12),i);c.position.y=3.1,c.castShadow=!0,c.receiveShadow=!0,n.add(c);const l=new T(new O(11.5,3,.18),r);l.position.set(0,1.7,6.02);const h=new T(new O(13.5,.4,2.8),a);h.position.set(0,3.45,7.1),h.rotation.x=.18,n.add(l,h);const u=document.createElement("canvas");u.width=512,u.height=96;const d=u.getContext("2d");d.fillStyle="#450a0a",d.fillRect(0,0,512,96),d.strokeStyle="#facc15",d.lineWidth=6,d.strokeRect(4,4,504,88),d.fillStyle="#facc15",d.font="900 32px Segoe UI, sans-serif",d.textAlign="center",d.fillText("MAHALLE KIRAATHANESİ",256,52),d.fillStyle="#fde68a",d.font="bold 18px Segoe UI, sans-serif",d.fillText("DERBİ MAÇ YAYINI · OKEY & ÇAY",256,80);const f=new ve(u);f.colorSpace=te;const g=new T(new O(10.5,1.7,.3),new N({map:f,emissive:16436245,emissiveMap:f,emissiveIntensity:.35}));g.position.set(0,4.7,6.12),n.add(g);const v=new T(new O(2.8,1.7,.15),new N({color:988970}));v.position.set(0,2.55,6.18);const m=new T(new Se(2.5,1.4),new N({color:2278750,emissive:1483594,emissiveIntensity:.9}));m.position.set(0,2.55,6.27),n.add(v,m);const p=new N({color:1409085,roughness:.85}),y=[14427686,16436245,1920728,16317180];[-3.6,3.6].forEach((x,_)=>{const P=new T(new O(2.1,.14,2.1),o);P.position.set(x,.82,8.2);const b=new T(new O(1.75,.04,1.75),p);b.position.set(x,.91,8.2);const A=new T(new Tt(.14,.22,.78,8),o);A.position.set(x,.4,8.2),n.add(P,b,A),[-1.35,1.35].forEach((R,w)=>{const M=this.createDurakNPC(y[(_*2+w)%y.length],!1,!1);M.position.set(x+R,0,8.2),M.rotation.y=R<0?Math.PI*.65:-Math.PI*.65,n.add(M)})}),this.group.add(n),this.addCollider(t,e,15,12),this.buildings.push({x:t,z:e,width:15,depth:12,height:6.2,color:"#9a3412",name:"Mahalle Kıraathanesi"}),this.deliverySpots.push({id:"spot-kiraathane",buildingName:"Mahalle Kıraathanesi",district:"Çarşı İçi",x:t,z:e+11.5})}buildSpeedRadarCheckpoint(){const t=this.radarPosition.x,e=this.radarPosition.z,n=new Mt;n.position.set(t,0,e);const i=new N({color:16347926,roughness:.55}),o=new N({color:16777215,emissive:16777215,emissiveIntensity:.2});for(let y=-6;y<=6;y+=3){const x=new T(new qe(.28,.75,10),i);x.position.set(7.5,.375,y);const _=new T(new Tt(.14,.19,.18,10),o);_.position.set(7.5,.42,y),n.add(x,_)}const r=new N({color:3359061,metalness:.6,roughness:.4});[0,Math.PI*2/3,Math.PI*4/3].forEach(y=>{const x=new T(new Tt(.035,.035,1.5,6),r);x.position.set(9.5+Math.cos(y)*.28,.7,Math.sin(y)*.28),x.rotation.z=Math.cos(y)*.28,x.rotation.x=-Math.sin(y)*.28,n.add(x)});const a=new T(new O(.45,.36,.55),r);a.position.set(9.5,1.55,0),a.rotation.y=-Math.PI/3;const c=new T(new Tt(.12,.12,.18,12),new N({color:988970,metalness:.9,roughness:.1}));c.rotation.z=Math.PI/2,c.position.set(9.2,1.55,-.15),n.add(a,c);const l=new T(new Tt(.06,.06,2.8,8),r);l.position.set(9.5,1.4,-7.5);const h=new T(new Tt(.65,.65,.08,18),new N({color:14427686}));h.rotation.x=Math.PI/2,h.position.set(9.5,2.6,-7.5);const u=new T(new Tt(.48,.48,.1,18),new N({color:16777215}));u.rotation.x=Math.PI/2,u.position.set(9.5,2.6,-7.5),n.add(l,h,u);const{group:d}=this.createDetailedVehicle("sedan",16317180);d.position.set(10.5,0,-4.5),d.rotation.y=Math.PI;const f=new T(new O(2.14,.22,4.44),new N({color:1920728,roughness:.4}));f.position.y=.75,d.add(f);const g=new N({color:15680580,emissive:15680580,emissiveIntensity:1.2}),v=new N({color:3900150,emissive:3900150,emissiveIntensity:.2}),m=new T(new O(.45,.18,.3),g);m.position.set(-.32,1.84,-.1);const p=new T(new O(.45,.18,.3),v);p.position.set(.32,1.84,-.1),d.add(m,p),this.radarBeacons={red:g,blue:v},n.add(d),this.addCollider(t+10.5,e-4.5,2.2,4.5),this.group.add(n)}buildProceduralCityInfill(){const t=["#f3e5ab","#e2d4b7","#c85a32","#d46a43","#cbd5e1","#fed7aa"],e=new N({color:6583435,roughness:.7}),n=new N({color:16739098,roughness:.4}),i=new N({color:2976335,roughness:.85}),o=new N({color:7029795,roughness:.9});let r=42;const a=()=>(r=(r*1664525+1013904223)%4294967296,r/4294967296);for(let c=-300;c<=300;c+=38)for(let l=-290;l<=225;l+=38){const h=13+Math.floor(a()*5),u=12+Math.floor(a()*5);if(!this.isAreaFree(c,l,h/2+2,u/2+2))continue;const d=a();if(d<.64){const f=2+Math.floor(a()*5),g=f*3.4+1.5,v=t[Math.floor(a()*t.length)],m=this.createBuildingFacadeTexture(v,a()>.5?"#fde68a":"#7dd3fc",f,3),p=new T(new O(h,g,u),new N({map:m,roughness:.82}));p.position.set(c,g/2,l),p.castShadow=!0,p.receiveShadow=!0,this.group.add(p),this.addCollider(c,l,h,u),this.buildings.push({x:c,z:l,width:h,depth:u,height:g,color:v})}else if(d<.85){const f=new Mt;f.position.set(c,0,l);const g=new T(new O(14,.1,14),new N({color:4906624,roughness:.9}));g.position.y=.05,f.add(g);for(let v=0;v<2;v++){const m=v===0?-3.5:3.5,p=new T(new Tt(.28,.38,2.2,7),o);p.position.set(m,1.1,0);const y=new T(new qe(2,3.4,8),i);y.position.set(m,3.4,0),y.castShadow=!0,f.add(p,y)}this.group.add(f)}else{const f=new T(new O(3.2,2.8,2.6),e);f.position.set(c-3,1.4,l),f.castShadow=!0,this.group.add(f),this.addCollider(c-3,l,3.2,2.6);const g=new T(new Tt(.15,.15,4.5,8),e);g.position.set(c+3,2.25,l);const v=new T(new O(4.8,2.2,.25),n);v.position.set(c+3,4.2,l),this.group.add(g,v)}}}update(t,e,n,i,o=!1){if(this.landmarks.update({elapsed:t,dt:e,playerPos:i,hornTriggered:o}),this.pickupRingGroup.visible=n,n){const a=1+Math.sin(t*4.5)*.08;this.pickupRingMesh.scale.set(a,1,a)}const r=1+Math.sin(t*3.8)*.08;this.eatRingMesh.scale.set(r,1,r),this.seaMesh&&(this.seaMesh.position.y=-.15+Math.sin(t*1.4)*.06);for(let a=0;a<this.tespihHands.length;a++)this.tespihHands[a].rotation.x=Math.sin(t*4.5+a*1.7)*.28;if(this.radarBeacons){const a=Math.floor(t*8)%2===0;this.radarBeacons.red.emissiveIntensity=a?2.2:.15,this.radarBeacons.blue.emissiveIntensity=a?.15:2.2}for(const a of this.trafficVehicles){const l=a.group.position.distanceTo(i)<12?0:a.baseSpeed;a.currentSpeed=oe.lerp(a.currentSpeed,l,e*6),a.posCoord+=a.dir*a.currentSpeed*e,a.posCoord>a.maxBound&&(a.posCoord=a.minBound),a.posCoord<a.minBound&&(a.posCoord=a.maxBound),a.axis==="x"?a.group.position.x=a.posCoord:a.group.position.z=a.posCoord;const h=a.currentSpeed*e/.4;for(const u of a.wheels)u.rotation.x+=h}if(this.isNightMode&&this.streetLampPositions.length>0){const a=i.x,c=i.z;let l=1/0,h=1/0,u=1/0,d=0,f=0,g=0;for(let m=0;m<this.streetLampPositions.length;m++){const p=this.streetLampPositions[m],y=p.x-a,x=p.z-c,_=y*y+x*x;_<l?(u=h,g=f,h=l,f=d,l=_,d=m):_<h?(u=h,g=f,h=_,f=m):_<u&&(u=_,g=m)}const v=[d,f,g];for(let m=0;m<this.lampLightPool.length;m++){const p=this.streetLampPositions[v[m]];this.lampLightPool[m].position.set(p.x,5.2,p.z),this.lampLightPool[m].intensity=14}}}batchStaticMeshes(){var n;this.seaMesh.userData.noBatch=!0,this.pickupRingGroup.userData.noBatch=!0,this.eatRingGroup.userData.noBatch=!0,this.landmarks.group.userData.noBatch=!0;for(const i of this.trafficVehicles)i.group.userData.noBatch=!0;for(const i of this.tespihHands)i.userData.noBatch=!0;this.group.updateMatrixWorld(!0);const t=new Map,e=i=>{var o,r,a;if(!((o=i.userData)!=null&&o.noBatch)){if(i instanceof T){const c=i.material;if(!Array.isArray(c)&&c!==((r=this.radarBeacons)==null?void 0:r.red)&&c!==((a=this.radarBeacons)==null?void 0:a.blue)&&i.geometry){const l=`${c.uuid}|${i.castShadow?1:0}|${i.receiveShadow?1:0}`;let h=t.get(l);h||(h={material:c,castShadow:i.castShadow,receiveShadow:i.receiveShadow,meshes:[]},t.set(l,h)),h.meshes.push(i)}return}for(const c of i.children)e(c)}};e(this.group);for(const i of t.values()){if(i.meshes.length<2)continue;const o=[];let r=!0;for(const l of i.meshes)if(!l.geometry.attributes.uv){r=!1;break}for(const l of i.meshes){const h=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();h.applyMatrix4(l.matrixWorld),h.attributes.normal||h.computeVertexNormals(),!r&&h.attributes.uv&&h.deleteAttribute("uv");for(const u of Object.keys(h.attributes))u!=="position"&&u!=="normal"&&!(r&&u==="uv")&&h.deleteAttribute(u);o.push(h)}const a=Bm(o,!1);for(const l of o)l.dispose();if(!a)continue;a.computeBoundingSphere(),a.computeBoundingBox();const c=new T(a,i.material);c.castShadow=i.castShadow,c.receiveShadow=i.receiveShadow,this.group.add(c);for(const l of i.meshes)(n=l.parent)==null||n.remove(l),l.geometry.dispose()}}setNightMode(t){this.isNightMode=t,this.shopSignMat.emissiveIntensity=t?1.25:.5,this.ovenLight.intensity=t?16:10,this.streetLampBulbMat.emissiveIntensity=t?1.6:.1;for(const e of this.lampLightPool)e.intensity=t?14:0}addCollider(t,e,n,i){this.colliders.push({minX:t-n/2,maxX:t+n/2,minZ:e-i/2,maxZ:e+i/2})}resolveCollision(t,e,n){let i=oe.clamp(t,-this.worldHalfSize,this.worldHalfSize),o=oe.clamp(e,-this.worldHalfSize,298),r=i!==t||o!==e;for(const a of this.colliders){const c=oe.clamp(i,a.minX,a.maxX),l=oe.clamp(o,a.minZ,a.maxZ),h=i-c,u=o-l,d=h*h+u*u;if(d<n*n)if(r=!0,d>1e-5){const f=Math.sqrt(d),g=n-f;i+=h/f*g,o+=u/f*g}else{const f=Math.abs(i-a.minX),g=Math.abs(a.maxX-i),v=Math.abs(o-a.minZ),m=Math.abs(a.maxZ-o),p=Math.min(f,g,v,m);p===f?i=a.minX-n:p===g?i=a.maxX+n:p===v?o=a.minZ-n:o=a.maxZ+n}}return{x:i,z:o,hit:r}}getDistrictName(t,e){return e>245?"Sahil Şeridi":e<-130?"Kuzey Gökdelenler":t<-130?"Batı Mahallesi":t>130?"Doğu Çarşısı":t<0&&e<0?"Kopernik Meydanı":t>=0&&e<0?"Merkez Park":t<0&&e>=0?"Güney Sokak":"Çarşı İçi"}}class km{constructor(){U(this,"group",new Mt);U(this,"bodyPivot",new Mt);U(this,"headGroup",new Mt);U(this,"hairGroup",new Mt);U(this,"helmetGroup",new Mt);U(this,"torsoMesh");U(this,"bellyMesh");U(this,"ridingTorsoGroup",new Mt);U(this,"shirtMat");U(this,"leftArmPivot",new Mt);U(this,"rightArmPivot",new Mt);U(this,"leftLegPivot",new Mt);U(this,"rightLegPivot",new Mt);U(this,"leftSleeveMat");U(this,"rightSleeveMat");U(this,"velocityY",0);U(this,"isGrounded",!0);U(this,"isRiding",!1);U(this,"isEating",!1);U(this,"isKnockedDown",!1);U(this,"knockdownTimer",0);U(this,"eatTimer",0);U(this,"eatBiteAccum",0);U(this,"bellyScale",1);U(this,"targetBellyScale",1);U(this,"pizzaSliceGroup",new Mt);U(this,"crumbGroup",new Mt);U(this,"crumbs",[]);U(this,"walkCycle",0);U(this,"idleTime",0);this.buildModel()}createStripedShirtTexture(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#fff3e0",e.fillRect(0,0,256,256),e.fillStyle="#f97316";for(let i=0;i<256;i+=24)e.fillRect(i,0,12,256);e.fillStyle="#e8b48a",e.beginPath(),e.moveTo(106,0),e.lineTo(150,0),e.lineTo(128,56),e.closePath(),e.fill(),e.strokeStyle="#1e1b18",e.lineWidth=2.2;for(let i=0;i<18;i++){const o=114+i*11%28,r=10+i*7%34;e.beginPath(),e.moveTo(o,r),e.quadraticCurveTo(o+4,r+4,o-2,r+7),e.stroke()}const n=new ve(t);return n.colorSpace=te,n}createFaceTexture(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#e8b48a",e.fillRect(0,0,256,256),e.fillStyle="rgba(220, 90, 70, 0.25)",e.beginPath(),e.arc(72,145,18,0,Math.PI*2),e.arc(184,145,18,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.ellipse(90,108,16,12,0,0,Math.PI*2),e.ellipse(166,108,16,12,0,0,Math.PI*2),e.fill(),e.fillStyle="#1f1612",e.beginPath(),e.arc(92,109,7,0,Math.PI*2),e.arc(164,109,7,0,Math.PI*2),e.fill(),e.fillStyle="#111111",e.beginPath(),e.moveTo(58,86),e.quadraticCurveTo(128,96,198,86),e.lineTo(196,72),e.quadraticCurveTo(128,82,60,72),e.closePath(),e.fill(),e.fillStyle="#d4956a",e.beginPath(),e.ellipse(128,134,12,15,0,0,Math.PI*2),e.fill(),e.fillStyle="#141414",e.beginPath(),e.arc(128,178,56,0,Math.PI,!1),e.lineTo(66,158),e.quadraticCurveTo(128,146,190,158),e.closePath(),e.fill(),e.fillStyle="#0c0c0c",e.beginPath(),e.moveTo(86,162),e.quadraticCurveTo(128,144,170,162),e.quadraticCurveTo(128,174,86,162),e.fill(),e.fillStyle="#f8fafc",e.beginPath(),e.roundRect(108,174,40,12,5),e.fill();const n=new ve(t);return n.colorSpace=te,n}buildModel(){this.group.add(this.bodyPivot);const t=new N({color:15250570,roughness:.75}),e=new N({color:1976635,roughness:.85}),n=new N({color:988970,roughness:.7}),i=new N({color:1315860,roughness:.9});this.shirtMat=new N({map:this.createStripedShirtTexture(),roughness:.75}),this.torsoMesh=new T(new O(.92,.96,.62),this.shirtMat),this.torsoMesh.position.y=1.24,this.torsoMesh.castShadow=!0,this.bodyPivot.add(this.torsoMesh),this.bellyMesh=new T(new Ae(.42,12,10),this.shirtMat),this.bellyMesh.scale.set(1.05,.9,.85),this.bellyMesh.position.set(0,1.06,.14),this.bellyMesh.castShadow=!0,this.bodyPivot.add(this.bellyMesh);const o=new N({color:16739098,roughness:.5}),r=new N({color:16707722,roughness:.4}),a=new T(new O(.76,.86,.48),o);a.position.set(0,1.28,.04),a.rotation.x=.12,a.castShadow=!0,this.ridingTorsoGroup.add(a);const c=new T(new O(.78,.12,.5),r);c.position.set(0,1.22,.04),c.rotation.x=.12,this.ridingTorsoGroup.add(c);const l=new T(new Tt(.24,.28,.14,12),new N({color:1976635,roughness:.6}));l.position.set(0,1.7,.06),this.ridingTorsoGroup.add(l),this.ridingTorsoGroup.visible=!1,this.bodyPivot.add(this.ridingTorsoGroup),this.headGroup.position.set(0,1.98,0),this.bodyPivot.add(this.headGroup);const h=this.createFaceTexture(),u=[t,t,t,t,new N({map:h,roughness:.75}),t],d=new T(new O(.54,.54,.52),u);d.castShadow=!0,this.headGroup.add(d);const f=[[0,.28,0,.27],[-.17,.25,.08,.19],[.17,.25,.06,.2],[0,.23,-.19,.21],[-.21,.14,-.14,.16],[.21,.14,-.14,.16],[.06,.34,.11,.14]];for(const[L,G,k,Y]of f){const Z=new T(new Ae(Y,8,8),i);Z.position.set(L,G,k),Z.castShadow=!0,this.hairGroup.add(Z)}this.headGroup.add(this.hairGroup);const g=new N({color:16739098,roughness:.3}),v=new T(new Ae(.49,20,16,0,Math.PI*2,0,Math.PI*.65),g);v.position.set(0,.04,-.01),v.castShadow=!0,this.helmetGroup.add(v);const m=new T(new Tt(.46,.41,.22,18,1,!1),g);m.position.set(0,-.16,.01),m.castShadow=!0,this.helmetGroup.add(m);const p=new N({color:988970,roughness:.12,metalness:.5,transparent:!0,opacity:.72}),y=new T(new Tt(.48,.48,.22,18,1,!0,-Math.PI*.34,Math.PI*.68),p);y.position.set(0,.02,.02),this.helmetGroup.add(y),this.helmetGroup.visible=!1,this.headGroup.add(this.helmetGroup),this.leftSleeveMat=new N({color:16347926,roughness:.75}),this.rightSleeveMat=new N({color:16347926,roughness:.75}),this.leftArmPivot.position.set(-.54,1.6,0);const x=new T(new O(.22,.66,.22),this.leftSleeveMat);x.position.y=-.28,x.castShadow=!0;const _=new T(new Ae(.11,8,8),t);_.position.y=-.64,this.leftArmPivot.add(x,_),this.bodyPivot.add(this.leftArmPivot),this.rightArmPivot.position.set(.54,1.6,0);const P=new T(new O(.22,.66,.22),this.rightSleeveMat);P.position.y=-.28,P.castShadow=!0;const b=new T(new Ae(.11,8,8),t);b.position.y=-.64,this.rightArmPivot.add(P,b),this.buildPizzaSlice(),this.pizzaSliceGroup.position.set(0,-.68,.14),this.pizzaSliceGroup.visible=!1,this.rightArmPivot.add(this.pizzaSliceGroup),this.bodyPivot.add(this.rightArmPivot),this.bodyPivot.add(this.crumbGroup),this.leftLegPivot.position.set(-.22,.78,0);const A=new T(new O(.28,.66,.28),e);A.position.y=-.33,A.castShadow=!0;const R=new T(new O(.3,.16,.42),n);R.position.set(0,-.68,.07),R.castShadow=!0,this.leftLegPivot.add(A,R),this.bodyPivot.add(this.leftLegPivot),this.rightLegPivot.position.set(.22,.78,0);const w=new T(new O(.28,.66,.28),e);w.position.y=-.33,w.castShadow=!0;const M=new T(new O(.3,.16,.42),n);M.position.set(0,-.68,.07),M.castShadow=!0,this.rightLegPivot.add(w,M),this.bodyPivot.add(this.rightLegPivot)}buildPizzaSlice(){const t=new Rs;t.moveTo(0,.24),t.lineTo(-.15,-.14),t.lineTo(.15,-.14),t.closePath();const e=new Wi(t,{depth:.03,bevelEnabled:!1}),n=new T(e,new N({color:16436245,roughness:.5}));n.rotation.x=Math.PI/2,this.pizzaSliceGroup.add(n);const i=new T(new Tt(.035,.035,.34,8),new N({color:14251782,roughness:.8}));i.rotation.z=Math.PI/2,i.position.set(0,.01,-.15),this.pizzaSliceGroup.add(i);const o=new N({color:12131356,roughness:.6});[[0,.03,.06],[-.05,.03,-.05],[.05,.03,-.06]].forEach(([r,a,c])=>{const l=new T(new Tt(.032,.032,.015,8),o);l.position.set(r,a,c),this.pizzaSliceGroup.add(l)})}startEating(){this.isEating=!0,this.eatTimer=3,this.eatBiteAccum=.15,this.pizzaSliceGroup.visible=!0}startBeatdownReaction(){this.isKnockedDown=!0,this.knockdownTimer=0}addBelly(t){this.targetBellyScale=Math.min(1.48,this.targetBellyScale+t)}shrinkBelly(t){this.targetBellyScale=Math.max(1,this.targetBellyScale-t)}spawnCrumbs(){const t=[16436245,16347926,14251782];for(let e=0;e<3;e++){const n=new T(new O(.045,.045,.045),new N({color:t[e%t.length]}));n.position.set((Math.random()-.5)*.14,1.78,.3+Math.random()*.08),this.crumbGroup.add(n),this.crumbs.push({mesh:n,vx:(Math.random()-.5)*.6,vy:.4+Math.random()*.5,vz:.35+Math.random()*.45,life:.75})}}setCourierGear(t){this.isRiding=t,this.helmetGroup.visible=t,this.hairGroup.visible=!t,this.torsoMesh.visible=!t,this.bellyMesh.visible=!t,this.ridingTorsoGroup.visible=t,this.leftSleeveMat.color.setHex(t?16739098:16347926),this.rightSleeveMat.color.setHex(t?16739098:16347926),t?(this.leftArmPivot.position.set(-.46,1.54,.08),this.rightArmPivot.position.set(.46,1.54,.08),this.leftLegPivot.position.set(-.24,.82,.1),this.rightLegPivot.position.set(.24,.82,.1)):(this.leftArmPivot.position.set(-.54,1.6,0),this.rightArmPivot.position.set(.54,1.6,0),this.leftLegPivot.position.set(-.22,.78,0),this.rightLegPivot.position.set(.22,.78,0))}updateAnimation(t,e,n,i,o){this.bellyScale=oe.lerp(this.bellyScale,this.targetBellyScale,t*4),this.torsoMesh.scale.set(this.bellyScale,1,this.bellyScale),this.bellyMesh.scale.set(1.05*this.bellyScale,.9,.85*this.bellyScale);for(let r=this.crumbs.length-1;r>=0;r--){const a=this.crumbs[r];a.life-=t,a.vy-=3.8*t,a.mesh.position.x+=a.vx*t,a.mesh.position.y+=a.vy*t,a.mesh.position.z+=a.vz*t,a.life<=0&&(this.crumbGroup.remove(a.mesh),this.crumbs.splice(r,1))}if(this.isEating){this.eatTimer-=t,this.eatBiteAccum-=t;const r=3-this.eatTimer;this.rightArmPivot.rotation.x=-1.65+Math.sin(r*7.5)*.25,this.rightArmPivot.rotation.z=.28,this.leftArmPivot.rotation.x=0,this.leftLegPivot.rotation.x=0,this.rightLegPivot.rotation.x=0,this.headGroup.rotation.x=Math.sin(r*14)*.14,this.headGroup.rotation.y=0,this.eatBiteAccum<=0&&(this.eatBiteAccum=.55,this.spawnCrumbs(),i&&i()),this.eatTimer<=0&&(this.isEating=!1,this.pizzaSliceGroup.visible=!1,this.headGroup.rotation.x=0,this.rightArmPivot.rotation.z=0,o&&o());return}if(this.isKnockedDown){this.knockdownTimer+=t;const r=this.knockdownTimer;if(r<1.5){const a=Math.sin(r*16)*.18;this.bodyPivot.rotation.x=-.18+a,this.bodyPivot.rotation.z=Math.cos(r*11)*.12,this.bodyPivot.position.y=0,this.leftArmPivot.rotation.x=-1.2,this.rightArmPivot.rotation.x=-1.2,this.leftArmPivot.rotation.z=-.4,this.rightArmPivot.rotation.z=.4,this.headGroup.rotation.y=Math.sin(r*14)*.35}else if(r<3){const a=Math.min(1,(r-1.5)/.35);this.bodyPivot.rotation.x=oe.lerp(-.2,-Math.PI/2,a),this.bodyPivot.rotation.z=oe.lerp(0,.18,a),this.bodyPivot.position.y=oe.lerp(0,.32,a),this.leftArmPivot.rotation.x=-.3,this.rightArmPivot.rotation.x=-.3,this.leftArmPivot.rotation.z=-.7,this.rightArmPivot.rotation.z=.7,this.headGroup.rotation.y=Math.sin(r*4)*.12}else if(r<3.6){const a=Math.min(1,(r-3)/.6);this.bodyPivot.rotation.x=oe.lerp(-Math.PI/2,0,a),this.bodyPivot.rotation.z=oe.lerp(.18,0,a),this.bodyPivot.position.y=oe.lerp(.32,0,a),this.leftArmPivot.rotation.set(0,0,0),this.rightArmPivot.rotation.set(0,0,0),this.headGroup.rotation.y=0}else this.bodyPivot.rotation.set(0,0,0),this.bodyPivot.position.y=0,this.leftArmPivot.rotation.set(0,0,0),this.rightArmPivot.rotation.set(0,0,0),this.headGroup.rotation.y=0,this.isKnockedDown=!1;return}if(this.isRiding){this.bodyPivot.position.y=-.14,this.leftLegPivot.rotation.x=-.92,this.rightLegPivot.rotation.x=-.92,this.leftLegPivot.rotation.z=.14,this.rightLegPivot.rotation.z=-.14,this.leftArmPivot.rotation.x=-1.05,this.rightArmPivot.rotation.x=-1.05,this.leftArmPivot.rotation.z=-.12,this.rightArmPivot.rotation.z=.12,this.headGroup.rotation.y=0;return}if(this.bodyPivot.position.y=0,this.leftLegPivot.rotation.z=0,this.rightLegPivot.rotation.z=0,this.leftArmPivot.rotation.z=0,this.rightArmPivot.rotation.z=0,e>.25){const r=n?12:8;this.walkCycle+=t*r;const a=n?.85:.55;this.leftLegPivot.rotation.x=Math.sin(this.walkCycle)*a,this.rightLegPivot.rotation.x=-Math.sin(this.walkCycle)*a,this.leftArmPivot.rotation.x=-Math.sin(this.walkCycle)*a*.85,this.rightArmPivot.rotation.x=Math.sin(this.walkCycle)*a*.85,this.bodyPivot.position.y=Math.abs(Math.sin(this.walkCycle))*.08,this.headGroup.rotation.y=oe.lerp(this.headGroup.rotation.y,0,t*8)}else this.idleTime+=t,this.leftLegPivot.rotation.x=oe.lerp(this.leftLegPivot.rotation.x,0,t*10),this.rightLegPivot.rotation.x=oe.lerp(this.rightLegPivot.rotation.x,0,t*10),this.leftArmPivot.rotation.x=oe.lerp(this.leftArmPivot.rotation.x,0,t*10),this.rightArmPivot.rotation.x=oe.lerp(this.rightArmPivot.rotation.x,0,t*10),this.bodyPivot.position.y=Math.sin(this.idleTime*2.4)*.025,this.headGroup.rotation.y=Math.sin(this.idleTime*.9)*.28}}class Gm{constructor(t,e){U(this,"group",new Mt);U(this,"tiltGroup",new Mt);U(this,"riderMount",new Mt);U(this,"frontWheelGroup",new Mt);U(this,"rearWheelGroup",new Mt);U(this,"steerGroup",new Mt);U(this,"headlight");U(this,"headlightBulbMat");U(this,"pizzaBoxMesh");U(this,"speed",0);U(this,"maxSpeed",30);U(this,"reverseMaxSpeed",-9);U(this,"leanAngle",0);this.group.position.set(t,0,e),this.group.add(this.tiltGroup),this.buildModel()}createWheelMesh(t,e){const n=new Mt,i=new Tt(.38,.38,.24,18);i.rotateZ(Math.PI/2);const o=new T(i,t);o.castShadow=!0,n.add(o);const r=new Tt(.22,.22,.26,14);r.rotateZ(Math.PI/2);const a=new T(r,e);n.add(a);const c=new Tt(.08,.08,.28,10);c.rotateZ(Math.PI/2);const l=new T(c,new N({color:3359061,metalness:.7,roughness:.3}));return n.add(l),n}buildModel(){const t=new N({color:16739098,roughness:.32,metalness:.08}),e=new N({color:1579035,roughness:.7}),n=new N({color:14870768,metalness:.85,roughness:.18}),i=new N({color:1120295,roughness:.85}),o=new N({color:9741240,metalness:.75,roughness:.25});this.rearWheelGroup=this.createWheelMesh(i,o),this.rearWheelGroup.position.set(0,.38,-.96),this.tiltGroup.add(this.rearWheelGroup),this.frontWheelGroup=this.createWheelMesh(i,o),this.frontWheelGroup.position.set(0,.38,.96),this.steerGroup.add(this.frontWheelGroup);const r=new Rs;r.moveTo(-1.25,.38),r.quadraticCurveTo(-1.3,.95,-.75,1.02),r.lineTo(-.18,.95),r.quadraticCurveTo(-.08,.42,.15,.4),r.lineTo(.68,.4),r.lineTo(.68,.28),r.lineTo(-1.12,.28),r.closePath();const a=new Wi(r,{depth:.62,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:3});a.rotateY(-Math.PI/2),a.translate(.31,0,0);const c=new T(a,t);c.castShadow=!0,this.tiltGroup.add(c);const l=new T(new O(.58,.06,.72),e);l.position.set(0,.42,.28),this.tiltGroup.add(l);const h=new T(new O(.54,.18,.78),e);h.position.set(0,1.06,-.36),h.castShadow=!0,this.tiltGroup.add(h);const u=new T(new O(.28,.14,.1),new N({color:15680580,emissive:14427686,emissiveIntensity:.9,roughness:.2}));u.position.set(0,.8,-1.32),this.tiltGroup.add(u),this.riderMount.position.set(0,.34,-.18),this.tiltGroup.add(this.riderMount),this.tiltGroup.add(this.steerGroup);const d=new Rs;d.moveTo(.42,.42),d.quadraticCurveTo(.92,.65,.82,1.38),d.lineTo(.64,1.42),d.quadraticCurveTo(.7,.75,.34,.48),d.closePath();const f=new Wi(d,{depth:.48,bevelEnabled:!0,bevelThickness:.07,bevelSize:.05,bevelSegments:3});f.rotateY(-Math.PI/2),f.translate(.24,0,0);const g=new T(f,t);g.castShadow=!0,this.steerGroup.add(g);const v=new T(new Tt(.46,.46,.28,16,1,!0,-Math.PI*.4,Math.PI*.8),t);v.rotation.z=Math.PI/2,v.rotation.y=Math.PI/2,v.position.set(0,.42,.96),v.castShadow=!0,this.steerGroup.add(v);const m=new T(new Tt(.055,.055,.72,10),n);m.position.set(0,1.24,.74),m.rotation.x=-.2,this.steerGroup.add(m);const p=new T(new Tt(.04,.04,.94,10),n);p.rotation.z=Math.PI/2,p.position.set(0,1.54,.66),this.steerGroup.add(p),[-.42,.42].forEach(w=>{const M=new T(new Tt(.052,.052,.18,10),e);M.rotation.z=Math.PI/2,M.position.set(w,1.54,.66),this.steerGroup.add(M)}),[-.44,.44].forEach(w=>{const M=new T(new Tt(.02,.02,.24,6),n);M.position.set(w,1.66,.66),this.steerGroup.add(M);const L=new T(new Tt(.09,.09,.04,12),n);L.rotation.x=Math.PI/2,L.position.set(w,1.78,.66),this.steerGroup.add(L)}),this.headlightBulbMat=new N({color:16710083,emissive:16638023,emissiveIntensity:.7});const y=new T(new Tt(.15,.15,.12,14),n);y.rotation.x=Math.PI/2,y.position.set(0,1.24,.88),this.steerGroup.add(y);const x=new T(new Tt(.12,.12,.13,14),this.headlightBulbMat);x.rotation.x=Math.PI/2,x.position.set(0,1.24,.89),this.steerGroup.add(x),this.headlight=new Dm(16776171,6,40,Math.PI/5,.4,1.4),this.headlight.position.set(0,1.25,.94);const _=new _e;_.position.set(0,.2,13),this.steerGroup.add(_),this.headlight.target=_,this.steerGroup.add(this.headlight);const P=Os.createKopernikLogoTexture(),b=new N({color:16739098,roughness:.45}),A=new N({map:P,roughness:.45}),R=[A,A,b,b,b,A];this.pizzaBoxMesh=new T(new O(.74,.56,.68),R),this.pizzaBoxMesh.position.set(0,1.32,-1.08),this.pizzaBoxMesh.castShadow=!0,this.tiltGroup.add(this.pizzaBoxMesh)}setNightMode(t){this.headlight.intensity=t?32:5,this.headlightBulbMat.emissiveIntensity=t?1.8:.6}updatePhysics(t,e,n,i,o,r=1){const a=this.maxSpeed*r;i?this.speed=oe.lerp(this.speed,0,t*4.5):e>0?this.speed=Math.min(a,this.speed+e*21*r*t):e<0?this.speed>.5?this.speed=Math.max(0,this.speed+e*28*t):this.speed=Math.max(this.reverseMaxSpeed,this.speed+e*12*t):(this.speed=oe.lerp(this.speed,0,t*1.9),Math.abs(this.speed)<.05&&(this.speed=0));const c=Math.min(1,Math.abs(this.speed)/4),l=this.speed>=-.1?1:-1,h=i?3.2:2.35;this.group.rotation.y+=n*h*c*l*t;const u=-n*.28*c;this.leanAngle=oe.lerp(this.leanAngle,u,t*10),this.tiltGroup.rotation.z=this.leanAngle;const d=Math.sin(this.group.rotation.y),f=Math.cos(this.group.rotation.y),g=this.group.position.x+d*this.speed*t,v=this.group.position.z+f*this.speed*t,m=o.resolveCollision(g,v,1.05);this.group.position.x=m.x,this.group.position.z=m.z,m.hit&&(this.speed*=.35);const p=this.speed*t/.38;return this.frontWheelGroup.rotation.x+=p,this.rearWheelGroup.rotation.x+=p,m.hit}}const Va=["Zile basma, kapıya 'Böhöhöyt' diye seslen.","Soğuk gelirse bozuşuruz aslanım!","Ketçap mayonezi bol koy, yoksa kapıyı açmam.","Sucuklar düşmesin, virajları yavaş al!","Bahşişi elden vereceğim, acele et.","Kopernik güneşi gibi sıcacık gelsin!","Apartman girişinde kedi var, korkma.","Extra acılı olsun, Recep abime selamlar!"],Ha=["Şakir Abi","Zeynep Hanım","Berkecan","Hüseyin Bakkal","Merve","Osman Usta","Fatma Teyze","Kaan"],Vm={"spot-police":{customerName:"Nöbetçi Komiser",note:"Gece nöbeti ekibine 4 büyük boy karışık, soğutmadan getirin.",bonusReward:40,bonusTip:25},"spot-kulliye-vip":{customerName:"Cumhurbaşkanlığı Külliyesi (VIP)",note:"Protokol misafirleri için özel taş fırın menü, tam vaktinde kapıda olsun.",isVip:!0,bonusReward:130,bonusTip:95},"spot-akasya":{customerName:"Nuri Baba & Şoförler",note:"Duraktaki şoförlere bol sucuklu sıcak pizza, çaylar demlendi.",bonusReward:30,bonusTip:20},"spot-kiraathane":{customerName:"Kıraathane Taraftar Grubu",note:"Derbi maçı devre arası için 5 kutu karışık, acil yetişsin.",bonusReward:45,bonusTip:30},"spot-construction":{customerName:"Şantiye Şefi",note:"Şantiye ekibine kavurmalı ekstra büyük boy.",bonusReward:35,bonusTip:20}},Hm=5;class Wm{constructor(t,e,n){U(this,"availableOrders",[]);U(this,"activeOrder",null);U(this,"stage","idle");U(this,"timeLeft",0);U(this,"earnings",0);U(this,"deliveredCount",0);U(this,"missionNumber",1);U(this,"tipMultiplier",1);U(this,"deliveryBeacon",new Mt);U(this,"deliveryRing");U(this,"orderCounter",1);this.city=e,this.callbacks=n,this.buildDeliveryBeacon(t),this.refreshOrders()}buildDeliveryBeacon(t){const e=new Cn(2.1,2.7,32);e.rotateX(-Math.PI/2);const n=new Re({color:4906624,side:me,transparent:!0,opacity:.9});this.deliveryRing=new T(e,n),this.deliveryRing.position.y=.08,this.deliveryBeacon.add(this.deliveryRing);const i=new Tt(1.4,2,26,20,1,!0),o=new Re({color:2278750,transparent:!0,opacity:.22,side:me,depthWrite:!1}),r=new T(i,o);r.position.y=13,this.deliveryBeacon.add(r);const a=new Tt(.45,.7,28,16,1,!0),c=new Re({color:16436245,transparent:!0,opacity:.35,side:me,depthWrite:!1}),l=new T(a,c);l.position.y=14,this.deliveryBeacon.add(l),this.deliveryBeacon.visible=!1,t.add(this.deliveryBeacon)}createOrderForSpot(t){const e=Math.hypot(t.x-this.city.pickupPosition.x,t.z-this.city.pickupPosition.z),n=Vm[t.id],i=Math.round(90+e*.65)+((n==null?void 0:n.bonusReward)??0),o=Math.round(35+e/300*35)+((n==null?void 0:n.bonusTip)??0),r=Math.max(55,Math.round(55+e*.42)),a=this.orderCounter++;return{id:`${n!=null&&n.isVip?"vip":"ord"}-${a}`,customerName:n?n.customerName:Ha[a%Ha.length],spot:t,baseReward:i,maxTip:o,timeLimit:r,note:n?n.note:Va[(a*3+Math.floor(Math.random()*5))%Va.length],isVip:n==null?void 0:n.isVip}}fillOrderPool(){const t=this.city.deliverySpots;if(t.length===0)return;const e=t.find(o=>o.id==="spot-kulliye-vip"),n=t.find(o=>o.id==="spot-police");for(;this.availableOrders.length<Hm;){const o=new Set(this.availableOrders.map(a=>a.spot.id));let r;if(e&&!o.has(e.id)&&Math.random()<.35)r=e;else{const a=t.filter(l=>!o.has(l.id)),c=a.length>0?a:t;r=c[Math.floor(Math.random()*c.length)]}this.availableOrders.push(this.createOrderForSpot(r))}if(!this.availableOrders.some(o=>o.spot.id==="spot-kulliye-vip"||o.spot.id==="spot-police")&&(e||n)){const o=e&&(Math.random()<.7||!n)?e:n;this.availableOrders[this.availableOrders.length-1]=this.createOrderForSpot(o)}}refreshOrders(){this.availableOrders=[],this.fillOrderPool(),this.callbacks.onOrdersUpdated()}removeAndReplenishOrder(t){this.availableOrders=this.availableOrders.filter(e=>e.id!==t),this.fillOrderPool(),this.callbacks.onOrdersUpdated()}eatActiveOrderPizza(){return this.stage!=="deliver"||!this.activeOrder||this.activeOrder.isPizzaEaten?null:(this.activeOrder.isPizzaEaten=!0,this.callbacks.onToast("😋 Pizzayı yedin! Boş kutuyu adrese götür (Dikkat et)..."),this.callbacks.onOrdersUpdated(),this.activeOrder)}acceptOrder(t){if(this.stage!=="idle")return this.callbacks.onToast("Önce elindeki aktif siparişi tamamla!"),!1;const e=this.availableOrders.find(n=>n.id===t);return e?(this.activeOrder=e,this.stage="pickup",this.timeLeft=e.timeLimit,this.deliveryBeacon.visible=!1,this.callbacks.onToast("Sipariş kabul edildi! Kopernik Pizza dükkânına gidip pizzayı al.",!1),this.callbacks.onOrdersUpdated(),!0):!1}getTargetPosition(){return this.stage==="pickup"?this.city.pickupPosition:this.stage==="deliver"&&this.activeOrder?new D(this.activeOrder.spot.x,0,this.activeOrder.spot.z):null}update(t,e,n){if(this.stage==="idle"||!this.activeOrder){this.deliveryBeacon.visible=!1;return}if(this.timeLeft=Math.max(0,this.timeLeft-t),this.stage==="pickup")Math.hypot(n.x-this.city.pickupPosition.x,n.z-this.city.pickupPosition.z)<3.4&&(this.stage="deliver",this.deliveryBeacon.position.set(this.activeOrder.spot.x,0,this.activeOrder.spot.z),this.deliveryBeacon.visible=!0,this.callbacks.onToast("Sıcak Pizza Alındı! Motorun arkasındaki kutuya yerleşti.",!0),this.callbacks.onPickup());else if(this.stage==="deliver"){this.deliveryBeacon.visible=!0;const i=1+Math.sin(e*5)*.08;if(this.deliveryRing.scale.set(i,1,i),Math.hypot(n.x-this.activeOrder.spot.x,n.z-this.activeOrder.spot.z)<3.4){if(this.activeOrder.isPizzaEaten){const u=this.activeOrder;this.activeOrder=null,this.stage="idle",this.deliveryBeacon.visible=!1,this.removeAndReplenishOrder(u.id),this.callbacks.onCaughtWithEmptyBox(u);return}const r=this.timeLeft/this.activeOrder.timeLimit,a=this.timeLeft>0?Math.round(this.activeOrder.maxTip*Math.max(.25,r)):0,c=Math.round(a*this.tipMultiplier),l=this.activeOrder.baseReward+c;this.earnings+=l,this.deliveredCount+=1,this.missionNumber+=1,this.callbacks.onToast(`Teslimat Tamamlandı! +${this.activeOrder.baseReward} ₺`+(c>0?` (+${c} ₺ Hız Bahşişi!)`:" (Süre doldu, bahşiş yok)"),!0);const h=this.activeOrder;this.activeOrder=null,this.stage="idle",this.deliveryBeacon.visible=!1,this.removeAndReplenishOrder(h.id),this.callbacks.onComplete(h)}}}}const Wa=[{skinColor:"#e4b496",hairColor:1976635,shirtColor:"#f8fafc",accentColor:"#334155",pantsColor:1976635,shoeColor:988970,style:"vest",headwear:"hair_parted",hasMustache:!0,hasBeard:!1},{skinColor:"#eac0a6",hairColor:8138002,shirtColor:"#be123c",accentColor:"#ffffff",pantsColor:4982041,shoeColor:4528643,style:"apron",headwear:"headscarf",hasMustache:!1,hasBeard:!1},{skinColor:"#dfb091",hairColor:2565930,shirtColor:"#2563eb",accentColor:"#facc15",pantsColor:1920728,shoeColor:16317180,style:"tracksuit",headwear:"cap",hasMustache:!1,hasBeard:!1},{skinColor:"#d9a484",hairColor:4674921,shirtColor:"#e2e8f0",accentColor:"#78350f",pantsColor:2696484,shoeColor:1841431,style:"jacket",headwear:"short_beard",hasMustache:!0,hasBeard:!0},{skinColor:"#edd0bd",hairColor:4528643,shirtColor:"#0f766e",accentColor:"#fef08a",pantsColor:988970,shoeColor:8330525,style:"blazer",headwear:"bob",hasMustache:!1,hasBeard:!1}];function Xm(s,t){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle=s,n.fillRect(0,0,256,256),n.fillStyle="rgba(220, 38, 38, 0.24)",n.beginPath(),n.arc(72,152,22,0,Math.PI*2),n.arc(184,152,22,0,Math.PI*2),n.fill(),n.strokeStyle="#1f2937",n.lineWidth=10,n.lineCap="round",n.beginPath(),n.moveTo(58,86),n.lineTo(108,108),n.moveTo(198,86),n.lineTo(148,108),n.stroke(),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(86,118,18,12,0,0,Math.PI*2),n.ellipse(170,118,18,12,0,0,Math.PI*2),n.fill(),n.fillStyle="#111827",n.beginPath(),n.arc(88,118,7.5,0,Math.PI*2),n.arc(168,118,7.5,0,Math.PI*2),n.fill(),n.fillStyle="rgba(140, 72, 48, 0.45)",n.beginPath(),n.moveTo(128,120),n.lineTo(116,152),n.lineTo(140,152),n.closePath(),n.fill(),t&&(n.fillStyle="#1e293b",n.beginPath(),n.ellipse(128,166,32,9,0,0,Math.PI*2),n.fill()),n.fillStyle="#7f1d1d",n.beginPath(),n.ellipse(128,192,26,18,0,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.fillRect(108,178,40,7),n.fillStyle="#ef4444",n.beginPath(),n.ellipse(128,200,14,7,0,0,Math.PI*2),n.fill();const i=new ve(e);return i.colorSpace=te,i}function qm(s){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");if(e.fillStyle=s.shirtColor,e.fillRect(0,0,256,256),s.style==="vest"){e.fillStyle=s.accentColor,e.fillRect(0,40,96,216),e.fillRect(160,40,96,216),e.fillStyle="#cbd5e1",e.fillRect(124,36,8,220),e.fillStyle="#0f172a";for(let i=70;i<220;i+=36)e.beginPath(),e.arc(128,i,4,0,Math.PI*2),e.fill()}else s.style==="apron"?(e.fillStyle=s.accentColor,e.fillRect(46,56,164,200),e.strokeStyle="#e11d48",e.lineWidth=4,e.strokeRect(52,62,152,188),e.fillStyle="#fda4af",e.fillRect(88,130,80,56)):s.style==="tracksuit"?(e.fillStyle=s.accentColor,e.fillRect(20,0,14,256),e.fillRect(222,0,14,256),e.fillStyle="#ffffff",e.fillRect(125,24,6,232)):s.style==="jacket"?(e.fillStyle=s.accentColor,e.fillRect(0,0,88,256),e.fillRect(168,0,88,256),e.fillStyle="#1e293b",e.fillRect(88,0,6,256),e.fillRect(162,0,6,256)):(e.fillStyle=s.shirtColor,e.fillRect(0,0,256,256),e.fillStyle=s.accentColor,e.fillRect(112,24,32,85),e.fillStyle="#f8fafc",e.fillRect(172,92,28,12));const n=new ve(t);return n.colorSpace=te,n}function Ym(s){const t=Math.floor(Math.random()*Wa.length),e=Wa[t],n=new Mt,i=new Mt;n.add(i);const o=new N({color:e.skinColor,roughness:.72}),r=new N({map:Xm(e.skinColor,e.hasMustache),roughness:.65}),a=new N({map:qm(e),roughness:.78}),c=new N({color:(e.style==="jacket"||e.style==="apron",e.shirtColor),roughness:.78}),l=new N({color:e.pantsColor,roughness:.85}),h=new N({color:e.shoeColor,roughness:.6}),u=new N({color:e.hairColor,roughness:.85});[-.14,.14].forEach(x=>{const _=new T(new O(.22,.74,.24),l);_.position.set(x,.44,0),_.castShadow=!0;const P=new T(new O(.23,.13,.34),h);P.position.set(x,.065,.05),P.castShadow=!0,i.add(_,P)});const d=new T(new O(.58,.74,.34),a);d.position.y=1.16,d.castShadow=!0,i.add(d);const f=new T(new Tt(.14,.17,.12,10),new N({color:16317180,roughness:.7}));f.position.y=1.54,i.add(f);const g=new Mt;g.position.set(0,1.76,0);const v=new T(new O(.38,.4,.38),[o,o,o,o,r,o]);if(v.castShadow=!0,g.add(v),e.headwear==="headscarf"){const x=new N({color:16007006,roughness:.75}),_=new T(new O(.42,.28,.42),x);_.position.set(0,.11,-.02);const P=new T(new O(.42,.26,.14),x);P.position.set(0,-.08,-.16),g.add(_,P)}else if(e.headwear==="cap"){const x=new N({color:1920728,roughness:.65}),_=new T(new O(.4,.16,.4),x);_.position.set(0,.18,0);const P=new T(new O(.38,.05,.22),x);P.position.set(0,.12,.25),g.add(_,P)}else if(e.headwear==="bob"){const x=new T(new O(.42,.14,.42),u);x.position.set(0,.19,0);const _=new T(new O(.42,.36,.14),u);_.position.set(0,0,-.16),g.add(x,_)}else{const x=new T(new O(.4,.12,.4),u);x.position.set(0,.19,-.01),g.add(x)}if(e.hasBeard){const x=new T(new O(.36,.12,.16),u);x.position.set(0,-.16,.14),g.add(x)}i.add(g);const m=x=>{const _=new Mt;_.position.set(x*.37,1.44,0);const P=new T(new O(.16,.34,.16),c);P.position.y=-.15,P.castShadow=!0,_.add(P);const b=new Mt;b.position.set(0,-.32,0),_.add(b);const A=new T(new O(.14,.3,.14),o);A.position.y=-.15,A.castShadow=!0;const R=new T(new Ae(.09,8,8),o);return R.position.y=-.31,b.add(A,R),i.add(_),{shoulderPivot:_,elbowPivot:b}},p=m(-1),y=m(1);return{group:n,torsoPivot:i,headGroup:g,leftShoulderPivot:p.shoulderPivot,leftElbowPivot:p.elbowPivot,rightShoulderPivot:y.shoulderPivot,rightElbowPivot:y.elbowPivot}}const En=[[120,-120],[0,-120],[-120,-120],[-120,0],[0,0],[110,0]],Xa=[.25,.65,1.05,1.45,1.85];class Km{constructor(t,e,n,i,o){U(this,"isChaosActive",!1);U(this,"chaosTimeLeft",0);U(this,"chaosKind","police");U(this,"chaosGraceTimer",0);U(this,"chaosSfxTimer",0);U(this,"chasers",[]);U(this,"impactSparks",[]);U(this,"confetti",[]);U(this,"isBeatdownActive",!1);U(this,"beatdownTimer",0);U(this,"beatdownHitIndex",0);U(this,"beatdownGroanPlayed",!1);U(this,"beatdownCustomer",null);U(this,"beatdownOrder",null);U(this,"beatdownContactPos",new D);U(this,"onBeatdownHitCb",null);U(this,"onBeatdownEndCb",null);U(this,"isRaceActive",!1);U(this,"playerRaceCp",0);U(this,"totalCheckpoints",En.length);U(this,"sinanRaceCp",0);U(this,"sinanTaxi",null);U(this,"sinanWheels",[]);U(this,"checkpointBeacon",new Mt);U(this,"checkpointRing");this.scene=t,this.city=e,this.sound=n,this.onToast=i,this.onRaceEnd=o,this.buildRaceCheckpointBeacon()}buildRaceCheckpointBeacon(){const t=new Cn(2.8,3.6,32);t.rotateX(-Math.PI/2),this.checkpointRing=new T(t,new Re({color:16436245,side:me,transparent:!0,opacity:.92})),this.checkpointRing.position.y=.12,this.checkpointBeacon.add(this.checkpointRing);const e=new T(new Tt(1.8,2.5,22,18,1,!0),new Re({color:16436245,transparent:!0,opacity:.24,side:me,depthWrite:!1}));e.position.y=11,this.checkpointBeacon.add(e),this.checkpointBeacon.visible=!1,this.scene.add(this.checkpointBeacon)}startBeatdownSequence(t,e,n,i){if(this.isBeatdownActive)return;this.isBeatdownActive=!0,this.beatdownTimer=0,this.beatdownHitIndex=0,this.beatdownGroanPlayed=!1,this.beatdownOrder=t,this.onBeatdownHitCb=n,this.onBeatdownEndCb=i;const o=Ym(),r=Math.sin(e.rotation.y),a=Math.cos(e.rotation.y),c=e.position.x+r*1.25,l=e.position.z+a*1.25;o.group.position.set(c,0,l),o.group.lookAt(e.position.x,0,e.position.z),this.scene.add(o.group),this.beatdownCustomer=o,this.beatdownContactPos.set((e.position.x+c)*.5,1.45,(e.position.z+l)*.5),this.onToast(`😡 ${t.customerName} boş kutuyu görünce çıldırdı! (0 ₺)`,!1)}spawnImpactLines(t){const e=[16707722,16777215,16486972];for(let n=0;n<8;n++){const i=new Re({color:e[n%e.length],transparent:!0,opacity:1}),o=new T(new O(.032,.34,.032),i);o.position.copy(t);const r=n/8*Math.PI*2+Math.random()*.35,a=(Math.random()-.5)*1.2,c=new D(Math.cos(r)*Math.cos(a),Math.sin(a)+.15,Math.sin(r)*Math.cos(a)).normalize();o.quaternion.setFromUnitVectors(new D(0,1,0),c),this.scene.add(o),this.impactSparks.push({mesh:o,vel:c.multiplyScalar(4.2),life:.2,maxLife:.2})}}startVehicleChaseForOrder(t,e){const n=t.spot.id;n!=="spot-police"&&n!=="spot-kulliye-vip"&&n!=="spot-akasya"||(this.clearChasers(),this.isChaosActive=!0,this.chaosTimeLeft=25,this.chaosGraceTimer=6,this.chaosSfxTimer=.2,n==="spot-police"?(this.chaosKind="police",this.sound.playPoliceSiren(),this.onToast("📻 TELSİZ ANONSU: Polis ekibinin pizzasını yiyen kurye kaçıyor!"),this.spawnChaseVehicles("police",2,e)):n==="spot-kulliye-vip"?(this.chaosKind="vip",this.sound.playPoliceSiren(),this.onToast("🚨 KÜLLİYE VIP ALARM! Çakarlı siyah Passat konvoyu peşine düştü!"),this.spawnChaseVehicles("vip",2,e)):(this.chaosKind="taxi",this.sound.playTaxiHornChorus(),this.onToast("🚕 AKASYA DURAĞI KARIŞTI! Taksiciler kornalarla peşine takıldı!"),this.spawnChaseVehicles("taxi",3,e)))}spawnChaseVehicles(t,e,n){for(let i=0;i<e;i++){const o=i/e*Math.PI*2+.6,r=26+i*7,a=oe.clamp(n.x+Math.cos(o)*r,-330,330),c=oe.clamp(n.z+Math.sin(o)*r,-330,270);let l,h,u,d;if(t==="police"){const f=this.city.createDetailedVehicle("sedan",16317180);l=f.group,h=f.wheels;const g=new T(new O(2.14,.22,4.44),new N({color:1920728}));g.position.y=.75,u=new N({color:15680580,emissive:15680580,emissiveIntensity:1.5}),d=new N({color:3900150,emissive:3900150,emissiveIntensity:.2});const v=new T(new O(.45,.18,.3),u);v.position.set(-.32,1.84,-.1);const m=new T(new O(.45,.18,.3),d);m.position.set(.32,1.84,-.1),l.add(g,v,m)}else if(t==="vip"){const f=this.city.createDetailedVehicle("sedan",592139);l=f.group,h=f.wheels,u=new N({color:15680580,emissive:15680580,emissiveIntensity:1.5}),d=new N({color:3900150,emissive:3900150,emissiveIntensity:.2});const g=new T(new O(.2,.1,.08),u);g.position.set(-.35,.7,2.25);const v=new T(new O(.2,.1,.08),d);v.position.set(.35,.7,2.25),l.add(g,v)}else{const f=this.city.createDetailedVehicle("taxi");l=f.group,h=f.wheels}l.position.set(a,0,c),this.scene.add(l),this.chasers.push({group:l,wheels:h,speed:t==="vip"?21:t==="police"?20:18.5,kind:t,angleOffset:(i-(e-1)/2)*.65,beaconRed:u,beaconBlue:d})}}clearChasers(){for(const t of this.chasers)this.scene.remove(t.group);this.chasers=[]}startStreetRace(){if(this.isRaceActive||this.isChaosActive||this.isBeatdownActive)return;this.isRaceActive=!0,this.playerRaceCp=0,this.sinanRaceCp=0;const t=this.city.createDetailedVehicle("taxi");this.sinanTaxi=t.group,this.sinanWheels=t.wheels,this.sinanTaxi.position.set(123,0,0),this.sinanTaxi.rotation.y=Math.PI,this.scene.add(this.sinanTaxi);const[e,n]=En[0];this.checkpointBeacon.position.set(e,0,n),this.checkpointBeacon.visible=!0,this.sound.playHorn(),this.sound.playRaceCheckpoint(!1),this.onToast("🏁 SİNAN'LA YARIŞ BAŞLADI! 6 ışıklı kontrol noktasını ilk geç, +350 ₺ kap!",!0)}spawnDerbyConfetti(t){const e=[14427686,16436245,2450411,16777215,2278750];for(let n=0;n<42;n++){const i=new Re({color:e[n%e.length],side:me}),o=new T(new Se(.24,.14),i);o.position.copy(t),this.scene.add(o);const r=Math.random()*Math.PI*2,a=2.5+Math.random()*5.5;this.confetti.push({mesh:o,vel:new D(Math.cos(r)*a,5+Math.random()*6,Math.sin(r)*a),rotVel:new D(Math.random()*8,Math.random()*8,Math.random()*8),life:3.2})}}update(t,e,n){for(let i=this.impactSparks.length-1;i>=0;i--){const o=this.impactSparks[i];o.life-=t,o.mesh.position.addScaledVector(o.vel,t);const r=Math.max(0,o.life/o.maxLife);o.mesh.material.opacity=r,o.mesh.scale.set(1,.5+r*.7,1),o.life<=0&&(this.scene.remove(o.mesh),this.impactSparks.splice(i,1))}if(this.isBeatdownActive&&this.beatdownCustomer){this.beatdownTimer+=t;const i=this.beatdownTimer,o=Math.sin(i*16),r=o>0,a=this.beatdownCustomer;if(a.rightShoulderPivot.rotation.x=r?-.4:-1.85+Math.cos(i*16)*.4,a.rightShoulderPivot.rotation.z=r?.1:-.45,a.rightElbowPivot.rotation.x=r?-.3:-.95,a.leftShoulderPivot.rotation.x=r?-1.85-Math.cos(i*16)*.4:-.4,a.leftShoulderPivot.rotation.z=r?.45:-.1,a.leftElbowPivot.rotation.x=r?-.95:-.3,a.torsoPivot.rotation.y=o*.35,this.beatdownHitIndex<Xa.length&&i>=Xa[this.beatdownHitIndex]&&(this.beatdownHitIndex++,this.sound.playSlapPunch(),this.spawnImpactLines(this.beatdownContactPos),this.onBeatdownHitCb&&this.onBeatdownHitCb()),!this.beatdownGroanPlayed&&i>=1.5&&(this.beatdownGroanPlayed=!0,this.sound.playKnockdownGroan()),i>=2.5){this.isBeatdownActive=!1,this.scene.remove(this.beatdownCustomer.group),this.beatdownCustomer=null;const c=this.beatdownOrder;this.beatdownOrder=null,this.onBeatdownEndCb&&this.onBeatdownEndCb(),c&&this.startVehicleChaseForOrder(c,n)}}for(let i=this.confetti.length-1;i>=0;i--){const o=this.confetti[i];o.life-=t,o.vel.y-=11*t,o.mesh.position.addScaledVector(o.vel,t),o.mesh.rotation.x+=o.rotVel.x*t,o.mesh.rotation.y+=o.rotVel.y*t,o.mesh.rotation.z+=o.rotVel.z*t,(o.life<=0||o.mesh.position.y<.05)&&(this.scene.remove(o.mesh),this.confetti.splice(i,1))}if(this.isChaosActive){this.chaosTimeLeft=Math.max(0,this.chaosTimeLeft-t),this.chaosGraceTimer=Math.max(0,this.chaosGraceTimer-t),this.chaosSfxTimer-=t,this.chaosSfxTimer<=0&&(this.chaosKind==="police"||this.chaosKind==="vip"?(this.sound.playPoliceSiren(),this.chaosSfxTimer=2.4):(this.sound.playTaxiHornChorus(),this.chaosSfxTimer=2.8));let i=1/0;for(const o of this.chasers){const r=n.x+Math.sin(e*.8+o.angleOffset)*4.5,a=n.z+Math.cos(e*.8+o.angleOffset)*4.5,c=r-o.group.position.x,l=a-o.group.position.z,h=Math.hypot(c,l);if(i=Math.min(i,n.distanceTo(o.group.position)),h>2.2){const u=Math.min(h,o.speed*t),d=o.group.position.x+c/h*u,f=o.group.position.z+l/h*u,g=this.city.resolveCollision(d,f,1.4);o.group.position.x=g.x,o.group.position.z=g.z,o.group.rotation.y=Math.atan2(c,l);for(const v of o.wheels)v.rotation.x+=o.speed*t/.4}if(o.beaconRed&&o.beaconBlue){const u=Math.floor(e*9)%2===0;o.beaconRed.emissiveIntensity=u?2.2:.15,o.beaconBlue.emissiveIntensity=u?.15:2.2}}this.chaosTimeLeft<=0&&(i>16||this.chaosGraceTimer<=0)&&(this.isChaosActive=!1,this.clearChasers(),this.onToast("😌 Ortalık sakinleşti! Tekrar sipariş alabilirsin.",!0))}if(this.isRaceActive&&this.sinanTaxi){const i=1+Math.sin(e*6)*.09;this.checkpointRing.scale.set(i,1,i);const[o,r]=En[this.playerRaceCp];if(Math.hypot(n.x-o,n.z-r)<7.5){if(this.playerRaceCp++,this.playerRaceCp>=En.length){this.finishRace(!0);return}const[f,g]=En[this.playerRaceCp];this.checkpointBeacon.position.set(f,0,g),this.sound.playRaceCheckpoint(!1),this.onToast(`🏁 Kontrol Noktası ${this.playerRaceCp}/${En.length}!`)}const[a,c]=En[this.sinanRaceCp],l=a-this.sinanTaxi.position.x,h=c-this.sinanTaxi.position.z,u=Math.hypot(l,h),d=21.5;if(u<4.5){if(this.sinanRaceCp++,this.sinanRaceCp>=En.length){this.finishRace(!1);return}}else{this.sinanTaxi.position.x+=l/u*d*t,this.sinanTaxi.position.z+=h/u*d*t,this.sinanTaxi.rotation.y=Math.atan2(l,h);for(const f of this.sinanWheels)f.rotation.x+=d*t/.4}}}finishRace(t){this.isRaceActive=!1,this.checkpointBeacon.visible=!1,this.sinanTaxi&&(this.scene.remove(this.sinanTaxi),this.sinanTaxi=null,this.sinanWheels=[]),this.onRaceEnd(t)}}const Zm=[{id:"slice",name:"Sıcak Dilim Pizza",price:40,fullnessGain:35,desc:"+35 Tokluk · 20 sn hızlı yürüme/koşma"},{id:"medium",name:"Kopernik Karışık Orta Boy",price:90,fullnessGain:100,desc:"%100 Tokluk · 40 sn +%15 motor hızı"},{id:"super",name:'Dev "Böhöhöyt" Süper Menü',price:180,fullnessGain:100,desc:"%100 Tokluk · 60 sn +%25 bahşiş & süper enerji"}];class $m{constructor(t,e,n,i,o,r,a){U(this,"hudRoot",document.getElementById("hud-root"));U(this,"photoBadge",document.getElementById("photo-mode-badge"));U(this,"earningsEl",document.getElementById("earnings-value"));U(this,"deliveredEl",document.getElementById("delivered-value"));U(this,"hungerPercentEl",document.getElementById("hunger-percent"));U(this,"hungerFillEl",document.getElementById("hunger-fill"));U(this,"buffLabelEl",document.getElementById("buff-label"));U(this,"missionTitleEl",document.getElementById("mission-title"));U(this,"missionDescEl",document.getElementById("mission-desc"));U(this,"missionTimerEl",document.getElementById("mission-timer"));U(this,"missionMetaEl",document.getElementById("mission-meta"));U(this,"timeBadge",document.getElementById("time-badge"));U(this,"qualityBadge",document.getElementById("quality-badge"));U(this,"soundBadge",document.getElementById("sound-badge"));U(this,"speedRow",document.getElementById("speedometer-row"));U(this,"speedValue",document.getElementById("speed-value"));U(this,"districtLabel",document.getElementById("district-label"));U(this,"controlsPanel",document.getElementById("controls-panel"));U(this,"interactionPrompt",document.getElementById("interaction-prompt"));U(this,"toastContainer",document.getElementById("toast-container"));U(this,"phoneOverlay",document.getElementById("phone-overlay"));U(this,"phoneOrdersList",document.getElementById("phone-orders-list"));U(this,"phoneSelfList",document.getElementById("phone-self-list"));U(this,"tabOrdersBtn",document.getElementById("tab-orders-btn"));U(this,"tabSelfBtn",document.getElementById("tab-self-btn"));U(this,"phoneCloseBtn",document.getElementById("phone-close-btn"));U(this,"bigMapOverlay",document.getElementById("bigmap-overlay"));U(this,"bigMapCanvas",document.getElementById("bigmap-canvas"));U(this,"clearPinBtn",document.getElementById("clear-pin-btn"));U(this,"closeBigMapBtn",document.getElementById("close-bigmap-btn"));U(this,"miniMapCanvas",document.getElementById("minimap-canvas"));U(this,"chaosBanner",document.getElementById("chaos-banner"));U(this,"chaosTimerEl",document.getElementById("chaos-timer"));U(this,"radarFlashEl",document.getElementById("radar-flash"));U(this,"raceHudEl",document.getElementById("race-hud"));U(this,"raceCpEl",document.getElementById("race-cp"));U(this,"startScreen",document.getElementById("start-screen"));U(this,"btnStartGame",document.getElementById("btn-start-game"));U(this,"btnToggleAbout",document.getElementById("btn-toggle-about"));U(this,"bentoAboutPanel",document.getElementById("bento-about-panel"));U(this,"pointerLockHint",document.getElementById("pointer-lock-hint"));U(this,"isPhoneOpen",!1);U(this,"isBigMapOpen",!1);U(this,"isPhotoMode",!1);U(this,"isChaosBlocked",!1);U(this,"customPin",null);U(this,"activePhoneTab","orders");U(this,"isNearShopForSelfOrder",!1);U(this,"staticMiniMapCanvas",null);U(this,"miniMapCacheHalf",500);this.city=t,this.missions=e,this.onPhoneToggleSound=n,this.onBuySelfPizza=i,this.onEatCustomerPizza=o,this.onStartGame=r,this.onPointerLockSync=a,this.btnStartGame.addEventListener("click",()=>{this.startScreen.classList.add("hidden"),this.isPhotoMode||this.hudRoot.classList.remove("photo-hidden"),this.onStartGame()}),this.btnToggleAbout.addEventListener("click",()=>{this.bentoAboutPanel.classList.toggle("hidden")}),this.phoneCloseBtn.addEventListener("click",()=>this.togglePhone(!1,!0)),this.tabOrdersBtn.addEventListener("click",()=>this.setPhoneTab("orders")),this.tabSelfBtn.addEventListener("click",()=>this.setPhoneTab("self")),this.closeBigMapBtn.addEventListener("click",()=>this.toggleBigMap(!1,!0)),this.clearPinBtn.addEventListener("click",()=>{this.customPin=null,this.showToast("Özel GPS pini temizlendi.")}),this.bigMapCanvas.addEventListener("click",c=>this.handleBigMapClick(c)),this.buildStaticMiniMapCache(),this.renderPhoneOrders(),this.renderSelfPizzaMenu()}buildStaticMiniMapCache(){const t=this.miniMapCacheHalf*2,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d");if(n){n.fillStyle="#0f172a",n.fillRect(0,0,t,t),n.translate(this.miniMapCacheHalf,this.miniMapCacheHalf),n.fillStyle="#0369a1",n.fillRect(-500,300,1e3,200),n.fillStyle="#334155";for(const i of this.city.roads)n.fillRect(i.x-i.width/2,i.z-i.depth/2,i.width,i.depth);for(const i of this.city.buildings)n.fillStyle=i.isShop?"#ff6b1a":"#64748b",n.fillRect(i.x-i.width/2,i.z-i.depth/2,i.width,i.depth);this.staticMiniMapCanvas=e}}setPhoneTab(t){this.activePhoneTab=t,this.tabOrdersBtn.classList.toggle("active",t==="orders"),this.tabSelfBtn.classList.toggle("active",t==="self"),this.phoneOrdersList.classList.toggle("hidden",t!=="orders"),this.phoneSelfList.classList.toggle("hidden",t!=="self"),t==="self"&&this.renderSelfPizzaMenu()}openPhoneOnSelfMenu(){this.setPhoneTab("self"),this.togglePhone(!0)}togglePhone(t,e=!1){const n=t!==void 0?t:!this.isPhoneOpen;n!==this.isPhoneOpen&&(this.isPhoneOpen=n,this.phoneOverlay.classList.toggle("closed",!this.isPhoneOpen),this.isPhoneOpen?(document.pointerLockElement&&document.exitPointerLock(),this.onPhoneToggleSound(),this.renderPhoneOrders(),this.renderSelfPizzaMenu(),this.isBigMapOpen&&this.toggleBigMap(!1)):this.isBigMapOpen||this.onPointerLockSync(e))}toggleBigMap(t,e=!1){const n=t!==void 0?t:!this.isBigMapOpen;n!==this.isBigMapOpen&&(this.isBigMapOpen=n,this.bigMapOverlay.classList.toggle("hidden",!this.isBigMapOpen),this.isBigMapOpen?(document.pointerLockElement&&document.exitPointerLock(),this.isPhoneOpen&&this.togglePhone(!1)):this.isPhoneOpen||this.onPointerLockSync(e))}setPointerLockHint(t){this.pointerLockHint.classList.toggle("hidden",!t)}toggleControlsCard(){this.controlsPanel.classList.toggle("hidden")}togglePhotoMode(){this.isPhotoMode=!this.isPhotoMode,this.hudRoot.classList.toggle("photo-hidden",this.isPhotoMode),this.photoBadge.classList.toggle("hidden",!this.isPhotoMode)}setDayNightBadge(t){this.timeBadge.textContent=t?"🌙 Gece":"☀️ Gündüz"}setQualityBadge(t){this.qualityBadge.textContent=`⚙️ ${t}`}setSoundBadge(t){this.soundBadge.textContent=t?"🔇 Sessiz":"🔊 Ses Açık"}setInteractionPrompt(t){t?(this.interactionPrompt.textContent=t,this.interactionPrompt.classList.remove("hidden")):this.interactionPrompt.classList.add("hidden")}showToast(t,e=!1){const n=document.createElement("div");n.className=`toast${e?" success":""}`,n.textContent=t,this.toastContainer.appendChild(n),setTimeout(()=>{n.remove()},3400)}setChaosState(t,e){this.isChaosBlocked=t,this.chaosBanner.classList.toggle("hidden",!t),t&&(this.chaosTimerEl.textContent=String(Math.ceil(e)))}triggerRadarFlash(){this.radarFlashEl.classList.add("active"),setTimeout(()=>{this.radarFlashEl.classList.remove("active")},220)}setRaceHud(t,e=0,n=6){this.raceHudEl.classList.toggle("hidden",!t),t&&(this.raceCpEl.textContent=`${e}/${n}`)}renderPhoneOrders(){if(this.phoneOrdersList.innerHTML="",this.missions.stage==="deliver"&&this.missions.activeOrder){const e=this.missions.activeOrder,n=document.createElement("div");n.className="order-card",n.style.borderColor="rgba(249, 115, 22, 0.7)",n.innerHTML=e.isPizzaEaten?`
        <div class="order-top">
          <span class="order-customer">⚠️ Boş Kutu Elde: ${e.customerName}</span>
        </div>
        <div class="order-address">📍 ${e.spot.buildingName} — Adrese git (Dikkat et!)</div>
      `:`
        <div class="order-top">
          <span class="order-customer">🔥 Elde Sıcak Pizza: ${e.customerName}</span>
        </div>
        <div class="order-address">📍 ${e.spot.buildingName}</div>
        <button class="btn-eat-customer">🍕 Müşterinin Pizzasını Ye! [X]</button>
      `;const i=n.querySelector("button");i&&i.addEventListener("click",()=>{this.onEatCustomerPizza()}),this.phoneOrdersList.appendChild(n)}const t=this.missions.stage!=="idle"||this.isChaosBlocked;for(const e of this.missions.availableOrders){const n=document.createElement("div");n.className="order-card",n.innerHTML=`
        <div class="order-top">
          <span class="order-customer">${e.isVip?"👑 ":""}${e.customerName}</span>
          <span class="order-reward">${e.baseReward} ₺ + ${e.maxTip} ₺ Bahşiş</span>
        </div>
        <div class="order-address">📍 ${e.spot.buildingName} (${e.spot.district})</div>
        <div class="order-note">"${e.note}"</div>
        <div class="order-footer">
          <span class="order-time">⏱️ ${e.timeLimit} sn</span>
          <button class="btn-accept-order" ${t?"disabled":""}>
            ${this.isChaosBlocked?"Ortalık Karışık!":this.missions.stage!=="idle"?"Aktif Görev Var":"Görevi Kabul Et"}
          </button>
        </div>
      `,n.querySelector("button").addEventListener("click",()=>{if(this.isChaosBlocked){this.showToast("Önce peşindekilerden kurtul!");return}this.missions.acceptOrder(e.id)&&this.togglePhone(!1,!0)}),this.phoneOrdersList.appendChild(n)}}renderSelfPizzaMenu(){if(this.phoneSelfList.innerHTML="",!this.isNearShopForSelfOrder){const t=document.createElement("div");t.className="order-note",t.textContent="Pizza satın almak için Kopernik Pizza dükkânının önüne veya içindeki tezgâha yaklaş!",this.phoneSelfList.appendChild(t)}for(const t of Zm){const e=this.missions.earnings>=t.price,n=this.isNearShopForSelfOrder&&e,i=document.createElement("div");i.className="order-card",i.innerHTML=`
        <div class="order-top">
          <span class="order-customer">${t.name}</span>
          <span class="order-reward">${t.price} ₺</span>
        </div>
        <div class="order-note">${t.desc}</div>
        <div class="order-footer">
          <span class="order-time">Mevcut: ${this.missions.earnings} ₺</span>
          <button class="btn-accept-order" ${n?"":"disabled"}>
            ${this.isNearShopForSelfOrder?e?"Satın Al & Ye":"Yetersiz Bakiye":"Dükkâna Yaklaş"}
          </button>
        </div>
      `,i.querySelector("button").addEventListener("click",()=>{this.onBuySelfPizza(t)}),this.phoneSelfList.appendChild(i)}}updateHUD(t,e,n,i,o,r,a){this.earningsEl.textContent=`${this.missions.earnings} ₺`,this.deliveredEl.textContent=`${this.missions.deliveredCount} 🍕`;const c=Math.max(0,Math.min(100,Math.round(r)));this.hungerPercentEl.textContent=`%${c}`,this.hungerFillEl.style.width=`${c}%`,this.hungerFillEl.classList.toggle("low",c<25),a?(this.buffLabelEl.textContent=a,this.buffLabelEl.classList.remove("hidden")):this.buffLabelEl.classList.add("hidden");const h=Math.hypot(t.x-this.city.shopPosition.x,t.z-this.city.shopPosition.z)<24;if(h!==this.isNearShopForSelfOrder&&(this.isNearShopForSelfOrder=h,this.isPhoneOpen&&this.activePhoneTab==="self"&&this.renderSelfPizzaMenu()),this.speedRow.classList.toggle("hidden",!i),i&&(this.speedValue.textContent=`${Math.round(Math.abs(o)*3.2)}`),this.districtLabel.textContent=`📍 ${this.city.getDistrictName(t.x,t.z)}`,this.missions.stage==="idle"||!this.missions.activeOrder)this.missionTitleEl.textContent="GÖREV YOK · TELEFONU AÇ",this.missionDescEl.innerHTML="Yeni sipariş almak için <kbd>1</kbd> tuşuna basıp Kopernik Kurye uygulamasını aç.",this.missionTimerEl.classList.add("hidden"),this.missionMetaEl.classList.add("hidden");else{const u=this.missions.activeOrder,d=Math.ceil(this.missions.timeLeft),f=String(Math.floor(d/60)).padStart(2,"0"),g=String(d%60).padStart(2,"0");this.missionTimerEl.textContent=`${f}:${g}`,this.missionTimerEl.classList.remove("hidden"),this.missions.stage==="pickup"?(this.missionTitleEl.textContent=`GÖREV ${this.missions.missionNumber} · PİZZAYI AL`,this.missionDescEl.textContent="Kopernik Pizza dükkânının önündeki sarı halkaya git ve sıcak pizzayı al."):u.isPizzaEaten?(this.missionTitleEl.textContent="⚠️ BOŞ KUTU · TESLİMAT",this.missionDescEl.textContent="⚠️ Siparişi Yedin! Boş kutuyu adrese götür (Dikkat et)"):(this.missionTitleEl.textContent=`GÖREV ${this.missions.missionNumber} · TESLİMAT`,this.missionDescEl.textContent=`${u.customerName} — ${u.spot.buildingName} (${u.spot.district}) adresine teslim et!`),this.missionMetaEl.textContent=`Not: "${u.note}"`,this.missionMetaEl.classList.remove("hidden")}this.drawMiniMap(t,e,n),this.isBigMapOpen&&this.drawBigMap(t,n)}drawMiniMap(t,e,n){const i=this.miniMapCanvas.getContext("2d"),o=this.miniMapCanvas.width,r=o/2,a=.65;if(i.clearRect(0,0,o,o),i.save(),i.beginPath(),i.arc(r,r,r,0,Math.PI*2),i.clip(),i.fillStyle="#0f172a",i.fillRect(0,0,o,o),i.save(),i.translate(r,r),i.rotate(e),this.staticMiniMapCanvas){const v=this.miniMapCacheHalf*2*a;i.drawImage(this.staticMiniMapCanvas,(-this.miniMapCacheHalf-t.x)*a,(-this.miniMapCacheHalf-t.z)*a,v,v)}const c=(n.x-t.x)*a,l=(n.z-t.z)*a;i.fillStyle="#fb923c",i.beginPath(),i.arc(c,l,4.5,0,Math.PI*2),i.fill();const h=this.missions.getTargetPosition();if(h){const v=(h.x-t.x)*a,m=(h.z-t.z)*a;i.fillStyle=this.missions.stage==="pickup"?"#facc15":"#4ade80",i.beginPath(),i.arc(v,m,6,0,Math.PI*2),i.fill()}if(this.customPin){const v=(this.customPin.x-t.x)*a,m=(this.customPin.z-t.z)*a;i.fillStyle="#f43f5e",i.beginPath(),i.arc(v,m,5.5,0,Math.PI*2),i.fill()}const u=(this.city.palacePosition.x-t.x)*a,d=(this.city.palacePosition.z-t.z)*a;i.fillStyle="#facc15",i.strokeStyle="#78350f",i.lineWidth=1.5,i.beginPath(),i.moveTo(u,d-6),i.lineTo(u+5,d),i.lineTo(u,d+6),i.lineTo(u-5,d),i.closePath(),i.fill(),i.stroke();const f=(this.city.akasyaPosition.x-t.x)*a,g=(this.city.akasyaPosition.z-t.z)*a;i.fillStyle="#facc15",i.strokeStyle="#0f172a",i.lineWidth=1.5,i.fillRect(f-5,g-3.5,10,7),i.strokeRect(f-5,g-3.5,10,7),i.fillStyle="#0f172a",i.font="bold 7px Segoe UI, sans-serif",i.textAlign="center",i.fillText("T",f,g+2.5),i.restore(),i.fillStyle="#38bdf8",i.beginPath(),i.moveTo(r,r-8),i.lineTo(r-6,r+6),i.lineTo(r,r+3),i.lineTo(r+6,r+6),i.closePath(),i.fill(),i.restore()}drawBigMap(t,e){const n=this.bigMapCanvas.getContext("2d"),i=this.bigMapCanvas.width,o=this.bigMapCanvas.height,r=this.city.worldHalfSize*2,a=Math.min(i/r,o/r)*.94,c=i/2,l=o/2;n.fillStyle="#0b1120",n.fillRect(0,0,i,o);const h=(R,w)=>[c+R*a,l+w*a],[u,d]=h(-this.city.worldHalfSize,300);n.fillStyle="#075985",n.fillRect(u,d,r*a,90*a),n.fillStyle="#1e293b";for(const R of this.city.roads){const[w,M]=h(R.x-R.width/2,R.z-R.depth/2);n.fillRect(w,M,R.width*a,R.depth*a)}for(const R of this.city.buildings){const[w,M]=h(R.x-R.width/2,R.z-R.depth/2);n.fillStyle=R.isShop?"#ff6b1a":"#475569",n.fillRect(w,M,R.width*a,R.depth*a),R.name&&(n.fillStyle="#cbd5e1",n.font="10px Segoe UI, sans-serif",n.fillText(R.name,w,M-3))}const[f,g]=h(this.city.pickupPosition.x,this.city.pickupPosition.z);n.fillStyle="#facc15",n.beginPath(),n.arc(f,g,7,0,Math.PI*2),n.fill();const[v,m]=h(this.city.palacePosition.x,this.city.palacePosition.z);n.fillStyle="#facc15",n.strokeStyle="#78350f",n.lineWidth=2,n.beginPath(),n.moveTo(v,m-9),n.lineTo(v+8,m),n.lineTo(v,m+9),n.lineTo(v-8,m),n.closePath(),n.fill(),n.stroke();const[p,y]=h(this.city.akasyaPosition.x,this.city.akasyaPosition.z);n.fillStyle="#facc15",n.strokeStyle="#0f172a",n.lineWidth=2,n.fillRect(p-8,y-5,16,10),n.strokeRect(p-8,y-5,16,10),n.fillStyle="#0f172a",n.font="bold 9px Segoe UI, sans-serif",n.textAlign="center",n.fillText("T",p,y+3);const[x,_]=h(e.x,e.z);n.fillStyle="#fb923c",n.beginPath(),n.arc(x,_,6,0,Math.PI*2),n.fill();const P=this.missions.getTargetPosition();if(P){const[R,w]=h(P.x,P.z);n.fillStyle="#4ade80",n.beginPath(),n.arc(R,w,8,0,Math.PI*2),n.fill()}if(this.customPin){const[R,w]=h(this.customPin.x,this.customPin.z);n.fillStyle="#f43f5e",n.beginPath(),n.arc(R,w,8,0,Math.PI*2),n.fill()}const[b,A]=h(t.x,t.z);n.fillStyle="#38bdf8",n.beginPath(),n.arc(b,A,7,0,Math.PI*2),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=2,n.stroke()}handleBigMapClick(t){const e=this.bigMapCanvas.getBoundingClientRect(),n=(t.clientX-e.left)/e.width*this.bigMapCanvas.width,i=(t.clientY-e.top)/e.height*this.bigMapCanvas.height,o=this.bigMapCanvas.width,r=this.bigMapCanvas.height,a=this.city.worldHalfSize*2,c=Math.min(o/a,r/a)*.94,l=oe.clamp((n-o/2)/c,-this.city.worldHalfSize,this.city.worldHalfSize),h=oe.clamp((i-r/2)/c,-this.city.worldHalfSize,this.city.worldHalfSize);this.customPin=new D(l,0,h),this.showToast("Özel GPS pini bırakıldı! 3D yön okunu takip et.")}}class Jm{constructor(){U(this,"ctx",null);U(this,"engineOsc",null);U(this,"engineGain",null);U(this,"muted",!1);U(this,"stepTimer",0)}ensureContext(){if(this.muted)return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}unlock(){this.ensureContext()}toggleMute(){return this.muted=!this.muted,this.muted&&this.engineGain&&this.ctx&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05),this.muted}updateEngine(t,e){if(this.muted||!t){this.engineGain&&this.ctx&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.06);return}const n=this.ensureContext();if(!n)return;if(!this.engineOsc||!this.engineGain){this.engineOsc=n.createOscillator(),this.engineOsc.type="sawtooth";const a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=320,this.engineGain=n.createGain(),this.engineGain.gain.value=0,this.engineOsc.connect(a),a.connect(this.engineGain),this.engineGain.connect(n.destination),this.engineOsc.start()}const i=Math.abs(e),o=52+i*4.8,r=.03+Math.min(.06,i*.0022);this.engineOsc.frequency.setTargetAtTime(o,n.currentTime,.06),this.engineGain.gain.setTargetAtTime(r,n.currentTime,.06)}playHorn(){const t=this.ensureContext();if(!t)return;const e=t.currentTime;[340,425].forEach(n=>{const i=t.createOscillator(),o=t.createGain();i.type="triangle",i.frequency.setValueAtTime(n,e),o.gain.setValueAtTime(.11,e),o.gain.exponentialRampToValueAtTime(.001,e+.28),i.connect(o),o.connect(t.destination),i.start(e),i.stop(e+.29)})}playPhoneChime(){const t=this.ensureContext();if(!t)return;const e=t.currentTime;[587.33,783.99,1046.5].forEach((i,o)=>{const r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.setValueAtTime(i,e+o*.07),a.gain.setValueAtTime(.08,e+o*.07),a.gain.exponentialRampToValueAtTime(.001,e+o*.07+.22),r.connect(a),a.connect(t.destination),r.start(e+o*.07),r.stop(e+o*.07+.24)})}playPickup(){const t=this.ensureContext();if(!t)return;const e=t.currentTime;[523.25,659.25].forEach((n,i)=>{const o=t.createOscillator(),r=t.createGain();o.type="triangle",o.frequency.setValueAtTime(n,e+i*.09),r.gain.setValueAtTime(.1,e+i*.09),r.gain.exponentialRampToValueAtTime(.001,e+i*.09+.25),o.connect(r),r.connect(t.destination),o.start(e+i*.09),o.stop(e+i*.09+.26)})}playMissionComplete(){const t=this.ensureContext();if(!t)return;const e=t.currentTime;[523.25,659.25,783.99,1046.5].forEach((i,o)=>{const r=t.createOscillator(),a=t.createGain();r.type="triangle",r.frequency.setValueAtTime(i,e+o*.08),a.gain.setValueAtTime(.11,e+o*.08),a.gain.exponentialRampToValueAtTime(.001,e+o*.08+.35),r.connect(a),a.connect(t.destination),r.start(e+o*.08),r.stop(e+o*.08+.36)})}updateFootsteps(t,e,n){if(!e||this.muted){this.stepTimer=0;return}const i=n?.26:.38;this.stepTimer+=t,this.stepTimer>=i&&(this.stepTimer=0,this.playFootstep())}playFootstep(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(115,e),n.frequency.exponentialRampToValueAtTime(48,e+.06),i.gain.setValueAtTime(.05,e),i.gain.exponentialRampToValueAtTime(.001,e+.07),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.08)}playStomachRumble(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createOscillator(),o=t.createGain(),r=t.createGain();n.type="sawtooth",n.frequency.setValueAtTime(72,e),n.frequency.linearRampToValueAtTime(52,e+.55),i.type="sine",i.frequency.setValueAtTime(14,e),o.gain.setValueAtTime(16,e),i.connect(o),o.connect(n.frequency);const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=180,r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.11,e+.12),r.gain.exponentialRampToValueAtTime(.001,e+.65),n.connect(a),a.connect(r),r.connect(t.destination),i.start(e),n.start(e),i.stop(e+.66),n.stop(e+.66)}playBiteChew(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(240+Math.random()*60,e),n.frequency.exponentialRampToValueAtTime(95,e+.09),i.gain.setValueAtTime(.09,e),i.gain.exponentialRampToValueAtTime(.001,e+.1),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.11)}playSatisfiedBurp(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createBiquadFilter(),o=t.createGain();n.type="sawtooth",n.frequency.setValueAtTime(118,e),n.frequency.exponentialRampToValueAtTime(58,e+.45),i.type="bandpass",i.frequency.setValueAtTime(260,e),i.Q.value=2.5,o.gain.setValueAtTime(.01,e),o.gain.linearRampToValueAtTime(.13,e+.08),o.gain.exponentialRampToValueAtTime(.001,e+.48),n.connect(i),i.connect(o),o.connect(t.destination),n.start(e),n.stop(e+.5)}playSlapPunch(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,i=Math.floor(t.sampleRate*.095),o=t.createBuffer(1,i,t.sampleRate),r=o.getChannelData(0);for(let d=0;d<i;d++)r[d]=(Math.random()*2-1)*(1-d/i);const a=t.createBufferSource();a.buffer=o;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(2400,e),c.frequency.exponentialRampToValueAtTime(650,e+.085),c.Q.value=1.6;const l=t.createGain();l.gain.setValueAtTime(.001,e),l.gain.linearRampToValueAtTime(.28,e+.005),l.gain.exponentialRampToValueAtTime(.001,e+.09),a.connect(c),c.connect(l),l.connect(t.destination),a.start(e);const h=t.createOscillator(),u=t.createGain();h.type="triangle",h.frequency.setValueAtTime(150,e),h.frequency.exponentialRampToValueAtTime(42,e+.11),u.gain.setValueAtTime(.001,e),u.gain.linearRampToValueAtTime(.26,e+.004),u.gain.exponentialRampToValueAtTime(.001,e+.12),h.connect(u),u.connect(t.destination),h.start(e),h.stop(e+.13)}playKnockdownGroan(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(110,e),n.frequency.exponentialRampToValueAtTime(32,e+.18),i.gain.setValueAtTime(.22,e),i.gain.exponentialRampToValueAtTime(.001,e+.2),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.21);const o=t.createOscillator(),r=t.createBiquadFilter(),a=t.createGain();o.type="sawtooth",o.frequency.setValueAtTime(155,e+.08),o.frequency.exponentialRampToValueAtTime(78,e+.65),r.type="lowpass",r.frequency.setValueAtTime(420,e+.08),a.gain.setValueAtTime(.001,e+.08),a.gain.linearRampToValueAtTime(.11,e+.16),a.gain.exponentialRampToValueAtTime(.001,e+.68),o.connect(r),r.connect(a),a.connect(t.destination),o.start(e+.08),o.stop(e+.7)}playPoliceSiren(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="sawtooth",n.frequency.setValueAtTime(640,e),n.frequency.linearRampToValueAtTime(980,e+.32),n.frequency.linearRampToValueAtTime(640,e+.64),n.frequency.linearRampToValueAtTime(980,e+.96),n.frequency.linearRampToValueAtTime(640,e+1.25);const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=1800,i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.075,e+.08),i.gain.setValueAtTime(.075,e+1.05),i.gain.exponentialRampToValueAtTime(.001,e+1.28),n.connect(o),o.connect(i),i.connect(t.destination),n.start(e),n.stop(e+1.3)}playTaxiHornChorus(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=[{delay:0,f1:370,f2:466,dur:.22},{delay:.14,f1:415,f2:523,dur:.24},{delay:.28,f1:349,f2:440,dur:.3},{delay:.45,f1:392,f2:494,dur:.25}];for(const i of n)[i.f1,i.f2].forEach(o=>{const r=t.createOscillator(),a=t.createGain();r.type="sawtooth",r.frequency.setValueAtTime(o,e+i.delay);const c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=1400,a.gain.setValueAtTime(.055,e+i.delay),a.gain.exponentialRampToValueAtTime(.001,e+i.delay+i.dur),r.connect(c),c.connect(a),a.connect(t.destination),r.start(e+i.delay),r.stop(e+i.delay+i.dur+.02)})}playRadarFlash(){const t=this.ensureContext();if(!t)return;const e=t.currentTime;[0,.1].forEach(c=>{const l=t.createOscillator(),h=t.createGain();l.type="sine",l.frequency.setValueAtTime(1920,e+c),h.gain.setValueAtTime(.11,e+c),h.gain.exponentialRampToValueAtTime(.001,e+c+.08),l.connect(h),h.connect(t.destination),l.start(e+c),l.stop(e+c+.09)});const n=Math.floor(t.sampleRate*.07),i=t.createBuffer(1,n,t.sampleRate),o=i.getChannelData(0);for(let c=0;c<n;c++)o[c]=(Math.random()*2-1)*Math.exp(-c/(n*.3));const r=t.createBufferSource();r.buffer=i;const a=t.createGain();a.gain.setValueAtTime(.16,e+.04),a.gain.exponentialRampToValueAtTime(.001,e+.12),r.connect(a),a.connect(t.destination),r.start(e+.04)}playStadiumCheer(){const t=this.ensureContext();if(!t)return;const e=t.currentTime,n=1.6,i=Math.floor(t.sampleRate*n),o=t.createBuffer(1,i,t.sampleRate),r=o.getChannelData(0);for(let h=0;h<i;h++)r[h]=Math.random()*2-1;const a=t.createBufferSource();a.buffer=o;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(650,e),c.frequency.linearRampToValueAtTime(1150,e+.5),c.frequency.linearRampToValueAtTime(750,e+n),c.Q.value=.8;const l=t.createGain();l.gain.setValueAtTime(.001,e),l.gain.linearRampToValueAtTime(.14,e+.25),l.gain.setValueAtTime(.13,e+.9),l.gain.exponentialRampToValueAtTime(.001,e+n),a.connect(c),c.connect(l),l.connect(t.destination),a.start(e),[392,493.88,587.33].forEach(h=>{const u=t.createOscillator(),d=t.createGain();u.type="triangle",u.frequency.setValueAtTime(h,e+.1),d.gain.setValueAtTime(.05,e+.1),d.gain.exponentialRampToValueAtTime(.001,e+.9),u.connect(d),d.connect(t.destination),u.start(e+.1),u.stop(e+.92)})}playRaceCheckpoint(t=!1){const e=this.ensureContext();if(!e)return;const n=e.currentTime;(t?[523.25,659.25,783.99,1046.5]:[659.25,880]).forEach((o,r)=>{const a=e.createOscillator(),c=e.createGain();a.type="triangle",a.frequency.setValueAtTime(o,n+r*.07),c.gain.setValueAtTime(.1,n+r*.07),c.gain.exponentialRampToValueAtTime(.001,n+r*.07+.24),a.connect(c),c.connect(e.destination),a.start(n+r*.07),a.stop(n+r*.07+.25)})}}class jm{constructor(){U(this,"scene",new jp);U(this,"camera",new De(60,window.innerWidth/window.innerHeight,.1,650));U(this,"renderer",new Jp({antialias:!0,powerPreference:"high-performance"}));U(this,"sunLight",new Om(16774368,2.45));U(this,"hemiLight",new Lm(14412542,3560212,.72));U(this,"fogDay",new Ps(9684477,.0022));U(this,"fogNight",new Ps(725803,.0038));U(this,"city");U(this,"recep",new km);U(this,"scooter",new Gm(-8,-8));U(this,"sound",new Jm);U(this,"missions");U(this,"events");U(this,"hud");U(this,"radarCooldown",0);U(this,"navArrowGroup",new Mt);U(this,"customPinBeacon",new Mt);U(this,"keys",new Set);U(this,"camYaw",Math.PI);U(this,"camPitch",.34);U(this,"camLookAt",new D);U(this,"tmpDesiredPos",new D);U(this,"tmpDesiredLook",new D);U(this,"menuOrbitCenter",new D(-18,2.5,-18));U(this,"isGameStarted",!1);U(this,"cinematicTimer",0);U(this,"cameraShakeTimer",0);U(this,"cameraShakeIntensity",0);U(this,"fullness",100);U(this,"lowHungerWarned",!1);U(this,"eatingCamTimer",0);U(this,"savedCamYaw",Math.PI);U(this,"savedCamPitch",.34);U(this,"footBuffTimer",0);U(this,"scooterBuffTimer",0);U(this,"superBuffTimer",0);U(this,"hornPulseTimer",0);U(this,"isNight",!1);U(this,"qualityIndex",1);U(this,"qualities",["Düşük","Normal","Yüksek"]);U(this,"clock",new Fm);U(this,"animate",()=>{requestAnimationFrame(this.animate);const t=Math.min(.05,this.clock.getDelta()),e=this.clock.elapsedTime;this.isGameStarted&&this.updatePlayer(t);const n=this.recep.isRiding?this.scooter.group.position:this.recep.group.position,i=this.recep.isRiding?this.scooter.group.rotation.y:this.recep.group.rotation.y;if(this.hornPulseTimer=Math.max(0,this.hornPulseTimer-t),this.city.update(e,t,this.missions.stage==="pickup",n,this.hornPulseTimer>0),this.missions.update(t,e,n),this.events.update(t,e,n),this.hud.setChaosState(this.events.isChaosActive,this.events.chaosTimeLeft),this.hud.setRaceHud(this.events.isRaceActive,this.events.playerRaceCp,this.events.totalCheckpoints),this.radarCooldown=Math.max(0,this.radarCooldown-t),this.recep.isRiding&&this.radarCooldown<=0){const o=Math.abs(this.scooter.speed)*3.2;Math.abs(n.x-this.city.radarPosition.x)<9&&Math.abs(n.z-this.city.radarPosition.z)<8&&o>75&&(this.radarCooldown=6,this.hud.triggerRadarFlash(),this.sound.playRadarFlash(),this.missions.earnings=Math.max(0,this.missions.earnings-75),this.hud.showToast("📸 HIZ RADARI! 75 km/s aşıldı: -75 ₺ Hız Cezası!"))}this.updateNavigation(e,n),this.updateCamera(t,n,e),this.sunLight.position.set(n.x+55,95,n.z+45),this.sunLight.target.position.copy(n),this.hud.updateHUD(n,i,this.scooter.group.position,this.recep.isRiding,this.scooter.speed,this.fullness,this.getActiveBuffText()),this.renderer.render(this.scene,this.camera)});this.setupRenderer(),this.setupLighting(),this.city=new Os(this.scene),this.recep.group.position.set(-11,0,-6),this.scene.add(this.recep.group),this.scene.add(this.scooter.group),this.missions=new Wm(this.scene,this.city,{onToast:(t,e)=>this.hud.showToast(t,e),onPickup:()=>{this.sound.playPickup(),this.triggerCinematic(2)},onComplete:t=>{this.sound.playMissionComplete(),this.triggerCinematic(2),this.recep.shrinkBelly(.06),t.spot.id==="spot-kiraathane"&&(this.sound.playStadiumCheer(),this.events.spawnDerbyConfetti(new D(t.spot.x,1.5,t.spot.z)),this.hud.showToast("⚽ GOOOL! Kıraathane taraftarları coştu! Tezahüratlar yükseliyor!",!0))},onCaughtWithEmptyBox:t=>{this.handleCaughtWithEmptyBox(t)},onOrdersUpdated:()=>{this.hud&&this.hud.renderPhoneOrders()}}),this.events=new Km(this.scene,this.city,this.sound,(t,e)=>this.hud.showToast(t,e),t=>{t?(this.missions.earnings+=350,this.sound.playMissionComplete(),this.hud.showToast("🏆 SİNAN'I GEÇTİN! Sokak yarışı ödülü: +350 ₺!",!0)):this.hud.showToast("🚕 Sinan yarışı kazandı! Bir dahaki sefere daha hızlı bas.")}),this.hud=new $m(this.city,this.missions,()=>this.sound.playPhoneChime(),t=>this.handleBuySelfPizza(t),()=>this.handleEatCustomerPizza(),()=>{this.isGameStarted=!0,this.sound.unlock(),this.requestGamePointerLock(),this.hud.showToast("Kopernik Pizza'ya hoş geldin Recep! [1] ile sipariş al, [F] ile motora bin.")},t=>{!this.isGameStarted||this.hud.isPhoneOpen||this.hud.isBigMapOpen||(t?this.requestGamePointerLock():(this.requestGamePointerLock(),this.updatePointerLockHint()))}),this.buildNavArrow(),this.buildCustomPinBeacon(),this.bindEvents(),this.applyQuality(),this.applyDayNight(),this.animate()}setupRenderer(){this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=_o,this.renderer.toneMapping=Ya,this.renderer.toneMappingExposure=1.08,document.getElementById("game-container").appendChild(this.renderer.domElement)}setupLighting(){this.scene.add(this.hemiLight),this.sunLight.position.set(55,95,45),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=260;const t=85;this.sunLight.shadow.camera.left=-t,this.sunLight.shadow.camera.right=t,this.sunLight.shadow.camera.top=t,this.sunLight.shadow.camera.bottom=-t,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target)}buildNavArrow(){const t=new N({color:16436245,emissive:16096779,emissiveIntensity:.6,roughness:.3}),e=new T(new qe(.32,.75,10),t);e.rotation.x=Math.PI/2,e.position.z=.25;const n=new T(new O(.16,.16,.45),t);n.position.z=-.25,this.navArrowGroup.add(e,n),this.navArrowGroup.visible=!1,this.scene.add(this.navArrowGroup)}buildCustomPinBeacon(){const t=new Re({color:16007006,transparent:!0,opacity:.45,side:me,depthWrite:!1}),e=new T(new Tt(.5,.8,24,14,1,!0),t);e.position.y=12;const n=new Cn(1.3,1.8,24);n.rotateX(-Math.PI/2);const i=new T(n,new Re({color:16007006,side:me}));i.position.y=.09,this.customPinBeacon.add(e,i),this.customPinBeacon.visible=!1,this.scene.add(this.customPinBeacon)}requestGamePointerLock(){const t=this.renderer.domElement;if(document.pointerLockElement!==t)try{const e=t.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>this.updatePointerLockHint())}catch{this.updatePointerLockHint()}}updatePointerLockHint(){const t=document.pointerLockElement===this.renderer.domElement,e=this.isGameStarted&&!t&&!this.hud.isPhoneOpen&&!this.hud.isBigMapOpen;this.hud.setPointerLockHint(e)}triggerCinematic(t){this.cinematicTimer=t}bindEvents(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),window.addEventListener("keydown",e=>{if(!this.isGameStarted)return;this.sound.unlock();const n=e.code;if(n==="Digit1"){this.hud.togglePhone();return}if(n==="KeyM"){this.hud.toggleBigMap();return}if(n==="KeyH"){this.hud.toggleControlsCard();return}if(n==="KeyP"){this.hud.togglePhotoMode();return}if(n==="KeyN"){this.isNight=!this.isNight,this.applyDayNight();return}if(n==="KeyG"){this.qualityIndex=(this.qualityIndex+1)%this.qualities.length,this.applyQuality();return}if(n==="KeyK"){const i=this.sound.toggleMute();this.hud.setSoundBadge(i),this.hud.showToast(i?"Ses kapatıldı.":"Ses açıldı.");return}if(n==="KeyF"){this.toggleScooterMount();return}if(n==="KeyX"){this.handleEatCustomerPizza();return}if(n==="KeyE"){this.recep.isRiding?this.scooter.group.position.distanceTo(this.city.sinanTaxiPosition)<8.5&&!this.events.isRaceActive&&!this.events.isChaosActive?this.events.startStreetRace():(this.sound.playHorn(),this.hornPulseTimer=.4):Math.hypot(this.recep.group.position.x-this.city.eatPosition.x,this.recep.group.position.z-this.city.eatPosition.z)<2.6&&this.hud.openPhoneOnSelfMenu();return}n==="Space"&&!this.recep.isRiding&&this.recep.isGrounded&&(this.recep.velocityY=7.4,this.recep.isGrounded=!1),this.keys.add(n)}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)});const t=this.renderer.domElement;t.addEventListener("mousedown",e=>{this.sound.unlock(),e.button===0&&this.isGameStarted&&!this.hud.isBigMapOpen&&!this.hud.isPhoneOpen&&document.pointerLockElement!==t&&this.requestGamePointerLock()}),document.addEventListener("pointerlockchange",()=>this.updatePointerLockHint()),document.addEventListener("pointerlockerror",()=>this.updatePointerLockHint()),window.addEventListener("mousemove",e=>{!this.isGameStarted||this.hud.isBigMapOpen||this.hud.isPhoneOpen||document.pointerLockElement===t&&(this.camYaw-=e.movementX*.0038,this.camPitch=oe.clamp(this.camPitch+e.movementY*.003,.08,1.15))})}toggleScooterMount(){if(this.recep.isRiding){this.scooter.riderMount.remove(this.recep.group),this.scene.add(this.recep.group);const t=Math.cos(this.scooter.group.rotation.y)*1.4,e=-Math.sin(this.scooter.group.rotation.y)*1.4,n=this.city.resolveCollision(this.scooter.group.position.x+t,this.scooter.group.position.z+e,.55);this.recep.group.position.set(n.x,0,n.z),this.recep.group.rotation.set(0,this.scooter.group.rotation.y,0),this.recep.setCourierGear(!1),this.scooter.speed=0}else this.recep.group.position.distanceTo(this.scooter.group.position)<3.6?(this.scene.remove(this.recep.group),this.scooter.riderMount.add(this.recep.group),this.recep.group.position.set(0,0,0),this.recep.group.rotation.set(0,0,0),this.recep.setCourierGear(!0),this.missions.stage==="pickup"&&this.triggerCinematic(1.4)):this.hud.showToast("Motora binmek için Kopernik Motoruna biraz daha yaklaş!")}applyDayNight(){this.isNight?(this.scene.background=new Zt(725803),this.scene.fog=this.fogNight,this.sunLight.intensity=.45,this.sunLight.color.setHex(9684477),this.hemiLight.intensity=.35,this.hemiLight.color.setHex(1976635)):(this.scene.background=new Zt(8246268),this.scene.fog=this.fogDay,this.sunLight.intensity=2.45,this.sunLight.color.setHex(16774368),this.hemiLight.intensity=.72,this.hemiLight.color.setHex(14412542)),this.city.setNightMode(this.isNight),this.scooter.setNightMode(this.isNight),this.hud.setDayNightBadge(this.isNight)}applyQuality(){const t=this.qualities[this.qualityIndex],e=t==="Yüksek"?2048:1024;this.sunLight.shadow.mapSize.x!==e&&(this.sunLight.shadow.mapSize.set(e,e),this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null)),t==="Düşük"?(this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!1,this.sunLight.castShadow=!1,this.camera.far=260):t==="Normal"?(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.25)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=cr,this.sunLight.castShadow=!0,this.camera.far=420):(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=_o,this.sunLight.castShadow=!0,this.camera.far=650),this.camera.updateProjectionMatrix(),this.hud.setQualityBadge(t)}handleBuySelfPizza(t){if(!this.recep.isEating){if(this.missions.earnings<t.price){this.hud.showToast("Yeterli bakiyen yok, biraz daha teslimat yap!");return}this.missions.earnings-=t.price,this.fullness=Math.min(100,this.fullness+t.fullnessGain),this.lowHungerWarned=this.fullness<25,t.id==="slice"?(this.footBuffTimer=20,this.recep.addBelly(.08)):t.id==="medium"?(this.scooterBuffTimer=40,this.recep.addBelly(.14)):t.id==="super"&&(this.superBuffTimer=60,this.recep.addBelly(.2)),this.recep.isRiding&&this.toggleScooterMount(),this.hud.togglePhone(!1,!0),this.savedCamYaw=this.camYaw,this.savedCamPitch=this.camPitch,this.eatingCamTimer=3,this.recep.startEating(),this.hud.showToast(`${t.name} afiyetle yeniyor!`,!0)}}handleEatCustomerPizza(){if(this.recep.isEating||this.recep.isKnockedDown)return;if(this.missions.stage!=="deliver"||!this.missions.activeOrder){this.hud.showToast("Önce dükkândan sıcak pizzayı al, teslimata giderken yiyebilirsin!");return}if(this.missions.activeOrder.isPizzaEaten){this.hud.showToast("Pizzayı zaten yedin! Boş kutuyu adrese götür.");return}this.missions.eatActiveOrderPizza()&&(this.fullness=100,this.lowHungerWarned=!1,this.recep.isRiding&&this.toggleScooterMount(),this.hud.togglePhone(!1,!0),this.savedCamYaw=this.camYaw,this.savedCamPitch=this.camPitch,this.eatingCamTimer=3,this.recep.addBelly(.18),this.recep.startEating())}handleCaughtWithEmptyBox(t){this.recep.isRiding&&this.toggleScooterMount(),this.recep.startBeatdownReaction(),this.events.startBeatdownSequence(t,this.recep.group,()=>{this.cameraShakeTimer=.18,this.cameraShakeIntensity=.28},()=>{this.fullness=Math.max(0,this.fullness-35),this.hud.showToast("😵 Sağlam dayak yedin! Tokluk / Enerji -%35 düştü.")})}updateHungerAndBuffs(t,e){if(this.footBuffTimer=Math.max(0,this.footBuffTimer-t),this.scooterBuffTimer=Math.max(0,this.scooterBuffTimer-t),this.superBuffTimer=Math.max(0,this.superBuffTimer-t),this.missions.tipMultiplier=this.superBuffTimer>0?1.25:1,!this.recep.isEating&&this.superBuffTimer<=0){const n=e?2.4:.45;this.fullness=Math.max(0,this.fullness-n*t)}e&&this.recep.shrinkBelly(t*.025),this.fullness<25&&!this.lowHungerWarned?(this.lowHungerWarned=!0,this.sound.playStomachRumble(),this.hud.showToast("Recep acıktı! Kopernik Pizza tezgâhına uğra.")):this.fullness>=25&&(this.lowHungerWarned=!1)}getActiveBuffText(){const t=[];return this.footBuffTimer>0&&t.push(`🏃 Hızlı Koşu ${Math.ceil(this.footBuffTimer)}s`),this.scooterBuffTimer>0&&t.push(`🛵 +%15 Motor ${Math.ceil(this.scooterBuffTimer)}s`),this.superBuffTimer>0&&t.push(`🔥 Süper Menü ${Math.ceil(this.superBuffTimer)}s`),t.length>0?t.join(" · "):null}updatePlayer(t){const e=this.hud.isBigMapOpen;if(this.recep.isEating){this.sound.updateEngine(!1,0),this.sound.updateFootsteps(t,!1,!1),this.recep.updateAnimation(t,0,!1,()=>this.sound.playBiteChew(),()=>this.sound.playSatisfiedBurp()),this.hud.setInteractionPrompt(null);return}if(this.recep.isKnockedDown){this.sound.updateEngine(!1,0),this.sound.updateFootsteps(t,!1,!1),this.recep.updateAnimation(t,0,!1),this.hud.setInteractionPrompt(null);return}if(this.recep.isRiding){const d=e?0:(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0)-(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0),f=e?0:(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0)-(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0),g=!e&&this.keys.has("Space"),v=this.scooterBuffTimer>0?1.15:1;this.scooter.updatePhysics(t,d,f,g,this.city,v),this.recep.updateAnimation(t,0,!1),this.sound.updateEngine(!0,this.scooter.speed),this.sound.updateFootsteps(t,!1,!1),this.scooter.group.position.distanceTo(this.city.sinanTaxiPosition)<8.5&&!this.events.isRaceActive&&!this.events.isChaosActive?this.hud.setInteractionPrompt("[E] Korna Çal ve Taksiciyle Yarışa Gir"):this.hud.setInteractionPrompt(null),this.updateHungerAndBuffs(t,!1);return}this.sound.updateEngine(!1,0);let n=0,i=0;e||((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(i-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(i+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(n-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(n+=1));const o=n!==0||i!==0,r=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");let a=5.8,c=10.5;(this.footBuffTimer>0||this.superBuffTimer>0)&&(a*=1.25,c*=1.25),this.fullness<25&&(c*=.7);const l=o?r?c:a:0;if(this.updateHungerAndBuffs(t,o&&r),o){const d=Math.atan2(n,i),f=this.camYaw+d;let g=f-this.recep.group.rotation.y;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;this.recep.group.rotation.y+=g*Math.min(1,t*12);const v=Math.sin(f)*l*t,m=Math.cos(f)*l*t,p=this.city.resolveCollision(this.recep.group.position.x+v,this.recep.group.position.z+m,.55);this.recep.group.position.x=p.x,this.recep.group.position.z=p.z}this.recep.isGrounded||(this.recep.velocityY-=20*t,this.recep.group.position.y+=this.recep.velocityY*t,this.recep.group.position.y<=0&&(this.recep.group.position.y=0,this.recep.velocityY=0,this.recep.isGrounded=!0)),this.recep.updateAnimation(t,l,r),this.sound.updateFootsteps(t,o&&this.recep.isGrounded,r);const h=this.recep.group.position.distanceTo(this.scooter.group.position);Math.hypot(this.recep.group.position.x-this.city.eatPosition.x,this.recep.group.position.z-this.city.eatPosition.z)<2.6?this.hud.setInteractionPrompt("[E] Pizza Ye Menüsü"):h<3.6?this.hud.setInteractionPrompt("[F] Kopernik Motoruna Bin"):this.hud.setInteractionPrompt(null)}updateNavigation(t,e){this.hud.customPin?(this.customPinBeacon.visible=!0,this.customPinBeacon.position.copy(this.hud.customPin),e.distanceTo(this.hud.customPin)<3.2&&(this.hud.customPin=null,this.hud.showToast("GPS Pini hedefine ulaştın!"))):this.customPinBeacon.visible=!1;const n=this.hud.customPin??this.missions.getTargetPosition();n?(this.navArrowGroup.visible=!0,this.navArrowGroup.position.set(e.x,3.15+Math.sin(t*4)*.14,e.z),this.navArrowGroup.lookAt(n.x,this.navArrowGroup.position.y,n.z)):this.navArrowGroup.visible=!1}updateCamera(t,e,n){if(!this.isGameStarted){const d=n*.14,f=32,g=this.menuOrbitCenter;this.camera.position.set(g.x+Math.cos(d)*f,14+Math.sin(n*.25)*2,g.z+Math.sin(d)*f),this.camera.lookAt(g);return}let i=this.recep.isRiding?7.6:5.8,o=this.camYaw,r=this.camPitch;if(this.eatingCamTimer>0){this.eatingCamTimer=Math.max(0,this.eatingCamTimer-t),i=3.1;const d=this.recep.group.rotation.y+.55;o=oe.lerp(this.camYaw,d,1-Math.exp(-6*t)),this.camYaw=o,r=.2,this.eatingCamTimer===0&&(this.camYaw=this.savedCamYaw,this.camPitch=this.savedCamPitch)}else this.cinematicTimer>0&&(this.cinematicTimer=Math.max(0,this.cinematicTimer-t),i=4.2,o+=t*1.1,this.camYaw=o,r=.25);const a=this.recep.isRiding?60+Math.min(14,Math.abs(this.scooter.speed)*.52):60,c=oe.lerp(this.camera.fov,a,t*5);Math.abs(c-this.camera.fov)>.01&&(this.camera.fov=c,this.camera.updateProjectionMatrix());const l=Math.sin(o)*Math.cos(r)*i,h=Math.sin(r)*i+1.6,u=Math.cos(o)*Math.cos(r)*i;if(this.tmpDesiredPos.set(e.x+l,e.y+h,e.z+u),this.camera.position.lerp(this.tmpDesiredPos,1-Math.exp(-8*t)),this.tmpDesiredLook.set(e.x,e.y+1.5,e.z),this.cameraShakeTimer>0){this.cameraShakeTimer=Math.max(0,this.cameraShakeTimer-t);const d=(Math.random()-.5)*this.cameraShakeIntensity,f=(Math.random()-.5)*this.cameraShakeIntensity,g=(Math.random()-.5)*this.cameraShakeIntensity;this.camera.position.x+=d,this.camera.position.y+=f,this.camera.position.z+=g}this.camLookAt.lerp(this.tmpDesiredLook,1-Math.exp(-10*t)),this.camera.lookAt(this.camLookAt)}}new jm;
